/*
  One place for every page's head: title, description, canonical, share card, breadcrumbs and JSON-LD.
  The browser applies it with usePageHead (client navigation); the build writes it into each page's own
  HTML file (scripts/prerender.mjs), so crawlers and link previews see the right page without JavaScript.
  A new page adds its path here and to PAGES; the sitemap is generated from PAGES.
*/
import { projects } from "@/data/projects";
import { PORTFOLIO } from "@/content/portfolio";
import { ARTICLES, INSIGHTS, visibleArticles, pathOfArticle } from "@/content/articles";
import { VISIBLE_PAGES, SERVICES_HUB, hubVisible, pathOf, pillarPage, pillarName, type ContentPage } from "@/content/pages";

export const SITE = "https://www.calcera.global";
export const ORG_ID = `${SITE}/#organization`;
const DEFAULT_IMAGE = { url: `${SITE}/og-image.png`, width: 1080, height: 1080, alt: "The Calcera Global logo" };

export type Crumb = { name: string; path: string };
export type PageHead = {
  path: string;
  title: string;
  description: string;
  ogType?: "website" | "article" | "profile";
  image?: { url: string; width: number; height: number; alt: string };
  crumbs?: Crumb[];
  jsonLd?: Record<string, unknown>[];
  noindex?: boolean;
  /** sitemap only */
  priority?: number;
};

export const abs = (path: string) => (path === "/" ? `${SITE}/` : `${SITE}${path}`);
const HOME: Crumb = { name: "Home", path: "/" };

/* a crumb that points at a home-page section (/#work) shows on the page but is left out of the JSON-LD: search engines drop the #part */
const breadcrumbLd = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.filter((c) => !c.path.includes("#")).map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
});

const home: PageHead = {
  path: "/",
  title: "Calcera Global: Service as software for enterprise teams",
  description:
    "Outcome as a Service for enterprise teams: you agree the outcome, we build the websites, Go-To-Market, AI agents and engineering on AWS, Azure or Google Cloud.",
  priority: 1,
  jsonLd: [
    { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE}/#website`, url: abs("/"), name: "Calcera Global", publisher: { "@id": ORG_ID } },
  ],
};

const about: PageHead = {
  path: "/about",
  title: "About Calcera: service as software for enterprise teams",
  description:
    "Outcome as a Service for enterprise teams: you agree the outcome, Calcera Global builds it on AWS, Azure or Google Cloud and keeps it running.",
  ogType: "profile",
  crumbs: [HOME, { name: "About", path: "/about" }],
  priority: 0.8,
  jsonLd: [{ "@context": "https://schema.org", "@type": "AboutPage", url: abs("/about"), name: "About Calcera Global", about: { "@id": ORG_ID } }],
};

const legal = (path: string, name: string, title: string, description: string): PageHead => ({
  path,
  title,
  description,
  crumbs: [HOME, { name, path }],
  priority: 0.2,
});

/* the Portfolio index (CAL-50): every project, filtered by service (src/pages/Portfolio.tsx) */
const PORTFOLIO_CRUMB: Crumb = { name: "Portfolio", path: "/projects" };
const portfolioHead: PageHead = {
  path: "/projects",
  title: "Portfolio: websites, Go-To-Market and AI projects | Calcera Global",
  description: "Client projects by Calcera Global, each marked with its real stage: websites, search and campaigns, AI agents and automation, filtered by service.",
  crumbs: [HOME, PORTFOLIO_CRUMB],
  priority: 0.8,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Calcera Global portfolio",
      url: abs("/projects"),
      publisher: { "@id": ORG_ID },
      hasPart: projects.map((p) => ({ "@type": "CreativeWork", name: p.title, url: abs(`/projects/${p.id}`) })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: PORTFOLIO.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const projectHeads: PageHead[] = projects.map((p) => {
  const path = `/projects/${p.id}`;
  const image = p.cover
    ? { url: p.cover.startsWith("http") ? p.cover : `${SITE}${p.cover}`, width: 1200, height: 750, alt: `${p.title}, ${p.category.toLowerCase()}` }
    : undefined;
  return {
    path,
    title: `${p.title}: ${p.category} | Calcera Global`,
    description: p.description.length + p.title.length + 2 <= 160 ? `${p.title}: ${p.description}` : p.description,
    ogType: "article",
    image,
    crumbs: [HOME, PORTFOLIO_CRUMB, { name: p.title, path }],
    priority: 0.7,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: p.title,
        headline: `${p.title}: ${p.category}`,
        description: p.description,
        url: abs(path),
        ...(image ? { image: image.url } : {}),
        ...(p.liveUrl ? { sameAs: p.liveUrl } : {}),
        creator: { "@id": ORG_ID },
        keywords: p.technologies.join(", "),
      },
    ],
  };
});

