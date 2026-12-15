#!/usr/bin/env python3
"""Generate the static landing from the approved JSON content."""
from pathlib import Path
from html import escape
import json

ROOT = Path(__file__).resolve().parent
c = json.loads((ROOT / 'content/site.json').read_text(encoding='utf-8'))
pages = json.loads((ROOT / 'content/pages.json').read_text(encoding='utf-8'))
e = lambda value: escape(str(value), quote=True)
avito, telegram, phone = e(c['avito']), e(c['telegram']), e('tel:' + c['phone'])
arrow = '<span aria-hidden="true">↗</span>'
landing_arrow = '<span class="external-icon" aria-hidden="true"></span>'
services = ''.join(
    f'''
    <article class="service">
      <h3>{e(c['landing_services'][p['slug']]['title'])}</h3>
      <p>{e(c['landing_services'][p['slug']]['text'])}</p>
      <a class="text-link" href="{e(p['slug'])}/"
         aria-label="Подробнее об услуге «{e(c['landing_services'][p['slug']]['title'])}»">Подробнее {landing_arrow}</a>
    </article>'''
    for p in pages
)

process = ''.join(
    f'''
    <li>
      <h3>{e(step['title'])}</h3>
      <p>{e(step['text'])}</p>
    </li>'''
    for step in c['process']
)

cases = ''.join(
    f'''
    <article class="case" id="{e(case['id'])}">
      <p class="topic">{e(case['system'])}</p>
      <h3>{e(case['car'])}{f" <small>{e(case['year'])}</small>" if case.get('year') else ''}</h3>
      <p>{e(case['summary'])}</p>
      <details>
        <summary>Ход работы</summary>
        <ul>{''.join(f'<li>{e(action)}</li>' for action in case['actions'])}</ul>
      </details>
    </article>'''
    for case in c['cases']
)

reviews = ''.join(
    f'''
    <figure class="review-card">
      <blockquote><p>{e(review.get('excerpt', review['text']))}</p></blockquote>
      <figcaption class="review-meta">
        <span><strong>{e(review['author'])}</strong><span class="review-date">{e(review['date'].split(' · ')[0])}</span></span>
        <span class="rating">{e(review['rating'])} из 5</span>
      </figcaption>
    </figure>'''
    for review in c['reviews']['items']
)

html = f'''<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#141918">
  <title>{e(c['title'])}</title>
  <meta name="description" content="{e(c['description'])}">
  <link rel="canonical" href="{e(c['url'])}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:title" content="{e(c['title'])}">
  <meta property="og:description" content="{e(c['description'])}">
  <meta property="og:url" content="{e(c['url'])}">
  <link rel="stylesheet" href="landing.css">
  <script src="app.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Перейти к содержимому</a>
  <header class="header">
    <div class="container header-inner">
      <a class="brand" href="#top">{e(c['brand'])}</a>
      <button class="menu-toggle" aria-expanded="false" aria-controls="navigation" type="button">Меню</button>
      <nav id="navigation" aria-label="Основная навигация">
        <a href="#services">Услуги</a>
        <a href="#approach">Как работаю</a>
        <a href="#cases">Работы</a>
        <a href="#reviews">Отзывы</a>
        <a href="#about">Обо мне</a>
        <a href="#contacts">Контакты</a>
      </nav>
      <a class="header-phone" href="{phone}">{e(c['phoneDisplay'])}</a>
    </div>
  </header>

  <main id="main">
    <section class="screen hero dark" id="top" aria-labelledby="hero-title">
      <div class="container hero-inner">
        <h1 id="hero-title">{e(c['hero']['title'])} <span>в Мурманске</span></h1>
        <p class="lead">{e(c['hero']['lead'])}</p>
        <div class="actions">
          <a class="button primary" href="{avito}" target="_blank" rel="noopener noreferrer">Написать на Авито {landing_arrow}</a>
          <a class="button" href="#services">Смотреть услуги <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>

    <section class="screen services-screen" id="services" aria-labelledby="services-title">
      <div class="container">
        <h2 id="services-title">Услуги</h2>
        <div class="services-grid">{services}
        </div>
        <p class="section-note">Возможность выполнения работы зависит от модели автомобиля и установленных блоков.</p>
      </div>
    </section>

    <section class="screen approach-screen" id="approach" aria-labelledby="approach-title">
      <div class="container split">
        <div>
          <h2 id="approach-title">Как проходит диагностика</h2>
          <p class="section-note">Иногда для поиска причины нужен дополнительный визит.</p>
        </div>
        <ol class="process-grid" role="list">{process}
        </ol>
      </div>
    </section>

    <section class="screen cases-screen" id="cases" aria-labelledby="cases-title">
      <div class="container">
        <h2 id="cases-title">Выполненные работы</h2>
        <div class="cases-grid">{cases}
        </div>
      </div>
    </section>

    <section class="screen reviews-screen dark" id="reviews" aria-labelledby="reviews-title">
      <div class="container">
        <div class="review-head">
          <div>
            <h2 id="reviews-title">Отзывы на Авито</h2>
            <p class="profile-summary">{e(c['reviews']['profile_summary'])}</p>
          </div>
          <a class="button" href="{avito}" target="_blank" rel="noopener noreferrer">Все отзывы {landing_arrow}</a>
        </div>
        <div class="reviews-grid">{reviews}
        </div>
      </div>
    </section>

    <section class="screen about-screen" id="about" aria-labelledby="about-title">
      <div class="container split">
        <h2 id="about-title">Обо мне</h2>
        <p class="about-lead">{e(c['about'])}</p>
      </div>
    </section>

    <section class="screen contact-screen dark" id="contacts" aria-labelledby="contacts-title">
      <div class="container split">
        <div>
          <h2 id="contacts-title">Контакты</h2>
          <p class="lead">Укажите марку, модель, год выпуска, симптомы и что уже успели проверить или заменить.</p>
        </div>
        <div class="contact-card">
          <p>{e(c['city'])}</p>
          <a class="contact-phone" href="{phone}">{e(c['phoneDisplay'])}</a>
          <div class="actions">
            <a class="button primary" href="{avito}" target="_blank" rel="noopener noreferrer">Написать на Авито {landing_arrow}</a>
            <a class="button" href="{telegram}" target="_blank" rel="noopener noreferrer">Telegram {landing_arrow}</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer dark">
    <div class="container footer-inner">
      <span>{e(c['brand'])} · {e(c['city'])}</span>
      <a href="#top">Наверх <span aria-hidden="true">↑</span></a>
    </div>
  </footer>
  <div class="mobile-contact" aria-label="Быстрая связь">
    <a class="button" href="{phone}">Позвонить</a>
    <a class="button primary" href="{avito}" target="_blank" rel="noopener noreferrer">Написать на Авито {landing_arrow}</a>
  </div>
</body>
</html>
'''
(ROOT / 'index.html').write_text(html, encoding='utf-8')

