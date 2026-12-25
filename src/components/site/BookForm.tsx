import { useRef, useState } from "react";
import { MAIN_ACTION } from "./links";
import { trackEvent } from "@/lib/analytics";

/*
  The kit's form recipe (system.md, Forms). system.js checks every field on submit and puts each
  reason under its field; when it finds a fault it cancels the submit, and nothing is sent here.
  A form that passes is sent to the studio's mail function, and only an answer from it shows the
  sent line. A failure keeps everything typed. The mail function (api/contact.ts, on Vercel)
  checks the same limits again, drops a filled spam trap, and refuses more than a few sends an hour from one address.
*/
const BookForm = () => {
  const status = useRef<HTMLParagraphElement>(null);
  const [busy, setBusy] = useState(false);
  const say = (text: string) => { if (status.current) status.current.textContent = text; };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    if (e.defaultPrevented) return;   // system.js found a field to fix
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setBusy(true);
    const wait = window.setTimeout(() => say("Sending"), 300);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, email: data.email, contact: data.contact, message: data.message, website: data.website }),
      });
      if (res.status === 429) { trackEvent("contact_form_failed", { reason: "send_error" }); say("Not sent: this connection has sent several requests in the last hour. Email hello@calcera.global and we will reply."); return; }
      if (!res.ok) throw new Error(`contact ${res.status}`);
      trackEvent("contact_form_submitted");
      form.reset();
      say("Your consultation request is in. We reply by email.");
    } catch {
      trackEvent("contact_form_failed", { reason: "send_error" });
      say("Not sent: something went wrong on our side. Your words are still here, so try again, or email hello@calcera.global.");
    } finally {
      window.clearTimeout(wait);
      setBusy(false);
    }
  };

  return (
    <form className="form" action="mailto:hello@calcera.global" method="post" encType="text/plain" noValidate onSubmit={onSubmit} aria-labelledby="book-h">
      <div className="field">
        <label htmlFor="f-name">Name</label>
        <input id="f-name" name="name" type="text" autoComplete="name" maxLength={100} required aria-describedby="f-name-err" />
        <p className="field__error" id="f-name-err" hidden>Write your name.</p>
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={254} required aria-describedby="f-email-err" />
        <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@company.com.</p>
      </div>
      <div className="field field--full">
        <label htmlFor="f-contact">Phone or WhatsApp</label>
        <input id="f-contact" name="contact" type="tel" autoComplete="tel" maxLength={40} required aria-describedby="f-contact-err" />
        <p className="field__error" id="f-contact-err" hidden>Write a number we can call or message, with the country code.</p>
      </div>
      <div className="field field--full">
        <label htmlFor="f-message">What you want to build</label>
        <textarea id="f-message" name="message" rows={4} maxLength={4000} required aria-describedby="f-message-err" />
        <p className="field__error" id="f-message-err" hidden>Write a line or two about the project.</p>
      </div>
      {/* a trap for spam bots: people never see or fill it, and the mail function drops any request that does */}
      <div hidden aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="btn-row">
        <button className="btn btn--primary" type="submit" disabled={busy} aria-busy={busy || undefined}>{MAIN_ACTION}</button>
      </div>
      <p className="form__status" role="status" data-form-status ref={status} />
    </form>
  );
};

export default BookForm;
