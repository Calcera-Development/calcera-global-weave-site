/* the Portfolio index (/projects, CAL-50): its words, the order of its cards and each card's line. Facts only from the projects. */
export const PORTFOLIO = {
  h1: "Portfolio: websites, Go-To-Market and AI work",
  lead: "Live sites, prototypes and proposals for clients, each marked with its real stage, from agents on n8n and Claude to sites people search for.",
  workH2: "Client projects by service",
  workLead: "Pick a service to see the projects that show it. Each card names its stage and the client's industry.",
  faqH2: "Questions about the projects",
  faq: [
    { q: "What do the stages on each project mean?", a: "Live is in use by the client. MVP is the first working version, Prototype a working build before launch, Mockup the designed screens, and Proposal the written plan before any code. A proposal never passes for a launch." },
    { q: "Can we see the live sites?", a: "Where a project is live and public, its page links to the site. DataBreachRights is live at databreachrights.com." },
    { q: "Which services does each project show?", a: "Each project page lists the services it shows and links to them, and each service page links back to the projects behind it." },
    { q: "Can you build projects like these for us?", a: "Yes. Book a consultation, tell us the outcome you want, and we will say which service fits and how the work would run." },
  ],
};

export const ORDER = ["databreachrights-news-engine", "salcatel-printers", "sneaker-seeker", "diamond-dreams", "the-car-wash", "callqa-insight", "ai-comic-book"];
export const LINES: Record<string, string> = {
  "databreachrights-news-engine": "Breach news turned into articles, SEO and social posts, with the site and its dashboard looked after.",
  "salcatel-printers": "A search-ready site for a 30-year print house, built to turn procurement searches into quote requests.",
  "sneaker-seeker": "A storefront and back office for a sneaker reseller: stock per size, orders and their status.",
  "diamond-dreams": "A brand, wholesale and franchise site concept for a jeweller known for its Floating Diamond setting.",
  "the-car-wash": "A phone-first website plan for a two-branch car care business, written before any code.",
  "callqa-insight": "Every customer service call transcribed, read and scored, so managers see each agent's work without sampling calls.",
  "ai-comic-book": "A storybook app where one photo of a child becomes the hero of illustrated stories.",
};

/* each card's heading names the thing built, beside its client's name (a bare name is a brand line, not a heading) */
export const TITLES: Record<string, string> = {
  "databreachrights-news-engine": "DataBreachRights AI news engine",
  "salcatel-printers": "Salcatel Printers website",
  "sneaker-seeker": "Sneaker Seeker online shop",
  "diamond-dreams": "Diamond Dreams website mockup",
  "the-car-wash": "TCW website plan",
  "callqa-insight": "CallQA Insight call scoring app",
  "ai-comic-book": "AI Comic Book storybook app",
};
