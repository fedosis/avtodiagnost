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
services = ''.join(f'''<article class="service"><div class="service-top"><span class="mono">{i:02}</span></div><h3>{e(s['title'])}</h3><p>{e(s['lead'])}</p><a class="service-link" href="{e(s['slug'])}/">Подробнее {arrow}</a></article>''' for i, s in enumerate(pages, 1))
process = ''.join(f'''<li><span class="step-number mono">0{i+1}</span><h3>{e(s['title'])}</h3><p>{e(s['text'])}</p></li>''' for i, s in enumerate(c['process']))
cases = ''.join(f'''<article class="case" id="{e(s['id'])}"><div class="case-meta"><span class="mono">РАБОТА / {e(s['number'])}</span><span class="system">{e(s['system'])}</span></div><h3>{e(s['car'])}<span class="case-year">{(' / '+e(s['year'])) if s.get('year') else ''}</span></h3><p class="case-title">{e(s['title'])}</p><div class="case-body"><p><span class="field-label">ЗАДАЧА</span>{e(s['problem'])}</p><p class="case-result"><span class="field-label">РЕЗУЛЬТАТ</span>{e(s['result'])}</p></div><details><summary>Что было сделано <span aria-hidden="true">+</span></summary><ul>{''.join('<li>'+e(a)+'</li>' for a in s['actions'])}</ul><p class="case-status">{e(s['status'])}</p></details></article>''' for s in c['cases'])
reviews = ''.join(f'''<article class="review-card"><div class="review-meta"><span>{e(r['author'])}</span><span class="mono">{e(r['date'])}</span></div><p class="review-rating" aria-label="Оценка 5 из 5">5 из 5</p><blockquote><p>{e(r['text'])}</p></blockquote></article>''' for r in c['reviews']['items'])
html = f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#19252b"><title>{e(c['title'])}</title>
<meta name="description" content="{e(c['description'])}"><link rel="canonical" href="{e(c['url'])}">
<meta property="og:type" content="website"><meta property="og:locale" content="ru_RU"><meta property="og:title" content="Автодиагностика в Мурманске"><meta property="og:description" content="Поиск причин неисправностей. Автоэлектрика, кодирование и настройка электронных блоков."><meta property="og:url" content="{e(c['url'])}">
<link rel="stylesheet" href="style.css"><script src="app.js" defer></script>
</head>
<body>
<a class="skip-link" href="#main">Перейти к содержимому</a>
<header class="header"><div class="container header-inner"><a class="brand" href="#top" aria-label="Автодиагностика — начало страницы"><span>Автодиагностика<small>Мурманск · независимый специалист</small></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="navigation" type="button">Меню <span aria-hidden="true">☰</span></button><nav id="navigation" aria-label="Основная навигация"><a href="#services">Услуги</a><a href="#cases">Работы</a><a href="#reviews">Отзывы</a><a href="#contacts">Контакты</a></nav><a class="header-phone" href="{phone}">{e(c['phoneDisplay'])}</a></div></header>
<main id="main">
<section class="hero" id="top" aria-labelledby="hero-title"><div class="container hero-grid"><div class="hero-copy"><p class="eyebrow"><span class="short-line" aria-hidden="true"></span>Диагностика. Электрика. Электроника.</p><h1 id="hero-title">Автодиагностика<br>и автоэлектроника<br><span>в Мурманске</span></h1><p class="hero-lead">{e(c['hero']['lead'])}</p><div class="hero-actions"><a class="button primary" href="{avito}" target="_blank" rel="noopener noreferrer">Написать на Авито {arrow}</a><a class="button outline" href="#services">Направления работы <span aria-hidden="true">↓</span></a></div><a class="hero-review" href="{avito}" target="_blank" rel="noopener noreferrer">Профиль и отзывы на Авито {arrow}</a></div></div><div class="hero-bottom container"><p>Не просто считать ошибку — разобраться, почему она появилась.</p><span class="mono">МУРМАНСК / АВТОЭЛЕКТРОНИКА</span></div></section>
<section class="section" id="services" aria-labelledby="services-title"><div class="container"><div class="section-heading"><p class="eyebrow dark">01 / Направления работы</p><div class="heading-row"><h2 id="services-title">От кода ошибки —<br>к причине неисправности.</h2><p>Проверка цепей и электронных систем, настройка блоков и поддерживаемых штатных функций.</p></div></div><div class="services-grid">{services}</div><p class="section-note">Возможность выполнения работы зависит от модели автомобиля и установленных блоков. Конкретную задачу обсудим до начала работ.</p></div></section>
<section class="process-section section" id="approach" aria-labelledby="approach-title"><div class="container"><div class="section-heading"><p class="eyebrow dark">02 / Подход к диагностике</p><div class="heading-row"><h2 id="approach-title">Сначала проверка.<br>Потом вывод.</h2><p>Диагностическая гипотеза не становится причиной неисправности, пока не подтверждена измерениями и тестами.</p></div></div><ol class="process-grid">{process}</ol><p class="section-note">Не каждую неисправность можно устранить за один визит. Объём дальнейших действий определяется результатами проверки.</p></div></section>
<section class="section cases-section" id="cases" aria-labelledby="cases-title"><div class="container"><div class="section-heading"><p class="eyebrow dark">03 / Примеры выполненных работ</p><div class="heading-row"><h2 id="cases-title">Разные системы.<br>Конкретный результат.</h2><p>Завершённые работы: исходная проблема, проверенные действия и зафиксированный результат.</p></div></div><div class="cases-grid">{cases}</div></div></section>
<section class="review-section" id="reviews" aria-labelledby="reviews-title"><div class="container"><div class="review-head"><div><p class="eyebrow">04 / Отзывы клиентов</p><h2 id="reviews-title">Оценки клиентов<br>с Авито.</h2><p>Четыре отзыва с оценкой 5 из 5 с публичной страницы профиля. На площадке: {e(c['reviews']['profile_summary'])}.</p></div><a class="button outline" href="{avito}" target="_blank" rel="noopener noreferrer">Все отзывы на Авито {arrow}</a></div><div class="reviews-grid">{reviews}</div></div></section>
<section class="section about-section" id="about" aria-labelledby="about-title"><div class="container about-grid"><div><p class="eyebrow dark">05 / О специалисте</p><h2 id="about-title">Разобраться.<br>Не гадать.</h2></div><div><p class="about-lead">{e(c['about'])}</p><div class="about-points"><span>Диагностическое оборудование</span><span>Техническая документация</span><span>Измерения и функциональные тесты</span></div></div></div></section>
<section class="contact-section section" id="contacts" aria-labelledby="contacts-title"><div class="container contact-grid"><div><p class="eyebrow dark">06 / Связаться</p><h2 id="contacts-title">Расскажите,<br>что с автомобилем.</h2><p class="contact-intro">Марка, модель, год выпуска, симптомы и уже выполненные работы помогут предметно обсудить задачу.</p><p class="location"><span aria-hidden="true">↳</span> Мурманск</p></div><div class="contact-card"><p class="field-label">ТЕЛЕФОН ДЛЯ ОБРАЩЕНИЙ</p><a class="contact-phone" href="{phone}">{e(c['phoneDisplay'])}</a><div class="contact-actions"><a class="button primary" href="{avito}" target="_blank" rel="noopener noreferrer">Написать на Авито {arrow}</a><a class="button secondary" href="{telegram}" target="_blank" rel="noopener noreferrer">Написать в Telegram {arrow}</a><a class="button ghost" href="{phone}">Позвонить <span aria-hidden="true">↗</span></a></div><p class="contact-help">Telegram: @fedosis. Вы также можете позвонить или написать на Авито.</p></div></div></section>
</main>
<footer class="footer"><div class="container footer-inner"><div><a href="#top" class="footer-brand">Автодиагностика / Мурманск</a><p>Независимый специалист по диагностике и автоэлектронике.</p></div><a href="{avito}" target="_blank" rel="noopener noreferrer">Профиль на Авито {arrow}</a><a href="{phone}">{e(c['phoneDisplay'])}</a></div></footer>
<div class="mobile-contact" aria-label="Быстрая связь"><a href="{phone}" class="mobile-call">Позвонить</a><a href="{avito}" class="mobile-avito" target="_blank" rel="noopener noreferrer">Написать на Авито {arrow}</a></div>
</body></html>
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
