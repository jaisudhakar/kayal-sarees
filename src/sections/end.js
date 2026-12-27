import { $, stage, calm, damp, onResize, clamp, phone } from '../lib/stage.js';
import { Silk } from '../lib/silk.js';
import { letters, wordWidth } from '../data/logo.js';
export function end() {
  const el = $('#end'), cv = $('canvas', el); let s, rev = 0, b = .9, last = 'kumkum'; el.style.background = 'linear-gradient(#fff 0,#6d0a24 30%)';
  addEventListener('silk', e => { last = e.detail; });
  const size = () => { if (!s) return; const r = el.getBoundingClientRect(), k = Math.min(devicePixelRatio, 1.4, Math.sqrt(1.2e6 / (r.width * r.height))), W = Math.round(r.width * k), H = Math.round(r.height * k); s.size(W, H); const f = Math.min(W * (phone() ? .78 : .84) / wordWidth, H * .5 / 64); s.text((g, w, h) => { g.translate((w - wordWidth * f) / 2, h * (phone() ? .42 : .47) + 32 * f); g.scale(f, f); letters.forEach(d => g.fill(new Path2D(d))); }, W, H); };
  stage(el, { prepare() { try { s = new Silk(cv, { silk: 'kumkum', tile: .5, border: .001 }); s.u.uFishOn.value = 1; el.style.background = '#fff'; size(); onResize(size); } catch { cv.outerHTML = `<svg style="position:absolute;left:8%;width:84%;top:22%" viewBox="0 -64 ${wordWidth} 64" fill="#e6bd68">${letters.map(d => `<path d="${d}"/>`).join('')}</svg>`; } },
    draw(t, dt) { if (!s || (calm && rev === 1)) return; const r = el.getBoundingClientRect(), seen = clamp((innerHeight - r.top) / r.height); if (calm) rev = 1; else rev = damp(rev, seen > .45 ? 1 : 0, 1.3, dt); s.u.uTop.value = calm ? 2 : .985; s.u.uReveal.value = rev; s.swim(dt, r.width / r.height, null, .3); s.draw(t); } });
}
