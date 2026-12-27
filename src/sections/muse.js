// Ten portraits printed on one ribbon that never ends. Real 3D, bent on the graphics card.
import { Renderer, Camera, Transform, Program, Mesh, Plane, Texture } from 'ogl';
import { $, $$, stage, calm, damp, drag, img, inr, mod, wrap, phone, onResize, pointer } from '../lib/stage.js';
import { muses } from '../data/catalogue.js';
import { add } from '../lib/bag.js';
const PW = 1.36, PH = 2.02, N = muses.length;
const vert = `#version 300 es
in vec3 position; in vec2 uv; uniform mat4 modelViewMatrix,projectionMatrix; uniform float uX,uT,uV; out vec2 vU; out float vS; out vec3 vN;
vec3 path(float s,float y){ float a=s*.42; float tw=sin(s*.52+uT*.5)*.26+uV*.12; vec3 c=vec3(sin(a)*1.95+s*.24, sin(s*.8-uT*.6)*.1, -(1.-cos(a))*1.25); return c+vec3(-sin(a)*sin(tw)*y, cos(tw)*y, cos(a)*sin(tw)*y+sin(s*3.+uT*1.3+y*1.4)*.035); }
void main(){ float s=position.x*${PW.toFixed(2)}+uX,y=position.y*${PH.toFixed(2)}; vec3 p=path(s,y); vec3 dx=path(s+.02,y)-p,dy=path(s,y+.02)-p; vN=normalize(cross(dx,dy)); vU=uv; vS=s; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`;
const frag = `#version 300 es
precision highp float; in vec2 vU; in float vS; in vec3 vN; uniform sampler2D tM; uniform float uH; out vec4 o;
void main(){ vec3 c=texture(tM,vec2(vU.x,vU.y)).rgb; vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.); float l=.5+.62*max(dot(n,normalize(vec3(.2,.3,1.))),0.); float sp=pow(max(dot(n,normalize(vec3(-.35,.35,1.))),0.),30.);
 float e=min(vU.y,1.-vU.y); float sx=vS*26.; float z=smoothstep(.03,.027,e)*smoothstep(.0,.002,e); float tri=step(abs(fract(sx)-.5)*2.,1.-(e-.03)/.022)*step(.03,e)*step(e,.052); vec3 zr=mix(vec3(.72,.48,.14),vec3(1.,.87,.55),l-.25+sp);
 float w=sin(vU.x*900.)*sin(vU.y*1300.); c*=1.+w*.035; c=mix(c,zr,clamp(z+tri,0.,1.)); float back=gl_FrontFacing?1.:.42; c=c*l*back+vec3(1.,.93,.8)*sp*.1; float far=smoothstep(5.4,1.4,abs(vS)); c=mix(vec3(.17,.03,.08),c,far*(.72+.28*uH)); o=vec4(c,1.); }`;
export function muse() {
  const el = $('#muse'), cv = $('canvas', el), cap = $('.cap', el); let x = 0, to = 0, at = -1, v = 0, held = false, rest = 0, r, cam, scene, tiles;
  const label = () => { const n = mod(Math.round(-x / PW), N); if (n === at) return; at = n; const m = muses[n]; $('b', cap).textContent = m.name; $('p', cap).textContent = m.line; $('.cap>span', el).textContent = inr(m.price); };
  const go = d => { rest = 7; to = (Math.round(to / PW) - d) * PW; if (calm) { x = to; label(); draw(1, 0); } };
  const draw = (t, dt) => { rest -= dt; if (!held && !calm && rest < 0) to -= dt * .16; x = damp(x, to, held ? 14 : 4.5, dt || 1); v = damp(v, (to - x) * 1.4, 5, dt || 1); tiles.forEach((m, n) => { const u = m.program.uniforms; const s = wrap(n * PW + x, N * PW); u.uX.value = s; u.uT.value = t; u.uV.value = v; u.uH.value = Math.abs(s) < PW * .6 ? 1 : 0; m.visible = Math.abs(s) < 5.4; }); label(); scene.rotation.y = calm ? 0 : damp(scene.rotation.y, (pointer.x / innerWidth - .5) * -.12, 3, dt); r.render({ scene, camera: cam }); };
  function fall() { cv.outerHTML = `<div class="strip">${muses.map(m => `<img src="${m.img}" alt="${m.name}" loading="lazy">`).join('')}</div>`; const st = $('.strip', el); const set = () => { x = -Math.round(st.scrollLeft / (st.children[1].offsetLeft - st.children[0].offsetLeft)) * PW; label(); }; st.onscroll = set; at = -1; set(); $$('[data-go]', el).forEach(b => { b.onclick = () => st.scrollBy({ left: +b.dataset.go * st.children[0].clientWidth, behavior: 'smooth' }); }); }
  $$('[data-go]', el).forEach(b => { b.onclick = () => go(+b.dataset.go); });
  $('[data-add]', el).onclick = e => { const m = muses[at]; add({ ...m, id: 's-' + m.silk, img: `/art/cards/${m.silk}.webp` }, e.currentTarget); };
  label();
  stage(el, { draw: (t, dt) => { if (r && !(calm && at >= 0 && draw.done)) { draw(t, dt); draw.done = calm; } }, async prepare() {
    try {
      r = new Renderer({ canvas: cv, alpha: true, antialias: true, dpr: 1 }); if (!r.isWebgl2) throw 0; const gl = r.gl; cam = new Camera(gl, { fov: 32 }); scene = new Transform();
      const size = () => { const b = el.getBoundingClientRect(), k = Math.min(devicePixelRatio, 1.5, Math.sqrt(1.6e6 / (b.width * b.height))); r.setSize(Math.round(b.width * k), Math.round(b.height * k)); cv.style.width = cv.style.height = ''; cam.perspective({ aspect: b.width / b.height }); cam.position.set(0, phone() ? -.12 : .13, phone() ? 6.7 : 5.5); draw.done = false; }; size(); onResize(size);
      const geo = new Plane(gl, { widthSegments: 26, heightSegments: 8 }); const pics = await Promise.all(muses.map(m => img(m.img)));
      tiles = pics.map((im, n) => { const m = new Mesh(gl, { geometry: geo, program: new Program(gl, { vertex: vert, fragment: frag, cullFace: null, uniforms: { uX: { value: 9 }, uT: { value: 0 }, uV: { value: 0 }, uH: { value: 0 }, tM: { value: new Texture(gl, { image: im, minFilter: gl.LINEAR_MIPMAP_LINEAR, anisotropy: 8 }) } } }), frustumCulled: false }); m.setParent(scene); return m; });
      drag(cv, { start: () => { held = true; }, move: d => { to += d * (phone() ? .0068 : .0034); }, end: s => { held = false; rest = 5; to = Math.round((to + s * .0011) / PW) * PW; } });
    } catch (e) { r = null; fall(); }
  } });
}
