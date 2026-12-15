# Architecture

## Goal and scope
A mobile-first single-page lead-generation site for an independent automotive diagnostics specialist in Murmansk. Implement the user-approved supplied technical brief and the contact amendments captured in SPEC.md. No framework, backend, tracking or form submission.

## Files and data flow
- `content/site.json`: approved Russian copy, contacts, four case studies. No private information or invented reviews.
- `build.py`: Python stdlib template generator. Escape text using html.escape and generate root index.html from JSON. Keep substantive content in the resulting HTML for SEO and no-JS access.
- `style.css`: responsive layout and a single accent palette, accessible focus and reduced-motion handling.
- `app.js`: optional menu enhancement; content and case details remain usable without JS.
- `assets/`: locally generated abstract diagram, favicon and OG image. No external runtime asset requests.
- `qa/`: local browser checks and reports; do not deploy QA reports, package source archive or credentials.

## Decisions and risks
Native details/summary for case expansion avoids modal focus management. Mobile navigation uses progressive enhancement. Phone-number Telegram links are officially supported but account resolution depends on user privacy settings; do not claim delivery tested. Avito's live profile is IP-blocked in the browser: link out rather than scrape/reproduce unverified reviews. No schema with invented business address.

## Implementation and verification
1. Populate JSON from the supplied copy and reviewed completed case studies.
2. Generate semantic HTML, add responsive CSS and minimal JS.
3. Exercise real Chromium at phone/tablet/desktop sizes, links, keyboard/menu, no-JS content, case expansion and axe checks.
4. Review content against SPEC; publish only website and build-source files to the explicitly authorized repo, verify the exact remote files and HTTPS page.
