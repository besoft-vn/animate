// =====================================================================
//  sc-geo.js — eras travel · dist · sphere · three (owned by the sc-geo agent). One continuous diagram (GEO).
//   travel (18.5–23.5)  ground, the small phone at P, S1. "bay": a blue pulse runs S1 → phone; the yellow readout
//                       Δt counts 0,00 → 0,07 s and lands on "phần" (bảy phần trăm). "c ≈ 300 000 km/s" (c blue).
//                       The blue signal path S1 → phone stays.
//   dist   (23.5–28.5)  "d = c × Δt" Written, then "≈ 300 000 × 0,07" and "≈ 21 000 km"; the path turns teal, label "d".
//   sphere (28.5–33.75) formulas fade; the teal circle (2-D slice of the sphere) of radius d around S1 is drawn from P,
//                       very faint fill; "mặt cầu (lát cắt phẳng)"; a gold "?" slides along the circle; "tâm" ring at S1;
//                       then the far circle dims and the arc near P stays bright.
//   three  (33.75–38.25) S2 on "hai", S3 on "ba", each with a faint full circle + bright arc near P; on "cắt nhau" a
//                       flash at P and a small magnifier ring; everything else fades, leaving the final state.
//
//  EXACT FINAL STATE at 38.25 (= GE_final(), static, drawn in this order; sc-fix matches it):
//    1. groundArc(1, 1)
//    2. distArc(i, GEO.R[i], { span: 0.5, w: 6 })                 for i = 0, 1, 2   (teal, full alpha)
//    3. satellite(GEO.S[i][0], GEO.S[i][1], 0.6, { aim: GEO.ang[i] })  for i = 0, 1, 2
//    4. phone(GEO.P[0], GEO.P[1] - 55, 0.22)                      (s 0.22 → 57 × 110, bottom edge on P)
//    + the hero heroAt(...HOME, { mood: 'calm' }). No labels, no formulas, no blue arcs (all gone by 38.0).
// =====================================================================
const GE_PS = 0.22, GE_PY = GEO.P[1] - 250 * GE_PS;            // phone scale, phone centre y (bottom on P)
const GE_TOP = [GEO.P[0], GEO.P[1] - 500 * GE_PS];              // the phone's top edge centre: where the pulse lands
let GE_Cc = null;
function GE_C() {
  if (GE_Cc) return GE_Cc;
  GE_Cc = {
    bay: VW('travel', 'bay'), toc: VW('travel', 'tốc'), phan: VW('travel', 'phần'),
    tre: VW('dist', 'trễ'), nhan: VW('dist', 'nhân'), sang: VW('dist', 'sáng'), ra: VW('dist', 'ra'), khoang: VW('dist', 'khoảng'),
    dau: VW('sphere', 'đâu'), mat: VW('sphere', 'mặt'), tam: VW('sphere', 'tâm'),
    hai: VW('three', 'hai'), ba: VW('three', 'ba'), cat: VW('three', 'cắt'), gan: VW('three', 'gần'),
  };
  return GE_Cc;
}
// the hero at HOME; within 0.6 s of either end of era `id` it is calm, looks ahead, never hops
function GE_hero(id, look, mood, hop) {
  const t = TT, near = t < ET(id) + 0.6 || t > EE(id) - 0.6;
  heroAt(HOME[0], HOME[1], HOME[2], near ? { mood: 'calm' } : { look, mood: mood || 'calm', hop: hop || 0 });
}
const GE_dish = (i) => [GEO.S[i][0] + Math.cos(GEO.ang[i]) * 62 * 0.6, GEO.S[i][1] + Math.sin(GEO.ang[i]) * 62 * 0.6];

