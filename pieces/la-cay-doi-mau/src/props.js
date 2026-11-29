// =====================================================================
//  PROPS — lá cây đổi màu (director's shared helpers; scene agents use them, never edit them)
//  Style: cut-paper (torn shapes, soft shadows) — KHUNG HÌNH GỌN: flat fills, very light grain (grainIn is overridden
//  below: no stipple dots), no dotted patterns (pat.dots banned), ≤ 12 small objects per frame, each r ≥ 18.
//  Text: Pangolin only (Vietnamese glyphs), never boils.
//  Colour = one meaning:  GREEN  (COL.chl*)  = chlorophyll (diệp lục) only — the green paper panels of the leaf
//                         YELLOW/ORANGE (COL.car*) = carotenoids (ca-rô-tê-nô-ít) only — the leaf's base sheet
//                         CRIMSON (COL.ant*) = anthocyanin (an-tô-xi-a-nin) only — red panels made in autumn
//                         WHITE  (COL.sugar) = sugar cubes (đường) only (ink outline)
//                         KRAFT  (COL.kraft) = nutrient parcels (đạm) the leaf sends back to the twig only
//                         CORK   (COL.cork)  = the abscission layer (tầng rời) at the petiole base only
//                         light rays in the "green" beat: wavy arrows in the colour of the light itself (red / blue /
//                         green light), drawn thin and labelled — the only exception
//                         neutrals: sky, night navy, bark brown, cream, ink = everything else
// =====================================================================
const COL = {
  chl: '#4f9a46', chlD: '#2f6b2c', chlL: '#9fcf7e',
  car: '#f4b62f', carD: '#d98a1c', carO: '#ec8a3a',
  ant: '#b8304f', antD: '#7d1c36', antL: '#e07a8e',
  sugar: '#fffaf0', kraft: '#c9a26b', kraftD: '#9a7444', cork: '#8a6446', corkL: '#b8916a',
  bark: '#6e4a32', barkD: '#4b3020', petiole: '#a49a4a',
  lightR: '#e5484d', lightB: '#3f6fd8', lightG: '#3fae58',
  sky: '#cfe2ee', skyAut: '#f6dfb8', night: '#26315f', text: '#2a1d18', textD: '#6a5a50',
};
const VFONT = HAND;

// ---- KHUNG HÌNH GỌN: replace the kit's grain (thousands of stipple dots per shape) with a few soft fibres only
function grainIn(bb, key, k = 1) {
  pencil(bb, { key: key + 'fb', c: '#ffffff', al: 0.08, per: 1400, len: 30, w: 1, a: -0.35, max: 260 });
}
STYLE.post = () => grain({ n: 220, dark: 'rgba(70,45,25,0.06)', light: 'rgba(255,250,236,0.08)' });

// a spring-in 0..1 from time t0 (overshoots a hair), 0 before t0
const pop = (t0, p = SPRING.playful) => (TT < t0 ? 0 : springEase(TT - t0, p.k, p.d));

// ---- screen/world text (Pangolin, no boil). o: { col, align, al, weight }
function vtext(str, x, y, size = 54, o = {}) {
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  ctx.font = `${o.weight ?? 400} ${size}px ${VFONT}`; ctx.fillStyle = o.col ?? COL.text;
  ctx.textAlign = o.align ?? 'center'; ctx.textBaseline = 'alphabetic';
  ctx.fillText(str, x, y); const w = ctx.measureText(str).width; ctx.restore(); return w;
}
// a label that springs in at t0 (rises 14 px, fades in). Text must be ≥ 50 px and inside x 60–940.
function vlabel(str, x, y, t0, size = 54, o = {}) {
  const a = clamp(pop(t0, SPRING.smooth)); if (a <= 0.001) return;
  vtext(str, x, y + (1 - a) * 14, size, { ...o, al: a * (o.al ?? 1) });
}
// a torn paper tag with text that pops in at t0 (kit tag); o: { fill, color, rot, tape }
function ptag(str, x, y, t0, size = 54, o = {}) {
  const s = pop(t0); if (s <= 0.01) return;
  tag(str, x, y, size, { ...o, s });
}

