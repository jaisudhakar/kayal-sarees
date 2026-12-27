// One clock for the whole page. A scene draws only while it is on screen and the tab is open.
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const phone = () => innerWidth < 760;
export const pointer = { x: innerWidth / 2, y: innerHeight / 2, vx: 0, vy: 0, seen: -1e9, fine: matchMedia('(pointer: fine)').matches };
addEventListener('pointermove', e => { pointer.vx += (e.clientX - pointer.x) * .5; pointer.vy += (e.clientY - pointer.y) * .5; pointer.x = e.clientX; pointer.y = e.clientY; pointer.seen = performance.now(); }, { passive: true });

const live = new Set(); let raf = 0, last = 0, late = 0;
export const quality = { k: 1, listeners: new Set() };
function tick(now) {
  const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
  // sharpness gives way before smoothness does
  late = Math.max(0, late + (dt > .026 ? 1 : -.4));
  if (late > 45 && quality.k > .5) { quality.k = Math.max(.5, quality.k * .82); late = 0; quality.listeners.forEach(f => f()); }
  for (const s of [...live]) s.draw(now / 1000, dt);
  pointer.vx *= .86; pointer.vy *= .86;
  raf = live.size ? requestAnimationFrame(tick) : 0;
}
const wake = () => { if (!raf && live.size) { last = performance.now(); raf = requestAnimationFrame(tick); } };
export function stage(el, { draw, prepare, enter, leave, margin = '60px' }) {
  const s = { draw, on: false }; let ready = !prepare;
  const near = new IntersectionObserver(([e]) => { if (e.isIntersecting && !ready) { ready = true; near.disconnect(); Promise.resolve(prepare()).then(() => { s.ok = true; sync(); }); } }, { rootMargin: '90% 0px' });
  if (prepare) near.observe(el); else s.ok = true;
  const sync = () => { if (s.on && s.ok) { if (!live.has(s)) { live.add(s); enter && enter(); } } else if (live.delete(s)) leave && leave(); wake(); };
  new IntersectionObserver(([e]) => { s.on = e.isIntersecting; sync(); }, { rootMargin: margin }).observe(el);
  return s;
}
export const always = draw => { const s = { draw }; live.add(s); wake(); return () => live.delete(s); };
export function fit(cv, max = 2.2e6) {
  const r = cv.getBoundingClientRect(), W = Math.max(1, r.width), H = Math.max(1, r.height);
  let d = Math.min(devicePixelRatio || 1, 2); d = Math.min(d, Math.sqrt(max / (W * H))) * quality.k;
  const w = Math.round(W * d), h = Math.round(H * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  return { W, H, d, w, h };
}
export function onResize(f) { let t; const g = () => { clearTimeout(t); t = setTimeout(f, 120); }; addEventListener('resize', g); quality.listeners.add(f); }
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const mod = (a, n) => ((a % n) + n) % n;
export const wrap = (d, n) => mod(d + n / 2, n) - n / 2;                    // the short way round a loop
const cache = new Map();
export function img(src) { if (!cache.has(src)) cache.set(src, new Promise(ok => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); i.onerror = () => ok(null); i.src = src; })); return cache.get(src); }
// A sideways stroke moves the section, an up or down stroke always scrolls the page.
export function drag(el, { move, end, start, tap }) {
  let id = null, x = 0, y = 0, x0 = 0, y0 = 0, v = 0, t = 0, on = false;
  el.style.touchAction = 'pan-y';
  el.addEventListener('pointerdown', e => { if (e.button) return; id = e.pointerId; x = x0 = e.clientX; y = y0 = e.clientY; v = 0; on = false; t = performance.now(); });
  el.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const d = e.clientX - x; if (!on && Math.abs(e.clientX - x0) > 7 && Math.abs(e.clientX - x0) > Math.abs(e.clientY - y0)) { on = true; el.setPointerCapture(id); start && start(); } if (on) { const n = performance.now(); v = lerp(v, d / Math.max(4, n - t), .4); t = n; move && move(d, e.clientX - x0); } x = e.clientX; });
  const up = e => { if (e.pointerId !== id) return; id = null; if (on) { on = false; el.dataset.dragged = '1'; setTimeout(() => delete el.dataset.dragged, 30); end && end(v * 1000, x - x0); } else if (e.type === 'pointerup' && tap) tap(e); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('click', e => { if (el.dataset.dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
  el.addEventListener('dragstart', e => e.preventDefault());
}
export const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