// ---- persistent pieces (identical on both sides of every boundary)
const GE_ground = (p = 1) => groundArc(p, 1);
const GE_phone = (p = 1) => phone(GEO.P[0], GE_PY, GE_PS, { p });
const GE_sat = (i, p = 1) => satellite(GEO.S[i][0], GEO.S[i][1], 0.6, { aim: GEO.ang[i], p });
const GE_arc = (i, p = 1, al = 1) => distArc(i, GEO.R[i], { span: 0.5, w: 6, p, al });
// the full circle (faint) around Si, ShowCreation starting from the direction of P
function GE_circle(i, p, al, fill = 0) {
  if (p <= 0 || al <= 0) return;
  const [sx, sy] = GEO.S[i], a = GEO.ang[i];
  if (fill > 0) { ctx.save(); ctx.globalAlpha = fill * al * smoothM(p); ctx.fillStyle = COL.dist; ctx.beginPath(); ctx.arc(sx, sy, GEO.R[i], 0, TAU); ctx.fill(); ctx.restore(); }
  showCreation(arcPts(sx, sy, GEO.R[i], a, a + TAU, 200), p, { c: COL.dist, w: 4, al });
}
// the S1 → phone path (blue signal path, or teal distance), p = drawn-on part
function GE_path(c, p = 1, al = 1, w = 5) { const D = GE_dish(0); segLine(D[0], D[1], GE_TOP[0], GE_TOP[1], c, w, p, al); }
// the label "d" beside the path (left side, away from the formulas)
const GE_dLab = (p, al = 1) => vt([{ s: 'd', c: COL.dist, it: true }], 278, 800, 66, p, { al });
// formula block (upper right)
const GE_FX = 700;
const GE_cLab = (p, al = 1, k = 1) => GE_scaled(GE_FX, 470, k, () => vt([{ s: 'c', c: COL.sig, it: true }, { s: ' ≈ 300 000 km/s', c: COL.text }], GE_FX, 490, 54, p, { al }));
const GE_dtLab = (v, p, al = 1, k = 1) => GE_scaled(GE_FX, 560, k, () => vt([{ s: 'Δ', c: COL.time }, { s: 't', c: COL.time, it: true }, { s: ' = ', c: COL.text }, { s: fmtNum(v, 2).replace('.', ',') + ' s', c: COL.time }], GE_FX, 580, 62, p, { al }));
const GE_f1 = (p, al = 1) => vt([{ s: 'd', c: COL.dist, it: true }, { s: ' = ', c: COL.text }, { s: 'c', c: COL.sig, it: true }, { s: ' × ', c: COL.text }, { s: 'Δ', c: COL.time }, { s: 't', c: COL.time, it: true }], GE_FX, 710, 80, p, { al });
const GE_f2 = (p, al = 1) => vt([{ s: '≈ ', c: COL.text }, { s: '300 000', c: COL.sig }, { s: ' × ', c: COL.text }, { s: '0,07', c: COL.time }], GE_FX, 800, 58, p, { al });
const GE_f3 = (p, al = 1) => vt([{ s: '≈ ', c: COL.text }, { s: '21 000 km', c: COL.dist }], GE_FX, 885, 64, p, { al });
function GE_scaled(x, y, k, f) { if (k === 1) return f(); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); f(); ctx.restore(); }
function GE_box(cx, cy, w, h, c, al) {
  if (al <= 0.001) return;
  ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = rgbaM(c, 0.16); ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
  ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.strokeRect(cx - w / 2, cy - h / 2, w, h); ctx.restore();
}
// labels of the sphere beat
const GE_sphLab = (p, al = 1) => { vt([{ s: 'mặt cầu', c: COL.dist }], 700, 480, 62, p, { al }); vt('(lát cắt phẳng)', 700, 552, 50, p, { col: COL.textD, al }); };
function GE_tam(p, al = 1) {
  if (p <= 0 || al <= 0) return;
  const [x, y] = GEO.S[0];
  showCreation(arcPts(x, y, 34, -Math.PI / 2, 1.5 * Math.PI, 40), p, { c: COL.dist, w: 4, al });
  mDot(x, y, 9, COL.dist, al * p);
  vt([{ s: 'tâm', c: COL.dist }], 70, 590, 56, p, { align: 'left', al });
}
// a few small blue arcs leaving a satellite's dish towards P (quiet life)
const GE_sig = (i, al) => { if (al > 0.01) { const D = GE_dish(i); sigArcs(D[0], D[1], TT, { dir: GEO.ang[i], n: 2, r0: 24, r1: 170, speed: 70, half: 0.4, w: 5, al: 0.55 * al }); } };


