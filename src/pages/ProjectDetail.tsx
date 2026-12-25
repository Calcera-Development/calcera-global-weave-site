import { useParams } from "react-router-dom";
import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import Shot from "@/components/site/Shot";
import ReviewQuote from "@/components/site/ReviewQuote";
import Arrow from "@/components/site/Arrow";
import { MAIN_ACTION, home } from "@/components/site/links";
import { trackEvent } from "@/lib/analytics";
import { useKit } from "@/components/site/useKit";
import { projects, shownImpact } from "@/data/projects";
import { reviewOf } from "@/content/reviews";
import NotFound from "./NotFound";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { PILLARS } from "@/components/site/pillars";
import { pillarPage, pathOf, industryOf } from "@/content/pages";
import { headFor } from "@/seo/heads";
import { usePageHead } from "@/seo/usePageHead";

/*
  A portfolio project: hero split (its stage, name, what was built, the cover in a browser window, or a card of its results when there is no screenshot),
  what it does (its solution beside its features as a checklist card), the problem it solved (the page's moment),
  then the shared close and footer.
*/
const ProjectDetail = () => {
  const { projectId } = useParams();
  const project = projects.find((p) => p.id === projectId);
  useKit(projectId);
  const head = headFor(`/projects/${projectId}`);
  usePageHead(head);

  if (!project) return <NotFound />;
  const ind = industryOf(project.id);
  const review = reviewOf(project.id);

  const lead =
    project.liveUrl && project.liveUrlLabel && project.fullDescription.includes(project.liveUrlLabel)
      ? project.fullDescription.split(project.liveUrlLabel).flatMap((part, i, arr) =>
          i < arr.length - 1
            ? [part, <a key={i} className="link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">{project.liveUrlLabel}</a>]
            : [part],
        )
      : project.fullDescription;

  return (
    <>
      <Nav />
      <main id="top" className="flow">
        <section className="hero hero--split" data-enter aria-labelledby="project-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text project-hero__text span-5">
                <Breadcrumbs crumbs={head.crumbs} />
                <p className="hero__kicker"><span className="dot" aria-hidden="true" />{project.stage} · {project.category}</p>
                <h1 id="project-h">{project.title}</h1>
                <p className="hero__lead project-lead project-lead--full">{lead}</p>
                <p className="hero__lead project-lead project-lead--short">{project.description}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={home("book")} onClick={() => trackEvent("book_consultation_clicked", { location: "project_page" })}>{MAIN_ACTION}<Arrow /></a>
                  {project.liveUrl ? (
                    <a className="btn btn--secondary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">Visit the live site</a>
                  ) : (
                    <a className="btn btn--secondary" href="/projects">See the whole portfolio</a>
                  )}
                </div>
                  {/* the services this project shows, each a link to its page (their pages link back from #proof) */}
                  <p className="t-small project-services">
                    <span>Services in this project: </span>
                    {project.pillars.map((id, i) => {
                      const pl = PILLARS.find((x) => x.id === id);
                      const pp = pillarPage(id);
                      if (!pl) return null;
                      const name = pl.name.replace(/ \(.*\)$/, "");
                      return <span key={id}>{i > 0 && ", "}{pp ? <a className="link" href={pathOf(pp)}>{name}</a> : name}</span>;
                    })}
                    {ind && <span>. Industry: <a className="link" href={pathOf(ind)}>{ind.name}</a></span>}
                    <span>. Built with {(project.platforms ?? project.technologies.slice(0, 3)).join(", ")}.</span>
                  </p>
              </div>
              <div className="hero__media hero__live panel project-hero__media span-6 start-7">
                {project.cover && project.coverIsMark ? (
                  <img className="cover-mark" src={project.cover} alt={`The ${project.title} brand mark`} width={1200} height={750} />
                ) : project.cover ? (
                  <Shot src={project.cover} alt={`${project.title}, the first screen of the ${project.stage?.toLowerCase()}`} w={1200} h={750} url={project.liveUrl?.replace(/^https?:\/\//, "")} eager />
                ) : (
                  <div className="ui ui-panel result-card" role="img" aria-label={`What ${project.title} delivers: ${project.impact.join("; ")}`}>
                    <div className="result-card__head">
                      <span className="ui-avatar" data-tone="4">{project.title.slice(0, 2)}</span>
                      <span className="result-card__name">{project.title}</span>
                      <span className="ui-chip ui-chip--ink ui-chip--live">{project.stage}</span>
                    </div>
                    <ul className="result-card__list">
                      {project.impact.map((item) => (
                        <li key={item}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* what it does: the solution beside its features as a checklist card on the lit panel */}
        <section className="section" id="features" aria-labelledby="features-h">
          <div className="wrap grid grid--top">
            <div className="span-5 section-head article-text">
              <h2 id="features-h">What {project.title} does</h2>
              <p>{project.solution}</p>
              <p>Built with {project.technologies.join(", ")}.</p>
            </div>
            <div className="panel included__board article-visual span-6 start-7">
              <div className="ui ui-panel result-card article-check" role="img" aria-label={`${project.title} features: ${project.features.map((f) => f.title).join("; ")}`}>
                    <div className="result-card__head">
                      <span className="ui-avatar" data-tone="4">{project.title.slice(0, 2)}</span>
                      <span className="result-card__name">{project.title} features</span>
                      <span className="ui-chip ui-chip--ink ui-chip--live">{project.stage}</span>
                    </div>
                    <ul className="result-card__list">
                      {project.features.map((f) => <li key={f.title}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg><span><b>{f.title}</b><span className="check-more"><br />{f.description}</span></span></li>)}
                    </ul>
                  </div>
            </div>
          </div>
        </section>

        {/* the problem it solved, with what it delivers (or, where the hero already lists that, what it is built with); the page's moment */}
        <section className="section ground-surface" id="story" aria-labelledby="story-h" data-moment="line-carries-colour" data-moment-opts='{"from": "base"}'>
          <div className="wrap grid grid--top">
            <div className="span-5 section-head article-text">
              <h2 id="story-h">The problem {project.title} solved</h2>
              <p>{project.challenge}</p>
              <p><a className="link" href="/projects">See the whole portfolio</a></p>
            </div>
            <div className="panel included__board article-visual span-6 start-7">
              <div className="ui ui-panel result-card article-check" role="img" aria-label={`${project.title}: ${shownImpact(project).join("; ")}`}>
                    <div className="result-card__head">
                      <span className="ui-avatar" data-tone="4">{project.title.slice(0, 2)}</span>
                      <span className="result-card__name">What it delivers</span>
                      <span className="ui-chip ui-chip--ink ui-chip--live">{project.stage}</span>
                    </div>
                    <ul className="result-card__list">
                      {shownImpact(project).map((x) => <li key={x}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>{x}</li>)}
                    </ul>
                  </div>
            </div>
          </div>
        </section>

        {/* this client's own review, once the founder has approved one */}
        {review && (
          <section className="section reviews" id="review" aria-labelledby="review-h">
            <div className="wrap">
              <div className="section-head"><h2 id="review-h">{project.title}, in the client's words</h2></div>
              <div className="grid"><div className="span-10"><ReviewQuote review={review} size="lead" link={false} /></div></div>
            </div>
          </section>
        )}
      </main>
      <Closing />
    </>
  );
};

export default ProjectDetail;
