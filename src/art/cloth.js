// Coloured cloth canvases, built from a silk definition. Used by the studio and by the live page.
import { bodyTile, borderStrip, palluPanel } from './motifs.js';

export const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const rgba = (h, a) => `rgba(${hex(h).join(',')},${a})`;

// Gold thread: never one flat colour, always a run from bronze to bright.
function gold(g, w, h, z, d = 260) {
  const gr = g.createLinearGradient(0, 0, w * .35, h);
  const n = Math.max(3, Math.round(h / d) * 2);
  for (let i = 0; i <= n; i++) gr.addColorStop(i / n, i % 2 ? mix(z, '#fff3c4', .38) : mix(z, '#7a4a12', .22));
  return gr;
}
export function weave(g, w, h, a = .1) {
  g.save(); g.globalAlpha = a; g.fillStyle = '#000';
  for (let y = 0; y < h; y += 3) g.fillRect(0, y, w, 1);
  g.fillStyle = '#fff'; for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h);
  g.restore();
}
export function clothTile(s, S = 512) {
  const c = mk(S, S), g = c.getContext('2d');
  g.fillStyle = s.warp; g.fillRect(0, 0, S, S);
  bodyTile(g, S, s.motif, { z: gold(g, S, S, s.zari), d: s.warp, s: s.weft, e: s.edge });
  weave(g, S, S, .07); return c;
}
export function clothBorder(s, W = 1240, H = 200) {
  const c = mk(W, H), g = c.getContext('2d');
  borderStrip(g, W, H, { z: gold(g, W, H, s.zari, 60), d: s.edge, e: s.edge, s: s.weft }, s.motif === 'lotus' ? 'lotus' : s.motif === 'mango' ? 'mango' : 'fish');
  g.globalCompositeOperation = 'source-atop'; weave(g, W, H, .09); return c;
}
export function clothPallu(s, W = 800, H = 1100) {
  const c = mk(W, H), g = c.getContext('2d');
  palluPanel(g, W, H, { z: gold(g, W, H, s.zari), d: s.edge, e: s.edge, s: s.weft }, s.motif === 'lotus' ? 'lotus' : 'mango');
  weave(g, W, H, .09); return c;
}
