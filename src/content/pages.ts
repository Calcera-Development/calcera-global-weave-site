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
import type { Board } from "@/components/site/PipelineBoard";
import dbrHome from "@/assets/work/databreachrights-home.jpg";
import diamondCover from "@/assets/work/diamond-dreams.webp";

export type PageKind = "service" | "industry";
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
    title: "Websites, web apps and online shops | Calcera Global",
    description:
      "Websites that convert, web apps and online shops, planned content first and built search-ready, with quote, enquiry or order flows. By Calcera Global.",
    hero: {
      h1: "Websites and web apps that win enquiries",
      lead: "We plan the content first, design it in Figma, then build fast, search-ready websites, web apps and shops your team can edit.",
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
        { q: "Do you build websites, web apps and online shops?", a: "Yes. Our portfolio has a B2B website, a storefront with its own admin for products, stock and orders, and website plans for a jeweller and a car care business." },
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
];

/* drafts show in `vite dev` and on Vercel preview deploys only (vite.config.ts sets __SHOW_DRAFTS__) */
export const VISIBLE_PAGES = CONTENT_PAGES.filter((p) => p.status === "live" || __SHOW_DRAFTS__);

const PREFIX: Record<PageKind, string> = { service: "/services", industry: "/industries" };
export const pathOf = (p: ContentPage) => `${PREFIX[p.kind]}/${p.slug}`;
export const pageAt = (kind: PageKind, slug?: string) => VISIBLE_PAGES.find((p) => p.kind === kind && p.slug === slug);

/** where a pillar links: its own page once there is one, else its tile on the home page */
export const pillarPage = (pillarId: string) => VISIBLE_PAGES.find((p) => p.kind === "service" && p.level === "pillar" && p.pillar === pillarId);
export const offeringsOf = (pillarId: string) => VISIBLE_PAGES.filter((p) => p.kind === "service" && p.level === "offering" && p.pillar === pillarId);
export const industryPages = () => VISIBLE_PAGES.filter((p) => p.kind === "industry");
export const pillarName = (pillarId?: string) => PILLARS.find((p) => p.id === pillarId)?.name;
