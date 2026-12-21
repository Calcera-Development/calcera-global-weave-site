import type { Crumb } from "@/seo/heads";

/* the page's place on the site, above its kicker: every step a link but the page itself (its JSON-LD twin is in heads.ts) */
const Breadcrumbs = ({ crumbs }: { crumbs?: Crumb[] }) =>
  crumbs && crumbs.length > 1 ? (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.path}>
            {i < crumbs.length - 1 ? <a href={c.path}>{c.name}</a> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  ) : null;

export default Breadcrumbs;
