import calceraLogo from "@/assets/calcera-logo.png";
import { projects } from "@/data/projects";
import Arrow from "./Arrow";
import { MAIN_ACTION, home } from "./links";
import { trackEvent } from "@/lib/analytics";
import { PILLARS } from "./pillars";
import { pillarPage, industryPages, pathOf, hubVisible, comparePages, toolPages } from "@/content/pages";
import { insightsVisible } from "@/content/articles";

/*
  footer.closing: the dealt close (close-word) and the dealt footer (footer-dark) in one last screen.
  Row 1 asks for the main action once more, word for word; row 2 is the directory (services, industries once there are
  pages for them, the studio, the portfolio, social) and the legal row, so no page depends on the header alone.
*/
const Closing = () => (
  <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
    <div className="wrap">
      <div className="closing__cta close--word">
        <div className="section-head--split">
          <div>
            <h2 id="close-h">Tell us what you want to build</h2>
            <p className="t-lead">One email with what you want to build is enough to start.</p>
          </div>
          <a className="btn btn--primary" href={home("book")} onClick={() => trackEvent("book_consultation_clicked", { location: "closing" })}>{MAIN_ACTION}<Arrow /></a>
        </div>
        <p className="close__word" aria-hidden="true">Calcera</p>
      </div>
      <div className="closing__links">
        <div className="grid">
          <div className="span-3 stack-4">
            <a className="nav__logo" href={home("top")}>
              <img className="logo-tile" src={calceraLogo} alt="" width={28} height={28} />
              Calcera Global
            </a>
            <p className="footer__lede">Websites, Go-To-Market, AI and Forward Deployed Engineering.</p>
          </div>
          <div className="span-3 footer__col">
            <h3>Services</h3>
            <ul>
              {hubVisible && <li><a href="/services">All services</a></li>}
              {PILLARS.map((pl) => {
                const p = pillarPage(pl.id);
                return <li key={pl.id}><a href={p ? pathOf(p) : home(pl.id)}>{pl.name.replace(/ \(.*\)$/, "")}</a></li>;
              })}
            </ul>
            {industryPages().length > 0 && (
              <>
                <h3>Industries</h3>
                <ul>
                  {industryPages().map((p) => <li key={p.slug}><a href={pathOf(p)}>{p.name}</a></li>)}
                </ul>
              </>
            )}
          </div>
          <div className="span-2 footer__col">
            <h3>Studio</h3>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/projects">Portfolio</a></li>
              {insightsVisible() && <li><a href="/insights">Insights</a></li>}
              <li><a href={home("book")}>Contact</a></li>
            </ul>
            {comparePages().length > 0 && (
              <>
                <h3>Compare</h3>
                <ul>
                  {comparePages().map((p) => <li key={p.slug}><a href={pathOf(p)}>{p.name}</a></li>)}
                </ul>
              </>
            )}
            {toolPages().length > 0 && (
              <>
                <h3>Tools</h3>
                {/* short names, two to a row, so the footer keeps to one screen as tool pages are added */}
                <ul className="footer__pairs">
                  {toolPages().map((p) => <li key={p.slug}><a href={pathOf(p)}>{p.crumb ?? p.name}</a></li>)}
                </ul>
              </>
            )}
          </div>
          <div className="span-2 footer__col">
            <h3>Portfolio</h3>
            <ul>
              {projects.map((p) => (
                <li key={p.id}><a href={`/projects/${p.id}`}>{p.title}</a></li>
              ))}
            </ul>
          </div>
          <div className="span-2 footer__col">
            <h3>Follow</h3>
            <ul>
              <li><a href="https://www.linkedin.com/company/calcera.global/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="https://www.instagram.com/calcera.global" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://www.fiverr.com/s/P2AkNBw" target="_blank" rel="noopener noreferrer">Fiverr</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__legal">
          <span>
            {`© ${new Date().getFullYear()} Calcera Global (Private) Limited`}&nbsp;&nbsp;
            <a href="/privacy-policy">Privacy</a>&nbsp;&nbsp;
            <a href="/terms-of-service">Terms</a>
          </span>
        </div>
      </div>
    </div>
  </footer>
);

export default Closing;
