// Woven motifs, drawn as plain canvas paths. Each is centred on 0,0 and about 2 units tall.
// c = { z: gold thread, d: ground showing through, s: second colour }
const T = Math.PI * 2;

export function fish(g, c, wag = 0) {
  g.save();
  g.fillStyle = c.z;
  g.beginPath();                                   // tail
  g.moveTo(0.52, 0);
  g.bezierCurveTo(0.8, -0.08 + wag, 1.0, -0.5 + wag, 1.3, -0.56 + wag);
  g.bezierCurveTo(1.12, -0.2 + wag, 1.12, 0.2 + wag, 1.3, 0.56 + wag);
  g.bezierCurveTo(1.0, 0.5 + wag, 0.8, 0.08 + wag, 0.52, 0);
  g.fill();
  g.beginPath();                                   // body: the eye shape
  g.moveTo(-1.2, 0.02);
  g.bezierCurveTo(-0.7, -0.62, 0.1, -0.6, 0.66, 0);
  g.bezierCurveTo(0.1, 0.6, -0.7, 0.6, -1.2, 0.02);
  g.fill();
  g.beginPath(); g.moveTo(-0.45, -0.42); g.bezierCurveTo(-0.2, -0.86, 0.2, -0.8, 0.34, -0.66);
  g.bezierCurveTo(0.2, -0.56, 0.16, -0.44, 0.2, -0.3); g.fill();
  g.beginPath(); g.moveTo(-0.28, 0.42); g.quadraticCurveTo(-0.05, 0.78, 0.2, 0.74); g.quadraticCurveTo(0.08, 0.56, 0.1, 0.36); g.fill();
  g.strokeStyle = c.d; g.lineWidth = 0.055; g.lineCap = 'round';
  g.beginPath(); g.arc(-0.92, 0, 0.42, -0.95, 0.95); g.stroke();
  for (let i = 0; i < 4; i++) for (let j = -2; j <= 2; j++) {
    const x = -0.26 + i * 0.2, y = (j + (i % 2) * 0.5) * 0.17;
    if (Math.abs(y) < 0.36 - i * 0.075) { g.beginPath(); g.arc(x, y, 0.085, -1.2, 1.2); g.stroke(); }
  }
  g.fillStyle = c.d; g.beginPath(); g.arc(-0.78, -0.1, 0.085, 0, T); g.fill();
  for (const k of [-0.24, 0, 0.24]) { g.beginPath(); g.moveTo(0.82, k * 0.35 + wag * 0.7); g.lineTo(1.12, k * 1.5 + wag); g.stroke(); }
  g.restore();
}

function mangoPath(g, s) {
  g.beginPath();
  g.moveTo(0.42 * s, -0.98 * s);
  g.bezierCurveTo(0.02 * s, -1.06 * s, 0.06 * s, -0.62 * s, -0.24 * s, -0.36 * s);
  g.bezierCurveTo(-0.86 * s, 0.16 * s, -0.62 * s, 1.0 * s, 0.05 * s, 1.0 * s);
  g.bezierCurveTo(0.78 * s, 1.0 * s, 0.86 * s, 0.1 * s, 0.44 * s, -0.3 * s);
  g.bezierCurveTo(0.2 * s, -0.54 * s, 0.24 * s, -0.8 * s, 0.42 * s, -0.98 * s);
}
export function mango(g, c) {
  g.save();
  g.fillStyle = c.z; mangoPath(g, 1); g.fill();
  g.translate(0.04, 0.13); g.fillStyle = c.d; mangoPath(g, 0.74); g.fill();
  g.translate(0.02, 0.06); g.fillStyle = c.z; mangoPath(g, 0.6); g.fill();
  g.translate(0.02, 0.2); flower(g, c, 6, 0.26, c.d, c.z);
  g.restore();
  g.save(); g.fillStyle = c.z;
  for (let i = 0; i < 9; i++) { const a = 0.35 + i * 0.29; g.beginPath(); g.arc(Math.cos(a) * 0.82 + 0.06, Math.sin(a) * 0.82 + 0.33, 0.052, 0, T); g.fill(); }
  g.restore();
}
export function flower(g, c, n = 8, r = 1, col = c.z, eye = c.d) {
  g.save(); g.fillStyle = col;
  for (let i = 0; i < n; i++) {
    g.save(); g.rotate(i * T / n); g.beginPath(); g.moveTo(0, 0);
    g.bezierCurveTo(-0.34 * r, -0.4 * r, -0.2 * r, -0.9 * r, 0, -r);
    g.bezierCurveTo(0.2 * r, -0.9 * r, 0.34 * r, -0.4 * r, 0, 0); g.fill(); g.restore();
  }
  g.fillStyle = eye; g.beginPath(); g.arc(0, 0, 0.2 * r, 0, T); g.fill();
  g.fillStyle = col; g.beginPath(); g.arc(0, 0, 0.1 * r, 0, T); g.fill();
  g.restore();
}
export function lotus(g, c) {
  g.save(); g.translate(0, 0.5);
  const petal = (a, l, w, col) => {
    g.save(); g.rotate(a); g.fillStyle = col; g.beginPath(); g.moveTo(0, 0);
    g.bezierCurveTo(-w, -l * 0.35, -w * 0.8, -l * 0.8, 0, -l); g.bezierCurveTo(w * 0.8, -l * 0.8, w, -l * 0.35, 0, 0); g.fill(); g.restore();
  };
  for (const a of [-1.35, 1.35, -0.95, 0.95, -0.5, 0.5, 0]) {
    const l = 1.45 - Math.abs(a) * 0.28;
    petal(a, l, 0.36, c.d); petal(a, l * 0.95, 0.31, c.z); petal(a, l * 0.6, 0.13, c.d); petal(a, l * 0.5, 0.075, c.z);
  }
  g.fillStyle = c.z;
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 0.5, 0.42, s * 1.05, 0.2); g.quadraticCurveTo(s * 0.5, 0.2, 0, 0); g.fill(); }
  g.restore();
}
export function coin(g, c) {
  g.save(); g.fillStyle = c.z; g.beginPath(); g.arc(0, 0, 0.8, 0, T); g.fill();
  g.fillStyle = c.d; g.beginPath(); g.arc(0, 0, 0.66, 0, T); g.fill();
  flower(g, c, 8, 0.6);
  g.fillStyle = c.z; for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(Math.cos(i * T / 16) * 0.93, Math.sin(i * T / 16) * 0.93, 0.055, 0, T); g.fill(); }
  g.restore();
}
export const motif = { fish, mango, lotus, coin };

