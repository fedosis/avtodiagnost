# SPEC — Автодиагностика в Мурманске

> Единственный источник правды. HTML не править напрямую: сначала этот файл, затем сборка.

## 1. Project

```yaml
description: "Одностраничный лендинг независимого специалиста по автодиагностике в Мурманске. Аудитория — владельцы легковых, коммерческих и спецмашин, а также автосервисы."
status: "главная — мастерская"
change: "SEO: прошивка, скрытые функции, одометр, адаптация"
```

Публичная главная — макет мастерской.

## 2. Structure

### Корень `/`

Продающая страница мастерской. `index,follow`. Canonical `https://autodiag51.ru/`.

`workshop/` редиректит на корень, `noindex,follow`.

Черновики (noindex, закрыты в robots): `current/`, `trust/`, `dispatch/`, `variants/`.

Старые URL услуг (`diagnostika/`, `aktivatsiya-funktsiy/`, `proshivka-blokov/`, `vosstanovlenie-probega/`): `noindex,follow`, Disallow в robots, не в sitemap. Публичная страница одна — корень.

### Общие секции каждого макета

1. `header` — знак, пункт «Контакты», телефон. Без пунктов услуг в меню.
2. `hero` — H1 `Автодиагностика в Мурманске`, предложение, один основной CTA (Авито). Фото специалиста — **фон всей секции**, не карточка и не портретный слот. Кадр `assets/hero.webp` 1600×800 (обработанный: мастерская, ноутбук со схемой, открытый капот). Alt: «Автодиагностика в Мурманске: специалист у автомобиля с открытым капотом». На ширине ≥1100 секция держит пропорцию кадра ~2:1, `object-fit: cover; object-position: center` — видна вся сцена. Текст — блок `.hero-copy` (как раньше, `max-width: 38rem`, внутри H1 `16ch`, лид `44ch`) стоит по левому краю той же контентной полосы, что шапка и услуги (`container` 1120px), не центрируется на фото. На ≥1100 `object-position: 78% center`.
3. `diagnostika` / `funktsii` / `proshivka` / `probeg` — четыре услуги. Workshop: диагностика — CARMAN легковые и Techstream; кодирование — XENTRY и CARMAN коммерция; ГУ в прошивке; в пробеге две приборки. Фото объявлений без анимации, object-fit:cover на весь слот.
4. `reviews` — четыре согласованных отзыва Авито
5. `contacts` — город, телефон, Telegram, Авито. Форма «Перезвоните мне» временно снята, подключим позже.
   На широком экране кнопки «Написать на Авито» и Telegram располагаются под телефоном, в одном горизонтальном ряду с подсказкой о том, что указать в сообщении.
   На узком экране заголовок «Связаться» прижат к левому краю строки, а имя Илья и телефон — к правому.
   Кнопки Авито и Telegram на узком экране выровнены по правому краю контейнера.
6. `footer` + мобильная нижняя панель связи

У `workshop` нет секций process и faq.

## 3. Content (общие факты)

Не выдумывать отзывы, цифры, имя, стаж, гарантии, адрес, график, цены.

### Контакты

- Город: Мурманск
- Имя специалиста на экране: **Илья** (рядом с телефоном в контактах). Без вымышленного стажа и био, пока нет фактов.
- Телефон на экране: `+7 (963) 358-82-55`
- `tel:` как в текущих файлах
- Telegram: `@fedosis` → `https://t.me/fedosis`
- Авито: `https://www.avito.ru/user/ee82c628a846fa024b07d4356a659414/profile?src=sharing`
- В обращении указать модель, год, задачу

### Услуги

Канон — файл правок заказчика (опечатки выправлены). Без инструкций, параметров и способов обхода.

**Диагностика и адаптация после замены**

- Дилерское ПО и мультимарочные сканеры: Ford/Mazda IDS, ODIS-E и ODIS-S, Toyota Techstream, Mercedes-Benz Xentry/DAS, Mitsubishi MUT-III, Nissan Consult III+, Carmanscan i-100, Cummins INSITE 8.7; оборудование для Fiat, Kia/Hyundai и SsangYong.
- Диагностика до-OBD2 — уточняйте наличие возможности.
- Коммерческий транспорт: Hyundai Commercial, FUSO, TATA, Mahindra, Daewoo, SINO, Force, BharatBenz.
- Адаптация ЭБУ после замены компонентов системы управления двигателем, АКПП, роботизированной КПП. В том числе Hyundai/Kia с 2021 г., где нужна разблокировка SGW.
- Сложные случаи; осциллограф, эндоскоп 5 мм.
- Работа напрямую с автосервисами.
- Выезд: стоимость обговаривается отдельно в зависимости от расстояния.

**Активация скрытых функций и дооснащение** — марки как в файле. SGW у Kia/Hyundai в диагностике, не здесь. Kia/Hyundai: панель, круиз, TPMS и др.

**Прошивка блоков управления** — дилерское обновление Nissan, Infiniti, VW, Audi, Škoda, Ford, Mazda; прошивка после удаления экологии (список работ, не инструкция); мощность по запросу; восстановление после неудачных прошивок; головные устройства: модифицированные прошивки и разблокировка функций.

**Корректировка пробега** — панель и другие блоки, в обе стороны; грузовой и спецтранспорт.

### Отзывы

Четыре отзыва 5 из 5 с Авито (выгрузка 2026-12-15, окно полгода). Только эти четыре. Текст, имя, дата и услуга — как на Авито, без правок.

- Николай · 20 ноября · Клиент · Сделка состоялась · Активация опций, кодирование, ремонт одометра
- Дима Фёдоров · 18 октября · Клиент · Сделка состоялась · Компьютерная диагностика автомобиля
- эдуард · 11 сентября · Клиент · Сделка состоялась · Компьютерная диагностика автомобиля
- Шурик Жулаев · 16 сентября · Клиент · Сделка состоялась · Компьютерная диагностика автомобиля

На экране сводка: `4,8★ из 287 отзывов`. Одна янтарная звезда рядом с оценкой, без пяти звёзд. Карточка визуально как на Авито: аватар-инициал, имя, дата, жёлтые звёзды, строка сделки, текст. Без скриншотов и без логотипа Авито картинкой. На ширине ≥921px сетка 2×2, на мобилке столбик. Без карусели. Без фразы про «четыре отзыва с публичной страницы».

### CTA

Один основной: «Написать на Авито». Телефон и Telegram — вторичные.

### Герои (разные углы)

- **current:** Автодиагностика и автоэлектроника в Мурманске
- **workshop:** Автодиагностика в Мурманске
- **trust:** Сначала покажем, что не так
- **dispatch:** Напишите марку, год и задачу

