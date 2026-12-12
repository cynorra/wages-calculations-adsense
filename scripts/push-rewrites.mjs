// Releases queued corrected/rewritten guides (up to 2 a day, new posts included) from scripts/data/rewrite-queue.json to Firestore.
// Rule: at most 2 guides go live per day (new posts + rewrites), so this sends at most ONE rewrite a day.
//   node scripts/push-rewrites.mjs [--dry-run]
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { guideRow } from "../src/lib/frontmatter.js";
import { pushToFirestore } from "./lib/firestore.mjs";
import { loadEnvFile } from "./lib/env.mjs";

const FILE = "scripts/data/rewrite-queue.json";
const env = { ...loadEnvFile(".env"), ...process.env };
const state = JSON.parse(readFileSync(FILE, "utf8"));
const today = new Date().toISOString().slice(0, 10);
const row = (f) => guideRow(f, readFileSync(`src/content/guides/${f}`, "utf8"));

if (!state.queue.length) { console.log("Rewrite queue is empty."); process.exit(0); }
// Rule: at most 2 guides go live per day per site, new posts and rewrites counted together.
// Older state files only have lastPushed (one rewrite a day); count that as one.
const sentToday = state.lastPushed === today ? (state.pushedToday ?? 1) : 0;
const newToday = readdirSync("src/content/guides").filter((f) => f.endsWith(".md")).filter((f) => row(f).published_at?.slice(0, 10) === today).length;
const room = 2 - newToday - sentToday;
console.log(`${today}: ${newToday} new post(s), ${sentToday} rewrite(s) already sent; room for ${Math.max(room, 0)}.`);
if (room <= 0) process.exit(0);

for (let i = 0; i < room && state.queue.length; i++) {
  const slug = state.queue[0];
  if (process.argv.includes("--dry-run")) { console.log(`Would release: ${state.queue.slice(0, room).join(", ")}`); process.exit(0); }
  if (!(await pushToFirestore(row(`${slug}.md`), env.FIREBASE_SERVICE_ACCOUNT, env.FIRESTORE_COLLECTION))) process.exit(1);
  state.queue.shift();
  state.pushedToday = sentToday + i + 1;
  state.lastPushed = today;
  writeFileSync(FILE, JSON.stringify(state, null, 2) + "\n");
  console.log(`Rewrite sent: ${slug}. ${state.queue.length} left.`);
}
