// =====================================================================
//  SC — chapter 4 "Ngày dài, ngày ngắn" (owned by the chapter agent). ONE page, every era draws the same page state
//  (c4_page) from the global clock TT, so nothing jumps at a boundary; the camera (bridges.js) travels over it.
//
//  PAGE MAP (world = 1920×1080):
//    left    the Sun (230, 520) + the big globe (760, 520) r 260, tilt −23.4 (north leans toward the left-hand Sun = June)
//            with the Hà Nội (21°) and Oslo (60°) parallels seen edge-on; lit part (x < globe centre) inked yellow
//    right   a "whiteboard" column, rubbed out and re-used: clock (d1) + day/night bars (d3) → polar vignette (d5) →
//            mini orbit, axis fixed in space (d7) + Australian beach (d8) → four untilted Earths (d9)
//    bottom-left  the equation [straight beam] + [long day] = HÈ (d6)
//    d10     the big globe is rubbed out and Uranus (axis 98°) is drawn in its place, under the same Sun
//  PHYSICS: Sun on the LEFT ⇒ terminator = the vertical line through the globe centre; a parallel's lit share of its
//  edge-on segment, swept by a dot moving uniformly in angle, IS the day length (cos H = −tanφ·tanδ):
//  21° → ~13.3 h, 60° → ~18.5 h, 90° → the pole never leaves the light.
// =====================================================================
const c4_SUN = [230, 520, 85], c4_G = [760, 520, 260], c4_CLK = [1420, 318, 122];
const c4_S2 = [1400, 520, 48], c4_ORX = 265, c4_ORY = 130, c4_ER = 54;
const c4_DARK = '#3b3530';
// ---- timing anchors (words of the voice)
const c4_T = {
  d1: ET('d1'), d2: ET('d2'), d3: ET('d3'), d4: ET('d4'), d5: ET('d5'), d6: ET('d6'), d7: ET('d7'), d8: ET('d8'), d9: ET('d9'), d10: ET('d10'),
  doDai: VW('d1', 'độ'), bac: VW('d2', 'Bắc'), moi: VW('d2', 'mỗi'), lau: VW('d2', 'lâu'),
  haNoi: VW('d3', 'Hà'), ha: VW('d3', 'hạ'), muoi1: VW('d3', 'mười'), dong: VW('d3', 'đông'), muoi2: VW('d3', 'mười', 2),
  naUy: VW('d4', 'Na'), muoiChin: VW('d4', 'mười'),
  bacCuc: VW('d5', 'Bắc'), sau1: VW('d5', 'sáu'), bien: VW('d5', 'biến'),
  thang: VW('d6', 'thẳng'), chieu6: VW('d6', 'chiếu'), lau6: VW('d6', 'lâu'), nhiet: VW('d6', 'nhiệt'), mua6: VW('d6', 'mùa'),
  nam7: VW('d7', 'Nam'), dong7: VW('d7', 'đông'), sau7: VW('d7', 'Sáu'), doi7: VW('d7', 'đổi'),
  uc: VW('d8', 'Úc'), giang: VW('d8', 'Giáng'), mua8: VW('d8', 'mùa'), bai: VW('d8', 'bãi'),
  nghieng9: VW('d9', 'nghiêng'), ngay9: VW('d9', 'ngày'), giong: VW('d9', 'giống'), mua9: VW('d9', 'mùa'),
  vuong: VW('d10', 'Vương'), nghieng10: VW('d10', 'nghiêng'), chin: VW('d10', 'chín'), lan: VW('d10', 'lăn'), dem: VW('d10', 'đêm'), hai: VW('d10', 'hai'),
};
// erasures: [t0, duration, x0, y0, x1, y1]
const c4_ERASE = {
  bars: [c4_T.d5 + 0.05, 0.85, 1100, 590, 1740, 900],
  right: [c4_T.d7 + 0.05, 1.2, 1080, 170, 1760, 950],
  beach: [c4_T.d9 + 0.05, 0.8, 1095, 705, 1755, 950],
  globe: [c4_T.d10 - 0.1, 1.0, 470, 190, 1050, 850],
  orbit: [c4_T.d10 - 0.1, 1.0, 1080, 300, 1760, 850],
};

