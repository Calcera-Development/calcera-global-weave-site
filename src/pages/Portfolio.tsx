import { useState } from "react";
import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import Arrow from "@/components/site/Arrow";
import Shot from "@/components/site/Shot";
import WorkCard from "@/components/site/WorkCard";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import dbrHome from "@/assets/work/databreachrights-home.jpg";
import { PILLARS } from "@/components/site/pillars";
import { projects } from "@/data/projects";
import { pillarPage, pathOf } from "@/content/pages";
import { MAIN_ACTION, home } from "@/components/site/links";
import { PORTFOLIO, ORDER, LINES, TITLES } from "@/content/portfolio";
import { useKit } from "@/components/site/useKit";
import { headFor } from "@/seo/heads";
import { usePageHead } from "@/seo/usePageHead";

/*
  /projects (CAL-50): every project, filtered by the service it shows. No count anywhere (founder, 2026-12-19).
  hero      split: what the portfolio holds beside DataBreachRights, the featured project              1 screen
  work      the service filter, then every project's card (its stage and the client's industry)        1-2 screens
  faq       what the stages mean, live sites; the dealt moment carries its ground                      1 screen
  footer    close-word + footer-dark                                                                   1 screen
*/


const Portfolio = () => {
  useKit("portfolio");
  const head = headFor("/projects");
  usePageHead(head);
  const [filter, setFilter] = useState("all");
  const list = ORDER.map((id) => projects.find((p) => p.id === id)!).filter((p) => p && (filter === "all" || p.pillars.includes(filter)));
  const pl = PILLARS.find((p) => p.id === filter);
  const page = pl ? pillarPage(pl.id) : undefined;
  // all of them: the featured project wide beside two, then a row of four (two screens); a service's few: one screen
  const all = filter === "all";
  const split = list.length > 4;
  const k = all ? 3 : 4;
  const first = split ? list.slice(0, k) : list, rest = split ? list.slice(k) : [];
  const cards = (ps: typeof list) => ps.map((p) => {
    const i = list.indexOf(p);
    return <WorkCard key={p.id} id={p.id} title={TITLES[p.id]} line={LINES[p.id]} dark={i % 2 === 1} industry span={all && i === 0 ? "span-6 pf-wide" : "span-3"} />;
  });

  return (
    <>
      <Nav />
      <main id="top" className="flow">
        <section className="hero hero--split" data-enter aria-labelledby="page-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text project-hero__text span-6">
                <Breadcrumbs crumbs={head.crumbs} />
                <h1 id="page-h">{PORTFOLIO.h1}</h1>
                <p className="hero__lead">{PORTFOLIO.lead}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={home("book")}>{MAIN_ACTION}<Arrow /></a>
                  <a className="btn btn--secondary" href="#work">See the projects</a>
                </div>
              </div>
              <div className="hero__media panel content-hero__media span-6 start-7">
                <Shot src={dbrHome} alt="The DataBreachRights home page, our featured project" w={975} h={1127} url="databreachrights.com" eager />
              </div>
            </div>
          </div>
        </section>

        <section className={split ? "section g2" : "section"} id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="group">
              <div className="grid grid--top work-head">
                <div className="span-6 section-head">
                  <h2 id="work-h">{PORTFOLIO.workH2}</h2>
                  <p>{PORTFOLIO.workLead}</p>
                </div>
                <div className="span-6 start-7 pf-filter">
                  <div className="tabs" role="group" aria-label="Show projects by service">
                    <button type="button" className="tab" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All services</button>
                    {PILLARS.map((p) => (
                      <button key={p.id} type="button" className="tab" aria-pressed={filter === p.id} onClick={() => setFilter(p.id)}>
                        {p.name.replace(/ \(.*\)$/, "")}
                      </button>
                    ))}
                  </div>
                  <p className="t-small pf-filter__note" aria-live="polite">
                    {pl && page ? <><span>{pl.short}. </span><a className="link" href={pathOf(page)}>See {pl.name.replace(/ \(.*\)$/, "")}</a></> : "Every client project, the featured one first."}
                  </p>
                </div>
              </div>
              <div className="grid work-cards pf-cards">{cards(first)}</div>
            </div>
            {split && <div className="grid work-cards pf-cards">{cards(rest)}</div>}
          </div>
        </section>

        <section className="section ground-surface" id="faq" data-moment="line-carries-colour" data-moment-opts='{"from": "base"}' aria-labelledby="faq-h">
          <div className="wrap grid grid--top">
            <div className="span-5 section-head">
              <h2 id="faq-h">{PORTFOLIO.faqH2}</h2>
              <p>Anything not covered here, ask us on the consultation call.</p>
              <p><a className="link" href={home("book")}>{MAIN_ACTION}</a></p>
            </div>
            <div className="faq span-6 start-7">
              {PORTFOLIO.faq.map((f) => (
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

export default Portfolio;