// ---- repeating time signals: every 1.2 s a blue pulse (with a soft glow) runs from each satellite's dish to the phone —
// the phone keeps hearing them. Pure function of absolute TT with one envelope per satellite, so it is identical on both
// sides of every boundary. All envelopes are 0 from EE('three') - 0.35 on.
function GE_repAl(i, t) {
  const C = GE_C(), out = 1 - seg(t, EE('three') - 0.8, EE('three') - 0.35);
  if (i === 1) return seg(t, C.hai + 0.7, C.hai + 1.1) * out;
  if (i === 2) return seg(t, C.ba + 0.7, C.ba + 1.1) * out;
  if (t < ET('sphere') + 0.1) return seg(t, C.phan + 0.1, C.phan + 0.3);
  if (t < C.tam) return 1 - seg(t, ET('sphere') + 0.1, ET('sphere') + 0.5);
  return seg(t, C.tam + 0.9, C.tam + 1.3) * out;
}
function GE_rep(i) {
  const t = TT, al = GE_repAl(i, t); if (al <= 0.001) return;
  const per = 1.2, ph = mod(t - 0.4 * i - 0.2, per) / 0.95; if (ph >= 1) return;
  const D = GE_dish(i), x = lerp(D[0], GE_TOP[0], ph), y = lerp(D[1], GE_TOP[1], ph), k = al * Math.min(1, ph / 0.1, (1 - ph) / 0.1);
  glowAt(x, y, 130, COL.sig, 0.5 * k); sigPulse(D, GE_TOP, ph, { tail: 0.1, al: k });
}

// ---- the persistent state of the diagram as of the END of beat `upTo` (all 'now'); k = alpha of the beat's
// transient labels (1 = as left at the end of that beat; the next beat fades them with k → 0)
function GE_base(upTo, k = 1) {
  GE_ground();
  if (upTo === 'travel') {
    GE_path(COL.sig, 1, 0.5, 5);
    GE_sat(0); GE_phone();
    GE_cLab(1, k); GE_dtLab(0.07, 1, k);
  } else if (upTo === 'dist') {
    GE_path(COL.dist, 1, 1, 6);
    GE_sat(0); GE_phone();
    GE_dLab(1);
    GE_cLab(1, k); GE_dtLab(0.07, 1, k); GE_f1(1, k); GE_f2(1, k); GE_f3(1, k);
  } else if (upTo === 'sphere') {
    GE_circle(0, 1, 0.3, 0.05);
    GE_path(COL.dist, 1, k, 6);
    GE_arc(0);
    GE_sat(0); GE_phone();
    GE_dLab(1, k); GE_sphLab(1, k); GE_tam(1, k);
  } else GE_final();
}
// the exact final state at the end of "three" (38.25): see the header. Static.
function GE_final() {
  groundArc(1, 1);
  for (let i = 0; i < 3; i++) distArc(i, GEO.R[i], { span: 0.5, w: 6 });
  for (let i = 0; i < 3; i++) satellite(GEO.S[i][0], GEO.S[i][1], 0.6, { aim: GEO.ang[i] });
  phone(GEO.P[0], GEO.P[1] - 55, 0.22);
}

