// Small things every section uses: headings that rise, swatches, the needle cursor, the nav thread.
import { $, $$, always, calm, clamp, pointer } from './stage.js';
import { silks } from '../data/silks.js';
export const swatch = (id, on) => `<button type="button" data-silk="${id}" aria-pressed="${!!on}" aria-label="${silks[id].name}" title="${silks[id].name}" style="--a:${silks[id].warp};--b:${silks[id].edge}"></button>`;
export const press = (box, on) => $$('button', box).forEach(b => b.setAttribute('aria-pressed', on(b)));
export function headings() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .3 });
  $$('h2').forEach(h => { const t = h.textContent; h.innerHTML = t.split(' ').map((w, i) => `<span class="rise" style="--i:${i}"><i>${w}</i></span>`).join(' '); io.observe(h); });
  // if a heading is reached by a jump link, never leave it hidden
  addEventListener('hashchange', () => $$('h2').forEach(h => { const r = h.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) h.classList.add('in'); }));
}
export function nav() {
  const n = $('#nav'), th = $('.thread', n); let last = scrollY, busy = 0; const links = $$('#nav li a'), secs = links.map(a => $(a.getAttribute('href')));
  const upd = () => { busy = 0; const y = scrollY, max = document.documentElement.scrollHeight - innerHeight; th.style.setProperty('--p', clamp(y / max).toFixed(4)); if (Math.abs(y - last) > 6) { n.classList.toggle('up', y > last && y > innerHeight * .5); last = y; }
    const at = secs.findIndex(s => { const r = s.getBoundingClientRect(); return r.top < innerHeight * .5 && r.bottom > innerHeight * .5; }); links.forEach((a, i) => i === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  addEventListener('scroll', () => { busy ||= requestAnimationFrame(upd); }, { passive: true }); upd();
  const m = $('#menu'); $('#menuBtn').onclick = () => m.showModal(); m.addEventListener('click', e => { if (e.target.closest('a,[data-close]')) m.close(); });
}
// A needle follows the pointer and pulls a gold thread that settles behind it.
export function needle() {
  if (calm || !pointer.fine) return;
  const cv = document.createElement('canvas'); cv.id = 'needle'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv); const g = cv.getContext('2d');
  const N = 26, P = Array.from({ length: N }, () => ({ x: -99, y: -99 })); let a = 1, clean = true, d = 1; const size = () => { d = Math.min(2, devicePixelRatio); cv.width = innerWidth * d; cv.height = innerHeight * d; }; size(); addEventListener('resize', size);
  always((t, dt) => {
    const idle = performance.now() - pointer.seen; a += ((idle < 260 ? 1 : 0) - a) * Math.min(1, dt * 5);
    if (P[0].x < -50) P.forEach(p => { p.x = pointer.x; p.y = pointer.y; });
    P[0].x = pointer.x; P[0].y = pointer.y; for (let i = 1; i < N; i++) { const p = P[i], q = P[i - 1], dx = p.x - q.x, dy = p.y - q.y + .5, l = Math.hypot(dx, dy) || 1, m = 6.5; if (l > m) { p.x = q.x + dx / l * m; p.y = q.y + dy / l * m; } else p.y += 26 * dt; }
    if (a < .02) { if (!clean) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); clean = true; } return; }
    clean = false; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight); g.globalAlpha = a; g.lineCap = g.lineJoin = 'round';
    g.beginPath(); g.moveTo(P[0].x, P[0].y); for (let i = 1; i < N - 1; i++) g.quadraticCurveTo(P[i].x, P[i].y, (P[i].x + P[i + 1].x) / 2, (P[i].y + P[i + 1].y) / 2); g.strokeStyle = 'rgba(90,50,8,.45)'; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = '#e9bf62'; g.lineWidth = 1.5; g.stroke(); g.globalAlpha = 1;
  });
}
