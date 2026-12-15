# Architecture

## Goal
Public static landing for an independent automotive diagnostics specialist in Murmansk. The workshop layout is the homepage.

## Files
- `index.html`, `style.css`, `app.js`, `assets/`: public homepage (index,follow)
- `workshop/`: redirect + canonical to `/` (noindex)
- `current/`, `trust/`, `dispatch/`, `variants/`: drafts (noindex, disallowed in robots)
- `robots.txt`, `sitemap.xml`, `404.html`
- `qa/check.mjs`: local Chromium checks

## Decisions
Primary CTA is Avito. Telegram is `https://t.me/fedosis`. Homepage is the workshop page. Callback form is temporarily off. Do not add prices or how-tos.

## Verification
`node qa/check.mjs` in the project directory.
