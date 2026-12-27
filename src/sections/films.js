import { $, $$, stage, calm, phone, always } from '../lib/stage.js';
import { films } from '../data/catalogue.js';
export function filmsSection() {
  const el = $('#films'), ul = $('ul', el), dlg = $('#story'), V = $('video', dlg), bars = $('.bars', dlg), pause = $('.pause', dlg);
  ul.innerHTML = films.map((f, i) => `<li${i === 2 ? ' class="on"' : ''}><button type="button" aria-label="Play ${f.title}"><img src="/films/${f.id}.webp" alt="" loading="lazy" width="784" height="1176"><video muted loop playsinline preload="none" src="/films/${f.id}.mp4" aria-hidden="true" tabindex="-1"></video><span>${f.title}</span></button></li>`).join('');
  const li = $$('li', ul); let on = 2, live = false;
  const set = n => { on = n; li.forEach((l, i) => { l.classList.toggle('on', i === n); const v = $('video', l); if (i === n && live && !calm && !dlg.open) v.play().catch(() => {}); else v.pause(); }); };
  li.forEach((l, i) => { l.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !phone()) set(i); }); l.addEventListener('focusin', () => set(i)); $('button', l).onclick = () => open(i); });
  let wait; ul.addEventListener('scroll', () => { clearTimeout(wait); wait = setTimeout(() => { const c = innerWidth / 2; let best = 0, m = 1e9; li.forEach((l, i) => { const r = l.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - c); if (d < m) { m = d; best = i; } }); if (phone()) set(best); }, 120); }, { passive: true });
  new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live && phone() && !ul.scrollLeft) on = 0; set(on); }, { threshold: .35 }).observe(ul);
  // full screen story
  bars.innerHTML = films.map(() => '<i></i>').join(''); let n = 0, stop;
  const show = i => { n = (i + films.length) % films.length; const f = films[n]; V.poster = `/films/${f.id}.webp`; V.src = `/films/${f.id}.mp4`; $('.cap b', dlg).textContent = f.title; $('.cap span', dlg).textContent = f.line; $$('i', bars).forEach((b, k) => b.style.setProperty('--p', k < n ? 1 : 0)); if (!calm) V.play().catch(() => {}); icon(); };
  const icon = () => { const p = V.paused && !V.ended; $('use', pause).setAttribute('href', p ? '#i-play' : '#i-pause'); pause.setAttribute('aria-label', p ? 'Play' : 'Pause'); };
  function open(i) { dlg.showModal(); show(i); set(on); stop = always(() => { if (V.duration) bars.children[n].style.setProperty('--p', (V.currentTime / V.duration).toFixed(3)); }); }
  V.onended = () => { if (n < films.length - 1) show(n + 1); else dlg.close(); }; V.onplay = V.onpause = icon; pause.onclick = () => V.paused ? V.play() : V.pause();
  $$('[data-go]', dlg).forEach(b => { b.onclick = () => show(n + +b.dataset.go); }); $('[data-close]', dlg).onclick = () => dlg.close();
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(n + 1); if (e.key === 'ArrowLeft') show(n - 1); });
  dlg.addEventListener('close', () => { V.pause(); V.removeAttribute('src'); V.load(); stop && stop(); set(on); });
}
