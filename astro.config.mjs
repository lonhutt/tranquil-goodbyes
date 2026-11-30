import { defineConfig } from "astro/config";

// Optional SITE/BASE overrides; Cloudflare serves from the root, so the defaults apply.
// format "file" emits about.html, which Cloudflare serves at /about with no redirect.
export default defineConfig({
  site: process.env.SITE ?? "https://tranquil-goodbyes.com",
  base: process.env.BASE ?? "/",
  trailingSlash: "never",
  build: { format: "file" },
});
