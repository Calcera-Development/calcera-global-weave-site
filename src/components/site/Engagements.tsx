import { engagementsFor, type EngagementId } from "@/content/pages";

/* #engage: the three ways to buy the work (founder decision, 2026-12-24: shapes, never prices), on every service page and
   the /services hub. Its head, then the three shapes as a row of cards, the page's best fit first. No diagram here: the
   kit's diagrams settle when first scrolled into view, and a page already has one in #how. */
const Engagements = ({ h2, lead, first }: { h2: string; lead: string; first?: EngagementId }) => (
  <section className="section" id="engage" aria-labelledby="engage-h">
    <div className="wrap">
      <div className="grid grid--top">
        <div className="span-6 section-head">
          <h2 id="engage-h">{h2}</h2>
          <p className="t-lead">{lead}</p>
        </div>
      </div>
      <ol className="grid pillars engage">
        {engagementsFor(first).map((e, i) => (
          <li key={e.id} className={`pillar span-4${i === 0 ? " ground-inverse" : ""}`}>
            <div className="pillar__head">
              <h3 className="t-h3">{e.name}</h3>
              <span className="pillar__ics" aria-hidden="true"><img className="ic" src={`/assets/icons/${e.icon}.svg`} alt="" width={28} height={28} loading="lazy" /></span>
            </div>
            <p>{e.line}</p>
            <p className="engage__fits">Fits: {e.fits}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Engagements;
