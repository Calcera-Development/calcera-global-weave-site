# calcera.global: scaling plan

Draft, 2026-12-19. From 9 indexable pages to about 35 over four phases, without thin pages.

## Where we are

| Page | URL |
|---|---|
| Home | `/` |
| About | `/about` |
| 7 portfolio projects | `/projects/{slug}` |
| Privacy, Terms | `/privacy-policy`, `/terms-of-service` |

The four services (Websites & Apps, GTM, AI & Automation, FDE) and their 19 named offerings exist only as tiles and tags on the home page. A search for "AI workflow automation agency" or "website that converts" has no page of ours to land on.

### Blockers to fix before adding pages

1. **Every URL serves the home page's HTML.** `vercel.json` rewrites everything to `/`, and the page title is set in JavaScript after load. So every project page goes out with the home page's canonical (`https://calcera.global/`), description and share card. Google may fold them into the home page. Link previews (LinkedIn, WhatsApp) and AI crawlers that don't run JavaScript see only the home page. Adding pages before fixing this adds duplicates.
2. **Two hosts.** The site serves from `www.calcera.global` (the apex domain redirects there), but the canonical tag, `og:url` and sitemap all say `calcera.global`.
3. **The sitemap lists `#services`, `#work` and `#contact`.** Search engines ignore anchors, so these are noise. It is also written by hand and will drift as pages are added.

## Phase 0: foundations (about 1–2 days) — built 2026-12-19 on `claude/seo-foundations`

- **Prerender every route to its own HTML file at build time.** Each page then ships its own title, description, canonical, share card and JSON-LD before any JavaScript runs. Options: `vite-react-ssg`, or a post-build Puppeteer step that saves each route. `react-helmet-async` is already installed for the head tags. Vercel serves real files before applying rewrites, so the catch-all rewrite can stay for unknown URLs.
- **One canonical host:** `https://www.calcera.global` in canonicals, `og:url`, the sitemap and JSON-LD.
- **Generate the sitemap at build** from the route list and project data. No anchors.
- **Breadcrumbs** (visible, plus `BreadcrumbList` JSON-LD) on every page below the home page.
- **A shared page template** for service, industry and article pages built from the kit, so each new page passes the design gate without a one-off build. Built 2026-12-24 (CAL-47): `src/content/pages.ts` + `src/pages/ContentPage.tsx`; draft pages show only in dev and on preview deploys.

## Phase 1: service pages (the pages that bring enquiries)

```
Services (/services)                          hub: the four pillars and what each sells
├── Websites & Apps (/services/websites-and-apps)
│   ├── Websites that convert (/services/websites-that-convert)
│   ├── Web app development (/services/web-app-development)
│   └── E-commerce development (/services/ecommerce-development)
├── Go-To-Market (/services/go-to-market)
│   ├── SEO (/services/seo)
│   └── Content and social (/services/content-and-social)
├── AI & Automation (/services/ai-and-automation)
│   ├── AI agents (/services/ai-agents)
│   └── Workflow automation (/services/workflow-automation)
└── Forward Deployed Engineering (/services/forward-deployed-engineering)
```

Each URL sits one level under `/services`, flat. The pillar shows in the breadcrumb, not the path, so an offering can move between pillars without its URL changing.

**Every service page holds:**
- What we deliver, as an outcome.
- What's included.
- How an engagement runs (scope, build, run).
- The portfolio projects that prove it.
- Tools we use, shown with their real icons.
- An FAQ (5–6 questions, with `FAQPage` JSON-LD).
- The booking call to action.

An offering only gets its own page if we can write all of that from real work. The other tags stay as tags on the pillar page until we can.

**That's 14 pages:** the hub, 4 pillars and 9 offerings.

## Phase 2: portfolio as a hub

- **Portfolio index** (`/projects`): all projects, filterable by service and industry. Existing `/projects/{slug}` URLs stay as they are. The label stays "Portfolio", never "Case Studies".
- **Each project links to the service pages it proves, and each service page links back.** This two-way linking does the most for SEO.
- **DataBreachRights gets the deepest write-up**, since it covers all four pillars. Add numbers only once the client confirms them (CAL-41).

