// Cloth drawn as thin rows. Squeeze a row and the pleats get deeper, move it and the cloth swings.
import { mk, clothTile, clothBorder } from '../art/cloth.js';
import { silks } from '../data/silks.js';
const cache = {};
export function pleated(id, W = 300, H = 620, folds = 7) {
  const key = id + W + H + folds; if (cache[key]) return cache[key]; const s = silks[id], c = mk(W, H), g = c.getContext('2d'), t = clothTile(s, 256);
  for (let y = 0; y < H; y += 150) for (let x = 0; x < W; x += 150) g.drawImage(t, x, y, 150, 150);
  const bh = Math.round(H * .11), b = clothBorder(s, 900, 146); for (let x = 0; x < W; x += bh * 6.1) g.drawImage(b, x, H - bh, bh * 6.2, bh);
  g.save(); g.translate(W, 0); g.rotate(Math.PI / 2); const eh = Math.round(W * .13); for (let x = 0; x < H; x += eh * 6.1) g.drawImage(b, x, 0, eh * 6.2, eh); g.restore();
  for (let i = 0; i < folds; i++) { const x = i * W / folds, w = W / folds, q = g.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, 'rgba(12,0,8,.5)'); q.addColorStop(.28, 'rgba(255,240,215,.2)'); q.addColorStop(.5, 'rgba(255,240,215,.05)'); q.addColorStop(.8, 'rgba(12,0,8,.22)'); q.addColorStop(1, 'rgba(12,0,8,.5)'); g.fillStyle = q; g.fillRect(x, 0, w + 1, H); }
  return cache[key] = c;
}
export function curtain(g, tex, W, H, open, t, side) {
  const n = Math.ceil(H / 2), half = W * .54; g.save(); if (side) { g.translate(W, 0); g.scale(-1, 1); }
  for (let i = 0; i < n; i++) { const v = i / n, waist = Math.exp(-((v - .66) ** 2) / .025), hold = open * (.42 + .4 * Math.sin(Math.min(1, v / .66) * Math.PI / 2) ** 2 + .08 * waist - Math.max(0, v - .7) * .5), w = half * (1 - hold) + Math.sin(v * 6 + t * 1.2 + side) * 2.4 * v; g.drawImage(tex, 0, v * tex.height, tex.width, tex.height / n + 1, 0, v * H, Math.max(8, w), H / n + 1); }
  if (open > .3) { g.globalAlpha = Math.min(1, (open - .3) * 2.5); const y = H * .66, w = half * (1 - open * .9) + 3; g.fillStyle = '#d9a441'; g.beginPath(); g.ellipse(w / 2, y, w / 2 + 2, 5, .12, 0, 7); g.fill(); g.fillStyle = '#f6dd97'; g.beginPath(); g.ellipse(w / 2, y - 1.4, w / 2 + 1, 1.5, .12, 0, 7); g.fill(); }
  g.restore();
}
