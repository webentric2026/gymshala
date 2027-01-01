# Gymshala — Gym in Paschim Vihar, Delhi

Marketing website for **Gymshala**, a gym at Shop No. 105, DDA Market, Block BG-6,
Paschim Vihar, Delhi 110063 (phone +91 82878 71015, open Mon–Sat 6 AM–11 PM).

React 19 + Vite 8 + Tailwind CSS 4, deployed as Cloudflare Workers Static
Assets (live at https://gymshala.in; the `*.workers.dev` address serves the
same build and canonicalizes to the apex domain).

## Develop

```bash
npm install
npm run dev        # http://127.0.0.1:5173
```

The dev server uses polling file-watching (`server.watch.usePolling` in
`vite.config.js`) to avoid Windows `EBUSY` watcher crashes on locked asset files.

## Build & publish

```bash
npm run build              # vite build + postbuild prerender (see below)
npm run preview            # preview the production build
npm run deploy:cloudflare  # build + deploy to Cloudflare (wrangler)
```

Hosting is Cloudflare Workers Static Assets (configured in `wrangler.toml` —
`[assets] directory = "./dist"`; deploy from this `frontend/` folder):

- **CLI:** `npx wrangler login` once, then `npm run deploy:cloudflare`
  (runs `wrangler deploy`). ⚠️ The assets directory **must** be `dist/` —
  deploying the `frontend/` source folder instead serves raw JSX/source files
  and the site will hang on the loading splash.
- **Git integration (Workers Builds):** connect the repo with root directory
  `frontend`, build command `npm run build`, deploy command `npx wrangler deploy`
  (Node 22 via `.nvmrc`).

Everything needed ships in `public/` (`_headers`, `robots.txt`, `sitemap.xml`,
icons, OG image, manifest), so no extra dashboard configuration is required.
Prerendered pages are flat files (`dist/about.html`, …) served at clean URLs
(`/about` via `html_handling = "drop-trailing-slash"`), and unknown URLs are served
`dist/404.html` with a 404 status via `not_found_handling = "404-page"`.

### How SEO/prerendering works

- Per-route `<title>`, meta description, canonical, Open Graph/Twitter tags and
  JSON-LD (`ExerciseGym` local-business schema on every page) are defined once in
  `src/lib/site.js` (`ROUTE_SEO`) and applied at runtime by `src/components/Seo.jsx`.
- After `vite build`, `scripts/prerender-meta.mjs` (the `postbuild` hook) bakes that
  metadata into static HTML per route (`dist/about.html`, etc.) plus a
  `dist/404.html`, so crawlers and social/link previews see correct per-page SEO
  even without running JavaScript. Unknown URLs are served `404.html` by
  Cloudflare (Workers assets `not_found_handling = "404-page"`) with a real
  HTTP 404 status while still loading the app, which renders the in-app
  NotFound page.
- The Training page FAQ schema is generated from `src/lib/training-data.js`
  (shared between the page accordion and the prerendered static HTML).

### Custom domain (`gymshala.in`)

The apex domain is a Cloudflare zone with a Worker custom-domain route serving
this app; `SITE_URL` in `src/lib/site.js` is `https://gymshala.in` (also
mirrored in `index.html`, `public/robots.txt` and `public/sitemap.xml` — update
all four together if the domain ever changes, then rebuild + redeploy).

Two one-time dashboard settings keep a single canonical host:

1. **SSL/TLS → Edge Certificates:** turn **Always Use HTTPS** ON (301 http→https).
2. **Rules → Redirect Rules:** redirect `www.gymshala.in/*` → `https://gymshala.in/$1`
   with **301 Permanent** (apex is canonical; `www` and `*.workers.dev` duplicates
   consolidate to it via the canonical tags).

Add your Google Search Console verification tag and/or Google Analytics in
`index.html` (marked with a `Publishing checklist` comment).

## Google Search Console (per-page readiness)

Every route is indexable and self-canonical (`index, follow` robots meta,
unique title/description, canonical + `hreflang` tags, JSON-LD, and a matching
entry in `sitemap.xml`). After deploying:

1. **Add the property:** [Google Search Console](https://search.google.com/search-console)
   → Add property → **Domain** → `gymshala.in` (covers apex + www), or URL prefix
   `https://gymshala.in` if you prefer a single host.
2. **Verify ownership**, pick one:
   - **DNS TXT (Domain properties only):** add the TXT record Google shows in
     your Cloudflare DNS for `gymshala.in`, then Verify. (Not available on the
     `*.workers.dev` subdomain — it's not your zone.)
   - **HTML tag:** paste the `content="…"` code into the
     `google-site-verification` meta tag in `index.html` (marked with a
     "Publishing checklist" comment), rebuild + redeploy, then Verify.
   - **HTML file:** download the `googleXXXX.html` file into `frontend/public/`,
     rebuild + redeploy, confirm `https://gymshala.in/googleXXXX.html` loads, then Verify.
3. **Submit the sitemap:** Sitemaps report → enter `sitemap.xml` → Submit.
   (Cloudflare indexation: `robots.txt` also advertises it.)
4. **Inspect each URL** (URL Inspection → Test Live URL → Request Indexing):
   `/`, `/about`, `/programs`, `/training-and-workout`, `/gallery`,
   `/reviews`, `/contact`. Check the "Page is indexable" / canonical verdicts —
   the Google-declared canonical should match the page's self-canonical above.
5. Optional: validate rich results with the Rich Results Test (FAQ on
   `/training-and-workout`, breadcrumbs + local business on every page), and
   import the property into Bing Webmaster Tools.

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
