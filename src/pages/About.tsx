import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import Arrow from "@/components/site/Arrow";
import { MAIN_ACTION, home } from "@/components/site/links";
import { trackEvent } from "@/lib/analytics";
import { useKit } from "@/components/site/useKit";
import { headFor } from "@/seo/heads";
import { usePageHead } from "@/seo/usePageHead";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { PILLAR_HUB } from "@/components/site/hub";
import founder from "@/assets/aashiq-founder.jpg";

/*
  About: the firm and its founder (hero split with the founder's portrait), the engagement model
  (three steps beside the hub of what it builds), the platforms it builds and runs on (the page's one
  moment), then the shared close and footer.
*/
const PRINCIPLES = [
  { name: "A written scope for every service", line: "Every engagement starts with the outcome you need, written down and agreed, before a feature list." },
  { name: "Architecture on AWS, Azure or Google Cloud", line: "We build in your GitHub and deploy to your AWS, Azure or Google Cloud account, so you own the code and the infrastructure." },
  { name: "Service reports at every stage", line: "We report against the agreed outcome at every stage, then keep the system running once it is live." },
];

const PLATFORMS = [
  { name: "Cloud platforms", tools: "AWS, Microsoft Azure and Google Cloud" },
  { name: "Software delivery and infrastructure", tools: "GitHub, Docker, Kubernetes and Terraform" },
  { name: "Front-end software and commerce", tools: "React, Next.js, WordPress and Shopify" },
  { name: "AI and automation software", tools: "Claude, OpenAI and n8n" },
];

/* #stack's diagram: the client's cloud at the hub, the platforms and delivery tools on its spokes */
const STACK_HUB = {
  layout: "hub",
  alt: "The enterprise stack under every Calcera build: AWS, Azure and Google Cloud to run it; GitHub, Kubernetes and Terraform to ship it.",
  center: { label: "Your cloud", icon: "/assets/brand/calcera-logo.png" },
  spokes: [
    { label: "AWS", icon: "aws" },
    { label: "Azure", icon: "azure" },
    { label: "Google Cloud", icon: "google-cloud" },
    { label: "GitHub", icon: "github-icon" },
    { label: "Kubernetes", icon: "kubernetes" },
    { label: "Terraform", icon: "terraform" },
  ],
};


const HEAD = headFor("/about");

const About = () => {
  useKit();

  usePageHead(HEAD);

  return (
    <>
      <Nav />
      <main id="top" className="flow">
        <section className="hero hero--split" data-enter aria-labelledby="about-hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <Breadcrumbs crumbs={HEAD.crumbs} />
                <h1 id="about-hero-h">The team behind service as software</h1>
                <p className="hero__lead">
                  Outcome as a Service: you agree the outcome, we build it in your GitHub, on AWS, Azure or Google Cloud, and keep it running.
                  Founder Aashiq Ahmed scopes every enterprise engagement.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={home("book")} onClick={() => trackEvent("book_consultation_clicked", { location: "about_page" })}>{MAIN_ACTION}<Arrow /></a>
                  <a className="btn btn--secondary" href="https://www.linkedin.com/in/aashiq-ahmed-9b624418b/" target="_blank" rel="noopener noreferrer">
                    Aashiq on LinkedIn
                  </a>
                </div>
              </div>
              <div className="hero__media span-6 start-7">
                <img
                  src={founder}
                  alt="Aashiq Ahmed, founder of Calcera Global"
                  style={{ ["--ly-pos" as string]: "50% 30%" }}
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="how" data-moment="line-carries-colour" data-moment-opts='{"from": "base"}' aria-labelledby="how-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-6">
              <div className="section-head">
                <h2 id="how-h">How an enterprise engagement runs</h2>
                <p>You tell us the result you want. We scope it with you, build it in stages and keep it running once it is live.</p>
              </div>
              <ol className="steps-rows">
                {PRINCIPLES.map((p, i) => (
                  <li key={p.name}>
                    <span className="svc__n">{String(i + 1).padStart(2, "0")}</span>
                    <div><h3 className="t-card">{p.name}</h3><p>{p.line}</p></div>
                  </li>
                ))}
              </ol>
              <p><a className="link" href={home("services")}>See all four services</a></p>
            </div>
            <div className="panel svc-hub about-hub span-6 start-7">
              <div className="dg" data-diagram="">
                <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PILLAR_HUB) }} />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="stack" aria-labelledby="stack-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-6">
              <div className="section-head">
                <h2 id="stack-h">The enterprise platforms we build and run on</h2>
                <p>One stack under every service: your cloud account, your repository and tools your engineers already know.</p>
              </div>
              <div className="faq">
                {PLATFORMS.map((g) => (
                  <div key={g.name} className="faq__item">
                    <h3>{g.name}</h3>
                    <p>{g.tools}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="panel svc-hub span-6 start-7">
              <div className="dg" data-diagram="">
                <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STACK_HUB) }} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Closing />
    </>
  );
};

export default About;
