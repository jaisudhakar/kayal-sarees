import { $, $$, stage, calm, pointer, phone, onResize, clamp, lerp, ease, img, drag, inr, damp } from '../lib/stage.js';
import { Silk } from '../lib/silk.js';
import { swatch, press } from '../lib/ui.js';
import { silks, heroOrder } from '../data/silks.js';
import { hex } from '../art/cloth.js';
import { priceOf } from '../data/catalogue.js';
import { add } from '../lib/bag.js';
const lum = h => { const [r, g, b] = hex(h); return (r * .3 + g * .59 + b * .11) / 255; };
export function hero() {
  const el = $('#top'), cv = $('.silk', el), A = $('.who .a', el), B = $('.who .b', el), box = $('.sw', el);
  let i = 0, silk, fold = null, auto = 2, timer, wantNext = null; const src = k => `/art/hero/${k}.webp`;
  try { silk = new Silk(cv, { silk: heroOrder[0], tile: .5, border: .2 }); } catch { cv.remove(); }
  box.innerHTML = heroOrder.map((k, n) => swatch(k, !n)).join('');
  const tone = k => { el.style.setProperty('--t', lum(silks[k].warp) > .55 ? '#2b0714' : '#fff'); el.style.backgroundColor = silks[k].warp; };
  const label = () => { const k = heroOrder[i], s = silks[k]; $('.now b', el).textContent = s.name; $('.now span', el).textContent = inr(priceOf[k]); press(box, b => b.dataset.silk === k); if (!fold && (calm || !silk || !A.src.includes('/hero/') || A.src.includes(k))) tone(k); A.alt = `Woman in the ${s.name} saree`; };
  const size = () => { if (!silk) return; const r = el.getBoundingClientRect(), k = Math.min(1.25, Math.min(devicePixelRatio, 1.5), Math.sqrt(1.25e6 / (r.width * r.height))) * (window.__q || 1); silk.size(Math.round(r.width * k), Math.round(r.height * k)); };
  size(); onResize(size);
  async function go(n) {
    n = (n + heroOrder.length) % heroOrder.length; if (fold) { wantNext = n; return; } if (n === i) return; const back = (n < i) !== (Math.abs(n - i) > 4); i = n; label(); const k = heroOrder[n];
    const pic = await img(src(k)); if (heroOrder[i] !== k) return; dispatchEvent(new CustomEvent('silk', { detail: k }));
    if (calm || !silk) { A.src = src(k); silk && (silk.set('A', k), silk.draw(1)); return; }
    B.src = pic ? pic.src : src(k); await B.decode().catch(() => {}); silk.set('B', k); fold = { t: 0, k }; setTimeout(() => tone(k), 420);
  }
  // the photo changes along the same line the cloth folds on
  function clip(f, t) { const h = el.getBoundingClientRect(), r = A.getBoundingClientRect(), pts = []; for (let n = 0; n <= 10; n++) { const y = n / 10, x = (f + Math.sin(y * 2.6 + t * .8) * .05 + (y - .5) * .12) * h.height, py = h.height * (1 - y) - (r.top - h.top), px = x - (r.left - h.left); pts.push(`${px.toFixed(1)}px ${py.toFixed(1)}px`); } B.style.visibility = 'visible'; B.style.clipPath = `polygon(-3000px ${r.height + 900}px,${pts.join(',')},-3000px -900px)`; A.style.clipPath = `polygon(5000px ${r.height + 900}px,${pts.join(',')},5000px -900px)`; }
  let pa = 0; const p = [-2, -2];
  const draw = (t, dt) => {
    const u = silk.u, r = el.getBoundingClientRect(), asp = r.width / r.height, inside = pointer.y > r.top && pointer.y < r.bottom && performance.now() - pointer.seen < 2600;
    const x = (pointer.x - r.left) / r.height, y = 1 - (pointer.y - r.top) / r.height; if (p[0] < -1) { p[0] = x; p[1] = y; } p[0] = damp(p[0], x, 7, dt); p[1] = damp(p[1], y, 7, dt);
    pa = damp(pa, inside ? clamp(.12 + Math.hypot(pointer.vx, pointer.vy) / 90, 0, .55) : 0, 4, dt); u.uP.value = p; u.uPa.value = pa; u.uFishOn.value = 1; silk.swim(dt, asp, inside ? [x, y] : null, .24);
    if (fold) { fold.t = Math.min(1, fold.t + dt / 1.35); const f = lerp(-.32, asp + .32, ease(fold.t)); u.uFold.value = f; u.uFoldA.value = Math.sin(fold.t * Math.PI) ** .5; clip(f, t); if (fold.t === 1) { silk.set('A', fold.k); A.src = B.src; A.style.clipPath = ''; const done = () => { B.style.visibility = 'hidden'; }; A.decode().then(done, done); B.style.clipPath = ''; u.uFold.value = -9; u.uFoldA.value = 0; fold = null; if (wantNext !== null) { const n = wantNext; wantNext = null; go(n); } } }
    silk.draw(t);
  };
  if (silk) { if (calm) { silk.u.uFishOn.value = 1; silk.swim(0, 1.6, null, .24); silk.fish.forEach((f, n) => { f.x = .2 + n * .22; f.y = .3 + n * .37 % .5; f.a = n; }); silk.swim(0, 1.6, null, .24); silk.draw(2); } else stage(el, { draw }); }
  const plan = () => { clearTimeout(timer); if (!calm && auto > 0) timer = setTimeout(async () => { if (document.hidden || scrollY > innerHeight * .5) return plan(); await img(src(heroOrder[(i + 1) % heroOrder.length])); if (auto <= 0) return; auto--; go(i + 1); plan(); }, 6500); };
  const hand = n => { auto = 0; clearTimeout(timer); go(n); };
  box.onclick = e => { const b = e.target.closest('button'); if (b) hand(heroOrder.indexOf(b.dataset.silk)); };
  $$('[data-go]', el).forEach(b => { b.onclick = () => hand(i + +b.dataset.go); });
  drag(el, { end: (v, d) => { if (Math.abs(d) > 40) hand(i + (d < 0 ? 1 : -1)); } });
  $('[data-add]', el).onclick = () => { const k = heroOrder[i]; add({ id: 's-' + k, name: silks[k].name, price: priceOf[k], img: `/art/cards/${k}.webp` }, $('.who', el)); };
  label();
  return { ready: Promise.all([img(src(heroOrder[0])), document.fonts.ready]), start() { plan(); requestIdleCallback ? requestIdleCallback(() => heroOrder.slice(1, 3).forEach(k => img(src(k)))) : 0; } };
}
