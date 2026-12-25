import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import Arrow from "@/components/site/Arrow";
import Shot from "@/components/site/Shot";
import { projects } from "@/data/projects";
import PipelineBoard from "@/components/site/PipelineBoard";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { MAIN_ACTION, home } from "@/components/site/links";
import { useKit } from "@/components/site/useKit";
import { INSIGHTS, visibleArticles, pathOfArticle, type Article } from "@/content/articles";
import { boardOf } from "@/content/pages";
import { headFor } from "@/seo/heads";
import { usePageHead } from "@/seo/usePageHead";
import NotFound from "./NotFound";

/*
  /insights (CAL-52): the home page's deal. hero split beside a pipeline board (1 screen), the first three articles as cards (1 screen,
  the dealt moment), the rest as wide cards (1 screen), then the footer. Until an article is live it shows only in `vite dev` and on preview deploys.
*/
/* an article as a linked card: its tools' real icons in an inset panel, its topic, title and description */
const Card = ({ a, span }: { a: Article; span: string }) => (
  <a className={`card card--open card--link article-card ${span}`} href={pathOfArticle(a)}>
    <div className="panel article-card__icons">
      {a.icons.map((ic) => <img key={ic} src={`/assets/icons/${ic}.svg`} alt="" width={44} height={44} loading="lazy" />)}
    </div>
    <p className="t-small muted">{a.topic}</p>
    <h3>{a.card}</h3>
    <p>{a.description}</p>
  </a>
);

/* the second card style: the article's project as a screenshot in a browser window (or its brand mark), its topic and title;
   a page draws one card style at most twice, and seven articles need three card rows */
const ShotCard = ({ a, used, span }: { a: Article; used: Set<string>; span: string }) => {
  /* only the article's own projects (an article with none screenshotted goes in the list beside these cards) */
  const pr = a.projects.map((id) => projects.find((p) => p.id === id)).find((p) => p?.cover && !used.has(p.id));
  if (pr) used.add(pr.id);
  return (
    <a className={`card card--open card--link article-card article-card--shot ${span}`} href={pathOfArticle(a)}>
      <div className="panel article-card__shot">
        {pr?.cover && pr.coverIsMark
          ? <img className="cover-mark" src={pr.cover} alt="" width={1200} height={750} loading="lazy" />
          : pr?.cover && <Shot src={pr.cover} alt="" w={1200} h={750} url={pr.liveUrl?.replace(/^https?:\/\//, "")} />}
      </div>
      <p className="t-small muted">{a.topic}</p>
      <h3>{a.card}</h3>
    </a>
  );
};

const Insights = () => {
  useKit("insights");
  const list = visibleArticles();
  const head = headFor(list.length ? "/insights" : "/404");
  usePageHead(head);
  if (!list.length) return <NotFound />;
  const board = boardOf(INSIGHTS.board);

  return (
    <>
      <Nav />
      <main id="top" className="flow">
        <section className="hero hero--split" data-enter aria-labelledby="page-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text project-hero__text span-6">
                <Breadcrumbs crumbs={head.crumbs} />
                <h1 id="page-h">{INSIGHTS.h1}</h1>
                <p className="hero__lead">{INSIGHTS.lead}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={home("book")}>{MAIN_ACTION}<Arrow /></a>
                  <a className="btn btn--secondary" href="#articles">Read the articles</a>
                </div>
              </div>
              {board && (
                <div className="hero__media hero__live panel content-hero__media span-6 start-7">
                  <div className="stage">
                    <div className="at-rise fit" style={{ ["--fit-max" as string]: "600px", ["--ax" as string]: "max(24px, 50% - 300px)", ["--ay" as string]: "max(32px, 50% - 150px)", ["--ay-sm" as string]: "8px" }} data-ui-loop>
                      <PipelineBoard b={board} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* the first three articles, then the rest a screen of their own (a phone holds a section to two screens) */}
        <section className="section ground-surface" id="articles" data-moment="line-carries-colour" data-moment-opts='{"from": "base"}' aria-labelledby="articles-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="articles-h">{INSIGHTS.listH2}</h2>
              <p>{INSIGHTS.listLead}</p>
            </div>
            <div className="grid article-cards">
              {list.slice(0, 3).map((a) => <Card key={a.slug} a={a} span="span-4" />)}
            </div>
          </div>
        </section>

        {/* the rest: two articles a screen. Up to five articles that is one screen of wide cards; past five the section takes two
            screens (.g2), the first pair as wide cards, the rest as screenshot cards */}
        {list.length > 3 && (
          <section className={list.length > 5 ? "section g2" : "section"} id="more" aria-labelledby="more-h">
            <div className="wrap">
              <div className="group">
                <div className="section-head">
                  <h2 id="more-h">{list.length > 5 ? INSIGHTS.moreH2s[1] : INSIGHTS.moreH2s[0]}</h2>
                </div>
                <div className="grid article-cards article-cards--wide">
                  {list.slice(3, 5).map((a) => <Card key={a.slug} a={a} span="span-6" />)}
                </div>
              </div>
              {list.length > 5 && (
                <div className="grid article-cards article-cards--shots">
                  {(() => {
                    /* articles whose projects have a screenshot as screenshot cards; the rest (no screenshot to show) as a list beside them */
                    const used = new Set<string>();
                    const rest = list.slice(5);
                    const hasShot = (x: Article) => x.projects.some((id) => projects.find((p) => p.id === id)?.cover);
                    const shots = rest.filter(hasShot), plain = rest.filter((x) => !hasShot(x));
                    if (!plain.length) return shots.map((x) => <ShotCard key={x.slug} a={x} used={used} span="span-6" />);
                    return (
                      <>
                        {shots.map((x) => <ShotCard key={x.slug} a={x} used={used} span={shots.length > 1 ? "span-3" : "span-6"} />)}
                        <ul className={`article-list ${shots.length ? "span-6" : "span-12"}`}>
                          {plain.map((x) => (
                            <li key={x.slug}>
                              <a className="card card--open card--link article-list__item" href={pathOfArticle(x)}>
                                <p className="t-small muted">{x.topic}</p>
                                <h3>{x.card}</h3>
                                <p className="article-list__lead">{x.lead}</p>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
          </section>
        )}
      </main>
      <Closing />
    </>
  );
};

export default Insights;
