/*
  Industry pages (site scaling plan, phase 3; CAL-51), on the shared template (src/pages/ContentPage.tsx), each only where a
  real project proves it: legal services (DataBreachRights), manufacturing and print (Salcatel Printers), retail and
  e-commerce (Sneaker Seeker, Diamond Dreams). Customer service (CallQA Insight) waits on CAL-40: that project's figures
  and claims are not confirmed. Every fact comes from src/data/projects.ts; no region is named (founder, 2026-12-24).
*/
import type { ContentPage } from "./pages";
import type { Board } from "@/components/site/PipelineBoard";
import dbrHome from "@/assets/work/databreachrights-home.jpg";

const HOW_LEAD = "Three stages, each with its own written scope, so you see the result of one before paying for the next.";
const START = { a: "Book a consultation. We reply by email to set a call, then send a written proposal split into stages." };

const DBR_PIPELINE: Board = {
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
};

/* CallQA Insight's pipeline (CAL-40: its facts confirmed by the founder, 2026-12-24); the Supabase tool page reuses it */
export const CALLQA_PIPELINE: Board = {
  label: "The CallQA Insight pipeline at work: a call comes in, Whisper transcribes it, GPT-4 scores it against the call script, its sentiment is mapped, and the scores land in the managers' dashboard",
  repo: "callqa-insight", ref: "call-scoring", run: "Every call", total: "Every call", agent: "Call QA agent", sha: "no sampling",
  steps: [
    { step: "ingest", name: "Call audio", icon: "ui-phone-call", cmd: "noise reduced", state: "done", time: "Done" },
    { step: "transcribe", name: "Transcribe", icon: "openai", cmd: "Whisper v3", state: "done", time: "Done" },
    { step: "score", name: "Score the call", icon: "openai", cmd: "GPT-4, against the script", state: "done", time: "Done" },
    { step: "store", name: "Save the scores", icon: "supabase", cmd: "per agent, per call", state: "run", time: "Working", end: "Done" },
    { step: "show", name: "Dashboard", icon: "react", cmd: "trends and alerts", state: "wait", end: "Shown" },
  ],
  log: [
    ["ingest", "<b>$</b>new call received"],
    ["transcribe", "<b>$</b>call transcribed"],
    ["score", "<b>$</b>compliance and quality scored"],
    ["score", "customer sentiment mapped across the call"],
    ["store", "<b>$</b>scores saved to the agent's record", true],
    ["show", "<b>$</b>dashboard updated"],
    ["show", "compliance breach flagged to the manager"],
  ],
};

