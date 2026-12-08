// Releases the next corrected/rewritten guide from scripts/data/rewrite-queue.json to Firestore.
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
if (state.lastPushed === today) { console.log(`A rewrite already went out on ${today}.`); process.exit(0); }
const newToday = readdirSync("src/content/guides").filter((f) => f.endsWith(".md")).filter((f) => row(f).published_at?.slice(0, 10) === today).length;
if (newToday >= 2) { console.log(`${newToday} guides already dated ${today}; daily limit reached.`); process.exit(0); }

const slug = state.queue[0];
if (process.argv.includes("--dry-run")) { console.log(`Would release: ${slug}`); process.exit(0); }
if (!(await pushToFirestore(row(`${slug}.md`), env.FIREBASE_SERVICE_ACCOUNT, env.FIRESTORE_COLLECTION))) process.exit(1);
state.queue.shift();
state.lastPushed = today;
writeFileSync(FILE, JSON.stringify(state, null, 2) + "\n");
console.log(`Rewrite sent: ${slug}. ${state.queue.length} left.`);
