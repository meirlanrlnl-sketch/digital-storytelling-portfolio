'use strict';
const buttonLink = (text, href, symbol) =>
  '<a class="button outline" href="' +
  esc(href) +
  '">' +
  (symbol ? icon(symbol) : '') +
  esc(text) +
  '</a>';
const block = (title, body, id = '') =>
  body
    ? '<section class="content-block"' +
      (id ? ' id="' + id + '" tabindex="-1"' : '') +
      '><h2>' +
      esc(title) +
      '</h2>' +
      body +
      '</section>'
    : '';
const paragraph = (text) => (text?.trim() ? '<p class="body-copy">' + esc(text) + '</p>' : '');
const list = (items) =>
  items?.length
    ? '<ul>' + items.map((item) => '<li>' + esc(item) + '</li>').join('') + '</ul>'
    : '';
const tags = (items) =>
  items?.length
    ? '<div class="tags">' +
      items.map((item) => '<span>' + esc(item) + '</span>').join('') +
      '</div>'
    : '';
const unavailable = (title) =>
  '<p class="media-unavailable">' + esc(title || 'Resource') + ' · File unavailable</p>';
const external = (text, url) =>
  '<a class="resource-link" target="_blank" rel="noopener noreferrer" href="' +
  esc(url) +
  '">' +
  esc(text) +
  ' ↗</a>';
const mediaGroups = new Map();

