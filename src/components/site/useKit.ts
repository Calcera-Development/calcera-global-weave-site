import { useEffect } from "react";

/*
  Boots the design kit's behaviour (public/assets: system.js, motion/motion.js, layout/layout.js)
  once the page's markup is in the DOM. Vite will not import files from /public, so the kit loads
  as plain module scripts, the way its own pages load it: each runs its init on first load. A page
  swapped in client-side runs init again through import().
*/
const KIT = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];
/* the Content-Security-Policy (vercel.json) allows no inline script that is not hashed, so a swapped-in page re-runs the
   kit and mounts its diagrams through import() of the same files: the browser keeps one copy of each module */
/* a full URL, so the Vite dev server leaves it alone: it adds ?import to a bare path, which fails for a file in /public */
const load = (src: string) => import(/* @vite-ignore */ new URL(src, window.location.origin).href);

/* diagrams draw once the page has painted: mount.js alone can run before React has put the [data-diagram] boxes in;
   each mounts once, from the JSON inside it, marked so a second run of the effect leaves it alone */
const mountDiagrams = () =>
  load("/assets/diagrams/diagram.js").then(({ default: dg }) =>
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>("[data-diagram]:not([data-dg-done])").forEach((el) => {
        const spec = el.querySelector(':scope > script[type="application/json"]');
        if (!spec) return;
        el.dataset.dgDone = "1";
        dg.mount(el, JSON.parse(spec.textContent ?? "null"));
      });
    })),
  );
let booted = false;

const addModule = (src: string) => {
  const s = document.createElement("script");
  s.type = "module";
  s.src = src;
  document.body.appendChild(s);
};

export function useKit(key?: unknown) {
  useEffect(() => {
    if (!booted) {
      booted = true;
      KIT.forEach(addModule);
    } else {
      KIT.forEach((src) => load(src).then((m) => m.default?.init?.()));
    }
    if (document.querySelector("[data-diagram]")) mountDiagrams();
    // a link that arrived with a #hash lands on its section once the page has rendered
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [key]);
}
