import type { APIRoute } from "astro";
import { url } from "../site";

const pages = Object.keys(import.meta.glob("./*.astro"))
  .map((file) => file.slice(2, -".astro".length))
  .filter((name) => name !== "404")
  .map((name) => url(name === "index" ? "/" : `/${name}`));

export const GET: APIRoute = ({ site }) => {
  const urls = pages.map((path) => `<url><loc>${new URL(path, site).href}</loc></url>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
