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
    projects: { id: string; line: string; did?: string[] }[];
  };
  faq: { h2: string; items: { q: string; a: string }[] };
};

export const CONTENT_PAGES: ContentPage[] = [
  {
    kind: "service",
    slug: "ai-and-automation",
    status: "draft", // DRAFT, for the template; the copy waits on the founder (CAL-45, CAL-48)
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