### process

1. Сообщение: модель, год, задача
2. Ответ, возможна ли работа
3. Диагностика или работа по согласованию

### faq

- Работаете с моей маркой? — Напишите марку и год. По части брендов есть дилерское ПО, по остальным уточняю.
- Можно через автосервис? — Да, работаю напрямую с сервисами.
- Что написать? — Модель, год и что происходит. VIN — если есть под рукой.
- Есть прайс на сайте? — Нет. Оценка после задачи.

## 4. Styling

Три разных стойки, не три оттенка одной темы. Без CDN-шрифтов.

```yaml
current: "тёмный hero #111418, бумага #f4f1ea, акцент #b4471a — как сейчас"
workshop: "Graphite & Amber: фон #f3f4f5, бумага #fff, чернила #20262d, акцент янтарь #e5a13a, hero/шапка/контакты графит #171b20. Файл theme-graphite-amber.css после style.css. Блоки услуг: белая карточка, янтарная полоса слева, галочки CSS (не Unicode). Фото-колонка на всю высоту текста. Без CDN-шрифтов (Inter/Manrope только как preference, fallback system). Hover только на (hover:hover). prefers-reduced-motion — без сдвига"
trust: "светлая мастерская в духе zvonite-leshe: фон #F8FAFC, акцент #006ea3, стеклянная шапка, тёмный hero с портретным слотом под фото, бейдж Авито 4,8 · 287. Без CDN, Bootstrap и выдуманных цифр"
dispatch: "служебный лист #f3f4f6 / #111827, акцент #1d4ed8, крупный телефон, услуги карточками"
```

Заголовки услуг на всю ширину контейнера; текст и фото — рядом только от 1100px. На узком экране столбик, слот фото не шире контейнера. Герой: полноширинный фон (кадр 2:1), не портретный слот. Скрины и фото объявлений: object-fit:cover на весь слот.

Блоки услуг (≥1100px):
- Текст услуги — карточка Graphite & Amber: фон `#fff`, рамка `#e1e4e7`, слева полоса 4px `#e5a13a`, радиус 14px, лёгкая тень. Пункты 16px, цвет `#303943`, слева CSS-галочка янтарная (не символ ✓).
- Колонка фото тянется на всю высоту строки текста (`align-items: stretch`), но не ниже 420px. Два фото в стеке делят высоту поровну (`minmax(0,1fr)`), одно фото заполняет высоту текста. Изображения `object-fit: cover`, без пустот и без «кучкования» сверху.
- Если текст короткий (например, «Корректировка пробега»), высоту строки задаёт фото-колонка (мин. 420px), текст прижат к верху.
- На <1100px — столбик: текст, затем фото, стек 16/10.

## 5. Responsive

320–1920. Mobile-first. Меню-гамбургер. Нижняя панель: позвонить / Авито. `env(safe-area-inset-*)`.

## 6. Technique

Статика. Без аналитики, cookies, CDN. Картинки workshop: герой, скрины, фото услуг. Форма перезвона на workshop временно снята (хук в `workshop/app.js` и `hooks/callback_hook.py` остаются). Skip-link, `:focus-visible`, `prefers-reduced-motion`, `text-wrap: balance` у заголовков.

Canonical главной: `https://autodiag51.ru/`. Главная: `index,follow`. Favicon. `404.html` для GitHub Pages.

### SEO (Yandex first)

Карта запросов — без воды и без выдуманных фактов. «Мурманск» в title, H1 и первом абзаце; в H2 не дублировать город.

| Роль | Запрос | Где |
|---|---|---|
| Основной | автодиагностика Мурманск | title, H1, brand, JSON-LD name |
| Синоним | компьютерная диагностика автомобиля Мурманск | description, hero-lead |
| Услуга | адаптация | H2 диагностики, description |
| Услуга | скрытые функции | title, H2 кодирования, description |
| Услуга | прошивка блоков | title, H2 прошивки, description |
| Услуга | коррекция одометра / пробега | H2 пробега, description |
| Уточнение | дилерское ПО | hero-lead, диагностика |
| Ниша | коммерческий транспорт | hero-lead, диагностика |

Title (55): `Автодиагностика в Мурманске — прошивка, скрытые функции`  
Description (142): `Компьютерная диагностика и адаптация в Мурманске: скрытые функции, прошивка блоков, коррекция одометра. Напишите марку, год и задачу на Авито.`  
H1: `Автодиагностика в Мурманске`  
H2: диагностика `Компьютерная диагностика и адаптация после замены`; функции `Активация скрытых функций и дооснащение`; прошивка `Прошивка блоков управления`; пробег `Коррекция одометра и пробега`

JSON-LD: `AutoRepair` + `areaServed` Мурманск + `hasOfferCatalog` (4 услуги) + `aggregateRating` 4,8/287 + 4 отзыва Авито как `Review` (текст/имя как на площадке). Без адреса улицы, графика и цен.

Open Graph и Twitter совпадают с title/description. `og:locale` `ru_RU`.

`robots.txt`: Allow `/`, Host `https://autodiag51.ru`, Sitemap, Disallow черновиков и старых URL услуг (`/diagnostika/` `/aktivatsiya-funktsiy/` `/proshivka-blokov/` `/vosstanovlenie-probega/`). На этих страницах `noindex,follow`. Sitemap — только главная, `lastmod` при публикации.

Не ставить `meta keywords`. Не добавлять Метрику без отдельного запроса.

### Approved — Wordstat-based keyword revision

Status: explicitly approved by the client in chat. Implementation approved; publication requires separate approval.

Evidence: Yandex Wordstat, 14.11.2026–13.12.2026, all regions, all devices, broad matching with Murmansk in the query. `диагностика авто мурманск` 58; `компьютерная диагностика мурманск` 41; `автодиагностика мурманск` 10; `чип тюнинг мурманск` 82; `корректировка пробега мурманск` 0. Counts overlap and are not unique people. Source: https://wordstat.yandex.ru/.

Client decision: exclude the `автоэлектрик` cluster; do not target accessory installation (dashcams, etc.). Do not add services based on search volume alone.

