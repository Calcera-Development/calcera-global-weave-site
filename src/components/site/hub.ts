/* #services' diagram: Calcera at the hub, the four kinds of work on its spokes, the tools of each at their ends */
export const HUB = {
  layout: "hub",
  shape: "radial",
  alt: "Calcera at the centre of four kinds of work: Websites & Apps with Vercel, React and Shopify; Go-To-Market with Figma, Search Console and LinkedIn; AI & Automation with Claude, n8n and WhatsApp; Forward Deployed Engineering with GitHub, Google Meet and Google Docs.",
  center: { label: "Calcera", icon: "/assets/brand/calcera-logo.png" },
  spokes: [
    { label: "Websites & Apps", children: [{ label: "Vercel", icon: "vercel-icon" }, { label: "React", icon: "react" }, { label: "Shopify", icon: "shopify" }] },
    { label: "Go-To-Market", children: [{ label: "Figma", icon: "figma" }, { label: "Search Console", icon: "google-search-console" }, { label: "LinkedIn", icon: "linkedin-icon" }] },
    { label: "AI & Automation", children: [{ label: "Claude", icon: "claude" }, { label: "n8n", icon: "n8n" }, { label: "WhatsApp", icon: "whatsapp-icon" }] },
    { label: "Forward Deployed Engineering", children: [{ label: "GitHub", icon: "github-icon" }, { label: "Google Meet", icon: "google-meet" }, { label: "Google Docs", icon: "google-docs" }] },
  ],
};
