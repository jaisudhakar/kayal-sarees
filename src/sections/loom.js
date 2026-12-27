// Choose three silks and watch the rows go in. When the last row is beaten down the saree lifts off the loom.
import { $, $$, stage, calm, fit, clamp, lerp, ease, inr } from '../lib/stage.js';
import { mk, clothTile, clothBorder, clothPallu, mix } from '../art/cloth.js';
import { silks } from '../data/silks.js';
import { loomSilks, priceOf } from '../data/catalogue.js';
import { swatch, press } from '../lib/ui.js';
import { add } from '../lib/bag.js';
export function loom() {
  const el = $('#loom'), cv = $('canvas', el), g = cv.getContext('2d'), parts = $('.parts', el), sw = $('.sw', el), names = { body: 'Body', border: 'Border', pallu: 'Pallu' }, pick = { body: 'mayil', border: 'kumkum', pallu: 'kumkum' }; let part = 'body', cloth, p = .34, done = 0, fishSide = 1;
  sw.innerHTML = loomSilks.map(k => swatch(k)).join('');
  const W0 = 900, H0 = 640;
  function make() { const c = mk(W0, H0), q = c.getContext('2d'), t = clothTile(silks[pick.body], 256), b = clothBorder(silks[pick.border], 1116, 180); for (let x = 0; x < W0; x += 170) for (let y = 0; y < H0; y += 170) q.drawImage(t, x, y, 170, 170); q.drawImage(clothPallu(silks[pick.pallu], 760, 1000), 0, 0, W0, H0 * .36); for (const x of [0, W0]) { q.save(); q.translate(x, 0); if (x) q.scale(-1, 1); q.rotate(Math.PI / 2); q.scale(1, -1); for (let y = 0; y < H0; y += 86 * 6.2) q.drawImage(b, y, 0, 86 * 6.2, 86); q.restore(); } cloth = c; }
  const price = () => (priceOf[pick.body] * .55 + priceOf[pick.border] * .2 + priceOf[pick.pallu] * .25);
  function text() { parts.innerHTML = Object.keys(names).map(k => `<button type="button" data-p="${k}" aria-pressed="${k === part}">${names[k]}<span>${silks[pick[k]].name}</span></button>`).join(''); press(sw, b => b.dataset.silk === pick[part]); $('.sum s', el).textContent = inr(price()); $('.sum b', el).textContent = inr(price() * .9); }
  parts.onclick = e => { const b = e.target.closest('button'); if (!b) return; part = b.dataset.p; text(); $(`[data-p=${part}]`, parts).focus({ preventScroll: true }); };
  sw.onclick = e => { const b = e.target.closest('button'); if (!b) return; pick[part] = b.dataset.silk; make(); text(); p = done > 1 ? 0 : p * .35; done = 0; if (calm) { p = 1; paint(0); } };
  $('[data-add]', el).onclick = () => add({ id: 'loom-' + Object.values(pick).join('-'), name: `Woven to order, ${silks[pick.body].name}`, price: Math.round(price() * .9), img: `/art/cards/${pick.body}.webp` }, cv);
  function paint(t) {
    const { W, H, d } = fit(cv, 1.5e6); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); const w = Math.min(W * .72, H * 1.05), x = (W - w) / 2, top = H * .1, base = H * .9, h = base - top, k = h * .8 / H0, B = silks[pick.body], E = silks[pick.border];
    const wood = (x, y, a, b) => { const q = a > b ? g.createLinearGradient(0, y, 0, y + b) : g.createLinearGradient(x, 0, x + a, 0); q.addColorStop(0, '#a56a3c'); q.addColorStop(.4, '#7d4a26'); q.addColorStop(1, '#4b2712'); g.save(); g.shadowColor = 'rgba(50,20,5,.35)'; g.shadowBlur = 18; g.shadowOffsetY = 8; g.fillStyle = q; g.beginPath(); g.roundRect(x, y, a, b, 6); g.fill(); g.restore(); };
    const post = Math.max(16, w * .035); wood(x - post * 2.2, -20, post, H + 40); wood(x + w + post * 1.2, -20, post, H + 40);
    const ch = h * .8, wov = ch * p, fell = base - 24 - wov, beat = done || calm ? 0 : Math.max(0, Math.sin(t * 7.4)) ** 3, reed = Math.max(top + 46, fell - 58 + beat * 50);
    // warp threads, opening for the shuttle
    const n = Math.round(w / 5); g.lineWidth = 1.2; const shed = done || calm ? 0 : Math.sin(t * 3.7) * 7; for (let i = 0; i <= n; i++) { const q = x + i / n * w, edge = i / n < .1 || i / n > .9, s = i % 2 ? shed : -shed; g.strokeStyle = i % 4 === 0 ? mix(edge ? E.edge : B.warp, '#ffffff', .25) : edge ? E.edge : B.warp; g.beginPath(); g.moveTo(q, top - 10); g.lineTo(q + s * .4, reed); g.lineTo(q, fell); g.stroke(); }
    // woven cloth: the newest row is at the top
    if (cloth && done < 1) { g.save(); g.shadowColor = 'rgba(43,7,20,.25)'; g.shadowBlur = 20; g.shadowOffsetY = 10; if (wov > 1) g.drawImage(cloth, 0, H0 * (1 - p), W0, H0 * p, x, fell, w, wov); g.restore(); const s = g.createLinearGradient(0, fell, 0, fell + 40); s.addColorStop(0, 'rgba(255,240,210,.35)'); s.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = s; g.fillRect(x, fell, w, Math.min(40, wov)); }
    wood(x - post * 2.8, top - 26, w + post * 5.6, 24); wood(x - post * 2.8, base - 26, w + post * 5.6, 32); wood(x - post * .9, reed - 9, w + post * 1.8, 17);
    if (!done && !calm) { const c = (t * 1.18) % 2, u = c < 1 ? ease(c) : 1 - ease(c - 1), sx = lerp(x - 20, x + w + 20, u), sy = (reed + fell) / 2 + 3, dir = c < 1 ? 1 : -1; g.strokeStyle = B.zari; g.lineWidth = 2; g.beginPath(); g.moveTo(dir > 0 ? x : x + w, fell); g.lineTo(sx - dir * 24, sy); g.stroke(); g.save(); g.translate(sx, sy); g.scale(dir * 29, 25); g.fillStyle = '#c08a35'; g.beginPath(); g.moveTo(1.35, 0); g.bezierCurveTo(.95, -.56, .2, -.6, -.45, -.25); g.lineTo(-1.28, -.6); g.quadraticCurveTo(-.92, 0, -1.28, .6); g.lineTo(-.45, .25); g.bezierCurveTo(.2, .6, .95, .56, 1.35, 0); g.fill(); g.fillStyle = '#2b0714'; g.beginPath(); g.arc(.66, -.06, .1, 0, 7); g.fill(); g.restore(); }
    // finished: it lifts off in rows and hangs
    if (cloth && done >= 1) { const q = ease(clamp(done - 1)), m = 60, cw = w * lerp(1, .86, q), cy = lerp(fell, top + 10, q); g.save(); for (let i = 0; i < m; i++) { const v = i / m, sway = Math.sin(t * 1.4 + v * 3) * 12 * v * q, sq = 1 - .05 * q * Math.sin(v * 3); if (i === m - 1) { g.shadowColor = 'rgba(43,7,20,.4)'; g.shadowBlur = 30; g.shadowOffsetY = 26; } g.drawImage(cloth, 0, H0 * v, W0, H0 / m + 1, x + (w - cw * sq) / 2 + sway, cy + v * lerp(wov, ch * 1.02, q), cw * sq, ch / m + 1.5); } g.restore(); for (let i = 0; i < 8; i++) { const a = x + (w - cw) / 2 + (i + .5) / 8 * cw, s = g.createLinearGradient(a - cw / 16, 0, a + cw / 16, 0); s.addColorStop(0, `rgba(20,0,10,${.2 * q})`); s.addColorStop(.5, `rgba(255,244,220,${.13 * q})`); s.addColorStop(1, `rgba(20,0,10,${.2 * q})`); g.fillStyle = s; g.fillRect(a - cw / 16, cy, cw / 8, lerp(wov, ch, q)); } }
  }
  make(); text();
  stage(el, { draw(t, dt) { if (calm) { if (!paint.once) { p = 1; paint(0); paint.once = 1; } return; } if (p < 1) p = Math.min(1, p + dt / 9); else done += dt * .8; if (p >= 1 && done < 1) done = Math.max(done, .4); paint(t); } });
}