async function documents(files, inlinePreview = false) {
  let available = false;
  const rows = await Promise.all(
    files.map(async (file) => {
      const [hasFile, hasPreview] = await Promise.all([
        checkAsset(file.src),
        checkAsset(file.preview),
      ]);
      available ||= hasFile || hasPreview;
      const type = (file.type || '').toLowerCase();
      const pdf = type === 'pdf' && hasFile ? file.src : hasPreview ? file.preview : '';
      const symbol = ['ppt', 'pptx'].includes(type) ? 'presentation' : 'file-text';
      const title = file.title || 'Document';
      if (inlinePreview && pdf) {
        const url = resourceURL(pdf);
        const download = hasFile
          ? '<a class="resource-link" download href="' + esc(resourceURL(file.src)) +
            '">Скачать ' + esc(type.toUpperCase()) + '</a>'
          : unavailable(title);
        return '<div class="resource"><strong>' + icon(symbol) + esc(title) +
          '</strong><iframe class="pdf" title="' + esc(title) + ' PDF" src="' + esc(url) +
          '"></iframe><div class="file-row">' + download +
          external('Open PDF in a new tab', url) + '</div></div>';
      }
      return (
        '<div class="resource"><div class="file-row"><strong>' +
        icon(symbol) +
        esc(title) +
        '</strong>' +
        (hasFile
          ? '<a class="resource-link" download href="' +
            esc(resourceURL(file.src)) +
            '">Download ' +
            esc(type.toUpperCase() || 'file') +
            '</a>'
          : unavailable(title)) +
        '</div>' +
        (pdf
          ? '<details><summary>Preview PDF</summary><iframe loading="lazy" class="pdf" title="' +
            esc(title) +
            ' PDF preview" data-pdf="' +
            esc(resourceURL(pdf)) +
            '"></iframe>' +
            external('Open PDF in a new tab', resourceURL(pdf)) +
            '</details>'
          : file.preview
            ? unavailable('PDF preview')
            : '') +
        '</div>'
      );
    }),
  );
  return { html: rows.join(''), available };
}
async function players(items, kind) {
  let available = false;
  const rows = await Promise.all(
    items.map(async (item) => {
      const title = item.title || (kind === 'audio' ? 'Audio recording' : 'Video');
      let player;
      if (item.type === 'youtube') {
        const id = youtubeID(item.src);
        if (id)
          player =
            '<iframe loading="lazy" title="' +
            esc(title) +
            '" src="https://www.youtube-nocookie.com/embed/' +
            id +
            '" allow="fullscreen; picture-in-picture" allowfullscreen></iframe>' +
            external('Watch on YouTube', 'https://www.youtube.com/watch?v=' + id);
      } else if (await checkAsset(item.src)) {
        player =
          '<' +
          kind +
          ' controls preload="metadata" ' +
          (kind === 'video' ? 'playsinline ' : '') +
          'aria-label="' +
          esc(title) +
          '" src="' +
          esc(resourceURL(item.src)) +
          '"></' +
          kind +
          '>';
      }
      available ||= Boolean(player);
      return (
        '<figure class="resource"><figcaption>' +
        esc(title) +
        '</figcaption>' +
        (player || unavailable(title)) +
        '</figure>'
      );
    }),
  );
  return { html: rows.join(''), available };
}
async function gallery(images, key) {
  const checked = await Promise.all(
    images.map(async (item) => ({ item, ok: await checkAsset(item.src) })),
  );
  const valid = checked.filter((x) => x.ok).map((x) => x.item);
  mediaGroups.set(key, valid);
  const rows = checked.map(({ item, ok }) => {
    const title = item.title || 'Gallery image';
    const content = ok
      ? '<button class="gallery-item" aria-label="Enlarge ' +
        esc(title) +
        '" data-gallery="' +
        key +
        '" data-index="' +
        valid.indexOf(item) +
        '"><img loading="lazy" src="' +
        esc(resourceURL(item.src)) +
        '" alt="' +
        esc(item.alt || title) +
        '" data-fallback="Image unavailable"></button>'
      : unavailable(title);
    return (
      '<figure class="resource">' + content + '<figcaption>' + esc(title) + '</figcaption></figure>'
    );
  });
  return {
    html: rows.length ? '<div class="media-grid">' + rows.join('') + '</div>' : '',
    available: valid.length > 0,
  };
}
function links(items) {
  return items
    .map((item) => {
      const url = resourceURL(item.url, true);
      return (
        '<p class="resource">' +
        (url
          ? external(item.title || 'Open project website', url)
          : '<span class="media-unavailable">Project link unavailable</span>') +
        '</p>'
      );
    })
    .join('');
}
let dialog, galleryIndex, galleryList;
function displayImage() {
  const item = galleryList[galleryIndex];
  const photo = new Image();
  photo.src = resourceURL(item.src);
  photo.alt = item.alt || item.title || 'Gallery image';
  photo.onerror = () => photo.replaceWith(document.createTextNode('Image unavailable'));
  $('.lightbox-frame', dialog).replaceChildren(photo);
  $('#lightbox-caption').textContent =
    galleryIndex + 1 + ' / ' + galleryList.length + ' · ' + (item.title || photo.alt);
  if (!reducedMotion.matches && photo.animate)
    photo.animate([{ opacity: 0.5 }, { opacity: 1 }], { duration: 220 });
}
function changeImage(step) {
  galleryIndex = (galleryIndex + step + galleryList.length) % galleryList.length;
  displayImage();
}
function openGallery(key, index) {
  galleryList = mediaGroups.get(key);
  galleryIndex = index;
  if (!galleryList?.[index]) return;
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Full-screen image gallery');
    dialog.innerHTML =
      '<div class="lightbox-frame"></div><div class="gallery-controls"><button aria-label="Previous image">' +
      icon('arrow-left') +
      '</button><span id="lightbox-caption" aria-live="polite"></span><button aria-label="Next image">' +
      icon('arrow-right') +
      '</button><button aria-label="Close gallery">' +
      icon('x') +
      '</button></div>';
    document.body.append(dialog);
    const buttons = $$('button', dialog);
    buttons[0].onclick = () => changeImage(-1);
    buttons[1].onclick = () => changeImage(1);
    buttons[2].onclick = () => dialog.close();
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') changeImage(1);
      if (e.key === 'ArrowLeft') changeImage(-1);
    });
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
          dialog.close();
      }
    });
    drawIcons();
  }
  $$('button', dialog)
    .slice(0, 2)
    .forEach((b) => (b.hidden = galleryList.length < 2));
  displayImage();
  dialog.showModal();
}
document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-gallery]');
  if (button) openGallery(button.dataset.gallery, Number(button.dataset.index));
});
function hydrateMedia(root) {
  watchImages(root);
  drawIcons();
  $$('details', root).forEach((details) =>
    details.addEventListener('toggle', () => {
      const frame = $('iframe[data-pdf]', details);
      if (details.open && frame && !frame.hasAttribute('src')) frame.src = frame.dataset.pdf;
    }),
  );
  $$('video,audio', root).forEach((el) => {
    const failed = () => {
      const note = document.createElement('p');
      note.className = 'media-unavailable';
      note.textContent = 'Media unavailable or unsupported by this browser.';
      el.replaceWith(note);
    };
    el.addEventListener('error', failed, { once: true });
    if (el.error) failed();
  });
}

