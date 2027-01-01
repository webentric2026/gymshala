# Gymshala — Gym in Paschim Vihar, Delhi

Marketing website for **Gymshala**, a gym at Shop No. 105, DDA Market, Block BG-6,
Paschim Vihar, Delhi 110063 (phone +91 82878 71015, open Mon–Sat 6 AM–11 PM).

React 19 + Vite 8 + Tailwind CSS 4, deployed as a static site on Netlify
(live at https://gymshala.netlify.app).

## Develop

```bash
npm install
npm run dev        # http://127.0.0.1:5173
```

The dev server uses polling file-watching (`server.watch.usePolling` in
`vite.config.js`) to avoid Windows `EBUSY` watcher crashes on locked asset files.

## Build & publish

```bash
npm run build      # vite build + postbuild prerender (see below)
npm run preview    # preview the production build
```

Pushing to Netlify: build command `npm run build`, publish directory `dist`.
Everything needed ships in `public/` (`_redirects`, `_headers`, `robots.txt`,
`sitemap.xml`, icons, OG image), so no dashboard configuration is required.

### How SEO/prerendering works

- Per-route `<title>`, meta description, canonical, Open Graph/Twitter tags and
  JSON-LD (`ExerciseGym` local-business schema on every page) are defined once in
  `src/lib/site.js` (`ROUTE_SEO`) and applied at runtime by `src/components/Seo.jsx`.
- After `vite build`, `scripts/prerender-meta.mjs` (the `postbuild` hook) bakes that
  metadata into static HTML per route (`dist/about/index.html`, etc.) plus a
  `dist/404.html`, so crawlers and social/link previews see correct per-page SEO
  even without running JavaScript. Unknown URLs get a real HTTP 404 via
  `public/_redirects` (`/* /404.html 404`) while still loading the app, which
  renders the in-app NotFound page.
- The Training page FAQ schema is generated from `src/lib/training-data.js`
  (shared between the page accordion and the prerendered static HTML).

### Before connecting a custom domain

1. Update `SITE_URL` in `src/lib/site.js` (single source for canonical/OG/schema URLs).
2. Update the same domain in `index.html` (static fallback meta), `public/robots.txt`
   and `public/sitemap.xml`.
3. Add your Google Search Console verification tag and/or Google Analytics in
   `index.html` (marked with a `Publishing checklist` comment).
4. Rebuild and redeploy; submit `sitemap.xml` in Search Console.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home (hero, showcase, videos, programs, pricing, gallery) |
| `/training-and-workout` | Workout plans (tabbed), diet charts, tips, FAQ |
| `/programs` | All gym programs & batch timings |
| `/about` | About / our story |
| `/gallery` | Photo gallery (Gym/Physique/Cardio/Yoga/Training) + workout videos |
| `/reviews` | Member reviews |
| `/contact` | Contact details, hours, map |

Media lives in `src/assets/imgs/` (WebP) and `src/assets/vids/` (compressed MP4 +
matching `*-poster.webp`).
