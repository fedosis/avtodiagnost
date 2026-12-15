# Architecture

## Goal and scope
A mobile-first one-page static landing for an independent automotive diagnostics specialist in Murmansk. Approved in SPEC.md. No framework, backend, tracking, forms, live images, or service subpages.

## Files
- `index.html`: full page content.
- `style.css`: layout, photo-slot placeholders, accessibility.
- `app.js`: mobile menu only.
- `robots.txt`, `sitemap.xml`: root URL only.
- `qa/check.mjs`: local Chromium checks.

## Decisions
Telegram is `https://t.me/fedosis`. Photo slots are empty CSS frames. Old service routes are not published. Do not add prices, how-tos, or invented contacts.

## Verification
Run `node qa/check.mjs` in the project directory. Publishing is a separate approved action.
