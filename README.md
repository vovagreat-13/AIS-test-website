# AI Automation Society — website

Marketing site for AI Automation Society. `index.html` is the live site: a single
self-contained file with inline CSS, Tailwind via CDN, and Google Fonts. No build
step, no dependencies to install.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The site. This is what gets deployed. |
| `brand-guidelines.html` | Brand guidelines rendered as a page |
| `logo.html` | Logo lockups and variants |
| `brand_assets/` | Source logo and brand guideline images |
| `serve.mjs` | Local static server |
| `screenshot.mjs` | Puppeteer screenshot helper |

## Run locally

```bash
node serve.mjs
```

Then open http://localhost:3000

## Screenshots

```bash
node screenshot.mjs http://localhost:3000
```

Output lands in `temporary screenshots/` (git-ignored).

## Deploying

The site is a single static file, so any static host works — GitHub Pages,
Cloudflare Pages, Netlify. Nothing needs to be built first.
