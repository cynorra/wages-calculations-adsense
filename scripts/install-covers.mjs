// Installs cover images dropped into covers-incoming/ (named <slug>.png|jpg|jpeg|webp):
// center-crops each to the site's 960x420 cover shape, writes public/images/guides/<slug>.webp,
// removes any older cover of that slug in another format, and moves the source to covers-incoming/done/.
//   node scripts/install-covers.mjs [--dry-run]
import { readdirSync, existsSync, mkdirSync, renameSync, rmSync, readFileSync } from "node:fs";
import { join, extname, basename } from "node:path";
import sharp from "sharp";

const IN = "covers-incoming", OUT = "public/images/guides", DONE = join(IN, "done");
const dry = process.argv.includes("--dry-run");
const slugs = new Set(readdirSync("src/content/guides").filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)));
const files = readdirSync(IN).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
if (!files.length) { console.log("No images in covers-incoming/."); process.exit(0); }
mkdirSync(DONE, { recursive: true });
let ok = 0;
for (const f of files) {
  const slug = basename(f, extname(f)).toLowerCase().trim();
  if (!slugs.has(slug)) { console.log(`SKIP ${f}: no guide named ${slug}`); continue; }
  const meta = await sharp(join(IN, f)).metadata();
  if (meta.width < 900) console.log(`WARN ${f}: only ${meta.width}px wide, will look soft`);
  if (dry) { console.log(`would install ${slug} (${meta.width}x${meta.height})`); continue; }
  for (const ext of [".jpg", ".jpeg", ".png", ".webp"]) { const old = join(OUT, slug + ext); if (existsSync(old)) rmSync(old); }
  await sharp(join(IN, f)).resize(960, 420, { fit: "cover", position: "attention" }).webp({ quality: 82 }).toFile(join(OUT, `${slug}.webp`));
  renameSync(join(IN, f), join(DONE, f));
  ok++; console.log(`installed ${slug}`);
}
console.log(`${ok} cover(s) installed.`);