Proposed changes to the public homepage only:
- Primary cluster: vehicle diagnostics and computer diagnostics in Murmansk. Retain `автодиагностика` as a natural synonym and brand label, not the sole primary phrase.
- Title, og:title, twitter:title: `Компьютерная диагностика авто в Мурманске — адаптация и прошивка`.
- Meta description, og:description, twitter:description: `Компьютерная диагностика авто в Мурманске на дилерском ПО. Адаптация после замены, скрытые функции и прошивка блоков. Напишите марку, год и задачу на Авито.`
- H1: `Компьютерная диагностика авто в Мурманске`.
- Hero lead: `Диагностика автомобилей в Мурманске на дилерском ПО: поиск неисправностей, адаптация после замены, активация скрытых функций и прошивка блоков. Если в городе уже отказали — напишите марку, год и что происходит.`
- Diagnostics H2: `Компьютерная диагностика автомобилей и адаптация после замены`.
- JSON-LD name follows the new H1; preserve `Автодиагностика Мурманск` as alternateName. Description emphasizes computer vehicle diagnostics, preserving the existing service catalog and verified facts.
- Retain the current programming, coding and odometer services. Zero frequency for one query is not grounds to remove a service. Do not introduce `чип-тюнинг` as a primary keyword from this preliminary sample: query intent and the precise offer need separate validation.
- No meta keywords, keyword stuffing, new pages, layout changes, or changes to reviews, contacts, CTA and photos. Update QA expectations for the new H1 when implementing.
- These approved values supersede conflicting SEO title/description/H1 values above. No deployment without review or explicit approval.

### Approved — Google query wording follow-up

Client explicitly approved implementation and publication in chat. This is a wording refinement based on Google autocomplete, not verified Google search volumes or rankings.

- Keep the approved title, descriptions, H1 and main diagnostics H2 unchanged.
- In the diagnostics copy, move the existing on-site service sentence out of the list into a separate H3 `Выездная компьютерная диагностика в Мурманске` and paragraph `Работаю на выезде. Стоимость обговаривается отдельно в зависимости от расстояния.` Preserve its factual scope; do not imply pre-purchase inspections.
- Replace the flashing H2 with `Прошивка ЭБУ и обновление блоков управления`. Synchronize the corresponding existing JSON-LD service name, without removing head-unit work or other services.
- No new pages, offers, accessory-installation keywords, design changes, tracking or forms. Preserve contacts, reviews and photos. Add regression assertions, run local mobile/desktop QA, then publish to the existing GitHub Pages site and verify the live HTML.
- These approved H2 and on-site wording requirements supersede conflicting earlier values.

### Approved — diagnostic pricing and travel fees

Client-provided facts:
- Diagnostics starts at 1,200 RUB and includes scanning all vehicle control units and delivering a PDF fault report by email or messenger.
- Travel within Murmansk starts at 1,000 RUB depending on distance; the client explicitly confirmed this fee is additional to diagnostics.
- Travel within the region is agreed separately.

Client explicitly approved the following copy, implementation and publication in chat. Add within the existing diagnostics section using existing typography:
- H3 `Стоимость компьютерной диагностики`.
- `Диагностика — от 1 200 ₽. В стоимость входят сканирование всех блоков автомобиля и PDF-отчёт об ошибках. Отправлю отчёт на почту или в мессенджер.`
- Under the existing on-site H3: `Выезд оплачивается дополнительно к диагностике: по Мурманску — от 1 000 ₽ в зависимости от удалённости. Выезд по Мурманской области — по отдельной договорённости.`
- Pricing facts, final copy and the additional travel fee are confirmed. Do not present travel as including diagnostics.
- Do not imply that fault repair, code clearing, adaptation or comprehensive fault tracing are included in the base scan price.
- No changes to other service prices, contacts, reviews or CTA. These approved supplied prices supersede the earlier blanket no-prices requirement for diagnostics and travel only; do not invent other prices. Preserve existing SEO metadata and JSON-LD; no fixed-price offer markup, since these are starting prices with separate travel fees.

### Approved — fit images without cropping

Client explicitly approved proportional image scaling without cropping, implementation and publication in chat.

- Scope: all eight content images on the public homepage, including the hero image and the seven service photos/screenshots. Do not modify source image files or unpublished variants.
- Use `object-fit: contain; object-position: center` in all applicable desktop/mobile styles and theme overrides. Preserve intrinsic proportions; show the complete source image, without stretching or cropping.
- Preserve existing image slots, responsive grid and photo-column heights. Empty space caused by differing aspect ratios is intentional: use existing neutral photo-slot backgrounds and the existing dark hero background, not blurred duplicates or new decorative fills.
- Disable any hero-image zoom/transform that would crop an otherwise contained image. Preserve hero copy, CTA, contrast overlays, service copy, pricing and SEO metadata.
- These approved requirements supersede all earlier `cover`, edge-to-edge filling and no-empty-space image requirements, including hero positioning overrides.
- Verify all eight images on mobile and desktop: computed object-fit and centering, loaded assets, no crop-inducing image transforms, no overflow, readable hero copy and intact CTA. Publication explicitly approved.

### Approved — remaining service starting prices

Client-provided facts: hidden-function activation starts at 3,000 RUB; control-unit flashing starts at 5,000 RUB; odometer correction starts at 4,000 RUB.

Client explicitly approved implementation and publication in chat. Add one short, visible starting-price paragraph to each corresponding existing service-copy card: `Активация скрытых функций — от 3 000 ₽.`, `Прошивка блоков — от 5 000 ₽.`, `Коррекция одометра — от 4 000 ₽.` Use non-breaking spaces for amounts. Do not extend these prices to all retrofitting, head-unit work or other tasks; do not invent included operations, discounts or final totals. Preserve approved diagnostics pricing and separate travel terms, headings, metadata, reviews, contacts, images and layout. These supplied prices supersede conflicting earlier no-other-prices restrictions. Add regression checks, run QA, publish and verify the live result.

### Approved — transparent image slots and wider content

Client explicitly approved this revision and publication together with the remaining service prices:
- Remove CSS background fills from the seven service-image slots, including screen/shot variants and Graphite & Amber overrides: `background: transparent`. Preserve proportional containment and current image files. Dark pixels within original photos/screenshots are source content, not removable CSS padding; do not erase or alter them without a separate image-editing request.
- Increase shared `.container` maximum width from 1120px to 1440px (client requested wider than the initial 1280px proposal); preserve `calc(100% - 40px)` mobile gutters and existing responsive breakpoints, grids and typography constraints.
- Preserve the hero section's dark background/contrast overlays, prices, copy, links and metadata. No other visual changes.
- Transparent service slots supersede earlier neutral/dark letterbox background requirements; 1440px supersedes earlier 1120px shared container references.
- Re-run QA at 320, 390, 1440 and 1920px and visually inspect desktop/mobile before publication. Implementation and publication explicitly approved.

### Approved — optical alignment and compact hero copy

Client reports that the hero background looks shifted right on large screens. Live container geometry was verified centered; source hero photo itself places the mechanic and car to the right.

Client explicitly approved the centered-background revision and requested smaller, higher text after sharing a screenshot showing description/buttons overlapping the mechanic. Implementation and publication approved.

