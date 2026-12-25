import { PILLARS } from "./pillars";

/* #services' diagram: Calcera at the hub, the four kinds of work on its spokes, the tools of each at their ends */
export const HUB = {
  layout: "hub",
  shape: "radial",
  alt: "Calcera at the centre of four kinds of work: Websites & Apps with AWS, React and Shopify; Go-To-Market with Figma, Search Console and LinkedIn; AI & Automation with Claude, OpenAI and n8n; Forward Deployed Engineering with GitHub, Kubernetes and Terraform.",
  center: { label: "Calcera", icon: "/assets/brand/calcera-logo.png" },
  spokes: [
    { label: "Websites & Apps", children: [{ label: "AWS", icon: "aws" }, { label: "React", icon: "react" }, { label: "Shopify", icon: "shopify" }] },
    { label: "Go-To-Market", children: [{ label: "Figma", icon: "figma" }, { label: "Search Console", icon: "google-search-console" }, { label: "LinkedIn", icon: "linkedin-icon" }] },
    { label: "AI & Automation", children: [{ label: "Claude", icon: "claude" }, { label: "OpenAI", icon: "openai" }, { label: "n8n", icon: "n8n" }] },
    { label: "Forward Deployed Engineering", children: [{ label: "GitHub", icon: "github-icon" }, { label: "Kubernetes", icon: "kubernetes" }, { label: "Terraform", icon: "terraform" }] },
  ],
};

/* the four services around Calcera, one real icon each (icon tiles: the HUB's text nodes read as buttons beside a hero's) */
export const PILLAR_HUB = {
  layout: "hub",
  alt: "Calcera at the centre of its four services: " + PILLARS.map((p) => p.name).join(", ") + ".",
  center: { label: "Calcera", icon: "/assets/brand/calcera-logo.png" },
  spokes: PILLARS.map((p) => ({ label: p.name.replace(/ \(.*\)$/, ""), icon: p.icons[0] })),
};
