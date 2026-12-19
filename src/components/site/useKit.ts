import { useEffect } from "react";

/*
  Boots the design kit's behaviour (public/assets: system.js, motion/motion.js, layout/layout.js)
  once the page's markup is in the DOM. Vite will not import files from /public, so the kit loads
  as plain module scripts, the way its own pages load it: each runs its init on first load. A page
  swapped in client-side runs init again through a small inline module.
*/
const KIT = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];
/* diagrams draw once the page has painted: mount.js alone can run before React has put the [data-diagram] boxes in */
/* each diagram mounts once, from the JSON inside it, marked so a second run of the effect leaves it alone */
const DIAGRAMS = `import dg from "/assets/diagrams/diagram.js";
requestAnimationFrame(() => requestAnimationFrame(() => {
  document.querySelectorAll("[data-diagram]:not([data-dg-done])").forEach((el) => {
    const spec = el.querySelector(':scope > script[type="application/json"]');
    if (!spec) return;
    el.dataset.dgDone = "1";
    dg.mount(el, JSON.parse(spec.textContent));
  });
}));`;
let booted = false;

const addModule = (attrs: { src?: string; text?: string }) => {
  const s = document.createElement("script");
  s.type = "module";
  if (attrs.src) s.src = attrs.src;
  if (attrs.text) s.textContent = attrs.text;
  document.body.appendChild(s);
};

export function useKit(key?: unknown) {
  useEffect(() => {
    if (!booted) {
      booted = true;
      KIT.forEach((src) => addModule({ src }));
    } else {
      addModule({
        text: KIT.map((src, i) => `import k${i} from "${src}"; k${i}.init?.();`).join("\n"),
      });
    }
    if (document.querySelector("[data-diagram]")) addModule({ text: DIAGRAMS });
    // a link that arrived with a #hash lands on its section once the page has rendered
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, [key]);
}
