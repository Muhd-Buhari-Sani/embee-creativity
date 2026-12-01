// EmBee Creativity · motion layer. No libraries, ~3KB gzipped.
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ── Loader (once per visit) ── */
const loader = $('#loader');
let started = false;
function startReveals() {
  if (started) return;
  started = true;
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  $$('[data-reveal]').forEach((el) => io.observe(el));
}
function endLoader() {
  try { sessionStorage.setItem('ec-seen', '1'); } catch (e) {}
  if (!root.classList.contains('has-loader') || !loader) { startReveals(); return; }
  loader.classList.add('is-out');
  setTimeout(() => { root.classList.remove('has-loader'); loader.remove(); }, reduce ? 0 : 900);
  setTimeout(startReveals, reduce ? 0 : 350);
}
if (root.classList.contains('has-loader')) {
  const t0 = performance.now();
  const min = reduce ? 0 : 1500;
  const go = () => setTimeout(endLoader, Math.max(0, min - (performance.now() - t0)));
  document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true });
} else {
  startReveals();
}

/* ── Header state + floating WhatsApp ── */
const header = $('#header');
const fab = $('#fab');
let lastY = scrollY;
function onScroll() {
  const y = scrollY;
  header?.classList.toggle('scrolled', y > 24);
  fab?.classList.toggle('compact', y > 240 && y > lastY - 2);
  if (y < 240 || y < lastY - 8) fab?.classList.remove('compact');
  lastY = y;
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ── Menu ── */
const menuBtn = $('#menuBtn');
const menu = $('#menu');
function setMenu(open) {
  root.classList.toggle('nav-open', open);
  menuBtn?.setAttribute('aria-expanded', String(open));
  menuBtn?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu?.setAttribute('aria-hidden', String(!open));
}
menuBtn?.addEventListener('click', () => setMenu(!root.classList.contains('nav-open')));
$$('a', menu || document.createElement('div')).forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
matchMedia('(min-width: 900px)').addEventListener('change', (m) => m.matches && setMenu(false));

/* ── Button ripple + magnetic (desktop) ── */
document.addEventListener('pointerdown', (e) => {
  const b = e.target.closest?.('.btn');
  if (!b || reduce) return;
  const r = b.getBoundingClientRect();
  const s = document.createElement('span');
  s.className = 'ripple';
  s.style.left = e.clientX - r.left + 'px';
  s.style.top = e.clientY - r.top + 'px';
  b.appendChild(s);
  setTimeout(() => s.remove(), 750);
});
if (fine && !reduce) {
  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    el.addEventListener('pointerleave', () => (el.style.transform = ''));
  });
}

/* ── Parallax ── */
const par = $$('[data-parallax]');
if (par.length && !reduce) {
  let tick = false;
  const run = () => {
    tick = false;
    const vh = innerHeight;
    par.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const k = parseFloat(el.dataset.parallax) || 0.1;
      el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - vh / 2) * -k).toFixed(1)}px, 0)`;
    });
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  run();
}

/* ── Hero 3D scene: scroll + pointer driven ── */
const scene = $('.scene');
if (scene && !reduce) {
  const hero = scene.closest('.hero');
  let tx = 0, ty = 0, cx = 0, cy = 0, visible = true, raf = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); }).observe(hero);
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const r = hero.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; });
  // touch: gentle tilt by dragging
  let drag = null;
  scene.addEventListener('touchstart', (e) => { drag = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
  scene.addEventListener('touchmove', (e) => {
    if (!drag) return;
    tx = Math.max(-1.4, Math.min(1.4, (e.touches[0].clientX - drag.x) / 90));
    ty = Math.max(-1, Math.min(1, (e.touches[0].clientY - drag.y) / 120));
  }, { passive: true });
  scene.addEventListener('touchend', () => { drag = null; tx = 0; ty = 0; }, { passive: true });
  function loop() {
    raf = 0;
    if (!visible) return;
    const sp = Math.min(1, scrollY / (innerHeight * 0.9));
    cx += (tx - cx) * 0.07;
    cy += (ty - cy) * 0.07;
    const ry = -22 + cx * 16 + sp * 38;
    const rx = 12 - cy * 10 - sp * 8;
    scene.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    scene.style.setProperty('--rx', rx.toFixed(2) + 'deg');
    raf = requestAnimationFrame(loop);
  }
  loop();
}

/* ── Hero entrance: staggered words ── */
$$('[data-stagger]').forEach((el) => $$(':scope > *', el).forEach((c, i) => c.style.setProperty('--d', i * 110)));

/* ── Price list: scrollspy tabs ── */
const tabs = $('.tabs');
if (tabs) {
  const links = $$('.tab', tabs);
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const setOn = (id) => {
    links.forEach((a) => a.classList.toggle('on', a === map.get(id)));
    const a = map.get(id);
    if (a) tabs.scrollTo({ left: a.offsetLeft - tabs.clientWidth / 2 + a.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
  };
  const spy = new IntersectionObserver(
    (en) => en.forEach((e) => e.isIntersecting && setOn(e.target.id)),
    { rootMargin: '-30% 0px -60% 0px' }
  );
  $$('.cat').forEach((c) => spy.observe(c));
  links.forEach((a) => a.addEventListener('click', () => setOn(a.getAttribute('href').slice(1))));
}

/* ── Lightbox ── */
const lb = $('#lb');
if (lb) {
  const img = $('img', lb);
  document.addEventListener('click', (e) => {
    const b = e.target.closest?.('.shot[data-full]');
    if (b) { img.src = b.dataset.full; img.alt = b.dataset.alt || ''; lb.showModal(); return; }
    if (e.target === lb || e.target === img || e.target.closest?.('#lb .x')) lb.close();
  });
}
