/*
  Client reviews the founder has approved, best first: the order here is the order on the site. While REVIEWS is empty no
  review section exists on www. Reviews arrive at /client-review and wait as "pending" in the private store
  (scripts/reviews.mjs lists them); only one the founder says yes to is copied in here, word for word.
  Rules: never an average rating (we choose which reviews show, so an average would mislead); `quote` may shorten a long
  review but must be a run of its own words, which the check below enforces.
*/
export type Review = {
  /** the stored review's id */
  id: string;
  name: string;
  role?: string;
  company: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** the part to show when the text is long */
  quote?: string;
  /** the project in src/data/projects.ts it is about: puts it on that project's page and the service pages that show it */
  project?: string;
};

const REVIEWS: Review[] = [];

/* stand-ins to judge the layout by, in `vite dev` and on preview deploys only, and only until a real review is approved */
const SAMPLES: Review[] = [
  { id: "sample-1", name: "Sample client", role: "Owner", company: "Company name", rating: 5, project: "databreachrights-news-engine", text: "Sample review. This is where a client's own words go, at about the length most people write: two or three sentences on what we built and what changed for them." },
  { id: "sample-2", name: "Sample client", role: "Marketing Manager", company: "Company name", rating: 5, project: "salcatel-printers", text: "Sample review. A shorter one, a sentence or two long." },
  { id: "sample-3", name: "Sample client", company: "A company with a longer name (Private) Limited", rating: 4, project: "sneaker-seeker", text: "Sample review. This one has no role, a long company name and four stars, to check that each still sits well on the page." },
];

export const reviews: Review[] = REVIEWS.length ? REVIEWS : __SHOW_DRAFTS__ ? SAMPLES : [];

for (const r of reviews) if (r.quote && !r.text.includes(r.quote)) throw new Error(`reviews.ts: the quote of ${r.id} is not in its text word for word`);

export const reviewOf = (projectId: string) => reviews.find((r) => r.project === projectId);

/** a service page's one review: from its lead project if there is one, else its next. Starts at three reviews, or one client would speak on every page */
export const reviewFor = (projectIds: string[]) => (reviews.length < 3 ? undefined : projectIds.map(reviewOf).find(Boolean));