const at = (g, x, y, s, r, f, c, fx = 1) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(s * fx, s); f(g, c); g.restore(); };

// A repeating body tile. size = pixels, must tile in x and y.
export function bodyTile(g, S, kind, c) {
  const p = (x, y, s, r, f, fx) => { for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) at(g, x + dx, y + dy, s, r, f, c, fx); };
  if (kind === 'fish') {
    p(S * .25, S * .25, S * .085, -0.35, fish); p(S * .75, S * .75, S * .085, 0.35, fish, -1);
    dots(g, S, c, [[.75, .25], [.25, .75]]);
  } else if (kind === 'mango') {
    p(S * .25, S * .25, S * .105, 0, mango); p(S * .75, S * .75, S * .105, 0, mango, -1);
    dots(g, S, c, [[.75, .25], [.25, .75]]);
  } else if (kind === 'lotus') {
    p(S * .25, S * .25, S * .09, 0, lotus); p(S * .75, S * .75, S * .09, 0, lotus);
    dots(g, S, c, [[.75, .25], [.25, .75]]);
  } else if (kind === 'coin') {
    for (const [x, y] of [[.25, .25], [.75, .75]]) p(S * x, S * y, S * .07, 0, coin);
    for (const [x, y] of [[.75, .25], [.25, .75]]) p(S * x, S * y, S * .028, 0, flower);
  } else if (kind === 'checks') {
    g.save();
    const L = [[0, .3, .5], [.36, .05, .9], [.46, .2, .32], [.72, .05, .9], [.82, .12, .5]];
    for (const [o, w, a] of L) { g.globalAlpha = a; g.fillStyle = c.s; g.fillRect(o * S, 0, w * S, S); g.fillRect(0, o * S, S, w * S); }
    g.globalAlpha = 1; g.fillStyle = c.z;
    for (const o of [.335, .43, .69, .79]) { g.fillRect(o * S, 0, S * .008, S); g.fillRect(0, o * S, S, S * .008); }
    g.restore();
  } else if (kind === 'stripes') {
    g.save(); g.fillStyle = c.s;
    for (let i = 0; i < 4; i++) { g.globalAlpha = .8; g.fillRect((i / 4) * S, 0, S * .07, S); g.globalAlpha = .4; g.fillRect((i / 4 + .1) * S, 0, S * .02, S); }
    g.globalAlpha = 1; g.fillStyle = c.z;
    for (let i = 0; i < 4; i++) { g.fillRect((i / 4 + .165) * S, 0, S * .009, S); for (let j = 0; j < 8; j++) at(g, (i / 4 + .2) * S, (j + .5) * S / 8, S * .014, 0, flower, c); }
    g.restore();
  } else if (kind === 'vine') {
    g.save(); g.strokeStyle = c.z; g.lineWidth = S * .008; g.lineCap = 'round';
    for (const [x0, ph] of [[.25, 0], [.75, Math.PI]]) {
      g.beginPath(); for (let i = 0; i <= 80; i++) { const y = i / 80; const x = x0 + Math.sin(y * T + ph) * .1; i ? g.lineTo(x * S, y * S) : g.moveTo(x * S, y * S); } g.stroke();
      for (let k = 0; k < 6; k++) {
        const y = k / 6, x = x0 + Math.sin(y * T + ph) * .1, sd = k % 2 ? 1 : -1;
        for (const dy of [-S, 0, S]) { g.save(); g.translate(x * S, y * S + dy); g.rotate(sd * 1.0); g.fillStyle = c.z; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-S * .045, -S * .07, 0, -S * .13); g.quadraticCurveTo(S * .045, -S * .07, 0, 0); g.fill(); g.restore(); }
      }
    }
    p(S * .35, S * .25, S * .05, 0, flower); p(S * .15, S * .75, S * .05, 0, flower); p(S * .65, S * .25, S * .05, 0, flower); p(S * .85, S * .75, S * .05, 0, flower);
    g.restore();
  }
}
function dots(g, S, c, list) { for (const [x, y] of list) at(g, x * S, y * S, S * .03, 0, flower, c); }

