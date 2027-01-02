# DBT Tracker India

Bilingual (English and Hindi) static guide directory helping citizens find the right official Government of India portals for DBT payments, PM-KISAN, scholarships, housing, crop insurance, LPG, certificates, and troubleshooting.

> Independent guide. Not affiliated with the Government of India. Users never enter personal details, Aadhaar numbers, bank accounts, or OTPs on this site.

## Project Structure

- `index.html`, `style.css`, `app.js`, `saved.js`, `share.js` — Homepage and client-side search, filters, saved guides, and interactive flows.
- `services.js` — Structured bilingual catalogue of schemes, state portals, and troubleshooting guides.
- `info.cjs` — Content for `/about/` and `/privacy/` pages.
- `discovery.cjs` — Related-guide graph, featured questions, HTML escaping, social meta, and breadcrumb JSON-LD helpers.
- `build.cjs` — Static site generator producing `en/`, `hi/`, homepage picks/links, `robots.txt`, and `sitemap.xml`.
- `check.cjs` — Automated syntax, slug, link, hreflang, canonical, and sitemap validator.
- `deploy.sh` / `wrangler.jsonc` — Cloudflare Pages staging and deployment configuration.

## Common Commands

```sh
# Regenerate EN/HI guide pages, homepage sections, robots.txt, and sitemap.xml
npm run build

# Validate JS syntax, slug references, HTML metadata, internal links, and sitemap
npm run check

# Build, stage public assets, and deploy to Cloudflare Pages
npm run deploy
```

Node.js (no external npm dependencies required) is all that is needed for `build` and `check`.
