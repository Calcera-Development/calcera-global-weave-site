import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import Arrow from "@/components/site/Arrow";
import Shot from "@/components/site/Shot";
import dbrHome from "@/assets/work/databreachrights-home.jpg";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import PillarTiles from "@/components/site/PillarTiles";
import Engagements from "@/components/site/Engagements";
import { PILLARS } from "@/components/site/pillars";

/* the four services around Calcera, one real icon each (icon tiles: the home page's HUB, with tool pills under each spoke,
   reads as buttons beside the hero's) */
const PILLAR_HUB = {
  layout: "hub",
  alt: "Calcera at the centre of its four services: " + PILLARS.map((p) => p.name).join(", ") + ".",
  center: { label: "Calcera", icon: "/assets/brand/calcera-logo.png" },
  spokes: PILLARS.map((p) => ({ label: p.name.replace(/ \(.*\)$/, ""), icon: p.icons[0] })),
};
import { MAIN_ACTION, home } from "@/components/site/links";
import { trackEvent } from "@/lib/analytics";
import { useKit } from "@/components/site/useKit";
import { SERVICES_HUB as H, hubVisible } from "@/content/pages";
import { headFor } from "@/seo/heads";
import { usePageHead } from "@/seo/usePageHead";
import NotFound from "./NotFound";

/*
  /services (CAL-48): the hub over the four pillar pages, on the same deal as the service pages.
  hero      split: what we sell beside DataBreachRights, the client where we do all four          1 screen
  pillars   g2: head beside the hub of the four services and their tools, then the four tiles  2 screens
  engage    the three ways to buy the work                                                        1 screen
  faq       the buyer's questions; the dealt moment carries its ground                           1 screen
  footer    close-word + footer-dark                                                              1 screen
*/
const ServicesHub = () => {
  useKit("services");
  const head = headFor("/services");
  usePageHead(head);
  if (!hubVisible) return <NotFound />;

  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="page-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text project-hero__text span-6">
                <Breadcrumbs crumbs={head.crumbs} />
                <h1 id="page-h">{H.hero.h1}</h1>
                <p className="hero__lead">{H.hero.lead}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={home("book")} onClick={() => trackEvent("book_consultation_clicked", { location: "services_hub" })}>{MAIN_ACTION}<Arrow /></a>
                  <a className="btn btn--secondary" href="#pillars">See the four services</a>
                </div>
              </div>
              <div className="hero__media panel content-hero__media span-6 start-7">
                <Shot src={dbrHome} alt="The DataBreachRights home page: one client where we work across all four services" w={975} h={1127} url="databreachrights.com" eager />
              </div>
            </div>
          </div>
        </section>

        <section className="section g2" id="pillars" aria-labelledby="pillars-h">
          <div className="wrap">
            <div className="group">
              <div className="grid grid--top">
                <div className="span-5 section-head">
                  <h2 id="pillars-h">{H.pillarsH2}</h2>
                  <p className="t-lead">{H.pillarsLead}</p>
                </div>
                <div className="panel svc-hub span-6 start-7">
                  <div className="dg" data-diagram="">
                    <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PILLAR_HUB) }} />
                  </div>
                </div>
              </div>
            </div>
            <PillarTiles />
          </div>
        </section>

        <Engagements h2={H.engage.h2} lead={H.engage.lead} first="project" />

        <section className="section ground-surface" id="faq" data-moment="line-carries-colour" data-moment-opts='{"from": "base"}' aria-labelledby="faq-h">
          <div className="wrap grid grid--top">
            <div className="span-5 section-head">
              <h2 id="faq-h">{H.faq.h2}</h2>
              <p>Anything not covered here, ask us on the consultation call.</p>
              <p><a className="link" href={home("book")}>{MAIN_ACTION}</a></p>
            </div>
            <div className="faq span-6 start-7">
              {H.faq.items.map((f) => (
                <div key={f.q} className="faq__item">
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Closing />
    </>
  );
};

export default ServicesHub;
