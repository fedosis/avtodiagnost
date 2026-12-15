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

const form = document.querySelector('#callback-form');
if (form) {
  const status = form.querySelector('.form-status');
  const specialist = '+79633588255';
  const telegram = 'https://t.me/fedosis';
  form.addEventListener('submit', event => {
    event.preventDefault();
    const task = String(new FormData(form).get('task') || '').trim();
    const phone = String(new FormData(form).get('phone') || '').trim();
    if (!task || !phone) return;
    const text = `Заявка на перезвон\nТелефон: ${phone}\nЗадача: ${task}`;
    const channel = event.submitter && event.submitter.getAttribute('data-channel');
    if (channel === 'telegram') {
      window.open(telegram + '?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
      if (status) {
        status.hidden = false;
        status.textContent = 'Если Telegram не открылся — отправьте SMS или позвоните.';
      }
      return;
    }
    const encoded = encodeURIComponent(text);
    const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    const sms = ios ? `sms:${specialist}&body=${encoded}` : `sms:${specialist}?body=${encoded}`;
    window.location.href = sms;
    if (status) {
      status.hidden = false;
      status.textContent = 'Откройте SMS и нажмите отправить. С компьютера SMS может не открыться — тогда позвоните или напишите на Авито.';
    }
  });
}
