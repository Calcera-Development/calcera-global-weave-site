import { useEffect } from "react";
import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import Arrow from "@/components/site/Arrow";
import { home } from "@/components/site/links";
import { useKit } from "@/components/site/useKit";

/* the page for a link that leads nowhere: one screen with the way back, then the shared footer */
const NotFound = () => {
  useKit();
  useEffect(() => {
    document.title = "Page not found | Calcera Global";
  }, []);
  return (
    <>
      <Nav />
      <main id="top">
        <section className="section notfound" aria-labelledby="nf-h">
          <div className="wrap">
            <p className="hero__kicker"><span className="dot" aria-hidden="true" />Error 404</p>
            <h1 id="nf-h">This page is not on the site</h1>
            <p className="t-lead">The link may be old, or the page may have moved. The home page and the portfolio are one click away.</p>
            <div className="btn-row">
              <a className="btn btn--primary" href="/">Go to the home page<Arrow /></a>
              <a className="btn btn--secondary" href={home("work")}>See the portfolio</a>
            </div>
          </div>
        </section>
      </main>
      <Closing />
    </>
  );
};

export default NotFound;