// ---- the scene tag top-left (number + rule + label), drawn at screen size after the camera
function viTagDraw(num, label, now) {
  const a = now ? 1 : clamp(pop(E0 + 0.15, SPRING.smooth));
  if (a <= 0.001) return;
  ctx.save(); ctx.globalAlpha = a;
  ctx.font = `400 40px ${VFONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = COL.textD; ctx.fillText(num, 70, 330); const w = ctx.measureText(num).width;
  ctx.strokeStyle = COL.textD; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(70 + w + 16, 318); ctx.lineTo(70 + w + 16 + 50 * a, 318); ctx.stroke();
  ctx.font = `400 54px ${VFONT}`; ctx.fillStyle = COL.text; ctx.fillText(label, 70 + w + 84, 332);
  ctx.restore();
}
const viTag = (num, label) => { const f = () => viTagDraw(num, label, false); if (DEFER) DEFER.push(f); else f(); };
const viTagNow = (num, label) => { const f = () => viTagDraw(num, label, true); if (DEFER) DEFER.push(f); else f(); };
// ---- the caption on a cream paper strip (≤ 2 short lines, y ≈ 1300–1450; one highlighted word optional)
// lines: ['dòng 1', 'dòng 2'], hi: [lineIndex, 'word'], o: { at (s after era start), col (highlight colour), now }
function viCaptionDraw(lines, hi, o) {
  const a = o.now ? 1 : clamp(pop(E0 + (o.at ?? 0.5), SPRING.smooth));
  if (a <= 0.001) return;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `400 60px ${VFONT}`; ctx.textBaseline = 'alphabetic';
  const wmax = Math.max(...lines.map((s) => ctx.measureText(s).width));
  const y0 = 1300 + (1 - a) * 16, h = 40 + lines.length * 72;
  ctx.save(); ctx.shadowColor = 'rgba(35,20,10,0.22)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5;
  trace(torn(rect(CX - wmax / 2 - 34, y0, wmax + 68, h, 4), 'capstrip' + lines.length, 1.4), true); ctx.fillStyle = '#fbf6ea'; ctx.fill(); ctx.restore();
  lines.forEach((s, i) => {
    const y = y0 + 76 + i * 72, w = ctx.measureText(s).width, x = CX - w / 2;
    if (hi && hi[0] === i && s.includes(hi[1])) {
      const k = s.indexOf(hi[1]), pre = ctx.measureText(s.slice(0, k)).width, hw = ctx.measureText(hi[1]).width;
      ctx.fillStyle = o.col ?? COL.heatL; ctx.fillRect(x + pre - 8, y - 48, hw + 16, 62);
    }
    ctx.fillStyle = COL.text; ctx.textAlign = 'left'; ctx.fillText(s, x, y);
  });
  ctx.restore();
}
const viCaption = (lines, hi, o = {}) => { const f = () => viCaptionDraw(lines, hi, o); if (DEFER) DEFER.push(f); else f(); };



// =====================================================================
//  THE HERO — one leaf ("chiếc lá") with a face. heroLeaf(x, y, r, o): (x, y) = the leaf's centre, r = half its length
//  (tip at y - r, blade base at y + 0.85 r, the petiole runs on down to y + 1.3 r). Width ≈ 1.2 r. Upright (tip up);
//  o.a rotates the whole leaf about (x, y) (radians, + = clockwise on screen).
//  The leaf is THREE LAYERS of paper, which is the whole idea of the film:
//    1. the base sheet: always the carotenoid yellow-orange (o.warm 0..1: yellow → orange)
//    2. ten CRIMSON anthocyanin panels between the veins (o.red 0..1: they grow in from their centres, staggered)
//    3. ten GREEN chlorophyll panels between the veins on top (o.green 0..1: 1 = the whole leaf green, the yellow
//       hidden; as it falls each panel shrinks toward its centre, staggered, margins first, revealing what is under)
//  o: { green, red, warm, mood 'calm'|'wow'|'happy'|'focus'|'sad', look -1..1, wave 0..1, lift { j, k } (panel j's green
//  paper peels up by k 0..1: a sticker corner showing the yellow below), seal 0..1 (the cork abscission band grows across
//  the petiole base), stalk false (no petiole), key }
//  LEAF(t) (below) is the leaf's colour state over the film; scenes pass {...LEAF(TT)} unless they show a different leaf.
// =====================================================================
const LF = { n: 5, veins: [0, 0.2, 0.39, 0.57, 0.75, 1] };
function leafHW(t) { return 0.6 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, t))), 0.72) * (1.12 - 0.42 * t); }
function leafAt(t, side) { return [side * leafHW(t), lerp(0.85, -1, t)]; }      // unit coords (r = 1), side ±1
const leafMid = (t) => [0, lerp(0.85, -1, t)];
function leafOutlineU(n = 64) {
  const P = [];
  for (let i = 0; i <= n; i++) P.push(leafAt(i / n, 1));
  for (let i = n - 1; i > 0; i--) P.push(leafAt(i / n, -1));
  return P;
}
// panel j (0..4) on side s: between vein j and vein j+1. Veins leave the midrib at v_j and meet the margin at v_j + 0.14
function leafPanelU(j, s) {
  const V = LF.veins, a = V[j], b = V[j + 1], ma = j === 0 ? 0 : Math.min(1, a + 0.14), mb = j + 1 === LF.n ? 1 : Math.min(1, b + 0.14), P = [];
  for (let i = 0; i <= 6; i++) P.push(leafMid(lerp(a, b, i / 6)));
  for (let i = 0; i <= 10; i++) P.push(leafAt(lerp(mb, ma, i / 10), s));
  return P;
}
const LF_PANELS = [];
for (let j = 0; j < LF.n; j++) for (const s of [-1, 1]) LF_PANELS.push({ j, s, U: leafPanelU(j, s) });
LF_PANELS.forEach((p, i) => {
  p.c = p.U.reduce((a, q) => [a[0] + q[0] / p.U.length, a[1] + q[1] / p.U.length], [0, 0]);
  p.og = [0.75, 0.55, 0.2, 0.35, 0.05, 0.25, 0.6, 0.45, 0.95, 0.8][i];   // green leaves margins/tip first
  p.or = [0.3, 0.7, 0.1, 0.5, 0.0, 0.35, 0.6, 0.2, 0.85, 0.45][i];
});
const leafXf = (x, y, r, a) => { const c = Math.cos(a), s = Math.sin(a); return ([u, v]) => [x + (u * c - v * s) * r, y + (u * s + v * c) * r]; };
function leafPts(x, y, r, a = 0, n = 64) { return leafOutlineU(n).map(leafXf(x, y, r, a)); }
function heroLeaf(x, y, r = 120, o = {}) {
  const key = o.key ?? 'leaf', a = o.a ?? 0, X = leafXf(x, y, r, a);
  const g = clamp(o.green ?? 1), rd = clamp(o.red ?? 0), wm = clamp(o.warm ?? 0.3);
  const base = mixC(COL.car, COL.carO, wm);
  // the petiole + the cork band (abscission layer)
  if (o.stalk !== false) {
    const p0 = X([0, 0.8]), p1 = X([0, 1.32]);
    cut(capsulePts(p0[0], p0[1], p1[0], p1[1], r * 0.09, 6), COL.petiole, { key: key + 'pt', tear: 0.3, sb: 5, sy: 3, grain: false });
    const sl = clamp(o.seal ?? 0);
    if (sl > 0.01) {
      const q0 = X([-0.09 * sl, 1.2]), q1 = X([0.09 * sl, 1.2]);
      cut(capsulePts(q0[0], q0[1], q1[0], q1[1], r * 0.075, 6), COL.cork, { key: key + 'ck', tear: 0.3, sb: 3, sy: 2, grain: false });
    }
  }
  // 1. the yellow-orange base sheet
  cut(leafOutlineU(64).map(X), base, { key: key + 'base', tear: 0.6, sb: 12, sy: 7, grain: 0.4, crayon: COL.carD, crAl: 0.14, crPer: 70 });
  // 2. anthocyanin panels, 3. chlorophyll panels
  const lift = o.lift;
  for (const [lay, amt, ord, col, colD] of [['r', rd, 'or', COL.ant, COL.antD], ['g', g, 'og', COL.chl, COL.chlD]]) {
    if (amt <= 0.001) continue;
    LF_PANELS.forEach((p, i) => {
      const k = lay === 'g' ? clamp((amt - 0.6 * p[ord]) / 0.4) : clamp((amt - 0.5 * p[ord]) / 0.5);
      const s = k >= 0.999 ? 1 : EZ.io(k);
      if (s < 0.06) return;
      let U = p.U.map(([u, v]) => [p.c[0] + (u - p.c[0]) * s, p.c[1] + (v - p.c[1]) * s]);
      let sh = { sb: 3, sy: 2 };
      if (lay === 'g' && lift && lift.j === i && lift.k > 0.001) {        // peel up: hinge on the midrib, swing outward + up
        const hk = EZ.io(clamp(lift.k)), hx = 0, hy = p.U[0][1];
        U = U.map(([u, v]) => { const du = u - hx, dv = v - hy; const ang = -p.s * 0.55 * hk; return [hx + du * Math.cos(ang) - dv * Math.sin(ang) + p.s * 0.08 * hk, hy + du * Math.sin(ang) + dv * Math.cos(ang) - 0.1 * hk]; });
        sh = { sb: 4 + 14 * hk, sy: 2 + 8 * hk };
      }
      cut(U.map(X), col, { key: key + lay + i, tear: 0.35, amt: 0.5, ...sh, grain: 0.3, crayon: colD, crAl: 0.16, crPer: 70 });
    });
  }
  // veins: thin pale lines (cream-green while green, deeper orange after)
  const vc = g > 0.5 ? COL.chlL : COL.carD;
  ink([X(leafMid(0)), X(leafMid(0.97))], { w: Math.max(2, r * 0.028), color: vc, amt: 0.15, key: key + 'mr' });
  for (let j = 1; j < LF.n; j++) for (const s of [-1, 1]) ink([X(leafMid(LF.veins[j])), X(leafAt(Math.min(1, LF.veins[j] + 0.14), s * 0.92))], { w: Math.max(1.6, r * 0.02), color: vc, amt: 0.15, key: key + 'v' + j + s });
  // the face (centred a little below the middle), on a soft paper oval so it reads on any colour
  const fx = 0, fy = 0.12, F = X([fx, fy]), s = r / 125, I = PAL.ink, lk = (o.look ?? 0) * r * 0.06;
  const mood = o.mood ?? 'calm', blink = mod(TT + 0.7, 3.4) < 0.1;
  if (mood !== 'none') for (const ex of [-0.16, 0.16]) {
    const E = X([ex + lk / r, fy - 0.04]);
    if (mood === 'happy') ink(arcPts(E[0], E[1] + 6 * s, 10 * s, Math.PI * 1.15, Math.PI * 1.85, 8), { w: 4.5 * s, color: I, amt: 0.2, key: key + 'eh' + ex });
    else if (mood === 'focus' || blink) ink([[E[0] - 8 * s, E[1]], [E[0] + 8 * s, E[1]]], { w: 4.5 * s, color: I, amt: 0.2, key: key + 'ef' + ex });
    else { dot(E[0], E[1], (mood === 'wow' ? 10 : 8) * s, I); dot(E[0] + 2.6 * s, E[1] - 3 * s, 2.8 * s, '#fff'); }
  }
  if (mood !== 'none') {
  const C1 = X([-0.27, fy + 0.06]), C2 = X([0.27, fy + 0.06]);
  ctx.fillStyle = 'rgba(240,110,120,0.4)'; ctx.beginPath(); ctx.ellipse(C1[0] + lk, C1[1], 10 * s, 6 * s, a, 0, TAU); ctx.ellipse(C2[0] + lk, C2[1], 10 * s, 6 * s, a, 0, TAU); ctx.fill();
  const M = X([lk / r, fy + 0.12]);
  if (mood === 'wow') { ctx.fillStyle = I; ctx.beginPath(); ctx.ellipse(M[0], M[1], 7 * s, 9.5 * s, a, 0, TAU); ctx.fill(); }
  else if (mood === 'happy') { ctx.fillStyle = I; ctx.beginPath(); ctx.arc(M[0], M[1] - 4 * s, 12 * s, a, a + Math.PI); ctx.closePath(); ctx.fill(); }
  else if (mood === 'sad') ink(arcPts(M[0], M[1] + 10 * s, 11 * s, a + Math.PI * 1.2, a + Math.PI * 1.8, 8), { w: 4 * s, color: I, amt: 0.2, key: key + 'ms' });
  else ink(arcPts(M[0], M[1] - 9 * s, 11 * s, a + Math.PI * 0.2, a + Math.PI * 0.8, 8), { w: 4 * s, color: I, amt: 0.2, key: key + 'mc' });
  }
  // a little arm waving from the right margin (leaf-coloured)
  const wv = clamp(o.wave ?? 0);
  if (wv > 0.01) {
    const A0 = X([0.5, 0.25]), ang = a - 0.5 - (0.45 + 0.35 * Math.sin(TT * TAU * 2)) * wv;
    const L = r * 0.42 * wv;
    cut(capsulePts(A0[0], A0[1], A0[0] + Math.cos(ang) * L, A0[1] + Math.sin(ang) * L, r * 0.12, 6), g > 0.5 ? COL.chl : rd > 0.5 ? COL.ant : base, { key: key + 'arm', tear: 0.3, sb: 4, sy: 3, grain: false });
  }
  if (!o.noSpark) SPARK_AT = toScreen(x, y);
}
function mixC(a, b, u) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, '0')).join(''); }
STYLE.hero = (x, y, r, o = {}) => heroLeaf(x, y, r, { ...LEAF(TT), mood: o.mood ?? 'wow', key: 'hero' + (o.key ?? '') });
STYLE.heroPts = (x, y, r, n = 96) => leafPts(x, y, r, 0, n);
STYLE.heroColor = COL.chl;

// =====================================================================
//  CAST — big, simple, readable (r ≥ 18)
// =====================================================================
// the twig/branch: a tapered bark capsule from (x0, y0) to (x1, y1), width w at the thick end
function twig(x0, y0, x1, y1, w = 40, o = {}) {
  const key = o.key ?? 'tw', n = 8, P = [], L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
  for (let i = 0; i <= n; i++) { const t = i / n, ww = lerp(w, w * 0.45, t) / 2; P.push([x0 + ux * L * t + nx * ww, y0 + uy * L * t + ny * ww]); }
  for (let i = n; i >= 0; i--) { const t = i / n, ww = lerp(w, w * 0.45, t) / 2; P.push([x0 + ux * L * t - nx * ww, y0 + uy * L * t - ny * ww]); }
  cut(P, o.c ?? COL.bark, { key, tear: 0.5, sb: 8, sy: 5, grain: 0.4, crayon: COL.barkD, crAl: 0.2, crPer: 60 });
}
// a bud (chồi): a pointed brown-red teardrop pointing along angle a (0 = up), length L
function bud(x, y, L = 50, a = 0, o = {}) {
  const Q = [];
  for (let i = 0; i <= 24; i++) { const t = i / 24, w = L * 0.3 * Math.pow(Math.sin(Math.PI * t), 0.8) * (1.1 - 0.5 * t); Q.push([w, -L * t]); }
  for (let i = 23; i > 0; i--) { const t = i / 24, w = L * 0.3 * Math.pow(Math.sin(Math.PI * t), 0.8) * (1.1 - 0.5 * t); Q.push([-w, -L * t]); }
  const c = Math.cos(a), s = Math.sin(a);
  cut(Q.map(([u, v]) => [x + u * c - v * s, y + u * s + v * c]), o.c ?? '#9b5a3c', { key: o.key ?? 'bud', tear: 0.3, sb: 4, sy: 3, grain: false, crayon: '#6b3a24', crAl: 0.25, crPer: 50 });
}
// a sugar cube (đường): white rounded square with ink outline + a tiny face optional; s = half-size (≥ 20)
function sugarCube(x, y, s = 24, o = {}) {
  const P = rot(rect(x - s, y - s, 2 * s, 2 * s, s * 0.25), x, y, o.a ?? 0.15);
  cut(P, o.c ?? COL.sugar, { key: o.key ?? 'sug', tear: 0.2, sb: 4, sy: 3, grain: false });
  ink([...P, P[0]], { w: 2.5, color: COL.textD, amt: 0.15, key: (o.key ?? 'sug') + 'o' });
}
// a nutrient parcel (đạm): a kraft paper bundle with string; s = half-size (≥ 22)
function parcel(x, y, s = 26, o = {}) {
  const key = o.key ?? 'pc';
  cut(rot(rect(x - s, y - s * 0.8, 2 * s, 1.6 * s, 6), x, y, o.a ?? -0.1), COL.kraft, { key, tear: 0.3, sb: 4, sy: 3, grain: false, crayon: COL.kraftD, crAl: 0.2, crPer: 50 });
  ink(rot([[x - s, y], [x + s, y]], x, y, o.a ?? -0.1), { w: 3, color: COL.kraftD, amt: 0.1, key: key + 's1' });
  ink(rot([[x, y - s * 0.8], [x, y + s * 0.8]], x, y, o.a ?? -0.1), { w: 3, color: COL.kraftD, amt: 0.1, key: key + 's2' });
}
// a paper sun (no face) with soft rays; k 0..1 brightness (rays length)
function sunDisc(x, y, r = 80, o = {}) {
  const key = o.key ?? 'sun', k = clamp(o.k ?? 1);
  for (let i = 0; i < 10; i++) { const ang = i / 10 * TAU + TT * 0.15; const r0 = r * 1.15, r1 = r * (1.15 + 0.35 * k); cut(capsulePts(x + Math.cos(ang) * r0, y + Math.sin(ang) * r0, x + Math.cos(ang) * r1, y + Math.sin(ang) * r1, r * 0.13, 4), '#f7d77a', { key: key + 'r' + i, tear: 0.2, shadow: false, grain: false }); }
  cut(ellipsePts(x, y, r, r, 0, 28), '#f9c74f', { key: key + 'd', tear: 0.4, sb: 8, sy: 4, grain: 0.3 });
}
// a crescent moon
function moon(x, y, r = 60, o = {}) {
  const key = o.key ?? 'moon', P = [];
  for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + Math.PI * i / 24; P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  for (let i = 24; i >= 0; i--) { const a = -Math.PI / 2 + Math.PI * i / 24; P.push([x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r]); }
  cut(P, '#f3ead6', { key, tear: 0.3, sb: 8, sy: 3, grain: false });
}
// a simple eye (the viewer's eye) — almond outline + iris, looking left (dir -1) or right (1)
function eyeIcon(x, y, s = 60, dir = -1, o = {}) {
  const key = o.key ?? 'eye', P = [];
  for (let i = 0; i <= 16; i++) { const t = i / 16; P.push([x - s + 2 * s * t, y - s * 0.55 * Math.sin(Math.PI * t)]); }
  for (let i = 15; i > 0; i--) { const t = i / 16; P.push([x - s + 2 * s * t, y + s * 0.55 * Math.sin(Math.PI * t)]); }
  cut(P, '#fbf6ea', { key, tear: 0.2, sb: 5, sy: 3, grain: false });
  dot(x + dir * s * 0.18, y, s * 0.32, '#5a7a8a'); dot(x + dir * s * 0.18, y, s * 0.16, PAL.ink); dot(x + dir * s * 0.1, y - s * 0.1, s * 0.07, '#fff');
}
// =====================================================================
//  SMALL PIECES
// =====================================================================
// a paper thermometer: bulb at (x, y), tube up to y - h. v 0..1 fill; col: COL.heat (hot) or COL.cool (cool)
function thermo(x, y, h, v, o = {}) {
  const c = o.col ?? COL.heat, key = o.key ?? 'th';
  cut(capsulePts(x, y - h, x, y, 44, 6), '#fbf6ea', { key: key + 'tb', sb: 6, sy: 4 });
  cut(ellipsePts(x, y + 6, 36, 36, 0, 22), c, { key: key + 'bu', sb: 6, sy: 4 });
  const top = y - (h - 18) * clamp(v);
  if (v > 0.01) cut(capsulePts(x, top, x, y, 20, 4), c, { key: key + 'fl', shadow: false, tear: 0.4 });
  for (let i = 1; i <= 4; i++) ink([[x + 24, y - h * i / 5], [x + 36, y - h * i / 5]], { w: 3, color: COL.textD, amt: 0.2, key: key + 'tk' + i });
}
// a wavy arrow from (x0, y0) to (x1, y1); part 0..1 grows from the tail; col COL.heat / COL.cool / COL.blood
function waveArrow(x0, y0, x1, y1, o = {}) {
  const k = clamp(o.part ?? 1); if (k <= 0.01) return;
  const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
  const P = [], amp = o.amp ?? 10, ph = (o.ph ?? 0) + TT * 6;
  for (let i = 0; i <= 26; i++) { const sx = (i / 26) * L * k; const w = Math.sin(sx / 24 - ph) * amp * Math.min(1, sx / 30, (L * k - sx) / 30 + 0.2); P.push([x0 + ux * sx + nx * w, y0 + uy * sx + ny * w]); }
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  const col = o.col ?? COL.heat, lw = o.w ?? 9;
  ink(P, { w: lw, color: col, amt: 0.3, key: (o.key ?? 'wa') + 'l' });
  const e = P[P.length - 1], hl = o.head ?? 26;
  ink([[e[0] - ux * hl + nx * hl * 0.6, e[1] - uy * hl + ny * hl * 0.6], e, [e[0] - ux * hl - nx * hl * 0.6, e[1] - uy * hl - ny * hl * 0.6]], { w: lw, color: col, amt: 0.3, key: (o.key ?? 'wa') + 'h' });
  ctx.restore();
}
// a straight arrow (ink by default)
function simpleArrow(x0, y0, x1, y1, o = {}) {
  const k = clamp(o.part ?? 1); if (k <= 0.01) return;
  const ex = lerp(x0, x1, k), ey = lerp(y0, y1, k), L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux, hl = o.head ?? 24;
  ctx.save(); ctx.globalAlpha = clamp(o.al ?? 1);
  const col = o.col ?? COL.textD, lw = o.w ?? 7;
  ink([[x0, y0], [ex, ey]], { w: lw, color: col, amt: 0.3, key: (o.key ?? 'sa') + 'l' });
  ink([[ex - ux * hl + nx * hl * 0.6, ey - uy * hl + ny * hl * 0.6], [ex, ey], [ex - ux * hl - nx * hl * 0.6, ey - uy * hl - ny * hl * 0.6]], { w: lw, color: col, amt: 0.3, key: (o.key ?? 'sa') + 'h' });
  ctx.restore();
}
// a full-bleed wall + floor/table for a scene (one dominant wall colour per scene; flat, no dotted pattern)
function room(wall, floorY = 1180, floor = PAL.wood, key = 'room') {
  cut(rect(-40, -40, W + 80, floorY + 40, 0), wall, { key: key + 'w', shadow: false, tear: 0, grain: 0.4 });
  cut(rect(-40, floorY, W + 80, H - floorY + 40, 0), floor, { key: key + 'f', tear: 0.6, sy: -4, grain: 0.4 });
}

// =====================================================================
//  THE BRANCH WORLD (hook + end): a full-bleed sky, a far hill, the bark branch coming in from the left edge to the
//  hero's petiole tip at BW.attach = [540, 1100] (the hero leaf at HOME [540, 770, 250] hangs from it), a short side twig
//  with two small plain leaves (no faces), clouds drifting, a small bird on the branch. Grass from y BW.ground.
//  o: { sky (colour), later (end version: the bird has flown to the right, the side leaves are gone, a bud at the
//  attach point is drawn by the scene), sideLeaves: { green, red, warm } colour state for the two side leaves }
// =====================================================================
const BW = { attach: [540, 1100], ground: 1200 };
function branchWorld(o = {}) {
  cut(rect(-40, -40, W + 80, BW.ground + 40, 0), o.sky ?? COL.skyAut, { key: 'bwsky', shadow: false, tear: 0, grain: 0.3 });
  // far hill
  const HP = [[-40, BW.ground]]; for (let i = 0; i <= 12; i++) { const x = -40 + i * 100; HP.push([x, 1010 + 40 * Math.sin(i * 0.9) - 30 * Math.cos(i * 0.4)]); } HP.push([W + 40, BW.ground]);
  cut(HP, o.later ? '#d9a77a' : '#e2b98a', { key: 'bwhill', shadow: false, tear: 0.6, grain: 0.3 });
  // clouds drifting right
  for (const [i, cy, sp, ph] of [[0, 430, 12, 100], [1, 560, 8, 700]]) {
    const cx = -180 + mod(ph + TT * sp + (o.later ? 260 : 0), 1440);
    cut(ellipsePts(cx, cy, 96, 34, 0, 20), PAL.paper, { key: 'bwcl' + i, sb: 6, sy: 3, grain: false });
    cut(ellipsePts(cx + 40, cy - 22, 56, 32, 0, 18), PAL.paper, { key: 'bwcm' + i, shadow: false, grain: false });
  }
  // grass
  cut(rect(-40, BW.ground, W + 80, H - BW.ground + 40, 0), '#b9a35a', { key: 'bwgrass', tear: 0.8, sy: -4, grain: 0.3 });
  // the branch: from off the left edge to just past the attach point, a side twig up-left
  twig(-60, 1138, 640, 1100, 70, { key: 'bwbr' });
  twig(220, 1118, 120, 960, 30, { key: 'bwtw' });
  const sl = o.sideLeaves ?? { green: 0, red: 0, warm: 0.5 };
  if (!o.later) {
    heroLeaf(118, 880, 70, { ...sl, a: -0.35, key: 'bwl1', noSpark: true, mood: 'none' });
    heroLeaf(250, 1010, 56, { ...sl, a: 0.5, key: 'bwl2', noSpark: true, mood: 'none' });
  }
  // a small bird on the branch (bobbing), flown to the right side in the later version
  const bx = o.later ? 900 : 380, by = o.later ? 1170 : 1080, bob = Math.sin(TT * 5) * 3;
  cut(ellipsePts(bx, by - 26 + bob, 34, 24, 0, 18), '#6d7fa8', { key: 'bwbd', sb: 4, sy: 3, grain: false });
  cut(ellipsePts(bx + 30, by - 46 + bob, 18, 18, 0, 14), '#6d7fa8', { key: 'bwbh', shadow: false, grain: false });
  cut([[bx + 46, by - 50 + bob], [bx + 62, by - 44 + bob], [bx + 46, by - 40 + bob]], '#e9a23b', { key: 'bwbk', shadow: false, grain: false, tear: 0 });
  dot(bx + 34, by - 50 + bob, 3.5, PAL.ink);
}
