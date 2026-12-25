import { useParams } from "react-router-dom";
import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import Shot from "@/components/site/Shot";
import ReviewQuote from "@/components/site/ReviewQuote";
import Arrow from "@/components/site/Arrow";
import WorkCard from "@/components/site/WorkCard";
import PipelineBoard from "@/components/site/PipelineBoard";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { MAIN_ACTION, home } from "@/components/site/links";
import { trackEvent } from "@/lib/analytics";
import { useKit } from "@/components/site/useKit";
import { projects, shownImpact } from "@/data/projects";
import { pageAt, pathOf, type PageKind, comparesFor, offeringsOf, toolsFor } from "@/content/pages";
import { articlesFor, pathOfArticle } from "@/content/articles";
import { reviewFor } from "@/content/reviews";
import Engagements from "@/components/site/Engagements";
import { headFor } from "@/seo/heads";
import { usePageHead } from "@/seo/usePageHead";
import NotFound from "./NotFound";

/*
  The one template for service and industry pages (CAL-47). Every page is an entry in src/content/pages.ts; nothing here is
  written for one page. kind: software (the studio's own site), the home page's deal: hero split, nav-mega, close-word,
  footer-dark, buttons tonal.
  hero      split: the name of the work and the outcome, beside the lead project's screen        1 screen
  included  head beside the work it delivers running (pipeline board), then the numbered items  2 screens (.g2)
  how       split: the three stages beside a hub of the tools used                                  1 screen
  engage    head, then the three ways to buy the work as a row, the page's best fit first     1 screen
  proof     split-text-left: the lead project and what we did for it, its screen; more as cards     1 screen (.g2, 2 with cards)
  faq       split: the buyer's questions, every answer open; the dealt moment carries its ground    1 screen
  footer    close-word + footer-dark                                                                1 screen
*/
const byId = (id: string) => projects.find((p) => p.id === id);