On desktop (min-width 1100px): constrain the hero picture layer to the same centered horizontal bounds as `.container` (max-width 1440px and existing side gutters), while preserving its existing vertical slot. Keep `object-fit: contain; object-position: center`, original source pixels, dark full-width section fill and text contrast overlays. Do not crop or independently center the mechanic. Align hero content toward the top with 44px vertical padding; restrict its text column to min(38% of the content container, 30rem). Reduce hero H1 to clamp(34px, 3vw, 44px), lead to 17px. Keep text left-aligned, preserve wording and button sizes, all other sections, pricing and metadata. Mobile below 1100px unchanged. Verify centered picture/container bounds, compact text placement, no text/button overlap with the mechanic in desktop screenshots, and no overflow at mobile and wide viewports.

### Approved — fine-position desktop hero copy

Client explicitly approved implementation and publication. Move the complete hero copy group (badge, H1, lead, both CTAs) 192px right and 108px down relative to its previous placement at 1920x1080. Preserve font sizes, source image position/containment, all wording and other sections. Apply only at wide desktop >=1600px; use proportional offsets capped at 192px horizontally and 108px vertically so ultrawide screens do not push copy into the mechanic. Below 1600px keep the current layout. Verify 1920x1080 placement visually plus narrow/mobile and ultrawide regression checks. This supersedes fixed 44px top spacing only at the wide-desktop breakpoint.

### Approved — reference-driven Graphite & Amber redesign (publication approved)

Source brief read in full: `/home/shtorm/.hermes/profiles/lander/attachments/описание темы для сайта.txt`. Visual reference inspected: `upload_ntffwnup.jpg`, a complete page reference, not a 2x2 source collage. Client approved implementation using existing materials/text, without collage backgrounds or WhatsApp, then approved applying the reviewed local redesign to production in chat.

Content invariants: retain existing service details, all approved starting prices and separate travel terms, four real Avito reviews, rating 4.8/287, existing phone/Avito/Telegram links and SEO text. Do not copy reference phone, hours, WhatsApp, alternate review content, new guarantees or other unsupported facts. Keep the current specialist photograph; never replace the person with the reference/generated person.

Proposed visual changes:
- Use the supplied Graphite & Amber palette consistently via CSS variables: dark #171B20/#222932, light #F3F5F6, white cards, amber #E5A13A/#F2B653, supplied secondary text and border colors. Test actual contrast, especially small amber text on white; use an accessible darker amber for small links where necessary.
- Uniform H2 styling: 6x24px amber diagonal marker, ~15deg tilt and 14px gap, replacing horizontal underlines. H2 responsive 32–40px, H3 20–24px, body 16–18px. Keep exact approved SEO H1 wording, visually emphasize its locality phrase in amber. Desktop H1 target 48px; check the narrower text area and preserve no-overlap priority rather than forcing oversized type.
- Use only existing materials: retain the current Inter/Manrope/system font stack (no bundled Inter font exists). No font downloads, external font CDN or large icon dependencies.
- Add one consistent inline outline SVG system (2px strokes, round ends). Service icons: diagnostic activity/monitor, settings/sliders, CPU, gauge. Hero factual highlights: dealer software, multibrand diagnostics, complex cases; do not upgrade this to an unverified claim about supporting most brands. Icons decorative where adjacent text supplies the label. Telegram keeps recognizable branding; do not add WhatsApp or hours.
- Preserve the centered 1440px content framework and established desktop photo/copy alignment as far as compatible with new content. Hero remains text-left/person-right with subtle left darkening, existing primary Avito and secondary call actions, amber-outline secondary button. Add three compact icon highlights; retain all current hero wording. Mobile hero becomes a vertical composition with a separate contained photo area so text/buttons never overlap the photograph. This supersedes the earlier requirement to leave mobile hero unchanged.
- After the hero add a compact `Основные направления` summary: four matched white icon cards linking to the existing service section anchors. Do not replace or truncate detailed service content. Desktop four columns, smaller screens two/one; 150–250ms border/color hover only.
- Introduce alternating light and dark service sections, using the existing photos as contained right-column images rather than new photographic/collage backgrounds. Preserve all seven existing content photos/screenshots, `object-fit: contain`, and transparent image slots; do not crop them into backgrounds. No extra decorative photo frames. Keep readable card/copy contrast and intentional image/text balance.
- Retouch existing reviews and contacts using the same heading/icon system, light review section and dark final contact section. Preserve exact existing facts, destinations and mobile contact bar. Existing callback form remains absent.
- Restrained 150–300ms transitions, reduced-motion support, no parallax, perpetual effects or attention-stealing image animation.

Collage backgrounds explicitly deferred by the client: the prepared 2x2 collage is not provided. Do not fabricate one or crop the reference screenshot into production assets. WhatsApp explicitly excluded. Do not add business hours or other content from the reference.

Verification: update QA for the four summary anchors/SVGs and revised hero geometry; preserve all existing content, price, contact, accessibility and image-fit checks. Exercise 320–3440px, keyboard focus, mobile contact bar, loading/console errors and no overflow; review mobile and desktop screenshots and source-image/person overlap. Local preview has been shown and publication approved. Preserve pre-redesign factual copy in a portable QA baseline fixture; verify production after publication. This approved revision supersedes earlier conflicting decorative heading, hero typography/mobile and service-summary restrictions.

### Approved — fluid percentage hero offset

During publication the client explicitly requested percentage-based hero positioning instead of capped pixel offsets that jump at 1600px. Supersede the prior wide-desktop offset rule: at the desktop layout breakpoint >=1100px, position the hero copy 10% inward from the centered content container's left edge and 10% down from the hero container's height. Stretch the hero content container to the hero height so vertical percentages have a definite containing block. Remove the >=1600px pixel/cap rule; do not retain a discontinuous offset breakpoint there. Below 1100px preserve the newly approved stacked hero, resetting relative top offset to zero. Preserve fonts, copy, background, prices and CTA. Verify geometry and smooth positions at 1599/1600/1601px, plus mobile, desktop and ultrawide regression tests. This refinement and publication are explicitly approved.

### Approved — rollback rejected redesign and rebuild separately

Client rejected the published redesign and explicitly requested rollback followed by a fresh implementation of the supplied design brief. Immediately revert publication commit `ecd25df9e97afb5bea36994d6ab3c8401e10e0f0` with a normal Git revert (no history rewrite), restoring the preceding `a32121816e142adb3b3345a3d7b18c64496beca4` site. Verify the restored production files.

