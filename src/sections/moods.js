import { $, $$, stage, calm, fit, damp, phone } from '../lib/stage.js';
import { moods } from '../data/catalogue.js';
import { silks } from '../data/silks.js';
import { pleated, curtain } from '../lib/gather.js';
export function moodsSection() {
  const el = $('#moods'), ul = $('.arches', el);
  ul.innerHTML = moods.map(m => `<li><a href="${m.to}" style="--c:${silks[m.silk].warp}"><div class="arch"><img src="/art/moods/${m.id}.webp" alt="" loading="lazy" width="800" height="1200"><canvas aria-hidden="true"></canvas></div><b>${m.title}</b><span>${m.line}</span></a></li>`).join('');
  const items = $$('a', ul).map((a, i) => ({ a, cv: $('canvas', a), o: 0, want: 0, id: moods[i].silk, i })); let seen = 0, hot = -1;
  items.forEach((it, i) => { const on = () => { hot = i; }, off = () => { if (hot === i) hot = -1; }; it.a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') on(); }); it.a.addEventListener('pointerleave', off); it.a.addEventListener('focus', on); it.a.addEventListener('blur', off); });
  const paint = (it, t) => { const { W, H, d } = fit(it.cv, 5e5), g = it.cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); const tex = pleated(it.id); curtain(g, tex, W, H, it.o, t, 0); curtain(g, tex, W, H, it.o, t, 1); };
  if (calm) { stage(el, { prepare: () => items.forEach(it => { it.o = .92; paint(it, 0); }), draw() {} }); return; }
  stage(ul, { margin: '-8% 0px', prepare: () => items.forEach(it => pleated(it.id)), draw(t, dt) {
    seen += dt; const mid = ul.getBoundingClientRect(), c = mid.left + mid.width / 2;
    items.forEach((it, i) => { if (phone()) { const r = it.a.getBoundingClientRect(); if (r.right < -20 || r.left > innerWidth + 20) return; it.want = Math.abs(r.left + r.width / 2 - c) < r.width * .55 ? 1 : .3; } else it.want = seen < .25 + i * .16 ? 0 : hot === i ? 1.04 : hot >= 0 ? .5 : .8;
      it.a.classList.toggle('open', it.want > .9); it.o = damp(it.o, it.want, 3.4, dt); paint(it, t + i); });
  } });
}
