import Shot from "./Shot";
import { projects } from "@/data/projects";

/* a portfolio project as a linked card: its whole screenshot (or brand mark) in a 5:4 panel, its stage, name and one line.
   dark: the panel on the dark ground with the window floating in the middle, so a row alternates (the home page's #work) */
/** title: a heading for the card in place of the project's name (service pages name what the project shows, "Sneaker Seeker online shop") */
const WorkCard = ({ id, line, title, dark = false, span = "span-3" }: { id: string; line: string; title?: string; dark?: boolean; span?: string }) => {
  const p = projects.find((x) => x.id === id)!;
  return (
    <a className={`card card--row card--open card--link ${span}`} href={`/projects/${p.id}`}>
      <div className={dark ? "panel ground-inverse" : "panel"}>
        {p.coverIsMark
          ? <img className="cover-mark" src={p.cover!} alt={`The ${p.title} brand mark`} width={1200} height={750} loading="lazy" />
          : <Shot src={p.cover!} alt={`${p.title}, the first screen of the ${p.stage?.toLowerCase()}`} w={1200} h={750} place={dark ? "at-low" : undefined} />}
      </div>
      <p className="t-small muted">{p.stage} · {p.category}</p>
      <h3>{title ?? p.title}</h3>
      <p>{line}</p>
    </a>
  );
};

export default WorkCard;
