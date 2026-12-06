'use strict';
const roman = ['I', 'II', 'III'];
const catalogue = portfolioData.weeks;
const stats = [
  [catalogue.length, 'Learning Weeks'],
  ['Digital Storytelling', 'Course'],
  ['Creative Projects', 'Collection'],
  [1, 'Final Portfolio'],
];
$('#stats').innerHTML = stats
  .map(
    ([value, label]) =>
      '<div class="stat"><b>' + esc(value) + '</b><span>' + label + '</span></div>',
  )
  .join('');
$('#week-track').innerHTML = catalogue
  .map((w) => {
    const state = /^(submitted|complete|completed|assessed)$/i.test(w.status)
      ? 'submitted'
      : /^(draft|in progress)$/i.test(w.status)
        ? 'draft'
        : 'pending';
    const label = 'Week ' + pad(w.week) + ' · ' + w.title + ' · ' + w.status;
    return (
      '<a class="track-' +
      state +
      '" href="' +
      weekURL(w.week) +
      '" title="' +
      esc(label) +
      '" aria-label="' +
      esc(label) +
      '">' +
      pad(w.week) +
      '</a>'
    );
  })
  .join('');
if (!reducedMotion.matches && window.gsap) {
  gsap.fromTo(
    '.week-track a',
    { y: 4 },
    { y: 0, duration: 0.28, stagger: 0.025, clearProps: 'transform' },
  );
}
const categories = [
  'All Works',
  ...new Set([...portfolioData.categories, ...catalogue.map((w) => w.category)]),
];
let activeCategory = categories[0],
  mode = 'grid',
  revision = 0;
const weeksRoot = $('#weeks'),
  search = $('#search');
$('#filters').innerHTML = categories
  .map((category, i) => '<button aria-pressed="' + (i === 0) + '">' + esc(category) + '</button>')
  .join('');

async function fileTypes(w) {
  const entries = [
    ...w.files.map((f) => [f, f.type || 'Document']),
    ...w.videos.map((f) => [f, f.type === 'youtube' ? 'YouTube' : 'MP4']),
    ...w.audio.map((f) => [f, 'Audio']),
    ...w.images.map((f) => [f, 'Image']),
  ];
  const types = await Promise.all(
    entries.map(async ([entry, type]) => {
      const present = entry.type === 'youtube' ? youtubeID(entry.src) : await checkAsset(entry.src);
      return present ? type.toUpperCase() : '';
    }),
  );
  if (w.externalLinks.some((link) => resourceURL(link.url, true))) types.push('LINK');
  return [...new Set(types.filter(Boolean))].join(' · ') || 'No files added';
}

function matches(w, query) {
  if (activeCategory !== 'All Works' && w.category !== activeCategory) return false;
  const number = query.match(/^(?:week\s*)?0*(\d+)$/);
  if (number) return Number(number[1]) === w.week;
  const chapter = portfolioData.chapters[Math.floor((w.week - 1) / 5)];
  const keywords = [
    w.title,
    w.description,
    w.category,
    w.status,
    w.date,
    w.assignment,
    w.work,
    w.reflection,
    chapter,
    ...w.skills,
    ...w.tools,
    ...w.objectives,
    ...w.files.map((f) => f.title),
  ]
    .join(' ')
    .toLowerCase();
  return query.split(/\s+/).every((word) => keywords.includes(word));
}
function card(w) {
  return (
    '<a class="week-card" href="' +
    weekURL(w.week) +
    '"><div class="card-art"><img loading="lazy" src="' +
    esc(resourceURL(w.cover)) +
    '" alt="" data-fallback="Cover unavailable"><span class="week-label">Week ' +
    pad(w.week) +
    '</span></div><div class="card-copy"><span class="chip">' +
    esc(w.category) +
    '</span><h3>' +
    esc(w.title) +
    '</h3><p>' +
    esc(w.description) +
    '</p><p class="card-status">' +
    (w.example ? 'Example topic · ' : '') +
    esc(w.status) +
    '</p><span class="file-types" data-week="' +
    w.week +
    '">No files added</span><span class="card-link">View Project ' +
    icon('arrow-right') +
    '</span></div></a>'
  );
}
function renderCatalogue() {
  const currentRevision = ++revision;
  const shown = catalogue.filter((w) => matches(w, search.value.trim().toLowerCase()));
  if (window.ScrollTrigger)
    ScrollTrigger.getAll()
      .filter((t) => weeksRoot.contains(t.trigger))
      .forEach((t) => t.kill());
  $('#results').textContent = shown.length + ' of ' + catalogue.length + ' weeks shown';
  weeksRoot.classList.toggle('timeline', mode === 'timeline');
  weeksRoot.innerHTML =
    portfolioData.chapters
      .map((title, i) => {
        const group = shown.filter((w) => Math.floor((w.week - 1) / 5) === i);
        if (!group.length) return '';
        return (
          '<section class="group" id="chapter-' +
          (i + 1) +
          '"><p class="kicker ruled">Chapter ' +
          roman[i] +
          ' · Weeks ' +
          pad(i * 5 + 1) +
          '–' +
          pad(i * 5 + 5) +
          '</p><h2>' +
          esc(title) +
          '</h2><div class="week-grid">' +
          group.map(card).join('') +
          '</div></section>'
        );
      })
      .join('') ||
    '<div class="empty"><p>No weeks match your search and filters.</p><button class="button outline" id="clear-search">Clear search and filters</button></div>';
  shown.forEach(async (w) => {
    const types = await fileTypes(w);
    if (revision === currentRevision) $('[data-week="' + w.week + '"]').textContent = types;
  });
  $('#clear-search')?.addEventListener('click', () => {
    search.value = '';
    selectCategory('All Works');
    search.focus();
  });
  drawIcons();
  watchImages(weeksRoot);
  animateCards(weeksRoot);
}
function selectCategory(category) {
  activeCategory = category;
  $$('#filters button').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.textContent === category)),
  );
  renderCatalogue();
}
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) selectCategory(b.textContent);
});
search.addEventListener('input', renderCatalogue);
['grid', 'timeline'].forEach((view) =>
  $('#' + view + '-mode').addEventListener('click', () => {
    mode = view;
    ['grid', 'timeline'].forEach((v) =>
      $('#' + v + '-mode').setAttribute('aria-pressed', String(v === view)),
    );
    renderCatalogue();
  }),
);
renderCatalogue();
if (/^#chapter-[123]$/.test(location.hash))
  requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
