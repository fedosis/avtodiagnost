# Handoff — autodiag51.ru / avtodiagnost

Date: 2026-12-16 (MSK). Profile: **lander**. Next session: continue here, do not restart the landing from scratch.

## What this is
Public landing for an independent auto-diagnostics specialist in Murmansk. **Workshop layout is the homepage.** Reply to the user in **Russian**. SPEC first, then HTML. No deploy without intent — this project is usually published to GitHub Pages after each approved change.

## Paths
- Work tree: `/home/shtorm/landings/avtodiagnost/`
- Source of truth: `SPEC.md`
- Publish clone: `/home/shtorm/landings/avtodiagnost/remote-repo/` → `https://github.com/fedosis/avtodiagnost` branch `main` → GitHub Pages
- Copy changed files into `remote-repo/`, commit, `git push origin main`. Do not force-push. If CNAME conflicts, keep `autodiag51.ru`.

## Live site
- Canonical: `https://autodiag51.ru/` (`index,follow`)
- Pages CNAME: `autodiag51.ru` (file `CNAME` + repo Pages setting)
- HTTPS enforce: **off** until DNS works and GitHub issues a cert
- Old URL `https://fedosis.github.io/avtodiagnost/` 301s to the custom domain
- `/workshop/` is a noindex redirect to `/`
- Drafts noindex + robots Disallow: `/current/` `/trust/` `/dispatch/` `/variants/` `/workshop/`
- Sitemap: only `https://autodiag51.ru/sitemap.xml`

## DNS / HTTPS — LIVE (verified 2026-12-16 02:45 MSK)
- Apex `autodiag51.ru` resolves to the 4 GitHub Pages IPs (`185.199.108.153` … `.111.153`); AEZA zone (`a.aeza-dns.net` / `b.aeza-dns.net`) answers.
- `https://autodiag51.ru/` → 200, valid cert (`approved`, covers `autodiag51.ru` and `www.autodiag51.ru`, expires 2027-03-16).
- **Enforce HTTPS is ON** (`gh api repos/fedosis/avtodiagnost/pages` → `https_enforced: true`); `http://…/index.html` → 301 to HTTPS. Root `/` may show a cached 200 from an ISP/Fastly cache — check with a cache-busting path.
- Old `https://fedosis.github.io/avtodiagnost/` → 301 `https://autodiag51.ru/`.
- `robots.txt` and `sitemap.xml` served correctly.
- Yandex file `https://autodiag51.ru/yandex_48f55dea07d5f13b.html` → 200, body `Verification: 48f55dea07d5f13b`.
- **Missing:** `www.autodiag51.ru` has no record in AEZA (NXDOMAIN). Add CNAME `www` → `fedosis.github.io` if www is wanted.
- Visual: **Graphite & Amber** overlay `theme-graphite-amber.css` after `style.css`. Service photos stretch to text height on desktop. Live after Pages rebuild (`bf6d6b7`).

## Search (Yandex first, Google second)
- **Yandex Webmaster: connected by user (2026-12-16).** Verification file `yandex_48f55dea07d5f13b.html` is in repo root and served live at `https://autodiag51.ru/yandex_48f55dea07d5f13b.html`.
- **Yandex Webmaster: sitemap `https://autodiag51.ru/sitemap.xml` IS added (16.12.2026)**, state "Очередь на обработку" (Webmaster notes its sitemap section is partly broken; no need to resubmit).
- **Yandex Webmaster stats checked 2026-12-16 ~14:00 MSK (is.fedos):** Dashboard diagnostics = no errors/dupes; IKS = not enough data; Страницы в поиске = 0 indexed, 0 excluded; Группы запросов = no query data; Мониторинг запросов = not enough data; Webmaster shows outage banners ("данные временно не обновляются"). Re-check in a few days.
- **Google Search Console: connected by user (2026-12-16).**
- **Do not add Yandex.Metrika** unless asked (SPEC: no analytics/cookies).

## Product facts (do not invent)
- City: Мурманск
- Phone on screen: `+7 (963) 358-82-55` (keep `tel:` as in current files; tooling may redact digits)
- Telegram: `@fedosis` → `https://t.me/fedosis`
- Avito: `https://www.avito.ru/user/ee82c628a846fa024b07d4356a659414/profile?src=sharing`
- Primary CTA: «Написать на Авито»
- Avito rating shown: **4,8 · 287** (real). Four 5/5 reviews only — names/dates/text as on Avito, no edits
- Callback form **removed from HTML** (user will reconnect later). JS hook still in `app.js` (`CALLBACK_HOOK` / ntfy). `hooks/callback_hook.py` exists.

