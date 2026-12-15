'use strict';
const button = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (button && navigation) {
  document.documentElement.classList.add('js');
  const closeMenu = () => {
    navigation.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
  };
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      button.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.header')) closeMenu();
  });
  window.matchMedia('(min-width: 921px)').addEventListener('change', closeMenu);
}

const CALLBACK_HOOK = 'https://ntfy.sh/avtodiagnost-df0f7b4007bac96626e5c1c8fee86e10';
const form = document.querySelector('#callback-form');
if (form) {
  const status = form.querySelector('.form-status');
  const specialist = '+79633588255';
  const telegram = 'https://t.me/fedosis';
  const setStatus = message => {
    if (!status) return;
    status.hidden = false;
    status.textContent = message;
  };
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const task = String(new FormData(form).get('task') || '').trim();
    const phone = String(new FormData(form).get('phone') || '').trim();
    if (!task || !phone) return;
    const text = `Заявка на перезвон\nТелефон: ${phone}\nЗадача: ${task}`;
    const channel = event.submitter && event.submitter.getAttribute('data-channel');
    if (channel === 'telegram') {
      window.open(telegram + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
      setStatus('Если Telegram не открылся — отправьте SMS или позвоните.');
      return;
    }
    if (channel !== 'sms' && CALLBACK_HOOK) {
      try {
        const res = await fetch(CALLBACK_HOOK, {
          method: 'POST',
          headers: {'Title': 'Заявка на перезвон', 'Content-Type': 'text/plain; charset=utf-8'},
          body: text
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus('Заявка отправлена. Перезвоним на указанный номер.');
        form.reset();
        return;
      } catch (err) {
        setStatus('Не удалось отправить на сервер. Можно SMS, звонок или Авито.');
        return;
      }
    }
    const encoded = encodeURIComponent(text);
    const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    const sms = ios ? `sms:${specialist}&body=${encoded}` : `sms:${specialist}?body=${encoded}`;
    window.location.href = sms;
    setStatus('Откройте SMS и нажмите отправить. С компьютера SMS может не открыться — тогда позвоните или напишите на Авито.');
  });
}

(function motion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  const viewOk = window.CSS && CSS.supports('animation-timeline: view()');
  if (viewOk) {
    root.classList.add('motion-view');
    return;
  }
  const nodes = document.querySelectorAll('.service-band h2, .service-copy li, .review-card, .contact-card, .review-head');
  if (!nodes.length || !('IntersectionObserver' in window)) return;
  root.classList.add('motion-io');
  const io = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, {threshold: 0.18, rootMargin: '0px 0px -12% 0px'});
  nodes.forEach(node => node.classList.add('reveal'));
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      nodes.forEach(node => io.observe(node));
    });
  });
})();
