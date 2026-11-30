# Rank Up Digitaly — website (Next.js)

The new rankupdigitaly.com: Next.js 16 + Tailwind CSS 4, exported as a fully static site.
Content is the same as the old HTML site (`../rank-up-final/rank-up`) and every indexed URL is kept.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server at http://localhost:3000 |
| `npm run build` | Writes the deployable site to `out/` (also regenerates `public/_redirects`) |
| `npm start` | Serves `out/` at http://localhost:4173 to check the production build |
| `npm run extract` | Re-imports page text from the old site into `content/*.json` |
| `npm run assets` | Re-copies and compresses images from the old site into `public/` |
| `node scripts/audit.mjs` | After a build: checks each old page's text exists on the new page, plus titles / canonical / h1 |

## Deploying to Netlify

Run `npm run build`, then drag the **`out`** folder onto the site's *Deploys* page (or connect the repo with
build command `npm run build` and publish directory `out`). `out/_redirects` 301-redirects the old URLs.

## Where things live

- `content/` — all page copy (JSON). Edit text here; the design reads from it.
- `lib/site.ts` — phone, email, social links and the navigation menus.
- `lib/seo.ts` — titles/canonicals/Open Graph and structured data (Course, FAQ, Breadcrumb, Organization).
- `components/pages/` — templates for course, Patiala and service pages.
- `components/motion/` — GSAP scroll animations, Lenis smooth scroll, tsParticles background.
- `design-system/MASTER.md` — colours, type and motion rules (from the UI UX Pro Max skill).

## URLs

- Chandigarh courses: `/courses/<slug>` · languages: `/languages/<slug>` · services: `/services/<slug>`
- Patiala courses: `/<slug>` (e.g. `/seo-course-in-patiala`, as their canonical tags declared) · hub: `/patiala-branch`
- `/about`, `/contact-us`, `/sitemap.xml`, `/robots.txt`