Rebuild the already approved Graphite & Amber design from the attached description in isolated `redesign/` inside this project, with its own SPEC and one coherent stylesheet rather than overriding the legacy CSS stack. Reuse existing source photographs and full current factual content/SEO, service prices, four real reviews and contact destinations. No WhatsApp, collage backgrounds, new promises, hours, address or generated person. Preserve non-cropping photos and transparent service-image backgrounds. Use responsive structural layout rather than relative/pixel positioning offsets for hero text. Supersede the rejected redesign and percentage-offset implementation; do not carry either forward as a mandatory geometry constraint. Show and verify the new local design before any new publication. The rollback is approved now; publishing the replacement requires separate client review.

### Approved — publish fresh independent implementation

Client explicitly approved publishing the fresh `redesign/` implementation on the main site instead of continuing preview review. Promote its HTML and single `design.css` to the root, with asset references corrected for the root URL. The fresh architecture/content in `redesign/SPEC.md` now governs production and supersedes rejected overlay/hero-offset revisions above. Do not link the legacy style.css, theme-graphite-amber.css or app.js. Preserve all factual content, schema, metadata and destinations from the pre-redesign site. Do not publish the self-contained preview or draft-only materials. Carry forward portable baseline-source checks and verify live styles, normal SVG sizes, full-page scrolling, mobile/desktop grids and deployment before claiming success.

### Approved — full-height responsive hero and photographic section backgrounds

Client explicitly approved immediate implementation and publication of these three changes. Source photo inspected: `/home/shtorm/.hermes/profiles/lander/cache/documents/native-inputs/387e0a479ca8048fe85ebb33db94eba4b663d473ca49ab94f8c6e9151b80b36b/upload_b4ax293q.jpg` (XENTRY laptop in workshop).

1. Convert hero photo from a separate intrinsic-height grid column to a full-height background layer. Hero height follows its content; the image fills that height. Keep the existing person/photograph, H1, three icon highlights and Avito/call buttons. Desktop text remains left and the person visually right. On smaller screens the same photograph continues behind the text with stronger graphite shading/lower visual intensity, rather than forming a separate photo row. Readability and usable CTA take priority; verify narrow/mobile crops. Background cover/cropping is now intentional and supersedes prior uncropped-photo/separate-column constraints for this use.
2. Remove the entire `.hero-lead` paragraph, including both the activity description and the "Если в городе уже отказали" invitation, as explicitly requested. Do not remove the detailed services or alter SEO title/description/H1/schema as a side effect.
3. Remove the seven separate service screenshot/photo figures and their right-column layout. Give each service a single decorative photographic background using existing materials instead of generated images:
   - Diagnostics: new client-supplied XENTRY/workshop photograph.
   - Activation: first existing activation image, `assets/code-xentry.jpg`.
   - ECU flashing: first existing flashing photo, `assets/flash-headunit.jpg`.
   - Odometer: first existing odometer photo, `assets/odo-cluster-truck.jpg`.
   Make optimized WebP derivatives in the project's assets directory; preserve originals. Desaturate and reduce contrast/brightness, apply a subtle warm graphite/amber cast, and use tonal overlays matching the existing alternating light/dark sections. Keep images atmospheric, not independent content panels or legible software advertisements. Do not invent details, regenerate the person, or alter photographed interface text to imply capabilities. Decorative background cropping is allowed. Existing text/prices remain fully visible in their own readable card/column with room for background imagery on wide screens; on mobile the background stays faint behind text. No parallax or continuous animation.

Preserve service text, all prices and travel conditions, review contents, rating, phone/Telegram/Avito destinations, four summary cards, headings/icons and the 1440px content framework. Update QA to explicitly allow only the requested hero paragraph removal, validate four new backgrounds and their assets, full-height hero coverage, progressive narrow-screen darkening, no overflow, normal SVG sizes, scroll to footer, and contrast across mobile/desktop. No embedded preview requested; deploy and verify the actual site after checks. This section supersedes earlier image-count/containment checks only for the replaced decorative backgrounds.

### Approved — visible service photos, diagnostics two-column copy

Client requested these four production fixes after reviewing the muted photographic backgrounds. They supersede the desaturated/low-opacity background treatment above.

1. Diagnostics laptop is too pale. Use the original colour workshop photograph (`assets/diagnostika-xentry.jpg` / `.webp`, source `upload_b4ax293q.jpg`) as a **visible right-column photo**, not a washed-out full-bleed background. Keep colour, contrast and keyboard/screen detail. Do not desaturate, blur or graphite-cast this frame.
2. Diagnostics copy is two columns on desktop: **left = what** (existing bullet list), **right = cost** (existing «Стоимость компьютерной диагностики» and «Выездная компьютерная диагностика в Мурманске» blocks, unchanged wording and prices). Stack to one column below ~900px. Do not invent extra headings or prices.
3. Activation has no picture. The tiny XENTRY splash (`code-xentry.jpg`, 530×317) plus heavy blur produced an empty grey field. Replace the decorative background with a visible right-column photo using the existing CARMAN commercial screenshot `assets/code-carman-trucks.webp` / `.jpg`.
4. ECU flashing is equally empty. Show a visible right-column photo of the existing head-unit shot, slightly brightened (`assets/flash-headunit-bright.webp` / `.jpg`); leave the original `flash-headunit.jpg` untouched.
5. Odometer cluster is almost invisible and too large as a cover background. Show the existing truck cluster as a visible photo, brightened (`assets/odo-cluster-truck-bright.webp` / `.jpg`), at **~1/2.5 of the other service-photo column width**, `object-fit: contain`, no cover-crop. Keep the original truck photo file.

Remove the four muted CSS `::before` section backgrounds. Keep one photo per service (not the old seven-slot stacks). Hero, prices, reviews, contacts, metadata and schema stay as approved. Cache-bust `design.css`. Update QA for five homepage images (hero + four service photos), two-column diagnostics from 900px, and the smaller odometer photo.

### Approved — photographic backgrounds with intensity gradient

Client rejected right-column content photos. Service images must be **section backgrounds**, not `<figure>` / image columns. Keep the colour/bright source files from the previous revision (laptop, CARMAN commercial, brightened head unit, brightened truck cluster). Do not return to the desaturated empty WebP backgrounds.

Apply a **left-to-right intensity gradient**: stronger wash under the text, weaker toward the photograph so the picture remains visible on the right. Light sections use a white wash; dark sections use graphite. Text stays readable without covering the whole section with an opaque panel. Diagnostics two-column copy (what | cost) is unchanged. Odometer background is brighter and scaled to about 40% (1/2.5 of cover), `no-repeat`, right-aligned. No separate service `<img>` except the hero. Cache-bust CSS. QA: four CSS backgrounds decode; no `.service-photo`; gradient overlay present; odometer `background-size` about 40%.

### Approved — mirrored laptop, generated right-aligned backgrounds

