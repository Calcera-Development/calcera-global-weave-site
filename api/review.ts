import { randomUUID } from "node:crypto";
import { put } from "@vercel/blob";

/*
  Saves a client's review (POST /api/review, from /client-review). Each review is one JSON file in the project's private
  Vercel Blob store, status "pending": nothing here or on the site shows a review, so none is public until the founder
  approves it. Only the site's own pages may call it; every field is checked for type and length; a filled spam trap is
  dropped quietly. The hourly limit lives in the running instance's memory, so it slows a burst but is not a hard cap.
*/
const ALLOWED_ORIGIN = /^https:\/\/www\.calcera\.global$|^https:\/\/calcera-global-weave-site-[a-z0-9-]+-calcera-devs-projects\.vercel\.app$/;
const LIMITS = { name: 100, company: 120, review: 2000 } as const;
type Field = keyof typeof LIMITS;

const PER_IP_PER_HOUR = 5;
const HOUR = 3600_000;
const saves = new Map<string, number[]>();

const overLimit = (ip: string) => {
  const now = Date.now();
  for (const [k, times] of saves) if (now - times[times.length - 1] > HOUR) saves.delete(k);
  const recent = (saves.get(ip) ?? []).filter((t) => now - t < HOUR);
  if (recent.length >= PER_IP_PER_HOUR) return true;
  saves.set(ip, [...recent, now]);
  return false;
};

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request): Promise<Response> {
  if (!ALLOWED_ORIGIN.test(req.headers.get("origin") ?? "")) return json(403, { error: "Not allowed." });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return json(400, { error: "Invalid request." });

  // the spam trap: a person never sees it; a bot that fills it is told it worked and nothing is saved
  if (typeof body.fax === "string" && body.fax.trim() !== "") return json(200, { success: true });

  const field = (k: Field) => (typeof body[k] === "string" ? body[k].trim() : "");
  for (const k of Object.keys(LIMITS) as Field[]) {
    if (!field(k)) return json(400, { error: `The ${k} is missing.` });
    if (field(k).length > LIMITS[k]) return json(400, { error: `The ${k} is too long.` });
  }
  // the one optional field: absent or empty is fine, anything else must be short text
  const title = body.title ?? "";
  if (typeof title !== "string" || title.trim().length > 100) return json(400, { error: "The job title is not valid." });
  const rating = Number(body.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return json(400, { error: "The rating must be 1 to 5." });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (overLimit(ip)) return json(429, { error: "Too many reviews. Try again later." });

  const id = randomUUID();
  const submittedAt = new Date().toISOString();
  const record = {
    id,
    status: "pending",
    submittedAt,
    name: field("name").replace(/\s+/g, " "),
    company: field("company").replace(/\s+/g, " "),
    title: title.trim().replace(/\s+/g, " "),
    rating,
    review: field("review"),
  };
  try {
    await put(`reviews/${submittedAt.slice(0, 10)}-${id}.json`, JSON.stringify(record, null, 2), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      abortSignal: AbortSignal.timeout(8000),
    });
  } catch (e) {
    console.error("The review was not saved:", (e as Error).name);   // never the review's own words
    return json(502, { error: "The review could not be saved." });
  }
  return json(200, { success: true });
}
