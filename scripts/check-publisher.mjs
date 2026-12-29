import { existsSync, readFileSync, readdirSync } from "node:fs";
import { SITE } from "../src/site.config.js";

const read = path => readFileSync("dist/" + path, "utf8");
const errors = new Set();
const publisher = SITE.adsensePublisherId.replace(/^ca-/, "");
if (!read("ads.txt").split(/\r?\n/).includes(`google.com, ${publisher}, DIRECT, f08c47fec0942fa0`))
  errors.add("Check ads.txt publisher ID");
if (!/User-agent: Mediapartners-Google\s+Allow: \//i.test(read("robots.txt")))
  errors.add("Check crawler access");
const pages = readdirSync("dist", {recursive:true}).filter(f => f.endsWith(".html"));
if (!pages.includes("index.html")) errors.add("Missing homepage");
const targets = new Set();
for (const file of pages) {
  const html = read(file);
  if (/katex-error|INLINETEX|MATHBLOCK/.test(html)) errors.add("Check formula rendering in " + file);
  if (!html.includes(`name="google-adsense-account" content="${SITE.adsensePublisherId}"`))
    errors.add("Missing publisher verification in " + file);
  if (html.includes("adsbygoogle.js") && !/^(guides|calculators)\/[^/]+\/index.html$/.test(file.replaceAll("\\","/")))
    errors.add("Unexpected ad script in " + file);
  for (const [,path] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"?#]*)/g)) targets.add(path);
}
for (const path of targets)
  if (!existsSync("dist" + path + (path.endsWith("/") ? "index.html" : ""))) errors.add("Missing " + path);

if (process.argv.includes("--compare-live")) {
  const response = await fetch(SITE.url + "/sitemap-0.xml", {signal: AbortSignal.timeout(20000)});
  if (!response.ok) throw Error("Live sitemap HTTP " + response.status);
  const paths = [...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)]
    .map(m => new URL(m[1]).pathname).filter(path => path.startsWith("/guides/"));
  if (!paths.length) errors.add("No guides in live sitemap");
  const redirects = new Map(read("_redirects").split(/\r?\n/).map(line => line.split(/\s+/)));
  for (const path of paths)
    if (!existsSync("dist" + (redirects.get(path) || path) + "index.html")) errors.add("Missing live guide " + path);
}
console.log(pages.length, "pages checked,", errors.size, "issues");
for (const error of errors) console.error(error);
if (errors.size) process.exitCode = 1;