// =====================================================================  travel
SCENES.travel = function () {
  const t = TT, C = GE_C(), e0 = ET('travel');
  GE_ground(runS(e0 + 0.05, 0.9));
  // the pulse: S1 dish → phone, from "bay" to "phần"; Δt = 0,07 s · u (slow motion)
  const t0 = C.bay, t1 = C.phan, u = clamp((t - t0) / (t1 - t0));
  GE_path(COL.sig, u, 0.5, 5);
  GE_sig(0, clamp((t - e0 - 0.6) / 0.5) * (t < t0 ? 1 : 0.6));
  GE_sat(0, runS(e0 + 0.15, 0.9)); GE_phone(runS(e0 + 0.3, 0.8));
  if (t > t0 && t < t1) { const D = GE_dish(0); glowAt(lerp(D[0], GE_TOP[0], u), lerp(D[1], GE_TOP[1], u), 130, COL.sig, 0.5); sigPulse(D, GE_TOP, u, { tail: 0.16 }); }
  GE_rep(0);
  if (t >= t1) { flashAt(GE_TOP[0], GE_TOP[1], seg(t, t1, t1 + 0.5), COL.sig, 70); glowAt(GE_TOP[0], GE_TOP[1], 150, COL.sig, 0.55 * (1 - seg(t, t1, t1 + 1.0))); }
  // readouts
  GE_cLab(runS(C.toc, 0.9));
  const land = 1 + 0.12 * thereBack(seg(t, t1, t1 + 0.5));
  GE_dtLab(0.07 * u, runS(t0 - 0.1, 0.7), 1, land);
  // the hero: watches the pulse, wow while it flies, happy when it lands
  const look = t < t0 ? [GEO.S[0][0], GEO.S[0][1]] : t < t1 ? [lerp(GEO.S[0][0], GE_TOP[0], u), lerp(GEO.S[0][1], GE_TOP[1], u)] : [GE_FX, 580];
  const mood = t > t0 + 0.3 && t < t1 ? 'wow' : t >= t1 ? 'happy' : 'calm';
  GE_hero('travel', look, mood, thereBack(seg(t, t1 + 0.1, t1 + 0.6)));
  viTag('4', TITLES.travel);
};

// =====================================================================  dist
SCENES.dist = function () {
  const t = TT, C = GE_C();
  GE_ground();
  // the path turns teal on "khoảng cách" (a teal stroke sweeps over the blue one)
  const pt = runS(C.khoang - 0.2, 0.8);
  GE_path(COL.sig, 1, 0.5 * (1 - pt), 5);
  GE_path(COL.dist, pt, 1, 6);
  GE_sig(0, 0.6 * (1 - seg(t, C.khoang, C.khoang + 0.6)) + 0.6 * seg(t, C.khoang + 1.0, C.khoang + 1.6));
  GE_sat(0); GE_phone();
  GE_rep(0);
  GE_dLab(runS(C.khoang + 0.2, 0.7));
  // "thời gian trễ": Δt is indicated; "tốc độ ánh sáng": c is indicated
  GE_cLab(1, 1, indicateS(seg(t, C.sang - 0.5, C.sang + 0.1), 0.12));
  GE_dtLab(0.07, 1, 1, indicateS(seg(t, C.tre - 0.1, C.tre + 0.5), 0.12));
  // highlight boxes (manim SurroundingRectangle): Δt on "thời gian trễ", c on "tốc độ ánh sáng"
  GE_box(GE_FX, 562, 310, 84, COL.time, seg(t, ET('dist') + 0.3, ET('dist') + 0.6) * (1 - seg(t, C.nhan + 0.3, C.nhan + 0.7)));
  GE_box(GE_FX, 474, 440, 74, COL.sig, seg(t, C.sang - 0.6, C.sang - 0.3) * (1 - seg(t, C.ra + 0.3, C.ra + 0.7)));
  GE_f1(runS(C.nhan - 0.1, 1.0));
  GE_f2(runS(C.ra - 0.2, 1.0));
  GE_f3(runS(C.khoang + 0.4, 0.9));
  if (t > C.khoang + 0.9) { const u = seg(t, C.khoang + 0.9, C.khoang + 1.4); if (u < 1) flashAt(GE_FX + 60, 865, u, COL.dist, 60); }
  const look = t < C.nhan ? [GE_FX, 580] : t < C.ra ? [GE_FX, 700] : t < C.khoang + 0.6 ? [GE_FX, 860] : [330, 780];
  const mood = t > C.khoang && t < C.khoang + 1.5 ? 'wow' : t >= C.khoang + 1.5 ? 'happy' : 'calm';
  GE_hero('dist', look, mood, thereBack(seg(t, C.khoang + 1.0, C.khoang + 1.5)));
  viTag('5', TITLES.dist);
};