Horizontally mirror the diagnostics laptop (`assets/diagnostika-xentry-flip.webp`). Scale every service background to **fit section height** (`background-size: auto 100%`) and align to the **right edge**. Replace activation, flashing and odometer photos with generated thematic plates (`funktsii-bg-gen`, `proshivka-bg-gen`, `probeg-bg-gen`) composed with empty left / subject on the right so most of the picture is not under the text. Keep the intensity gradient and two-column diagnostics copy. No readable brand UI in the generated art.

### Approved — diagnostics as two full-width cards; flashing light; sections 2 and 4 text on the right

1. Diagnostics: split what/cost into **two separate cards**, full content width (no 62% cap). Wording unchanged.
2. Flashing background must be **light** (`proshivka-bg-gen-light`). Text stays on the left.
3. Sections 2 (activation) and 4 (odometer): **copy on the right**. Reverse the intensity gradient; pin those photos to the left (`funktsii-bg-gen-left`, `probeg-bg-gen-left`) so the picture is not under the text. Diagnostics and flashing keep left text / right photo.

### Approved — full-screen snap sections, prices before contacts, combined flashing/odometer

1. Hero H1: keep `в Мурманске` on **one line** (`white-space: nowrap` on that span).
2. Each major section fills the viewport (`min-height: 100svh`) and the page **scroll-snaps** to the next section (`scroll-snap-type: y mandatory`, `scroll-snap-stop: always`). Respect `prefers-reduced-motion` (no mandatory snap).
3. Collect **all prices** into a new `#prices` section immediately **before contacts**. Remove starting prices from direction cards and from service copy. Keep the approved wording: diagnostics from 1 200 ₽ including full scan and PDF; Murmansk travel from 1 000 ₽ extra; region by agreement; activation from 3 000 ₽; flashing from 5 000 ₽; odometer from 4 000 ₽.
4. ECU flashing and odometer share **one screen** (`#proshivka` wraps both; keep `#probeg` as an inner target for existing anchors). One light flashing background.
5. Section copy uses **2/3 of the content container width**.

### Approved — larger type on portrait / narrow screens

On vertical and narrow viewports, increase body, list, heading, review and price type. Disable mandatory scroll-snap below 1100px so larger copy can flow instead of being packed into a 100svh slide.

Full-viewport height (`100svh`) and snap apply **only on wide screens** (>=1100px). On portrait/narrow the hero follows content height and is not forced to fill the screen.

### Approved — compact header, inline card titles, drop prices section

1. Hero: keep `Компьютерная диагностика авто` on **one line**.
2. Remove visible «Основные направления» heading; four cards immediately. Icon and title on **one row**. Each card shows its starting price (`от 1 200 ₽` / `3 000` / `5 000` / `4 000`).
3. Diagnostics H2: `Компьютерная диагностика автомобилей и адаптация`.
4. Activation H2 **right-aligned** (desktop).
5. Remove the separate `#prices` block.
6. End of diagnostics: travel is possible, paid separately by distance, from 1 000 ₽ in the city.
7. Narrow header: **name + phone only**, no nav.
8. Tablet/narrow contacts: hide the «укажите модель, год и задачу» intro; large contact actions only. On small screens keep only essential elements at readable type.

### Approved — white hero title, equal cards, contacts are phone only

1. `Компьютерная диагностика авто` is white; city line stays amber.
2. Hero points stay **icon + label on one row**.
3. Direction cards share one height. Bottom: price left, «Подробнее» + accent arrow right.
4. Contacts: drop the Murmansk line.
5. Drop «Позвонить» buttons; the phone number is the call control, with a handset icon.
6. Drop the footer and mobile bar. **Avito and Telegram return in contacts**, with a responsive layout. Wide-screen intro: `В обращении укажите модель автомобиля, год выпуска и расскажите подробно что случилось/какие работы требуются. Это позволит получить подробный ответ в кратчайшие сроки.` Hidden on narrow screens.

### Approved — service cards in hero, left-aligned activation, compact contact footer

1. Move the four existing service cards into the bottom of the hero, below its headline and points, without changing their links, prices or wording. They are no longer a separate full-height screen. On narrow screens retain responsive two-column/one-column cards and keep the three hero benefits legible without overlap.
2. Remove «Написать на Авито» from the hero copy. Keep the existing contact links in the footer.
3. Left-align the activation heading and copy on wide screens, as for the other service sections. Ensure the dark overlay keeps the copy legible against its photo. This supersedes the earlier right-aligned activation rule.
4. Replace the full-screen `#contacts` section with a compact semantic footer: heading, Илья, clickable phone, the approved message guidance on wide screens, Avito and Telegram actions. Preserve the existing narrow-screen left heading/right phone and right-aligned action buttons. The footer does not occupy a viewport height or become a separate snap screen; its `#contacts` anchor remains valid. No additional content or new CTA.

### Approved — visual polish and fluid layout

- Preserve the graphite/amber palette, photography, content, prices, service-card order, navigation and contact links. Keep the four cards at the bottom of the hero and Avito out of the hero.
- Let the hero and subsequent sections size to their content with fluid spacing. Use normal page scrolling instead of mandatory full-height snap screens. Keep “в Мурманске” together; allow the main headline to wrap on phones at a readable size.
- Keep service headings on the same left grid as their panels, with balanced line breaks and a brighter/darker backing as appropriate so photos do not compete with text; strengthen the division before the odometer subsection. Bring the review summary and cards closer together. Limit motion to subtle interaction feedback, honoring reduced-motion preferences.
- Reduce the footer phone number to 24–28px on desktop, 18–23px on tablets and 14px on phones; keep it clickable and preserve the compact footer and existing alignments. Keep the footer action buttons adjacent on wide screens and right-aligned on smaller ones.

### Approved — supplied technical redesign brief

The user's attached `paste.txt` technical redesign brief governs the next redesign and supersedes only conflicting prior visual decisions; preserve all current factual content and SEO/schema/IDs/links/assets unless a specific requirement below explicitly changes the UI.

