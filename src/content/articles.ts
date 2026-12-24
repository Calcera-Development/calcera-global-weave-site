/*
  Insights articles (site scaling plan, phase 4; CAL-52). One entry each: src/pages/Article.tsx lays it out,
  src/seo/heads.ts gives it its head (Article JSON-LD, breadcrumbs), the build prerenders it, and /insights lists it.

  Founder decision (2026-12-24): "We draft, you approve". Every article starts as status "draft": it shows in `vite dev`
  and on Vercel preview deploys only, never on www.calcera.global, until the founder approves it and it is set to "live".
  Facts only from the site's own pages and src/data/projects.ts: no figures, counts or dates, no region named.

  The page is one screen per section (the design gate): each section is its h2 and words on the left, and on the right
  either its visual (a service or industry page's pipeline board) or, with no board, its points as a checklist panel.
*/
export type ArticleSection = {
  h2: string;
  body: string[];
  points?: string[];
  /** the pipeline board of a service or industry page: its slug for its #included board, "<slug>#hero" for its hero board */
  board?: string;
};
export type Article = {
  slug: string;
  status: "draft" | "live";
  /** the service pillar it belongs to (src/components/site/pillars.ts); none for the positioning piece */
  pillar?: string;
  /** the kicker over the h1, and the card's small line on /insights */
  topic: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  /** the card's title on /insights */
  card: string;
  /** the real tool icons on its card (public/assets/icons) */
  icons: string[];
  /** the service page it points to: its path and the words of the link */
  service: { path: string; name: string };
  /** the projects it draws on, by id: the first one's screenshot is the hero's */
  projects: string[];
  sections: ArticleSection[];
};

