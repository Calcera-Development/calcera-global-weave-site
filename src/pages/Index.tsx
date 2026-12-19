import { useEffect } from "react";
import Nav from "@/components/site/Nav";
import Closing from "@/components/site/Closing";
import Shot from "@/components/site/Shot";
import { HUB } from "@/components/site/hub";
import { PILLARS } from "@/components/site/pillars";
import Arrow from "@/components/site/Arrow";
import BookForm from "@/components/site/BookForm";
import { MAIN_ACTION } from "@/components/site/links";
import { useKit } from "@/components/site/useKit";
import { projects } from "@/data/projects";
import dbrHome from "@/assets/work/databreachrights-home.jpg";
import founder from "@/assets/aashiq-founder.jpg";

/*
  kind: software (a studio that builds AI tools, automation and web software: a technical subject).
  deal: hero split, nav-mega, close-word, footer-dark, rhythm space, buttons tonal, the client's logo.
  effect: grain-gradient in the hero's one [data-visual] frame, under the running pipeline.
  moments: counter-rolls (#work), line-carries-colour (#book). Beats in sections 2, 4 and 6, a calm
  section between each.
  hero        split: the live DataBreachRights site, a float card with what it does        1 screen
  work        the figures roll, then four client projects as linked cards                  2 screens
  services    services-list: six kinds of work beside a screen of the automation's output  1 screen
  automation  split-text-left: the live site the pipeline publishes, in a browser frame                 1 screen
  about       the founder                                                                  1 screen
  book        booking-form, carried in by the line                                         1 screen
  footer      close-word + footer-dark                                                     1 screen
*/

const byId = (id: string) => projects.find((p) => p.id === id)!;


/* what Calcera runs for DataBreachRights, the featured project, by service */
const DBR = [
  { pillar: "Websites & Apps", line: "The WordPress site and its theme, and a reporting dashboard for the team." },
  { pillar: "AI & Automation", line: "An n8n pipeline that turns breach news into original articles with Claude and publishes them every day." },
  { pillar: "Go-To-Market", line: "SEO on every article, marketing consulting, and social posts that plan and publish themselves." },
];

const WORK = [
  { id: "salcatel-printers", line: "A search-ready site for a 30-year print house, built to turn procurement searches into quote requests." },
  { id: "diamond-dreams", line: "A brand, wholesale and franchise site concept for a jeweller known for its Floating Diamond setting." },
  { id: "the-car-wash", line: "A phone-first website plan for a two-branch car care business, written before any code." },
  { id: "sneaker-seeker", line: "A storefront and back office for a sneaker reseller: stock per size, orders and their status." },
];

const tick = <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>;

/* The hero's board: an always-on agent handling an enquiry in the background, with no prompt and no client named. */
const PIPE = [
  { step: "watch", name: "Website enquiry", icon: "chrome", cmd: "form on your new site", state: "done", time: "Done" },
  { step: "read", name: "Understand it", icon: "claude", cmd: "a booking for this week", state: "done", time: "Done" },
  { step: "slots", name: "Check calendar", icon: "google-calendar", cmd: "two free slots", state: "done", time: "Done" },
  { step: "reply", name: "Reply and book", icon: "google-gmail", cmd: "offer both slots", state: "run", time: "Working", end: "Done" },
  { step: "tell", name: "Tell you", icon: "whatsapp-icon", cmd: "one-line summary", state: "wait", end: "Sent" },
];

const LOG: [string, string, boolean?][] = [
  ["watch", "<b>$</b>new enquiry from the website form"],
  ["read", "<b>$</b>reads it like your front desk would"],
  ["read", "wants a booking, this week, new customer"],
  ["slots", "<b>$</b>calendar read, two slots free"],
  ["reply", "<b>$</b>reply written in your tone", true],
  ["reply", "slot held until they confirm", true],
  ["tell", "<b>$</b>summary sent to you on WhatsApp"],
];

