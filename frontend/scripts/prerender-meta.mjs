// Post-build prerender: bake per-route SEO metadata (title, description,
// canonical, Open Graph, Twitter, JSON-LD) into static HTML files so every
// route is fully crawlable/shareable even without JavaScript execution.
//
//   dist/index.html                         (home, updated in place)
//   dist/about.html                         dist/programs.html
//   dist/training-and-workout.html          dist/gallery.html
//   dist/reviews.html                       dist/contact.html
//   dist/404.html                           (noindex; Workers assets
//                                            not_found_handling serves it)
//
// Route metadata/truth lives in src/lib/site.js (ROUTE_SEO) and
// src/lib/training-data.js (FAQS) — this script imports both directly.
// Runs automatically via the "postbuild" npm script.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  ROUTE_SEO,
  localBusinessSchema,
  websiteSchema,
  breadcrumbSchemaFor,
} from "../src/lib/site.js";
import { FAQS } from "../src/lib/training-data.js";

const distDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const templatePath = path.join(distDir, "index.html");

if (!fs.existsSync(templatePath)) {
  console.error(`[prerender] ${templatePath} not found — run "npm run build" first.`);
  process.exit(1);
}
const template = fs.readFileSync(templatePath, "utf8");

const esc = (v) =>
  String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function setTitle(html, title) {
  if (!/<title>[^<]*<\/title>/.test(html)) throw new Error("prerender: <title> not found in template");
  return html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
}

function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta[^>]*${attr}="${key}"[^>]*?content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: meta ${attr}="${key}" not found in template`);
  return html.replace(re, (_m, pre, post) => `${pre}${esc(value)}${post}`);
}

function setCanonical(html, href) {
  const re = /(<link[^>]*rel="canonical"[^>]*?href=")[^"]*(")/;
  if (!re.test(html)) throw new Error("prerender: canonical link not found in template");
  return html.replace(re, (_m, pre, post) => `${pre}${esc(href)}${post}`);
}

function removeCanonical(html) {
  return html.replace(/\s*<link[^>]*rel="canonical"[^>]*>/, "");
}

function setAlternate(html, hreflang, href) {
  const re = new RegExp(`(<link[^>]*hreflang="${hreflang}"[^>]*?href=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: hreflang="${hreflang}" link not found in template`);
  return html.replace(re, (_m, pre, post) => `${pre}${esc(href)}${post}`);
}

function removeAlternates(html) {
  return html.replace(/\s*<link[^>]*rel="alternate"[^>]*>/g, "");
}

function setJsonLd(html, entries) {
  const graph = entries.map((s) => {
    const copy = { ...s };
    delete copy["@context"];
    return copy;
  });
  const block =
    `<script type="application/ld+json" data-seo-jsonld>\n` +
    JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2) +
    `\n    </script>`;
  if (!/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/.test(html)) {
    throw new Error("prerender: JSON-LD script not found in template");
  }
  return html.replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/, () => block);
}

function extraSchemas(routePath) {
  if (routePath !== "/training-and-workout") return [];
  return [
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

function render(routePath, meta, { noindex = false } = {}) {
  const url = `${SITE_URL}${routePath === "/" ? "/" : routePath}`;
  let html = template;
  html = setTitle(html, meta.title);
  html = setMeta(html, "name", "description", meta.description);
  if (meta.keywords) html = setMeta(html, "name", "keywords", meta.keywords);
  html = setMeta(html, "name", "robots", noindex ? "noindex, follow" : "index, follow");
  html = setMeta(html, "property", "og:title", meta.title);
  html = setMeta(html, "property", "og:description", meta.description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "property", "og:image", DEFAULT_OG_IMAGE);
  html = setMeta(html, "property", "og:image:type", "image/webp");
  html = setMeta(html, "property", "og:image:width", "1200");
  html = setMeta(html, "property", "og:image:height", "630");
  html = setMeta(html, "property", "og:image:alt", "Gymshala gym training floor in Paschim Vihar, Delhi");
  html = setMeta(html, "name", "twitter:title", meta.title);
  html = setMeta(html, "name", "twitter:description", meta.description);
  html = setMeta(html, "name", "twitter:image", DEFAULT_OG_IMAGE);
  if (noindex) {
    html = removeCanonical(html);
    html = removeAlternates(html);
  } else {
    html = setCanonical(html, url);
    html = setAlternate(html, "en-IN", url);
    html = setAlternate(html, "x-default", url);
  }
  const crumbs = breadcrumbSchemaFor(routePath);
  html = setJsonLd(html, [
    localBusinessSchema(),
    websiteSchema(),
    ...(crumbs ? [crumbs] : []),
    ...extraSchemas(routePath),
  ]);
  return html;
}

for (const [routePath, meta] of Object.entries(ROUTE_SEO)) {
  const html = render(routePath, meta);
  const outPath =
    routePath === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, `${routePath.slice(1)}.html`);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html);
  console.log(`[prerender] ${routePath} -> ${path.relative(distDir, outPath)}`);
}

const notFoundHtml = render(
  "/404",
  {
    title: "Page Not Found | Gymshala Gym, Paschim Vihar Delhi",
    description:
      "The page you are looking for could not be found. Explore Gymshala gym in Paschim Vihar, Delhi — programs, workout plans, gallery, reviews and contact details.",
  },
  { noindex: true }
);
fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml);
console.log("[prerender] /404 -> 404.html");
console.log("[prerender] done");
