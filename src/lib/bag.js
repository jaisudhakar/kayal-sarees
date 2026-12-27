// One bag and one wishlist for the whole page. Kept in this browser only. Nothing can be paid for: this is a demo.
import { $, $$, inr, calm } from './stage.js';
const load = k => { try { return new Map(JSON.parse(localStorage[k]).map(i => [i.id, i])); } catch { return new Map(); } };
const bag = load('kayal-bag'), wish = load('kayal-wish');
const keep = () => { try { localStorage['kayal-bag'] = JSON.stringify([...bag.values()]); localStorage['kayal-wish'] = JSON.stringify([...wish.values()]); } catch {} };
const count = m => [...m.values()].reduce((a, i) => a + (i.n || 1), 0);
export const total = () => [...bag.values()].reduce((a, i) => a + i.price * i.n, 0);
export function add(items, from, note) {
  for (const it of [].concat(items)) { const h = bag.get(it.id); h ? h.n++ : bag.set(it.id, { ...it, n: 1 }); }
  const f = [].concat(items)[0]; fly(from, f.img); render(); say(note || `${f.name} is in your bag`);
}
export function toggleWish(it, btn) { const on = !wish.has(it.id); on ? wish.set(it.id, it) : wish.delete(it.id); render(); say(on ? `${it.name} saved to your wishlist` : `${it.name} removed from your wishlist`); if (on && btn && !calm) btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,1.6,.5,1)' }); }
export const wished = id => wish.has(id);
const say = t => { $('#live').textContent = t; };
// The piece leaves on a gold thread, towed to the bag by a fish.
function fly(from, src) {
  const to = $('#bagBtn'); if (!from || !to) return; const b = to.getBoundingClientRect(); to.classList.remove('bump'); void to.offsetWidth; to.classList.add('bump'); if (calm || !src) return;
  const a = from.getBoundingClientRect(), x0 = a.left + a.width / 2, y0 = a.top + a.height / 2; let x1 = b.left + b.width / 2, y1 = b.top + b.height / 2; if (y1 < 0) y1 = -30;
  const cx = (x0 + x1) / 2 + (x1 > x0 ? -1 : 1) * 160, cy = Math.min(y0, y1) + Math.abs(y0 - y1) * .2, d = `M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`;
  const w = document.createElement('div'); w.className = 'fly'; w.innerHTML = `<svg><path d="${d}" pathLength="1"/></svg><img src="${src}" alt="" style="offset-path:path('${d}')"><i style="offset-path:path('${d}')"><svg viewBox="-1.4 -1 2.9 2"><use href="#kayal"/></svg></i>`; document.body.append(w);
  const E = 'cubic-bezier(.5,0,.3,1)', D = 1050; w.querySelector('path').animate([{ strokeDasharray: '0 1', strokeDashoffset: 0 }, { strokeDasharray: '.55 1', strokeDashoffset: -.2, offset: .55 }, { strokeDasharray: '.01 1', strokeDashoffset: -1 }], { duration: D + 160, easing: E, fill: 'both' });
  w.querySelector('i').animate([{ offsetDistance: '0%' }, { offsetDistance: '100%' }], { duration: D - 120, easing: E, fill: 'both' });
  w.querySelector('img').animate([{ offsetDistance: '0%', transform: 'scale(1) rotate(0)', opacity: 1 }, { offsetDistance: '100%', transform: 'scale(.12) rotate(24deg)', opacity: .5 }], { duration: D, easing: E, fill: 'both' }).onfinish = () => w.remove();
}
function row(it, m) { return `<li><img src="${it.img}" alt="" loading="lazy"><div><b>${it.name}</b><span>${inr(it.price)}</span>${m === bag ? `<div class="qty"><button data-q="-1" data-id="${it.id}" aria-label="One less ${it.name}">−</button><output>${it.n}</output><button data-q="1" data-id="${it.id}" aria-label="One more ${it.name}">+</button></div>` : `<button class="link" data-move="${it.id}">Move to bag</button>`}</div><button class="x" data-rm="${it.id}" aria-label="Remove ${it.name}">×</button></li>`; }
let tab = 'bag';
function render() {
  keep();
  $$('[data-count=bag]').forEach(e => { e.textContent = count(bag) || ''; }); $$('[data-count=wish]').forEach(e => { e.textContent = wish.size || ''; });
  $('#bagBtn').setAttribute('aria-label', `Bag, ${count(bag)} items`); $('#wishBtn').setAttribute('aria-label', `Wishlist, ${wish.size} items`);
  $$('[data-wish]').forEach(b => b.setAttribute('aria-pressed', wish.has(b.dataset.wish)));
  const m = tab === 'bag' ? bag : wish, d = $('#drawer'); $$('[role=tab]', d).forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab));
  $('.items', d).innerHTML = [...m.values()].map(i => row(i, m)).join('') || `<li class="none">${tab === 'bag' ? 'Your bag is empty. Take a silk off the rail and it will show up here.' : 'Nothing saved yet. Tap a heart on any saree to keep it here.'}</li>`;
  $('.sum', d).hidden = tab !== 'bag' || !bag.size; $('.sum b', d).textContent = inr(total());
}
export function initBag() {
  const d = $('#drawer'), open = t => { tab = t; render(); d.showModal(); };
  $('#bagBtn').onclick = () => open('bag'); $('#wishBtn').onclick = () => open('wish');
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) return d.close(); const b = e.target.closest('button'); if (!b) return; if (b.dataset.tab) tab = b.dataset.tab; if (b.dataset.q) { const i = bag.get(b.dataset.id); i.n += +b.dataset.q; if (i.n < 1) bag.delete(i.id); } if (b.dataset.rm) (tab === 'bag' ? bag : wish).delete(b.dataset.rm); if (b.dataset.move) { const i = wish.get(b.dataset.move); wish.delete(i.id); bag.set(i.id, { ...i, n: (bag.get(i.id)?.n || 0) + 1 }); } if (b.dataset.pay) { say('This is a demo. Checkout is not connected.'); $('.note', d).hidden = false; return; } render(); });
  render();
}