const PipelineBoard = () => (
  <div className="ui ui-panel ui-pipe" data-ui="pipeline-board" role="img" aria-label="An always-on agent at work: an enquiry arrives from the website, the agent understands it, checks the calendar, replies by email, then tells you on WhatsApp">
    <div className="ui-pipe__head">
      <svg className="ui-icon ui-pipe__branch" viewBox="0 0 16 16" aria-hidden="true"><circle cx="4.5" cy="3.5" r="1.5" /><circle cx="4.5" cy="12.5" r="1.5" /><circle cx="11.5" cy="5" r="1.5" /><path d="M4.5 5v6M11.5 6.5c0 2.6-2.2 3.6-5.6 4.6" /></svg>
      <span className="ui-pipe__repo">calcera</span><i className="ui-pipe__slash">/</i><code className="ui-pipe__ref">your-agent</code>
      <span className="ui-pipe__run">Always on</span>
      <span className="ui-spacer" />
      <span className="ui-pipe__total"><svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8.5" r="5.5" /><path d="M8 5.5v3l2 1.25M6.5 1.75h3" /></svg><span data-pipe-total>24/7</span></span>
      <span className="ui-chip ui-chip--ink ui-chip--live ui-pipe__chip" data-pipe-chip data-done="Done">Working</span>
    </div>
    <div className="ui-pipe__commit">
      <span className="ui-avatar" data-tone="4">AI</span>
      <span className="ui-pipe__msg">Front-desk agent</span>
      <code className="ui-pipe__sha">no prompt</code>
      <button className="ui-btn ui-btn--ghost ui-btn--sm ui-pipe__btn" type="button" tabIndex={-1} data-pipe-btn data-done="Watch again">Pause</button>
    </div>
    <ol className="ui-pipe__steps">
      {PIPE.map((s) => (
        <li
          key={s.step}
          className={`ui-pipe__step${s.state === "done" ? " is-done" : s.state === "run" ? " is-run" : ""}`}
          data-step={s.step}
          style={s.state === "run" ? ({ ["--k" as string]: 0.6 }) : undefined}
        >
          <span className="ui-pipe__ico">{tick}</span>
          <span className="ui-pipe__name">
            <span className="ui-pipe__tool" aria-hidden="true"><img src={`/assets/icons/${s.icon}.svg`} alt="" /></span>
            <span className="ui-pipe__nm">{s.name}</span>
          </span>
          <code className="ui-pipe__cmd">{s.cmd}</code>
          <span className="ui-pipe__time" data-time={s.end}>{s.state === "wait" ? "Queued" : s.time}</span>
          <span className="ui-pipe__bar"><i /></span>
        </li>
      ))}
    </ol>
    <div className="ui-pipe__log" aria-hidden="true">
      {LOG.map(([step, html, on], i) => (
        <span key={i} className={`ui-pipe__line${on ? " is-on" : ""}`} data-step={step} dangerouslySetInnerHTML={{ __html: html }} />
      ))}
    </div>
  </div>
);