**That's 1 new page**, plus the 7 existing ones rewired.

## Phase 3: industries (only where we have proof)

| Page | Proof |
|---|---|
| `/industries/legal-services` | DataBreachRights |
| `/industries/retail-and-ecommerce` | Sneaker Seeker, Diamond Dreams |
| `/industries/manufacturing-and-print` | Salcatel Printers |
| `/industries/customer-service` | CallQA Insight |

Each page covers the industry's problems, what we build for it, and its projects. Add a fifth page only when a new client in a new industry gives us proof for it.

**That's 4–5 pages.**

## Phase 4: insights (content that compounds)

- `/insights`, plus one hub article per pillar, then about 2 articles a month in the founder's voice. Article URLs are `/insights/{slug}`, with no dates.
- **Topic clusters:**
  - Outcome as a service and service as software (our positioning).
  - AI agents and n8n automation for small teams.
  - Websites that convert.
  - GTM for B2B services.
  - What forward deployed engineering is.
- **Every article links to its service page**, and each service page lists its latest 3 articles.

**That's 5 pages in the first month**, then growth.

## Later, once phases 1–4 are indexed

- **Comparison pages** (`/compare/agency-vs-in-house`, `/compare/fde-vs-staff-augmentation`): buyers searching these are already close to a decision.
- **Tool pages** (`/automation/n8n`, `/automation/hubspot`, ...): a programmatic set, only for tools we have actually shipped work with.
- **Market or location pages:** left out on purpose (the founder asked not to lead with Colombo). Revisit if we target specific countries.

## Navigation

```mermaid
graph TD
  subgraph Header
    S[Services ▾ mega menu: 4 pillars and their offerings]
    I[Industries ▾]
    P[Portfolio ▾ featured: DataBreachRights]
    N[Insights]
    A[About]
    CTA[Book a consultation]
  end
  subgraph Footer
    F1[Services: 4 pillars]
    F2[Industries]
    F3[Company: About, Portfolio, Insights]
    F4[Legal: Privacy, Terms]
  end
```

- The header goes from 3 items to 5, plus the button, within the 4–7 guideline.
- The footer gains columns, so no page depends on the header alone.
- No orphan pages: every new page is linked from its hub, the footer and at least one related page.

## URL map

| Page | URL | Parent | Nav | Phase |
|---|---|---|---|---|
| Services hub | `/services` | Home | Header | 1 |
| 4 pillar pages | `/services/{pillar}` | Services | Mega menu, footer | 1 |
| 9 offering pages | `/services/{offering}` | Pillar (breadcrumb) | Mega menu | 1 |
| Portfolio index | `/projects` | Home | Header | 2 |
| Projects (existing) | `/projects/{slug}` | Portfolio | Portfolio menu | stays |
| Industry pages | `/industries/{slug}` | Home | Header, footer | 3 |
| Insights | `/insights`, `/insights/{slug}` | Home | Header | 4 |

## Effort and order

| Phase | Pages | Effort | Note |
|---|---|---|---|
| 0 Foundations | 0 new | 1–2 days | Must come first |
| 1 Services | 14 | ~1 week with the template | Copy is the real work |
| 2 Portfolio hub | 1 | 1–2 days | |
| 3 Industries | 4–5 | 2–3 days | |
| 4 Insights | 5, then about 2 a month | Ongoing | |

## Open decisions

1. **Target markets:** which countries or regions we sell to (this changes copy, schema and any later location pages).
2. **Who writes the Insights articles:** the founder, us drafting for the founder's approval, or the n8n + Claude pipeline we run for DataBreachRights.
3. **Pricing:** whether to publish "from" prices or engagement shapes on service pages, which helps conversion and trust.
4. **The phase 1 offering list:** whether these 9 offerings are right.