/* service and industry pages (src/content/pages.ts). A pillar sits under Services (the home page's tiles until /services
   is built); an offering under its pillar; an industry under the home page. A draft is noindex, so it stays out of the sitemap */
/* the Services crumb points at the /services hub once it is visible, else at the home page's #services */
const SERVICES: Crumb = { name: "Services", path: hubVisible ? "/services" : "/#services" };

const servicesHub: PageHead[] = hubVisible
  ? [{
      path: "/services",
      title: SERVICES_HUB.title,
      description: SERVICES_HUB.description,
      crumbs: [HOME, { name: "Services", path: "/services" }],
      noindex: SERVICES_HUB.status !== "live",
      priority: 0.9,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: SERVICES_HUB.title,
          description: SERVICES_HUB.description,
          url: abs("/services"),
          publisher: { "@id": ORG_ID },
          hasPart: VISIBLE_PAGES.filter((c) => c.kind === "service" && c.level === "pillar").map((c) => ({ "@type": "Service", name: c.name, url: abs(pathOf(c)) })),
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: SERVICES_HUB.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ],
    }]
  : [];
const contentCrumbs = (c: ContentPage): Crumb[] => {
  const self = { name: c.crumb ?? c.name, path: pathOf(c) };
  if (c.kind === "industry" || c.kind === "compare" || c.kind === "tool") return [HOME, self];
  if (c.level === "offering" && c.pillar) {
    const pp = pillarPage(c.pillar);
    return [HOME, SERVICES, pp ? { name: pp.name, path: pathOf(pp) } : { name: pillarName(c.pillar) ?? "Services", path: `/#${c.pillar}` }, self];
  }
  return [HOME, SERVICES, self];
};

