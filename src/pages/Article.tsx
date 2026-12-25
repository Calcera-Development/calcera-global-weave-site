import { useParams } from "react-router-dom";
import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import Shot from "@/components/site/Shot";
import Arrow from "@/components/site/Arrow";
import PipelineBoard from "@/components/site/PipelineBoard";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { MAIN_ACTION, home } from "@/components/site/links";
import { useKit } from "@/components/site/useKit";
import { projects } from "@/data/projects";
import { articleAt, pathOfArticle } from "@/content/articles";
import { boardOf } from "@/content/pages";
import { headFor } from "@/seo/heads";
import { usePageHead } from "@/seo/usePageHead";
import NotFound from "./NotFound";

/*
  The one template for Insights articles (CAL-52); every article is an entry in src/content/articles.ts. The home page's
  deal: hero split, nav-mega, close-word, footer-dark, buttons tonal.
  hero      split: the topic and the article's claim, beside its first project's screen           1 screen
  s1..sN    split: one h2 and its words, beside its pipeline board or, with none, its points       1 screen each
            as a checklist panel (the WorkCard fallback's result card)
  the last section carries the dealt moment and links the service page
  footer    close-word + footer-dark                                                                1 screen
*/
const ArticlePage = () => {
  const { slug } = useParams();
  const a = articleAt(slug);
  useKit(slug);
  const head = headFor(a ? pathOfArticle(a) : "/404");
  usePageHead(head);

  if (!a) return <NotFound />;
  const lead = projects.find((p) => p.id === a.projects[0]);
  const last = a.sections.length - 1;

  return (
    <>
      <Nav />
      <main id="top" className="flow">
        <section className="hero hero--split article-hero" data-enter aria-labelledby="page-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text project-hero__text span-6">
                <Breadcrumbs crumbs={head.crumbs} />
                <h1 id="page-h">{a.h1}</h1>
                <p className="hero__lead">{a.lead}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={home("book")}>{MAIN_ACTION}<Arrow /></a>
                  <a className="btn btn--secondary" href={a.service.path}>{a.service.name}</a>
                </div>
                {/* the article's sections as a contents list (laptops; a phone scrolls straight on) */}
                <nav className="article-toc" aria-label="In this article">
                  <p className="t-small muted">In this article</p>
                  <ol>
                    {a.sections.map((s, i) => <li key={s.h2}><a className="link" href={`#s${i + 1}`}>{s.h2}</a></li>)}
                  </ol>
                </nav>
              </div>
              {/* a lead project with no screenshot: its pipeline board, in the content pages' hero markup */}
              {!lead?.cover && a.heroBoard && boardOf(a.heroBoard) && (
                <div className="hero__media hero__live panel content-hero__media span-6 start-7">
                  <div className="stage">
                    <div className="at-rise fit" style={{ ["--fit-max" as string]: "600px", ["--ax" as string]: "max(24px, 50% - 300px)", ["--ay" as string]: "max(32px, 50% - 150px)", ["--ay-sm" as string]: "8px" }} data-ui-loop>
                      <PipelineBoard b={boardOf(a.heroBoard)!} />
                    </div>
                  </div>
                </div>
              )}
              {lead?.cover && (
                <div className="hero__media panel content-hero__media span-6 start-7">
                  {lead.coverIsMark
                    ? <img className="cover-mark" src={lead.cover} alt={`The ${lead.title} brand mark`} width={1200} height={750} />
                    : <Shot src={lead.cover} alt={`${lead.title}, the first screen of the ${lead.stage?.toLowerCase()}`} w={1200} h={750} url={lead.liveUrl?.replace(/^https?:\/\//, "")} eager />}
                </div>
              )}
            </div>
          </div>
        </section>

        {a.sections.map((s, i) => {
          const board = s.board ? boardOf(s.board) : undefined;
          const moment = i === last;
          return (
            <section key={s.h2} className={moment ? "section ground-surface" : "section"} id={`s${i + 1}`} aria-labelledby={`s${i + 1}-h`}
              {...(moment ? { "data-moment": "line-carries-colour", "data-moment-opts": '{"from": "base"}' } : {})}>
              <div className="wrap grid grid--top">
                <div className="span-5 section-head article-text">
                  <h2 id={`s${i + 1}-h`}>{s.h2}</h2>
                  {s.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
                  {board && s.points && <ul className="facts">{s.points.map((x) => <li key={x}>{x}</li>)}</ul>}
                  {i === last && <p><a className="link" href={a.service.path}>{a.service.name}</a></p>}
                </div>
                {board ? (
                  <div className="panel included__board article-visual span-6 start-7" data-ui-loop>
                    <PipelineBoard b={board} />
                  </div>
                ) : s.points && (
                  <div className="panel included__board article-visual span-6 start-7">
                    <div className="ui ui-panel result-card article-check" role="img" aria-label={`${s.h2}: ${s.points.join("; ")}`}>
                      <div className="result-card__head">
                        <span className="ui-avatar" data-tone="4">CG</span>
                        <span className="result-card__name">{s.h2}</span>
                      </div>
                      <ul className="result-card__list">
                        {s.points.map((x) => <li key={x}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>{x}</li>)}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}

      </main>
      <Closing />
    </>
  );
};

export default ArticlePage;
