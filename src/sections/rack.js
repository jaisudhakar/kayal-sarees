// Clothes on a rail. Each one is a small pendulum, drawn in rows so the hem lags behind the hanger.
import { $, $$, stage, calm, fit, clamp, damp, drag, img, inr, pointer, phone, onResize } from '../lib/stage.js';
import { rackPieces, rackTypes } from '../data/catalogue.js';
import { press } from '../lib/ui.js';
import { add, toggleWish, wished } from '../lib/bag.js';
export function rack() {
  const el = $('#rack'), cv = $('canvas', el), g = cv.getContext('2d'), hooks = $('.hooks', el), tabs = $('.tabs', el), rail = $('.rail', el), dlg = $('#take'); let type = 'all', x = 0, to = 0, max = 0, list = [], dirty = true;
  tabs.innerHTML = rackTypes.map(([k, n]) => `<button type="button" data-t="${k}" aria-pressed="${k === 'all'}">${n}</button>`).join('');
  hooks.innerHTML = rackPieces.map((p, n) => `<button type="button" data-n="${n}" aria-label="${p.name}, ${inr(p.price)}. Take it off the rail"></button>`).join('');
  const P = rackPieces.map((p, n) => ({ p, b: hooks.children[n], x: 0, a: 0, v: 0, lag: 0, o: 0, on: true, im: null }));
  const lay = first => { const H = el.clientHeight, u = Math.min(H * .56, phone() ? 340 : 470); let cx = phone() ? 28 : innerWidth * .06; list = P.filter(q => { q.on = type === 'all' || q.p.type === type; return q.on; }); for (const q of list) { q.h = q.p.type === 'saree' ? u : q.p.type === 'short' ? u * .56 : u * .66; q.w = q.im ? q.h * q.im.width / q.im.height : q.h * .7; q.tx = cx + q.w / 2; cx += q.w * (q.p.type === 'saree' ? .8 : .84) + 8; if (first) q.x = q.tx; } max = Math.max(0, cx + 40 - innerWidth); to = clamp(to, 0, max); dirty = true; };
  function paint(t, dt) {
    const { W, H, d } = fit(cv, 2e6), y0 = H * (phone() ? .335 : .33); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); const px = x; x = calm ? to : damp(x, to, 9, dt); const vx = (x - px) / Math.max(dt, .008);
    const fl = g.createLinearGradient(0, H * .84, 0, H); fl.addColorStop(0, '#ead6cd'); fl.addColorStop(1, '#f1e2db'); g.fillStyle = fl; g.fillRect(0, H * .86, W, H * .14);
    const br = g.createLinearGradient(0, y0 - 6, 0, y0 + 6); br.addColorStop(0, '#f4dc9b'); br.addColorStop(.35, '#d6a64a'); br.addColorStop(1, '#7c5116'); g.fillStyle = br; g.fillRect(-10, y0 - 5, W + 20, 10);
    for (const q of P) {
      q.o = calm ? +q.on : damp(q.o, q.on ? 1 : 0, 7, dt); if (q.on) q.x = calm ? q.tx : damp(q.x, q.tx, 7, dt); const sx = q.x - x; q.b.style.visibility = q.on && sx > -q.w * .3 && sx < W + q.w * .3 ? '' : 'hidden'; if (!q.im || q.o < .02 || sx < -q.w || sx > W + q.w) { q.a = damp(q.a, 0, 2, dt); continue; }
      if (!calm) { const near = pointer.fine && Math.abs(pointer.x - sx) < q.w * .4 && performance.now() - pointer.seen < 80 && el.matches(':hover') ? pointer.vx * .05 : 0; q.v += (-q.a * 30 - q.v * 1.9 - clamp(vx, -2600, 2600) * .0052 + near * 2.4) * dt; q.v = clamp(q.v, -3, 3); q.a += q.v * dt; q.a = clamp(q.a, -.5, .5); q.lag = damp(q.lag, q.a, 6, dt); }
      const lift = (1 - q.o) * -H * .7, n = 30, iw = q.im.width, ih = q.im.height; g.save(); g.translate(sx, y0 + lift);
      g.strokeStyle = '#8d8f96'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.arc(0, 2, 9, Math.PI * 1.02, Math.PI * .28); g.quadraticCurveTo(0, 14, Math.sin(q.a) * 26, 30); g.stroke();
      const s = Math.sin(q.a), c = Math.cos(q.a); g.translate(s * 26, 26 * c); g.save(); g.globalAlpha = .16; g.fillStyle = '#3a1008'; g.beginPath(); g.ellipse(q.lag * q.h, H * (phone() ? .872 : .9) - y0 - 26, q.w * .4, 9, 0, 0, 7); g.fill(); g.restore();
      for (let i = 0; i < n; i++) { const v = i / n, a = q.a + (q.lag - q.a) * v * 1.5 + Math.sin(t * 1.3 + q.tx * .02 + v * 2) * .006 * v, X = Math.sin(a) * v * q.h, Y = Math.cos(a) * v * q.h, sk = Math.sin(a) * .5 * v; g.setTransform(d, sk * d * .5, 0, d, d * (sx + s * 26 + X), d * (y0 + lift + 26 * c + Y)); g.drawImage(q.im, 0, ih * v, iw, ih / n + 1.5, -q.w / 2, 0, q.w, q.h / n + 1.4); }
      g.restore(); g.setTransform(d, 0, 0, d, 0, 0); q.b.style.width = q.w * .8 + 'px'; q.b.style.height = q.h + 'px'; q.b.style.transform = `translate(${(sx - q.w * .4).toFixed(1)}px,${(y0 + 26).toFixed(1)}px)`;
    }
  }
  tabs.onclick = e => { const b = e.target.closest('button'); if (!b) return; type = b.dataset.t; press(tabs, k => k === b); to = 0; lay(); P.forEach(q => { q.v += (Math.random() - .5) * 2.4; }); if (calm) paint(0, 1); };
  $$('[data-go]', el).forEach(b => { b.onclick = () => { to = clamp(to + b.dataset.go * innerWidth * .6, 0, max); if (calm) paint(0, 1); }; });
  drag(rail, { move: d => { to = clamp(to - d * 1.25, -60, max + 60); }, end: v => { to = clamp(to - v * .28, 0, max); if (calm) paint(0, 1); } });
  hooks.addEventListener('focusin', e => { const q = P[e.target.dataset.n]; if (q && e.target.matches(':focus-visible')) { rail.scrollLeft = 0; to = clamp(q.tx - innerWidth / 2, 0, max); if (calm) paint(0, 1); } });
  // take one off
  let cur; const flip = $('.flip', dlg), sides = $('.side', dlg), fs = $('fieldset', dlg), heart = $('[data-wish]', dlg);
  const item = () => { const size = $('input:checked', fs)?.value; return { id: cur.id + (size && cur.type !== 'saree' ? '-' + size : ''), name: cur.name + (cur.type !== 'saree' ? `, size ${size}` : ''), price: cur.price, img: cur.front }; };
  const side = k => { flip.classList.toggle('back', k === 'k'); press(sides, b => b.dataset.side === k); };
  hooks.onclick = e => { const b = e.target.closest('button'); if (!b) return; cur = P[b.dataset.n].p; $('.f', dlg).src = cur.front; $('.f', dlg).alt = `${cur.name}, front`; $('.k', dlg).src = cur.back; $('.k', dlg).alt = `${cur.name}, back`; $('h3', dlg).textContent = cur.name; $('.pr', dlg).textContent = inr(cur.price); fs.hidden = cur.type === 'saree'; fs.innerHTML = '<legend>Bust size in inches</legend>' + [32, 34, 36, 38, 40, 42].map((s, n) => `<label><input type="radio" name="size" value="${s}" ${n === 2 ? 'checked' : ''}>${s}</label>`).join(''); heart.dataset.wish = cur.id; heart.setAttribute('aria-pressed', wished(cur.id)); side('f'); P[b.dataset.n].v += 2.6; dlg.showModal(); };
  sides.onclick = e => { const b = e.target.closest('button'); b && side(b.dataset.side); };
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  $('[data-add]', dlg).onclick = () => { const it = item(); dlg.close(); add(it, rail); }; heart.onclick = () => toggleWish({ id: cur.id, name: cur.name, price: cur.price, img: cur.front }, heart);
  onResize(() => { lay(true); if (calm) paint(0, 1); });
  stage(el, { async prepare() { await Promise.all(P.map(async q => { q.im = await img(q.p.front); })); lay(true); if (!calm) P.forEach((q, n) => { q.v = (n % 2 ? 1 : -1) * 1.1; }); }, draw: (t, dt) => { if (calm && !dirty) return; dirty = false; paint(t, dt); } });
}
