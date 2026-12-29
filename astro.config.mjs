import { loadEnvFile } from "./scripts/lib/env.mjs";
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import { localLiveArticles, day, updatedDay } from "./src/lib/articles-source.js";

// Read unquoted multiline credentials only on the build server.
if (!process.env.FIREBASE_SERVICE_ACCOUNT || process.env.FIREBASE_SERVICE_ACCOUNT.trim() === "{") {
  const account = loadEnvFile(".env").FIREBASE_SERVICE_ACCOUNT;
  if (account) process.env.FIREBASE_SERVICE_ACCOUNT = account;
}

// Real content dates for <lastmod>, taken from the guide files. Pages without a
// recorded content date get no lastmod rather than a made-up one.
const GUIDE_DATES = Object.fromEntries(
  localLiveArticles().map((r) => [`/guides/${r.slug}/`, updatedDay(r) ?? day(r.published_at)]),
);
const NEWEST_GUIDE = Object.values(GUIDE_DATES).sort().at(-1);
if (NEWEST_GUIDE) GUIDE_DATES["/guides/"] = NEWEST_GUIDE;

// https://astro.build/config
export default defineConfig({
  site: "https://thewagereport.com",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      serialize(item) {
        const date = GUIDE_DATES[new URL(item.url).pathname];
        return date ? { ...item, lastmod: `${date}T00:00:00+00:00` } : item;
      },
    }),
  ],
});
