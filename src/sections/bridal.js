// A dark temple. Every flame is a real light: the wall is multiplied by a small light map drawn each frame.
import { $, $$, stage, calm, damp, pointer, fit, img, inr, phone } from '../lib/stage.js';
import { brides } from '../data/catalogue.js';
import { press } from '../lib/ui.js';
import { add } from '../lib/bag.js';
export function bridal() {
  const el = $('#bridal'), L = $('.light', el), lg = L.getContext('2d'), air = $('.air', el), ag = air.getContext('2d'), pic = $('.bride', el), box = $('.lamps', el); let i = 0, glow = calm ? 1 : 0, hand = { x: .3, y: .5, a: 0 }, lamp, lit = false;
  box.innerHTML = brides.map((b, n) => `<button type="button" aria-pressed="false" data-n="${n}"><span>${b.name}</span><i></i></button>`).join('');
  const petals = Array.from({ length: phone() ? 16 : 30 }, (_, n) => ({ x: Math.random(), y: Math.random() * 1.1, r: 5 + Math.random() * 7, a: Math.random() * 6, v: .03 + Math.random() * .035, s: Math.random() * 6, c: ['#e8a51c', '#d9481f', '#f3e4c4', '#b3122f'][n % 4] }));
  const text = () => { const b = brides[i]; $('.say b', el).textContent = b.name; $('.say>span', el).textContent = inr(b.price); press(box, x => +x.dataset.n === i); };
  let token = 0; async function light(n) { i = n; const my = ++token; text(); pic.classList.add('dark'); glow = calm ? 1 : .15; const src = brides[n].img, im = await img(src); if (!calm) await new Promise(r => setTimeout(r, 380)); if (my !== token || !im) return; pic.src = src; pic.alt = `Bride in the ${brides[n].name} saree`; await pic.decode().catch(() => {}); requestAnimationFrame(() => requestAnimationFrame(() => { if (my === token) pic.classList.remove('dark'); })); lit = true; if (calm) { paint(0, .016); } }
  box.onclick = e => { const b = e.target.closest('button'); b && light(+b.dataset.n); };
  $('[data-add]', el).onclick = () => add(brides[i], pic);
  const blob = (g, x, y, r, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(.35, `rgba(${c},${a * .5})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  function flame(g, x, y, s, t) { const f = 1 + Math.sin(t * 11 + x) * .07 + Math.sin(t * 17.3 + x * 2) * .05, sw = Math.sin(t * 3.1 + x) * .12; g.save(); g.translate(x, y); g.globalCompositeOperation = 'lighter'; blob(g, 0, -s * .8, s * 5.5, '255,150,50', .34 * f); g.transform(1, 0, sw, f, 0, 0); for (const [k, c] of [[1, 'rgba(255,110,20,.75)'], [.7, 'rgba(255,196,80,.9)'], [.4, '#fffbe8']]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, -s * 2.4 * k); g.bezierCurveTo(s * .75 * k, -s * k, s * .62 * k, 0, 0, 0); g.bezierCurveTo(-s * .62 * k, 0, -s * .75 * k, -s * k, 0, -s * 2.4 * k); g.fill(); } g.restore(); }
  function paint(t, dt) {
    const r = el.getBoundingClientRect(), W = r.width, H = r.height; glow = damp(glow, lit ? 1 : .12, 1.7, dt); const inside = pointer.fine && pointer.y > r.top && pointer.y < r.bottom && performance.now() - pointer.seen < 3000 && !calm; hand.a = damp(hand.a, inside ? 1 : 0, 3, dt); hand.x = damp(hand.x, (pointer.x - r.left) / W, 8, dt); hand.y = damp(hand.y, (pointer.y - r.top) / H, 8, dt);
    const w = 160, h = Math.round(w * H / W); if (L.width !== w || L.height !== h) { L.width = w; L.height = h; } const fl = .94 + Math.sin(t * 9) * .03 + Math.sin(t * 13.7) * .03;
    lg.globalCompositeOperation = 'source-over'; lg.fillStyle = '#120a0b'; lg.fillRect(0, 0, w, h); lg.globalCompositeOperation = 'lighter';
    const lx = phone() ? [.1, .9] : [.27, .73], ly = phone() ? .5 : .47; for (const x of lx) { blob(lg, w * x, h * ly, w * .3, '255,170,84', .95 * glow * fl); blob(lg, w * x, h * ly, w * .62, '190,86,36', .4 * glow * fl); } blob(lg, w * .5, h * .5, w * .4, '255,170,96', .6 * glow * fl); if (hand.a > .02) { blob(lg, w * hand.x, h * hand.y, w * .19, '255,186,104', .95 * hand.a * fl); blob(lg, w * hand.x, h * hand.y, w * .38, '180,80,34', .4 * hand.a); }
    const { d } = fit(air, 1.4e6); ag.setTransform(d, 0, 0, d, 0, 0); ag.clearRect(0, 0, W, H);
    if (lamp) { const lh = H * (phone() ? .34 : .5), lw = lh * lamp.width / lamp.height; for (const x of lx) { const X = W * x, Y = H * (phone() ? .86 : 1.0) - lh; ag.globalAlpha = 1; ag.filter = `brightness(${(.2 + glow * .85).toFixed(2)})`; ag.drawImage(lamp, X - lw / 2, Y, lw, lh); ag.filter = 'none'; if (glow > .14) { ag.globalAlpha = Math.min(1, (glow - .12) * 1.4); for (const k of [-.36, -.13, .13, .36]) flame(ag, X + lw * k, Y + lh * .152, lh * .018, t + k * 9); for (const k of [-.42, .42]) flame(ag, X + lw * k, Y + lh * .652, lh * .021, t + k * 5); ag.globalAlpha = 1; } } }
    if (!calm) for (const p of petals) { p.y += p.v * dt * 1.7; p.a += dt * 1.3; p.x += Math.sin(p.a + p.s) * dt * .02; if (p.y > 1.05) { p.y = -.05; p.x = Math.random(); } ag.save(); ag.translate(p.x * W, p.y * H); ag.rotate(p.a); ag.scale(1, .35 + .5 * Math.abs(Math.sin(p.a * 1.4))); const face = Math.exp(-(((p.x - .52) / .09) ** 2) - ((p.y - .3) / .2) ** 2); ag.globalAlpha = (.25 + .7 * glow) * (1 - Math.min(1, face * 1.6)); ag.fillStyle = p.c; ag.beginPath(); ag.ellipse(0, 0, p.r, p.r * .62, 0, 0, 7); ag.fill(); ag.restore(); }
    if (hand.a > .02) { ag.globalAlpha = hand.a; flame(ag, hand.x * W, hand.y * H + 12, 9, t); ag.globalAlpha = 1; }
  }
  text(); press(box, () => false);
  stage(el, { async prepare() { lamp = await img('/art/lamp.webp'); img(brides[0].img); }, enter() { if (!lit) light(0); }, draw(t, dt) { if (calm && lit && paint.done) return; paint(t, dt); paint.done = lit; } });
}