1. Tokens: Graphite & Amber palette from this brief, max content 1280px, gutters 32/24/16px desktop/tablet/mobile, 16px card gaps, 14px card and 10px button radii. Fluid section spacing 88/64/48px.
2. Sticky header: 76px desktop / 64px mobile. Preserve logo, nav and phone; hide nav on mobile and keep logo and unwrapped clickable phone.
3. Hero: 560–600px desktop, 460–500px tablet, content-height mobile. Existing photo fills hero, cover/70% center; gradient keeps left copy legible and right subject visible. H1 48–52px / 40px / 32–36px and natural mobile wrap, white with amber city. Keep all three existing benefits. Add Avito and phone CTAs with verified existing links and a truthful rating line `4,8 из 5 · 287 отзывов на Авито`.
4. Four existing service cards: desktop 4 columns, tablet 2, mobile 1. Keep icon, name, existing description, starting price and link. Descriptions must remain visible on mobile; target 205px desktop card minimum height and 16px mobile inset.
5. Services: keep all service facts, technical names, limitations, prices, review/contact facts and IDs. Group existing content visibly by equipment/vehicle or service type, not by adding capabilities. Preserve alternating light/dark and existing background photos. Align text away from imagery and overlay on mobile at 8–12% or hide. Make `#probeg` a distinct service section.
6. Reviews: keep all four full, real reviews, Avito link and 4.8/287 rating; desktop/tablet two columns as space allows, mobile one column. No carousel.
7. Contact footer: preserve name, clickable phone, message guidance, Avito and Telegram; contact phone 28/22/18px desktop/tablet/mobile; actions 48–52px desktop and full-width stacked at mobile.
8. Mobile sticky bar: add fixed bottom Avito + «Позвонить» buttons on mobile/tablet only, reveal after hero leaves view and hide while footer is visible. Implement with IntersectionObserver, safe-area padding, content clearance and no third-party JS.
9. Keep reduced-motion, visible focus, >=44px controls and no horizontal overflow. Preserve original meta/title/description/Open Graph/JSON-LD and the substantive existing copy.

## 7. Acceptance

- [ ] Корень — продающая мастерская, index,follow
- [ ] Факты, контакты, отзывы совпадают
- [ ] Герой, диагностика, кодирование, прошивка (ГУ) и пробег (две приборки) с фото
- [ ] Только согласованные стартовые цены услуг и выезда; без инструкций
- [ ] 320–1920 без горизонтального скролла
- [ ] Деплой на GitHub Pages

### Approved — narrow-screen UX and accessibility patch

Client supplied the following exact, limited patch list for the current homepage. Implement these UI/accessibility corrections without changing the visual concept, copy, photographs, palette, service content or main section order:

- At widths <=380px, stack `.hero-actions` into one column and make its buttons full-width with 52px minimum height; retain the existing layout above 380px.
- Replace the amber-only global `:focus-visible` with a 3px `#171B20` outline, 3px offset, plus a white `0 0 0 6px` box-shadow ring. Verify on light, graphite, raised graphite and amber surfaces; avoid clipping.
- Add a native `<details>/<summary>` mobile menu between brand and phone, hidden above 1099px. It has a 44x44px control with inline hamburger SVG and links Services `#services`, Reviews `#reviews`, Contacts `#contacts`; dark graphite dropdown, amber accents, touch-sized links, keyboard-operable and toggleable with summary. Restrict desktop nav selectors to `nav[aria-label="Основная навигация"]`.
- Wrap the four direction cards in a labelled `<section>` with a visually-hidden H2 `Основные направления услуг`; preserve their existing H3s.
- At <=640px show `.review-date` at 12px; keep `.review-deal` hidden and leave names/ratings unchanged.
- Validate at 1440x900, 1024x768, 768x1024, 390x844 and 360x800: no horizontal overflow, controls usable, menu/anchors/keyboard/focus correct, heading hierarchy correct, review dates visible, desktop appearance and fixed contact bar preserved. Check browser console and regressions.

Implementation scope is only these changes. The supplied patch's example H1 does not match the currently approved homepage H1; preserve the current H1 and all SEO/schema content.

### Approved — replace service photos with selected manifest assets

Client selected IMG-01, IMG-02, IMG-03 and IMG-06 for the public homepage; explicitly exclude IMG-04 (ECU connector with test wires). Preserve the current section order, copy, service layout, overlays and existing site design. Replace only the four CSS service-background image sources:

- `#diagnostika`: `assets/images/sections/diag-mazda-workshop.webp` (IMG-01).
- `#funktsii`: `assets/images/sections/mazda-infotainment-update.webp` (IMG-06).
- `#proshivka`: `assets/images/sections/ecu-bench-open-module.webp` (IMG-02).
- `#probeg`: `assets/images/sections/cluster-bench-repair.webp` (IMG-03), as the existing odometer section's instrument-cluster visual.

Use the prepared sRGB WebP files at their native 1280×720 resolution. Keep the existing responsive background treatment and readability overlays; do not crop source files or add sections/content. Preserve the existing hero photograph. The other prepared manifest images remain available but are not part of this homepage selection. Update CSS cache-busting and QA expectations; verify all four backgrounds decode at desktop/mobile sizes, with no overflow or content changes. Show local screenshots for client review before deployment.

IMG-06 is only 650×293 and must remain a small right-aligned illustration: cap its displayed width at 650px on desktop, preserve its aspect ratio, and avoid `cover` enlargement/cropping; on mobile keep it faint behind the text and capped at its native width.

At desktop widths, keep the activation copy/title within 52% of the section container (max 680px) so the IMG-06 illustration on the right is not obscured. Keep the existing stacked mobile layout.

During required mobile overflow verification, hide the mobile dropdown navigation while its native `<details>` is closed and tighten header spacing/type at ≤380px so the clickable phone remains visible without overflow. Preserve the menu's open-state layout and keyboard operation.

### Approved — IMG-06 processing and activation placement correction

Client clarified that IMG-06 belongs in the existing «Активация скрытых функций и дооснащение» section. Process IMG-06 with the same conservative color treatment as IMG-04 (reduce brightness slightly, saturation to about 88%, moderate contrast), but retain its native 650×293 resolution and full frame. Do not enlarge, crop, blur, or use as a full-section background. Place it as a right-column illustration beside the existing activation copy on desktop, with proportional scaling; stack it after the copy on mobile. Remove IMG-06 as the activation CSS background. Keep the existing section order/copy and keep IMG-02 assigned to ECU programming. This correction supersedes the earlier background/positioning instructions for IMG-06 only, including the preceding 52%-width activation-copy constraint.

### Approved — IMG-06 as an activation-section background

Client corrected placement: IMG-06 must be a CSS background behind the activation copy, matching how the other service images are displayed, not a side-column `<img>`. Remove the inline IMG-06 figure. Set it as `#funktsii`'s service background, use the established background-cover and readability-overlay behavior, position the important screen area to the right of the copy on desktop, and keep the existing faint mobile treatment. The source remains the processed native 650×293 image; background scaling is a display behavior expressly requested by the client. This instruction supersedes all previous IMG-06 placement/size constraints.

### Approved — replace IMG-01 with user-supplied XENTRY workshop photo

