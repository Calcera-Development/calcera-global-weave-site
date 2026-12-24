/*
  Service and industry pages (site scaling plan, docs/SITE_SCALING_PLAN.md, phases 1 and 3). Each page is one entry here:
  src/pages/ContentPage.tsx lays it out, src/seo/heads.ts gives it its head, breadcrumbs and JSON-LD, the build
  prerenders it and puts it in the sitemap, and the header's Services menu and the footer link to it. No other file
  needs a change to add a page.

  status "draft": built and shown in `vite dev` and on Vercel preview deploys only, always noindex, never in the sitemap
  or on www.calcera.global. Set it to "live" once the founder has signed off the copy.

  Copy rules (founder, 2026-12-19): real work only, no project counts and no start or founding dates, "Portfolio" never
  "Case Studies", and nothing that leads with Colombo.
*/
import { PILLARS } from "@/components/site/pillars";
import { INDUSTRY_PAGES, CALLQA_PIPELINE } from "./industries";
import type { Board } from "@/components/site/PipelineBoard";
import dbrHome from "@/assets/work/databreachrights-home.jpg";
import diamondCover from "@/assets/work/diamond-dreams.webp";
import tcwCover from "@/assets/work/tcw.webp";

export type PageKind = "service" | "industry" | "compare" | "tool";
/** a diagram spec for the kit's diagram.js (public/assets/diagrams): any layout it draws (hub, lanes, timeline, ...), with real
    icon names from public/assets/icons or "ui:<lucide name>"; layouts and presets in the tasteskill references/diagrams.md */
export type Diagram = { layout: string; alt: string; [k: string]: unknown };

export type ContentPage = {
  kind: PageKind;
  /** the URL slug, under /services or /industries */
  slug: string;
  status: "draft" | "live";
  /** a pillar's own page (level "pillar") or an offering under it (level "offering"); service pages only */
  pillar?: string;
  level?: "pillar" | "offering";
  /** the short name, for breadcrumbs, menus and the footer */
  name: string;
  /** a shorter name for the breadcrumb, where the name wraps on a phone */
  crumb?: string;
  /** the head: under 60 and 160 characters */
  title: string;
  description: string;
  hero: { h1: string; lead: string };
  /** the project whose screenshot fills the hero; its first proof project when left out */
  heroProject?: string;
  /** a screen of its own for the hero, when the hero project's cover is the proof section's picture (no picture twice on a page) */
  heroShot?: { src: string; w: number; h: number; url?: string; alt: string };
  /** the hero's picture as a running board, where every screenshot of the work is already the proof section's */
  heroBoard?: Board;
  /** what an engagement includes: its head beside the thing it delivers, at work (a pipeline board), then the items. Two screens */
  included: { h2: string; lead: string; board: Board; items: { title: string; line: string; icon: string }[] };
  how: {
    h2: string;
    lead: string;
    steps: { name: string; line: string }[];
    /** the stages as a diagram, with the tools used at each */
    diagram: Diagram;
  };
  proof: {
    h2: string;
    lead: string;
    /** the first project leads, beside its screenshot, with what we did for it; any others follow as cards */
    projects: { id: string; line: string; title?: string; did?: string[] }[];
  };
  /** how the work is bought (founder, 2026-12-24: engagement shapes, never prices); the items come from ENGAGEMENTS */
  engage: { h2: string; lead: string; first: EngagementId };
  faq: { h2: string; items: { q: string; a: string }[] };
  /** a comparison page's table (CAL-53): the options as columns, one row per question a buyer weighs; its own screen after the hero */
  compare?: { h2: string; lead: string; icons: string[]; cols: string[]; rows: { label: string; cells: string[] }[] };
};

/* The ways a client can buy the work (founder decision, 2026-12-24: shapes only, no figures). Every service page shows all
   three, the one that fits it most first. Written from what the site already says: written stages, the outcome agreed up
   front, systems we keep running, engineers who stay until the outcome lands. */
export type EngagementId = "project" | "run" | "embed";
export const ENGAGEMENTS: { id: EngagementId; name: string; short: string; icon: string; line: string; fits: string }[] = [
  { id: "project", name: "Fixed project, in steps", short: "Fixed project", icon: "google-docs", line: "One outcome, a written scope and a price per stage. You see each stage's result before the next one starts.", fits: "Websites, shops, launch plans" },
  { id: "run", name: "Build and run services", short: "Build and run", icon: "n8n", line: "We build it, then keep it running: we watch it, fix it and change it as your work changes.", fits: "Agents, workflows, SEO and social" },
  { id: "embed", name: "Engineers in your team", short: "Embedded engineers", icon: "github-icon", line: "Our engineers join your team, work in your systems and stay until the outcome we agreed lands.", fits: "Integrations and internal tools" },
];
export const engagementsFor = (first?: EngagementId) => [...ENGAGEMENTS].sort((a, b) => Number(b.id === first) - Number(a.id === first));

