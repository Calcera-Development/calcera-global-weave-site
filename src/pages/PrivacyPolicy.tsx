import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import { useKit } from "@/components/site/useKit";
import { headFor } from "@/seo/heads";
import { usePageHead } from "@/seo/usePageHead";
import Breadcrumbs from "@/components/site/Breadcrumbs";

/* Privacy policy: the legal text as written, in one plain article on the kit's prose measure */
const HEAD = headFor("/privacy-policy");

const PrivacyPolicy = () => {
  useKit();
  usePageHead(HEAD);
  return (
    <>
      <Nav />
      <main id="top">
        <article className="prose">
          <div className="wrap">
        <Breadcrumbs crumbs={HEAD.crumbs} />
        <h1>Privacy policy</h1>
        <p>Last updated: February 17, 2026</p>

        <div className="prose__body">
        <section>
        <h2>1. Introduction</h2>
        <p>
        At Calcera Global (Private) Limited ("Calcera Global", "we", "us", or "our"), we respect your privacy and are committed to protecting your personal data. This Privacy Policy informs you about how we handle your personal data when you visit our website and tells you about your privacy rights and how the law protects you.
        </p>
        </section>

        <section>
        <h2>2. Data we collect</h2>
        <p>
        We may collect, use, store, and transfer different kinds of personal data about you, including:
        </p>
        <ul>
        <li><strong>Identity data:</strong> includes first name, last name, username or similar identifier.</li>
        <li><strong>Contact data:</strong> includes email address and telephone numbers.</li>
        <li><strong>Technical data:</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
        <li><strong>Usage data:</strong> includes information about how you use our website, products, and services.</li>
        </ul>
        </section>

        <section>
        <h2>3. How we use your data</h2>
        <p>
        We will only use your personal data when the law allows us to. Most commonly, we will use your personal data to:
        </p>
        <ul>
        <li>Provide and maintain our Service.</li>
        <li>Notify you about changes to our Service.</li>
        <li>Provide customer support.</li>
        <li>Gather analysis or valuable information so that we can improve our Service.</li>
        </ul>
        </section>

        <section>
        <h2>4. Data security</h2>
        <p>
        We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed.
        </p>
        </section>

        <section>
        <h2>5. Your legal rights</h2>
        <p>
        Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to request access, correction, erasure, restriction, transfer, or to object to processing.
        </p>
        </section>

        <section>
        <h2>6. Contact us</h2>
        <p>
        If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
        </p>
        <p>Email: hello@calcera.global</p>
        </section>
        </div>
          </div>
        </article>
      </main>
      <Closing />
    </>
  );
};

export default PrivacyPolicy;