## Page structure (homepage)
Header (no service nav, no «Все варианты») · hero + mechanic photo · diagnostics (CARMAN cars + Techstream) · coding (XENTRY then CARMAN commercial) · flashing (head unit photo; last bullet = head-unit firmware) · mileage (**two cluster photos only**, no ECU board) · Avito reviews · contacts (phone/Avito/Telegram, **no callback form**) · footer + mobile bar.

Photos: listing shots `object-fit: cover`, **no animation** on ad photos. Text blocks: large H2, accent card, alternating section fill, list items rise on scroll. Hero may still have ken-burns.

## QA
`cd /home/shtorm/landings/avtodiagnost && node qa/check.mjs`  
Expects homepage H1 `Компьютерная диагностика авто в Мурманске`, synchronized SEO metadata and JSON-LD name, 7 photo-slots, robots `index,follow`.

## Approved SEO revision — published
- Client approved Wordstat-based diagnostics keywords; exclude the `автоэлектрик` cluster and accessory-installation intent.
- Updated root `index.html`: title/description, Open Graph/Twitter, H1, hero lead, diagnostics H2, JSON-LD name/description and diagnostics service label. Brand synonym and existing services preserved.
- SPEC approval recorded. `node qa/check.mjs` → `QA PASSED`, mobile 390px / desktop 1440px: no horizontal overflow, no automated axe violations. Mobile hero screenshot visually checked.
- Published with explicit client approval. Remote main verified at `4f4115bcc41e1cb01e07fa182dad3aee0ca81f14` (HTML change `dee9e85`, spec/QA `4f4115b`). HTTPS push lacked credentials; existing SSH authentication worked, without changing the configured remote.
- Live `https://autodiag51.ru/` verified over HTTPS: HTTP 200; response HTML exactly matches local `index.html`, including new title, H1, metadata and JSON-LD. `sitemap.xml` lastmod remains 2026-12-16 (same-day publication).

## Google-wording follow-up — published
Client approved implementation and publication. Commit `c876bedc9ebfb024fd021f71c9eb2a735fa2fc62`: diagnostics copy has H3 `Выездная компьютерная диагностика в Мурманске` and existing on-site conditions; flashing H2 and JSON-LD service name are `Прошивка ЭБУ и обновление блоков управления`. Main H1 and SEO metadata unchanged. Local QA passed; mobile screenshot checked; live HTTPS returned 200 and HTML exactly matched local source. Source of wording: Google autocomplete, not verified search volumes.

## Diagnostics pricing — published
Client approved implementation and publication. Commit `9c41b07f2f783c4b6b1ce3d544f4c63ec6661359`: diagnostics from 1,200 RUB includes scanning all vehicle control units and a PDF fault report by email or messenger. Travel is explicitly additional: Murmansk from 1,000 RUB depending on distance; regional travel agreed separately. Added within the diagnostics section; other service prices and metadata unchanged. SPEC overrides prior no-prices requirements only for these supplied prices. Local QA passed (390px and 1440px); mobile price/travel copy visually checked. Live HTTP 200 and exact HTML match verified after publication.

## Proportional image fitting — published
Client approved implementation and publication. Commit `cd809549bd6d12716e14952488707334cd013d6c`: all eight homepage images (hero plus seven service photos/screenshots) use centered `object-fit: contain`, including desktop theme override. Hero image has no zoom/transform. Slots and layout preserved; intentional neutral/dark letterboxing replaces cropping. Supersedes earlier cover/no-empty-space requirements. `node qa/check.mjs` passed at 320, 390, 1440 and 1920px: all eight images decoded, contain/centering/no transforms verified; no overflow or axe violations. Mobile and desktop screenshots visually checked. Pages deployment run `49854978292` completed successfully; both live stylesheets returned HTTP 200 and exactly matched local files.

## Service prices and wider transparent layout — published
Client approved implementation and publication. Commit `8ba73913d3d9d186c4c6c04afb63821c9036ee46`: activation from 3,000 RUB, control-unit flashing from 5,000 RUB, odometer correction from 4,000 RUB, each in its existing service card. All seven service-image slots now have transparent CSS backgrounds (source image pixels unchanged); hero dark background preserved. Shared container max width is 1440px with existing 20px mobile gutters. This supersedes previous 1120px and dark letterbox requirements. QA passed at 320/390/1440/1920px including price text, transparent slot backgrounds, container width, contained images, no overflow and axe checks. Mobile and 1920px screenshots visually checked. Pages deployment completed successfully; live homepage and both stylesheets returned HTTP 200 and exactly matched local source.

