import { useEffect, useRef, useState } from "react";

const RATINGS = [1, 2, 3, 4, 5];
const STAR = "M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z";

/*
  A client's review, on the kit's form recipe: system.js checks the fields on submit and puts each reason under its field;
  when it finds a fault it cancels the submit and nothing is sent. The stars are five radio buttons, so arrow keys and
  screen readers work. The thanks shows only after the server says the review is saved (api/review.ts).
*/
const ReviewForm = () => {
  const [state, setState] = useState<"idle" | "sending" | "failed" | "saved">("idle");
  const [rating, setRating] = useState(0);
  const thanks = useRef<HTMLHeadingElement>(null);
  const stars = useRef<HTMLDivElement>(null);
  const error = useRef<HTMLParagraphElement>(null);

  useEffect(() => { if (state === "saved") thanks.current?.focus(); }, [state]);

  const rate = (n: number) => {
    setRating(n);
    /* one pick answers for all five stars. React hears it before system.js does, so the reason is hidden here too */
    stars.current?.querySelectorAll("input").forEach((el) => el.removeAttribute("aria-invalid"));
    if (error.current) error.current.hidden = true;
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    if (e.defaultPrevented) return;   // system.js found a field to fix
    e.preventDefault();
    if (state === "sending") return;
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    setState("sending");
    try {
      const res = await fetch("/api/review", { method: "POST", headers: { "Content-Type": "application/json" }, body, signal: AbortSignal.timeout(15_000) });
      if (!res.ok) throw new Error(String(res.status));
      setState("saved");
    } catch {
      setState("failed");
    }
  };

  if (state === "saved")
    return (
      <div className="stack-4">
        <h2 className="t-card" ref={thanks} tabIndex={-1}>Thank you, your review is saved</h2>
        <p>We read it before it goes on the website. To change a word or take it back, email <a className="link" href="mailto:hello@calcera.global">hello@calcera.global</a>.</p>
      </div>
    );

  return (
    <form className="form" action="/api/review" method="post" noValidate onSubmit={onSubmit} aria-labelledby="review-h" data-fix="Fix the marked fields, then send again.">
      <div className="field">
        <label htmlFor="r-name">Your name</label>
        <input id="r-name" name="name" type="text" autoComplete="name" maxLength={100} required aria-describedby="r-name-err" />
        <p className="field__error" id="r-name-err" hidden>Write your name.</p>
      </div>
      <div className="field">
        <label htmlFor="r-company">Company name</label>
        <input id="r-company" name="company" type="text" autoComplete="organization" maxLength={120} required aria-describedby="r-company-err" />
        <p className="field__error" id="r-company-err" hidden>Write your company's name.</p>
      </div>
      <div className="field field--full">
        <label htmlFor="r-title">Job title (optional)</label>
        <input id="r-title" name="title" type="text" autoComplete="organization-title" maxLength={100} />
      </div>
      <fieldset className="field field--full rating">
        <legend>Your rating</legend>
        <div className="rating__row" ref={stars}>
          {RATINGS.map((n) => (
            <label key={n} className={n <= rating ? "rating__star is-on" : "rating__star"}>
              <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => rate(n)} required aria-label={n === 1 ? "1 star" : `${n} stars`} aria-describedby="r-rating-err" />
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={STAR} /></svg>
            </label>
          ))}
          <span className="rating__text" aria-hidden="true">{rating ? `${rating} out of 5` : ""}</span>
        </div>
        <p className="field__error" id="r-rating-err" ref={error} hidden>Pick 1 to 5 stars.</p>
      </fieldset>
      <div className="field field--full">
        <label htmlFor="r-review">Your review</label>
        <textarea id="r-review" name="review" rows={6} maxLength={2000} required aria-describedby="r-review-err" />
        <p className="field__error" id="r-review-err" hidden>Write a line or two about the work.</p>
      </div>
      {/* the spam trap: off the screen, out of the tab order, and never named to a screen reader */}
      <div className="trap" aria-hidden="true"><label htmlFor="r-fax">Leave this empty</label><input id="r-fax" name="fax" type="text" tabIndex={-1} autoComplete="off" /></div>
      <p className="t-small">By sending this, you agree that we may show your review, name, job title and company on calcera.global. See our <a className="review-terms" href="/privacy-policy">privacy policy</a>.</p>
      <div className="btn-row">
        <button className="btn btn--primary" type="submit" disabled={state === "sending"} aria-busy={state === "sending"}>Send your review</button>
      </div>
      <p className="form__status" role="status" data-form-status />
      <p className="form__status" role="status">
        {state === "sending" && "Sending"}
        {state === "failed" && "Not saved. Your words are still here: try again, or email them to hello@calcera.global."}
      </p>
    </form>
  );
};

export default ReviewForm;