// ---- helpers --------------------------------------------------------
const c4_P = (a, b, s) => [lerp(a[0], b[0], s), lerp(a[1], b[1], s)];
// draw fn as if rubbed out from top to bottom by an eraser over [t0, t0+d] inside box; leaves a faint graphite ghost
function c4_erased(E, fn) {
  const [t0, d, x0, y0, x1, y1] = E, k = seg(TT, t0, t0 + d);
  if (k <= 0) { fn(); return; }
  if (k >= 1) { smudge((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) * 0.42, (y1 - y0) * 0.3, 0.05); return; }
  const ye = lerp(y0 - 40, y1 + 40, k);
  ctx.save(); ctx.beginPath(); ctx.rect(-SK_M, ye, W + 2 * SK_M, H + 2 * SK_M); ctx.clip();
  alphaDo(1 - 0.35 * k, fn); ctx.restore();
  smudge((x0 + x1) / 2, lerp(y0, ye, 0.5), (x1 - x0) * 0.42, Math.max(10, (ye - y0) * 0.4), 0.05 * k);
}
function c4_eraserOn(E) {
  const [t0, d, x0, y0, x1, y1] = E, k = seg(TT, t0, t0 + d); if (k <= 0 || k >= 1) return;
  const rows = 4, r = k * rows, tri = Math.floor(r) % 2 === 0 ? r % 1 : 1 - (r % 1);
  const x = lerp(x0 + 60, x1 - 60, tri), y = lerp(y0 - 40, y1 + 40, k);
  eraserTool(x, y, -0.35 + 0.12 * Math.sin(k * 30), 0.9);
}
// the parallel at latitude phi on globe geometry G (sun on the left: lit where x < x0); k writes it on.
// returns the dot's position; the dot runs once around in `per` seconds from t0 (uniform in angle = uniform in time)
function c4_lat(G, phi, x0, k, key, o = {}) {
  if (k <= 0) return null;
  const L = G.lat(phi), dx = L.b[0] - L.a[0], sx = Math.abs(dx) < 1e-6 ? (L.a[0] < x0 ? 1 : 0) : clamp((x0 - L.a[0]) / dx);
  const X = c4_P(L.a, L.b, sx), wl = (o.w ?? 10) * (1 + 0.5 * (o.pulse ?? 0));
  gline(writeOn([L.a, X], clamp(k * 1.6)) ?? [L.a, L.a], { w: wl, col: COL.sunD, key: key + 'l', second: false, amp: 0.8 });
  if (k > 0.6 && sx < 1) { ctx.save(); ctx.setLineDash([14, 12]); gline(writeOn([X, L.b], seg(k, 0.6, 1)) ?? [X, X], { w: 6, col: c4_DARK, key: key + 'n', second: false, amp: 0.6 }); ctx.restore(); }
  // tick marks at both ends
  if (k > 0.95) for (const e of [L.a, L.b]) gline([[e[0] - G.ux * 14, e[1] - G.uy * 14], [e[0] + G.ux * 14, e[1] + G.uy * 14]], { w: 4, key: key + 't' + e[0].toFixed(0), second: false });
  if (o.dot == null) return X;
  const th = TAU * (TT - o.dot) / (o.per ?? 3), cpos = c4_P(L.a, L.b, 0.5 - 0.5 * Math.cos(th)), front = Math.sin(th) >= 0, lit = cpos[0] < x0;
  alphaDo(seg(TT, o.dot, o.dot + 0.3) * (front ? 1 : 0.45), () => {
    const rr = 18;
    if (lit) gfill(loopPts(cpos[0], cpos[1], rr + 9, rr + 9, 0), COL.lit, { key: key + 'hal', a: 0.8 });
    ctx.fillStyle = lit ? COL.sun : c4_DARK; ctx.beginPath(); ctx.arc(cpos[0], cpos[1], rr, 0, TAU); ctx.fill();
    gline(loopPts(cpos[0], cpos[1], rr + 2, rr + 2, 0.1), { w: 3, key: key + 'dr' });
  });
  return X;
}
// a 24 h dial: a yellow wedge for the day share (frac), ink rim; hand spins
function c4_dial(x, y, r, frac, part, key) {
  if (part <= 0) return;
  gfill(loopPts(x, y, r, r, 0), SK.sheet, { key: key + 'p' });
  if (part > 0.4) { const P = [[x, y]]; const f = frac * seg(part, 0.4, 1); for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 - f * Math.PI + i / 40 * f * TAU; P.push([x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92]); }
    gfill(P, COL.sun, { key: key + 'w', a: 0.95, off: [0, 0] }); }
  gline(loopPts(x, y, r, r, 0.08), { w: 4, key: key + 'o', part: seg(part, 0, 0.5) });
  const a = TT * TAU / 2.2 - Math.PI / 2;
  if (part > 0.5) gline([[x, y], [x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7]], { w: 4, key: key + 'h', second: false });
}
// a day/night bar like a battery: day share in yellow from the left, night hatched graphite, a dashed 12 h tick
function c4_bar(x, y, w, h, frac, part, fill, key) {
  if (part <= 0) return;
  const P = sketchBox(x, y, w, h, 12);
  gfill(P, SK.sheet, { key: key + 'p' });
  if (fill > 0) { const xd = x + w * frac * fill;
    gfill([[x + 4, y + 4], [xd, y + 4], [xd, y + h - 4], [x + 4, y + h - 4]], COL.sun, { key: key + 'd', a: 0.95, off: [0, 0] });
    if (fill >= 1) { ctx.save(); gclip([[xd, y + 2], [x + w - 2, y + 2], [x + w - 2, y + h - 2], [xd, y + h - 2]]);
      gfill(P, c4_DARK, { key: key + 'nf', a: 0.22 * seg(TT, 0, 1) }); ghatch(xd, y, x + w, y + h, { ang: -0.8, gap: 11, col: SK.graph, w: 2.2, a: 0.8, key: key + 'nh' }); ctx.restore(); } }
  gline(P, { w: 4, key: key + 'o', part });
  gline(sketchBox(x + w + 2, y + h * 0.3, 16, h * 0.4, 4), { w: 3.5, key: key + 'nub', part });
  if (part >= 1) { ctx.save(); ctx.setLineDash([8, 8]); gpencil([[x + w / 2, y - 10], [x + w / 2, y + h + 10]], { w: 2.5, key: key + 'mid', a: 0.8, passes: 1 }); ctx.restore(); }
}
// a Santa hat on a hero at (x, y) r: graphite cone with a paper trim, red-marker pompom
function c4_hat(x, y, r, k) {
  if (k <= 0) return; alphaDo(k, () => {
    const cone = [[x - r * 0.62, y - r * 0.72], [x + r * 0.55, y - r * 0.8], [x + r * 0.25, y - r * 1.45], [x + r * 0.85, y - r * 1.7]];
    const C = [cone[0], cone[1], cone[3], [x - r * 0.05, y - r * 1.55]];
    gfill(C, '#d8d2c6', { key: 'c4hf' }); ctx.save(); gclip(C); ghatch(x - r, y - r * 1.9, x + r, y - r * 0.6, { ang: 0.9, gap: 9, col: SK.graph, w: 2, a: 0.7, key: 'c4hh' }); ctx.restore();
    gline(closeP(C), { w: 3.5, key: 'c4ho' });
    const T = [[x - r * 0.7, y - r * 0.62], [x + r * 0.62, y - r * 0.7], [x + r * 0.6, y - r * 0.92], [x - r * 0.68, y - r * 0.86]];
    gfill(T, SK.sheet, { key: 'c4ht' }); gline(closeP(T), { w: 3, key: 'c4hto' });
    ctx.fillStyle = SK.red; ctx.beginPath(); ctx.arc(cone[3][0], cone[3][1], r * 0.2, 0, TAU); ctx.fill();
    gline(loopPts(cone[3][0], cone[3][1], r * 0.22, r * 0.22, 0.1), { w: 3, key: 'c4hp' });
  });
}
// a tiny graphite Christmas tree (three stacked tiers + trunk + a star outline), base at (x, y)
function c4_xtree(x, y, k, sc = 1.6) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.translate(-x, -y); c4_xtree0(x, y, k); ctx.restore();
}
function c4_xtree0(x, y, k) {
  gline([[x, y], [x, y - 16]], { w: 5, key: 'c4xt', second: false, part: seg(k, 0, 0.2) });
  [[y - 16, 34], [y - 40, 27], [y - 62, 20]].forEach(([b, w], i) => { const P = [[x - w, b], [x + w, b], [x, b - 34]], kk = seg(k, 0.15 + i * 0.2, 0.45 + i * 0.2);
    if (kk <= 0) return; gfill(P, '#cfc8bb', { key: 'c4xf' + i, a: kk }); gline(closeP(P), { w: 3, key: 'c4xo' + i, part: kk }); });
  if (k > 0.8) doodleStar(x, y - 104, 12, 'c4xs', { col: SK.ink, w: 2.6, part: seg(k, 0.8, 1) });
}
function c4_palm(x, y, k) {
  if (k <= 0) return;
  const T = [[x, y], [x - 8, y - 60], [x - 26, y - 120], [x - 52, y - 168]];
  gline(writeOn(resample(T, false, 10), seg(k, 0, 0.5)) ?? [T[0], T[0]], { w: 7, key: 'c4pt', second: false });
  for (let i = 1; i < 6; i++) { const p = c4_P(T[0], T[3], i / 6.5); gpencil([[p[0] - 9, p[1] + 4], [p[0] + 9, p[1] - 2]], { w: 2.5, key: 'c4pr' + i, a: 0.8, part: seg(k, 0.3, 0.6) }); }
  const top = T[3], sway = 0.06 * Math.sin(TT * 1.3);
  [[-3.0, 105], [-2.5, 95], [-1.75, 60], [-0.7, 95], [-0.15, 105]].forEach(([a, L], i) => {
    const aa = a + sway, d = [Math.cos(aa), Math.sin(aa)], e = [top[0] + d[0] * L, top[1] + d[1] * L * 0.25 + 42], m = [top[0] + d[0] * L * 0.55, top[1] + d[1] * L * 0.3 - 10];
    gline(resample([top, m, e], false, 8), { w: 4, key: 'c4pl' + i, second: false, part: seg(k, 0.5 + i * 0.08, 0.8 + i * 0.04) });
  });
}
// Uranus: grey-blue planet, ring edge-on along its equator, night half (right) hatched, axis tilt in degrees
function c4_uranus(x, y, r, tiltDeg, part, o = {}) {
  if (part <= 0) return earthGeom(x, y, r, tiltDeg);
  const G = earthGeom(x, y, r, tiltDeg), disc = loopPts(x, y, r, r, 0, 0, 72);
  gfill(disc, SK.sheet, { key: 'c4up' });
  ctx.save(); gclip(disc);
  alphaDo(seg(part, 0.25, 0.6), () => { gfill(disc, COL.seaL, { key: 'c4us', a: 0.95 }); scribbleFill(disc, COL.sea, { key: 'c4usc', gap: 16, w: 3, part: seg(part, 0.3, 0.9), base: 0, ang: -0.3 }); });
  // two faint cloud bands parallel to the equator
  for (const phi of [-35, 30]) { const L = G.lat(phi); gpencil([L.a, L.b], { w: 2.4, key: 'c4ub' + phi, a: 0.5 * seg(part, 0.5, 0.8) }); }
  const night = seg(part, 0.6, 0.9) * (o.night ?? 1);
  if (night > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x, y - r - 5, r + 10, 2 * r + 10); ctx.clip();
    gfill(disc, c4_DARK, { key: 'c4unf', a: 0.32 * night }); ghatch(x - r, y - r, x + r, y + r, { ang: -0.7, gap: 11, col: SK.graph, w: 2.3, a: 0.8 * night, key: 'c4unh' }); ctx.restore(); }
  ctx.restore();
  gline(loopPts(x, y, r, r, 0.07), { w: 5, key: 'c4uo', part: seg(part, 0, 0.4) });
  // the ring, nearly edge-on, along the equator (perpendicular to the axis)
  const ring = seg(part, 0.7, 1);
  if (ring > 0) { const an = Math.atan2(G.py, G.px), P = [];
    for (let i = 0; i <= 64; i++) { const a = i / 64 * TAU, lx = Math.cos(a) * r * 1.38, ly = Math.sin(a) * r * 0.1; P.push([x + lx * Math.cos(an) - ly * Math.sin(an), y + lx * Math.sin(an) + ly * Math.cos(an)]); }
    gpencil(writeOn(P, ring) ?? P, { w: 3, key: 'c4ur', a: 0.85 }); }
  const ax = o.axis ?? 0;
  if (ax > 0) { const ext = 1.32, a = [x - G.ux * r * ext, y - G.uy * r * ext], b = [x + G.ux * r * ext, y + G.uy * r * ext];
    gline([a, c4_P(a, b, ax)], { w: 5, key: 'c4uax', col: SK.ink, second: false }); }
  return G;
}

