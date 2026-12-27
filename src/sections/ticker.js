// A ribbon that wobbles like jelly with the speed of the scroll.
import { $, stage, calm, damp, phone, onResize } from '../lib/stage.js';
export function ticker() {
  const el = $('.ticker'); const words = ['Kanjivaram', 'Bridal silk', 'Soft silk', 'Tissue', 'Checks', 'Gold fish motifs', 'Try the whole look', 'Weave your own'].join('  \u2022  ') + '  \u2022  ';
  el.innerHTML = `<svg><defs><path id="rib"/></defs><path class="e" fill="none" stroke="#c99a3f"/><path class="m" fill="none" stroke="#7a1027"/><path class="d" fill="none" stroke="#e6bd68" stroke-dasharray="7 7" stroke-width="1.5"/><path class="d2" fill="none" stroke="#e6bd68" stroke-dasharray="7 7" stroke-width="1.5"/><text dy="9"><textPath href="#rib">${words.repeat(6)}</textPath></text></svg>`;
  const base = $('#rib', el), P = ['.e', '.m'].map(s => $(s, el)), D = ['.d', '.d2'].map(s => $(s, el)), tp = $('textPath', el); let W = innerWidth, y = scrollY, vel = 0, amp = 6, off = 0, one = 0;
  const lay = () => { W = innerWidth; const k = phone(); P[0].setAttribute('stroke-width', k ? 50 : 62); P[1].setAttribute('stroke-width', k ? 46 : 57); one = $('text', el).getComputedTextLength() / 6; paint(0); };
  const path = (t, dy) => { const H = el.clientHeight / 2 + dy, n = 6; let d = `M${-W * .2 - 60} ${H}`; for (let i = 0; i <= n; i++) { const x = -W * .1 + i * W * 1.3 / n; d += ` S${x - W * .09} ${H + Math.sin(i * 1.7 + t * 1.6) * amp} ${x} ${H + Math.sin(i * 1.7 + t * 1.6 + .6) * amp}`; } return d; };
  const paint = t => { const d = path(t, 0); base.setAttribute('d', d); P.forEach(p => p.setAttribute('d', d)); const o = phone() ? 18 : 23; D[0].setAttribute('d', path(t, -o)); D[1].setAttribute('d', path(t, o)); };
  document.fonts.ready.then(lay); onResize(lay);
  if (!calm) stage(el, { draw(t, dt) { const v = (scrollY - y) / Math.max(dt, .008); y = scrollY; vel = damp(vel, v, 6, dt); amp = damp(amp, 5 + Math.min(17, Math.abs(vel) * .012), 5, dt); off -= (46 + Math.min(900, Math.abs(vel)) * .28) * dt; if (one && off < -one) off += one; tp.setAttribute('startOffset', off - 0); paint(t); } });
}
