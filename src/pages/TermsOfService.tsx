import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import { useKit } from "@/components/site/useKit";
import { headFor } from "@/seo/heads";
import { usePageHead } from "@/seo/usePageHead";
import Breadcrumbs from "@/components/site/Breadcrumbs";

/* Terms of service: the legal text as written, in one plain article on the kit's prose measure */
const HEAD = headFor("/terms-of-service");

const TermsOfService = () => {
  useKit();
  usePageHead(HEAD);
  return (
    <>
      <Nav />
      <main id="top">
        <article className="prose">
          <div className="wrap">
        <Breadcrumbs crumbs={HEAD.crumbs} />
        <h1>Terms of service</h1>
        <p>Last updated: February 17, 2026</p>

        <div className="prose__body">
        <section>
        <h2>1. Agreement to terms</h2>
        <p>
        By accessing or using the Calcera Global (Private) Limited ("Calcera Global", "we", "us", or "our") website, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service.
        </p>
        </section>

        <section>
        <h2>2. Intellectual property</h2>
        <p>
        The Service and its original content, features, and functionality are and will remain the exclusive property of Calcera Global and its licensors. Our intellectual property may not be used in connection with any product or service without the prior written consent of Calcera Global.
        </p>
        </section>

        <section>
        <h2>3. User obligations</h2>
        <p>
        You agree not to use the Service for any purpose that is prohibited by these Terms. You are responsible for all of your activity in connection with the Service.
        </p>
        </section>

        <section>
        <h2>4. Limitation of liability</h2>
        <p>
        In no event shall Calcera Global, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
        </p>
        </section>

        <section>
        <h2>5. Disclaimer</h2>
        <p>
        Your use of the Service is at your sole risk. The Service is provided on an "AS IS" and "AS AVAILABLE" basis. The Service is provided without warranties of any kind, whether express or implied.
        </p>
        </section>

        <section>
        <h2>6. Changes to terms</h2>
        <p>
        We reserve the right, at our sole discretion, to modify or replace these Terms at any time. What constitutes a material change will be determined at our sole discretion.
        </p>
        </section>

        <section>
        <h2>7. Contact information</h2>
        <p>
        If you have any questions about these Terms, please contact us at:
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

export default TermsOfService;
