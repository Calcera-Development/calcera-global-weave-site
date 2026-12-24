import { useParams } from "react-router-dom";
import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import Shot from "@/components/site/Shot";
import Arrow from "@/components/site/Arrow";
import { MAIN_ACTION, home } from "@/components/site/links";
import { useKit } from "@/components/site/useKit";
import { projects } from "@/data/projects";
import NotFound from "./NotFound";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { PILLARS } from "@/components/site/pillars";
import { pillarPage, pathOf, industryOf } from "@/content/pages";
import { headFor } from "@/seo/heads";
import { usePageHead } from "@/seo/usePageHead";

/*
  A portfolio project: hero split (its stage, name, what was built, the cover in a browser window, or a card of its results when there is no screenshot),
  what it does (the project's own features as a numbered grid) with the problem and how it was solved under it,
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
      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="project-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text project-hero__text span-5">
                <Breadcrumbs crumbs={head.crumbs} />
                <p className="hero__kicker"><span className="dot" aria-hidden="true" />{project.stage} · {project.category}</p>
                <h1 id="project-h">{project.title}</h1>
                <p className="hero__lead project-lead">{lead}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={home("book")}>{MAIN_ACTION}<Arrow /></a>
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

        <section className="section" id="features" aria-labelledby="features-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-6 section-head">
                <h2 id="features-h">What {project.title} does</h2>
              </div>
              <ul className="pillar__tags span-5 start-7 project-stack" aria-label="Built with">
                {project.technologies.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            <ol className="grid svc">
              {project.features.map((f, i) => (
                <li key={f.title} className={project.features.length === 4 ? "span-3" : "span-4"}>
                  <span className="svc__top"><span className="svc__n">{String(i + 1).padStart(2, "0")}</span></span>
                  <h3 className="t-card">{f.title}</h3>
                  <p className="muted">{f.description}</p>
                </li>
              ))}
            </ol>
            <div className="grid grid--top story">
            <div className="span-5 section-head">
              <h3 className="t-h3" id="story-h">The problem we solved</h3>
              <p className="t-lead">{project.challenge}</p>
            </div>
            <div className="span-6 start-7 stack-6">
              <p>{project.solution}</p>
              <ul className="facts">
                {project.impact.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            </div>
          </div>
        </section>
      </main>
      <Closing />
    </>
  );
};

export default ProjectDetail;
