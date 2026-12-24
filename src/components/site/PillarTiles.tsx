import { PILLARS } from "@/components/site/pillars";
import { pillarPage, pathOf, offeringsOf } from "@/content/pages";
import { projects } from "@/data/projects";

/* The four pillar tiles, on the home page's #services and the /services hub. A tile links to its pillar's own page once
   there is one, else to the project that shows it (FDE, with neither, asks about an engineer). */
const PillarTiles = () => (
  <div className="grid pillars">
    {PILLARS.map((pl, i) => {
      const page = pillarPage(pl.id);
      const proj = pl.project ? projects.find((p) => p.id === pl.project) : undefined;
      return (
        <article key={pl.id} id={pl.id} className={`pillar span-6${i === 1 || i === 2 ? " ground-inverse" : ""}`}>
          <div className="pillar__head">
            <h3 className="t-h3">{pl.name}</h3>
            <span className="pillar__ics" aria-hidden="true">
              {pl.icons.map((ic) => <img key={ic} className="ic" src={`/assets/icons/${ic}.svg`} alt="" width={28} height={28} loading="lazy" />)}
            </span>
          </div>
          <p className="muted">{pl.line}</p>
          {/* the pillar's offering pages as links (so home and /services reach them in the page, not only the menu); its tags where it has none */}
          <ul className="pillar__tags">
            {offeringsOf(pl.id).length > 0
              ? offeringsOf(pl.id).map((o) => <li key={o.slug}><a href={pathOf(o)}>{o.name}</a></li>)
              : pl.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
          {page ? (
            <a className="link" href={pathOf(page)}>See {page.name.replace(/ \(.*\)$/, "")}</a>
          ) : proj ? (
            <a className="link" href={`/projects/${proj.id}`}>See {proj.title}</a>
          ) : (
            <a className="link" href="/#book">Ask about an engineer for your team</a>
          )}
        </article>
      );
    })}
  </div>
);

export default PillarTiles;