// =====================================================================  sphere
const GE_qAng = (t) => { const C = GE_C(); return 0.916 + 0.707 * Math.sin(1.25 * (t - (C.mat + 0.4))); };   // the "?" slides
SCENES.sphere = function () {
  const t = TT, C = GE_C(), e0 = ET('sphere');
  const fo = 1 - seg(t, e0 + 0.05, e0 + 0.6);                               // the dist formulas leave
  const cp = runS(e0 + 0.6, C.mat + 0.2 - (e0 + 0.6));                      // the circle: drawn from P, round S1
  const dim = seg(t, C.tam + 0.35, C.tam + 1.0);                            // then the far circle dims, the arc near P stays
  GE_ground();
  GE_circle(0, cp, lerp(1, 0.3, EZ.io(dim)), 0.05);
  GE_path(COL.dist, 1, 1, 6);
  if (dim > 0) GE_arc(0, 1, EZ.io(dim));
  GE_sig(0, 0.6 * (1 - seg(t, e0 + 0.6, e0 + 1.0)));
  GE_sat(0); GE_phone();
  GE_rep(0);
  GE_dLab(1);
  if (fo > 0) { GE_cLab(1, fo); GE_dtLab(0.07, 1, fo); GE_f1(1, fo); GE_f2(1, fo); GE_f3(1, fo); }
  // the circle's drawing tip (a teal dot rides it)
  if (cp > 0 && cp < 1) { const a = GEO.ang[0] + TAU * subPathFrac(cp); trackDot(GEO.S[0][0] + Math.cos(a) * GEO.R[0], GEO.S[0][1] + Math.sin(a) * GEO.R[0], COL.dist, { r: 10 }); }
  GE_sphLab(runS(C.mat, 0.8));
  // "?" : you could be anywhere on it
  const qa = clamp((t - (C.mat + 0.4)) / 0.4) * (1 - seg(t, EE('sphere') - 0.75, EE('sphere') - 0.35));
  let qx = 0, qy = 0;
  if (qa > 0) {
    const a = GE_qAng(t); qx = GEO.S[0][0] + Math.cos(a) * GEO.R[0]; qy = GEO.S[0][1] + Math.sin(a) * GEO.R[0];
    glowAt(qx, qy, 120, COL.you, 0.45 * qa);
    ctx.save(); ctx.globalAlpha = qa; ctx.fillStyle = MC.bg; ctx.beginPath(); ctx.arc(qx, qy, 28, 0, TAU); ctx.fill(); ctx.restore();
    showCreation(arcPts(qx, qy, 28, 0, TAU, 32), 1, { c: COL.you, w: 4, al: qa });
    mText([{ s: '?', c: COL.you }], qx, qy + 15, 44, { align: 'center', alpha: qa });
  }
  GE_tam(runS(C.tam - 0.05, 0.7));
  // the hero
  const look = t < C.mat ? [GEO.P[0], GEO.P[1] - 200] : t < C.tam ? (qa > 0 ? [qx, qy] : [700, 500]) : [GEO.S[0][0], GEO.S[0][1]];
  const mood = t > C.mat && t < C.tam + 0.6 ? 'wow' : t >= C.tam + 0.6 ? 'happy' : 'calm';
  GE_hero('sphere', look, mood, thereBack(seg(t, C.mat + 0.1, C.mat + 0.6)));
  viTag('6', TITLES.sphere);
};
// fraction of the closed circle ShowCreation has drawn at progress p (showCreation without fill sweeps linearly)
const subPathFrac = (p) => clamp(p);