// Temple border strip, W along the cloth and H across. y=0 is the inner edge, spikes point inwards.
export function borderStrip(g, W, H, c, kind = 'fish') {
  const sp = H * .24, n = Math.round(W / (H * .16)), w = W / n;
  g.fillStyle = c.e; g.fillRect(0, sp * .96, W, H);
  g.fillStyle = c.z;
  for (let i = 0; i < n; i++) {
    g.beginPath(); g.moveTo(i * w, sp); g.lineTo((i + .28) * w, sp * .6); g.lineTo((i + .5) * w, i % 2 ? sp * .02 : sp * .3); g.lineTo((i + .72) * w, sp * .6); g.lineTo((i + 1) * w, sp); g.fill();
  }
  const bar = (y, h, col = c.z) => { g.fillStyle = col; g.fillRect(0, y * H, W, h * H); };
  bar(.24, .022); bar(.285, .01);
  const cell = W / Math.round(W / (H * .62));                       // running band
  for (let x = 0, i = 0; x < W - 1; x += cell, i++) {
    const cx = x + cell / 2, cy = H * .53;
    if (kind === 'fish') at(g, cx, cy, H * .155, 0, fish, c, 1);
    else if (kind === 'lotus') at(g, cx, cy, H * .15, 0, lotus, c);
    else at(g, cx, cy, H * .16, 0, mango, c, i % 2 ? 1 : -1);
    for (const dx of [-cell, 0]) for (const sy of [-1, 1]) {
      g.save(); g.translate(cx + cell / 2 + dx, cy + sy * H * .1); g.fillStyle = c.z; g.scale(1, sy);
      g.beginPath(); g.moveTo(0, -H * .07); g.quadraticCurveTo(H * .06, 0, 0, H * .11); g.quadraticCurveTo(-H * .06, 0, 0, -H * .07); g.fill(); g.restore();
    }
  }
  bar(.745, .01); bar(.775, .03); bar(.83, .008);
  const m = Math.round(W / (H * .1));
  for (let i = 0; i < m; i++) { g.save(); g.translate((i + .5) * W / m, H * .892); g.rotate(Math.PI / 4); g.fillStyle = c.z; g.fillRect(-H * .02, -H * .02, H * .04, H * .04); g.restore(); }
  bar(.945, .055);
}

// The pallu: the richly woven end piece. W across, H along, end of the cloth at the bottom.
export function palluPanel(g, W, H, c, kind = 'fish') {
  g.fillStyle = c.e; g.fillRect(0, 0, W, H);
  const row = (y, h, f) => { g.save(); g.beginPath(); g.rect(0, y * H, W, h * H); g.clip(); g.translate(0, y * H); f(h * H); g.restore(); };
  const bar = (y, h) => { g.fillStyle = c.z; g.fillRect(0, y * H, W, h * H); };
  const repeat = (n, f) => { for (let i = 0; i < n; i++) f((i + .5) * W / n, i); };
  row(0, .1, h => { g.fillStyle = c.z; const n = 14; for (let i = 0; i < n; i++) { const w = W / n; g.beginPath(); g.moveTo(i * w, h); g.lineTo((i + .5) * w, h * .1); g.lineTo((i + 1) * w, h); g.fill(); } });
  bar(.1, .012); bar(.12, .005);
  row(.13, .12, h => repeat(6, x => at(g, x, h / 2, h * .3, 0, fish, c)));
  bar(.255, .006); bar(.268, .02); bar(.295, .006);
  row(.31, .25, h => {
    g.fillStyle = c.z; g.fillRect(0, 0, W, h);
    const inv = { z: c.e, d: c.z, e: c.e, s: c.s };
    repeat(4, (x, i) => at(g, x, h * .5, h * .34, 0, kind === 'lotus' ? lotus : mango, inv, i % 2 ? -1 : 1));
    repeat(5, (x, i) => { if (i) at(g, i * W / 4 - W / 4 + W / 4, h * .2, h * .08, 0, flower, inv); });
    for (let i = 0; i <= 4; i++) { at(g, i * W / 4, h * .28, h * .12, 0, flower, inv); at(g, i * W / 4, h * .72, h * .12, 0, flower, inv); }
  });
  bar(.572, .006); bar(.585, .02); bar(.612, .006);
  row(.63, .12, h => repeat(6, x => at(g, x, h / 2, h * .3, 0, fish, c, -1)));
  bar(.76, .012); bar(.78, .005);
  row(.79, .14, h => { repeat(7, x => at(g, x, h * .5, h * .36, 0, lotus, c)); });
  for (let i = 0; i < 5; i++) bar(.938 + i * .0125, .006);
}