## Desktop hero alignment — published
Client approved after supplying a photo showing copy overlapping the mechanic. Commit `45379cc0050ef5afde1ffa0b9805a6d6b719fe85`: at >=1100px, hero image layer shares the centered 1440px content bounds; copy aligns to top with 44px padding and max-width min(38%,30rem), H1 clamp(34px,3vw,44px), lead 17px. Source image stays contained and uncropped. Mobile below 1100px unchanged. QA passed at 320/390/1100/1280/1440/1920/2560/3440px including hero geometry. Hero screenshots at 1100/1920/3440 visually checked: text/buttons clear of mechanic. Pages deployment completed successfully; live CSS HTTP 200 exactly matches local source.

## Wide-desktop hero copy offset — published
Client approved implementation/publication. Commit `a32121816e142adb3b3345a3d7b18c64496beca4`: at >=1600px, hero copy uses margin-left min(10vw,192px), padding-top calc(44px + min(10vh,108px)). At 1920x1080 this moves the complete text/CTA group 192px right and 108px down; image/fonts/wording unchanged, smaller widths unchanged. Offsets capped on ultrawide. QA passed at 320/390/1100/1280/1440/1600/1920/2560/3440px; 1920/3440 hero screenshots visually checked without overlap. Pages deployment completed successfully; live CSS HTTP 200 exactly matches local source.

## Reference-driven redesign — REJECTED AND ROLLED BACK
Client approved implementation from the attached Graphite & Amber brief using existing photos/text, no collage backgrounds, no WhatsApp. Root `index.html` and `theme-graphite-amber.css` have the redesigned version: unified diagonal H2 markers; inline outline SVGs; three factual hero highlights; four anchor-linked service overview cards with approved prices; alternating light/dark detailed service sections; refined reviews/contacts and Telegram mark. Current H1 wording, full detailed service lists, prices/travel terms, four Avito reviews, phone and external links are preserved. Desktop uses existing centered photo/copy bounds and offset; mobile hero stacks copy before the complete photograph. No images cropped, slot backgrounds remain transparent. No new photos/fonts/dependencies; Inter/Manrope remain font preferences with system fallback.
Published with client approval at `ecd25df9e97afb5bea36994d6ab3c8401e10e0f0`. Root `node qa/check.mjs` passed at 320/390/768/1024/1100/1280/1440/1599/1600/1601/1920/2560/3440px, zero axe violations/overflow, all eight images decoded/contained. QA uses portable `qa/content-baseline.json` to preserve pre-redesign factual text, plus SVG/card/anchor, keyboard focus/skip-link and overview-card navigation checks. Mobile/desktop screenshots reviewed. Pages deployment completed successfully; live homepage and both stylesheets returned HTTP 200 and exactly matched source.

Latest hero positioning supersedes the earlier pixel/cap rule: >=1100px, `.hero > .container` stretches to hero height and `.hero-copy` uses `margin-left:10%; top:10%; padding-top:0`. Percentages reference content-container width and hero-container height, respectively. No >=1600px positioning breakpoint remains. Below 1100px, mobile hero uses its stacked layout with top reset. Verified smooth positions at 1599/1600/1601px; no visible mechanic overlap in 1100/1920 screenshots.

## Previous state — rollback and local replacement
Client rejected the previous redesign and explicitly requested rollback plus a new implementation from scratch. Normal Git revert `a752eea026918d1816c72643c2fd0eba4c75f1cf` reverses `ecd25df`; public HTML and both stylesheets were verified HTTP 200 and exactly equal the pre-redesign `a321218` files. Root `index.html`, `style.css`, `theme-graphite-amber.css`, and `qa/check.mjs` also restored from publication clone; root SPEC retains the latest rollback/rebuild decision. Root QA passed.

New replacement is isolated in `redesign/` with its own SPEC, freshly authored `index.html`, one independent `design.css`, and `qa.mjs`. It does NOT import the legacy CSS stack or use offset positioning for hero copy: true two-column hero grid on desktop, stacked on mobile. Uses existing photos/text, no collage backgrounds, no WhatsApp. Full detailed service copy, prices/travel terms, exact phone destinations, JSON-LD and four reviews preserved by browser comparisons to the reverted source. All eight images keep natural proportions. `node redesign/qa.mjs` → `FRESH REDESIGN QA PASSED` on 320/390/768/1024/1100/1280/1440/1599/1600/1601/1920/2560/3440px, zero axe violations/overflow, internal anchor keyboard navigation checked. Desktop/mobile screenshots reviewed, including an original-resolution mobile top crop. Preview opened at `/home/shtorm/landings/avtodiagnost/redesign/index.html`. This replacement is NOT published. Get review/approval before replacing production again. Do not copy the rejected root redesign back from old commit ecd25df.

