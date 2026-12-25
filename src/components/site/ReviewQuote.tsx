import { projects } from "@/data/projects";
import type { Review } from "@/content/reviews";

const STAR = "M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z";

/** size: lead = the large one, side = beside it, line = a service page's row. link: names the project, off on its own page */
const ReviewQuote = ({ review: r, size, link = true }: { review: Review; size: "lead" | "side" | "line"; link?: boolean }) => {
  const words = r.quote ?? r.text;
  const project = link ? projects.find((p) => p.id === r.project) : undefined;
  return (
    <figure className={`review review--${size}${size === "lead" && words.length > 240 ? " review--long" : ""}`}>
      <div className="review__stars" role="img" aria-label={`${r.rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((n) => <svg key={n} className={n <= r.rating ? "is-on" : undefined} viewBox="0 0 24 24" aria-hidden="true"><path d={STAR} /></svg>)}
      </div>
      <blockquote>{words}</blockquote>
      <figcaption>
        <span className="review__name">{r.name}</span>
        <span>{r.role ? `${r.role}, ${r.company}` : r.company}</span>
        {project && <a className="link" href={`/projects/${project.id}`}>See the {project.title} project</a>}
      </figcaption>
    </figure>
  );
};

export default ReviewQuote;