// ---- the page ---------------------------------------------------------
function c4_page() {
  sketchPage({ grid: 'dots' });
  const T = c4_T;
  // ======== the Sun + its parallel light (left) ========
  const sunP = ev(T.d2 + 0.05, 0.9);
  if (sunP > 0) {
    alphaDo(seg(sunP, 0.5, 1), () => beam([300, 520], [760, 520], 232, { key: 'c4bm', a: 0.45 }));
    drawSun(c4_SUN[0], c4_SUN[1], c4_SUN[2], { key: 'c4sun', part: sunP, rays: 0.85 + 0.15 * Math.sin(TT * 3) });
    [-140, 0, 140].forEach((dy, i) => { const ex = c4_G[0] - Math.sqrt(c4_G[2] ** 2 - dy * dy) - 18;
      arrow([340, 520 + dy], [ex, 520 + dy], { key: 'c4ra' + i, part: ev(T.d2 + 0.7 + i * 0.12, 0.5), w: 3.5, head: 18, pencil: true }); });
  }
  // ======== the big globe (left) → rubbed out → Uranus (d10) ========
  const tiltBig = lerp(-TILT, 0, EZ.io(seg(TT, T.nghieng9, T.nghieng9 + 0.9)));
  c4_erased(c4_ERASE.globe, () => {
    const gp = ev(T.d2 + 0.35, 1.3);
    const G = drawEarth(c4_G[0], c4_G[1], c4_G[2], { key: 'c4E', tilt: tiltBig, part: gp });
    if (gp <= 0) return;
    // Hà Nội 21° (d2): lit part longer than the dark part; a dot runs around once every 3 s
    const pulse = Math.exp(-Math.max(0, TT - T.lau) * 3) * (TT > T.lau ? 1 : 0);
    c4_lat(G, 21, c4_G[0], ev(T.moi - 0.3, 0.8), 'c4h', { dot: T.moi + 0.3, per: 3.0, pulse });
    // Oslo 60° (d4): nearly all of it lit
    c4_lat(G, 60, c4_G[0], ev(T.d4 + 0.5, 0.8), 'c4o', { dot: T.d4 + 1.1, per: 3.0, pulse: Math.exp(-Math.max(0, TT - T.muoiChin) * 3) * (TT > T.muoiChin ? 1 : 0) });
    // the pole ring (d5): the pole never leaves the light
    const pk = ev(T.bacCuc, 0.5) * (1 - seg(TT, T.nghieng9, T.nghieng9 + 0.4));
    if (pk > 0) { gfill(loopPts(G.pole[0], G.pole[1], 22, 22, 0), COL.sun, { key: 'c4pf', a: pk });
      gline(loopPts(G.pole[0], G.pole[1], 34, 34, 0.1), { w: 3.5, key: 'c4pc', part: pk }); }
    // labels on the globe
    labelAt('Hà Nội', 1060, 352, 52, T.haNoi - 0.1, T.d5 + 0.4, { d: 0.4 });
    if (TT > T.haNoi - 0.1 && TT < T.d5 + 0.4) alphaDo(1 - seg(TT, T.d5 + 0.1, T.d5 + 0.4), () => gpencil([[985, 346], [952, 343]], { w: 3, key: 'c4hnl', part: ev(T.haNoi + 0.2, 0.3) }));
    labelAt('Oslo · gần 19 giờ', 172, 196, 52, T.naUy - 0.2, T.d7 + 0.4, { align: 'left', d: 0.6 });
    if (TT > T.naUy && TT < T.d7 + 0.4) alphaDo(1 - seg(TT, T.d7 + 0.1, T.d7 + 0.4), () => gpencil([[470, 214], [560, 270], [604, 318]], { w: 3, key: 'c4osl', part: ev(T.naUy + 0.4, 0.4) }));
  });
  // Uranus in the same place (d10)
  if (TT > T.d10 + 0.6) {
    const up = ev(T.d10 + 0.6, 1.0), fall = EZ.o3(seg(TT, T.nghieng10 + 0.3, T.nghieng10 + 1.3)), ut = lerp(0, -98, fall);
    const nightK = 1 + 0.25 * Math.exp(-Math.max(0, TT - T.dem) * 2) * (TT > T.dem ? 1 : 0);
    c4_uranus(c4_G[0], c4_G[1], 230, ut, up, { axis: ev(T.vuong + 0.4, 0.4), night: nightK });
    // upright reference (dashed) + the 98° arc
    const rk = ev(T.nghieng10 + 0.2, 0.4);
    if (rk > 0) { ctx.save(); ctx.setLineDash([12, 12]); gpencil([[760, 520], [760, lerp(520, 190, rk)]], { w: 3, key: 'c4ref', a: 0.9, passes: 1 }); ctx.restore(); }
    const ak = ev(T.chin - 0.2, 0.6);
    if (ak > 0 && fall > 0.5) { const P = []; for (let i = 0; i <= 30; i++) { const a = -Math.PI / 2 - i / 30 * 98 * DEG * ak; P.push([760 + Math.cos(a) * 300, 520 + Math.sin(a) * 300]); }
      gline(P, { w: 4, key: 'c4arc', second: false }); }
    labelAt('98°', 486, 290, 62, T.chin, null, { d: 0.4 });
    labelAt('21 năm đêm', 1000, 832, 56, T.hai - 0.1, null, { d: 0.6 });
    labelAt('sao Thiên Vương', 1040, 318, 58, T.d10 + 0.9, null, { align: 'left', d: 0.7 });
    if (TT > T.d10 + 1.2) gpencil([[1030, 310], [985, 340], [935, 372]], { w: 3, key: 'c4uvl', part: ev(T.d10 + 1.2, 0.3) });
    if (TT > T.hai) gpencil([[930, 790], [890, 700]], { w: 3, key: 'c4unl', part: ev(T.hai + 0.4, 0.3) });
  }
  // ======== right column, part 1: clock (d1) ========
  c4_erased(c4_ERASE.right, () => {
    const [kx, ky, kr] = c4_CLK, cp = ev(T.d1 + 0.15, 0.9);
    if (cp > 0) {
      gfill(loopPts(kx, ky, kr, kr, 0), SK.sheet, { key: 'c4kp' });
      gline(loopPts(kx, ky, kr, kr, 0.08), { w: 6, key: 'c4ko', part: seg(cp, 0, 0.6) });
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r0 = kr * (i % 3 === 0 ? 0.74 : 0.82);
        gline([[kx + Math.cos(a) * r0, ky + Math.sin(a) * r0], [kx + Math.cos(a) * kr * 0.9, ky + Math.sin(a) * kr * 0.9]], { w: i % 3 === 0 ? 5 : 3, key: 'c4kt' + i, second: false, part: seg(cp, 0.4 + i * 0.03, 0.6 + i * 0.03) }); }
      // two legs and a bell on top: an alarm-clock doodle
      gline([[kx - kr * 0.55, ky + kr * 0.85], [kx - kr * 0.75, ky + kr * 1.12]], { w: 5, key: 'c4kl1', second: false, part: seg(cp, 0.5, 0.8) });
      gline([[kx + kr * 0.55, ky + kr * 0.85], [kx + kr * 0.75, ky + kr * 1.12]], { w: 5, key: 'c4kl2', second: false, part: seg(cp, 0.5, 0.8) });
      gline(arcPts(kx - kr * 0.62, ky - kr * 0.9, kr * 0.3, Math.PI * 1.05, Math.PI * 1.95, 10), { w: 5, key: 'c4kb1', second: false, part: seg(cp, 0.6, 0.9) });
      gline(arcPts(kx + kr * 0.62, ky - kr * 0.9, kr * 0.3, Math.PI * 1.05, Math.PI * 1.95, 10), { w: 5, key: 'c4kb2', second: false, part: seg(cp, 0.6, 0.9) });
      if (cp > 0.7) {
        const spin = TT < T.d2 ? TT * TAU / 1.1 : (T.d2 * TAU / 1.1) + (TT - T.d2) * TAU / 4;   // fast in d1, then idles
        const am = spin - Math.PI / 2, ah = spin / 12 - Math.PI / 2 + 0.9;
        gline([[kx, ky], [kx + Math.cos(am) * kr * 0.74, ky + Math.sin(am) * kr * 0.74]], { w: 5, key: 'c4km', second: false });
        gline([[kx, ky], [kx + Math.cos(ah) * kr * 0.48, ky + Math.sin(ah) * kr * 0.48]], { w: 8, key: 'c4kh', second: false });
        ctx.fillStyle = SK.ink; ctx.beginPath(); ctx.arc(kx, ky, 9, 0, TAU); ctx.fill();
      }
    }
    labelAt('độ dài ngày', kx, ky + kr + 82, 60, T.doDai - 0.15, null, { d: 0.6 });
    // ======== bars (d3), rubbed out at d5 ========
    c4_erased(c4_ERASE.bars, () => {
      const bx = 1130, bw = 560, bh = 66, y1 = 645, y2 = 812;
      labelAt('hạ chí', bx, y1 - 20, 50, T.ha - 0.1, null, { align: 'left' });
      c4_bar(bx, y1, bw, bh, 805 / 1440, ev(T.d3 + 0.3, 0.6), EZ.o2(seg(TT, T.muoi1 - 0.2, T.muoi1 + 0.9)), 'c4b1');
      if (TT > T.muoi1) { const [x0, x1] = label('13 giờ 25', bx + bw, y1 - 20, 56, { align: 'right', reveal: ev(T.muoi1 + 0.1, 0.5), key: 'c4v1' });
        highlight(x0, x1, y1 - 38, 46, ev(T.muoi1 + 0.9, 0.4), { key: 'c4hi1' }); }
      labelAt('đông chí', bx, y2 - 20, 50, T.dong - 0.1, null, { align: 'left' });
      c4_bar(bx, y2, bw, bh, 651 / 1440, ev(T.dong - 0.1, 0.6), EZ.o2(seg(TT, T.muoi2 - 0.2, T.muoi2 + 0.9)), 'c4b2');
      labelAt('10 giờ 51', bx + bw, y2 - 20, 56, T.muoi2 + 0.1, null, { align: 'right', d: 0.5 });
    });
    // ======== polar vignette (d5) ========
    c4_polar();
  });
  // ======== equation (d6), bottom-left ========
  if (TT < T.d7 + 0.6) alphaDo(1 - seg(TT, T.d7 + 0.2, T.d7 + 0.6), c4_equation);
  // ======== mini orbit (d7–d10), right column ========
  c4_erased(c4_ERASE.orbit, c4_orbit);
  // ======== the beach (d8), rubbed out at d9 ========
  c4_erased(c4_ERASE.beach, c4_beach);
  // ======== hero, wow, under the orbit (d10) ========
  if (TT > T.lan - 0.3) {
    const hk = popS(T.lan - 0.3), hx = 1400, hy = 832;
    alphaDo(clamp(hk), () => hero(hx, hy, 64 * hk, { mood: 'wow', look: [-1, -0.3], sy: 1 + 0.04 * Math.sin(TT * 5), sx: 1 - 0.03 * Math.sin(TT * 5) }));
    sparkle(hx - 96, hy - 70, 34, seg(TT, T.lan + 0.3, T.lan + 1.0), 'c4spk1');
    sparkle(hx + 92, hy - 84, 30, seg(TT, T.dem - 0.2, T.dem + 0.6), 'c4spk2');
  }
  // erasers go on top of everything
  for (const k of ['bars', 'right', 'beach', 'globe', 'orbit']) c4_eraserOn(c4_ERASE[k]);
  chTag();
}
function c4_polar() {
  const T = c4_T, t0 = T.d5 + 0.6; if (TT < t0) return;
  const bx = 1090, by = 555, bw = 660, bh = 390, hz = 862, box = sketchBox(bx, by, bw, bh, 14), bp = ev(t0, 0.6);
  // a dashed lead from the globe's north pole to the vignette
  const G = earthGeom(c4_G[0], c4_G[1], c4_G[2], -TILT);
  ctx.save(); ctx.setLineDash([12, 12]); gpencil(writeOn(resample([[G.pole[0] + 30, G.pole[1] - 18], [930, 236], [1050, 380], [1104, 552]], false, 12), ev(T.bacCuc + 0.1, 0.6)) ?? [[0, 0], [0, 0]], { w: 3, key: 'c4lead', a: 0.85, passes: 1 }); ctx.restore();
  gfill(box, SK.sheet, { key: 'c4pbx', a: bp });
  const nightK = EZ.io(seg(TT, T.bien - 0.1, T.bien + 0.8));
  ctx.save(); gclip(box);
  // night sky
  if (nightK > 0) { gfill([[bx, by], [bx + bw, by], [bx + bw, hz], [bx, hz]], '#2f2b33', { key: 'c4sky', a: 0.82 * nightK, off: [0, 0] });
    [[1120, 700], [1250, 662], [1390, 600], [1500, 690], [1620, 620], [1700, 700], [1180, 760]].forEach(([x, y], i) => {
      const tw = 0.75 + 0.25 * Math.sin(TT * 3 + i * 1.7); doodleStar(x, y, 18 * tw, 'c4st' + i, { col: SK.sheet, a: nightK * 0.95, w: 3, part: seg(TT, T.bien + 0.3 + i * 0.08, T.bien + 0.6 + i * 0.08) }); }); }
  // ice: a horizon and two floes
  gfill([[bx, hz], [bx + bw, hz], [bx + bw, by + bh], [bx, by + bh]], '#e6eef3', { key: 'c4ice', a: bp, off: [0, 0] });
  gline([[bx + 10, hz], [bx + bw - 10, hz + 4]], { w: 4, key: 'c4hz', part: ev(t0 + 0.2, 0.5), second: false });
  gpencil([[1140, 905], [1230, 898], [1300, 910]], { w: 2.5, key: 'c4fl1', a: 0.7, part: ev(t0 + 0.4, 0.4) });
  gpencil([[1500, 900], [1620, 893], [1700, 906]], { w: 2.5, key: 'c4fl2', a: 0.7, part: ev(t0 + 0.5, 0.4) });
  // the Sun circles near the horizon, never setting (path parallel to the horizon, lowest point well above it)
  const sx0 = 1440, sy0 = 738, rx = 238, ry = 40, sunK = ev(T.d5 + 1.0, 0.5) * (1 - nightK);
  const ph = (TT - (T.d5 + 1.0)) * TAU / 2.6, sp = [sx0 + rx * Math.cos(ph), sy0 + ry * Math.sin(ph)], back = Math.sin(ph) < 0;
  alphaDo(sunK, () => { ctx.save(); ctx.setLineDash([10, 12]); gpencil(loopPts(sx0, sy0, rx, ry, 0, 0, 80), { w: 2.5, key: 'c4sp', a: 0.8, passes: 1 }); ctx.restore(); });
  if (back) alphaDo(sunK, () => drawSun(sp[0], sp[1], 26, { key: 'c4ps', rays: 0.7 }));
  // the hero in a scarf on the ice
  const hx = 1290, hy = 790, hr = 56, shiver = nightK > 0.5 ? 2.5 * Math.sin(TT * 40) : 0, hk = ev(T.d5 + 0.8, 0.4);
  if (hk > 0) alphaDo(hk, () => { hero(hx + shiver, hy, hr, { legs: true, mood: nightK > 0.5 ? 'puzzled' : 'calm', look: back || nightK > 0.5 ? [0.6, -0.8] : [Math.cos(ph) * 0.9, -0.3] }); heroScarf(hx + shiver, hy, hr); });
  if (!back) alphaDo(sunK, () => drawSun(sp[0], sp[1], 26, { key: 'c4ps', rays: 0.7 }));
  ctx.restore();
  gline(box, { w: 4, key: 'c4pbo', part: bp });
  { const bk = ev(T.bacCuc - 0.1, 0.5), nk = EZ.io(seg(TT, T.bien - 0.1, T.bien + 0.8));
    if (bk > 0) { alphaDo(1 - nk, () => label('Bắc Cực', 1114, 614, 50, { align: 'left', reveal: bk, key: 'c4bc' })); alphaDo(nk, () => label('Bắc Cực', 1114, 614, 50, { align: 'left', col: SK.sheet, key: 'c4bcn' })); } }
  labelAt('6 tháng ngày', 1560, 640, 52, T.sau1 - 0.1, T.bien + 0.3, { d: 0.5 });
  labelAt('6 tháng đêm', 1560, 640, 52, T.bien + 0.6, null, { d: 0.5, col: SK.sheet });
}
function c4_equation() {
  const T = c4_T; if (TT < T.thang - 0.3) return;
  // A: a straight beam onto the ground
  const ak = ev(T.thang - 0.3, 0.6);
  gline([[192, 926], [328, 924]], { w: 4, key: 'c4ga', part: ak, second: false });
  ctx.save(); ctx.beginPath(); ctx.rect(192, 926, 136, 20); ctx.clip(); ghatch(192, 926, 328, 946, { ang: -0.8, gap: 12, col: SK.graph, w: 2, a: 0.6 * ak, key: 'c4gah' }); ctx.restore();
  beam([260, 790], [260, 922], 26, { key: 'c4eb', part: ev(T.thang, 0.5), a: 0.85 });
  if (TT > T.nhiet - 0.2) for (let i = 0; i < 3; i++) { const x = 222 + i * 38, ph = (TT * 1.5 + i * 0.33) % 1;
    alphaDo(Math.sin(Math.PI * ph) * ev(T.nhiet - 0.2, 0.4), () => gpencil([[x, 912 - ph * 30], [x + 6, 900 - ph * 30], [x, 888 - ph * 30]], { w: 2.5, key: 'c4ht' + i, a: 0.8 })); }
  labelAt('+', 352, 888, 64, T.chieu6 ?? (T.thang + 0.9), null);
  // B: a long day (24 h dial, yellow share 13 h 25)
  c4_dial(452, 862, 56, 805 / 1440, ev(T.lau6 - 0.2, 0.7), 'c4dl');
  labelAt('=', 556, 888, 64, T.nhiet - 0.3, null);
  if (TT > T.mua6 - 0.25) { const [x0, x1] = label('HÈ', 648, 898, 86, { reveal: ev(T.mua6 - 0.25, 0.4), key: 'c4he' });
    highlight(x0, x1, 872, 62, ev(T.mua6 + 0.3, 0.4), { key: 'c4hihe' }); }
}
function c4_orbit() {
  const T = c4_T, t0 = T.d7 + 1.0; if (TT < t0) return;
  const [sx, sy, sr] = c4_S2;
  ctx.save(); drawOrbit(sx, sy, c4_ORX, c4_ORY, { part: ev(t0, 0.8), key: 'c4orb' }); ctx.restore();
  drawSun(sx, sy, sr, { key: 'c4sun2', part: ev(t0 + 0.2, 0.7), rays: 0.85 + 0.15 * Math.sin(TT * 3 + 1) });
  const at = (ph) => [sx + c4_ORX * Math.cos(ph), sy + c4_ORY * Math.sin(ph)];
  const sunAngAt = (p) => Math.atan2(sy - p[1], sx - p[0]);
  // the travelling Earth: A (right of the Sun, June) → B (left, December), axis direction FIXED in space
  const mv = EZ.io(seg(TT, T.sau7 + 0.05, T.sau7 + 1.9));
  const tiltM = lerp(-TILT, 0, EZ.io(seg(TT, T.nghieng9, T.nghieng9 + 0.9)));
  const drift = TT > T.giong + 0.6 ? (TT - (T.giong + 0.6)) * 0.12 : 0;   // d9–d10: all four slowly go round together
  const p0 = at(Math.PI * mv + drift);
  drawEarth(p0[0], p0[1], c4_ER, { key: 'c4e1', tilt: tiltM, sunAng: sunAngAt(p0), part: ev(t0 + 0.4, 0.8), nLabel: false });
  // hè / đông, labels follow the hemisphere: at A north = hè; at B north = đông
  const lA = 1 - seg(TT, T.sau7 - 0.1, T.sau7 + 0.2), lB = seg(TT, T.sau7 + 1.8, T.sau7 + 2.1) * (1 - seg(TT, T.nghieng9 - 0.3, T.nghieng9));
  const A = at(0), Bp = at(Math.PI);
  if (lA > 0) alphaDo(lA, () => { label('hè', A[0], A[1] - 96, 52, { reveal: ev(T.d7 + 1.4, 0.4), key: 'c4lhA' }); label('đông', A[0], A[1] + 134, 52, { reveal: ev(T.nam7, 0.5), key: 'c4ldA' }); });
  if (lB > 0) alphaDo(lB, () => { label('đông', Bp[0], Bp[1] - 96, 52, { key: 'c4ldB' }); label('hè', Bp[0], Bp[1] + 134, 52, { key: 'c4lhB' }); });
  // a pencil arrow along the orbit while the Earth travels ("six months later")
  if (TT > T.sau7) { const k = ev(T.sau7, 1.9), P = []; for (let i = 0; i <= 24; i++) { const ph = 0.25 + i / 24 * (Math.PI - 0.5); P.push([sx + (c4_ORX + 34) * Math.cos(ph), sy + (c4_ORY + 30) * Math.sin(ph)]); }
    alphaDo(1 - seg(TT, T.d8 + 0.5, T.d8 + 1.0), () => arrowPencil(P, k, { key: 'c4mv' })); }
  // d9: three more untilted Earths — every position identical
  [Math.PI / 2, 0, -Math.PI / 2].forEach((ph0, i) => { const p = at(ph0 + Math.PI + drift), k = ev(T.ngay9 + i * 0.3, 0.6);
    if (k > 0) drawEarth(p[0], p[1], c4_ER, { key: 'c4e' + (i + 2), tilt: 0, sunAng: sunAngAt(p), part: k, nLabel: false }); });
  labelAt('= = = =', sx, 808, 64, T.giong - 0.1, T.d10 + 0.3, { d: 0.6 });
}
function c4_beach() {
  const T = c4_T, t0 = T.d8 + 0.5; if (TT < t0) return;
  const bx = 1100, by = 712, bw = 650, bh = 232, box = sketchBox(bx, by, bw, bh, 14), bp = ev(t0, 0.6), sea = 790, shore = 856;
  gfill(box, SK.sheet, { key: 'c4bbx', a: bp });
  ctx.save(); gclip(box);
  alphaDo(bp, () => {
    gfill([[bx, sea], [bx + bw, sea], [bx + bw, shore], [bx, shore]], COL.seaL, { key: 'c4sea', a: 0.95, off: [0, 0] });
    for (let i = 0; i < 3; i++) { const y = sea + 16 + i * 18, P = []; for (let x = bx + 10; x <= bx + bw - 10; x += 20) P.push([x, y + 5 * Math.sin(x * 0.045 + TT * 2.4 + i * 1.3)]);
      gpencil(P, { w: 2.6, col: COL.sea, key: 'c4wv' + i, a: 0.9, passes: 1 }); }
    ctx.save(); ctx.beginPath(); ctx.rect(bx, shore + 8, bw, by + bh - shore - 8); ctx.clip(); ghatch(bx, shore + 8, bx + bw, by + bh, { ang: 0.15, gap: 16, col: SK.graphL, w: 1.8, a: 0.45, key: 'c4sand' }); ctx.restore();
  });
  drawSun(1480, 752, 26, { key: 'c4bsun', part: ev(t0 + 0.2, 0.6), rays: 0.75 + 0.25 * Math.sin(TT * 3) });
  ctx.restore();
  gline(box, { w: 4, key: 'c4bbo', part: bp });
  gline([[bx + 8, shore], [bx + bw - 8, shore + 3]], { w: 3.5, key: 'c4shore', part: ev(t0 + 0.2, 0.5), second: false });
  c4_palm(1690, 922, ev(t0 + 0.4, 0.9));
  const hk = ev(T.uc - 0.2, 0.4);
  if (hk > 0) { const hx = 1290, hy = 838, hr = 52, hop = Math.max(0, Math.sin((TT - T.mua8) * 7)) * 10 * seg(TT, T.mua8, T.mua8 + 0.2) * (1 - seg(TT, T.mua8 + 1.6, T.mua8 + 2.0));
    alphaDo(hk, () => hero(hx, hy - hop, hr, { legs: true, mood: 'happy', arms: [0.9 + 0.3 * Math.sin(TT * 6), -0.4], step: 0 }));
    c4_hat(hx, hy - hop + 6, hr * 1.3, ev(T.giang - 0.1, 0.4));
    sparkle(hx + 84, hy - 72, 28, seg(TT, T.mua8, T.mua8 + 0.8), 'c4spk0'); }
  c4_xtree(1180, 934, ev(T.giang, 0.6));
  labelAt('Úc', 1392, 842, 52, T.uc - 0.1, null, { align: 'left' });
  // from "hè" under December's southern half down to the beach
  if (TT > T.uc) alphaDo(1 - seg(TT, T.d9 - 0.2, T.d9 + 0.1), () => arrowPencil([[1150, 672], [1196, 712], [1238, 760]], ev(T.uc + 0.2, 0.5), { key: 'c4ba' }));
}

