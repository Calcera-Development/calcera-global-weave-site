/* the build's server entry: renders one route to HTML for scripts/prerender.mjs (never shipped to the browser) */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppRoutes } from "./App";
import { PAGES, NOT_FOUND, headHtml, SITE } from "./seo/heads";

export const render = (url: string) =>
  renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  );

export { PAGES, NOT_FOUND, headHtml, SITE };