/* /services: the hub over the four pillar pages (CAL-48). */
export const SERVICES_HUB = {
  status: "live" as "draft" | "live",
  name: "Services",
  title: "Services: websites, GTM, AI and engineers | Calcera Global",
  description:
    "Four kinds of work, each bought as an outcome: websites and apps, Go-To-Market, AI agents and automation, and engineers inside your team. From Calcera Global.",
  hero: {
    h1: "Our services: websites, Go-To-Market, AI and engineers",
    lead: "You buy an outcome, not hours: websites on React and WordPress, agents on n8n and Claude, and engineers in your team.",
  },
  pillarsH2: "What we do, in four services",
  pillarsLead: "Pick the one closest to your goal. Each service page shows what it covers, how it runs and the work behind it.",
  engage: { h2: "Three ways to buy our services", lead: "Every engagement starts with a call and a written proposal. These are the shapes it can take." },
  faq: {
    h2: "Questions about our services",
    items: [
      { q: "Which of the four services do we need?", a: "Tell us the outcome you want on the consultation call. We say which services it takes, often more than one, and put it in the written proposal." },
      { q: "Can one engagement cover several services?", a: "Yes. DataBreachRights is one: we look after its website, run its content pipeline and social posts, and advise on its campaigns." },
      { q: "Do you publish prices for your services?", a: "No. Every proposal is priced in stages from a written scope, so you know the cost of each stage before it starts." },
      { q: "How does a services engagement start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
    ],
  },
};
export const hubVisible = SERVICES_HUB.status === "live" || __SHOW_DRAFTS__;

export const CONTENT_PAGES: ContentPage[] = [
  {
    kind: "service",
    slug: "ai-and-automation",
    status: "live", // founder: deploy without a further sign-off (2026-12-24, CAL-48)
    pillar: "ai",
    level: "pillar",
    name: "AI & Automation",
    title: "AI agents and workflow automation | Calcera Global",
    description:
      "Always-on AI agents and n8n workflows that do the repeat work in the background: reading, writing, publishing and replying. Built, then run by Calcera Global.",
    hero: {
      h1: "AI agents and automation for your repeat work",
      lead: "We build agents on n8n and Claude that read, write, publish and reply in the background, then keep them running for you.",
    },
    heroProject: "databreachrights-news-engine",
    heroShot: { src: dbrHome, w: 975, h: 1127, url: "databreachrights.com", alt: "The DataBreachRights home page: its latest breach alerts, written and published by the pipeline" },
    included: {
      h2: "What an automation from us includes",
      lead: "One outcome, agreed in writing, and everything it takes to reach it and keep it there.",
      items: [
        { icon: "n8n", title: "The n8n workflow", line: "Built step by step, from the trigger to the last action, in a form your team can read." },
        { icon: "claude", title: "The Claude steps", line: "Claude reads, writes and decides where a person used to, by rules set out in plain words." },
        { icon: "google-gmail", title: "Workflow connections to your tools", line: "Email, calendars, sheets, your CMS and messaging apps, joined through their own APIs." },
        { icon: "google-sheets", title: "The workflow run log", line: "What came in, what the agent did and what went out, so any result can be checked." },
        { icon: "n8n", title: "Workflow retries and a send ledger", line: "Failed runs try again on the next cycle; a ledger stops anything going out twice." },
        { icon: "google-docs", title: "Automation monitoring and changes", line: "We watch it once it is live and change it when your process changes." },
      ],
      board: {
        label: "The DataBreachRights pipeline at work: breach news comes in, Claude writes an original article, its SEO fields are set, WordPress publishes it, then a social post goes out",
        repo: "databreachrights", ref: "news-engine", run: "Every day", total: "Daily", agent: "Breach news agent", sha: "no prompt",
        steps: [
          { step: "find", name: "Breach news", icon: "chrome", cmd: "several news sources", state: "done", time: "Done" },
          { step: "write", name: "Write article", icon: "claude", cmd: "original, source credited", state: "done", time: "Done" },
          { step: "seo", name: "SEO fields", icon: "google-search-console", cmd: "title and description", state: "done", time: "Done" },
          { step: "publish", name: "Publish", icon: "wordpress", cmd: "with a licensed image", state: "run", time: "Working", end: "Done" },
          { step: "post", name: "Social post", icon: "linkedin-icon", cmd: "planned and posted", state: "wait", end: "Sent" },
        ],
        log: [
          ["find", "<b>$</b>new breach report found"],
          ["find", "checked against the ledger: not yet published"],
          ["write", "<b>$</b>original article written, source credited"],
          ["seo", "<b>$</b>SEO title and description set"],
          ["publish", "<b>$</b>published with a licensed image", true],
          ["publish", "added to the ledger", true],
          ["post", "<b>$</b>social post queued"],
        ],
      },
    },
    how: {
      h2: "How an automation project runs",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Scope the automation", line: "A call to map the work as it is done today, then a written proposal: the outcome, the steps, the tools and the stages." },
        { name: "Build the workflow", line: "We build the workflow and its AI steps against your real data, and show you each run before it goes live." },
        { name: "Run the agents", line: "It goes live on a schedule or on a trigger. We keep it running and report against the outcome we agreed." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools an automation project uses: Google Meet and Google Docs to scope it, n8n and Claude to build it, Gmail and Google Sheets to run it.",
        center: { label: "Your automation", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "n8n", icon: "n8n" },
          { label: "Claude", icon: "claude" },
          { label: "Gmail", icon: "google-gmail" },
          { label: "Sheets", icon: "google-sheets" },
        ],
      },
    },
    proof: {
      h2: "The automation behind DataBreachRights",
      lead: "DataBreachRights is a legal-help site for people hit by data breaches. Its breach coverage is written and published by a pipeline we built and run.",
      projects: [
        {
          id: "databreachrights-news-engine",
          line: "Breach news turned into original articles, published every day.",
          did: [
            "Pulls breach reports from several news sources",
            "Rewrites each as an original article with Claude, its source credited",
            "Publishes it with its SEO title, description and a licensed image",
            "Plans and posts its social updates on its own",
          ],
        },
      ],
    },
    engage: { h2: "Ways to buy an automation", lead: "Most automations are built, then run by us. The other shapes fit when the work is one build, or sits inside your own systems.", first: "run" },
    faq: {
      h2: "Questions about AI and automation",
      items: [
        { q: "What work can an agent take off our hands?", a: "Work that follows the same steps each time: reading incoming news or enquiries, writing from them, publishing, replying and reporting. If you can write the steps down, it can usually run on its own." },
        { q: "Which tools do you build with?", a: "n8n for the workflow and Claude for the steps that read and write, joined to the tools you already use, such as Gmail, Google Sheets and WordPress." },
        { q: "Will the automation replace software we use?", a: "No. The workflow connects to your current tools through their own APIs, so your team keeps working where it works today." },
        { q: "What happens when a workflow run fails?", a: "It tries again on the next cycle, and a ledger of what has gone out stops anything from being sent twice. We see the failure in the run log and fix its cause." },
        { q: "How does an automation project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "service",
    slug: "websites-and-apps",
    status: "live", // founder: deploy without a further sign-off (2026-12-24, CAL-48)
    pillar: "websites",
    level: "pillar",
    name: "Websites & Apps",
    title: "Websites, web apps, online shops and headless builds | Calcera Global",
    description:
      "Websites that convert, web apps, online shops and headless builds, planned content first and built search-ready, with quote, enquiry or order flows.",
    hero: {
      h1: "Websites and web apps that win enquiries",
      lead: "We plan the content first, design it in Figma, then build fast, search-ready websites, web apps, shops and headless builds your team can edit.",
    },
    heroShot: { src: diamondCover, w: 1200, h: 750, alt: "Our homepage mockup for Diamond Dreams: the jeweller's collections up front, with trade enquiry as the main action" },
    included: {
      h2: "What a website from us includes",
      lead: "The strategy, the design and the build, ending in the one action your buyers take: a quote, an enquiry or an order.",
      items: [
        { icon: "google-docs", title: "Website content strategy first", line: "We write the brand and content strategy before any layout, so every page has one job." },
        { icon: "google-search-console", title: "A website page per search", line: "Each service gets its own page, mapped to the searches your buyers really make." },
        { icon: "figma", title: "A web design system", line: "Type, colour and components set down once, so every new page matches the last." },
        { icon: "react", title: "Websites laid out for phones", line: "Built for the phone first, where most visitors arrive, then for the desktop." },
        { icon: "whatsapp-icon", title: "Web enquiry and order flows", line: "A quote form, a WhatsApp enquiry or a full cart and checkout: whichever your buyers use." },
        { icon: "github-icon", title: "Website copy your team edits", line: "Facts and copy live in data files, so your team changes them without a developer." },
      ],
      board: {
        label: "The Salcatel Printers website build: the brand and content strategy, the design system, a page for each capability, structured data and a sitemap, then the quote form",
        repo: "salcatel-printers", ref: "website", run: "Build", total: "MVP", agent: "Website build", sha: "static site",
        steps: [
          { step: "plan", name: "Content strategy", icon: "google-docs", cmd: "brand and content", state: "done", time: "Done" },
          { step: "design", name: "Design system", icon: "figma", cmd: "type, colour, parts", state: "done", time: "Done" },
          { step: "pages", name: "Capability pages", icon: "react", cmd: "one per service", state: "done", time: "Done" },
          { step: "seo", name: "Search ready", icon: "google-search-console", cmd: "structured data, sitemap", state: "run", time: "Working", end: "Done" },
          { step: "quote", name: "Quote form", icon: "google-gmail", cmd: "service, quantity, deadline", state: "wait", end: "Ready" },
        ],
        log: [
          ["plan", "<b>$</b>brand and content strategy written"],
          ["design", "<b>$</b>design system documented"],
          ["pages", "<b>$</b>six capability pages built"],
          ["pages", "industries guide and facility page added"],
          ["seo", "<b>$</b>structured data and sitemap set", true],
          ["seo", "clean URLs, a page per search", true],
          ["quote", "<b>$</b>quote form captures service, quantity and deadline"],
        ],
      },
    },
    how: {
      h2: "How a website project runs",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Scope the website", line: "We review your current site and social pages, then write a proposal: the site map, the features, the SEO plan and the stages." },
        { name: "Design the website", line: "A mockup you can click through at desktop and phone sizes, in your own brand, before anything is built." },
        { name: "Build and launch the website", line: "We build it search-ready and hand it over with its brand, content strategy and design system written down." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a website project uses: Google Meet and Google Docs to scope it, Figma to design it, React and Vercel to build it, Search Console to be found.",
        center: { label: "Your website", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "Figma", icon: "figma" },
          { label: "React", icon: "react" },
          { label: "Vercel", icon: "vercel-icon" },
          { label: "Search Console", icon: "google-search-console" },
        ],
      },
    },
    proof: {
      h2: "Websites and web apps in our portfolio",
      lead: "Salcatel Printers has made print and packaging in-house for three decades. We built the MVP of its first proper website, to turn buyers' searches into quote requests.",
      projects: [
        {
          id: "salcatel-printers",
          line: "A search-ready website that turns procurement searches into quote requests.",
          did: [
            "Wrote the brand and content strategy first",
            "Built a page for each of six capabilities, with its own FAQs",
            "Set up structured data, clean URLs and a sitemap",
            "Kept every fact in one data file the team can edit",
          ],
        },
        { id: "sneaker-seeker", title: "Sneaker Seeker online shop", line: "A storefront and back office, from the product page to order status." },
        { id: "the-car-wash", title: "TCW website plan", line: "A phone-first website plan for a two-branch car care business." },
      ],
    },
    engage: { h2: "Ways to buy a website", lead: "Most websites are a fixed project in stages. A shop or a web app you want us to keep improving can be built, then run by us.", first: "project" },
    faq: {
      h2: "Questions about websites and web apps",
      items: [
        { q: "Do you build websites, web apps, online shops and headless builds?", a: "Yes. Our portfolio has a B2B website, a headless storefront with its own admin for products, stock and orders, and website plans for a jeweller and a car care business." },
        { q: "What does a website project start with?", a: "A call, then a written proposal with the site map, the features, an SEO plan and the stages, each priced on its own." },
        { q: "Can we see the website before it is built?", a: "Yes. We design a mockup or a prototype you can click through at desktop and phone sizes, so you can change it before the build starts." },
        { q: "Will our team be able to edit the website?", a: "Yes. Facts and copy live in data files, so your team updates them without touching the layouts or calling a developer." },
        { q: "Will the website be found in search?", a: "We build it for that: clean URLs, a page for each search intent, structured data and a sitemap, mapped to what your buyers search for." },
      ],
    },
  },
  {
    kind: "service",
    slug: "go-to-market",
    status: "live", // founder: deploy without a further sign-off (2026-12-24, CAL-48)
    pillar: "gtm",
    level: "pillar",
    name: "Go-To-Market (GTM)",
    title: "Go-To-Market: positioning, SEO and content | Calcera Global",
    description:
      "Positioning, SEO, content and social that put what you sell in front of buyers. Calcera Global plans it and keeps it running, as it does for DataBreachRights.",
    hero: {
      h1: "Go-To-Market: positioning, SEO and campaigns",
      lead: "We set your positioning, lay out the pages in Figma, then run the SEO and social posts that keep you in front of buyers.",
    },
    heroShot: { src: dbrHome, w: 975, h: 1127, url: "databreachrights.com", alt: "The DataBreachRights home page: its latest breach alerts, each published with its SEO fields set" },
    included: {
      h2: "What Go-To-Market from us includes",
      lead: "Positioning first, then the pages, content and posts that carry it, all checked against search and social.",
      items: [
        { icon: "google-docs", title: "Positioning and tone of voice", line: "What you sell, to whom and how you sound, written down before any page or post." },
        { icon: "google-search-console", title: "SEO pages for each search", line: "A page for each search your buyers make, with clean URLs, structured data and a sitemap." },
        { icon: "wordpress", title: "SEO fields on every article", line: "Each article goes out with its SEO title, description and focus keyword already set." },
        { icon: "google-meet", title: "Campaign ideas and content", line: "Ongoing advice on what to write and which campaigns to run next." },
        { icon: "linkedin-icon", title: "Social campaigns that run", line: "Social posts planned, posted and improved on their own, from the content you publish." },
        { icon: "figma", title: "Go-To-Market launch plans", line: "The phases, the pages and the timeline from content in hand to launch." },
      ],
      board: {
        label: "The DataBreachRights social run: an article is published, its SEO fields are set, Claude plans the post, it goes out on LinkedIn, then the next posts are adjusted",
        repo: "databreachrights", ref: "social", run: "Every day", total: "Daily", agent: "Social agent", sha: "no prompt",
        steps: [
          { step: "article", name: "New article", icon: "wordpress", cmd: "published", state: "done", time: "Done" },
          { step: "seo", name: "SEO fields", icon: "google-search-console", cmd: "title, description, keyword", state: "done", time: "Done" },
          { step: "plan", name: "Plan the post", icon: "claude", cmd: "from the article", state: "done", time: "Done" },
          { step: "post", name: "Post", icon: "linkedin-icon", cmd: "on schedule", state: "run", time: "Working", end: "Sent" },
          { step: "tune", name: "Improve", icon: "google-sheets", cmd: "next posts adjusted", state: "wait", end: "Done" },
        ],
        log: [
          ["article", "<b>$</b>new article published"],
          ["seo", "<b>$</b>SEO title, description and focus keyword set"],
          ["plan", "<b>$</b>social post planned from the article"],
          ["post", "<b>$</b>post queued for its slot", true],
          ["post", "posted", true],
          ["tune", "<b>$</b>next posts adjusted"],
        ],
      },
    },
    how: {
      h2: "How a Go-To-Market engagement runs",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Set the positioning", line: "We review your site and social pages, then write down who you sell to, what you say and how you sound." },
        { name: "Build the SEO pages", line: "A page for each search your buyers make, each with its SEO fields, structured data and a clear next step." },
        { name: "Run the campaigns", line: "Content and social posts go out on a schedule, and we keep advising on what to run next." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a Go-To-Market engagement uses: Google Meet and Google Docs to set the positioning, Search Console and WordPress for search, LinkedIn and Claude for the posts.",
        center: { label: "Your Go-To-Market", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "Search Console", icon: "google-search-console" },
          { label: "WordPress", icon: "wordpress" },
          { label: "LinkedIn", icon: "linkedin-icon" },
          { label: "Claude", icon: "claude" },
        ],
      },
    },
    proof: {
      h2: "The Go-To-Market behind DataBreachRights",
      lead: "DataBreachRights is a legal-help site for people hit by data breaches. We run its search and social side, and advise on its content and campaigns.",
      projects: [
        {
          id: "databreachrights-news-engine",
          line: "Search-ready articles every day, and social posts that run themselves.",
          did: [
            "Sets the SEO title, description and focus keyword on every article",
            "Credits each article's source, keeping the content original",
            "Plans, posts and improves its social posts on its own",
            "Advises on content and campaign ideas",
          ],
        },
        { id: "salcatel-printers", title: "Salcatel SEO pages", line: "A page for each print search a buyer makes, with structured data and a sitemap." },
        { id: "the-car-wash", title: "TCW positioning", line: "Positioning, tone of voice and a visual system for a car care business." },
      ],
    },
    engage: { h2: "Ways to buy Go-To-Market", lead: "Search and social work best built, then run by us. A positioning or launch plan on its own is a fixed project.", first: "run" },
    faq: {
      h2: "Questions about Go-To-Market",
      items: [
        { q: "What does Go-To-Market cover?", a: "Positioning and tone of voice, SEO pages, content and social posts, and the launch plan that ties them together." },
        { q: "Do you write the Go-To-Market content yourselves?", a: "Yes. We write the positioning and pages, and for DataBreachRights we run a pipeline that writes and publishes original articles every day." },
        { q: "How long does SEO take to work?", a: "Search engines take time to find and rank new pages, so we build the pages and their SEO fields first and judge them by what Search Console shows over the following months." },
        { q: "Can you run our social posts?", a: "Yes. For DataBreachRights the posts are planned, posted and improved on their own, from the articles the site publishes." },
        { q: "How does a Go-To-Market engagement start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "service",
    slug: "forward-deployed-engineering",
    status: "live", // founder: deploy without a further sign-off (2026-12-24, CAL-48)
    pillar: "fde",
    level: "pillar",
    name: "Forward Deployed Engineering (FDE)",
    crumb: "Engineering (FDE)",
    title: "Forward Deployed Engineering (FDE) | Calcera Global",
    description:
      "Forward Deployed Engineering: Calcera Global engineers join your team, work in your systems and stay until the outcome you agreed lands, then hand it over.",
    hero: {
      h1: "Forward Deployed Engineering: engineers in your team",
      lead: "Our engineers join your calls, work in your GitHub and your tools, and stay until the outcome we agreed lands.",
    },
    heroShot: { src: dbrHome, w: 975, h: 1127, url: "databreachrights.com", alt: "The DataBreachRights home page, on the WordPress site and theme we look after" },
    included: {
      h2: "What Forward Deployed Engineering includes",
      lead: "Engineers who work where your team works, on one outcome agreed in writing.",
      items: [
        { icon: "github-icon", title: "Engineers in your repositories", line: "We work in your code and your accounts, so nothing has to move to us." },
        { icon: "google-meet", title: "Engineers on your team calls", line: "We join your planning and reviews, and you talk to the people doing the work." },
        { icon: "n8n", title: "Systems integration engineering", line: "Your tools joined through their own APIs, so data moves without copy and paste." },
        { icon: "react", title: "Internal tools for your team", line: "Dashboards and admin screens built for how your team really works." },
        { icon: "google-docs", title: "Engineering written down", line: "The scope, each decision and how each system works, kept where your team can read it." },
        { icon: "google-calendar", title: "Handover and training for your team", line: "We train your people on what we built and hand it over when the outcome lands." },
      ],
      board: {
        label: "What our engineers look after for DataBreachRights: the WordPress site and theme, the reporting dashboard, the news pipeline, the social posts and the campaign advice",
        repo: "databreachrights", ref: "embedded", run: "Ongoing", total: "Live", agent: "Calcera engineers", sha: "one team",
        steps: [
          { step: "site", name: "Site and theme", icon: "wordpress", cmd: "WordPress", state: "done", time: "Live" },
          { step: "dash", name: "Reporting dashboard", icon: "react", cmd: "built for the team", state: "done", time: "Live" },
          { step: "news", name: "News pipeline", icon: "n8n", cmd: "articles every day", state: "done", time: "Live" },
          { step: "social", name: "Social posts", icon: "linkedin-icon", cmd: "planned and posted", state: "run", time: "Working", end: "Live" },
          { step: "advise", name: "Campaign advice", icon: "google-meet", cmd: "content and ideas", state: "wait", end: "Ongoing" },
        ],
        log: [
          ["site", "<b>$</b>site and theme looked after"],
          ["dash", "<b>$</b>reporting dashboard in use by the team"],
          ["news", "<b>$</b>news pipeline running every day"],
          ["social", "<b>$</b>social posts planned", true],
          ["social", "posted on schedule", true],
          ["advise", "<b>$</b>content and campaign ideas shared"],
        ],
      },
    },
    how: {
      h2: "How an engineering engagement runs",
      lead: "One outcome, agreed in writing before an engineer starts, and a handover planned from day one.",
      steps: [
        { name: "Scope with your team", line: "A call to agree the outcome, then a written proposal: what lands, which systems we work in and the stages." },
        { name: "Embed the engineers", line: "Our engineers join your tools and calls and build in your systems, showing the work as it lands." },
        { name: "Hand it over", line: "We write down how it works, train your team on it and stay until the outcome is in your hands." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a Forward Deployed Engineering engagement uses: Google Meet and Google Calendar to work with your team, GitHub and n8n to build, Google Docs to write it down and hand it over.",
        center: { label: "Your team", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Calendar", icon: "google-calendar" },
          { label: "GitHub", icon: "github-icon" },
          { label: "n8n", icon: "n8n" },
          { label: "React", icon: "react" },
          { label: "Google Docs", icon: "google-docs" },
        ],
      },
    },
    proof: {
      h2: "Our engineers on DataBreachRights",
      lead: "DataBreachRights is a legal-help site for people hit by data breaches. We run most of its digital side, working in its own site and accounts.",
      projects: [
        {
          id: "databreachrights-news-engine",
          line: "Its site, dashboard, content pipeline and social posts, run by our engineers.",
          did: [
            "Look after the WordPress site and its theme",
            "Built the reporting dashboard the team uses",
            "Run the pipeline that writes and publishes its articles",
            "Run its social posts and advise on its campaigns",
          ],
        },
      ],
    },
    engage: { h2: "Ways to buy engineering", lead: "Most engineering work is embedded engineers on one outcome. Systems we build can also be run by us once they land.", first: "embed" },
    faq: {
      h2: "Questions about Forward Deployed Engineering",
      items: [
        { q: "How is Forward Deployed Engineering different from hiring contractors?", a: "Our engineers are tied to an outcome agreed in writing, not to hours. They stay until it lands, then hand it over to your team." },
        { q: "Do our engineers work in your systems or ours?", a: "In yours: your code, your accounts and your tools, so nothing has to move and your team can see everything." },
        { q: "What kind of engineering work fits?", a: "Joining up the tools you already use, internal tools and dashboards for your team, and AI agents and workflows that run inside your systems." },
        { q: "What happens when the engineering engagement ends?", a: "We write down how everything works and train your team on it. If you want, we keep running what we built." },
        { q: "How does an engineering engagement start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "service",
    slug: "websites-that-convert",
    status: "live",
    pillar: "websites",
    level: "offering",
    name: "Websites That Convert",
    title: "Websites that convert visitors into enquiries | Calcera",
    description:
      "Websites built around one action: a quote request, a WhatsApp enquiry or a trade enquiry. Content strategy first, then a fast, search-ready build.",
    hero: {
      h1: "Websites that convert visitors into enquiries",
      lead: "We design each page in Figma around the one action your buyers take, a quote, a WhatsApp message or a trade enquiry, then build it fast.",
    },
    heroShot: { src: tcwCover, w: 1200, h: 750, alt: "Our website proposal for TCW The Car Wash: every service page opens WhatsApp with a pre-written message" },
    included: {
      h2: "What a website that converts includes",
      lead: "Every page has one job, and every job ends in an enquiry your team can act on.",
      items: [
        { icon: "google-docs", title: "One action per website page", line: "Each page is planned around the one step a visitor should take next." },
        { icon: "whatsapp-icon", title: "Enquiries that arrive ready", line: "Forms and messages ask for the service, quantity and deadline, so a reply can be priced." },
        { icon: "google-search-console", title: "Website pages buyers find", line: "A page for each search intent, with clean URLs and structured data." },
        { icon: "figma", title: "A website in your own brand", line: "A visual system grown from your own materials, from the logo to the business card." },
        { icon: "react", title: "Fast websites on a phone", line: "Built for the phone first, where most visitors arrive from search and social." },
        { icon: "google-sheets", title: "Separate paths for each visitor", line: "Trade buyers, franchisees and customers each get their own route to enquire." },
      ],
      board: {
        label: "The enquiry path we planned for TCW The Car Wash: a visitor lands on a service page, picks the service, WhatsApp opens with a pre-written message, and the team replies knowing the job",
        repo: "the-car-wash", ref: "enquiry", run: "Planned", total: "Phase 1", agent: "Website enquiry", sha: "WhatsApp first",
        steps: [
          { step: "land", name: "Service page", icon: "chrome", cmd: "from search or Instagram", state: "done", time: "Done" },
          { step: "pick", name: "Pick a service", icon: "react", cmd: "wash to repairs", state: "done", time: "Done" },
          { step: "open", name: "WhatsApp opens", icon: "whatsapp-icon", cmd: "message pre-written", state: "run", time: "Working", end: "Done" },
          { step: "reply", name: "Team replies", icon: "google-gmail", cmd: "knowing the job", state: "wait", end: "Sent" },
        ],
        log: [
          ["land", "<b>$</b>visitor lands on a service page"],
          ["pick", "<b>$</b>service picked"],
          ["open", "<b>$</b>WhatsApp opened with the service named", true],
          ["open", "branch and job in the message", true],
          ["reply", "<b>$</b>team replies with a price"],
        ],
      },
    },
    how: {
      h2: "How a website that converts is built",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Find the website's one action", line: "We review your site and social pages, then agree the one action each kind of visitor should take." },
        { name: "Design each website page", line: "A homepage direction and a page plan at phone and desktop sizes, before anything is built." },
        { name: "Build and measure the website", line: "We build it search-ready, then watch where enquiries come from and change what does not convert." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a website that converts uses: Google Meet and Google Docs to plan it, Figma to design it, React to build it, WhatsApp and Gmail for the enquiries.",
        center: { label: "Your website", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "Figma", icon: "figma" },
          { label: "React", icon: "react" },
          { label: "WhatsApp", icon: "whatsapp-icon" },
          { label: "Gmail", icon: "google-gmail" },
        ],
      },
    },
    proof: {
      h2: "Websites that convert, in our portfolio",
      lead: "Salcatel Printers needed buyers searching for print and packaging to find it and ask for a quote. We built the MVP of its website around that one action.",
      projects: [
        {
          id: "salcatel-printers",
          line: "A website that turns procurement searches into quote requests.",
          did: [
            "Gave each of six capabilities its own page",
            "Laid out machines and quality checks the way a buyer checks a supplier",
            "Built one quote form for service, quantity and deadline",
            "Mapped every page to a search buyers make",
          ],
        },
        { id: "diamond-dreams", title: "Diamond Dreams website mockup", line: "Separate enquiry paths for wholesale buyers, franchisees and showroom customers." },
      ],
    },
    engage: { h2: "Ways to buy a website that converts", lead: "Most are a fixed project in stages. If you want us to keep improving it, we can build it, then run it.", first: "project" },
    faq: {
      h2: "Questions about websites that convert",
      items: [
        { q: "What makes a website convert?", a: "One clear action per page, an enquiry that asks for what your team needs to reply, and pages buyers can find in search. We plan all three before the design starts." },
        { q: "Which enquiry does the website end in?", a: "Whichever your buyers use: a quote form, a WhatsApp message with the service already named, or a trade enquiry that asks for company and country." },
        { q: "Can you redesign our current website?", a: "Yes. We start by reviewing the site and your social pages, then propose what to keep, what to change and the stages to do it in." },
        { q: "How do we know the website is converting?", a: "We look at where enquiries come from once it is live, and change the pages that do not lead to one." },
        { q: "How does a website project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "service",
    slug: "web-app-development",
    status: "live",
    pillar: "websites",
    level: "offering",
    name: "Web App Development",
    title: "Web app development: dashboards and admins | Calcera Global",
    description:
      "Web apps your team uses every day: reporting dashboards, admins for products, stock and orders, and internal tools. Prototyped first, then built.",
    hero: {
      h1: "Web app development for the work your team does every day",
      lead: "Dashboards, admins and internal tools, prototyped so you can click through them first, then built in GitHub and handed over.",
    },
    heroShot: { src: dbrHome, w: 975, h: 1127, url: "databreachrights.com", alt: "The DataBreachRights home page; its team follows the site's reporting in a dashboard we built" },
    included: {
      h2: "What web app development includes",
      lead: "A web app shaped around how your team really works, from the first clickable prototype to the handover.",
      items: [
        { icon: "figma", title: "A clickable web app prototype", line: "Every screen you can click through before a line of production code." },
        { icon: "google-sheets", title: "The web app's data model", line: "Products, variants, orders or reports set out so the app can grow." },
        { icon: "react", title: "Admin screens in the web app", line: "Orders, customers, stock and promotions managed in one place." },
        { icon: "google-search-console", title: "Reporting dashboard development", line: "The numbers your team follows, in one dashboard instead of exports." },
        { icon: "github-icon", title: "Web app code in your GitHub", line: "The code lives where your team can see it, tested end to end." },
        { icon: "google-docs", title: "One web app, many brands", line: "Brand, colours and copy from one config, so the same build can carry another." },
      ],
      board: {
        label: "The Sneaker Seeker admin: a product is added, its size and colour variants and stock set, an order moves from pending to delivered, then a promotion is set",
        repo: "sneaker-seeker", ref: "admin", run: "Prototype", total: "Demo", agent: "Store admin", sha: "variant matrix",
        steps: [
          { step: "product", name: "Add product", icon: "react", cmd: "photos and details", state: "done", time: "Done" },
          { step: "variants", name: "Variants", icon: "google-sheets", cmd: "size, colour, SKU, stock", state: "done", time: "Done" },
          { step: "order", name: "Order", icon: "google-gmail", cmd: "pending to delivered", state: "run", time: "Working", end: "Done" },
          { step: "promo", name: "Promotion", icon: "figma", cmd: "set for the drop", state: "wait", end: "Live" },
        ],
        log: [
          ["product", "<b>$</b>product added"],
          ["variants", "<b>$</b>size and colour variants set"],
          ["variants", "stock counted per variant"],
          ["order", "<b>$</b>order status: pending", true],
          ["order", "order status: delivered", true],
          ["promo", "<b>$</b>promotion scheduled"],
        ],
      },
    },
    how: {
      h2: "How a web app development project runs",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Map the work the web app does", line: "A call to walk through the work as it is done today, then a written scope of the screens and data." },
        { name: "Prototype the web app", line: "You click through the whole app before we commit to the build, and we scope the smallest version that works." },
        { name: "Build and hand over the web app", line: "We build it in your GitHub against your real data, test it end to end and train your team." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a web app project uses: Google Meet and Google Docs to scope it, Figma to prototype it, React and GitHub to build it, Vercel to run it.",
        center: { label: "Your web app", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "Figma", icon: "figma" },
          { label: "React", icon: "react" },
          { label: "GitHub", icon: "github-icon" },
          { label: "Vercel", icon: "vercel-icon" },
        ],
      },
    },
    proof: {
      h2: "Web apps in our portfolio",
      lead: "DataBreachRights is a legal-help site for people hit by data breaches. Beside the site, we built the dashboard its team uses to follow the reporting.",
      projects: [
        {
          id: "databreachrights-news-engine",
          line: "A reporting dashboard beside the site and its publishing pipeline.",
          did: [
            "Built the reporting dashboard the team uses",
            "Look after the WordPress site and its theme",
            "Connected the dashboard to the content pipeline",
            "Keep both running as the team's needs change",
          ],
        },
        { id: "sneaker-seeker", title: "Sneaker Seeker web app admin", line: "Products, variants, stock, orders and promotions in one admin." },
      ],
    },
    engage: { h2: "Ways to buy web app development", lead: "Most web apps are a fixed project in stages. One you want us to keep extending can be built, then run by us.", first: "project" },
    faq: {
      h2: "Questions about web app development",
      items: [
        { q: "What kind of web app do you build?", a: "Apps a team uses every day: reporting dashboards, admins for products, stock and orders, and internal tools that replace spreadsheets." },
        { q: "Can we try the web app before it is built?", a: "Yes. We prototype every screen so you can click through the whole app, then scope the smallest version that does the job." },
        { q: "Where does the web app's code live?", a: "In your own GitHub, so your team can see it, and it stays yours when the project ends." },
        { q: "Can the web app connect to our other tools?", a: "Yes. It joins the tools you already use through their own APIs, so data does not have to be copied by hand." },
        { q: "How does a web app project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "service",
    slug: "ecommerce-development",
    status: "live",
    pillar: "websites",
    level: "offering",
    name: "E-Commerce Development",
    title: "E-commerce development: stores and admins | Calcera Global",
    description:
      "E-commerce development: a storefront with cart and checkout, and the admin to run it, from size and colour variants to order status. By Calcera Global.",
    hero: {
      h1: "E-commerce development: a shop and the admin to run it",
      lead: "A storefront with cart and checkout, and an admin for variants, stock and orders, prototyped first, then built headless on Shopify or your own backend.",
    },
    heroBoard: {
      label: "The Sneaker Seeker storefront: a shopper browses the shop grid, opens a product, picks a size, checks out as a guest and follows the order",
      repo: "sneaker-seeker", ref: "storefront", run: "Prototype", total: "Demo", agent: "Shop order", sha: "guest checkout",
      steps: [
        { step: "shop", name: "Shop grid", icon: "chrome", cmd: "filters and search", state: "done", time: "Done" },
        { step: "product", name: "Product page", icon: "react", cmd: "size and colour", state: "done", time: "Done" },
        { step: "cart", name: "Cart", icon: "figma", cmd: "wishlist to cart", state: "done", time: "Done" },
        { step: "checkout", name: "Checkout", icon: "google-gmail", cmd: "guest, no account", state: "run", time: "Working", end: "Paid" },
        { step: "status", name: "Order status", icon: "google-sheets", cmd: "pending to delivered", state: "wait", end: "Sent" },
      ],
      log: [
        ["shop", "<b>$</b>shop grid filtered by size"],
        ["product", "<b>$</b>size and colour picked"],
        ["cart", "<b>$</b>added to cart"],
        ["checkout", "<b>$</b>guest checkout", true],
        ["checkout", "order placed", true],
        ["status", "<b>$</b>order status: pending"],
      ],
    },
    included: {
      h2: "What e-commerce development includes",
      lead: "The shop your customers see and the back office your team runs it from, built together.",
      items: [
        { icon: "chrome", title: "The online shop storefront", line: "Shop grid, filters, product pages, wishlist, cart and guest checkout." },
        { icon: "google-sheets", title: "Shop variants and stock", line: "Size, colour, SKU, price and stock for every variant, without spreadsheets." },
        { icon: "react", title: "The e-commerce back office", line: "Orders, customers, inventory and promotions in one admin." },
        { icon: "google-gmail", title: "Customer accounts and orders", line: "Accounts and order status from pending to delivered." },
        { icon: "github-icon", title: "An e-commerce backend", line: "The product data mapped onto a production commerce backend." },
        { icon: "figma", title: "One shop build, many brands", line: "Brand, colours and copy from one config, so the build can carry another store." },
      ],
      board: {
        label: "The Sneaker Seeker admin: a product is added, its size and colour variants and stock set, an order moves from pending to delivered, then a promotion is set",
        repo: "sneaker-seeker", ref: "admin", run: "Prototype", total: "Demo", agent: "Store admin", sha: "variant matrix",
        steps: [
          { step: "product", name: "Add product", icon: "react", cmd: "photos and details", state: "done", time: "Done" },
          { step: "variants", name: "Variants", icon: "google-sheets", cmd: "size, colour, SKU, stock", state: "done", time: "Done" },
          { step: "order", name: "Order", icon: "google-gmail", cmd: "pending to delivered", state: "run", time: "Working", end: "Done" },
          { step: "promo", name: "Promotion", icon: "figma", cmd: "set for the drop", state: "wait", end: "Live" },
        ],
        log: [
          ["product", "<b>$</b>product added"],
          ["variants", "<b>$</b>size and colour variants set"],
          ["variants", "stock counted per variant"],
          ["order", "<b>$</b>order status: pending", true],
          ["order", "order status: delivered", true],
          ["promo", "<b>$</b>promotion scheduled"],
        ],
      },
    },
    how: {
      h2: "How an e-commerce development project runs",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Map the shop and its catalogue", line: "How you sell today, from Instagram to messages, and how your catalogue and variants are run." },
        { name: "Prototype the shop and admin", line: "The storefront and the admin together, so you can click through the whole business before committing." },
        { name: "Build the smallest shop that sells", line: "The version that can take, pay for and fulfil a real order, wired to a production backend." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools an e-commerce project uses: Google Meet and Google Docs to scope it, Figma to prototype it, React and GitHub to build it, Shopify as one choice of backend.",
        center: { label: "Your shop", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "Figma", icon: "figma" },
          { label: "React", icon: "react" },
          { label: "GitHub", icon: "github-icon" },
          { label: "Shopify", icon: "shopify" },
        ],
      },
    },
    proof: {
      h2: "The online shop we built for Sneaker Seeker",
      lead: "Sneaker Seeker resells premium sneakers and streetwear, and sold through Instagram and messages. We prototyped the whole business on screen.",
      projects: [
        {
          id: "sneaker-seeker",
          line: "A storefront and back office, from the product page to order status.",
          did: [
            "Prototyped the storefront and the admin together",
            "Built the size and colour variant matrix the client asked for first",
            "Scoped the smallest version that can take a real order",
            "Mapped the product data onto a production commerce backend",
          ],
        },
      ],
    },
    engage: { h2: "Ways to buy e-commerce development", lead: "Most shops are a fixed project in stages. One you want us to keep running and extending can be built, then run by us.", first: "project" },
    faq: {
      h2: "Questions about e-commerce development",
      items: [
        { q: "Do you build the online shop and the admin?", a: "Yes, together: the storefront your customers use and the admin your team runs the catalogue, stock and orders from." },
        { q: "Can our shop handle many sizes and colours?", a: "Yes. Every variant has its own size, colour, SKU, price and stock, which was the first thing Sneaker Seeker asked for." },
        { q: "Can we see the shop before it is built?", a: "Yes. We prototype the storefront and the admin so you can click through the whole business before committing." },
        { q: "Which e-commerce backend do you use?", a: "The one that fits your catalogue and how you take payment. We map your product data onto it before the build." },
        { q: "How does an e-commerce project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    /* founder, 2026-12-24: "we do headless architecture implementation". Proof is Sneaker Seeker (headless commerce, its
       prototype being wired to a production commerce backend) and DataBreachRights (WordPress written to through its API by n8n) */
    kind: "service",
    slug: "headless-architecture",
    status: "live",
    pillar: "websites",
    level: "offering",
    name: "Headless Architecture",
    crumb: "Headless",
    title: "Headless architecture implementation | Calcera Global",
    description:
      "Headless websites and shops: a fast React front end on its own, reading your CMS or commerce backend through its API, so each can change without the other.",
    hero: {
      h1: "Headless architecture for websites and shops",
      lead: "We split the front end from your CMS or commerce backend: a fast React front end on Vercel, reading WordPress, Shopify or your own backend through its API.",
    },
    /* heroBoard and included.board: the e-commerce page's storefront and admin boards, set after CONTENT_PAGES (below svc) */
    included: {
      h2: "What a headless implementation from us includes",
      lead: "The content and data model, the front end, the backend it reads, and the joins between them, each one able to change without the others.",
      board: undefined as unknown as Board,
      items: [
        { icon: "google-docs", title: "A headless content and data model", line: "Every content type, product field and relation mapped before the build." },
        { icon: "react", title: "A headless React front end", line: "Server-rendered pages, fast on a phone and readable by search engines." },
        { icon: "wordpress", title: "A headless CMS your team edits", line: "Pages and articles in WordPress or another CMS, served to the front end by its API." },
        { icon: "shopify", title: "A headless commerce backend", line: "Products, variants, stock and orders in Shopify or a backend of your own." },
        { icon: "n8n", title: "Headless API integrations", line: "Forms, your CRM and your other tools joined to the backend through their APIs." },
        { icon: "vercel-icon", title: "Headless front end deploys on Vercel", line: "Each change previewed, then deployed, without touching the backend." },
      ],
    },
    how: {
      h2: "How a headless architecture project runs",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Map the headless content and data model", line: "A call on what you publish and sell, then the model and the backend choice in writing." },
        { name: "Prototype the headless front end", line: "Every screen clicked through in Figma before a line of production code." },
        { name: "Build the headless React front end", line: "The React front end built in your GitHub and wired to the backend through its API." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a headless architecture project uses: Google Docs to model it, Figma to prototype it, React and GitHub to build the front end, Vercel to run it, and WordPress or Shopify as the backend it reads.",
        center: { label: "Your headless build", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Docs", icon: "google-docs" },
          { label: "Figma", icon: "figma" },
          { label: "React", icon: "react" },
          { label: "GitHub", icon: "github-icon" },
          { label: "Vercel", icon: "vercel-icon" },
          { label: "WordPress", icon: "wordpress" },
          { label: "Shopify", icon: "shopify" },
        ],
      },
    },
    proof: {
      h2: "Headless builds in our portfolio",
      lead: "Sneaker Seeker resells premium sneakers and streetwear. We prototyped its storefront and admin as a headless build, and are wiring it to a production commerce backend.",
      projects: [
        {
          id: "sneaker-seeker",
          title: "Sneaker Seeker headless shop",
          line: "A headless storefront and admin, from the product page to order status.",
          did: [
            "A storefront and admin prototyped end to end",
            "The product data model mapped onto a headless commerce backend",
            "Brand, colours and copy from one config",
            "One codebase ready to carry other retailers",
          ],
        },
        { id: "databreachrights-news-engine", title: "DataBreachRights WordPress pipeline", line: "WordPress written to through its API, by n8n workflows we run." },
      ],
    },
    engage: { h2: "Ways to buy a headless build", lead: "A headless build is usually a fixed project in stages. A shop you want us to keep improving can be built, then run by us.", first: "project" },
    faq: {
      h2: "Questions about headless architecture",
      items: [
        { q: "What is headless architecture?", a: "The front end your visitors see is built on its own and reads your CMS or commerce backend through its API, so each can change without the other." },
        { q: "When is a headless build worth it?", a: "When the site must be fast on phones, sell or publish at volume, or show the same content in more than one place. A simple brochure site rarely needs it." },
        { q: "Can we keep WordPress or Shopify with a headless build?", a: "Yes. Your team keeps editing in WordPress or Shopify, and the new front end reads it through its API." },
        { q: "Is a headless site good for SEO?", a: "It can be better: the pages are rendered on the server, load fast and keep clean URLs, structured data and a sitemap." },
        { q: "How does a headless project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "service",
    slug: "seo",
    status: "live",
    pillar: "gtm",
    level: "offering",
    name: "SEO",
    title: "SEO: pages, metadata and structured data | Calcera Global",
    description:
      "SEO built into the site: a page for each search, SEO titles, descriptions and focus keywords on every page, structured data and sitemaps. By Calcera Global.",
    hero: {
      h1: "SEO built into every page, from the first build",
      lead: "A page for each search your buyers make, its SEO fields set before it goes live, and the results read in Search Console, in Chrome or on any phone.",
    },
    heroShot: { src: dbrHome, w: 975, h: 1127, url: "databreachrights.com", alt: "The DataBreachRights home page: every article on it goes out with its SEO title, description and focus keyword set" },
    included: {
      h2: "What SEO from us includes",
      lead: "The technical groundwork and the pages on top of it, set up so every new page arrives ready for search.",
      items: [
        { icon: "google-search-console", title: "An SEO page for each search", line: "Pages mapped to the searches your buyers really make, one intent each." },
        { icon: "wordpress", title: "SEO fields on every page", line: "SEO title, description and focus keyword set before a page goes live." },
        { icon: "google-docs", title: "Structured data for search", line: "Organisation, service, FAQ and breadcrumb markup that search engines read." },
        { icon: "chrome", title: "Clean URLs and a sitemap", line: "Readable URLs, a canonical for each page and a sitemap that lists them." },
        { icon: "claude", title: "SEO-ready articles", line: "New articles written with their source credited and their SEO fields set." },
        { icon: "google-sheets", title: "SEO checked in Search Console", line: "We read what search engines show and change the pages that do not rank." },
      ],
      board: {
        label: "An article's SEO on DataBreachRights: the article is written, its SEO title, description and focus keyword are set, a licensed image is added, then it is published",
        repo: "databreachrights", ref: "seo", run: "Every article", total: "Daily", agent: "SEO step", sha: "no prompt",
        steps: [
          { step: "write", name: "Article", icon: "claude", cmd: "source credited", state: "done", time: "Done" },
          { step: "title", name: "SEO title", icon: "google-search-console", cmd: "set", state: "done", time: "Done" },
          { step: "desc", name: "Description", icon: "google-docs", cmd: "set", state: "done", time: "Done" },
          { step: "keyword", name: "Focus keyword", icon: "google-sheets", cmd: "set", state: "run", time: "Working", end: "Done" },
          { step: "publish", name: "Publish", icon: "wordpress", cmd: "with a licensed image", state: "wait", end: "Live" },
        ],
        log: [
          ["write", "<b>$</b>article written, source credited"],
          ["title", "<b>$</b>SEO title set"],
          ["desc", "<b>$</b>meta description set"],
          ["keyword", "<b>$</b>focus keyword set", true],
          ["keyword", "checked before publishing", true],
          ["publish", "<b>$</b>published with a licensed image"],
        ],
      },
    },
    how: {
      h2: "How an SEO engagement runs",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Map the SEO searches", line: "The searches your buyers make, matched to the pages you have and the ones you need." },
        { name: "Build the SEO groundwork", line: "Clean URLs, canonicals, structured data, a sitemap and SEO fields on every page." },
        { name: "Grow the SEO pages", line: "New pages and articles go out search-ready, and we change the ones Search Console shows are not working." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools an SEO engagement uses: Google Docs to map the searches, Search Console and Chrome to check the site, WordPress and Claude for the pages and articles, Google Sheets to track them.",
        center: { label: "Your SEO", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Docs", icon: "google-docs" },
          { label: "Search Console", icon: "google-search-console" },
          { label: "Chrome", icon: "chrome" },
          { label: "WordPress", icon: "wordpress" },
          { label: "Claude", icon: "claude" },
          { label: "Sheets", icon: "google-sheets" },
        ],
      },
    },
    proof: {
      h2: "SEO in our portfolio",
      lead: "DataBreachRights is a legal-help site for people hit by data breaches. Every article its pipeline publishes goes out with its SEO already set.",
      projects: [
        {
          id: "databreachrights-news-engine",
          line: "Every article published SEO-ready, with its metadata set automatically.",
          did: [
            "Sets the SEO title, description and focus keyword on every article",
            "Credits each article's source, keeping the content original",
            "Publishes each one with a licensed image",
            "Stops anything being published twice",
          ],
        },
        { id: "salcatel-printers", title: "Salcatel SEO pages", line: "A page for each print search, with structured data and a sitemap." },
      ],
    },
    engage: { h2: "Ways to buy SEO", lead: "SEO works best built, then run by us, since search keeps changing. The groundwork alone can be a fixed project.", first: "run" },
    faq: {
      h2: "Questions about SEO",
      items: [
        { q: "What does SEO from you cover?", a: "The technical groundwork (URLs, canonicals, structured data, sitemaps), the SEO fields on every page, and new pages and articles built for the searches your buyers make." },
        { q: "How long does SEO take to show?", a: "Search engines take time to find and rank new pages, so we judge the work by what Search Console shows over the following months, not in the first weeks." },
        { q: "Can you do SEO on our current website?", a: "Yes. We check how it is set up today, fix the groundwork, then add the pages it is missing." },
        { q: "Do you write the SEO content too?", a: "Yes. We write the pages, and for DataBreachRights a pipeline writes and publishes original articles with their SEO fields set." },
        { q: "How does an SEO engagement start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "service",
    slug: "content-and-social",
    status: "live",
    pillar: "gtm",
    level: "offering",
    name: "Content & Social",
    title: "Content and social media that run themselves | Calcera",
    description:
      "Original articles and social posts, planned, published and improved on their own, with ongoing advice on content and campaigns. As we run for DataBreachRights.",
    hero: {
      h1: "Content and social media that keep publishing",
      lead: "Original articles and social posts, planned and posted on a schedule, with our advice on what to write next. We run it in Chrome, not in your inbox.",
    },
    heroShot: { src: dbrHome, w: 975, h: 1127, url: "databreachrights.com", alt: "The DataBreachRights home page: its latest breach alerts, each an original article with social posts planned from it" },
    included: {
      h2: "What content and social from us includes",
      lead: "Content written, published and shared on a schedule, without a person at the keyboard for every post.",
      items: [
        { icon: "claude", title: "Original content, sources credited", line: "Each article written fresh from its sources, with the source named." },
        { icon: "wordpress", title: "Content published on a schedule", line: "New articles go out on a recurring schedule, with no manual step." },
        { icon: "linkedin-icon", title: "Social posts planned and posted", line: "Posts planned from what you publish, then posted on their own." },
        { icon: "google-sheets", title: "Social posts that improve", line: "The next posts adjusted from how the last ones did." },
        { icon: "google-meet", title: "Content and campaign ideas", line: "Ongoing advice on what to write and which campaigns to run." },
        { icon: "chrome", title: "Content with licensed images", line: "Every article goes out with an image it is licensed to use." },
      ],
      board: {
        label: "The DataBreachRights social run: an article is published, its SEO fields are set, Claude plans the post, it goes out on LinkedIn, then the next posts are adjusted",
        repo: "databreachrights", ref: "social", run: "Every day", total: "Daily", agent: "Social agent", sha: "no prompt",
        steps: [
          { step: "article", name: "New article", icon: "wordpress", cmd: "published", state: "done", time: "Done" },
          { step: "seo", name: "SEO fields", icon: "google-search-console", cmd: "title, description, keyword", state: "done", time: "Done" },
          { step: "plan", name: "Plan the post", icon: "claude", cmd: "from the article", state: "done", time: "Done" },
          { step: "post", name: "Post", icon: "linkedin-icon", cmd: "on schedule", state: "run", time: "Working", end: "Sent" },
          { step: "tune", name: "Improve", icon: "google-sheets", cmd: "next posts adjusted", state: "wait", end: "Done" },
        ],
        log: [
          ["article", "<b>$</b>new article published"],
          ["seo", "<b>$</b>SEO title, description and focus keyword set"],
          ["plan", "<b>$</b>social post planned from the article"],
          ["post", "<b>$</b>post queued for its slot", true],
          ["post", "posted", true],
          ["tune", "<b>$</b>next posts adjusted"],
        ],
      },
    },
    how: {
      h2: "How a content and social engagement runs",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Set the content and voice", line: "What you write about, for whom and how you sound, written down before the first post." },
        { name: "Build the content pipeline", line: "Sources, writing, publishing and posting joined into one run you can see each step of." },
        { name: "Run the social posts", line: "It publishes and posts on a schedule. We watch it, and advise on campaigns as we go." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a content and social engagement uses: Google Meet and Google Docs to plan it, Claude to write, WordPress to publish, LinkedIn to post and Google Sheets to track it.",
        center: { label: "Your content", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "Claude", icon: "claude" },
          { label: "WordPress", icon: "wordpress" },
          { label: "LinkedIn", icon: "linkedin-icon" },
          { label: "Sheets", icon: "google-sheets" },
        ],
      },
    },
    proof: {
      h2: "The content and social behind DataBreachRights",
      lead: "DataBreachRights is a legal-help site for people hit by data breaches. Its articles and social posts are written, published and posted by a pipeline we run.",
      projects: [
        {
          id: "databreachrights-news-engine",
          line: "Original articles every day, and social posts that run themselves.",
          did: [
            "Turns breach news into original articles, sources credited",
            "Publishes them on a recurring schedule, with no manual step",
            "Plans, posts and improves its social posts on its own",
            "Comes with ongoing advice on content and campaigns",
          ],
        },
      ],
    },
    engage: { h2: "Ways to buy content and social", lead: "Content and social are built, then run by us. A content plan on its own can be a fixed project.", first: "run" },
    faq: {
      h2: "Questions about content and social",
      items: [
        { q: "Is the content original?", a: "Yes. Each article is written fresh from its sources, and names the source it came from." },
        { q: "Who approves the content before it goes out?", a: "You decide. A pipeline can publish on its own, as it does for DataBreachRights, or hold each piece for your approval first." },
        { q: "Which social platforms do you post to?", a: "The ones your buyers use. For DataBreachRights the posts are planned from each article and go out on their own." },
        { q: "Do you also advise on content and campaigns?", a: "Yes. Ongoing advice on what to write and which campaigns to run comes with the work." },
        { q: "How does a content and social engagement start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "service",
    slug: "ai-agents",
    status: "live",
    pillar: "ai",
    level: "offering",
    name: "AI Agents",
    title: "Always-on AI agents for repeat work | Calcera Global",
    description:
      "Always-on AI agents built on Claude and n8n that read, write, decide and reply in the background, with a run log you can check. Built and run by Calcera Global.",
    hero: {
      h1: "AI agents that work in the background, every day",
      lead: "Agents on Claude and n8n that read, write, decide and reply by rules in plain words, with a log of every run you can check.",
    },
    heroShot: { src: dbrHome, w: 975, h: 1127, url: "databreachrights.com", alt: "The DataBreachRights home page: its breach alerts are found, written and published by an agent we run" },
    included: {
      h2: "What an AI agent from us includes",
      lead: "An agent with one job, rules you can read and a record of everything it did.",
      items: [
        { icon: "claude", title: "The AI agent's rules", line: "What the agent reads, writes and decides, set out in plain words you can change." },
        { icon: "chrome", title: "AI agents that watch sources", line: "News, inboxes or forms checked on a schedule, so nothing waits for a person." },
        { icon: "n8n", title: "The agent's workflow", line: "The steps around the AI, from the trigger to the last action, in n8n." },
        { icon: "google-sheets", title: "An AI agent run log", line: "What came in, what the agent did and what went out, for every run." },
        { icon: "google-docs", title: "AI agents that credit sources", line: "Anything the agent writes names where it came from." },
        { icon: "google-gmail", title: "AI agents that reply and report", line: "Replies, posts and reports sent from the tools you already use." },
      ],
      board: {
        label: "The DataBreachRights pipeline at work: breach news comes in, Claude writes an original article, its SEO fields are set, WordPress publishes it, then a social post goes out",
        repo: "databreachrights", ref: "news-engine", run: "Every day", total: "Daily", agent: "Breach news agent", sha: "no prompt",
        steps: [
          { step: "find", name: "Breach news", icon: "chrome", cmd: "several news sources", state: "done", time: "Done" },
          { step: "write", name: "Write article", icon: "claude", cmd: "original, source credited", state: "done", time: "Done" },
          { step: "seo", name: "SEO fields", icon: "google-search-console", cmd: "title and description", state: "done", time: "Done" },
          { step: "publish", name: "Publish", icon: "wordpress", cmd: "with a licensed image", state: "run", time: "Working", end: "Done" },
          { step: "post", name: "Social post", icon: "linkedin-icon", cmd: "planned and posted", state: "wait", end: "Sent" },
        ],
        log: [
          ["find", "<b>$</b>new breach report found"],
          ["find", "checked against the ledger: not yet published"],
          ["write", "<b>$</b>original article written, source credited"],
          ["seo", "<b>$</b>SEO title and description set"],
          ["publish", "<b>$</b>published with a licensed image", true],
          ["publish", "added to the ledger", true],
          ["post", "<b>$</b>social post queued"],
        ],
      },
    },
    how: {
      h2: "How an AI agent project runs",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Write down the agent's job", line: "A call to map the work as it is done today, then the agent's rules and the outcome in writing." },
        { name: "Build the AI agent", line: "We build it against your real data and show you each run before it goes live." },
        { name: "Run the AI agent", line: "It runs on a schedule or a trigger. We watch the run log and change it when your work changes." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools an AI agent project uses: Google Meet and Google Docs to set the agent's job, Claude and n8n to build it, Chrome for its sources and Google Sheets for its run log.",
        center: { label: "Your agent", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "Claude", icon: "claude" },
          { label: "n8n", icon: "n8n" },
          { label: "Chrome", icon: "chrome" },
          { label: "Sheets", icon: "google-sheets" },
        ],
      },
    },
    proof: {
      h2: "The AI agent behind DataBreachRights",
      lead: "DataBreachRights is a legal-help site for people hit by data breaches. An agent we built finds breach news, writes it up and publishes it every day.",
      projects: [
        {
          id: "databreachrights-news-engine",
          line: "Breach news found, written up and published every day by an agent.",
          did: [
            "Watches several news sources for new breach reports",
            "Writes each as an original article with Claude, its source credited",
            "Publishes it with its SEO fields and a licensed image",
            "Logs every run, so nothing goes out twice",
          ],
        },
      ],
    },
    engage: { h2: "Ways to buy an AI agent", lead: "Agents are built, then run by us, since an agent needs watching. One inside your own systems can come with embedded engineers.", first: "run" },
    faq: {
      h2: "Questions about AI agents",
      items: [
        { q: "What can an AI agent do for us?", a: "Work that follows the same steps each time: watching sources or inboxes, writing from them, deciding by your rules, publishing, replying and reporting." },
        { q: "Which AI do your agents use?", a: "Claude for the steps that read, write and decide, inside n8n workflows joined to the tools you already use." },
        { q: "How do we check what the AI agent did?", a: "Every run is logged: what came in, what the agent did and what went out, so any result can be checked." },
        { q: "What if the AI agent gets something wrong?", a: "Its rules are in plain words, so we change them. Where a mistake would cost you, the agent holds its work for a person to approve." },
        { q: "How does an AI agent project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "service",
    slug: "workflow-automation",
    status: "live",
    pillar: "ai",
    level: "offering",
    name: "Workflow Automation",
    title: "Workflow automation with n8n | Calcera Global",
    description:
      "n8n workflows that join your tools and run the repeat steps on a schedule or a trigger, with retries and a ledger so nothing goes out twice. By Calcera Global.",
    hero: {
      h1: "Workflow automation with n8n",
      lead: "n8n workflows that join Gmail, Google Sheets, Slack and your CMS, run on a schedule, and retry on their own when a step fails.",
    },
    heroShot: { src: dbrHome, w: 975, h: 1127, url: "databreachrights.com", alt: "The DataBreachRights home page, kept current by n8n workflows we built and run" },
    included: {
      h2: "What workflow automation from us includes",
      lead: "One workflow for each outcome, laid out step by step so your team can read it, and built to keep going when a step fails. It runs on your schedule or trigger, in your own tools.",
      items: [
        { icon: "n8n", title: "The n8n workflow", line: "Every step from the trigger to the last action, in a form your team can read." },
        { icon: "google-calendar", title: "Workflow schedules and triggers", line: "Runs on a schedule, a new email, a form or a row in a sheet." },
        { icon: "google-gmail", title: "Workflow connections to your tools", line: "Gmail, Google Sheets, your CMS and messaging apps, joined through their own APIs." },
        { icon: "google-sheets", title: "A workflow send ledger", line: "A record of what has gone out, so nothing is sent or published twice." },
        { icon: "github-icon", title: "Workflow retries on failure", line: "A failed run tries again on the next cycle instead of needing a clean-up." },
        { icon: "claude", title: "AI steps in the workflow", line: "Claude reads, writes or decides where a person used to, only where it is needed." },
      ],
      board: {
        label: "An n8n workflow run for DataBreachRights: the schedule starts it, sources are read, the ledger is checked, Claude writes, WordPress publishes, and a failed step retries on the next cycle",
        repo: "databreachrights", ref: "workflow", run: "On schedule", total: "Daily", agent: "n8n workflow", sha: "retry on fail",
        steps: [
          { step: "start", name: "Schedule", icon: "google-calendar", cmd: "recurring", state: "done", time: "Done" },
          { step: "read", name: "Read sources", icon: "rss", cmd: "several news feeds", state: "done", time: "Done" },
          { step: "ledger", name: "Check ledger", icon: "google-sheets", cmd: "not yet published", state: "done", time: "Done" },
          { step: "write", name: "Write", icon: "claude", cmd: "original article", state: "run", time: "Working", end: "Done" },
          { step: "publish", name: "Publish", icon: "wordpress", cmd: "then add to ledger", state: "wait", end: "Live" },
        ],
        log: [
          ["start", "<b>$</b>scheduled run started"],
          ["read", "<b>$</b>news feeds read"],
          ["ledger", "<b>$</b>ledger checked: new item"],
          ["write", "<b>$</b>article written", true],
          ["publish", "<b>$</b>published, added to the ledger"],
          ["publish", "a failed step retries next cycle"],
        ],
      },
    },
    how: {
      h2: "How a workflow automation project runs",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Map the workflow as it is", line: "A call to walk through the steps as your team does them today, then the workflow in writing." },
        { name: "Build the n8n workflow", line: "We build it against your real tools and data, and show you each run before it goes live." },
        { name: "Run the workflow", line: "It runs on its schedule or trigger. We watch it and change it when your process changes." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a workflow automation project uses: Google Meet and Google Docs to map it, n8n to build it, Gmail, Google Sheets and Google Calendar as the tools it joins.",
        center: { label: "Your workflow", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "n8n", icon: "n8n" },
          { label: "Gmail", icon: "google-gmail" },
          { label: "Sheets", icon: "google-sheets" },
          { label: "Calendar", icon: "google-calendar" },
        ],
      },
    },
    proof: {
      h2: "The workflow automation behind DataBreachRights",
      lead: "DataBreachRights is a legal-help site for people hit by data breaches. Its publishing runs on n8n workflows we built, and they keep going when a step fails.",
      projects: [
        {
          id: "databreachrights-news-engine",
          line: "Publishing that runs on a schedule and heals itself when a step fails.",
          did: [
            "Runs on a recurring schedule, with no manual step",
            "Checks a ledger so nothing is published twice",
            "Retries a failed run on the next cycle",
            "Joins news sources, Claude, WordPress and social posting",
          ],
        },
      ],
    },
    engage: { h2: "Ways to buy workflow automation", lead: "Most workflows are built, then run by us. A single workflow you will run yourselves can be a fixed project.", first: "run" },
    faq: {
      h2: "Questions about workflow automation",
      items: [
        { q: "Why do you build workflows in n8n?", a: "Every step is laid out where your team can read it, it joins most tools through their own APIs, and it runs on a schedule or a trigger." },
        { q: "Which tools can a workflow join?", a: "Most tools with an API: Gmail, Google Sheets and Calendar, your CMS, messaging apps and the systems your team already uses." },
        { q: "What happens when a workflow step fails?", a: "The run tries again on the next cycle, and a ledger of what has gone out stops anything from being sent twice." },
        { q: "Does every workflow need AI?", a: "No. Most steps are plain automation. We add Claude only where a step needs reading, writing or a decision." },
        { q: "How does a workflow automation project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
];

/* comparison pages (site scaling plan, "later": CAL-53): buyers searching these are close to a decision. On the shared
   template, with a comparison table after the hero; their boards and diagrams are the matching service page's, so every
   fact on them is one the site already states. pillar: the service pages whose FAQ column links them. */
const svc = (slug: string) => CONTENT_PAGES.find((p) => p.slug === slug)!;
/* the headless page shows the Sneaker Seeker storefront and admin boards, the same as the e-commerce page it sits beside */
{
  const hl = svc("headless-architecture");
  hl.heroBoard = svc("ecommerce-development").heroBoard;
  hl.included.board = svc("ecommerce-development").included.board;
}
export const COMPARE_PAGES: ContentPage[] = [
  {
    kind: "compare",
    slug: "agency-vs-in-house",
    status: "live",
    pillar: "websites",
    name: "Agency vs in-house team",
    title: "Agency vs in-house team for websites and marketing | Calcera Global",
    description: "Agency, in-house team or service as software: how each one handles your website, SEO and content, who runs the work after launch, and when each fits.",
    hero: {
      h1: "Agency vs in-house team for websites",
      lead: "An agency hands the work back; an in-house team must be hired. A third way builds it in Figma, WordPress and n8n, then keeps it running.",
    },
    heroBoard: svc("websites-and-apps").included.board,
    compare: {
      h2: "Agency, in-house team or service as software",
      lead: "The questions buyers weigh before choosing, answered for each option.",
      icons: ["figma", "wordpress", "google-search-console", "n8n"],
      cols: ["An agency", "An in-house team", "Service as software (Calcera)"],
      rows: [
        { label: "What you pay for", cells: ["Hours or a project fee", "Salaries, tools and training", "An outcome, in written stages"] },
        { label: "Who runs it after launch", cells: ["You, once it is handed back", "Your team", "We do, or your team after a handover"] },
        { label: "Where the work lives", cells: ["Often in the agency's accounts", "In your accounts", "In your accounts and tools"] },
        { label: "Skills on hand", cells: ["The agency's team", "Whoever you can hire", "Design, SEO, AI and engineering"] },
        { label: "Seeing the result early", cells: ["At agreed reviews", "Day to day", "A clickable mockup before the build"] },
        { label: "When it fits", cells: ["One-off campaigns", "Work that never stops", "Work that repeats and must keep running"] },
      ],
    },
    included: {
      h2: "What the service as software option includes",
      lead: "The strategy, the site, and the search and content work that keep it found, built in stages and run in your accounts.",
      board: svc("go-to-market").included.board,
      items: [
        { icon: "google-docs", title: "A written website content strategy", line: "Who you sell to and what each page does, before any layout." },
        { icon: "figma", title: "A clickable website mockup", line: "Desktop and phone sizes in your brand, changed before the build." },
        { icon: "react", title: "A website your team edits", line: "Facts and copy in data files, edited without a developer." },
        { icon: "google-search-console", title: "Website SEO pages for each search", line: "Clean URLs, structured data and a sitemap, mapped to buyers' searches." },
        { icon: "wordpress", title: "Website content that keeps publishing", line: "Articles and posts on a schedule, each with its SEO fields set." },
        { icon: "n8n", title: "n8n automations we keep running", line: "Workflows we watch, fix and change as your work changes." },
      ],
    },
    how: { ...svc("websites-and-apps").how, h2: "How a website and marketing project runs" },
    engage: { h2: "Three ways to buy website and marketing work", lead: "A fixed project fits a new site. Search, content and automations work best built, then run by us.", first: "project" },
    proof: {
      h2: "Website and marketing work we run for clients",
      lead: "Salcatel Printers had three decades on press and no website that showed it. We wrote its content strategy, designed it and built the MVP of its first proper website.",
      projects: [
        { id: "salcatel-printers", line: "A search-ready website that turns procurement searches into quote requests.", did: ["The brand and content strategy", "A design system and a page for each capability", "A quote form that asks for the service, quantity and deadline"] },
      ],
    },
    faq: {
      h2: "Questions about agencies and in-house teams",
      items: [
        { q: "Is an agency or an in-house team better for a website?", a: "An agency suits a one-off build you will run yourself. An in-house team suits work that never stops, if you can hire for every skill it needs. Service as software suits work that must keep running without a team to hire." },
        { q: "Who owns the website and its accounts?", a: "You do. We build in your accounts and tools, so nothing has to move when the work ends." },
        { q: "Can we take the work in-house later?", a: "Yes. We write down how everything works and train your team on it before we hand it over." },
        { q: "How does a project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "compare",
    slug: "fde-vs-staff-augmentation",
    status: "live",
    pillar: "fde",
    name: "FDE vs staff augmentation",
    title: "Forward Deployed Engineering vs staff augmentation | Calcera Global",
    description: "Forward Deployed Engineering or staff augmentation: what each one is tied to, who shapes the work, how it ends, and which fits your engineering need.",
    hero: {
      h1: "Forward Deployed Engineering vs staff augmentation",
      lead: "Staff augmentation adds people to your team for the hours you set. Forward Deployed Engineers work in your GitHub and tools on one outcome agreed in writing.",
    },
    heroBoard: svc("workflow-automation").included.board,
    compare: {
      h2: "Staff augmentation or Forward Deployed Engineering",
      lead: "The questions engineering leads weigh before choosing, answered for each option.",
      icons: ["github-icon", "google-meet", "n8n", "react"],
      cols: ["Staff augmentation", "Forward Deployed Engineering"],
      rows: [
        { label: "What it is tied to", cells: ["Hours and tasks you set", "One outcome, agreed in writing"] },
        { label: "Who shapes the work", cells: ["Your team", "Our engineers, with your team"] },
        { label: "Where the work happens", cells: ["In your systems", "In your systems and on your team calls"] },
        { label: "Who owns the code", cells: ["You do", "You do: we build in your repositories"] },
        { label: "How it ends", cells: ["When the contract hours run out", "When the outcome lands, with a handover"] },
        { label: "What is written down", cells: ["Whatever your team asks for", "The scope, each decision and how each system works"] },
        { label: "When it fits", cells: ["A gap in a team that already knows the plan", "An outcome that needs shaping and building"] },
      ],
    },
    included: { ...svc("forward-deployed-engineering").included, h2: "What Forward Deployed Engineering includes", lead: "Engineers who join your calls and build in your systems, with the work written down and handed over." },
    how: { ...svc("forward-deployed-engineering").how, h2: "How a Forward Deployed Engineering engagement runs" },
    engage: { h2: "Three ways to buy engineering work", lead: "Most engineering work is embedded engineers on one outcome. Systems we build can also be run by us once they land.", first: "embed" },
    proof: { ...svc("forward-deployed-engineering").proof, h2: "Forward Deployed Engineering for DataBreachRights" },
    faq: {
      h2: "Questions about FDE and staff augmentation",
      items: [
        { q: "Is Forward Deployed Engineering the same as staff augmentation?", a: "No. Staff augmentation adds people for hours you set. Forward Deployed Engineers are tied to one outcome agreed in writing, and stay until it lands." },
        { q: "When is staff augmentation the better choice?", a: "When your team already knows what to build and only needs more hands for a while." },
        { q: "Do the engineers work in our systems?", a: "Yes: your code, your accounts and your tools, so your team sees everything as it is built." },
        { q: "How does an engineering engagement start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
];

/* tool pages (site scaling plan, "later": CAL-54): only for tools we have delivered client work with, n8n and WordPress so far,
   both from DataBreachRights. Each says what we build with the tool, what it joins, and the project that proves it; boards,
   steps and proof reuse the service pages, so every fact on them is one the site already states. The founder asked for more
   tools on the best stack (2026-12-24), so the set covers every tool with shipped work behind it (Claude, Figma and React too),
   at /tools/ rather than the plan's /automation/. Shopify (offered, no project yet) and the CallQA and AI Comic Book stacks
   (their facts wait on CAL-40) stay out. pillar: the service pages whose FAQ head links them. */
/* AI Comic Book's pipeline (CAL-40: its facts confirmed by the founder, 2026-12-24), for the Next.js and Stripe tool pages */
const COMIC_PIPELINE: Board = {
  label: "The AI Comic Book pipeline at work: a parent uploads one photo, a model learns the child's likeness, Stable Diffusion XL draws the pages, they are made print-ready, and Stripe takes the order",
  repo: "ai-comic-book", ref: "story-builder", run: "Every story", total: "Every story", agent: "Story agent", sha: "one photo",
  steps: [
    { step: "upload", name: "Photo upload", icon: "nextjs", cmd: "one photo of the child", state: "done", time: "Done" },
    { step: "likeness", name: "Learn the likeness", icon: "ui-image", cmd: "a model for this child", state: "done", time: "Done" },
    { step: "draw", name: "Draw the pages", icon: "ui-image", cmd: "Stable Diffusion XL", state: "done", time: "Done" },
    { step: "print", name: "Print-ready pages", icon: "ui-printer", cmd: "300 DPI", state: "run", time: "Working", end: "Done" },
    { step: "order", name: "Order", icon: "stripe", cmd: "Stripe Connect", state: "wait", end: "Paid" },
  ],
  log: [
    ["upload", "<b>$</b>photo uploaded by the parent"],
    ["likeness", "<b>$</b>likeness model trained on the photo"],
    ["draw", "<b>$</b>story pages drawn, the child the same on each"],
    ["print", "<b>$</b>pages rendered at 300 DPI", true],
    ["order", "<b>$</b>printed copy ordered"],
    ["order", "payment taken through Stripe Connect"],
  ],
};

export const TOOL_PAGES: ContentPage[] = [
  {
    kind: "tool",
    slug: "n8n",
    status: "live",
    pillar: "ai",
    name: "n8n development",
    crumb: "n8n",
    title: "n8n development: workflows built and run for you | Calcera Global",
    description: "n8n developers who build your workflows, join them to your tools through their APIs, and keep them running with retries and a send ledger.",
    hero: {
      h1: "n8n development for teams with repeat work",
      lead: "We build n8n workflows that join news feeds, Claude, Google Sheets and WordPress, then keep them running: we watch each run and fix a failed step.",
    },
    heroBoard: svc("workflow-automation").included.board,
    included: {
      h2: "What our n8n development includes",
      lead: "The workflow, what it joins, and the running of it afterwards, so a failed step never needs your team.",
      board: svc("ai-and-automation").included.board,
      items: [
        { icon: "n8n", title: "n8n workflows your team can read", line: "Every step from the trigger to the last action, laid out in n8n." },
        { icon: "rss", title: "n8n triggers and schedules", line: "A workflow starts on a schedule, a new feed item, an email or a form." },
        { icon: "google-sheets", title: "An n8n send ledger", line: "A record of what has gone out, so nothing is sent or published twice." },
        { icon: "claude", title: "Claude steps inside n8n", line: "Claude reads, writes or decides only where a step needs it." },
        { icon: "wordpress", title: "n8n to WordPress publishing", line: "Articles published with their SEO fields set and a licensed image." },
        { icon: "github-icon", title: "n8n runs we watch and fix", line: "A failed run retries on the next cycle; we change the workflow as your work changes." },
      ],
    },
    how: { ...svc("workflow-automation").how, h2: "How an n8n project runs" },
    engage: { h2: "Three ways to buy n8n work", lead: "Most n8n workflows are built, then run by us. One you will run yourselves can be a fixed project.", first: "run" },
    proof: { ...svc("workflow-automation").proof, h2: "The n8n workflows behind DataBreachRights" },
    faq: {
      h2: "Questions about n8n development",
      items: [
        { q: "Why n8n for workflow automation?", a: "Every step is laid out where your team can read it, it joins most tools through their own APIs, and it runs on a schedule or a trigger." },
        { q: "Who runs the n8n workflows once they are built?", a: "We can, watching each run and fixing a failed step, or your team can after a handover." },
        { q: "What happens when an n8n step fails?", a: "The run tries again on the next cycle, and a ledger of what has gone out stops anything being sent twice." },
        { q: "How does an n8n project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "tool",
    slug: "wordpress",
    status: "live",
    pillar: "websites",
    name: "WordPress automation",
    crumb: "WordPress",
    title: "WordPress automation: publishing that runs itself | Calcera Global",
    description: "WordPress automation that writes, sets each article's SEO fields, adds a licensed image and publishes on a schedule, with nothing published twice.",
    hero: {
      h1: "WordPress automation for sites that publish often",
      lead: "Articles written, given their SEO title, description and focus keyword, and published to WordPress on a schedule by n8n, with nothing published twice.",
    },
    heroBoard: svc("seo").included.board,
    included: {
      h2: "What our WordPress automation includes",
      lead: "The publishing pipeline and the site it publishes to, looked after together.",
      board: svc("forward-deployed-engineering").included.board,
      items: [
        { icon: "wordpress", title: "Scheduled WordPress publishing", line: "New articles go live on a recurring schedule, with no manual step." },
        { icon: "google-search-console", title: "WordPress SEO fields set", line: "Each article's SEO title, description and focus keyword, set before it goes live." },
        { icon: "google-docs", title: "Source credit in every WordPress article", line: "Each rewritten article credits the original outlet." },
        { icon: "google-sheets", title: "A WordPress publish ledger", line: "A record of what is live, so nothing is published twice." },
        { icon: "n8n", title: "The n8n workflow behind WordPress", line: "Every step of the publishing laid out where your team can read it." },
        { icon: "react", title: "The WordPress theme and dashboard", line: "We look after the theme, and built a reporting dashboard beside it." },
      ],
    },
    how: {
      h2: "How a WordPress automation project runs",
      lead: "Three stages, each with its own written scope, so you see the result of one before paying for the next.",
      steps: [
        { name: "Map what you publish", line: "A call on what you publish, how often and where it comes from, then the plan in writing." },
        { name: "Build the WordPress pipeline", line: "We build it against your WordPress site and show you each article before it goes live." },
        { name: "Run the WordPress pipeline", line: "It publishes on its schedule. We watch it and change it when your content plan changes." },
      ],
      diagram: { ...svc("workflow-automation").how.diagram, alt: "The tools a WordPress automation project uses: Google Meet and Google Docs to plan it, n8n to build it, and the tools it joins.", center: { label: "Your WordPress site", icon: "/assets/icons/wordpress.svg" } },
    },
    engage: { h2: "Three ways to buy WordPress automation", lead: "Publishing pipelines work best built, then run by us. The site work can be a fixed project.", first: "run" },
    proof: {
      h2: "The WordPress automation behind DataBreachRights",
      lead: "DataBreachRights is a legal-help site for people hit by data breaches. Its WordPress site publishes new breach coverage on a schedule, through a pipeline we built and run.",
      projects: [
        {
          id: "databreachrights-news-engine",
          line: "New articles on WordPress every day, with their SEO fields set.",
          did: [
            "Publishes to WordPress on a recurring schedule",
            "Sets each article's SEO title, description and focus keyword",
            "Credits the original outlet in every article",
            "Checks a ledger so nothing is published twice",
          ],
        },
      ],
    },
    faq: {
      h2: "Questions about WordPress automation",
      items: [
        { q: "Can WordPress publishing run without a person?", a: "Yes. On DataBreachRights new articles are written, given their SEO fields and published on a schedule, with no manual step." },
        { q: "Does it work with our WordPress site?", a: "It publishes through WordPress itself, so it works with your site, theme and plugins as they are." },
        { q: "How is the same article kept from going out twice?", a: "A ledger records what is live, and every run checks it before publishing." },
        { q: "How does a WordPress automation project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "tool",
    slug: "claude",
    status: "live",
    pillar: "ai",
    name: "Claude AI agents",
    crumb: "Claude",
    title: "Claude AI agents built into your workflows | Calcera Global",
    description: "AI agents on Claude that read, write and decide inside your n8n workflows, publishing to WordPress and social, with each step watched and kept running.",
    hero: {
      h1: "Claude AI agents for work that repeats",
      lead: "We put Claude where a person used to read, write or decide, inside n8n workflows that publish to WordPress and LinkedIn, and keep it running.",
    },
    heroBoard: svc("go-to-market").included.board,
    included: {
      h2: "What our Claude agent work includes",
      lead: "Claude only at the steps that need reading, writing or a decision, inside a workflow that does the rest.",
      board: svc("ai-agents").included.board,
      items: [
        { icon: "claude", title: "Claude writing steps", line: "Original articles and posts, written from the sources you choose." },
        { icon: "claude", title: "Claude reading and deciding steps", line: "Claude sorts what comes in and decides what happens next." },
        { icon: "n8n", title: "Claude inside n8n workflows", line: "Every step around Claude laid out in n8n, where your team can read it." },
        { icon: "wordpress", title: "Claude to WordPress publishing", line: "Articles published with their SEO fields set and a licensed image." },
        { icon: "linkedin-icon", title: "Claude-planned social posts", line: "Posts planned from each article, then adjusted from how they did." },
        { icon: "google-sheets", title: "A ledger around every Claude run", line: "A record of what has gone out, so nothing is sent twice." },
      ],
    },
    how: { ...svc("ai-agents").how, h2: "How a Claude agent project runs" },
    engage: { h2: "Three ways to buy Claude agent work", lead: "Agents work best built, then run by us, so they change as your work changes.", first: "run" },
    proof: { ...svc("ai-agents").proof, h2: "The Claude agent behind DataBreachRights" },
    faq: {
      h2: "Questions about Claude AI agents",
      items: [
        { q: "Why build agents on Claude?", a: "It reads and writes well enough to take a step a person used to do, and we use it only at those steps." },
        { q: "Does every step of the workflow use Claude?", a: "No. Most steps are plain automation in n8n. Claude takes only the steps that need reading, writing or a decision." },
        { q: "Who watches the agent once it runs?", a: "We do, fixing a failed step and changing it as your work changes, or your team does after a handover." },
        { q: "How does a Claude agent project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "tool",
    slug: "figma",
    status: "live",
    pillar: "websites",
    name: "Figma web design",
    crumb: "Figma",
    title: "Figma web design: clickable mockups before the build | Calcera Global",
    description: "Websites and shops designed in Figma: a design system in your brand and a clickable mockup at desktop and phone sizes, changed before any build.",
    hero: {
      h1: "Figma web design before any build",
      lead: "We design each website, shop and web app in Figma first: a design system in your brand and a clickable mockup at desktop and phone sizes.",
    },
    heroBoard: svc("ecommerce-development").heroBoard,
    included: {
      h2: "What our Figma design work includes",
      lead: "The system, the screens and the clickable flow, all settled before a line of production code.",
      board: svc("websites-and-apps").included.board,
      items: [
        { icon: "figma", title: "A Figma design system", line: "Type, colour and components set down once, so every page matches." },
        { icon: "figma", title: "A clickable Figma mockup", line: "Desktop and phone sizes in your brand, clicked through before the build." },
        { icon: "google-docs", title: "Content before the Figma layout", line: "Who you sell to and what each page does, written before any screen." },
        { icon: "google-meet", title: "Figma reviews on a call", line: "We walk you through the screens and change them while you watch." },
        { icon: "react", title: "Figma to a React build", line: "The approved screens built as a fast site your team can edit." },
        { icon: "google-search-console", title: "Figma pages mapped to searches", line: "A page for each search a buyer makes, planned in the mockup." },
      ],
    },
    how: { ...svc("websites-and-apps").how, h2: "How a Figma design project runs" },
    engage: { h2: "Three ways to buy design work", lead: "A new site or shop is usually a fixed project, with the Figma mockup as its first stage.", first: "project" },
    proof: { ...svc("websites-and-apps").proof, h2: "Figma design for Salcatel Printers" },
    faq: {
      h2: "Questions about Figma web design",
      items: [
        { q: "Why design in Figma before building?", a: "You click through the site at desktop and phone sizes and change it before the build, when a change costs least." },
        { q: "Do we get the Figma files?", a: "Yes. The design system and the screens are yours, in a Figma file you keep." },
        { q: "Can you design in our existing brand?", a: "Yes. The design system grows from your own logo, colours and materials." },
        { q: "How does a design project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "tool",
    slug: "react",
    status: "live",
    pillar: "websites",
    name: "React development",
    crumb: "React",
    title: "React development: web apps, dashboards and shops | Calcera Global",
    description: "React web apps, dashboards and shop admins, prototyped in Figma first, then built in your GitHub and deployed on Vercel for your team to use.",
    hero: {
      h1: "React development for web apps and dashboards",
      lead: "Web apps, dashboards and shop admins in React, prototyped in Figma first, built in your GitHub and deployed on Vercel.",
    },
    heroBoard: svc("web-app-development").included.board,
    included: {
      h2: "What our React development includes",
      lead: "The app your team uses every day, from the clickable prototype to the deployed build.",
      board: svc("forward-deployed-engineering").included.board,
      items: [
        { icon: "react", title: "React web apps", line: "Screens built for how your team really works, not a template." },
        { icon: "react", title: "Headless React front ends", line: "A React front end reading your CMS or commerce backend through its API." },
        { icon: "figma", title: "A Figma prototype before the React build", line: "Every screen clicked through before a line of production code." },
        { icon: "github-icon", title: "React code in your GitHub", line: "The code lives in your repositories, so nothing has to move to us." },
        { icon: "vercel-icon", title: "React apps deployed on Vercel", line: "Each change deployed and previewed before it goes live." },
        { icon: "google-docs", title: "React apps written down", line: "How each part works, kept where your team can read it." },
      ],
    },
    how: {
      ...svc("web-app-development").how,
      h2: "How a React project runs",
      steps: [
        { name: "Scope the React app", line: "A call on who uses it and what they do, then the screens in writing." },
        { name: "A Figma prototype of the React app", line: "Every screen clicked through and changed before the React build." },
        { name: "Build the React app in your GitHub", line: "Built and deployed on Vercel, each change previewed before it goes live." },
      ],
    },
    engage: { h2: "Three ways to buy React work", lead: "A new app is usually a fixed project in stages; ongoing work fits engineers in your team.", first: "project" },
    proof: { ...svc("web-app-development").proof, h2: "React work in our portfolio" },
    faq: {
      h2: "Questions about React development",
      items: [
        { q: "Why build web apps in React?", a: "It suits screens your team uses every day, and the code stays readable for the next developer." },
        { q: "Where does the React code live?", a: "In your GitHub, so you own it and your team sees every change." },
        { q: "Do you prototype a React app before building it?", a: "Yes. Every screen is clicked through in Figma before the React build starts." },
        { q: "How does a React project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    /* CAL-40 unblocked it: CallQA Insight's facts confirmed (2026-12-24) */
    kind: "tool",
    slug: "supabase",
    status: "live",
    pillar: "websites",
    name: "Supabase development",
    crumb: "Supabase",
    title: "Supabase development: backends for web apps | Calcera Global",
    description: "Supabase backends for web apps and AI tools: the database, sign-in, storage and functions behind the screens, as built for CallQA Insight.",
    hero: {
      h1: "Supabase development for web apps and AI tools",
      lead: "The database, sign-in, storage and functions behind a React web app, on Supabase, as CallQA Insight runs beside the GPT-4 steps that score each call.",
    },
    heroBoard: CALLQA_PIPELINE,
    included: {
      h2: "What our Supabase development includes",
      lead: "The backend a web app or AI tool reads and writes, set up so your team can follow it.",
      board: svc("web-app-development").included.board,
      items: [
        { icon: "supabase", title: "A Supabase database for your app", line: "Tables shaped around the records your team works with." },
        { icon: "supabase", title: "Supabase sign-in and access rules", line: "Who can see and change each record, set at the database." },
        { icon: "supabase", title: "Supabase storage for files", line: "Recordings, documents and images kept beside their records." },
        { icon: "supabase", title: "Supabase edge functions", line: "Server steps such as sending email, kept off the browser." },
        { icon: "react", title: "React screens on a Supabase backend", line: "The dashboards and admins your team uses, reading the data live." },
        { icon: "openai", title: "AI results stored in Supabase", line: "Transcripts, scores and other AI output saved where the app reads them." },
      ],
    },
    how: { ...svc("web-app-development").how, h2: "How a Supabase project runs" },
    engage: { h2: "Three ways to buy Supabase work", lead: "A new backend is usually a fixed project in stages; ongoing work fits engineers in your team.", first: "project" },
    proof: {
      h2: "The Supabase backend behind CallQA Insight",
      lead: "CallQA Insight scores every call in a busy contact centre. Its backend runs on Supabase.",
      projects: [
        {
          id: "callqa-insight",
          line: "Every call transcribed, scored and stored, for 100% call coverage.",
          did: [
            "Built its backend on Supabase",
            "Built the React dashboard that reads them",
            "Score each call with GPT-4 against the centre's call scripts",
            "Flag compliance breaches to managers as calls come in",
          ],
        },
      ],
    },
    faq: {
      h2: "Questions about Supabase development",
      items: [
        { q: "Why build a backend on Supabase?", a: "It gives a web app its database, sign-in, storage and server functions in one place, on Postgres your team can read." },
        { q: "Can Supabase hold AI results?", a: "Yes. CallQA Insight runs on Supabase beside the Whisper and GPT-4 steps that transcribe and score each call." },
        { q: "Who can see the data in a Supabase app?", a: "Only who the access rules allow. We set them at the database, table by table." },
        { q: "How does a Supabase project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "tool",
    slug: "nextjs",
    status: "live",
    pillar: "websites",
    name: "Next.js development",
    crumb: "Next.js",
    title: "Next.js development: web apps that sell | Calcera Global",
    description: "Next.js web apps with AI, payments and print built in, from the screens to the checkout, as built for AI Comic Book's personalised storybooks.",
    hero: {
      h1: "Next.js development for AI web apps",
      lead: "Web apps in Next.js with the AI, payments and orders built in, as AI Comic Book turns one photo of a child into their own story.",
    },
    heroBoard: COMIC_PIPELINE,
    included: {
      h2: "What our Next.js development includes",
      lead: "The app your customers use, with the steps behind it wired in.",
      board: svc("web-app-development").included.board,
      items: [
        { icon: "nextjs", title: "Next.js web apps", line: "Screens rendered fast on the server, then interactive in the browser." },
        { icon: "nextjs", title: "Next.js photo uploads", line: "Customers upload what the app needs, such as one photo of a child." },
        { icon: "ui-image", title: "AI image steps in a Next.js app", line: "Images generated for each customer, the same character on every page." },
        { icon: "stripe", title: "Stripe payments in Next.js", line: "Checkout and payouts through Stripe, inside the app." },
        { icon: "ui-printer", title: "Print-ready output from Next.js", line: "Pages rendered at 300 DPI for a printed copy." },
        { icon: "github-icon", title: "Next.js code in your GitHub", line: "The code lives in your repositories, so nothing has to move to us." },
      ],
    },
    how: { ...svc("web-app-development").how, h2: "How a Next.js project runs" },
    engage: { h2: "Three ways to buy Next.js work", lead: "A new app is usually a fixed project in stages; ongoing work fits engineers in your team.", first: "project" },
    proof: {
      h2: "The Next.js app behind AI Comic Book",
      lead: "AI Comic Book makes a child the hero of their own illustrated story. Its app runs on Next.js.",
      projects: [
        {
          id: "ai-comic-book",
          line: "Over 50,000 custom stories generated in its first year.",
          did: [
            "Built the Next.js app parents upload a photo in",
            "Keep the child the same character on every page",
            "Render the pages at 300 DPI for print",
            "Take orders and payments through Stripe Connect",
          ],
        },
      ],
    },
    faq: {
      h2: "Questions about Next.js development",
      items: [
        { q: "Why build a web app in Next.js?", a: "It renders pages on the server, so they are fast and searchable, then runs as an app in the browser." },
        { q: "Can a Next.js app run AI steps?", a: "Yes. AI Comic Book's app trains a model on one photo and draws every page of the story with it." },
        { q: "Can a Next.js app take payments?", a: "Yes. AI Comic Book takes orders and payments through Stripe Connect inside the app." },
        { q: "How does a Next.js project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
  {
    kind: "tool",
    slug: "stripe",
    status: "live",
    pillar: "websites",
    name: "Stripe integration",
    crumb: "Stripe",
    title: "Stripe integration for web apps and shops | Calcera Global",
    description: "Stripe checkout, payments and payouts built into web apps and online shops, from the order to the confirmation, as built for AI Comic Book's printed stories.",
    hero: {
      h1: "Stripe integration for web apps and online shops",
      lead: "Stripe checkout and payouts built into the app or shop itself, as AI Comic Book takes orders for printed copies of each child's story.",
    },
    heroBoard: svc("ecommerce-development").heroBoard,
    included: {
      h2: "What our Stripe integration includes",
      lead: "Payments where the customer already is, and every order traced to its record.",
      board: COMIC_PIPELINE,
      items: [
        { icon: "stripe", title: "Stripe checkout in your app or shop", line: "Customers pay without leaving the page they ordered on." },
        { icon: "stripe", title: "Stripe Connect payouts", line: "Payments split and paid out to the right accounts." },
        { icon: "stripe", title: "Stripe orders tied to your records", line: "Each payment matched to its order, so status stays right." },
        { icon: "nextjs", title: "Stripe in Next.js apps", line: "Checkout wired into the app's own screens." },
        { icon: "react", title: "Stripe in online shops", line: "A storefront's cart and checkout, paid through Stripe." },
        { icon: "ui-printer", title: "Stripe orders that start fulfilment", line: "A paid order sets off what happens next, such as a print run." },
      ],
    },
    how: { ...svc("ecommerce-development").how, h2: "How a Stripe integration project runs" },
    engage: { h2: "Three ways to buy Stripe integration work", lead: "A checkout is usually a fixed project in stages, built into the app or shop it serves.", first: "project" },
    proof: {
      h2: "The Stripe payments behind AI Comic Book",
      lead: "AI Comic Book sells printed copies of each child's story. Its orders are paid through Stripe Connect.",
      projects: [
        {
          id: "ai-comic-book",
          line: "A 70% repeat purchase rate for its seasonal story packs.",
          did: [
            "Take orders and payments through Stripe Connect",
            "Built the Next.js app the orders are placed in",
            "Render each story at 300 DPI for its printed copy",
            "Keep the child the same character on every page",
          ],
        },
      ],
    },
    faq: {
      h2: "Questions about Stripe integration",
      items: [
        { q: "Can Stripe run inside our own app?", a: "Yes. AI Comic Book takes its orders through Stripe Connect inside its Next.js app." },
        { q: "Can Stripe pay out to more than one account?", a: "Yes. Stripe Connect splits payments and pays them out to the right accounts." },
        { q: "Do you build the shop as well as the payments?", a: "Yes. Our e-commerce work covers the storefront, cart and checkout, and the admin to run it." },
        { q: "How does a Stripe integration project start?", a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." },
      ],
    },
  },
];

/* drafts show in `vite dev` and on Vercel preview deploys only (vite.config.ts sets __SHOW_DRAFTS__) */
export const VISIBLE_PAGES = [...CONTENT_PAGES, ...INDUSTRY_PAGES, ...COMPARE_PAGES, ...TOOL_PAGES].filter((p) => p.status === "live" || __SHOW_DRAFTS__);

const PREFIX: Record<PageKind, string> = { service: "/services", industry: "/industries", compare: "/compare", tool: "/tools" };
export const pathOf = (p: ContentPage) => `${PREFIX[p.kind]}/${p.slug}`;
export const pageAt = (kind: PageKind, slug?: string) => VISIBLE_PAGES.find((p) => p.kind === kind && p.slug === slug);

/** where a pillar links: its own page once there is one, else its tile on the home page */
export const pillarPage = (pillarId: string) => VISIBLE_PAGES.find((p) => p.kind === "service" && p.level === "pillar" && p.pillar === pillarId);
export const offeringsOf = (pillarId: string) => VISIBLE_PAGES.filter((p) => p.kind === "service" && p.level === "offering" && p.pillar === pillarId);
export const industryPages = () => VISIBLE_PAGES.filter((p) => p.kind === "industry");
/** every live tool page, for the footer */
export const toolPages = () => VISIBLE_PAGES.filter((p) => p.kind === "tool");
/** the tool pages a service pillar's pages link to */
export const toolsFor = (pillar?: string) => (pillar ? VISIBLE_PAGES.filter((p) => p.kind === "tool" && p.pillar === pillar) : []);
/** every live comparison page, for the footer */
export const comparePages = () => VISIBLE_PAGES.filter((p) => p.kind === "compare");
/** the comparison pages a service pillar's pages link to */
export const comparesFor = (pillar?: string) => (pillar ? VISIBLE_PAGES.filter((p) => p.kind === "compare" && p.pillar === pillar) : []);
/** the industry page a project proves, if one is live */
export const industryOf = (projectId: string) => industryPages().find((p) => p.proof.projects.some((x) => x.id === projectId));
export const pillarName = (pillarId?: string) => PILLARS.find((p) => p.id === pillarId)?.name;

/** a service or industry page's pipeline board, for an article: "<slug>" for its #included board, "<slug>#hero" for its hero board */
export const boardOf = (ref: string) => {
  const [slug, part] = ref.split("#");
  const p = [...CONTENT_PAGES, ...INDUSTRY_PAGES, ...TOOL_PAGES].find((x) => x.slug === slug);
  return p ? (part === "hero" ? p.heroBoard : p.included.board) : undefined;
};
