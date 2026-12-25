import { createHash } from "node:crypto";

/*
  The booking form's mail function, on the site's own domain (POST /api/contact). It needs one secret in Vercel:
  RESEND_API_KEY. Only the site's own pages may call it; every field is checked for type and length; a filled spam trap
  is dropped quietly; and the browser only ever hears success or a plain error, never the mail provider's reply.
  Nothing is stored. The auto-reply cannot be used to flood a stranger: its idempotency key is the address and the day,
  so Resend sends one address at most one a day. The per-address-of-origin limit below lives in the running instance's
  memory, so it slows a burst but is not a hard cap; what it guards is our own inbox.
*/
const ALLOWED_ORIGIN = /^https:\/\/www\.calcera\.global$|^https:\/\/calcera-global-weave-site-[a-z0-9-]+-calcera-devs-projects\.vercel\.app$|^http:\/\/localhost:\d+$/;
const TEAM = "hello@calcera.global";
const LIMITS = { name: 100, email: 254, contact: 40, message: 4000 } as const;
type Field = keyof typeof LIMITS;

const PER_IP_PER_HOUR = 5;
const HOUR = 3600_000;
const sends = new Map<string, number[]>();

const overLimit = (ip: string) => {
  const now = Date.now();
  for (const [k, times] of sends) if (now - times[times.length - 1] > HOUR) sends.delete(k);
  const recent = (sends.get(ip) ?? []).filter((t) => now - t < HOUR);
  if (recent.length >= PER_IP_PER_HOUR) return true;
  sends.set(ip, [...recent, now]);
  return false;
};

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const hash = (v: string) => createHash("sha256").update(v).digest("hex");

const send = (key: string, idempotencyKey: string, mail: Record<string, unknown>) =>
  fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}`, "Idempotency-Key": idempotencyKey },
    body: JSON.stringify(mail),
    signal: AbortSignal.timeout(8000),
  });

export async function POST(req: Request): Promise<Response> {
  if (!ALLOWED_ORIGIN.test(req.headers.get("origin") ?? "")) return json(403, { error: "Not allowed." });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return json(400, { error: "Invalid request." });

  // the spam trap: a person never fills it; a bot that does is told it worked and nothing is sent
  if (typeof body.website === "string" && body.website.trim() !== "") return json(200, { success: true });

  const field = (k: Field) => (typeof body[k] === "string" ? body[k].trim() : "");
  for (const k of Object.keys(LIMITS) as Field[]) {
    if (!field(k)) return json(400, { error: `The ${k} is missing.` });
    if (field(k).length > LIMITS[k]) return json(400, { error: `The ${k} is too long.` });
  }
  const name = field("name").replace(/\s+/g, " "), contact = field("contact"), email = field("email").toLowerCase(), message = field("message");
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) return json(400, { error: "Invalid email address." });

  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) {
    console.error("RESEND_API_KEY is not set");
    return json(500, { error: "The mail service is not available." });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (overLimit(ip)) return json(429, { error: "Too many requests. Try again later." });

  // the lead reaching the team is what matters; the same words sent twice in a day arrive once
  try {
    const team = await send(key, `lead-${hash([name, email, contact, message].join("\n"))}`, {
      from: `Calcera Website <${TEAM}>`,
      to: [TEAM],
      reply_to: email,
      subject: `Consultation request from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone or WhatsApp: ${contact}\n\n${message}\n\nReply to this email to answer ${name}.`,
    });
    if (!team.ok) {
      console.error("Resend refused the lead email:", team.status);
      return json(502, { error: "The message could not be sent." });
    }
  } catch (e) {
    console.error("Resend could not be reached:", (e as Error).name);
    return json(502, { error: "The message could not be sent." });
  }

  // the auto-reply holds none of the visitor's own words, so it cannot carry a stranger's message; a failure is only logged
  try {
    const reply = await send(key, `reply-${hash(email)}-${new Date().toISOString().slice(0, 10)}`, {
      from: `Calcera Global <${TEAM}>`,
      to: [email],
      subject: "Your consultation request is in",
      text: "Thank you for writing to Calcera Global. Your consultation request is in, and we reply by email.\n\nTo add anything, reply to this email.\n\nCalcera Global\nhttps://www.calcera.global",
    });
    if (!reply.ok) console.error("Resend refused the auto-reply:", reply.status);
  } catch (e) {
    console.error("The auto-reply was not sent:", (e as Error).name);
  }

  return json(200, { success: true });
}
