import { useState } from "react";
import { MAIN_ACTION } from "./links";
import { trackEvent } from "@/lib/analytics";

const TO = "hello@calcera.global";

/*
  The kit's form recipe (system.md, Forms). system.js checks every field on submit and puts each
  reason under its field; when it finds a fault it cancels the submit, and nothing opens.
  A form that passes opens the visitor's own email app with the request written out, and they press send
  there (founder, 2026-12-25: no mail service). The page cannot see whether it was sent, so it never
  says so, and it offers the same words to copy for a visitor with no email app.
*/
const BookForm = () => {
  const [mail, setMail] = useState<string>();
  const [copied, setCopied] = useState<"yes" | "no">();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (e.defaultPrevented) return;   // system.js found a field to fix
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const subject = `Consultation request from ${data.name.trim()}`;
    const text = `${data.message.trim()}\n\nName: ${data.name.trim()}\nEmail: ${data.email.trim()}\nPhone or WhatsApp: ${data.contact.trim()}`;
    /* line breaks in a mailto link are CRLF (RFC 6068) */
    const href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\r?\n/g, "\r\n"))}`;
    setCopied(undefined);
    setMail(text);
    trackEvent("contact_form_submitted"); // the email app opened; a real send cannot be observed
    window.location.href = href;
  };

  const copy = () => {
    if (!mail) return;
    navigator.clipboard.writeText(mail).then(() => setCopied("yes"), () => setCopied("no"));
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
        <textarea id="f-message" name="message" rows={4} maxLength={1200} required aria-describedby="f-message-err" />
        <p className="field__error" id="f-message-err" hidden>Write a line or two about the project.</p>
      </div>
      <div className="btn-row">
        <button className="btn btn--primary" type="submit">{MAIN_ACTION}</button>
        {mail && <button className="btn btn--secondary" type="button" onClick={copy}>Copy your request</button>}
      </div>
      <p className="form__status" role="status" data-form-status>
        {mail && !copied && <>Your email app should open with your request written out. Press send there. Nothing opened? Copy your request and email it to {TO}.</>}
        {copied === "yes" && <>Copied. Paste it into an email to {TO}.</>}
        {copied === "no" && <>Your browser blocked the copy. Email {TO} with a line about your project.</>}
      </p>
    </form>
  );
};

export default BookForm;
