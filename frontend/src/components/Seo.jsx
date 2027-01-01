import { useEffect } from "react";
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  ROUTE_SEO,
  localBusinessSchema,
  websiteSchema,
} from "../lib/site";

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Per-page SEO: title, meta description, Open Graph, Twitter card,
 * canonical and JSON-LD structured data. The ExerciseGym (LocalBusiness)
 * schema is included on every page; pass page-specific schemas via `jsonLd`.
 */
export default function Seo({
  title,
  description,
  path = "/",
  keywords,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  robots = "index, follow",
  jsonLd,
}) {
  useEffect(() => {
    // Fall back to the single-source route metadata in lib/site.js.
    const routeMeta = ROUTE_SEO[path] || {};
    const effTitle = title || routeMeta.title;
    const effDescription = description || routeMeta.description;
    const effKeywords = keywords || routeMeta.keywords;
    const url = `${SITE_URL}${path === "/" ? "/" : path}`;
    document.title = effTitle;

    setMeta("name", "description", effDescription);
    setMeta("name", "keywords", effKeywords);
    setMeta("name", "robots", robots);
    setMeta("property", "og:type", type);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:title", effTitle);
    setMeta("property", "og:description", effDescription);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", image);
    setMeta("property", "og:locale", "en_IN");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", effTitle);
    setMeta("name", "twitter:description", effDescription);
    setMeta("name", "twitter:image", image);
    if (!robots.includes("noindex")) setCanonical(url);

    // Replace static/dynamic JSON-LD with this page's graph.
    document.querySelectorAll("script[data-seo-jsonld]").forEach((s) => s.remove());
    const extra = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];
    const graph = [localBusinessSchema(), websiteSchema(), ...extra].map((s) => {
      const copy = { ...s };
      delete copy["@context"];
      return copy;
    });
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo-jsonld", "");
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph,
    });
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [title, description, path, keywords, image, type, robots, jsonLd]);

  return null;
}