export const INDUSTRY_PAGES: ContentPage[] = [
  {
    kind: "industry",
    slug: "legal-services",
    status: "live", // founder: deploy without a further sign-off (2026-12-24)
    name: "Legal Services",
    title: "Websites, SEO and AI content for legal services | Calcera Global",
    description:
      "The digital side of a legal-help site, built and run: the WordPress site, a reporting dashboard, and AI agents that publish news as SEO-ready articles.",
    hero: {
      h1: "Websites, SEO and AI content for legal services",
      lead: "We build and run the digital side of legal-help sites: the WordPress site, a reporting dashboard, and agents on n8n and Claude that publish the news.",
    },
    heroProject: "databreachrights-news-engine",
    heroShot: { src: dbrHome, w: 975, h: 1127, url: "databreachrights.com", alt: "The DataBreachRights home page: a legal-help banner over its latest breach alerts" },
    included: {
      h2: "What we build for legal services sites",
      lead: "The site people find you through, the content that keeps it found, and the numbers that show it working.",
      items: [
        { icon: "wordpress", title: "The WordPress site and theme", line: "We look after the site and its theme, so the pages people land on stay fast and current." },
        { icon: "google-sheets", title: "A legal services reporting dashboard", line: "The dashboard the team uses to follow what the site and its content do." },
        { icon: "n8n", title: "The n8n news pipeline", line: "News from several sources, checked against what is already out, on a schedule with no manual step." },
        { icon: "claude", title: "Claude articles, sources credited", line: "Each report rewritten as an original article that credits the outlet it came from." },
        { icon: "google-search-console", title: "SEO set on every article", line: "Meta title, description and focus keyword set before an article goes live." },
        { icon: "linkedin-icon", title: "Social posts from the content pipeline", line: "Social content planned and posted on its own, with consulting on campaign ideas." },
      ],
      board: DBR_PIPELINE,
    },
    how: {
      h2: "How a legal services project runs",
      lead: HOW_LEAD,
      steps: [
        { name: "Scope the website and its content", line: "A call to map what your site does today and what it should publish, then a written proposal in stages." },
        { name: "Build the website and the content pipeline", line: "We set up the site, the dashboard and the content pipeline, and show you each run before it goes live." },
        { name: "Run the content and the website", line: "It publishes on a schedule. We keep the site and the pipeline running and change them as your needs change." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a legal services project uses: Google Meet and Google Docs to scope it, WordPress for the site, n8n and Claude for the content, Google Search Console for search.",
        center: { label: "Your legal site", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "WordPress", icon: "wordpress" },
          { label: "n8n", icon: "n8n" },
          { label: "Claude", icon: "claude" },
          { label: "Search Console", icon: "google-search-console" },
        ],
      },
    },
    proof: {
      h2: "The legal services work behind DataBreachRights",
      lead: "DataBreachRights is a legal-help site for people hit by data breaches. We built and run most of its digital side.",
      projects: [
        {
          id: "databreachrights-news-engine",
          line: "Breach news turned into original articles, SEO and social posts.",
          did: [
            "Look after the WordPress site and its theme",
            "Built the dashboard the team follows its reporting in",
            "Publish breach coverage through a pipeline we built and run",
            "Plan and post its social content, with campaign consulting",
          ],
        },
      ],
    },
    engage: { h2: "Ways to buy work for a legal services site", lead: "Most legal sites are built, then run by us. A one-off site or a fixed piece of content work can be a project in stages.", first: "run" },
    faq: {
      h2: "Questions from legal services teams",
      items: [
        { q: "Can you run the content for a legal-help site?", a: "Yes. DataBreachRights publishes its breach coverage through a pipeline we built and run: each report becomes an original article that credits its source." },
        { q: "Do you work on an existing WordPress site?", a: "Yes. We look after the DataBreachRights WordPress site and its theme rather than starting again." },
        { q: "How do you keep AI-written content original?", a: "Each article is rewritten from its report, credits the outlet it came from, and is checked against a ledger so nothing goes out twice." },
        { q: "Can we follow what the website and its content do?", a: "Yes. We built the reporting dashboard the DataBreachRights team uses to follow its numbers." },
        { q: "How does a legal services project start?", ...START },
      ],
    },
  },
  {
    kind: "industry",
    slug: "manufacturing-and-print",
    status: "live",
    name: "Manufacturing & Print",
    title: "Websites for manufacturing and print businesses | Calcera Global",
    description:
      "Search-ready websites for manufacturers and printers: a page for each capability, the machines and quality checks buyers look for, and a quote form.",
    hero: {
      h1: "Websites for manufacturing and print businesses",
      lead: "Search-ready sites, designed in Figma, that show buyers your capabilities, machines and quality checks, and turn their searches into quote requests.",
    },
    heroBoard: {
      label: "A buyer finds a printer: a search lands on a capability page, the buyer checks the machines and quality checks, then sends a quote request with service, quantity and deadline",
      repo: "salcatel-printers", ref: "quote", run: "Live search", total: "Enquiry", agent: "Buyer enquiry", sha: "ready to price",
      steps: [
        { step: "search", name: "Buyer search", icon: "google-search-console", cmd: "packaging printing", state: "done", time: "Done" },
        { step: "page", name: "Capability page", icon: "chrome", cmd: "products and process", state: "done", time: "Done" },
        { step: "check", name: "Facility page", icon: "google-docs", cmd: "machines, quality checks", state: "done", time: "Done" },
        { step: "quote", name: "Quote request", icon: "google-gmail", cmd: "service, quantity, deadline", state: "run", time: "Working", end: "Sent" },
        { step: "price", name: "Ready to price", icon: "google-sheets", cmd: "every field filled", state: "wait", end: "Ready" },
      ],
      log: [
        ["search", "<b>$</b>search lands on the packaging page"],
        ["page", "<b>$</b>products, process and FAQs read"],
        ["check", "<b>$</b>machines and quality checks checked"],
        ["quote", "<b>$</b>quote form: service, quantity, deadline", true],
        ["quote", "enquiry sent", true],
        ["price", "<b>$</b>enquiry ready to price"],
      ],
    },
    included: {
      h2: "What a manufacturing or print website includes",
      lead: "Every page a procurement buyer checks before asking for a price, and the form that asks for one.",
      items: [
        { icon: "chrome", title: "A website page for each capability", line: "Each service with its own products, process and FAQs, so buyers find the one they need." },
        { icon: "google-docs", title: "A print industries guide", line: "The industries you serve, laid out the way a buyer at a manufacturer or exporter checks a supplier." },
        { icon: "google-sheets", title: "The print facility page", line: "Your machines and quality checks, the proof that sets you apart from a high-street copy shop." },
        { icon: "google-gmail", title: "Print quote requests, ready to price", line: "One form for service, quantity and deadline, so every enquiry arrives with what you need." },
        { icon: "google-search-console", title: "A print website ready for search", line: "Clean URLs, a page per search, structured data and a sitemap." },
        { icon: "github-icon", title: "Website facts your team edits", line: "Every fact in one data file, so your team updates it without touching the layouts." },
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
          ["pages", "<b>$</b>capability pages built"],
          ["pages", "industries guide and facility page added"],
          ["seo", "<b>$</b>structured data and sitemap set", true],
          ["seo", "clean URLs, a page per search", true],
          ["quote", "<b>$</b>quote form captures service, quantity and deadline"],
        ],
      },
    },
    how: {
      h2: "How a manufacturing website project runs",
      lead: HOW_LEAD,
      steps: [
        { name: "Write the website content strategy", line: "What buyers search for, what they check, and how your capabilities answer them, written down first." },
        { name: "Design and build the website", line: "A design system, then a page for each capability, the industries guide, the facility page and the quote form." },
        { name: "Launch the website ready for search", line: "Structured data, a sitemap and clean URLs from day one, with the facts in a file your team can edit." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a manufacturing website project uses: Google Meet and Google Docs to plan it, Figma to design it, React and GitHub to build it, Google Search Console for search.",
        center: { label: "Your website", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "Figma", icon: "figma" },
          { label: "React", icon: "react" },
          { label: "GitHub", icon: "github-icon" },
          { label: "Search Console", icon: "google-search-console" },
        ],
      },
    },
    proof: {
      h2: "The website we built for Salcatel Printers",
      lead: "Salcatel Printers is a family print and packaging house with three decades on press, and no website that showed it. We built the MVP of its first proper site.",
      projects: [
        {
          id: "salcatel-printers",
          line: "A search-ready site built to turn procurement searches into quote requests.",
          did: [
            "Wrote the brand and content strategy first",
            "Built a page for each capability, with products, process and FAQs",
            "Laid out the industries, machines and quality checks for buyers",
            "Added a quote form for service, quantity and deadline",
          ],
        },
      ],
    },
    engage: { h2: "Ways to buy a manufacturing website", lead: "Most sites are a fixed project in stages. One you want us to keep growing, page by page and search by search, can be built, then run by us.", first: "project" },
    faq: {
      h2: "Questions from manufacturing and print businesses",
      items: [
        { q: "Will procurement buyers find our website?", a: "Each capability gets its own page, mapped to the searches buyers make, with clean URLs, structured data and a sitemap." },
        { q: "What does the print quote form ask for?", a: "The service, the quantity and the deadline, so every enquiry arrives ready to price." },
        { q: "Can our team update the facts on the website?", a: "Yes. Every fact lives in one data file, so your team changes it without touching the layouts." },
        { q: "Do you write the website copy?", a: "Yes. We write the brand and content strategy first, then the pages around it." },
        { q: "How does a manufacturing website project start?", ...START },
      ],
    },
  },
  {
    kind: "industry",
    slug: "retail-and-ecommerce",
    status: "live",
    name: "Retail & E-Commerce",
    title: "Online shops and websites for retail brands | Calcera Global",
    description:
      "Online shops and brand websites for retail: a storefront with cart and checkout, an admin for variants and stock, and trade enquiry paths for wholesale buyers.",
    hero: {
      h1: "Online shops and websites for retail brands",
      lead: "A storefront with cart and checkout, an admin for variants and stock, built headless on Shopify or your own backend, and brand sites that win trade enquiries.",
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
      h2: "What we build for retail and e-commerce",
      lead: "The shop your customers buy from, the back office your team runs it from, and a site for trade buyers.",
      items: [
        { icon: "chrome", title: "The online shop storefront", line: "Shop grid, filters, product pages, wishlist, cart and guest checkout, laid out for phones first." },
        { icon: "google-sheets", title: "Shop variants and stock", line: "Size, colour, SKU, price and stock for every variant, without spreadsheets." },
        { icon: "react", title: "The online shop back office", line: "Orders, customers, inventory and promotions in one admin, order status from pending to delivered." },
        { icon: "figma", title: "A retail brand website", line: "The product large and the story up front, in the brand's own register." },
        { icon: "google-gmail", title: "Retail trade and franchise enquiries", line: "Separate paths for wholesale buyers, franchisees and shoppers, with forms that ask the right questions." },
        { icon: "shopify", title: "An online shop backend", line: "Your product data mapped onto a production backend, Shopify or one of your own." },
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
      h2: "How a retail and e-commerce project runs",
      lead: HOW_LEAD,
      steps: [
        { name: "Map how your retail brand sells today", line: "From Instagram and messages to trade buyers: how you sell, and how your catalogue and variants are run." },
        { name: "Prototype the shop or the website", line: "A working prototype or mockup you can click through before committing to the build." },
        { name: "Build the smallest shop that sells", line: "The version that can take, pay for and fulfil a real order, or turn a buyer's interest into an enquiry." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a retail project uses: Google Meet and Google Docs to scope it, Figma to prototype it, React and GitHub to build it, Shopify as one choice of backend.",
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
      h2: "Retail and e-commerce projects",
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
        { id: "diamond-dreams", title: "Diamond Dreams website mockup", line: "A brand, wholesale and franchise site concept for a jeweller known for its Floating Diamond setting." },
      ],
    },
    engage: { h2: "Ways to buy retail and e-commerce work", lead: "Most shops and brand sites are a fixed project in stages. A shop you want us to keep running and extending can be built, then run by us.", first: "project" },
    faq: {
      h2: "Questions from retail and e-commerce brands",
      items: [
        { q: "Do you build the online shop and the admin?", a: "Yes, together: the storefront your customers use and the admin your team runs the catalogue, stock and orders from." },
        { q: "Can our shop handle many sizes and colours?", a: "Yes. Every variant has its own size, colour, SKU, price and stock, which was the first thing Sneaker Seeker asked for." },
        { q: "Can a retail website win wholesale buyers too?", a: "Yes. The Diamond Dreams mockup gives wholesale buyers, franchisees and shoppers separate paths, with forms that ask for company, country and enquiry type." },
        { q: "Can we see the shop before it is built?", a: "Yes. We prototype the storefront and the admin, or mock up the site, so you can click through it before committing." },
        { q: "How does a retail and e-commerce project start?", ...START },
      ],
    },
  },
  {
    /* CAL-40 (founder confirmed CallQA Insight's figures, 2026-12-24) */
    kind: "industry",
    slug: "customer-service",
    status: "live",
    name: "Customer Service",
    title: "AI call quality checks for customer service teams | Calcera Global",
    description: "AI that transcribes and scores every customer service call with Whisper and GPT-4, so managers see every agent's calls, not a sample, as for CallQA Insight.",
    hero: {
      h1: "AI call checks for customer service teams",
      lead: "CallQA Insight transcribes every call with Whisper and scores it with GPT-4, not the 1-2% a QA team can hear by hand.",
    },
    heroProject: "callqa-insight",
    heroBoard: CALLQA_PIPELINE,
    included: {
      h2: "What we build for customer service teams",
      lead: "Every call heard, scored against your own call scripts, and shown to the managers who coach the team.",
      items: [
        { icon: "openai", title: "Call transcription with Whisper", line: "Each call's audio cleaned of noise, then transcribed by Whisper." },
        { icon: "openai", title: "Call scoring against your scripts", line: "GPT-4 scores every call on the compliance and quality points you set." },
        { icon: "openai", title: "Customer sentiment across the call", line: "How the customer felt from start to finish, to show where calls go wrong." },
        { icon: "react", title: "A call quality dashboard", line: "Each agent's scores and the team's trends, in a React dashboard." },
        { icon: "supabase", title: "A Supabase backend for the call data", line: "The app's backend, on Supabase, behind the dashboard." },
        { icon: "ui-phone-call", title: "Call alerts for managers", line: "A compliance breach or an urgent call flagged to a manager at once." },
      ],
      board: CALLQA_PIPELINE,
    },
    how: {
      h2: "How a customer service AI project runs",
      lead: HOW_LEAD,
      steps: [
        { name: "Scope the call checks", line: "A call to map your call scripts, what a good call looks like, and what managers need to see." },
        { name: "Build the call scoring pipeline", line: "We build transcription, scoring and the dashboard, and show you scored calls before it goes live." },
        { name: "Run the call checks", line: "Every call is scored as it comes in. We keep the pipeline running and tune the scoring with you." },
      ],
      diagram: {
        layout: "hub",
        alt: "The tools a customer service AI project uses: Google Meet and Google Docs to scope it, OpenAI's Whisper and GPT-4 to transcribe and score calls, Supabase to store them, React for the dashboard, GitHub for the code.",
        center: { label: "Your call checks", icon: "/assets/brand/calcera-logo.png" },
        spokes: [
          { label: "Google Meet", icon: "google-meet" },
          { label: "Google Docs", icon: "google-docs" },
          { label: "OpenAI", icon: "openai" },
          { label: "Supabase", icon: "supabase" },
          { label: "React", icon: "react" },
          { label: "GitHub", icon: "github-icon" },
        ],
      },
    },
    proof: {
      h2: "The customer service work behind CallQA Insight",
      lead: "CallQA Insight checks every call in a busy contact centre. We built its pipeline and dashboard.",
      projects: [
        {
          id: "callqa-insight",
          line: "Every call scored: a 95% cut in manual QA labour cost.",
          did: [
            "Built the Whisper transcription pipeline",
            "Score each call with GPT-4 against its scripts",
            "Built the managers' dashboard",
            "Flag compliance breaches to managers",
          ],
        },
      ],
    },
    engage: { h2: "Ways to buy customer service AI work", lead: "Most call checks are built, then run by us, so the scoring changes as your scripts do. A one-off build fits a team with its own engineers.", first: "run" },
    faq: {
      h2: "Questions from customer service teams",
      items: [
        { q: "Does it check every call or a sample?", a: "Every call. A QA team listening by hand reaches 1-2% of calls; CallQA Insight scores them all." },
        { q: "Can it score calls against our own scripts?", a: "Yes. GPT-4 scores each call on the compliance and quality points in your call scripts, not a generic checklist." },
        { q: "What changed for the CallQA Insight team?", a: "Manual QA labour cost fell by 95%, and average CSAT rose 12% within three months." },
        { q: "What is the call checking built on?", a: "React for the dashboard, Python and FastAPI for the pipeline, Whisper and GPT-4 for the AI, and Supabase for the backend." },
        { q: "How does a customer service AI project start?", ...START },
      ],
    },
  },
];
