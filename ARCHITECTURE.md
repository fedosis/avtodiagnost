# Architecture

## Goal
Temporary comparison of four static landing variants for an independent automotive diagnostics specialist in Murmansk. Facts, contacts and reviews stay shared. No framework, backend, tracking, forms, or live images.

## Files
- `index.html` + `style.css`: variant chooser (noindex)
- `current/`, `workshop/`, `trust/`, `dispatch/`: one page each (`index.html`, `style.css`, `app.js`)
- `robots.txt`, `sitemap.xml`: root URL
- `qa/check.mjs`: local Chromium checks

## Decisions
Primary CTA is Avito. Telegram is `https://t.me/fedosis`. Workshop hero uses `workshop/assets/hero.webp`. Diagnostics: CARMAN cars + Techstream. Coding: XENTRY then CARMAN commercial. Flashing uses the head-unit photo; mileage uses two instrument-cluster photos. Do not add prices or how-tos. Callback form POSTs to `CALLBACK_HOOK` when set (`hooks/callback_hook.py` on NAS); otherwise SMS.

## Verification
`node qa/check.mjs` in the project directory.
