/** One wording for the main action, everywhere it appears (nav, hero, close, form). */
export const MAIN_ACTION = "Book a consultation";

/** A link to a section of the home page, from the home page itself or from an inner page. */
export const home = (id: string) =>
  typeof window !== "undefined" && window.location.pathname === "/" ? `#${id}` : `/#${id}`;