const contentHeads: PageHead[] = VISIBLE_PAGES.map((c) => {
  const path = pathOf(c);
  const lead = projects.find((p) => p.id === (c.heroProject ?? c.proof.projects[0]?.id));
  const image = lead?.cover && !lead.coverIsMark ? { url: `${SITE}${lead.cover}`, width: 1200, height: 750, alt: `${lead.title}, a project behind ${c.name}` } : undefined;
  return {
    path,
    title: c.title,
    description: c.description,
    image,
    crumbs: contentCrumbs(c),
    noindex: c.status !== "live",
    priority: c.level === "pillar" ? 0.9 : 0.8,
    jsonLd: [
      c.kind === "service"
        ? { "@context": "https://schema.org", "@type": "Service", name: c.name, serviceType: c.name, description: c.description, url: abs(path), provider: { "@id": ORG_ID } }
        : { "@context": "https://schema.org", "@type": "WebPage", name: c.title, description: c.description, url: abs(path), publisher: { "@id": ORG_ID } },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
});

/* Insights (CAL-52): the index and one head per article. A draft is noindex (left out of the sitemap); the index is
   noindex until one article is live. */
const INSIGHTS_CRUMB: Crumb = { name: "Insights", path: "/insights" };
const insightsLive = ARTICLES.some((a) => a.status === "live");
const insightsHeads: PageHead[] = visibleArticles().length
  ? [
      {
        path: "/insights",
        title: INSIGHTS.title,
        description: INSIGHTS.description,
        crumbs: [HOME, INSIGHTS_CRUMB],
        noindex: !insightsLive,
        priority: 0.7,
        jsonLd: [{
          "@context": "https://schema.org", "@type": "CollectionPage", name: INSIGHTS.h1, description: INSIGHTS.description, url: abs("/insights"), publisher: { "@id": ORG_ID },
          hasPart: visibleArticles().map((a) => ({ "@type": "Article", headline: a.h1, url: abs(pathOfArticle(a)) })),
        }],
      },
      ...visibleArticles().map((a): PageHead => {
        const lead = projects.find((p) => p.id === a.projects[0]);
        const image = lead?.cover && !lead.coverIsMark ? { url: `${SITE}${lead.cover}`, width: 1200, height: 750, alt: `${lead.title}, a project behind this article` } : undefined;
        return {
          path: pathOfArticle(a),
          title: a.title,
          description: a.description,
          ogType: "article",
          image,
          crumbs: [HOME, INSIGHTS_CRUMB, { name: a.card, path: pathOfArticle(a) }],
          noindex: a.status !== "live",
          priority: 0.6,
          jsonLd: [{
            "@context": "https://schema.org", "@type": "Article", headline: a.h1, description: a.description, url: abs(pathOfArticle(a)),
            mainEntityOfPage: abs(pathOfArticle(a)), author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID },
            ...(image ? { image: image.url } : {}), about: a.topic,
          }],
        };
      }),
    ]
  : [];

export const NOT_FOUND: PageHead = {
  path: "/404",
  title: "Page not found | Calcera Global",
  description: "That page is not on calcera.global. Start from the home page or book a consultation.",
  noindex: true,
};

/** every indexable page, in sitemap order */
export const PAGES: PageHead[] = [
  home,
  about,
  ...servicesHub,
  ...contentHeads,
  portfolioHead,
  ...projectHeads,
  ...insightsHeads,
  legal("/privacy-policy", "Privacy policy", "Privacy policy | Calcera Global", "How Calcera Global collects, uses and protects the details you send through calcera.global."),
  legal("/terms-of-service", "Terms of service", "Terms of service | Calcera Global", "The terms that apply when you use calcera.global or work with Calcera Global."),
  /* sent to clients by link only: noindex keeps it out of search, the sitemap and llms.txt */
  { path: "/client-review", title: "Write a review | Calcera Global", description: "Tell us how your project with Calcera Global went: a star rating and a few lines in your own words.", noindex: true },
];

/* a title search shows whole: at most 60 characters. Past that the brand suffix shortens to "| Calcera", then goes
   (the brand still reaches search through og:site_name and the Organization JSON-LD) */
const BRAND = " | Calcera Global";
function fitTitle(t: string) {
  if (t.length <= 60 || !t.endsWith(BRAND)) return t;
  const body = t.slice(0, -BRAND.length);
  return body.length + 10 <= 60 ? `${body} | Calcera` : body;
}
for (const h of PAGES) h.title = fitTitle(h.title);

export const headFor = (path: string): PageHead => {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return PAGES.find((h) => h.path === clean) ?? NOT_FOUND;
};

/** the JSON-LD a page carries: its own blocks plus its breadcrumb trail */
export const pageLd = (h: PageHead) => [...(h.jsonLd ?? []), ...(h.crumbs ? [breadcrumbLd(h.crumbs)] : [])];

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** the page's head tags as HTML, for the build (the same tags usePageHead keeps current in the browser) */
export const headHtml = (h: PageHead) => {
  const img = h.image ?? DEFAULT_IMAGE;
  const url = abs(h.path === "/404" ? "/" : h.path);
  const lines = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    h.noindex ? `<meta name="robots" content="noindex, follow" />` : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    h.noindex ? "" : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:type" content="${h.ogType ?? "website"}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img.url}" />`,
    `<meta property="og:image:width" content="${img.width}" />`,
    `<meta property="og:image:height" content="${img.height}" />`,
    `<meta property="og:image:alt" content="${esc(img.alt)}" />`,
    `<meta name="twitter:title" content="${esc(h.title)}" />`,
    `<meta name="twitter:description" content="${esc(h.description)}" />`,
    `<meta name="twitter:image" content="${img.url}" />`,
    `<script type="application/ld+json" id="page-ld">${JSON.stringify(pageLd(h)).replace(/</g, "\\u003c")}</script>`,
  ];
  return lines.filter(Boolean).join("\n  ");
};

export { DEFAULT_IMAGE };
