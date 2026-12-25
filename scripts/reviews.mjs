/*
  Lists the client reviews waiting in the private store, newest first:
    vercel env run -e production -- node scripts/reviews.mjs
  The store's key stays in memory: nothing is written to disk and the key is never printed. An approved review is copied
  word for word into src/content/reviews.ts, with its id.
*/
import { list, get } from "@vercel/blob";

const token = process.env.BLOB_READ_WRITE_TOKEN;
if (!token) { console.error("Run it through `vercel env run -e production --`."); process.exit(1); }
const blobs = [];
let cursor;
do {
  const page = await list({ prefix: "reviews/", token, cursor });
  blobs.push(...page.blobs);
  cursor = page.hasMore ? page.cursor : undefined;
} while (cursor);
const all = await Promise.all(blobs.map(async (b) => JSON.parse(await new Response((await get(b.pathname, { access: "private", token })).stream).text())));
all.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
console.log(`${all.length} review${all.length === 1 ? "" : "s"}`);
for (const r of all) console.log(r);
