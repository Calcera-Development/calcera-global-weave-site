/* The four things Calcera sells, shared by the header's Services menu, the home page's #services tiles and About.
   Names are in Title Case (the founder's choice for service names); each tile lists every service under it, the old
   site's seven (Web Development, AI-Powered Applications, In-House R&D Team, E-Commerce, UI/UX Design, SEO Optimization,
   Marketing & Growth) and the new ones (GTM, FDE, always-on agents, headless software), and links to a project that shows one. */
export type Pillar = { id: string; name: string; short: string; line: string; icons: string[]; tags: string[]; project?: string };

export const PILLARS: Pillar[] = [
  {
    id: "websites",
    name: "Websites & Apps",
    short: "Websites, web apps, online shops and headless builds",
    line: "Sites that convert, and the apps your team and customers use every day, on your own cloud.",
    icons: ["aws", "azure", "react", "shopify"],
    tags: ["Websites That Convert", "Web Development", "Web Apps", "E-Commerce Solutions", "Headless Architecture", "UI/UX Design"],
    project: "salcatel-printers",
  },
  {
    id: "gtm",
    name: "Go-To-Market (GTM)",
    short: "Positioning, SEO and campaigns",
    line: "Positioning, search and campaigns that put what we build in front of buyers.",
    icons: ["google-search-console", "linkedin-icon", "wordpress"],
    tags: ["GTM Strategy", "SEO Optimization", "Marketing & Growth", "Content & Social", "Launch Plans"],
    project: "databreachrights-news-engine",
  },
  {
    id: "ai",
    name: "AI & Automation",
    short: "AI apps, agents and workflows",
    line: "AI apps and always-on agents that do the work in the background.",
    icons: ["claude", "openai", "n8n"],
    tags: ["AI-Powered Applications", "Always-On AI Agents", "Workflow Automation", "Headless Software", "In-House R&D Team"],
    project: "callqa-insight",
  },
  {
    id: "fde",
    name: "Forward Deployed Engineering (FDE)",
    short: "Our engineers inside your team",
    line: "Our engineers join your team, work in your systems and stay until the outcome lands.",
    icons: ["github-icon", "kubernetes", "terraform"],
    tags: ["Embedded Engineers", "Systems Integration", "Internal Tools", "Handover & Training"],
  },
];
