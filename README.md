# Nsikak Menim Portfolio — Stage 8 Final Reviewed

Stage 8 is the strict final pre-deployment review of the portfolio implementation from Stage 1 through Stage 7. It keeps the production site focused on Nsikak Menim as a Growth & Product Marketing Associate and verifies the site against design, content, accessibility, SEO, downloads, route reliability, and credibility requirements.

## What this build includes

- Next.js App Router, TypeScript, and Tailwind CSS.
- Static portfolio pages and dynamic case-study routes.
- Verified CV and marketing portfolio PDF downloads.
- Integrated visual evidence assets for flagship case studies.
- Page-level metadata for Home, Work, About, and each case study.
- Open Graph and Twitter metadata with PNG social preview.
- Canonical URL support through `NEXT_PUBLIC_SITE_URL`.
- Sitemap and robots routes.
- SVG favicon and web manifest.
- JSON-LD Person schema.
- Skip-to-content link, main landmark label, visible focus states, and reduced-motion support.
- Validated route, download, asset, link, content, UI, SEO, accessibility, lint, build, and dependency checks.
- No contact form, no fake metrics, no fake testimonials, and no disagreement narrative.

## Local setup

```bash
npm ci
npm run dev
```

Open:

```text
http://localhost:3000
```

## Main routes

```text
/
/work
/about
/work/ohealth
/work/buildguard-ai
/work/gomentum
/work/techiesmatch
/work/freshnest
/robots.txt
/sitemap.xml
/downloads/nsikak-menim-cv.pdf
/downloads/nsikak-menim-marketing-portfolio.pdf
```

## QA commands

Run all checks:

```bash
npm run qa
```

Individual checks:

```bash
npm run validate:data
npm run validate:downloads
npm run validate:assets
npm run validate:links
npm run validate:content
npm run validate:ui
npm run validate:seo
npm run validate:accessibility
npm run lint
npm run build
npm run validate:routes
npm audit --audit-level=moderate
```

## Important accuracy notes

- Stage 5 is **TechiesMatch — Crisis Communication and Brand Recovery**.
- Gomentum live website URL is `https://gomentum-website.vercel.app/`.
- The site must not mention disagreement, mentor conflict, presentation dispute, or unfair criticism.
- The site must not include a contact form.
- Intended impact must remain separate from verified evidence.
- Supporting projects remain summary cards unless full evidence pages are added later.

## Deployment note

Set the production URL before deployment if the final Vercel/custom domain differs from the fallback:

```bash
NEXT_PUBLIC_SITE_URL=https://nsikak-menim-portfolio.vercel.app
```

Recommended Vercel project name:

```text
nsikak-menim-portfolio
```

After deployment, test the live URL in an incognito browser and confirm all downloads, internal routes, email link, LinkedIn link, and the Gomentum live website link work without login.

## Stage 8 final review fixes

- Fixed route validation so the spawned Next server terminates reliably after tests.
- Updated package metadata and lockfile from Stage 7 to Stage 8 final reviewed.
- Re-ran the full QA chain after the route-validation fix.
- Added a final audit report documenting findings, limitations, and stage-by-stage scoring.

## Remaining pre-launch limitations

- Some visual evidence assets are structured SVG artefacts, not screenshots from the original project files.
- External URLs are format-validated locally; the Gomentum URL was also verified separately through web access.
- Final deployment still needs a live Vercel QA pass using the actual production URL.
- If the production URL changes, set `NEXT_PUBLIC_SITE_URL` before deployment so sitemap, robots, metadata, and canonical URLs resolve correctly.
