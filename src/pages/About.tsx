import { useEffect } from "react";
import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import Arrow from "@/components/site/Arrow";
import { MAIN_ACTION, home } from "@/components/site/links";
import { trackEvent } from "@/lib/analytics";
import { useKit } from "@/components/site/useKit";
import { HUB } from "@/components/site/hub";
import founder from "@/assets/aashiq-founder.jpg";

/*
  About: the studio and its founder (hero split with the founder's portrait), how the studio works
  (the old site's three principles, in plain words, beside the hub of what it builds), then the shared close and footer.
*/
const PRINCIPLES = [
  { name: "Clarity before code", line: "Every project starts with what you need to happen, written down, before a feature list." },
  { name: "Systems before scale", line: "We build for the long run, so what we ship keeps working when you grow." },
  { name: "Results over noise", line: "We agree the outcome first and report against it, stage by stage." },
];


const About = () => {
  useKit();

  useEffect(() => {
    document.title = "About Calcera Global: the studio and its founder";
  }, []);

  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="about-hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <p className="hero__kicker"><span className="dot" aria-hidden="true" />Founded in February 2025</p>
                <h1 id="about-hero-h">A studio that sells the outcome</h1>
                <p className="hero__lead">
                  Calcera Global builds websites that convert, takes them to market, and runs AI agents and automations behind them, with engineers who can
                  join your team. Aashiq Ahmed founded it, scopes every project himself and brings in the engineers and designers each build needs.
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

        <section className="section" id="how" aria-labelledby="how-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-6">
              <div className="section-head">
                <h2 id="how-h">How the studio works</h2>
                <p>You tell us the result you want. We scope it with you, build it in stages and keep it running once it is live.</p>
              </div>
              <ol className="steps-rows">
                {PRINCIPLES.map((p, i) => (
                  <li key={p.name}>
                    <span className="svc__n">{String(i + 1).padStart(2, "0")}</span>
                    <div><h3 className="t-card">{p.name}</h3><p className="muted">{p.line}</p></div>
                  </li>
                ))}
              </ol>
              <p><a className="link" href={home("services")}>See all four services</a></p>
            </div>
            <div className="panel svc-hub span-6 start-7">
              <div className="dg" data-diagram="">
                <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HUB) }} />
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
