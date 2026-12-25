import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import ReviewForm from "@/components/site/ReviewForm";
import { useKit } from "@/components/site/useKit";
import { headFor } from "@/seo/heads";
import { usePageHead } from "@/seo/usePageHead";

/* the page the founder sends to clients for a review. Linked from nowhere on the site, noindex, and so out of the
   sitemap and llms.txt; robots.txt must not name it either, since that file is public */
const HEAD = headFor("/client-review");

const ClientReview = () => {
  useKit();
  usePageHead(HEAD);
  return (
    <>
      <Nav />
      <main id="top" className="flow">
        <section className="section client-review" aria-labelledby="review-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-6">
              <h1 id="review-h">How was working with Calcera?</h1>
              <p className="t-lead">Tell us how the project went, in your own words. It takes about two minutes.</p>
              <ol className="steps">
                <li>You rate the work and write your review.</li>
                <li>We read it before anything is shown.</li>
                <li>Once approved, it can go on our website.</li>
              </ol>
            </div>
            <div className="span-6 start-7 book-panel">
              <ReviewForm />
            </div>
          </div>
        </section>
      </main>
      <Closing />
    </>
  );
};

export default ClientReview;