// =====================================================================  three
SCENES.three = function () {
  const t = TT, C = GE_C(), e0 = ET('three');
  const lab = 1 - seg(t, e0 + 0.05, e0 + 0.6);                    // sphere labels leave before S2 arrives
  const rad = 1 - seg(t, C.hai + 0.6, C.hai + 1.2);                // the radius line + "d" leave
  const far = 1 - seg(t, C.cat + 0.1, C.cat + 0.7);                // the faint full circles leave (by ~37.5)
  GE_ground();
  // faint full circles (+ S1's faint fill)
  GE_circle(0, 1, 0.3 * far, 0.05);
  const s2 = runS(C.hai - 0.05, 0.6), s3 = runS(C.ba - 0.05, 0.6);
  GE_circle(1, runS(C.hai + 0.25, 1.0), 0.3 * far, 0);
  GE_circle(2, runS(C.ba + 0.25, 1.0), 0.3 * far, 0);
  GE_path(COL.dist, 1, rad, 6);
  // the bright arcs near P
  GE_arc(0);
  GE_arc(1, runS(C.hai + 0.35, 0.8));
  GE_arc(2, runS(C.ba + 0.35, 0.8));
  // quiet signal arcs from each satellite (gone by 38.0)
  const sg = (1 - seg(t, EE('three') - 0.75, EE('three') - 0.3));
  GE_sig(1, 0.6 * seg(t, C.hai + 0.6, C.hai + 1.1) * sg);
  GE_sig(2, 0.6 * seg(t, C.ba + 0.6, C.ba + 1.1) * sg);
  GE_sat(0); GE_sat(1, s2); GE_sat(2, s3);
  GE_phone();
  GE_rep(0); GE_rep(1); GE_rep(2);
  GE_dLab(1, rad);
  if (lab > 0) { GE_sphLab(1, lab); GE_tam(1, lab); }
  // "cắt nhau": a flash where they cross; "gần một điểm": a small magnifier ring round P
  if (t > C.cat + 0.1) { const u = seg(t, C.cat + 0.1, C.cat + 0.6); if (u < 1) flashAt(GEO.P[0], GEO.P[1], u, COL.dist, 60); }
  const mg = runS(C.gan - 0.1, 0.5) * (1 - seg(t, EE('three') - 0.65, EE('three') - 0.2));
  if (mg > 0) {
    const r = 86 * (1 + 0.04 * Math.sin(TAU * 1.2 * (t - C.gan)));
    showCreation(arcPts(GEO.P[0], GEO.P[1], r, -Math.PI / 2, 1.5 * Math.PI, 48), 1, { c: COL.text, w: 4, al: mg });
    const a = Math.PI * 0.75;
    segLine(GEO.P[0] + Math.cos(a) * r, GEO.P[1] + Math.sin(a) * r, GEO.P[0] + Math.cos(a) * (r + 70 * mg), GEO.P[1] + Math.sin(a) * (r + 70 * mg), COL.text, 9, 1, mg);
  }
  // the hero
  const look = t < C.hai ? [GEO.S[0][0], GEO.S[0][1]] : t < C.ba ? [GEO.S[1][0], GEO.S[1][1]] : t < C.cat ? [GEO.S[2][0], GEO.S[2][1]] : [GEO.P[0], GEO.P[1]];
  const mood = t > C.hai && t < C.cat ? 'wow' : t >= C.cat ? 'happy' : 'calm';
  GE_hero('three', look, mood, thereBack(seg(t, C.cat + 0.2, C.cat + 0.7)));
  viTag('7', TITLES.three);
};
