import { $, $$, stage, calm, damp, drag, inr, clamp, phone } from '../lib/stage.js';
import { sarees as all, kinds, colours, priceBands } from '../data/catalogue.js';
import { silks } from '../data/silks.js';
import { press } from '../lib/ui.js';
import { add, toggleWish, wished } from '../lib/bag.js';
export function sareesSection() {
  const el = $('#sarees'), arc = $('.arc', el), f = $('form', el), tabs = $('.tabs', el), out = $('output', el), heart = $('[data-wish]', el); let kind = 'All', list = [], x = 0, to = 0, at = -1;
  tabs.innerHTML = kinds.map(k => `<button type="button" aria-pressed="${k === 'All'}">${k}</button>`).join(''); f.colour.innerHTML = colours.map(c => `<option>${c}</option>`).join(''); f.price.innerHTML = priceBands.map((p, i) => `<option value="${i}">${p[0]}</option>`).join('');
  arc.innerHTML = all.map((s, n) => `<button type="button" class="card" data-n="${n}" tabindex="-1" aria-label="${s.name}" style="--c:${silks[s.silk].warp}"><img src="${s.img}" alt="" loading="lazy" width="600" height="800"></button>`).join('') + '<div class="none" hidden><p>No saree matches all three choices.</p><button class="link" type="button">Show every saree</button></div>';
  const cards = $$('.card', arc), none = $('.none', arc), pos = cards.map(() => ({ x: 0, y: 700, o: 0 }));
  const cap = () => { const n = clamp(Math.round(x), 0, Math.max(0, list.length - 1)); if (n === at) return; at = n; const s = all[list[n]]; $('.cap', el).style.visibility = s ? '' : 'hidden'; if (!s) return; $('.mid b', el).textContent = s.name; $('.mid span', el).textContent = `${s.kind}, ${inr(s.price)}`; heart.dataset.wish = s.id; heart.setAttribute('aria-pressed', wished(s.id)); cards.forEach((c, k) => { c.tabIndex = k === list[n] ? 0 : -1; }); };
  const filter = () => { const [, lo, hi] = priceBands[f.price.value], col = f.colour.value; list = all.map((s, n) => n).filter(n => { const s = all[n]; return (kind === 'All' || s.kind === kind) && (col === colours[0] || s.colour === col) && s.price >= lo && s.price < hi; }); to = Math.min(2, Math.max(0, Math.floor((list.length - 1) / 2))); if (list.length === all.length) to = 3; at = -1; out.textContent = list.length === 1 ? '1 saree' : `${list.length} sarees`; none.hidden = !!list.length; if (calm) { x = to; paint(1); } cap(); };
  function paint(dt) {
    const step = phone() ? 15.5 : 11.2, R = arc.clientHeight * (phone() ? 3.1 : 3.5);
    cards.forEach((c, n) => { const k = list.indexOf(n), d = k - x, q = pos[n], on = k >= 0 && Math.abs(d) < 7; const a = clamp(d, -8, 8) * step * Math.PI / 180, tx = Math.sin(a) * R, ty = k < 0 ? 760 : (1 - Math.cos(a)) * R; q.x = calm ? tx : damp(q.x, tx, k < 0 ? 3 : 14, dt); q.y = calm ? ty : damp(q.y, ty, k < 0 ? 4 : 11, dt); q.o = on ? 1 : damp(q.o, 0, 7, dt); const s = 1 + .07 * Math.max(0, 1 - Math.abs(d)); c.style.visibility = q.o < .03 ? 'hidden' : ''; c.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px) rotate(${(clamp(d, -8, 8) * step * .78).toFixed(2)}deg) scale(${s.toFixed(3)})`; c.style.zIndex = 50 - Math.round(Math.abs(d) * 2); c.style.opacity = q.o.toFixed(2); });
  }
  const go = n => { to = clamp(n, 0, list.length - 1); if (calm) { x = to; cap(); paint(1); } };
  tabs.onclick = e => { const b = e.target.closest('button'); if (!b) return; kind = b.textContent; press(tabs, k => k === b); filter(); }; f.onchange = filter; f.onsubmit = e => e.preventDefault();
  $('button', none).onclick = () => { kind = 'All'; f.reset(); press(tabs, b => b.textContent === 'All'); filter(); };
  $$('[data-go]', el).forEach(b => { b.onclick = () => go(Math.round(to) + +b.dataset.go); });
  arc.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(Math.round(to) + d); cards[list[Math.round(to)]].tabIndex = 0; cards[list[Math.round(to)]].focus({ preventScroll: true }); } });
  const buy = from => { const s = all[list[at]]; s && add(s, from); };
  drag(arc, { move: d => { to = clamp(to - d / (arc.clientHeight * .62), -.4, list.length - .6); }, end: v => go(Math.round(to - v / 1400)), tap: e => { const c = document.elementFromPoint(e.clientX, e.clientY)?.closest('.card'); if (c) go(list.indexOf(+c.dataset.n)); } });
  arc.addEventListener('click', e => { const c = e.target.closest('.card'); if (c && e.detail === 0) go(list.indexOf(+c.dataset.n)); });
  $('[data-add]', el).onclick = () => buy(cards[list[at]]); heart.onclick = () => toggleWish(all[list[at]], heart);
  filter(); x = to; stage(el, { draw: (t, dt) => { if (calm) return; x = damp(x, to, 8, dt); cap(); paint(dt); } });
}
