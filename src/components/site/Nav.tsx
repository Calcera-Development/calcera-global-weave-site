import calceraLogo from "@/assets/calcera-logo.png";
import { projects } from "@/data/projects";
import Arrow from "./Arrow";
import { MAIN_ACTION, home } from "./links";
import { PILLARS } from "./pillars";
import { trackEvent } from "@/lib/analytics";
import { pillarPage, offeringsOf, industryPages, pathOf, hubVisible } from "@/content/pages";
import { insightsVisible } from "@/content/articles";

/*
  nav-mega, set as a floating rounded bar on a laptop (the client asked for a header like surge.global's):
  the logo, three words, the main action. "Services" opens the four pillars, each with its icons, linked to its own page
  once it has one (src/content/pages.ts) and listing its offering pages under it; "Industries" appears once an industry
  page exists; "Portfolio" opens two link columns and one picture card. system.js adds the phone sheet, Escape and aria-expanded.
*/
const pillarHref = (id: string) => { const p = pillarPage(id); return p ? pathOf(p) : home(id); };
const byId = (id: string) => projects.find((p) => p.id === id)!;
const LIVE = [
  { id: "databreachrights-news-engine", name: "DataBreachRights", line: "Breach news, published daily" },
  { id: "callqa-insight", name: "CallQA Insight", line: "Quality checks on support calls" },
  { id: "ai-comic-book", name: "AI Comic Book", line: "Storybooks for kids, with AI" },
];
const BUILT = [
  { id: "salcatel-printers", name: "Salcatel", line: "B2B printer site, an MVP" },
  { id: "sneaker-seeker", name: "Sneaker Seeker", line: "Shop and admin, a prototype" },
  { id: "diamond-dreams", name: "Diamond Dreams", line: "Website mockup and proposal" },
  { id: "the-car-wash", name: "TCW The Car Wash", line: "Website proposal" },
];
const card = byId("databreachrights-news-engine");

const Nav = () => (
  <header className="nav">
    <div className="wrap nav__bar">
      <a className="skip-link" href="#top">Skip to content</a>
      <a className="nav__logo" href={home("top")}>
        <img className="logo-tile" src={calceraLogo} alt="" width={28} height={28} />
        <span className="nav__name">Calcera<span className="nav__name-2"> Global</span></span>
      </a>
      <nav className="nav__links" aria-label="Main">
        <div className="nav__item">
          <a className="nav__link" href={hubVisible ? "/services" : home("services")}>
            Services{" "}
            <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <div className="nav__menu">
            <div className="wrap grid">
              {PILLARS.map((pl) => {
                const offers = offeringsOf(pl.id);
                return (
                  <div key={pl.id} className="menu-group span-3">
                    <a className="menu-pillar" href={pillarHref(pl.id)}>
                      <span className="menu-pillar__ics" aria-hidden="true">
                        {pl.icons.slice(0, 3).map((ic) => <img key={ic} src={`/assets/icons/${ic}.svg`} alt="" width={20} height={20} loading="lazy" />)}
                      </span>
                      <span className="menu-pillar__name">{pl.name}</span>
                      <span className="menu-pillar__line">{pl.short}</span>
                    </a>
                    {offers.length > 0 && (
                      <ul className="menu-offers">
                        {offers.map((o) => <li key={o.slug}><a href={pathOf(o)}>{o.name}</a></li>)}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="nav__item">
          <a className="nav__link" href="/projects">
            Portfolio{" "}
            <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
          <div className="nav__menu">
            <div className="wrap grid">
              <div className="menu-col span-3">
                <p className="t-label">Live and in use</p>
                {LIVE.map((l) => (
                  <a key={l.id} href={`/projects/${l.id}`}>{l.name}<span>{l.line}</span></a>
                ))}
              </div>
              <div className="menu-col span-3">
                <p className="t-label">Built for clients</p>
                {BUILT.map((l) => (
                  <a key={l.id} href={`/projects/${l.id}`}>{l.name}<span>{l.line}</span></a>
                ))}
              </div>
              <a className="menu-card span-3 start-10" href={`/projects/${card.id}`}>
                <div className="panel"><img className="frame__img" src={card.cover} alt="" loading="lazy" /></div>
                <span className="t-card">{card.title}</span>
                <span className="t-small muted">Featured project</span>
              </a>
            </div>
          </div>
        </div>
        {industryPages().length > 0 && (
          <div className="nav__item">
            <a className="nav__link" href={pathOf(industryPages()[0])}>
              Industries{" "}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Industries we work in</p>
                  {industryPages().map((p) => <a key={p.slug} href={pathOf(p)}>{p.name}</a>)}
                </div>
              </div>
            </div>
          </div>
        )}
        {insightsVisible() && <div className="nav__item"><a className="nav__link" href="/insights">Insights</a></div>}
        <div className="nav__item"><a className="nav__link" href="/about">About</a></div>
      </nav>
      <div className="nav__actions">
        <a className="btn btn--primary" href={home("book")} onClick={() => trackEvent("book_consultation_clicked", { location: "header" })}>{MAIN_ACTION}<Arrow /></a>
      </div>
      <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </button>
    </div>
  </header>
);

export default Nav;