for (const id of IDS) SCENES[id] = c4_page;
Object.assign(TITLES, {
  d1: 'Đồng hồ báo thức vẽ tay, kim quay nhanh; nhãn "độ dài ngày"',
  d2: 'Mặt Trời trái, quả cầu nghiêng −23.4°; vĩ tuyến Hà Nội: phần sáng dài hơn phần tối, chấm chạy vòng',
  d3: 'Hai thanh pin ngày/đêm: hạ chí 13 giờ 25 (dạ quang), đông chí 10 giờ 51',
  d4: 'Vĩ tuyến 60° (Oslo) gần hết nằm trong vùng sáng; nhãn "Oslo · gần 19 giờ"',
  d5: 'Gôm thanh pin; khung Bắc Cực: hero quàng khăn, Mặt Trời đi vòng sát chân trời không lặn, rồi trời tối, sao',
  d6: 'Phương trình: tia thẳng + ngày dài = HÈ (dạ quang)',
  d7: 'Gôm cột phải; quỹ đạo nhỏ: Trái Đất từ phải sang trái Mặt Trời, trục giữ hướng, nhãn hè/đông đổi chỗ',
  d8: 'Bãi biển Úc dưới quỹ đạo: hero đội mũ Noel, cây dừa, sóng, Mặt Trời',
  d9: 'Trục dựng thẳng (giả định), thêm 3 vị trí giống hệt quanh Mặt Trời; "= = = ="',
  d10: 'Gôm quả cầu lớn, vẽ sao Thiên Vương trục ngả 98°, nửa tối "21 năm đêm"; hero wow',
});
