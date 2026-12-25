import { readFileSync } from "node:fs";
import { test, expect, type Page } from "@playwright/test";

/* the pages are the sitemap's own, so a new page is tested without touching this file */
const paths = [...readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/www\.calcera\.global([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
const sizes = [{ width: 1920, height: 1080 }, { width: 1440, height: 900 }, { width: 820, height: 1180 }, { width: 390, height: 844 }];

/** errors the page logs or throws, and files it fails to load */
const watch = (page: Page) => {
  const bad: string[] = [];
  page.on("pageerror", (e) => bad.push(`error: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && bad.push(`console: ${m.text()}`));
  page.on("response", (r) => r.status() >= 400 && bad.push(`${r.status()} ${r.url()}`));
  return bad;
};

/* Vercel serves its analytics script on the live site only, so a local run gets an empty one; a live run loads the real one */
test.beforeEach(async ({ page }) => {
  if (!process.env.BASE_URL) await page.route("**/_vercel/insights/**", (r) => r.fulfill({ contentType: "text/javascript", body: "" }));
});

test("the sitemap lists the whole site", () => { expect(paths.length).toBeGreaterThanOrEqual(49); });

for (const path of paths) {
  test(`page ${path}`, async ({ page }) => {
    const bad = watch(page);
    const res = await page.goto(path, { waitUntil: "load" });
    expect(res!.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).not.toHaveText("This page is not on the site");
    expect((await page.title()).length).toBeGreaterThan(10);
    for (const size of sizes) {
      await page.setViewportSize(size);
      await page.waitForTimeout(150);
      const found = await page.evaluate(() => {
        const out: string[] = [];
        const wide = document.documentElement.scrollWidth - innerWidth;
        if (wide > 1) out.push(`scrolls sideways by ${wide}px`);
        /* nothing drawn over the footer's links */
        const word = document.querySelector(".close__word")?.getBoundingClientRect();
        const links = document.querySelector(".closing__links")?.getBoundingClientRect();
        if (word?.height && links && word.bottom > links.top + 1) out.push(`the footer's big name covers its links by ${Math.round(word.bottom - links.top)}px`);
        /* a section's content stays inside it, and on inner pages no section ends on a big blank */
        for (const s of document.querySelectorAll("main > section")) {
          const r = s.getBoundingClientRect();
          const low = Math.max(...[...s.querySelectorAll("h1,h2,h3,p,a,li,img,.panel,input,textarea,button")]
            .filter((e) => (e as HTMLElement).checkVisibility() && !e.closest(".panel, .ui") || e.matches(".panel")).map((e) => e.getBoundingClientRect()).filter((b) => b.width > 1 && b.height > 1).map((b) => b.bottom));
          if (low > r.bottom + 2) out.push(`#${s.id || "hero"} runs ${Math.round(low - r.bottom)}px past its end`);
          if (document.querySelector("main.flow") && innerWidth >= 1024 && r.bottom - low > 180) out.push(`#${s.id || "hero"} ends on ${Math.round(r.bottom - low)}px of blank`);
        }
        return out;
      });
      expect(found, `${path} at ${size.width}`).toEqual([]);
    }
    /* every picture loads once it is scrolled to */
    await page.evaluate(async () => { for (const i of document.images) i.loading = "eager"; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
    expect(await page.evaluate(() => [...document.images].filter((i) => i.getAttribute("src") && !i.naturalWidth).map((i) => i.src))).toEqual([]);
    expect(bad).toEqual([]);
  });
}

test("every internal link and #anchor lands", async ({ request }) => {
  const html = new Map<string, string>();
  const get = async (p: string) => { if (!html.has(p)) { const r = await request.get(p); html.set(p, r.status() === 200 ? await r.text() : ""); } return html.get(p)!; };
  const broken = new Set<string>();
  for (const from of paths) {
    for (const [, href] of (await get(from)).matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
      if (/^(https?:|mailto:|tel:)/.test(href)) continue;
      const [p, hash] = href.split("#");
      const to = p || from;
      if (!paths.includes(to)) broken.add(`${from} -> ${href} (no such page)`);
      else if (hash && !(await get(to)).includes(`id="${hash}"`)) broken.add(`${from} -> ${href} (no such section)`);
    }
  }
  expect([...broken]).toEqual([]);
});

test("an unknown address shows the not-found page", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(page.locator("h1")).toHaveText("This page is not on the site");
});

test("desktop: a menu opens and leads to a service page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.locator(".nav").getByText("Services", { exact: true }).first().hover();
  const link = page.locator(".nav .menu-offers a").first();
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
});

test("phone: the menu opens, closes with Escape and leads to About", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const button = page.locator(".nav__toggle");
  await button.click();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(button).toHaveAttribute("aria-expanded", "false");
  await button.click();
  await page.locator(".nav").getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
});

test("the portfolio filter narrows the projects and shows them all again", async ({ page }) => {
  await page.goto("/projects");
  const cards = page.locator("#work .pf-cards .card:visible");
  const all = await cards.count();
  const tabs = page.locator(".pf-filter .tab");
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute("aria-pressed", "true");
  await expect.poll(() => cards.count()).toBeLessThan(all);
  await tabs.first().click();
  await expect(cards).toHaveCount(all);
});