Replace the IMG-01 source photo in `#diagnostika` with the user's attached HP laptop / XENTRY workshop photo. Preserve the 1600×900 (16:9) source separately in `assets/images/source/`; do not crop or upscale it. Prepare sRGB WebP at quality 85, reduce saturation modestly (target about 88% of source), apply moderate contrast (+5–10%), and preserve natural screen/keyboard/workshop colors. Use the processed WebP as the section's CSS background with the existing responsive `cover` treatment and readability overlay; set `background-position: 55% center` to keep the laptop screen recognizable. Preserve the current section structure, light palette, copy and hero photo. Bump CSS cache-busting, update QA, and review desktop/mobile screenshots before publishing this photo replacement.

### Approved — English service identifiers and activation background alignment

Client requested implementation and publication: replace the public homepage's transliterated service section IDs with `diagnostics`, `activation`, `ecu-flashing`, and `odometer`. Update the section heading IDs, direction-card anchor links, CSS selectors, and regression tests consistently; keep Russian visible copy and all other behavior/content unchanged. At desktop widths (>=1100px), align the activation section background to the right edge. Bump the stylesheet cache key and verify the production site after deployment.

### Approved — shift activation background right by 15%

Client requested a further 15% rightward visual shift of the activation-section background. Preserve its desktop-only behavior and all other layout/content. Adjust the background positioning accordingly, update its regression expectation and cache-bust the stylesheet; run QA and publish.

### Approved — show the full hero photo, centered

Client reports that the hero photo crops the subject's head. Fit the entire hero image inside its existing hero slot using `object-fit: contain` and centered positioning at every viewport width. Keep the existing centered alignment, hero slot/layout, dark background/overlays, copy and CTA. Update image-fit QA and cache-bust CSS; verify mobile and desktop, then publish.

### Approved — keep hero highlights on one row when they fit

Client requests that the three hero highlights (dealer software, multibrand diagnostics, complex cases) share one horizontal row whenever their combined content fits the available width. Use a wrapping row layout: retain one line when it fits, wrap items only when necessary, and prevent horizontal overflow. Do not change their order, labels, icons, or other hero content. Add responsive QA and publish.

### Approved — keep all hero highlights on one line at 1920px

Client reports that all three hero highlights still wrap at a 1920px browser width. Reduce only the desktop horizontal gap enough to keep all items on one line at 1920px while preserving order, labels, icons, and responsive wrapping below desktop. Assert the three item top coordinates match at the 1920px QA viewport, cache-bust CSS, and publish.

Client additionally requests a wider hero grid. Increase only the hero-grid container maximum width from 1280px to 1440px and give the hero copy up to 760px so the highlight row has comfortable width. Keep the shared non-hero containers, responsive mobile gutters, centered grid, and all existing content unchanged. Verify the 1920px grid width and single-line highlights.

### Approved — keep direction cards inside the hero background

Client later rejected using the photo under the two-row card grid. Revert that uncommitted all-width photo treatment; keep the solid graphite directions background at widths below 1100px, where cards use 2×2/one-column grids. New request: use the supplied 2132×738 hero image as the production hero and as the shared darkened image backdrop under the directions cards only at widths >=1100px, where all four cards occupy one row. Preserve all card copy/order, hero layout and all other sections. Keep the existing 1280px shared container while the hero grid remains 1440px. Save the original supplied PNG in `assets/images/source/`, convert it to optimized WebP for the hero and JPEG for fallback/social metadata, update image references and metadata, and set a new CSS cache key. QA must verify the image loads and is centered/non-cropped in the hero, that the directions photo/overlay appears only at >=1100px, and the 1024px 2×2 grid stays on solid graphite. Review desktop and tablet screenshots, then publish.

### Approved — shared background for ECU flashing and odometer

Client requests one common parent container and one shared background for the existing `#ecu-flashing` and `#odometer` sections, because the separate odometer treatment looks weak. Wrap both existing sections in a single non-semantic layout container; preserve each section ID, heading, content, light/dark copy treatment, spacing, responsive flow, and all anchors. Use the existing ECU workbench image `assets/images/sections/ecu-bench-open-module.webp` once on the parent across both sections; remove the separate cluster background from odometer. Preserve readability overlays and subdued mobile treatment. Update QA to verify one shared image layer and no child-specific image layers, inspect desktop/mobile, cache-bust and publish.

Client requests a follow-up: make both sections use the same light presentation. Change only the odometer section from dark to light treatment so both headings, text, copy panels, and readability gradients match across the shared parent. Preserve the shared image, copy, layout, IDs, mobile treatment and other sections. Add a regression assertion for matching light styles, bump the stylesheet key, test and publish.

Client additionally requests the following section sequence: Avito reviews use the dark treatment, and the contact footer uses the light treatment. Preserve review-card contrast and make footer name, guidance, phone and outline action readable on light. Do not alter content or links; update accessibility/style regression checks and publish.

### Approved — shift and reveal service-section backgrounds

For all photographic service backgrounds (`diagnostics`, `activation`, and the shared `ecu-flashing`/`odometer` background), shift imagery right by 20% of viewport width at all viewport sizes. Increase photo visibility by reducing the white/graphite section wash while preserving copy contrast. Set service text-card backgrounds to approximately 60% opacity (white on light sections, graphite on dark sections). Preserve copy, image sources, section order and responsive behavior. Update stylesheet cache-busting, verify desktop/mobile rendering, readability and no horizontal overflow, then publish.

### Approved — move service-background fade left

The client clarifies that the photo's `background-position` rules remain as needed for its 20vw right shift, but the `::after` tonal color-gradient must have no `background-position` declaration. Do not replace it with a custom property or another offset; keep the gradient at its default position. The image mask remains stationary. Preserve image opacity, text-card translucency, content and responsive layout. Update the regression checks and cache key, verify desktop/mobile and no overflow, then publish.

### Approved — tighten subsection spacing in the third service area

Reduce the vertical distance between the ECU-flashing subsection's final `Головные устройства` item and the following heading. The heading text must be exactly `Коррекция одометра`. The two sections are siblings inside the shared background wrapper, so reduce only `#ecu-flashing` bottom padding and `#odometer` top padding to 12–20px responsively. Preserve all other copy, shared background, other section spacing and responsive flow. Update the cache key and QA, then verify desktop/mobile and publish.

### Approved — full-width service backgrounds

All photographic backgrounds in the service sections must span the full width of their section/viewport, including activation at desktop sizes. Remove narrowed pseudo-element insets and remove the additional 20vw rightward image shift. Restore each image to its established alignment (diagnostics 55%, desktop activation 85%, shared pair right; responsive right alignment where previously used), while preserving overlays, content and section layout. Verify full-width background layers and no horizontal overflow on desktop/mobile, then publish.
