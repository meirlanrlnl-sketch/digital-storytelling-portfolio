'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const pad = (value) => String(value).padStart(2, '0');
const weekURL = (week) => 'week.html?week=' + pad(week);
const esc = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (char) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char],
  );
const icon = (name) => '<i aria-hidden="true" data-lucide="' + esc(name) + '"></i>';
const drawIcons = () => window.lucide?.createIcons();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const mediaCache = new Map();

function resourceURL(value, externalOnly = false) {
  if (!value || typeof value !== 'string') return '';
  try {
    const url = new URL(value, externalOnly ? undefined : document.baseURI);
    if (
      /^https?:$/.test(url.protocol) ||
      (!externalOnly && location.protocol === 'file:' && url.protocol === 'file:')
    )
      return url.href;
  } catch {
    /* Invalid or unfinished content entry. */
  }
  return '';
}

function youtubeID(value) {
  const link = resourceURL(value, true);
  if (!link) return '';
  const u = new URL(link);
  const host = u.hostname.replace(/^(www\.|m\.)/, '');
  const id =
    host === 'youtu.be'
      ? u.pathname.slice(1)
      : ['youtube.com', 'youtube-nocookie.com'].includes(host)
        ? u.pathname === '/watch'
          ? u.searchParams.get('v')
          : u.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1]
        : '';
  return /^[a-zA-Z0-9_-]{11}$/.test(id || '') ? id : '';
}

async function checkAsset(path) {
  const url = resourceURL(path);
  if (!url) return false;
  if (location.protocol === 'file:' || new URL(url).origin !== location.origin) return true;
  if (!mediaCache.has(url)) {
    mediaCache.set(
      url,
      (async () => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        try {
          let response = await fetch(url, { method: 'HEAD', signal: controller.signal });
          if ([405, 501].includes(response.status)) {
            response = await fetch(url, {
              headers: { Range: 'bytes=0-0' },
              signal: controller.signal,
            });
            response.body?.cancel();
          }
          return response.ok && !/text\/html/i.test(response.headers.get('Content-Type') || '');
        } catch {
          return false;
        } finally {
          clearTimeout(timer);
        }
      })(),
    );
  }
  return mediaCache.get(url);
}

function watchImages(root = document) {
  $$('img[data-fallback]', root).forEach((img) => {
    const fallback = () => {
      const note = document.createElement('span');
      note.className = 'media-unavailable art-fallback';
      note.textContent = img.dataset.fallback;
      img.replaceWith(note);
    };
    img.addEventListener('error', fallback, { once: true });
    if (img.complete && !img.naturalWidth) fallback();
  });
}

const menu = $('.menu-toggle'),
  nav = $('#site-nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.mast')) setMenu(false);
});
matchMedia('(min-width:721px)').addEventListener('change', () => setMenu(false));
const topButton = $('.to-top'),
  meter = $('.scroll-meter');
function updateScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  meter.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
  topButton.hidden = scrollY < 650;
}
window.addEventListener('scroll', updateScroll, { passive: true });
window.addEventListener('resize', updateScroll);
topButton.addEventListener('click', () => {
  $('#main').setAttribute('tabindex', '-1');
  $('#main').focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
});
updateScroll();

if ($('#still')) {
  const stills = [
    ['opening-still', 'The opening scene', 'A lone traveler looks across a misty mountain range.'],
    ['on-set', 'Behind the lens', 'A vintage motion picture camera beside a notebook on a desk.'],
    [
      'projection',
      'Into the light',
      'A film projector casts a beam of light through a dark theater.',
    ],
  ];
  let current = 0;
  function setStill(offset) {
    current = (current + offset + stills.length) % stills.length;
    const [image, title, alt] = stills[current];
    const photo = $('#still');
    photo.src = 'assets/images/' + image + '.jpg';
    photo.alt = alt;
    if (!reducedMotion.matches && photo.animate)
      photo.animate([{ opacity: 0.5 }, { opacity: 1 }], { duration: 330 });
    $('#still-number').textContent = pad(current + 1) + ' / 03';
    $('#still-title').textContent = title;
    $('#film-index').textContent = pad(current + 1) + '  ▶';
    $('.film-notation.bottom span:last-child').textContent = '◆  EXP. ' + pad(current + 1);
  }
  $('#prev-still').addEventListener('click', () => setStill(-1));
  $('#next-still').addEventListener('click', () => setStill(1));
}

if ($('#skills')) {
  const icons = [
    'clapperboard',
    'pen-line',
    'audio-lines',
    'video',
    'panels-top-left',
    'sparkles',
    'languages',
    'book-open',
  ];
  $('#skills').innerHTML = portfolioData.profile.skills
    .map((skill, i) => '<li>' + icon(icons[i % icons.length]) + esc(skill) + '</li>')
    .join('');
  const profile = portfolioData.profile;
  if (resourceURL(profile.photo)) {
    const photo = new Image();
    photo.alt = profile.photoAlt;
    photo.onload = () => $('#portrait').replaceChildren(photo);
    photo.src = profile.photo;
  }
}
if ($('#journal')) {
  $('#journal').innerHTML = portfolioData.journal
    .map(
      (entry) =>
        '<article><h2>' +
        esc(entry.title) +
        '</h2><p class="' +
        (entry.text ? 'body-copy' : 'meta') +
        '">' +
        esc(entry.text || 'Reflection pending.') +
        '</p></article>',
    )
    .join('');
}
drawIcons();

function animateCards(root) {
  if (reducedMotion.matches || !window.gsap || !window.ScrollTrigger) return;
  root.querySelectorAll('.week-card,.chapter-card').forEach((card) => {
    gsap.fromTo(
      card,
      { y: 12 },
      {
        y: 0,
        duration: 0.45,
        clearProps: 'transform',
        scrollTrigger: { trigger: card, start: 'top 96%', once: true },
      },
    );
  });
}
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  if (!reducedMotion.matches) {
    animateCards(document);
    if ($('.film-stage'))
      gsap.to('.film-tilt', {
        y: 15,
        ease: 'none',
        scrollTrigger: { trigger: '.opening', start: 'top top', end: 'bottom top', scrub: true },
      });
  }
}
$$('.magnetic').forEach((button) => {
  button.addEventListener('pointermove', (e) => {
    if (reducedMotion.matches || e.pointerType !== 'mouse') return;
    const r = button.getBoundingClientRect();
    button.style.transform =
      'translate(' +
      (e.clientX - r.left - r.width / 2) * 0.035 +
      'px,' +
      (e.clientY - r.top - r.height / 2) * 0.08 +
      'px)';
  });
  button.addEventListener('pointerleave', () => button.style.removeProperty('transform'));
});