export const ARTICLES: Article[] = [
  {
    slug: "service-as-software",
    status: "draft",
    topic: "Service as software",
    title: "Service as software: buying an outcome, not hours | Calcera Global",
    description: "What service as software means: a firm builds the system that produces the outcome you want, then keeps it running, and you buy the outcome rather than hours.",
    h1: "Service as software: buying an outcome, not hours",
    lead: "Most firms sell their time and hand the result back for you to run. Service as software sells the result, and keeps the system that makes it running on n8n, Claude and WordPress.",
    card: "Service as software: buying an outcome",
    icons: ["n8n", "claude", "wordpress"],
    service: { path: "/services", name: "See all our services" },
    projects: ["databreachrights-news-engine", "salcatel-printers"],
    sections: [
      {
        h2: "What service as software means",
        body: [
          "When you hire an agency or a consultant, you usually pay for hours. They write the articles or build the site, then hand it back, and running it next month is your job.",
          "Service as software turns that around. The outcome is agreed first. Then we build the system that produces it and keep that system running, the way software you subscribe to keeps working without anyone starting it each morning.",
        ],
        points: [
          "Hours: you set the tasks, pay for the time and run the result yourself.",
          "An outcome: we agree what lands, build what produces it and keep it running.",
          "Your accounts: everything runs where your team can see each step.",
        ],
      },
      {
        h2: "An outcome service at work: DataBreachRights",
        body: [
          "DataBreachRights is a legal-help site for people hit by data breaches. It needs a steady stream of original articles, far more than a small team writes by hand.",
          "So we built a pipeline that does the work. It reads breach reports from several news sources, has Claude write each as an original article that credits its source, sets its SEO fields and publishes it with a licensed image. What we run and report on is the outcome: articles going out.",
        ],
        board: "ai-agents",
      },
      {
        h2: "What an outcome service changes",
        body: ["How the work is agreed and paid for follows the outcome, not the hours spent on it."],
        points: [
          "The outcome is written down before work starts, with the steps and tools that reach it.",
          "The work is split into stages, each with its own scope, so you see one result before paying for the next.",
          "What we build runs in your accounts and tools, so nothing is locked away.",
          "Once it is live, we keep it running and change it when your process changes.",
        ],
      },
      {
        h2: "Three ways to buy a service",
        body: [
          "Not every outcome needs us running it for good. The Salcatel Printers website was a fixed project in steps: the content strategy, the design system, the pages, then the quote form.",
          "A content pipeline is built, then run by us. And some work is best done by engineers who join your team, work in your systems and stay until the outcome lands. Every service page shows all three.",
        ],
        board: "websites-and-apps",
      },
      {
        h2: "When an outcome service fits",
        body: [
          "It fits work that follows the same steps each time. If you can write the steps down, a system can usually run them. Work that is different every time is better bought as a project with a clear end, and we say which it is on the first call.",
        ],
        points: [
          "Reading what comes in and sorting it.",
          "Writing from it: an article, a reply, a summary.",
          "Publishing, posting and reporting on a schedule.",
        ],
      },
    ],
  },
  {
    slug: "ai-agents-and-n8n-automation-for-small-teams",
    status: "draft",
    pillar: "ai",
    topic: "AI & Automation",
    title: "AI agents and n8n automation for small teams | Calcera Global",
    description: "How small teams use AI agents built on n8n and Claude to take repeat work off their hands: what an agent does, which work fits, and what keeps it safe.",
    h1: "AI agents and n8n automation for small teams",
    lead: "Small teams lose their week to work that follows the same steps each time. An agent built on n8n and Claude takes those steps off their hands.",
    card: "AI agents and n8n automation for small teams",
    icons: ["n8n", "claude", "google-gmail"],
    service: { path: "/services/ai-and-automation", name: "See AI & Automation" },
    projects: ["databreachrights-news-engine"],
    sections: [
      {
        h2: "What an AI agent is",
        body: [
          "Here an agent is an n8n workflow with Claude inside it. The workflow holds the steps, from the trigger to the last action. Claude does the steps a person used to do: reading something, writing from it, deciding which way it goes.",
          "It runs on a schedule or on a trigger, such as a new enquiry or a new report, with no one typing a prompt, and you see what it did in its run log.",
        ],
        board: "workflow-automation",
      },
      {
        h2: "Which work fits an AI agent",
        body: ["Work that follows the same steps each time fits best. If you can write the steps down, it can usually run on its own, in the tools your team already uses."],
        points: [
          "Reading incoming news, enquiries or reports, and sorting them.",
          "Writing from them: an article, a reply, a summary.",
          "Publishing to your site or posting to social.",
          "Replying and reporting, in your email, sheets or messaging apps.",
        ],
      },
      {
        h2: "The DataBreachRights AI agent",
        body: [
          "DataBreachRights publishes its breach coverage through an agent we built and run. Each day it finds new breach reports across several news sources and checks each one against a ledger of what is already published.",
          "Claude rewrites each new report as an original article that credits the outlet it came from. The workflow sets its SEO title, description and focus keyword, publishes it on WordPress, adds it to the ledger and queues a social post.",
        ],
        board: "ai-agents",
      },
      {
        h2: "What keeps an automation safe to run",
        body: ["An agent that runs on its own needs guard rails, so a bad day never turns into a mess to clean up by hand."],
        points: [
          "A run log: what came in, what the agent did and what went out.",
          "Retries: a failed run tries again on the next cycle.",
          "A send ledger: nothing is sent or published twice.",
          "Rules in plain words, so your team can read what the agent is told.",
        ],
      },
      {
        h2: "Your first automation workflow",
        body: [
          "Start with one outcome and one workflow. We map the work as it is done today, build the workflow and its AI steps against your real data, and show you each run before it goes live.",
          "Once it runs, we keep it running and report against the outcome we agreed.",
        ],
        board: "content-and-social",
      },
    ],
  },
  {
    slug: "websites-that-convert",
    status: "draft",
    pillar: "websites",
    topic: "Websites & Apps",
    title: "Websites that convert: one job for every page | Calcera Global",
    description: "How to plan a website that turns visitors into enquiries: content strategy first, a page for each search, one clear action, phone-first layouts and copy your team can edit.",
    h1: "Websites that convert: one job for every page",
    lead: "A website that wins enquiries is planned before it is designed in Figma. Each page answers one search and ends in one action: a quote, an enquiry or an order.",
    card: "Websites that convert: one job for every page",
    icons: ["figma", "react", "shopify"],
    service: { path: "/services/websites-that-convert", name: "See Websites That Convert" },
    projects: ["salcatel-printers", "the-car-wash", "diamond-dreams", "sneaker-seeker"],
    sections: [
      {
        h2: "Website content strategy before layout",
        body: [
          "A site that converts starts with what buyers search for, what they check before they ask, and what you want them to do. We write that down as a brand and content strategy before any page is drawn, so every page has one job.",
          "Salcatel Printers had three decades on press and no website that showed it. The strategy came first, and the pages followed from it.",
        ],
        board: "websites-and-apps",
      },
      {
        h2: "A website page for each search",
        body: [
          "Buyers search for the thing they need, not for your company. So each service gets its own page, mapped to the searches buyers really make, with clean URLs, structured data and a sitemap.",
        ],
        points: [
          "A page for each capability, with its products, process and FAQs.",
          "An industries guide for the sectors you serve.",
          "A facility page with the machines and quality checks a buyer looks for.",
        ],
      },
      {
        h2: "One action at the end of every website page",
        body: ["Every page ends in the action your buyers already use, and asks only what you need to reply."],
        points: [
          "A quote form: Salcatel's asks for the service, the quantity and the deadline.",
          "A WhatsApp enquiry: the TCW plan puts it where car care customers already message.",
          "A trade enquiry: the Diamond Dreams mockup gives wholesale buyers their own path.",
          "A cart and checkout: the Sneaker Seeker storefront takes a guest order.",
        ],
      },
      {
        h2: "A website laid out for phones first",
        body: [
          "Most visitors arrive on a phone, so we lay each page out for the phone first, then for the desktop. The TCW website plan was written phone-first, from its service pages to its WhatsApp enquiry, before any code.",
        ],
        board: "websites-that-convert",
      },
      {
        h2: "See the website before it is built",
        body: [
          "A mockup or a prototype you can click through at desktop and phone sizes lets you change the site before the build starts. Sneaker Seeker clicked through its whole business, the storefront and the admin, before committing.",
          "And once it is live, every fact sits in a data file, so your team edits it without calling a developer.",
        ],
        board: "retail-and-ecommerce#hero",
      },
    ],
  },
  {
    slug: "go-to-market-for-b2b-services",
    status: "draft",
    pillar: "gtm",
    topic: "Go-To-Market",
    title: "Go-To-Market for B2B services: positioning before pages | Calcera Global",
    description: "A Go-To-Market plan for a B2B services firm: positioning and tone of voice first, then pages for each search, content on a schedule, social posts that run, and a launch plan.",
    h1: "Go-To-Market for B2B services",
    lead: "A B2B services firm wins buyers who already know what they need. Go-To-Market makes sure they find you, understand you and know what to do next.",
    card: "Go-To-Market for B2B services",
    icons: ["google-search-console", "linkedin-icon", "wordpress"],
    service: { path: "/services/go-to-market", name: "See Go-To-Market" },
    projects: ["databreachrights-news-engine", "salcatel-printers", "the-car-wash"],
    sections: [
      {
        h2: "Go-To-Market starts with positioning",
        body: [
          "Before any page or post, write down what you sell, to whom and how you sound. Every page, article and campaign after that carries the same message, so a buyer meets the same firm wherever they find you.",
          "For TCW, a car care business, the positioning, tone of voice and a visual system were set down before the website plan.",
        ],
        points: [
          "What you sell, in the buyer's words.",
          "Who you sell to, and what they check first.",
          "How you sound, written down for every writer.",
        ],
      },
      {
        h2: "Go-To-Market pages for each search",
        body: [
          "B2B buyers search for the service they need, then check the supplier. A page for each of those searches puts you in front of them while they are looking.",
          "Salcatel Printers now has a page for each print search a buyer makes, laid out the way a procurement buyer checks a supplier.",
        ],
        board: "manufacturing-and-print#hero",
      },
      {
        h2: "Go-To-Market content on a schedule",
        body: [
          "Search rewards a steady stream of useful content. DataBreachRights publishes original, search-ready articles every day through a pipeline we run, each with its SEO title, description and focus keyword set before it goes out.",
        ],
        board: "seo",
      },
      {
        h2: "Go-To-Market social campaigns that run themselves",
        body: [
          "Social posts can come from the content you already publish. For DataBreachRights they are planned, posted and improved on their own, with ongoing advice on what to write and which campaigns to run next.",
        ],
        board: "content-and-social",
      },
      {
        h2: "A Go-To-Market launch plan",
        body: [
          "The plan ties it together: the phases, the pages and the timeline from content in hand to launch. Search engines take time to rank new pages, so we judge them by what Search Console shows over the following months, not the first week.",
        ],
        points: [
          "Review your site and social pages, then write the positioning.",
          "Build a page for each search, with its SEO fields and a next step.",
          "Put content and social posts on a schedule.",
        ],
      },
    ],
  },
  {
    slug: "what-is-forward-deployed-engineering",
    status: "draft",
    pillar: "fde",
    topic: "Forward Deployed Engineering",
    title: "What forward deployed engineering is, and when it fits | Calcera Global",
    description: "Forward deployed engineering explained: engineers who join your team, work in your systems on one outcome agreed in writing, and stay until it lands.",
    h1: "What forward deployed engineering is",
    lead: "Forward deployed engineers join your calls, work in your GitHub and your tools, and stay until one outcome, agreed in writing, is in your hands.",
    card: "What forward deployed engineering is",
    icons: ["github-icon", "react", "n8n"],
    service: { path: "/services/forward-deployed-engineering", name: "See the FDE service" },
    projects: ["databreachrights-news-engine"],
    sections: [
      {
        h2: "Forward deployed engineering, defined",
        body: [
          "A forward deployed engineer works where your team works. They join your planning and reviews, build in your code and your accounts, and talk to your people directly.",
          "They are there for one outcome, agreed in writing before they start, and they stay until it lands.",
        ],
        points: [
          "In your repositories and accounts, so nothing moves to us.",
          "On your team calls, so you talk to the people doing the work.",
          "On one outcome, with its handover planned from day one.",
        ],
      },
      {
        h2: "How it differs from engineering contractors",
        body: [
          "A contractor is usually tied to hours: you set the tasks and pay for the time. Forward deployed engineers are tied to an outcome instead. They help shape the work, take it to the result you agreed, then hand it over.",
          "Because they work in your systems, your team sees everything as it is built.",
        ],
        board: "forward-deployed-engineering",
      },
      {
        h2: "Engineering work that fits",
        body: ["It fits work that has to live inside your own systems rather than ours."],
        points: [
          "Joining up the tools you use through their own APIs, so data moves without copy and paste.",
          "Internal tools, dashboards and admin screens built for how your team works.",
          "AI agents and workflows that run inside your systems.",
        ],
      },
      {
        h2: "An engineering engagement in three stages",
        body: ["Each stage has its own written scope."],
        points: [
          "Agree the outcome on a call, then a written proposal: what lands, which systems we work in, the stages.",
          "Our engineers join your tools and calls and build in your systems, showing the work as it lands.",
          "We write down how it works, train your team and stay until the outcome is yours.",
        ],
      },
      {
        h2: "Engineering inside DataBreachRights",
        body: [
          "For DataBreachRights, a legal-help site for people hit by data breaches, our engineers work in its own site and accounts. They look after its WordPress site and theme, built the reporting dashboard its team uses, and run its content pipeline.",
          "When an engagement ends, the scope, each decision and how each system works are written down where your team can read them.",
        ],
        board: "workflow-automation",
      },
    ],
  },
];

export const visibleArticles = () => ARTICLES.filter((a) => a.status === "live" || __SHOW_DRAFTS__);
export const insightsVisible = () => visibleArticles().length > 0;
export const articleAt = (slug?: string) => visibleArticles().find((a) => a.slug === slug);
export const pathOfArticle = (a: Article) => `/insights/${a.slug}`;
/** the latest articles of a service pillar (the newest is last in ARTICLES), for its service pages */
export const articlesFor = (pillar?: string, n = 3) => (pillar ? visibleArticles().filter((a) => a.pillar === pillar).reverse().slice(0, n) : []);
export const INSIGHTS = {
  title: "Insights: websites, Go-To-Market, AI and engineering | Calcera Global",
  description: "Notes from our client work on websites that convert, Go-To-Market, AI agents and n8n automation, and forward deployed engineering.",
  h1: "Insights on websites, Go-To-Market and AI work",
  lead: "What we have learned building and running websites, search and social, and AI agents on n8n, Claude, WordPress and Figma for our clients.",
  listH2: "Articles on our four services",
  listLead: "Each article explains one way of working and the client project it comes from, then points to the service behind it.",
  moreH2: "Articles on Go-To-Market and engineering",
  board: "ai-and-automation",
};