for p in pages:
    slug = p['slug']
    url = c['url'] + slug + '/'
    sections = ''.join(
        f'''<section class="detail-section"><h2>{e(section['heading'])}</h2>'''
        + ''.join(f'<p>{e(text)}</p>' for text in section.get('paragraphs', []))
        + (f'''<ul>{''.join('<li>' + e(item) + '</li>' for item in section['items'])}</ul>''' if section.get('items') else '')
        + '</section>' for section in p['sections']
    )
    other = ''.join(f'<a href="../{e(item["slug"])}/">{e(item["title"])} {arrow}</a>' for item in pages if item is not p)
    detail = f'''<!doctype html>
<html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#19252b"><title>{e(p['title'])} — автодиагностика в Мурманске</title>
<meta name="description" content="{e(p['description'])}"><link rel="canonical" href="{e(url)}">
<meta property="og:type" content="website"><meta property="og:locale" content="ru_RU"><meta property="og:title" content="{e(p['title'])} — Мурманск"><meta property="og:description" content="{e(p['description'])}"><meta property="og:url" content="{e(url)}">
<link rel="stylesheet" href="../style.css"><script src="../app.js" defer></script>
</head><body>
<a class="skip-link" href="#main">Перейти к содержимому</a>
<header class="header"><div class="container header-inner"><a class="brand" href="../" aria-label="Автодиагностика — на главную"><span>Автодиагностика<small>Мурманск · независимый специалист</small></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="navigation" type="button">Меню <span aria-hidden="true">☰</span></button><nav id="navigation" aria-label="Основная навигация"><a href="../#services">Услуги</a><a href="../#cases">Работы</a><a href="../#reviews">Отзывы</a><a href="#contacts">Контакты</a></nav><a class="header-phone" href="{phone}">{e(c['phoneDisplay'])}</a></div></header>
<main id="main"><section class="detail-hero" aria-labelledby="page-title"><div class="container"><a class="back-link" href="../#services">← Все направления</a><p class="eyebrow">Автоэлектроника / Мурманск</p><h1 id="page-title">{e(p['title'])}</h1><p class="detail-lead">{e(p['lead'])}</p></div></section>
<div class="container detail-layout"><div class="detail-content">{sections}<p class="section-note">Объём работ и дополнительные действия согласуются до начала работы.</p></div><aside class="detail-aside" aria-label="Другие услуги"><h2>Другие направления</h2>{other}</aside></div>
<section class="contact-section section" id="contacts" aria-labelledby="contacts-title"><div class="container contact-grid"><div><p class="eyebrow dark">Связаться</p><h2 id="contacts-title">Обсудить задачу</h2><p class="contact-intro">Укажите марку, модель, год выпуска и необходимую работу.</p><p class="location">Мурманск</p></div><div class="contact-card"><p class="field-label">ТЕЛЕФОН ДЛЯ ОБРАЩЕНИЙ</p><a class="contact-phone" href="{phone}">{e(c['phoneDisplay'])}</a><div class="contact-actions"><a class="button primary" href="{avito}" target="_blank" rel="noopener noreferrer">Написать на Авито {arrow}</a><a class="button secondary" href="{telegram}" target="_blank" rel="noopener noreferrer">Telegram @fedosis {arrow}</a><a class="button ghost" href="{phone}">Позвонить {arrow}</a></div></div></div></section></main>
<footer class="footer"><div class="container footer-inner"><div><a href="../" class="footer-brand">Автодиагностика / Мурманск</a><p>Независимый специалист по диагностике и автоэлектронике.</p></div><a href="../#services">Все услуги</a><a href="{avito}" target="_blank" rel="noopener noreferrer">Профиль на Авито {arrow}</a></div></footer>
<div class="mobile-contact" aria-label="Быстрая связь"><a href="{phone}" class="mobile-call">Позвонить</a><a href="{avito}" class="mobile-avito" target="_blank" rel="noopener noreferrer">Написать на Авито {arrow}</a></div>
</body></html>'''
    path = ROOT / slug / 'index.html'
    path.parent.mkdir(exist_ok=True)
    path.write_text(detail, encoding='utf-8')

(ROOT / 'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+c['url']+'sitemap.xml\n', encoding='utf-8')
locations = [c['url']] + [c['url'] + p['slug'] + '/' for p in pages]
(ROOT / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join('<url><loc>' + e(loc) + '</loc></url>' for loc in locations) + '</urlset>\n', encoding='utf-8')
print('Generated index.html, four service pages, robots.txt, sitemap.xml')
