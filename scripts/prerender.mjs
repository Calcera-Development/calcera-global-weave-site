/*
  After `vite build` (the browser bundle in dist) and `vite build --ssr src/entry-server.tsx` (dist-ssr), writes every page of
  src/seo/heads.ts PAGES to its own HTML file: its head block (between <!--page-head--> and <!--/page-head-->) and its body
  rendered in #root. The browser still renders the app itself on load (createRoot), so this HTML is what crawlers, link
  previews and the first paint see. Also writes dist/404.html and dist/sitemap.xml (from PAGES, never by hand).
  With vercel.json cleanUrls, dist/about.html serves /about and dist/projects/x.html serves /projects/x.
*/
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const ssr = join(root, "dist-ssr");
const { render, PAGES, NOT_FOUND, headHtml, SITE } = await import(pathToFileURL(join(ssr, "entry-server.js")).href);

const template = readFileSync(join(dist, "index.html"), "utf8");
const START = "<!--page-head-->", END = "<!--/page-head-->";
if (!template.includes(START) || !template.includes(END)) throw new Error("prerender: index.html has no <!--page-head--> block");
if (!template.includes('<div id="root"></div>')) throw new Error('prerender: index.html has no empty <div id="root"></div>');

const page = (head, body) => {
  const a = template.indexOf(START), b = template.indexOf(END) + END.length;
  return (template.slice(0, a) + START + "\n  " + headHtml(head) + "\n  " + END + template.slice(b)).replace(
    '<div id="root"></div>',
    `<div id="root">${body}</div>`,
  );
};

const fileFor = (path) => (path === "/" ? join(dist, "index.html") : join(dist, `${path.slice(1)}.html`));

let n = 0;
for (const head of PAGES) {
  const html = page(head, render(head.path));
  const file = fileFor(head.path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  n++;
}
writeFileSync(join(dist, "404.html"), page(NOT_FOUND, render("/404-not-a-page")));

const today = new Date().toISOString().slice(0, 10);
const urls = PAGES.filter((h) => !h.noindex)
  .map((h) => `  <url><loc>${h.path === "/" ? `${SITE}/` : SITE + h.path}</loc><lastmod>${today}</lastmod><priority>${(h.priority ?? 0.5).toFixed(1)}</priority></url>`)
  .join("\n");
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);

/* llms.txt (llmstxt.org): what AI assistants read to learn the site, every indexable page by section, from PAGES */
const GROUPS = [["Services", "/services"], ["Industries", "/industries"], ["Tools we build with", "/tools"], ["Comparisons", "/compare"], ["Portfolio", "/projects"], ["Insights", "/insights"]];
const line = (h) => `- [${h.title.replace(/ \| Calcera( Global)?$/, "")}](${h.path === "/" ? `${SITE}/` : SITE + h.path}): ${h.description}`;
const live = PAGES.filter((h) => !h.noindex);
const home = live.find((h) => h.path === "/");
const llms = [`# Calcera Global`, ``, `> ${home.description}`, ``,
  `Calcera Global builds and runs websites, Go-To-Market, AI agents and n8n automation, and forward deployed engineering for its clients. Book a consultation: ${SITE}/#book`, ``,
  ...GROUPS.flatMap(([name, pre]) => { const g = live.filter((h) => h.path === pre || h.path.startsWith(pre + "/")); return g.length ? [`## ${name}`, ``, ...g.map(line), ``] : []; }),
  `## Company`, ``, ...live.filter((h) => !GROUPS.some(([, pre]) => h.path === pre || h.path.startsWith(pre + "/")) && h.path !== "/").map(line), ``].join("\n");
writeFileSync(join(dist, "llms.txt"), llms);

/* the Content-Security-Policy in vercel.json allows inline scripts by hash only: every page's inline scripts must be
   listed there, or browsers refuse them. A changed or new inline script fails the build with the hash to add. */
{
  const { createHash } = await import("node:crypto");
  const { readdirSync } = await import("node:fs");
  const csp = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8")).headers.flatMap((b) => b.headers).find((h) => h.key === "Content-Security-Policy").value;
  const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith(".html") ? [join(d, e.name)] : []));
  const missing = new Set();
  for (const f of walk(dist))
    for (const m of readFileSync(f, "utf8").matchAll(/<script(?![^>]*\b(?:src|type="application\/(?:ld\+)?json"))[^>]*>([\s\S]*?)<\/script>/g)) {
      const h = `'sha256-${createHash("sha256").update(m[1]).digest("base64")}'`;
      if (!csp.includes(h)) missing.add(`${h} (in ${f.slice(dist.length)})`);
    }
  if (missing.size) { console.error(`prerender: inline scripts not allowed by the CSP in vercel.json, add their hashes to script-src:\n${[...missing].join("\n")}`); process.exit(1); }
}

rmSync(ssr, { recursive: true, force: true });
console.log(`prerender: ${n} pages, 404.html and sitemap.xml (${PAGES.filter((h) => !h.noindex).length} URLs)`);
