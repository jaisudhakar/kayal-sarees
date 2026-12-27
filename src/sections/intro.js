// The house mark is stitched, a red silk falls over it, then lifts off the first screen.
import gsap from 'gsap';
import { $, always, calm } from '../lib/stage.js';
import { Silk } from '../lib/silk.js';
import { letters, wordWidth } from '../data/logo.js';
export function intro(ready) {
  const el = $('#intro'); let seen = false; try { seen = sessionStorage.kayal; sessionStorage.kayal = 1; } catch {}
  if (calm || seen || location.hash) return Promise.resolve();
  el.hidden = false; document.documentElement.style.overflow = 'hidden';
  $('.logo', el).innerHTML = `<svg viewBox="-60 -78 ${wordWidth + 74} 92">${letters.map(d => `<path d="${d}" pathLength="1" fill="#a3122f" fill-opacity="0" stroke="#b98a33" stroke-width="1.3" stroke-dasharray="1.01" stroke-dashoffset="1.01"/>`).join('')}<g class="fish" fill="#b98a33"><svg x="-58" y="-52" width="54" height="37" viewBox="-1.4 -1 2.9 2"><use href="#kayal"/></svg></g></svg>`;
  const cv = $('canvas', el); let silk, stop; try { silk = new Silk(cv, { silk: 'kumkum', tile: .42, border: .2 }); } catch { cv.remove(); }
  const s = { b: 1.2, t: 2 };
  if (silk) { const fit = () => { const k = Math.min(1, 1100 / innerWidth); silk.size(Math.round(innerWidth * k), Math.round(innerHeight * k)); }; fit(); addEventListener('resize', fit); silk.u.uB.value = 1.2; stop = always(t => { silk.u.uB.value = s.b; silk.draw(t); }); }
  return new Promise(done => {
    let over = false; const end = () => { if (over) return; over = true; tl.kill(); document.documentElement.style.overflow = ''; el.hidden = true; stop && stop(); silk && silk.destroy(); el.remove(); done(); };
    const tl = gsap.timeline();
    tl.to('#intro path', { strokeDashoffset: 0, duration: 1, stagger: .12, ease: 'power2.inOut' }).to('#intro path', { fillOpacity: 1, duration: .4, stagger: .08 }, .8).from('#intro .fish', { x: 330, opacity: 0, duration: 1.3, ease: 'power3.out' }, .5)
      .to(s, { b: -.12, duration: 1.15, ease: 'power3.in' }, 1.9).addLabel('cover').add(() => { el.classList.add('bare'); $('.logo', el).hidden = true; done(); tl.pause(); Promise.race([ready, new Promise(r => setTimeout(r, 2500))]).then(() => tl.resume()); })
      .to(s, { b: 1.25, duration: 1.35, ease: 'power3.inOut' }).add(end);
    $('button', el).onclick = end; setTimeout(end, 8000); /* never keep a slow phone waiting */ addEventListener('keydown', e => { if (e.key === 'Escape') end(); }, { once: true });
  });
}
