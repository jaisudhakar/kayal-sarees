// The silk recipe. One shader hangs the opening curtain, the hero and the last silk, so they share one lamp.
import { Renderer, Program, Mesh, Triangle, Texture } from 'ogl';
import { bodyTile, borderStrip, fish } from '../art/motifs.js';
import { mk, hex } from '../art/cloth.js';
import { silks } from '../data/silks.js';

const FISH = 7;
const vert = `#version 300 es
in vec2 position; void main(){ gl_Position=vec4(position,0.,1.); }`;
const frag = `#version 300 es
precision highp float;
uniform vec2 uRes,uP; uniform float uT,uPa,uFold,uFoldA,uB,uTop,uText,uReveal,uGather,uTile,uBH,uShadow; 
uniform sampler2D tA,tB,bA,bB,tText,tFish;
uniform vec3 wA,fA,eA,zA,wB,fB,eB,zB;
uniform vec4 uF[${FISH}]; uniform float uFS[${FISH}]; uniform float uFishOn;
out vec4 o;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float foldX(float y){return uFold+sin(y*2.6+uT*.8)*.05+(y-.5)*.12;}
float H(vec2 p){
  float t=uT*.42; float loose=1.15-clamp(p.y,0.,1.)*.75;
  float X=p.x+(sin(p.y*1.9+t*1.3)*.055+sin(p.y*3.7-t+p.x*1.4)*.026)*loose;
  float h=.52*sin(X*7.1+sin(X*1.9)*1.5)+.27*sin(X*14.7+1.3+sin(p.y*1.4+t)*.6)+.11*sin(X*31.+p.y*1.6+t*1.4)+.12*sin(p.y*5.+X*3.-t*1.7)*loose;
  vec2 d=p-uP; float r=length(d);
  h-=uPa*(1.5*exp(-r*r*16.)-.35*sin(r*26.-uT*7.)*exp(-r*r*7.));
  for(int i=0;i<${FISH};i++){ vec2 q=p-uF[i].xy; float a=uF[i].z; vec2 l=vec2(cos(a)*q.x+sin(a)*q.y,-sin(a)*q.x+cos(a)*q.y); float s=uFS[i]; h+=uFishOn*(.55*exp(-dot(l/vec2(s*1.5,s*.8),l/vec2(s*1.5,s*.8)))+.2*sin(l.x/s*5.+uT*6.)*exp(-pow((l.x+s*2.6)/(s*1.7),2.)-pow(l.y/(s*.9),2.))); }
  float f=p.x-foldX(p.y); h+=uFoldA*(2.7*exp(-f*f*70.)-.9*exp(-pow(abs(f)-.2,2.)*90.));
  return h; }
float gMute=0.;
vec3 cloth(vec4 m,vec4 b,float ib,vec3 w,vec3 f,vec3 e,vec3 z,vec3 n,float wv,float lit,float sp,float tight,vec2 q,out float gold){
  float turn=clamp(.12+abs(n.x)*1.25+n.y*.25,0.,1.);
  vec3 c=mix(w,f,turn); c=mix(c,mix(f,w,.3),m.g*.85);
  gold=m.r; c=mix(c,mix(e,e*.55,turn),b.b*ib); gold=mix(gold,b.r,ib*max(b.b,b.r)); gold*=1.-gMute; 
  vec3 s=c*(.2+1.0*lit)+mix(c,vec3(1.,.96,.9),.4)*(sp*.55+tight*.35); s*=1.+wv*.05;
  float gl=.6+.8*hash(floor(q*vec2(420.,900.)));
  vec3 g=z*(.3+.75*lit)+mix(z,vec3(1.,.97,.8),.6)*(sp*.75+tight*1.3)*gl; g*=.93+.13*sin(q.y*1500.);
  return mix(s,g,clamp(gold,0.,1.)); }
void main(){
  float asp=uRes.x/uRes.y; vec2 uv=gl_FragCoord.xy/uRes; vec2 p=vec2(uv.x*asp,uv.y);
  float yb=uB+.018*sin(p.x*4.6+uT*1.5)+.012*sin(p.x*9.7-uT*1.1); float yt=uTop+.03*sin(p.x*3.9+uT*1.7)+.02*sin(p.x*8.3-uT);
  float a=smoothstep(yb-.0015,yb+.0015,p.y)*(1.-smoothstep(yt-.0015,yt+.0015,p.y));
  if(a<.002){ float d=yb-p.y; float s=d>0.?uShadow*.34*exp(-d*13.):0.; o=vec4(0.,0.,0.,s); return; }
  float e=.0035; float h=H(p),hx=H(p+vec2(e,0.)),hy=H(p+vec2(0.,e)); vec2 g=vec2(hx-h,hy-h)/e;
  vec3 n=normalize(vec3(-g*.105,1.)); vec3 L=normalize(vec3(-.42,.5,.76)),Hv=normalize(L+vec3(0.,0.,1.));
  vec2 q=p+vec2(g.x*.0021,g.y*.0016)*uGather; q.y-=min(uB,0.);
  float lit=max(dot(n,L),0.); lit*=.62+.5*smoothstep(-.9,.8,h);
  float nh=max(dot(n,Hv),0.); float an=1.-pow(abs(dot(normalize(vec3(1.,0.,n.x*-1.)),Hv)),2.); float sp=pow(nh,16.)*an*.75,tight=pow(nh,70.);
  float wv=sin(q.x*1300.)*sin(q.y*1300.);
  float fx=p.x-foldX(p.y); float side=smoothstep(-.002,.002,fx);
  float bv=(q.y-yb+min(uB,0.))/uBH; float ib=step(0.,bv)*step(bv,1.); vec2 bu=vec2(q.x/(uBH*6.2),clamp(bv,.004,.996)),tu=q/uTile;
  if(uText>0.) gMute=1.-smoothstep(.15,.17,abs(uv.y-.54));
  float gA,gB; vec3 A=vec3(0.),B=vec3(0.);
  A=cloth(texture(tA,tu),texture(bA,bu),ib,wA,fA,eA,zA,n,wv,lit,sp,tight,q,gA);
  B=cloth(texture(tB,tu),texture(bB,bu),ib,wB,fB,eB,zB,n,wv,lit,sp,tight,q,gB);
  vec3 z=mix(zB,zA,side); vec3 c=mix(B,A,side);
  // zari fish: gold thread that swims through the weave
  if(uFishOn>0.) for(int i=0;i<${FISH};i++){ vec2 r=q-uF[i].xy; float an2=uF[i].z,s=uFS[i]; vec2 l=vec2(cos(an2)*r.x+sin(an2)*r.y,-sin(an2)*r.x+cos(an2)*r.y)/s; if(cos(an2)<0.) l.y=-l.y;
    l.y+=sin(l.x*2.-uF[i].w)*.13*(1.-smoothstep(-1.,1.2,l.x)); if(abs(l.x)<1.45&&abs(l.y)<1.0){ vec4 k=texture(tFish,vec2(-l.x/2.9+.5,l.y/2.+.5)); vec3 gf=z*(.42+.8*lit)+vec3(1.,.96,.78)*(sp*.8+tight*1.5+.05); gf*=.9+.16*sin((l.x+l.y)*46.); c=mix(c,c*.55,k.b*uFishOn*.7); c=mix(c,gf,k.r*uFishOn); } }
  // stitched lettering
  if(uText>0.){ vec2 tv=uv+vec2(g.x*.0017/max(asp,1.),g.y*.0015); vec4 k=texture(tText,tv); vec2 px=vec2(1.5)/uRes; float bx=texture(tText,tv+vec2(px.x*2.,0.)).g-texture(tText,tv-vec2(px.x*2.,0.)).g,by=texture(tText,tv+vec2(0.,px.y*2.)).g-texture(tText,tv-vec2(0.,px.y*2.)).g;
    float rv=smoothstep(0.,.02,uReveal*1.1-uv.x-.03*sin(uv.y*40.)); vec3 nn=normalize(n+vec3(-bx,-by,0.)*1.5); float tl=max(dot(nn,L),0.),ts=pow(max(dot(nn,Hv),0.),24.); float th=sin((uv.x*uRes.x*.55+uv.y*uRes.y)*.95*min(1.,900./uRes.y)); vec3 zt=mix(z,vec3(.96,.78,.42),.55);
    vec3 gt=zt*(.4+.72*tl)+vec3(1.,.95,.75)*ts*.55; gt*=.94+.09*th; c*=1.-.5*texture(tText,tv+vec2(-.004,.007)).g*rv*(1.-k.r); c=mix(c,gt,k.r*rv*uText); }
  c*=1.-.35*smoothstep(.55,1.15,length((uv-.5)*vec2(1.1,1.)))*step(uB,.01);
  c=pow(max(c,0.),vec3(.94)); o=vec4(c*a,a); }`;

