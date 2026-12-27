// One full saree unrolls across the screen as you scroll. The roll gets thinner while the cloth gets longer.
import { $, $$, stage, calm, fit, clamp, damp, lerp, phone } from '../lib/stage.js';
import { mk, clothTile, clothBorder, clothPallu } from '../art/cloth.js';
import { silks } from '../data/silks.js';
export function yards() {
  const el = $('#yards'), cv = $('canvas', el), g = cv.getContext('2d'), li = $$('li', el), out = $('output', el); let id = 'mayil', strip, p = 0;
  // the whole saree, flat: 5.5 m long, 1.2 m tall
  const make = () => { const H = 300, L = Math.round(H * 5.5 / 1.2 * 1.55), s = silks[id], c = mk(L, H), q = c.getContext('2d'), t = clothTile(s, 256), b = clothBorder(s, 1116, 180), P = Math.round(L * .2), bh = 42; for (let x = 0; x < L; x += 118) for (let y = 0; y < H; y += 118) q.drawImage(t, x, y, 118, 118); q.drawImage(clothPallu(s, 700, 1000), L - P, 0, P, H); for (let x = 0; x < L; x += bh * 6.2) { q.drawImage(b, x, H - bh, bh * 6.2, bh); q.save(); q.translate(x, bh * .55); q.scale(1, -1); q.drawImage(b, 0, 0, bh * 6.2, bh * .55); q.restore(); } strip = c; };
  function paint(t) {
    const { W, H, d } = fit(cv, 1.8e6); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); const h = Math.min(H * .4, phone() ? 270 : 420), y0 = H * (phone() ? .47 : .52) - h / 2 + 14, k = h / strip.height, L = strip.width * k;
    const shown = p * L, R = lerp(h * .27, h * .035, p), lead = Math.min(W * .72, 30 + shown), off = shown - lead, step = Math.max(3, W / 300);           // `lead` is where the roll sits
    g.save(); g.shadowColor = 'rgba(43,7,20,.28)'; g.shadowBlur = 34; g.shadowOffsetY = 24; g.fillStyle = silks[id].warp; g.fillRect(-60, y0 + 10, lead + 60, h - 18); g.restore();
    const lift = 1 - p * .15; for (let x = 0; x < lead + step; x += step) { const s = (x + off) / k; if (s < 0) continue; const w = Math.sin(x * .011 - t * 1.5) * 6 + Math.sin(x * .023 + t * .9) * 3.4, sl = Math.cos(x * .011 - t * 1.5) * .6 + Math.cos(x * .023 + t * .9) * .6; g.drawImage(strip, Math.min(strip.width - 2, s), 0, step / k + 1, strip.height, x, y0 + w * lift, step + .7, h); if (sl > .05) { g.fillStyle = `rgba(20,0,10,${(sl * .19).toFixed(3)})`; g.fillRect(x, y0 + w * lift, step + .7, h); } else if (sl < -.2) { g.fillStyle = `rgba(255,244,220,${(-sl * .13).toFixed(3)})`; g.fillRect(x, y0 + w * lift, step + .7, h); } }
    if (p < .995) { const n = 34, cx = lead + R * .72, top = y0 - 9; g.save(); g.shadowColor = 'rgba(43,7,20,.4)'; g.shadowBlur = 26; g.shadowOffsetX = 12; g.shadowOffsetY = 16; g.fillStyle = silks[id].edge; g.fillRect(cx - R, top + 6, R * 2, h + 6); g.restore();
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI, x = cx - Math.cos(a) * R, w = Math.sin(a) * Math.PI / n * R + 1, s = clamp((shown + a * R) / k, 0, strip.width - 4); g.drawImage(strip, s, 0, Math.max(1, Math.PI * R / n / k), strip.height, x, top, w, h + 18); const l = Math.sin(a) * .95 - .25 + (a < 1.3 ? .1 : -.12); g.fillStyle = l > .5 ? `rgba(255,244,220,${((l - .5) * .7).toFixed(3)})` : `rgba(16,0,8,${((.5 - l) * .72).toFixed(3)})`; g.fillRect(x, top, w, h + 18); }
      g.fillStyle = '#6d3a1e'; g.beginPath(); g.ellipse(cx, top + 1, R * .98, R * .16 + 2, 0, 0, 7); g.fill(); g.strokeStyle = silks[id].warp; g.lineWidth = 1.4; for (let r = R * .9; r > 6; r -= 6) { g.beginPath(); g.ellipse(cx, top + 1, r, r * .16, 0, 0, 7); g.stroke(); } }
    out.textContent = (p * 5.5).toFixed(1); const at = p < .42 ? 0 : p < .78 ? 1 : 2; li.forEach((x, n) => x.classList.toggle('on', n === at));
  }
  addEventListener('silk', e => { id = e.detail; if (strip) make(); });
  const want = () => { const r = el.getBoundingClientRect(); return clamp((-r.top + innerHeight * .28) / (r.height - innerHeight * .95), .02, 1); };
  stage(el, { prepare: make, draw: (t, dt) => { if (calm) { if (p !== 1) { p = 1; paint(0); li.forEach(x => x.classList.add('on')); } return; } p = damp(p, want(), 7, dt); paint(t); } });
}
