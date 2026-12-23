/*
  The kit's pipeline-board UI fragment (public/assets/ui/pipeline-board) with our own words: an always-on agent's run, step by
  step, with its log under it. ui.js loops it (2.5-4 s a cycle) inside a [data-ui-loop] wrapper. Used by the home hero and by
  the service pages' #included (src/content/pages.ts "board").
*/
export type BoardStep = { step: string; name: string; icon: string; cmd: string; state: "done" | "run" | "wait"; time?: string; end?: string };
export type Board = {
  /** what the board shows, for a screen reader, in one sentence */
  label: string;
  repo: string;
  ref: string;
  run: string;
  total: string;
  agent: string;
  sha: string;
  steps: BoardStep[];
  /** [step, html, lit]: one line of the log, its step, its text (<b>$</b> marks a command) and whether it is lit */
  log: [string, string, boolean?][];
};

const tick = <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" /></svg>;

const PipelineBoard = ({ b }: { b: Board }) => (
  <div className="ui ui-panel ui-pipe" data-ui="pipeline-board" role="img" aria-label={b.label}>
    <div className="ui-pipe__head">
      <svg className="ui-icon ui-pipe__branch" viewBox="0 0 16 16" aria-hidden="true"><circle cx="4.5" cy="3.5" r="1.5" /><circle cx="4.5" cy="12.5" r="1.5" /><circle cx="11.5" cy="5" r="1.5" /><path d="M4.5 5v6M11.5 6.5c0 2.6-2.2 3.6-5.6 4.6" /></svg>
      <span className="ui-pipe__repo">{b.repo}</span><i className="ui-pipe__slash">/</i><code className="ui-pipe__ref">{b.ref}</code>
      <span className="ui-pipe__run">{b.run}</span>
      <span className="ui-spacer" />
      <span className="ui-pipe__total"><svg className="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8.5" r="5.5" /><path d="M8 5.5v3l2 1.25M6.5 1.75h3" /></svg><span data-pipe-total>{b.total}</span></span>
      <span className="ui-chip ui-chip--ink ui-chip--live ui-pipe__chip" data-pipe-chip data-done="Done">Working</span>
    </div>
    <div className="ui-pipe__commit">
      <span className="ui-avatar" data-tone="4">AI</span>
      <span className="ui-pipe__msg">{b.agent}</span>
      <code className="ui-pipe__sha">{b.sha}</code>
      <button className="ui-btn ui-btn--ghost ui-btn--sm ui-pipe__btn" type="button" tabIndex={-1} data-pipe-btn data-done="Watch again">Pause</button>
    </div>
    <ol className="ui-pipe__steps">
      {b.steps.map((s) => (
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
          <span className="ui-pipe__time" data-time={s.end ?? ""}>{s.state === "wait" ? "Queued" : s.time}</span>
          <span className="ui-pipe__bar"><i /></span>
        </li>
      ))}
    </ol>
    <div className="ui-pipe__log" aria-hidden="true">
      {b.log.map(([step, html, on], i) => (
        <span key={i} className={`ui-pipe__line${on ? " is-on" : ""}`} data-step={step} dangerouslySetInnerHTML={{ __html: html }} />
      ))}
    </div>
  </div>
);

export default PipelineBoard;
