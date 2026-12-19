import { useEffect } from "react";
import { DEFAULT_IMAGE, abs, pageLd, type PageHead } from "./heads";

/* keeps the document's head in step with the page on a client-side navigation; the build writes the same tags
   into each page's HTML file (headHtml), so this only matters after the first page */
const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

export function usePageHead(h: PageHead) {
  useEffect(() => {
    const img = h.image ?? DEFAULT_IMAGE;
    const url = abs(h.path === "/404" ? "/" : h.path);
    document.title = h.title;
    setMeta("name", "description", h.description);
    setMeta("name", "robots", h.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (h.noindex) canonical?.remove();
    else {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = url;
    }
    setMeta("property", "og:title", h.title);
    setMeta("property", "og:description", h.description);
    setMeta("property", "og:type", h.ogType ?? "website");
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", img.url);
    setMeta("property", "og:image:width", String(img.width));
    setMeta("property", "og:image:height", String(img.height));
    setMeta("property", "og:image:alt", img.alt);
    setMeta("name", "twitter:title", h.title);
    setMeta("name", "twitter:description", h.description);
    setMeta("name", "twitter:image", img.url);
    let ld = document.getElementById("page-ld");
    if (!ld) {
      ld = document.createElement("script");
      ld.id = "page-ld";
      ld.setAttribute("type", "application/ld+json");
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(pageLd(h));
  }, [h]);
}
