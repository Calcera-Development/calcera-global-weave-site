# CalceraWebsite — Project State

Last updated: 2026-12-19. Living document — update it (don't just append) when a real decision, gotcha, or open item changes.

## 1. What this is

Calcera's own marketing site (Vite/React, originally Lovable-scaffolded). SEO work: `SEO_HANDOVER.md`. Calcera's own property, not client work, but still deploys to production — treat deploys with the same care as client repos.

## 2. Recent focus (as of last update)

Whole-site redesign (branch `claude/trusting-elion-68273b`, uncommitted as of 2026-12-19) to stop the site looking AI-made, built with the tasteskill design kit, plus a repositioning to **"Service as software"** across four pillars, websites and apps, go-to-market (GTM), AI and automation, and forward-deployed engineering (FDE, Calcera engineers embedded in a client's team), added 2026-12-19 at the founder's ask: the client buys an outcome, and Calcera builds it and keeps it running. Source: two talks the founder shared on 2026-12-19 (outcome-as-a-service, always-on agents, and "the S and the S reverse"). Decisions:
- Kit lives in `public/assets/` (system.css/js, motion, layout, ui fragments, effects, moments, icons) and loads as plain files. Vite refuses `import()` from /public, so `src/components/site/useKit.ts` injects the kit's `<script type="module">` tags from a React effect. Cross-page links are plain `<a href>` (full reloads), so the kit re-inits per page. Diagrams (`[data-diagram]` with a JSON `<script>` inside) are mounted once each by `useKit`, marked `data-dg-done`; write the attribute as `data-diagram=""`, because a bare `data-diagram` renders as "true" in React and the kit reads that as a preset name.
- Tailwind was removed from `src/index.css`; it now holds page CSS only. Page kind: software (allows one shader effect and card loops).
- The hero names no client. It shows an always-on agent (website enquiry, Claude, calendar, Gmail reply, WhatsApp summary) looping on the grain-gradient shader ground. Colombo/Sri Lanka is deliberately not mentioned anywhere on the page, and the JSON-LD street and geo coordinates were removed.
- Real numbers only: 7 client projects since February 2025, 3 live. No invented stats, quotes or testimonials.
- Screenshots sit in an inset browser window (`src/components/site/Shot.tsx`) on the kit's lit panel, never cropped edge to edge. A project with no screenshot shows a card of its results instead.
- Header: after surge.global (the founder named it as the reference): on laptops a rounded, shadowed bar floats in an opaque header band. The bar keeps the page's `.wrap` so the logo and button sit on the edge lines; its card is a `::before` drawn 20px wider. Menus: Services (the four pillars) and Portfolio. Phones keep the kit's full-width bar.
- Services (#services): a hub diagram (Calcera at the centre, four spokes, real tool icons), then four pillar tiles, light and dark on a diagonal (after surge.global's capability tiles): Websites & Apps, Go-To-Market (GTM), AI & Automation, Forward Deployed Engineering (FDE). The tags list every service, old and new, by name: the old site's seven (Web Development, AI-Powered Applications, In-House R&D Team, E-Commerce Solutions, UI/UX Design, SEO Optimization, Marketing & Growth) plus Websites That Convert, GTM Strategy, Always-On AI Agents, Headless Software, Workflow Automation, FDE's embedded engineers and more; the section lead names "Outcome as a Service". Data in `src/components/site/pillars.ts` (nav, home, About); hub spec in `hub.ts`.
- DataBreachRights is the biggest client (founder, 2026-12-19): it has its own home section, #databreachrights, right after the portfolio, listing what we run for it by service (WordPress site and theme, reporting dashboard, the n8n + Claude news pipeline, SEO, consulting, social), and it is the featured card in the Portfolio menu.
- Capitalisation: service and pillar names are in Title Case wherever they appear (Go-To-Market, Forward Deployed Engineering, UI/UX Design; the founder's choice). Headings, buttons, body copy, project feature titles, categories and legal headings are sentence case, keeping proper nouns and acronyms.
- "Portfolio" is the word for the project list (nav, footer, buttons), not "case studies" or "work".

## 3. Known open items

- All pages (About, ProjectDetail, Privacy, Terms, 404) are rebuilt in kit classes; the old Tailwind/shadcn page components (`components/sections/*`, `layout/HeaderNav`, `layout/Footer`, `ContactForm`) are deleted. `src/components/ui/*` (shadcn) is still in the repo but imported by nothing; it can go in a later cleanup.
- Design gate on the built `dist/`: **GATE: PASS** (2026-12-19, after the DBR section and Title Case services) with five waivers in `.taste-skill/waivers.json` (the cap): the real phone number, the line-carries-colour moment's own panel, the hub diagram's labels read as buttons, the hub's still frame settling on phones (kit behaviour), and project names as card titles. On phones the pillar tiles show only their name and tags, so #services stays exactly two screens; adding tags there will push it over.
- Live DataBreachRights bug spotted while capturing screenshots: its "Data Breaches in the U.S. in 2025" counter shows 0 in a headless capture.

- Confirm what the "test automated push"/"test git push and vercel deployment" commits (`069675d`, `1e3294f`, `97a8753`) were verifying, and whether that setup is still in the state those commits left it in.
- The `ai-diagnostic` and `send-diagnostic-report` Supabase edge functions (`supabase/functions/`) are still deployed and callable even though nothing in the frontend links to them anymore. Undeploying those needs separate Supabase dashboard/CLI access — not done as part of the frontend removal.
- `.env` is committed to the repo with live secret keys (`AI_API_KEY`, `RESEND_API_KEY`) — flagged previously, still unresolved. Rotate the keys and untrack the file before giving anyone else repo access.
- Direct pushes to `main` currently deploy straight to production with no PR/review step. Worth branch-protecting `main` before handing work to anyone else.

- The live Sneaker Seeker demo (development.calcera.global) shows broken hero/product images: they point at a placeholder image service that isn't returning images. Its portfolio cover uses the brand mark instead of a screenshot until that's fixed (in the sneaker-seeker repo, not here).
- CallQA Insight and AI Comic Book still have no cover screenshots, and their impact stats (e.g. "95% reduction", "50,000 stories") aren't backed by a source in this repo. Confirm or soften them.

## 4. Recent work log

- 2026-12-07: Added four portfolio case studies (Salcatel Printers = MVP, Sneaker Seeker = Prototype, Diamond Dreams = Mockup, TCW The Car Wash = Proposal), each written from that project's own folder in `~/Projects`. Projects now carry an honest `stage` badge and a real-screenshot `cover` (`src/assets/work/*.webp`, 1200x750, all under 55 KB). Internal-only material was deliberately left out: the TCW Instagram audit numbers and the Diamond Dreams critique of the client's current site. The detail page's dead Globe/GitHub icon buttons were replaced with a "Visit the live site" button, shown only when `liveUrl` is set. Sitemap now lists every project page.

- 2026-11-19: Removed the `/ai-diagnostic` page per request (it was live at calcera.global/ai-diagnostic). Deleted the page, its form/dashboard/sub-components, the floating CTA button, and the route in `App.tsx`; removed the links from the hero and mobile nav. The two Supabase edge functions backing it were intentionally left alone (outside this repo's deploy surface) — see open items.
- 2026-11-19: Fixed npm audit findings (GitHub reported 52, local `npm audit` reported 22 — same underlying issues, GitHub counts duplicate advisory paths separately). `npm audit fix` handled most; force-bumped `zod` 3.24.1 → 4.6.7 (major, unused directly in `src/`, verified clean via typecheck/build/smoke test). Down to 0 locally. One residual: `minimatch` nested inside `typescript-eslint`'s own tree — devDependency only, no newer compatible version published yet, left as-is.
