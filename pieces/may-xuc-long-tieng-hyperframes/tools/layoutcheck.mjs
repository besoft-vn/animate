// Geometry check of every frame (every 0,1 s): calls render(t) from index.html in Node and tests the SVG it writes.
//   1. no leader line crosses the text of another label (or any other text), 2. no two leaders cross,
//   2b. no two leaders closer than 24 px (task: ≥ 20) anywhere (no 'double lines'),
//   3. text inside the safe area (x 120–888, y 288–1248; below y 840 only to x 760), 4. font size ≥ 30 px (HYPERFRAMES.md §1b), 5. no text–text overlap,
//   6. every part in focus (wrapped <!--F:id--> … <!--/F--> by FOC()) ends above y 1500 and, below y 960, left of x 960 (HYPERFRAMES.md §2:
//      Reels/Shorts overlay at the bottom and the button column on the right). The camera push of the drawing layer (render(): one
//      <g transform="translate(cx cy) scale(z) translate(-cx -cy)">) is applied before testing. Hero numbers/labels are <text>, so the
//      safe-area test (y ≤ 1248) flags any text near or below y 1500.
// usage: node tools/layoutcheck.mjs [step]
import fs from 'node:fs';
import vm from 'node:vm';
const dir = new URL('..', import.meta.url);
const html = fs.readFileSync(new URL('index.html', dir), 'utf8');
const code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
let out = '';
const stage = { set innerHTML(v) { out = v; } };
const ctx = { console, Math, window: {}, document: { getElementById: () => stage }, gsap: { timeline: () => ({ to() { return this; }, seek() {} }) } };
ctx.window = ctx; ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of ['mx-lines.js', 'mx-time.js']) vm.runInContext(fs.readFileSync(new URL(f, dir), 'utf8'), ctx);
vm.runInContext(code + '\n;globalThis.__render = render;', ctx);
const DUR = ctx.MX.DUR, step = +(process.argv[2] || 0.1);
const dec = (s) => s.replace(/&lt;/g, '<').replace(/&amp;/g, '&');
const attr = (a, n) => { const m = new RegExp(`(?:^|\\s)${n}="([^"]*)"`).exec(a); return m ? m[1] : null; };
function texts(svg) {
  const r = [], re = /<text ([^>]*)>([^<]*)<\/text>/g; let m;
  while ((m = re.exec(svg))) {
    const a = m[1], s = dec(m[2]), x = +attr(a, 'x'), y = +attr(a, 'y'), fs = +attr(a, 'font-size'), an = attr(a, 'text-anchor') || 'start', id = attr(a, 'data-l');
    const ls = +(attr(a, 'letter-spacing') || 0), w = [...s].length * (fs * 0.57 + ls);
    const x0 = an === 'end' ? x - w : an === 'middle' ? x - w / 2 : x;
    r.push({ s, x0, x1: x0 + w, y0: y - fs * 0.76, y1: y + fs * 0.22, fs, id });
  }
  return r;
}
// lowest y reached by the shapes inside each focus marker (lines, circles, ellipses, rects, polygons, polylines)
function focusBottoms(svg) {
  const r = [], re = /<!--F:([\w-]+)-->([\s\S]*?)<!--\/F-->/g; let m;
  // camera group written by render(): translate(ax ay) scale(z) translate(-cx -cy)  →  screen = A + z·(p − C)
  const tm = /<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)\) translate\(([-\d.]+) ([-\d.]+)\)">/.exec(svg);
  const ax = tm ? +tm[1] : 0, ay = tm ? +tm[2] : 0, z = tm ? +tm[3] : 1, tx = tm ? +tm[4] : 0, ty = tm ? +tm[5] : 0;
  const Y = (y) => ay + (y + ty) * z, X = (x) => ax + (x + tx) * z;
  while ((m = re.exec(svg))) {
    let y = -1e9, xr = -1e9; const body = m[2], tags = body.match(/<(line|circle|ellipse|rect|polygon|polyline) [^>]*>/g) || [];
    const pts = [];
    for (const tg of tags) {
      if (tg.includes('<g transform')) continue;
      const n = (k) => +(attr(tg, k) ?? NaN);
      if (tg.startsWith('<line')) pts.push([n('x1'), n('y1')], [n('x2'), n('y2')]);
      else if (tg.startsWith('<circle')) pts.push([n('cx') + n('r'), n('cy') + n('r')]);
      else if (tg.startsWith('<ellipse')) pts.push([n('cx') + n('rx'), n('cy') + n('ry')]);
      else if (tg.startsWith('<rect')) pts.push([n('x') + n('width'), n('y') + n('height')]);
      else for (const q of (attr(tg, 'points') || '').trim().split(/\s+/)) { const [a, b] = q.split(',').map(Number); pts.push([a, b]); }
    }
    // scaled groups (top-view cars: <g transform="translate(x,y) rotate(a) scale(k)">) → use their translate + 4,5 m × k as the extent
    const cgRe = /<g transform="translate\(([-\d.]+),([-\d.]+)\) rotate\(([-\d.]+)\) scale\(([-\d.]+)\)">/g; let cg;
    while ((cg = cgRe.exec(body))) { const x0 = +cg[1], y0 = +cg[2], a = +cg[3] * Math.PI / 180, k = +cg[4];
      for (const [lx, ly] of [[-0.86, 0.9], [0.86, 0.9], [-0.86, -3.52], [0.86, -3.52]]) pts.push([x0 + k * (lx * Math.cos(a) - ly * Math.sin(a)), y0 + k * (lx * Math.sin(a) + ly * Math.cos(a))]); }
    const inScaled = tm && svg.indexOf(m[0]) > svg.indexOf(tm[0]);
    for (const [a, b] of pts) { if (!isFinite(a) || !isFinite(b)) continue; const yy = inScaled ? Y(b) : b, xx = inScaled ? X(a) : a; y = Math.max(y, yy); if (yy > 960) xr = Math.max(xr, xx); }
    r.push({ id: m[1], y, xr });
  }
  return r;
}
function leaders(svg) { const r = [], re = /<line class="ld" data-l="(\d+)" x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g; let m; while ((m = re.exec(svg))) r.push({ id: m[1], a: [+m[2], +m[3]], b: [+m[4], +m[5]] }); return r; }
const cross = (p, q, r, s) => { const d = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); const d1 = d(r, s, p), d2 = d(r, s, q), d3 = d(p, q, r), d4 = d(p, q, s); return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0)) && Math.abs(d1) > 1e-6 && Math.abs(d2) > 1e-6; };
function segBox(a, b, B, pad = 3) {
  const x0 = B.x0 - pad, x1 = B.x1 + pad, y0 = B.y0 - pad, y1 = B.y1 + pad;
  const inside = (p) => p[0] > x0 && p[0] < x1 && p[1] > y0 && p[1] < y1;
  if (inside(a) || inside(b)) return true;
  const C = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  for (let i = 0; i < 4; i++) if (cross(a, b, C[i], C[(i + 1) % 4])) return true;
  return false;
}
const pd = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, u = L2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2)) : 0; return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dy); };
const sd = (A, B) => Math.min(pd(A.a, B.a, B.b), pd(A.b, B.a, B.b), pd(B.a, A.a, A.b), pd(B.b, A.a, A.b));
const issues = new Map();
const add = (t, k) => { if (!issues.has(k)) issues.set(k, []); issues.get(k).push(t); };
for (let i = 0; i * step <= DUR - 0.01; i++) {
  const t = +(i * step).toFixed(3); ctx.__render(t);
  const T = texts(out), L = leaders(out);
  for (const f of focusBottoms(out)) { if (f.y > 1500) add(t, `focus part below y 1500: ${f.id}`); if (f.xr > 960) add(t, `focus part right of x 960 in the lower half: ${f.id} scene ${ctx.MX.scene(t)}`); }
  for (const tx of T) {
    if (tx.fs < 30) add(t, `font<30: "${tx.s}"`);
    const bad = tx.x0 < 118 || tx.x1 > 890 || tx.y0 < 286 || tx.y1 > 1250 || (tx.y1 > 840 && tx.x1 > 762);
    if (bad) add(t, `safe area: "${tx.s}" x ${tx.x0.toFixed(0)}–${tx.x1.toFixed(0)} y ${tx.y0.toFixed(0)}–${tx.y1.toFixed(0)}`);
  }
  for (const l of L) for (const tx of T) if (tx.id !== l.id && segBox(l.a, l.b, tx)) add(t, `leader ${T.find((q) => q.id === l.id)?.s} crosses text "${tx.s}"`);
  for (let a = 0; a < L.length; a++) for (let b = a + 1; b < L.length; b++) if (L[a].id === L[b].id) continue; else if (cross(L[a].a, L[a].b, L[b].a, L[b].b)) add(t, `leaders cross: ${T.find((q) => q.id === L[a].id)?.s} × ${T.find((q) => q.id === L[b].id)?.s}`);
    else if (sd(L[a], L[b]) < 24) add(t, `leaders closer than 24 px: ${T.find((q) => q.id === L[a].id)?.s} / ${T.find((q) => q.id === L[b].id)?.s}`);
  for (let a = 0; a < T.length; a++) for (let b = a + 1; b < T.length; b++) { const p = T[a], q = T[b]; if (p.id && p.id === q.id) continue; if (p.x0 < q.x1 - 2 && q.x0 < p.x1 - 2 && p.y0 < q.y1 - 2 && q.y0 < p.y1 - 2) add(t, `text overlap: "${p.s}" / "${q.s}"`); }
}
// 7. the whole arm (boom, stick, bucket outlines) stays below y 560 while the title of scenes 1, 5 and 8 is up (opening close-up and the push-in to the engine, before 7.6 s: only the bucket, to 3 s)
{ const K = ctx.MX, stk = [[-0.93, 0.25], [-0.86, 0.36], [-0.6, 0.585], [-0.5, 0.6], [0.33, 0.65]], bom = [[2.27, 1.35], [3.24, 1.28], [5.87, 0]], bk = [[1.49, 0], ...K.g.shell];
  for (let t = 0; t < K.S[8]; t += 1 / 15) { const s = K.scene(t); if (!(s === 1 && t > K.T.title1) && s !== 5 && s !== 8) continue; const X = K.pose(t), c = K.cam(t); let top = 1e9; const f = (o, a, P, w) => { for (const q of P) { const p = K.add(o, K.rot(q, a)); for (const z of [-w, w]) top = Math.min(top, K.project(c, K.up2w(X, [p[0], p[1], z]))[1]); } }; const near = (s === 1 && t < 7.6) || (s === 8 && t < K.T.oil8); if (!near) f(X.A, X.thb, bom, 0.2); if (!near) f(X.B, X.ths, stk, 0.15); if (!(near && t > 3)) f(X.Q, X.phi, bk, 0.5); if (top < 560) add(+t.toFixed(2), `arm above y 560 in scene ${s} (${top < 480 ? 'behind the text' : 'up to 80 px'})`); } }
let n = 0;
for (const [k, ts] of issues) { n += ts.length; console.log(`${k}  @ ${ts[0]}–${ts[ts.length - 1]} s (${ts.length} frames)`); }
console.log(`layoutcheck: ${issues.size ? 'FAIL' : 'PASS'} (${issues.size} kinds, ${n} frame hits, step ${step} s)`);
process.exit(issues.size ? 1 : 0);