const lin = h => hex(h).map(v => v / 255);
const tileCache = {}, borderCache = {};
const tileMask = m => tileCache[m] ||= (() => { const c = mk(512, 512), g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512); bodyTile(g, 512, m, { z: '#f00', d: '#000', s: '#0f0', e: '#000' }); return c; })();
const borderMask = m => borderCache[m] ||= (() => { const c = mk(2046, 330), g = c.getContext('2d'); borderStrip(g, 2046, 330, { z: '#f00', d: '#00f', e: '#00f', s: '#0f0' }, m === 'lotus' ? 'lotus' : m === 'mango' ? 'mango' : 'fish'); return c; })();
const fishMask = () => { const c = mk(464, 320), g = c.getContext('2d'); g.translate(232, 160); g.scale(152, 152); g.translate(-.05, 0); g.shadowColor = '#00f'; g.shadowBlur = 16; g.shadowOffsetY = 8; fish(g, { z: '#f0f', d: '#00f' }); const d = c.getContext('2d'); return c; };

export class Silk {
  constructor(canvas, o = {}) {
    this.o = o; const r = this.r = new Renderer({ canvas, alpha: true, premultipliedAlpha: true, antialias: false, depth: false, dpr: 1, powerPreference: 'high-performance' }); const gl = this.gl = r.gl; if (!gl || !r.isWebgl2) throw new Error('no webgl2');
    this.tex = {}; const T = (image, rep = true) => new Texture(gl, { image, wrapS: rep ? gl.REPEAT : gl.CLAMP_TO_EDGE, wrapT: rep ? gl.REPEAT : gl.CLAMP_TO_EDGE, minFilter: gl.LINEAR_MIPMAP_LINEAR, anisotropy: 4 }); this.T = T;
    this.fish = Array.from({ length: FISH }, (_, i) => ({ x: -.3 - i * .25, y: .3 + (i * .37 % .5), a: 0, ph: i, s: .045 + (i * 7 % 5) * .007, v: .1 + i * .008, w: i * 1.7 }));
    this.u = Object.fromEntries(Object.entries({ uRes: [1, 1], uP: [-2, -2], uT: 0, uPa: 0, uFold: -9, uFoldA: 0, uB: -.02, uTop: 2, uText: 0, uReveal: 0, uGather: 1, uTile: o.tile || .5, uBH: o.border || .25, uShadow: 1, uFishOn: 0, uF: this.fish.map(() => [0, 0, 0, 0]), uFS: this.fish.map(f => f.s) }).map(([k, v]) => [k, { value: v }]));
    for (const k of ['A', 'B']) for (const n of ['w', 'f', 'e', 'z']) this.u[n + k] = { value: [0, 0, 0] };
    for (const n of ['tA', 'tB', 'bA', 'bB']) this.u[n] = { value: null };
    this.u.tText = { value: new Texture(gl, { image: mk(2, 2), generateMipmaps: false, minFilter: gl.LINEAR }) }; this.u.tFish = { value: T(fishMask(), false) };
    this.mesh = new Mesh(gl, { geometry: new Triangle(gl), program: new Program(gl, { vertex: vert, fragment: frag, uniforms: this.u, transparent: true, depthTest: false }) });
    this.set('A', o.silk || 'mayil'); this.set('B', o.silk || 'mayil');
  }
  set(k, id) { const s = silks[id], t = m => this.tex['t' + m] ||= this.T(tileMask(m)), b = m => this.tex['b' + m] ||= this.T(borderMask(m)); const u = this.u; u['t' + k].value = t(s.motif); u['b' + k].value = b(s.motif); u['w' + k].value = lin(s.warp); u['f' + k].value = lin(s.weft); u['e' + k].value = lin(s.edge); u['z' + k].value = lin(s.zari); this[k] = id; }
  // canvas of white letters -> sharp mask in red, soft mask in green
  text(draw, W, H) { const k = Math.min(1, 2048 / W), w = Math.round(W * k), h = Math.round(H * k), a = mk(w, h), g = a.getContext('2d'); g.scale(k, k); g.fillStyle = '#f00'; draw(g, W, H); const c = mk(w, h), q = c.getContext('2d'); q.fillStyle = '#000'; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'lighter'; q.drawImage(a, 0, 0); const b = mk(w, h), bg = b.getContext('2d'); bg.filter = `blur(${Math.max(2, 5 * k)}px)`; bg.drawImage(a, 0, 0); bg.filter = 'none'; bg.globalCompositeOperation = 'source-in'; bg.fillStyle = '#0f0'; bg.fillRect(0, 0, w, h); q.drawImage(b, 0, 0); this.u.tText.value.image = c; this.u.tText.value.needsUpdate = true; this.u.uText.value = 1; }
  swim(dt, asp, target, floor = .2) {
    const F = this.fish; F.forEach((f, i) => {
      const goal = target && i < 5 ? [target[0] + Math.cos(f.w + this.u.uT.value * .5) * .16, target[1] + Math.sin(f.w * 1.3 + this.u.uT.value * .6) * .1] : [asp * (.5 + .56 * Math.sin(this.u.uT.value * .09 + f.w * 1.4)), floor + (.94 - floor) * (.5 + .42 * Math.sin(this.u.uT.value * .13 + f.w * 2.2))];
      let want = Math.atan2(goal[1] - f.y, goal[0] - f.x); for (const g of F) if (g !== f) { const d = Math.hypot(g.x - f.x, g.y - f.y); if (d < .13) want = Math.atan2(f.y - g.y, f.x - g.x); }
      let da = Math.atan2(Math.sin(want - f.a), Math.cos(want - f.a)); f.a += Math.max(-1.7, Math.min(1.7, da * 2)) * dt; const v = f.v * (target ? 1.8 : 1); f.x += Math.cos(f.a) * v * dt; f.y += Math.sin(f.a) * v * dt; f.ph += dt * (5 + v * 34 + Math.abs(da) * 3);
      const u = this.u.uF.value[i]; u[0] = f.x; u[1] = f.y; u[2] = f.a; u[3] = f.ph; });
  }
  size(w, h) { this.r.setSize(w, h); this.gl.canvas.style.width = this.gl.canvas.style.height = ''; this.u.uRes.value = [w, h]; }
  draw(t) { this.u.uT.value = t; this.r.render({ scene: this.mesh }); }
  destroy() { this.gl.getExtension('WEBGL_lose_context')?.loseContext(); }
}
