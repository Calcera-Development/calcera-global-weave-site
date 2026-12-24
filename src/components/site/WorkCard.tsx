import Shot from "./Shot";
import { projects } from "@/data/projects";

/* a portfolio project as a linked card: its whole screenshot (or brand mark) in a 5:4 panel, its stage, name and one line.
   dark: the panel on the dark ground with the window floating in the middle, so a row alternates (the home page's #work) */
/** title: a heading for the card in place of the project's name (service pages name what the project shows, "Sneaker Seeker online shop") */
/** industry: the small line names the client's industry in place of the category (the Portfolio page) */
const WorkCard = ({ id, line, title, dark = false, span = "span-3", industry = false }: { id: string; line: string; title?: string; dark?: boolean; span?: string; industry?: boolean }) => {
  const p = projects.find((x) => x.id === id)!;
  return (
    <a className={`card card--row card--open card--link ${span}`} href={`/projects/${p.id}`}>
      <div className={dark ? "panel ground-inverse" : "panel"}>
        {!p.cover ? (
          /* no screenshot to show: a card of what it does (its first three features; never its impact figures, unconfirmed) */
          <div className="ui ui-panel result-card result-card--sm" role="img" aria-label={`What ${p.title} does: ${p.features.slice(0, 3).map((f) => f.title).join("; ")}`}>
            <div className="result-card__head">
              <span className="ui-avatar" data-tone="4">{p.title.slice(0, 2)}</span>
              <span className="result-card__name">{p.title}</span>
            </div>
            <ul className="result-card__list">
              {p.features.slice(0, 3).map((f) => f.title).map((item) => (
                <li key={item}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>{item}</li>
              ))}
            </ul>
          </div>
        ) : p.coverIsMark
          ? <img className="cover-mark" src={p.cover} alt={`The ${p.title} brand mark`} width={1200} height={750} loading="lazy" />
          : <Shot src={p.cover} alt={`${p.title}, the first screen of the ${p.stage?.toLowerCase()}`} w={1200} h={750} place={dark ? "at-low" : undefined} />}
      </div>
      <p className="t-small muted">{p.stage} · {industry ? p.industry : p.category}</p>
      <h3>{title ?? p.title}</h3>
      <p>{line}</p>
    </a>
  );
};

export default WorkCard;