const ContentPage = ({ kind }: { kind: PageKind }) => {
  const { slug } = useParams();
  const page = pageAt(kind, slug);
  useKit(slug);
  const head = headFor(page ? pathOf(page) : "/404");
  usePageHead(head);

  if (!page) return <NotFound />;

  const lead = byId(page.heroProject ?? page.proof.projects[0]?.id);
  const [first, ...more] = page.proof.projects;
  const firstP = first && byId(first.id);
  const review = page.kind === "service" ? reviewFor(page.proof.projects.map((x) => x.id)) : undefined;

  return (
    <>
      <Nav />
      <main id="top" className="flow">
        <section className="hero hero--split" data-enter aria-labelledby="page-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text project-hero__text span-6">
                <Breadcrumbs crumbs={head.crumbs} />
                <h1 id="page-h">{page.hero.h1}</h1>
                <p className="hero__lead">{page.hero.lead}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={home("book")} onClick={() => trackEvent("book_consultation_clicked", { location: "content_page" })}>{MAIN_ACTION}<Arrow /></a>
                  <a className="btn btn--secondary" href="#proof">See the work behind it</a>
                </div>
              </div>
              {page.heroBoard ? (
                /* the home hero's markup: the kit's fit wrapper scales the board to the panel, so a phone shows it whole */
                <div className="hero__media hero__live panel content-hero__media span-6 start-7">
                  <div className="stage">
                    <div className="at-rise fit" style={{ ["--fit-max" as string]: "600px", ["--ax" as string]: "max(24px, 50% - 300px)", ["--ay" as string]: "max(32px, 50% - 150px)", ["--ay-sm" as string]: "8px" }} data-ui-loop>
                      <PipelineBoard b={page.heroBoard} />
                    </div>
                  </div>
                </div>
              ) : (page.heroShot || lead?.cover) && (
                <div className="hero__media panel content-hero__media span-6 start-7">
                  {page.heroShot
                    ? <Shot src={page.heroShot.src} alt={page.heroShot.alt} w={page.heroShot.w} h={page.heroShot.h} url={page.heroShot.url} eager />
                    : <Shot src={lead!.cover!} alt={`${lead!.title}, the first screen of the ${lead!.stage?.toLowerCase()} site`} w={1200} h={750} url={lead!.liveUrl?.replace(/^https?:\/\//, "")} eager />}
                </div>
              )}
            </div>
          </div>
        </section>

        {page.compare && (
          /* a comparison page's table (CAL-53): the options as columns, the questions buyers weigh as rows */
          <section className="section" id="compare" aria-labelledby="compare-h">
            <div className="wrap grid">
              <div className="span-6 section-head">
                <h2 id="compare-h">{page.compare.h2}</h2>
                <p>{page.compare.lead}</p>
              </div>
              <div className="span-6 panel compare-panel">
                <div className="compare-tools" aria-hidden="true">
                  {page.compare.icons.map((ic) => <img key={ic} src={`/assets/icons/${ic}.svg`} alt="" width={36} height={36} loading="lazy" />)}
                </div>
                <div className="ui ui-panel compare-table-wrap">
                  <table className="compare-table">
                    <thead>
                      <tr><th scope="col"><span className="sr-only">Question</span></th>{page.compare.cols.map((c, i) => <th key={c} scope="col" className={i === page.compare!.cols.length - 1 ? "is-ours" : undefined}>{c}</th>)}</tr>
                    </thead>
                    <tbody>
                      {page.compare.rows.map((r) => (
                        <tr key={r.label}><th scope="row">{r.label}</th>{r.cells.map((c, i) => <td key={i} data-col={page.compare!.cols[i]} className={i === r.cells.length - 1 ? "is-ours" : undefined}>{c}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="section g2" id="included" aria-labelledby="included-h">
          <div className="wrap">
            <div className="group">
              <div className="grid grid--top">
                <div className="span-5 section-head">
                  <h2 id="included-h">{page.included.h2}</h2>
                  <p className="t-lead">{page.included.lead}</p>
                </div>
                <div className="panel included__board span-6 start-7" data-ui-loop>
                  <PipelineBoard b={page.included.board} />
                </div>
              </div>
            </div>
            <ol className="grid svc">
              {page.included.items.map((f, i) => (
                <li key={f.title} className={page.included.items.length % 3 === 0 ? "span-4" : "span-3"}>
                  <span className="svc__top"><span className="svc__n">{String(i + 1).padStart(2, "0")}</span><img className="svc__ic" src={`/assets/icons/${f.icon}.svg`} alt="" width={28} height={28} loading="lazy" /></span>
                  <h3 className="t-card">{f.title}</h3>
                  <p>{f.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="how" aria-labelledby="how-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-6">
              <div className="section-head">
                <h2 id="how-h">{page.how.h2}</h2>
                <p>{page.how.lead}</p>
              </div>
              <ol className="steps-rows">
                {page.how.steps.map((s, i) => (
                  <li key={s.name}>
                    <span className="svc__n">{String(i + 1).padStart(2, "0")}</span>
                    <div><h3 className="t-card">{s.name}</h3><p>{s.line}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="panel svc-hub span-6 start-7">
              <div className="dg" data-diagram="">
                <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(page.how.diagram) }} />
              </div>
            </div>
          </div>
        </section>

        <Engagements h2={page.engage.h2} lead={page.engage.lead} first={page.engage.first} />

        {firstP && (
          <section className={more.length > 0 ? "section g2" : "section"} id="proof" aria-labelledby="proof-h">
            <div className="wrap">
              <div className={more.length > 0 ? "group" : undefined}>
              <div className="grid grid--top">
                <div className="span-5 stack-6">
                  <div className="section-head">
                    <p className="hero__kicker"><span className="dot" aria-hidden="true" />{firstP.stage} · {firstP.title}</p>
                    <h2 id="proof-h">{page.proof.h2}</h2>
                  </div>
                  <p className="t-lead">{page.proof.lead}</p>
                  {first.did && (
                    <ul className="facts">
                      {first.did.map((d) => <li key={d}>{d}</li>)}
                    </ul>
                  )}
                  <p><a className="link" href={`/projects/${firstP.id}`}>See {firstP.title} in our portfolio</a></p>
                </div>
                {/* a project with no screenshot shows its results, as its own page does */}
                {!firstP.cover && (
                  <div className="panel included__board article-visual span-6 start-7">
                    <div className="ui ui-panel result-card article-check" role="img" aria-label={`${firstP.title}: ${shownImpact(firstP).join("; ")}`}>
                      <div className="result-card__head">
                        <span className="ui-avatar" data-tone="4">{firstP.title.slice(0, 2)}</span>
                        <span className="result-card__name">What it delivers</span>
                        <span className="ui-chip ui-chip--ink ui-chip--live">{firstP.stage}</span>
                      </div>
                      <ul className="result-card__list">
                        {shownImpact(firstP).map((x) => <li key={x}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>{x}</li>)}
                      </ul>
                    </div>
                  </div>
                )}
                {firstP.cover && firstP.coverIsMark && (
                  <div className="panel shot-frame shot-frame--mark span-6 start-7">
                    <img className="cover-mark" src={firstP.cover} alt={`The ${firstP.title} brand mark`} width={1200} height={750} loading="lazy" />
                  </div>
                )}
                {firstP.cover && !firstP.coverIsMark && (
                  <div className="panel shot-frame span-6 start-7">
                    <Shot src={firstP.cover} alt={`${firstP.title}: ${first.line}`} w={1200} h={750} url={firstP.liveUrl?.replace(/^https?:\/\//, "")} />
                  </div>
                )}
              </div>
              {review && <ReviewQuote review={review} size="line" link={review.project !== firstP.id} />}
              </div>
              {more.length > 0 && (
                <div className="grid work-cards proof-cards">
                  {more.map((m, i) => <WorkCard key={m.id} id={m.id} line={m.line} title={m.title} dark={i % 2 === 0} span={more.length >= 3 ? "span-4" : "span-6"} />)}
                </div>
              )}
            </div>
          </section>
        )}

        <section className="section ground-surface" id="faq" data-moment="line-carries-colour" data-moment-opts='{"from": "base"}' aria-labelledby="faq-h">
          <div className="wrap grid grid--top">
            <div className="span-5 section-head">
              <h2 id="faq-h">{page.faq.h2}</h2>
              <p>Anything not covered here, ask us on the consultation call.</p>
              <p><a className="link" href={home("book")}>{MAIN_ACTION}</a></p>
              {/* links shown at every width: a pillar's offering pages, and the comparison pages for its service (CAL-53) */}
              {page.kind === "service" && page.level === "pillar" && offeringsOf(page.pillar!).length > 0 && (
                <p className="faq-links faq-links--wide">Services under {page.name}: {offeringsOf(page.pillar!).map((o, i) => <span key={o.slug}>{i > 0 && ", "}<a className="link" href={pathOf(o)}>{o.name}</a></span>)}</p>
              )}
              {page.kind === "service" && toolsFor(page.pillar).length > 0 && (
                <p className="faq-links faq-links--wide">Tools we build with: {toolsFor(page.pillar).map((x, i) => <span key={x.slug}>{i > 0 && ", "}<a className="link" href={pathOf(x)}>{x.crumb ?? x.name}</a></span>)}</p>
              )}
              {page.kind === "service" && comparesFor(page.pillar).length > 0 && (
                <p className="faq-links">Compare: {comparesFor(page.pillar).map((x, i) => <span key={x.slug}>{i > 0 && ", "}<a className="link" href={pathOf(x)}>{x.name}</a></span>)}</p>
              )}
              {/* a service page lists its pillar's latest articles (CAL-52) */}
              {page.kind === "service" && articlesFor(page.pillar).length > 0 && (
                <ul className="facts article-links" aria-label="Articles on this service">
                  {articlesFor(page.pillar).map((x) => <li key={x.slug}><a className="link" href={pathOfArticle(x)}>{x.card}</a></li>)}
                </ul>
              )}
            </div>
            <div className="faq span-6 start-7">
              {page.faq.items.map((f) => (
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

export default ContentPage;