async function renderWeek() {
  const root = $('#week-detail');
  const raw = new URLSearchParams(location.search).get('week') ?? '01';
  const w = /^\d{1,2}$/.test(raw) && portfolioData.weeks.find((item) => item.week === Number(raw));
  if (!w) {
    root.innerHTML =
      '<h1>Week unavailable</h1><p class="lede">Choose a week from the learning journey.</p><div class="actions">' +
      buttonLink('Back to Portfolio', 'portfolio.html', 'arrow-left') +
      '</div>';
    drawIcons();
    return;
  }
  document.title = 'Week ' + pad(w.week) + ' · ' + w.title + ' — Digital Storytelling';
  $('[property="og:title"]').content = document.title;
  $('[name="description"]').content = $('[property="og:description"]').content = w.description;
  const chapter = Math.floor((w.week - 1) / 5);
  const weekNav =
    '<nav class="pager" aria-label="Weekly navigation">' +
    (w.week > 1 ? buttonLink('← Previous Week', weekURL(w.week - 1)) : '') +
    buttonLink('Back to Portfolio', 'portfolio.html', 'layout-grid') +
    (w.week < 15 ? buttonLink('Next Week →', weekURL(w.week + 1)) : '') +
    '</nav>';
  root.innerHTML =
    '<a class="back-link" href="portfolio.html">' +
    icon('arrow-left') +
    ' Learning Journey</a><p class="kicker ruled">Week ' +
    pad(w.week) +
    ' · Chapter ' +
    ['I', 'II', 'III'][chapter] +
    '</p><h1>' +
    esc(w.title) +
    '</h1>' +
    tags([w.category, w.status, w.date].filter(Boolean)) +
    '<figure class="detail-art"><img alt="" src="' +
    esc(resourceURL(w.cover)) +
    '" data-fallback="Cover unavailable"></figure>' +
    block('Project overview', paragraph(w.description)) +
    (w.example
      ? '<p class="notice">Editable example topic. The assignment details are awaiting confirmation.</p>'
      : '') +
    block('Learning objectives', list(w.objectives)) +
    block('Assignment instructions', paragraph(w.assignment)) +
    block('My completed work', paragraph(w.work)) +
    block('Tools and technologies used', tags(w.tools)) +
    '<div id="week-media"></div>' +
    block('Personal reflection', paragraph(w.reflection)) +
    block('Skills developed', tags(w.skills)) +
    '<div id="week-materials"></div>' +
    weekNav;
  watchImages(root);
  drawIcons();
  const [docs, video, sound, photos] = await Promise.all([
    documents(w.files, true),
    players(w.videos, 'video'),
    players(w.audio, 'audio'),
    gallery(w.images, 'week'),
  ]);
  $('#week-media').innerHTML =
    block('Video stories', video.html) +
    block('Audio recordings', sound.html) +
    block('Media gallery', photos.html);
  $('#week-materials').innerHTML =
    block('Downloadable materials', docs.html) + block('Project websites', links(w.externalLinks));
  hydrateMedia($('#week-media'));
  hydrateMedia($('#week-materials'));
}

async function renderFinal() {
  const f = portfolioData.finalProject;
  const [docs, video, boards] = await Promise.all([
    documents(f.files),
    players(f.videos, 'video'),
    gallery(f.storyboard, 'storyboard'),
  ]);
  const actions = [
    ['Watch Final Project', 'screening-room', video.available, 'play'],
    [
      'View Project Documentation',
      'documentation',
      docs.available || Boolean(f.finalScript),
      'file-text',
    ],
    ['Explore Storyboard', 'storyboard', boards.available, 'panels-top-left'],
  ];
  $('#final-actions').innerHTML = actions
    .map(([label, id, enabled, symbol]) =>
      enabled
        ? '<a class="button ' +
          (id === 'screening-room' ? 'gold' : 'outline') +
          '" href="#' +
          id +
          '">' +
          icon(symbol) +
          esc(label) +
          '</a>'
        : '<button class="button" disabled>' + icon(symbol) + esc(label) + '</button>',
    )
    .join('');
  if (video.available) $('#screen-caption').textContent = 'Final project screening';
  const facts = [
    ['Target learners', f.targetLearners],
    ['CEFR level', f.cefr],
    ['Target language', f.targetLanguage],
    ['Selected platform', f.platform],
    ['Team responsibilities', f.responsibilities],
  ];
  $('#final-content').innerHTML =
    block(
      f.title || 'Project overview',
      paragraph(f.description) || (f.title ? '<span class="meta">Project title</span>' : ''),
    ) +
    facts.map(([title, value]) => block(title, paragraph(value))).join('') +
    block('Learning objectives', list(f.objectives)) +
    block('Project video', video.html, 'screening-room') +
    block(
      'Project documentation',
      (f.finalScript ? '<h3>Final script</h3>' + paragraph(f.finalScript) : '') + docs.html,
      'documentation',
    ) +
    block('Storyboard', boards.html, 'storyboard') +
    block('Interactive project', links(f.externalLinks)) +
    block('Final reflection', paragraph(f.reflection));
  const watch = $('a[href="#screening-room"]');
  watch?.addEventListener('click', () =>
    $('#screening-room video')
      ?.play()
      .catch(() => {}),
  );
  hydrateMedia($('#final-content'));
}
if ($('#week-detail')) renderWeek();
if ($('#final-content')) renderFinal();