test("an article's contents list jumps to its section", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/insights/ai-call-quality-checks-for-customer-service");
  await page.locator(".article-toc a").nth(2).click();
  await expect(page.locator("#s3 h2")).toBeInViewport();
});

/* the form writes an email in the visitor's own app; the test reads the address it opens, and sends nothing */
test.describe("booking form", () => {
  const opened = async (page: Page) => {
    const urls: string[] = [];
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Page.enable");
    cdp.on("Page.frameRequestedNavigation", (e) => urls.push(e.url));
    return urls;
  };
  test("an empty form names each missing field and opens nothing", async ({ page }) => {
    await page.goto("/#book");
    const urls = await opened(page);
    await page.click("#book button[type=submit]");
    await expect(page.locator("#f-name-err")).toBeVisible();
    await expect(page.locator("#f-email-err")).toBeVisible();
    expect(urls).toEqual([]);
  });
  test("a filled form opens an email to us with the whole request, and can be copied", async ({ page, context, baseURL }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: baseURL });
    await page.goto("/#book");
    await page.fill("#f-name", "Test & Co"); await page.fill("#f-email", "a@example.com");
    await page.fill("#f-contact", "+15550100"); await page.fill("#f-message", "Hello?\nA shop, 100% ours & fast");
    const urls = await opened(page);
    await page.click("#book button[type=submit]");
    await expect(page.locator("[data-form-status]")).toContainText("Press send there");
    await expect.poll(() => urls.length).toBe(1);
    const mail = new URL(urls[0]);
    expect(mail.protocol + mail.pathname).toBe("mailto:hello@calcera.global");
    expect(mail.searchParams.get("subject")).toBe("Consultation request from Test & Co");
    const text = "Hello?\nA shop, 100% ours & fast\n\nName: Test & Co\nEmail: a@example.com\nPhone or WhatsApp: +15550100";
    expect(mail.searchParams.get("body")!.replace(/\r\n/g, "\n")).toBe(text);
    await expect(page.locator("#f-message")).toHaveValue(/A shop/);
    await page.getByRole("button", { name: "Copy your request" }).click();
    await expect(page.locator("[data-form-status]")).toContainText("Copied");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(text);
  });
});

/* the save is always a stand-in answer, on a live run too: a test never writes a real review */
test.describe("client review page", () => {
  test("is hidden: noindex, not in the sitemap, linked from no page", async ({ page }) => {
    const res = await page.goto("/client-review");
    expect(res!.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    for (const f of ["dist/sitemap.xml", "dist/llms.txt", "dist/robots.txt", ...paths.map((p) => (p === "/" ? "dist/index.html" : `dist${p}.html`))])
      expect(readFileSync(f, "utf8"), f).not.toContain("client-review");
  });
  for (const width of [1440, 820, 390, 320])
    test(`fits at ${width}`, async ({ page }) => {
      const bad = watch(page);
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/client-review", { waitUntil: "load" });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
      expect(bad).toEqual([]);
    });
  test("an empty form marks every field and sends nothing", async ({ page }) => {
    let sent = 0;
    await page.route("**/api/review", (r) => { sent++; return r.fulfill({ json: { success: true } }); });
    await page.goto("/client-review", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Send your review" }).click();
    for (const f of ["name", "company", "rating", "review"]) await expect(page.locator(`#r-${f}-err`)).toBeVisible();
    await expect(page.locator("#r-title")).not.toHaveAttribute("aria-invalid", "true");
    await page.locator(".rating__star").nth(3).click();
    await expect(page.locator("#r-rating-err")).toBeHidden();
    await expect(page.locator('.rating [aria-invalid="true"]')).toHaveCount(0);
    expect(sent).toBe(0);
  });
  test("a failed save keeps the words, and a good one says thanks", async ({ page }) => {
    let ok = false, body: Record<string, string> = {};
    await page.route("**/api/review", (r) => { body = r.request().postDataJSON(); return r.fulfill(ok ? { json: { success: true } } : { status: 502, json: {} }); });
    await page.goto("/client-review", { waitUntil: "networkidle" });
    await page.fill("#r-name", "Test Person"); await page.fill("#r-company", "Test & Co"); await page.fill("#r-title", "Director"); await page.fill("#r-review", "Good work.");
    await page.locator(".rating__star").nth(2).click();
    await page.keyboard.press("ArrowRight");
    await expect(page.locator(".rating__text")).toHaveText("4 out of 5");
    await page.getByRole("button", { name: "Send your review" }).click();
    await expect(page.getByText("Not saved.")).toBeVisible();
    await expect(page.locator("#r-review")).toHaveValue("Good work.");
    ok = true;
    await page.getByRole("button", { name: "Send your review" }).click();
    await expect(page.getByRole("heading", { name: "Thank you, your review is saved" })).toBeFocused();
    expect(body).toEqual({ name: "Test Person", company: "Test & Co", title: "Director", rating: "4", review: "Good work.", fax: "" });
  });
});

test("no sample review reaches the built site", () => {
  for (const p of paths) expect(readFileSync(p === "/" ? "dist/index.html" : `dist${p}.html`, "utf8"), p).not.toContain("Sample review");
});
