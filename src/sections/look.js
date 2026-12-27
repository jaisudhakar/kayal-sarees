import { $, $$, calm, img, drag, inr, phone, wrap, mod, onResize } from '../lib/stage.js';
import { looks } from '../data/catalogue.js';
import { add } from '../lib/bag.js';
export function look() {
  const el = $('#look'), line = $('.line', el), list = $('.bits ul', el), whole = $('[data-whole]', el), N = looks.length; let i = 0, zoom = null;
  line.innerHTML = looks.map((l, n) => `<img src="${l.img}" alt="" loading="lazy" data-n="${n}" width="${l.w}" height="1300" draggable="false">`).join(''); const pics = $$('img', line);
  function lay(now) {
    const W = line.clientWidth, H = line.clientHeight, gap = phone() ? W * .62 : W * .205;
    pics.forEach((p, n) => { const d = wrap(n - i, N), a = Math.abs(d), s = [1, .8, .66, .55, .48][a]; let x = Math.sign(d) * (a ? gap * (1 - .5 ** a) * (phone() ? 1.35 : 1.62) : 0), y = -a * H * .035, k = s, o = a > 3 ? 0 : a ? .95 : 1;
      if (zoom && !a) { k = zoom[2]; const h = p.offsetHeight, w = p.offsetWidth; x = -(zoom[0] - .5) * w * k; if (!phone()) x = Math.min(Math.max(x, W * -.23 + w * k / 2), W * .17 - (zoom[0] - .5) * w * k); y = (H * .52) - (H * (phone() ? 1 : .97) - h * (1 - zoom[1]) * k); } else { if (zoom) o = 0; x += (.5 - looks[n].c) * p.offsetWidth * k; }
      p.style.transition = now || calm ? 'none' : `transform ${zoom ? .95 : 1.05}s cubic-bezier(.16,1,.3,1),opacity .5s,filter .7s`; p.style.zIndex = 9 - a; p.style.opacity = o; p.style.filter = a ? `blur(${a * 1.6}px) saturate(.8)` : 'none'; p.style.transform = `translate(-50%,0) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${k})`; p.style.visibility = a > 3 ? 'hidden' : ''; });
  }
  function show(n, now) { i = mod(n, N); zoom = null; const l = looks[i], sum = l.pieces.reduce((a, p) => a + p.price, 0); whole.hidden = true; pics[i].loading = 'eager';
    pics.forEach((p, k) => { p.alt = k === i ? `Woman wearing the ${l.title} look` : ''; });
    $('h3', el).textContent = l.title; $('.say p', el).textContent = l.note;
    list.innerHTML = l.pieces.map((p, k) => `<li><button class="zoom" type="button" data-k="${k}" aria-label="Look closer at the ${p.name}"><img src="${p.img}" alt="" loading="lazy"><span>${p.name}<small>${inr(p.price)}</small></span></button><button class="round" type="button" data-one="${k}" aria-label="Add ${p.name} to bag">+</button></li>`).join('');
    $('[data-full]', el).textContent = `Add the full look, ${inr(sum * .9)}`; lay(now); }
  const near = k => { zoom = zoom && list.children[k].classList.contains('on') ? null : looks[i].pieces[k].at; $$('li', list).forEach((x, n) => x.classList.toggle('on', !!zoom && n === k)); whole.hidden = !zoom; lay(); };
  list.onclick = e => { const z = e.target.closest('[data-k]'), o = e.target.closest('[data-one]'); if (z) near(+z.dataset.k); if (o) add(looks[i].pieces[+o.dataset.one], o); };
  whole.onclick = () => { near([...list.children].findIndex(x => x.classList.contains('on'))); };
  $('[data-full]', el).onclick = e => { const l = looks[i]; add({ id: 'look-' + l.silk, name: l.title + ', full look', price: Math.round(l.pieces.reduce((a, p) => a + p.price, 0) * .9), img: l.img }, e.currentTarget, 'All six pieces are in your bag, 10% off'); };
  $$('[data-go]', el).forEach(b => { b.onclick = () => show(i + +b.dataset.go); });
  drag(line, { end: (v, d) => { if (Math.abs(d) > 30) show(i + (d < 0 ? 1 : -1)); }, tap: e => { const p = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.dataset?.n); if (p && !zoom && +p.dataset.n !== i) show(+p.dataset.n); else if (zoom) whole.onclick(); } });
  onResize(() => lay(true)); show(0, true); pics.forEach(p => p.addEventListener('load', () => lay(true), { once: true }));
}
