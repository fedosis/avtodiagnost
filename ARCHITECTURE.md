# Architecture

## Goal and scope
A mobile-first static site for an independent automotive diagnostics specialist in Murmansk: a main landing and four service pages. The approved change is recorded in SPEC.md. No framework, backend, tracking, forms, or live image assets. No deployment without separate review or approval.

## Files and data flow
- `content/site.json`: shared contacts, main landing copy, four completed cases and existing reviews.
- `content/pages.json`: approved Russian service copy for the four routes.
- `build.py`: Python stdlib template generator. Escape text with `html.escape`; generate five HTML files, robots.txt and sitemap.xml. All content is present without JavaScript.
- `style.css`: responsive layout and accessibility styles. `app.js`: mobile menu only.
- `assets/`: legacy diagram, favicon and OG image retained locally for future use, but not referenced by generated pages.
- `qa/check.mjs`: local Chromium checks and screenshot/report artifacts; no external link activation.

## Decisions and risks
Native details/summary preserves the existing cases without custom modal logic. The confirmed Telegram username links to `https://t.me/fedosis`. Availability of coding and firmware work depends on the specific vehicle. Avoid invented prices, claims of universal compatibility, or operational instructions for bypassing security and altering records. Never publish source packages or QA reports.

## Implementation and verification
Run `python3 build.py && node qa/check.mjs` in the project directory. Verify five routes, links, metadata, no images, mobile overflow, browser errors and automated axe results. Publishing remains a separate approved action.