## Preview delivery — self-contained file
The client reported huge SVGs and no scrolling in the file preview. The split HTML/CSS version had passed HTTP browser tests but its external resources did not resolve in the client preview; the client's embedded browser could not reach agent loopback either. Current preview is `redesign/preview.html`, a standalone file with the exact CSS and all image variants embedded. Source HTML now includes intrinsic SVG width/height attributes as fallback. Open this standalone file, NOT `redesign/index.html`, in desktop_preview. Old file/failed localhost tabs were closed; temporary HTTP server stopped. Standalone file browser checks at 390/1440px: visible icons max 36px, scrolling reaches footer (scrollY 8239/5894), no external HTTP requests. Source `node redesign/qa.mjs` re-run passed. Production remains rolled back; this is only preview packaging, not a new publication.

## Current production — fresh independent design published
Client explicitly requested publication on the main site instead of more preview review. Commit `e2d28f69564252ba8b311652e931c90c1a095fbf`: fresh grid-based design promoted to root `index.html` plus only `design.css?v=technical2`; root references use `assets/`, no legacy styles/app.js. The standalone preview and redesign-only files were NOT published. Root QA now tests this design using portable `qa/pre-redesign-source.html` as the factual-content baseline. `node qa/check.mjs` → `PRODUCTION DESIGN QA PASSED` on 320–3440px including source copy/schema/contacts, all eight images, anchor keyboard actions, SVG size and footer scrolling. GitHub Pages deployment completed successfully; live HTML and design.css HTTP 200 exactly match source. Actual live browser checks at 390/1920px: stylesheet loaded, max visible icon 36px, four overview cards, no horizontal overflow/console errors, scrolling reaches footer. Existing source photos, prices, reviews and contacts preserved. Publication uses ordinary HTML/CSS/assets, not the embedded standalone preview.

## Latest production — responsive photographic backgrounds
Client approved immediate publication. Commit `eddf0c4047e70f7a8f3214bdfe6bdb36b5c7d1a4`: hero photo is now an absolute full-height background in the centered hero container, image uses cover, photo opacity scales continuously with viewport width (0.24 at 390px / 0.94 at 1920px), graphite overlays preserve contrast. Explicitly removed the entire hero-lead paragraph; H1, three highlights and CTAs remain. Removed all seven standalone service-photo figures and media columns. Four optimized, desaturated/low-contrast warm-graphite WebP backgrounds in `assets/backgrounds/`: diagnostics uses newly supplied XENTRY workshop photo; activation uses first XENTRY screenshot; flashing uses head-unit photo; odometer uses first truck cluster photo. Screenshot-like sources additionally blurred/dimmed. Originals unchanged. `tools/prepare-backgrounds.py` reproduces derivatives with supplied photo path as CLI argument.
Root QA updated for the intentional hero paragraph removal, preserved service copy/schema/contacts/prices/reviews, four decoded backgrounds, full-height hero coverage, responsive opacity, scrolling and normal icon sizes; passed on 320–3440px. Desktop/mobile screenshots inspected. Pages deployment completed; live HTML, CSS and all four background files HTTP 200 exactly match source. Actual live browser checks at 390/1920px: hero image and section heights equal, four backgrounds loaded, no old image panels or long hero paragraph, no overflow. Active stylesheet `design.css?v=backgrounds3`. These background requirements supersede earlier standalone-photo/containment/grid-hero requirements; local `redesign/` drafts/standalone preview are now historical, not production source.

## Latest production — visible service photos
Superseded: client rejected right-column photos. Next revision uses CSS section backgrounds with an intensity gradient.

## Latest production — background photos with intensity gradient
Superseded: laptop mirrored, generated right-aligned thematic plates, height-fit `auto 100%`.

## Latest production — mirrored laptop and generated section plates
Superseded: two full-width diagnostics cards; light flashing plate; sections 2 and 4 copy on the right.

## Latest production — two diagnostics cards, light flashing, right-side copy
Superseded: full-screen snap sections, prices before contacts, flashing+odometer on one screen.

## Latest production — snap screens and collected prices
Hero keeps `в Мурманске` on one line. Major sections use `min-height: 100svh` and CSS scroll-snap (`mandatory`). All prices live in `#prices` before contacts. Flashing and odometer share `#proshivka` (inner `#probeg`). Service copy is 2/3 of the content width. Stylesheet `design.css?v=screens1`.

## Skills
SEO: `seo` (eb-seo) and `seo-helper` are installed on lander. Follow `seo` checklists. Noindex is gone on the homepage on purpose.

## Next session — do this
1. Optional: add `www` CNAME → `fedosis.github.io` at AEZA (site already works without www).
2. Yandex Webmaster: confirm sitemap `https://autodiag51.ru/sitemap.xml` added.
3. Request indexing / check indexing status in both consoles.
4. Only then: Metrika / callback form, if they ask (SPEC change first).

## Do not
- Invent address, hours, prices, extra reviews
- Put how-tos for odometer/ecology/immo in copy
- Patch HTML without updating SPEC
- Force-push `remote-repo`
- Add analytics without a SPEC change