const Index = () => {
  useKit();

  useEffect(() => {
    document.title = "Calcera Global: Service as software for growing firms";
  }, []);

  return (
    <>
      <Nav />
      <main id="top">
        {/* HERO: split. An always-on agent doing the work in the background, on the lit shader ground. No client named. */}
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <p className="hero__kicker"><span className="dot" aria-hidden="true" />Seven client projects since February 2025</p>
                <h1 id="hero-h">Service as software for growing firms</h1>
                <p className="hero__lead">
                  Websites that convert, Go-To-Market, AI agents and Forward Deployed Engineers in your team. Tell us the outcome you want; we build it and keep it running.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#book">{MAIN_ACTION}<Arrow /></a>
                  <a className="btn btn--secondary" href="#work">See our portfolio</a>
                </div>
              </div>
              <div className="hero__media hero__live span-6 start-7" data-visual data-fx="grain-gradient" data-fx-seed="7">
                <div className="stage">
                  <div className="at-rise fit" style={{ ["--fit-max" as string]: "600px", ["--ax" as string]: "max(24px, 50% - 300px)", ["--ay" as string]: "max(32px, 50% - 150px)", ["--ay-sm" as string]: "24px" }} data-ui-loop>
                    <PipelineBoard />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORK: the figures roll once, then the four projects as linked cards: one screen on a laptop, two on a phone */}
        <section className="section" id="work" style={{ ["--hm" as string]: 2 }} aria-labelledby="work-h">
          <div className="wrap">
            <div className="grid grid--top work-head" data-moment="counter-rolls">
              <div className="span-6 section-head">
                <h2 id="work-h">Client websites and apps, from proposal to live</h2>
                <p>Every project carries its real stage, so a proposal never passes for a launch.</p>
              </div>
              <div className="stat span-3 start-7"><p className="t-stat">7</p><p className="t-small muted">client projects since February 2025</p></div>
              <div className="stat span-3 start-10"><p className="t-stat">3</p><p className="t-small muted">products live and in use today</p></div>
            </div>
            <div className="grid work-cards">
              {WORK.map((w, i) => <WorkCard key={w.id} id={w.id} line={w.line} dark={i % 2 === 1} />)}
            </div>
          </div>
        </section>

        {/* DATABREACHRIGHTS: split-text-left. The featured project: everything we run for it, by service, beside its live site. */}
        <section className="section" id="databreachrights" aria-labelledby="dbr-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 stack-6">
                <div className="section-head">
                  <p className="hero__kicker"><span className="dot" aria-hidden="true" />Featured project</p>
                  <h2 id="dbr-h">Most of DataBreachRights runs on our work</h2>
                </div>
                <p className="t-lead">
                  DataBreachRights is a legal-help site for people hit by data breaches. We built and run most of its digital side, across three of our four services.
                </p>
                <ul className="dbr-list">
                  {DBR.map((d) => (
                    <li key={d.pillar}>
                      <span className="dbr-list__pillar">{d.pillar}</span>
                      <span>{d.line}</span>
                    </li>
                  ))}
                </ul>
                <p><a className="link" href={`/projects/databreachrights-news-engine`}>See DataBreachRights in our portfolio</a></p>
              </div>
              <div className="panel shot-frame span-6 start-7">
                <Shot src={dbrHome} alt="The DataBreachRights home page: a legal-help banner over its latest breach alerts" w={975} h={1127} url="databreachrights.com" />
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES: the hub of the four kinds of work, then one tile per pillar with its services as tags and a project that shows it */}
        <section className="section g2" id="services" aria-labelledby="services-h">
          <div className="wrap">
            <div className="group">
              <div className="grid grid--top">
              <div className="span-5 section-head">
                <h2 id="services-h">From websites that convert to work that runs itself</h2>
                <p className="t-lead">Outcome as a Service: you pay for the result. We design it, take it to market, automate it and put our engineers in your team to land it.</p>
              </div>
              <div className="panel svc-hub span-6 start-7">
                <div className="dg" data-diagram="">
                  <script type="application/json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HUB) }} />
                </div>
              </div>
              </div>
            </div>
            <div className="grid pillars">
              {PILLARS.map((pl, i) => (
                <article key={pl.id} id={pl.id} className={`pillar span-6${i === 1 || i === 2 ? " ground-inverse" : ""}`}>
                  <div className="pillar__head">
                    <h3 className="t-h3">{pl.name}</h3>
                    <span className="pillar__ics" aria-hidden="true">
                      {pl.icons.map((ic) => <img key={ic} className="ic" src={`/assets/icons/${ic}.svg`} alt="" width={28} height={28} loading="lazy" />)}
                    </span>
                  </div>
                  <p className="muted">{pl.line}</p>
                  <ul className="pillar__tags">
                    {pl.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  {pl.project ? (
                    <a className="link" href={`/projects/${pl.project}`}>See {byId(pl.project).title}</a>
                  ) : (
                    <a className="link" href="#book">Ask about an engineer for your team</a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT: the founder */}
        <section className="section" id="about" aria-labelledby="about-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-6">
              <div className="section-head">
                <h2 id="about-h">Run by its founder, Aashiq Ahmed</h2>
                <p>
                  Aashiq started Calcera Global in February 2025. He scopes every project himself, then brings in the engineers and designers each
                  build needs, so you deal with the person who planned the work.
                </p>
              </div>
              <p className="stack-2">
                <a className="link" href="/about">Read about the studio</a>
                <br />
                <a className="link" href="https://www.linkedin.com/in/aashiq-ahmed-9b624418b/" target="_blank" rel="noopener noreferrer">Aashiq on LinkedIn</a>
              </p>
            </div>
            <figure className="frame frame--photo portrait span-6 start-7">
              <img className="frame__img" src={founder} alt="Aashiq Ahmed, founder of Calcera Global, in a navy suit" width={1024} height={1536} loading="lazy" />
            </figure>
          </div>
        </section>

        {/* BOOK: the one task of the page, carried onto its ground by the line */}
        <section className="section ground-surface" id="book" data-moment="line-carries-colour" data-moment-opts='{"from": "base"}' aria-labelledby="book-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-6">
              <div className="section-head">
                <h2 id="book-h">{MAIN_ACTION}</h2>
                <p>Tell us what you want to build and where it stands today. We reply by email to set a time for a call.</p>
              </div>
              <ul className="rows">
                <li><span className="rows__name">Email</span><span className="rows__value"><a className="link" href="mailto:hello@calcera.global">hello@calcera.global</a></span></li>
                <li><span className="rows__name">Phone and WhatsApp</span><span className="rows__value"><a className="link" href="tel:+94778989982">+94 77 898 9982</a></span></li>
              </ul>
              <div className="stack-4">
                <h3 className="t-card">What happens next</h3>
                <ol className="steps">
                  <li>We reply by email and set a time.</li>
                  <li>A video call to scope what you need.</li>
                  <li>A written proposal, split into stages.</li>
                </ol>
              </div>
            </div>
            <div className="span-6 start-7 book-panel">
              <BookForm />
            </div>
          </div>
        </section>
      </main>
      <Closing />
    </>
  );
};

const WorkCard = ({ id, line, dark = false }: { id: string; line: string; dark?: boolean }) => {
  const p = byId(id);
  return (
    <a className="card card--row card--open card--link span-3" href={`/projects/${p.id}`}>
      {/* every other preview on the dark ground, its screenshot running off the right edge, so the row alternates like the service tiles */}
      <div className={dark ? "panel ground-inverse" : "panel"}>
        {p.coverIsMark
          ? <img className="cover-mark" src={p.cover!} alt={`The ${p.title} brand mark`} width={1200} height={750} loading="lazy" />
          : <Shot src={p.cover!} alt={`${p.title}, the first screen of the ${p.stage?.toLowerCase()}`} w={1200} h={750} place={dark ? "to-edge" : undefined} />}
      </div>
      <p className="t-small muted">{p.stage} · {p.category}</p>
      <h3>{p.title}</h3>
      <p>{line}</p>
    </a>
  );
};

export default Index;
