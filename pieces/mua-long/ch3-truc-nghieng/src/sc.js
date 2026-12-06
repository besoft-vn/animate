// =====================================================================
//  SCENES — chapter 3 "Trái Đất nghiêng" (owned by the chapter agent). ONE page, every era draws the same page
//  (c3_page) at its own time; the camera (bridges.js) travels over it.
//
//  PAGE MAP (world = the 1920×1080 page, the camera zooms 1.4–1.85 onto one region at a time):
//    A  top/centre   c1–c4b  the big spinning globe (c1–c2) shrinks into the orbit diagram: Sun (670,430), orbit,
//                            Earth at 4 positions. The axis is FIXED IN SPACE: tilt −TILT (north pole leans screen-left)
//                            at every position, all 4 axes parallel, pointing at "sao Bắc Cực" (top-left).
//                            ⇒ RIGHT position (Sun on its left): north leans TOWARD the Sun = hạ chí 21/6.
//                              LEFT position (Sun on its right): north leans AWAY = đông chí 22/12.
//                            Order around the orbit (counter-clockwise seen from the north): right (Jun) → back (Sep)
//                            → left (Dec) → front (Mar). Labels sit ABOVE-right of each Earth (keeps region B clean).
//    B  right        c5–c7   hero + flashlight over a squared floor (oblique view, floor depth squashed ×0.5).
//                            The lens stays 120 px above the floor; tilting the torch θ from vertical moves the patch
//                            by 120·tanθ and stretches it 1/cosθ (θ = 60° → 2× area, 8 cells instead of 4), brightness
//                            ∝ cosθ (half). The straight 4-cell patch is traced in dashed pencil and stays.
//    C  bottom-left  c8      two panels: summer (Sun high, near-vertical rays, short shadow) / winter (Sun low, slanted
//                            rays, long shadow).
//    c9                       pull back to the whole page: "½" big over the hero, the page corner curls.
//  Colour: terracotta = hero only · yellow = Sun / beams / lit patch · grey-blue = sea · red = chTag underline only.
//  Highlight (one at a time): "≈ 23,5°" (c2, fades with the big globe in c3) → "gấp đôi" (c7).
// =====================================================================
TITLES.c1 = 'Quả cầu lớn đang quay (lục địa trượt, mũi tên quay); trục chì thẳng đứng rồi nghiêng dần';
TITLES.c2 = 'Đường thẳng đứng chấm chấm + cung góc với trục, nhãn "≈ 23,5°" (dạ quang)';
TITLES.c3 = 'Lùi ra: quả cầu thu nhỏ vào quỹ đạo quanh Mặt Trời, đi một vòng để lại 4 vị trí; 4 trục song song chỉ "sao Bắc Cực"';
TITLES.c4 = 'Tia nắng tới vị trí phải (Bắc ngả về) rồi vị trí trái (Bắc ngả ra xa); hai vị trí giữa mờ đi';
TITLES.c4b = 'Camera tới gần: "hạ chí 21/6" trên Trái Đất phải, trượt sang trái: "đông chí 22/12"';
TITLES.c5 = 'Camera trượt sang vùng mới: hero "?", sàn kẻ ô, đèn pin trong tay';
TITLES.c6 = 'Đèn chiếu thẳng: vệt vàng đậm nhỏ, viền chì chấm, nhãn "4 ô"';
TITLES.c7 = 'Đèn nghiêng 60°: vệt dài gấp đôi, nhạt hơn; "gấp đôi" (dạ quang), "8 ô = ½"';
TITLES.c8 = 'Hai ô: hè (Mặt Trời cao, tia gần đứng, bóng ngắn) / đông (Mặt Trời thấp, tia xiên, bóng dài)';
TITLES.c9 = 'Lùi ra cả trang: hero giơ một ngón tay, "½" lớn, góc trang cong như sắp lật';

// ---------------------------------------------------------------------------------------------------------------
//  geometry of the page
// ---------------------------------------------------------------------------------------------------------------
const c3_SUN = [670, 430], c3_ORB = { rx: 380, ry: 185 };
const c3_pos = (th) => [c3_SUN[0] + c3_ORB.rx * Math.cos(th), c3_SUN[1] - c3_ORB.ry * Math.sin(th)];   // th 0 = right (Jun)
const c3_rad = (th) => 50 * (1 - 0.1 * Math.sin(th));                                                    // back smaller
const c3_sunAng = (p) => Math.atan2(c3_SUN[1] - p[1], c3_SUN[0] - p[0]);                                 // earth → sun
const c3_GLOBE = [680, 430, 200];                                                                        // the big globe
// region B: floor grid, torch, hero
const c3_GX0 = 1276, c3_GY0 = 808, c3_CELL = 52, c3_K = 0.5, c3_NC = 9, c3_NR = 4;
const c3_LENS = [1640, 740], c3_LH = 120;                                     // lens 120 px above the floor (y 860)
const c3_FLOOR = 860, c3_P0 = 1.128 * c3_CELL;                                // a circle of 4 cells' area
const c3_HB = [1556, 640, 58];                                                 // the hero in region B
// the torch angle from vertical (radians) at time TT: 0 (straight down) until "Chiếu xiên", then 60°
const c3_theta = () => (60 * DEG) * EZ.io(seg(TT, VW('c7', 'chiếu') + 0.05, VW('c7', 'chiếu') + 1.05));

// ---------------------------------------------------------------------------------------------------------------
//  a spinning globe in the shared drawEarth look (paper disc, grey-blue sea, graphite continents, night hatch,
//  equator, ink axis with "B"), but with continents that turn with o.spin (radians) about the tilted axis
//  o: tilt (deg, −TILT = north leans left), spin, sunAng, night 0..1, part 0..1, axis 0..1, axisInk 0..1, key
// ---------------------------------------------------------------------------------------------------------------
const c3_CONT = [
  [[-40, 55], [-10, 62], [25, 52], [32, 32], [5, 22], [-25, 26], [-45, 40]],
  [[0, 12], [30, 8], [40, -18], [22, -40], [8, -28], [2, -8]],
  [[130, 48], [172, 42], [168, 8], [150, -20], [128, 8]],
  [[-112, 52], [-75, 56], [-68, 25], [-92, 12], [-118, 30]],
];
function c3_globe(x, y, r, o = {}) {
  const key = o.key ?? 'c3g', part = o.part ?? 1, tilt = o.tilt ?? 0, G = earthGeom(x, y, r, tilt);
  if (part <= 0) return G;
  const sunAng = o.sunAng ?? Math.PI, spin = o.spin ?? 0;
  const disc = loopPts(x, y, r, r, 0, 0, 72);
  gfill(disc, SK.sheet, { key: key + 'p' });
  if (part > 0.3) {
    ctx.save(); gclip(disc);
    alphaDo(seg(part, 0.3, 0.6), () => {
      gfill(disc, COL.seaL, { key: key + 'sw', a: 0.75 });
      const proj = (lon, lat) => {
        const l = lon * DEG + spin, f = lat * DEG; let X = Math.cos(f) * Math.sin(l), Y = Math.sin(f); const Z = Math.cos(f) * Math.cos(l);
        if (Z < 0) { const m = Math.hypot(X, Y) || 1; X /= m; Y /= m; }
        return [x + (X * G.px + Y * G.ux) * r, y + (X * G.py + Y * G.uy) * r, Z];
      };
      c3_CONT.forEach((C, i) => {
        const P = []; let vis = false;
        for (let k = 0; k < C.length; k++) { const a = C[k], b = C[(k + 1) % C.length];
          for (let j = 0; j < 5; j++) { const q = proj(lerp(a[0], b[0], j / 5), lerp(a[1], b[1], j / 5)); if (q[2] > 0.05) vis = true; P.push([q[0], q[1]]); } }
        if (!vis) return;
        gfill(P, '#cdbf9c', { key: key + 'cf' + i, a: 0.9 }); gpencil(closeP(P), { w: Math.max(2, r * 0.03), key: key + 'co' + i, a: 0.8 });
      });
    });
    const night = (o.night ?? 1) * seg(part, 0.6, 0.9);
    if (night > 0) { const nx = -Math.cos(sunAng), ny = -Math.sin(sunAng), Hh = [];
      for (let i = 0; i <= 36; i++) { const a = Math.atan2(ny, nx) - Math.PI / 2 + i / 36 * Math.PI; Hh.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
      ctx.save(); gclip(Hh); gfill(disc, '#3b3530', { key: key + 'nf', a: 0.28 * night });
      ghatch(x - r, y - r, x + r, y + r, { ang: -0.7, gap: Math.max(7, r * 0.11), col: SK.graph, w: 2.2, a: 0.75 * night, key: key + 'nh' }); ctx.restore(); }
    ctx.restore();
    const eq = G.lat(0); gline([eq.a, eq.b], { w: Math.max(2.4, r * 0.015), key: key + 'eq', part: seg(part, 0.5, 0.8), second: false });
  }
  gline(loopPts(x, y, r, r, 0.07), { w: Math.max(3.5, r * 0.022), key: key + 'o', part: seg(part, 0, 0.4) });
  const ax = (o.axis ?? 1) * seg(part, 0.7, 1);
  if (ax > 0) {
    const ext = 1.32, a = [x - G.ux * r * ext, y - G.uy * r * ext], b = [x + G.ux * r * ext, y + G.uy * r * ext];
    const S = [a, [lerp(a[0], b[0], ax), lerp(a[1], b[1], ax)]], ink = o.axisInk ?? 1;
    if (ink < 1) gpencil(S, { w: Math.max(3, r * 0.02), key: key + 'axp', a: 0.9 });
    if (ink > 0) alphaDo(ink, () => gline(S, { w: Math.max(3.5, r * 0.022), key: key + 'ax', col: SK.ink, second: false }));
    if (ax > 0.95) { const ls = clamp(r * 0.82, 40, 44); label('B', b[0] - G.px * ls * 0.85 + G.ux * 4, b[1] - G.py * ls * 0.85 + G.uy * 4 + ls * 0.4, ls, { key: key + 'N' }); }
  }
  return G;
}
// the spin of every globe on the page (continents slide left → right on the near side: west → east)
const c3_spin = () => TT * 0.42;

// a graphite arrow that carries an axis on past the north pole (toward the pole star)
function c3_axisArrow(G, r, part, key, L = 64) {
  if (part <= 0) return;
  const t = [G.pole[0] + G.ux * r * 0.36, G.pole[1] + G.uy * r * 0.36];
  ctx.save(); ctx.setLineDash([10, 9]);
  arrowPencil([t, [t[0] + G.ux * L, t[1] + G.uy * L]], part, { key, w: 3 });
  ctx.restore();
}
// a curved spin arrow around the axis above the north pole (near side runs left → right = west → east)
function c3_spinArrow(G, r, part, key) {
  if (part <= 0) return;
  const c = [G.south[0] - G.ux * r * 0.14, G.south[1] - G.uy * r * 0.14], R = r * 0.34, P = [];
  for (let i = 0; i <= 26; i++) { const s = Math.PI + 0.25 - i / 26 * (Math.PI + 0.9);
    P.push([c[0] + G.px * R * Math.cos(s) - G.ux * R * 0.3 * Math.sin(s), c[1] + G.py * R * Math.cos(s) - G.uy * R * 0.3 * Math.sin(s)]); }
  const S = writeOn(P, seg(part, 0, 0.85)); if (!S || S.length < 2) return;
  gline(S, { w: 5, key: key + 'l', second: false, amp: 1 });
  if (part > 0.85) { const e = P[P.length - 1], d = P[P.length - 4], an = Math.atan2(e[1] - d[1], e[0] - d[0]), h = 24 * seg(part, 0.85, 1);
    for (const sg of [-1, 1]) gline([e, [e[0] - Math.cos(an + sg * 0.5) * h, e[1] - Math.sin(an + sg * 0.5) * h]], { w: 5, key: key + 'h' + sg, second: false }); }
}

// ---------------------------------------------------------------------------------------------------------------
//  A — the globe, the angle, the orbit
// ---------------------------------------------------------------------------------------------------------------
function c3_regionA() {
  const spin = c3_spin();
  // ---- the big globe (c1–c2) shrinking into the June position (c3)
  const sk = EZ.io(seg(TT, 10.0, 11.2)), J = c3_pos(0);
  const gx = lerp(c3_GLOBE[0], J[0], sk), gy = lerp(c3_GLOBE[1], J[1], sk), gr = lerp(c3_GLOBE[2], c3_rad(0), sk);
  const tilt = -TILT * EZ.io(seg(TT, VW('c1', 'hơi') - 0.1, VW('c1', 'nghiêng') + 0.45));
  const ref = 1 - seg(TT, 9.9, 10.4);                                               // the c2 angle marks fade as it shrinks
  // ---- orbit + sun (c3 on)
  if (TT > 10.6) drawOrbit(c3_SUN[0], c3_SUN[1], c3_ORB.rx, c3_ORB.ry, { part: Math.max(0.01, EZ.io(ev(10.6, 1.0))), key: 'c3orb' });
  if (TT > 13.4) { const P = []; for (let i = 0; i <= 14; i++) { const th = -0.85 + i / 14 * 0.5; P.push([c3_SUN[0] + (c3_ORB.rx + 30) * Math.cos(th), c3_SUN[1] - (c3_ORB.ry + 26) * Math.sin(th)]); }
    arrowPencil(P, ev(13.4, 0.5), { key: 'c3orbArr', w: 3 }); }
  const dimMid = 1 - 0.55 * ev(VW('c4', 'nửa') - 0.2, 0.5);
  // the 4 positions: k = 0 right (Jun), 1 back (Sep), 2 left (Dec), 3 front (Mar); copies written as the traveler passes
  const T0 = 11.3, T1 = 14.6, tk = (k) => T0 + (T1 - T0) * k / 4;
  const items = [];
  for (let k = 0; k < 4; k++) {
    const th = k * Math.PI / 2, p = c3_pos(th), r = c3_rad(th);
    const part = k === 0 ? (TT >= 11.2 ? 1 : 0) : ev(tk(k), 0.55), a = (k % 2) ? dimMid : 1;
    if (part > 0) items.push({ y: p[1] - (k === 1 ? 1 : 0), f: () => alphaDo(a, () => {
      const G = c3_globe(p[0], p[1], r, { tilt: -TILT, spin: spin + k, sunAng: c3_sunAng(p), part, key: 'c3e' + k });
      c3_axisArrow(G, r, ev((k === 0 ? 11.75 : tk(k) + 0.35), 0.45), 'c3ea' + k, k === 3 ? 30 : 64);
    }) });
  }
  // the traveler (c3): leaves June at T0, once round, merges back at T1
  if (TT >= T0 && TT < T1) { const th = TAU * seg(TT, T0, T1), p = c3_pos(th), r = c3_rad(th);
    items.push({ y: p[1] + 0.5, f: () => c3_globe(p[0], p[1], r, { tilt: -TILT, spin, sunAng: c3_sunAng(p), key: 'c3tr' }) }); }
  // the sun sits at its own depth
  items.push({ y: c3_SUN[1] - 0.25, f: () => {
    // c4: a sunbeam to the June Earth, then to the December Earth (drawn before those Earths)
    const bR = ev(VW('c4', 'nửa', 2) - 0.1, 0.6), bL = ev(VW('c4', 'nửa', 3) - 0.1, 0.6);
    const pulse = 0.75 + 0.15 * Math.sin(TT * 2.2);
    if (bR > 0) beam([c3_SUN[0] + 66, c3_SUN[1]], [J[0] - 10, J[1]], 30, { part: bR, key: 'c3bR', a: pulse, w2: 46 });
    const D = c3_pos(Math.PI);
    if (bL > 0) beam([c3_SUN[0] - 66, c3_SUN[1]], [D[0] + 10, D[1]], 30, { part: bL, key: 'c3bL', a: pulse, w2: 46 });
    drawSun(c3_SUN[0], c3_SUN[1], 62, { part: ev(10.4, 1.0), key: 'c3sun' });
  } });
  items.sort((a, b) => a.y - b.y).forEach((it) => it.f());

  // ---- the big globe on top while it is big (before 11.2 it IS the June Earth)
  if (TT < 11.2) {
    const part = ev(0.2, 1.4), axis = ev(1.6, 0.7), axisInk = ev(VW('c1', 'hơi') - 0.1, 0.5);
    const G = c3_globe(gx, gy, gr, { tilt, spin, part, axis, axisInk, night: seg(TT, 10.2, 11.0), sunAng: Math.PI, key: 'c3big' });
    // spin arrow (c1 "quay"), fades as the globe shrinks
    alphaDo(1 - seg(TT, 9.9, 10.3), () => c3_spinArrow(G, gr, ev(VW('c1', 'quay') - 0.15, 0.55), 'c3spin'));
    // c2: the vertical reference, the angle arc, "≈ 23,5°"
    if (ref > 0 && TT > 6.3) alphaDo(ref, () => {
      const [x, y, r] = [gx, gy, gr];
      ctx.save(); ctx.setLineDash([14, 12]);
      gpencil([[x, y - r * 0.2], [x, lerp(y - r * 0.2, y - r * 1.55, ev(6.45, 0.5))]], { w: 3.5, key: 'c3vref', a: 0.9 });
      ctx.restore();
      const a0 = -Math.PI / 2, a1 = Math.atan2(G.uy, G.ux), ap = ev(VW('c2', 'lệch') - 0.05, 0.5);
      if (ap > 0) { gline(arcPts(x, y, r * 1.18, a0, lerp(a0, a1, ap), 14), { w: 4, key: 'c3arc', second: false });
        if (ap > 0.9) { const e = [x + Math.cos(a1) * r * 1.18, y + Math.sin(a1) * r * 1.18], tg = a1 - Math.PI / 2;
          for (const sg of [-1, 1]) gline([e, [e[0] - Math.cos(tg + sg * 0.5) * 18, e[1] - Math.sin(tg + sg * 0.5) * 18]], { w: 4, key: 'c3arch' + sg, second: false }); } }
      const lx = x + r * 0.1, ly = y - r * 1.13, sz = 34;
      const [x0, x1] = label('≈ 23,5°', lx, ly, sz, { align: 'left', reveal: ev(VW('c2', 'hai') - 0.05, 0.6), key: 'c3deg' });
      highlight(x0, x1, ly - sz * 0.3, sz * 0.75, ev(VW('c2', 'rưỡi'), 0.4), { key: 'c3degh' });
      label('≈ 23,5°', lx, ly, sz, { align: 'left', reveal: ev(VW('c2', 'hai') - 0.05, 0.6), key: 'c3deg' });   // ink over the swipe
    });
  }

  // ---- the pole star (c3 "không gian"): every axis points this way
  if (TT > VW('c3', 'không') - 0.1) {
    const k = ev(VW('c3', 'không') - 0.1, 0.5);
    doodleStar(180, 150, 24, 'c3star', { part: k, w: 3.5, col: SK.ink, a: 1 });
    label('sao Bắc Cực', 218, 162, 34, { align: 'left', reveal: ev(VW('c3', 'gian'), 0.5), key: 'c3starL' });
  }
  // ---- c4 / c4b labels above-right of the solstice Earths
  labelAt('Bắc ngả về', 1135, 312, 34, VW('c4', 'ngả', 1) - 0.05, null, { d: 0.5 });
  labelAt('Bắc ngả ra xa', 165, 285, 34, VW('c4', 'ngả', 2) - 0.05, null, { d: 0.5, align: 'left' });
  const hc = 'hạ chí 21/6', dc = 'đông chí 22/12';
  if (TT > VW('c4b', 'hạ')) label(hc, 1140, 262, 38, { reveal: (7 / 11) * ev(VW('c4b', 'hạ') - 0.05, 0.45) + (4 / 11) * ev(VW('c4b', 'hai') - 0.05, 0.6), key: 'c3hc' });
  if (TT > VW('c4b', 'đông')) label(dc, 165, 240, 38, { align: 'left', reveal: (9 / 14) * ev(VW('c4b', 'đông') - 0.05, 0.45) + (5 / 14) * ev(VW('c4b', 'cuối') - 0.05, 0.6), key: 'c3dc' });
}

// ---------------------------------------------------------------------------------------------------------------
//  B — the flashlight test
// ---------------------------------------------------------------------------------------------------------------
const c3_gx = (i) => c3_GX0 + i * c3_CELL, c3_gy = (j) => c3_GY0 + j * c3_CELL * c3_K;
function c3_floor() {
  const t0 = VW('c5', 'hãy') - 0.05; if (TT < t0) return;
  const k = ev(t0, 0.3), x0 = c3_gx(0), x1 = c3_gx(c3_NC), y0 = c3_gy(0), y1 = c3_gy(c3_NR);
  alphaDo(k, () => gfill(sketchBox(x0 - 4, y0 - 4, x1 - x0 + 8, y1 - y0 + 8, 6), SK.sheet, { key: 'c3flf', a: 0.7 }));
  const L = [];
  for (let j = 0; j <= c3_NR; j++) L.push([[x0, c3_gy(j)], [x1, c3_gy(j)]]);
  for (let i = 0; i <= c3_NC; i++) L.push([[c3_gx(i), y0], [c3_gx(i), y1]]);
  L.forEach((P, n) => {
    const s = t0 + 0.06 * n, part = ev(s, 0.3), ink = ev(VW('c5', 'đèn') - 0.3 + 0.02 * n, 0.3);
    gpencil(P, { w: 2.6, key: 'c3gl' + n, part, a: 0.85 });
    if (ink > 0) alphaDo(ink * 0.85, () => gline(P, { w: 2.4, key: 'c3gi' + n, second: false, amp: 0.6 }));
  });
}
// the lit patch on the floor: centre x, half-width rx (depth half-height is fixed), brightness b (1 = straight down)
function c3_patchPts(cx, rx) { return loopPts(cx, c3_FLOOR, rx, c3_P0 * c3_K, 0, 0, 48); }
function c3_torch() {
  const tOn = VW('c6', 'chiếu') - 0.02, tApp = VW('c5', 'đèn') - 0.1;
  if (TT < tApp) return;
  const th = c3_theta(), ang = Math.PI / 2 + th, on = ev(tOn, 0.25);
  const cx = c3_LENS[0] - c3_LH * Math.tan(th), rx = c3_P0 / Math.cos(th), b = Math.cos(th);
  if (on > 0) {
    // the beam cone from the lens to the patch, then the patch (yellow = light)
    const g = 0.3 + 0.7 * EZ.o3(on), prx = rx * g;
    const h = 34.5, pa = [-Math.sin(ang), Math.cos(ang)];
    const lA = [c3_LENS[0] + pa[0] * h, c3_LENS[1] + pa[1] * h], lB = [c3_LENS[0] - pa[0] * h, c3_LENS[1] - pa[1] * h];
    const Pc = [lA, [cx - prx, c3_FLOOR], [cx + prx, c3_FLOOR], lB];
    gfill(Pc, COL.beam, { key: 'c3cone', a: (0.2 + 0.45 * b) * on });
    gpencil([lA, Pc[1]], { w: 2.2, key: 'c3ce1', a: 0.5 * on }); gpencil([lB, Pc[2]], { w: 2.2, key: 'c3ce2', a: 0.5 * on });
    const P = c3_patchPts(cx, prx);
    gfill(P, COL.lit, { key: 'c3pf', a: (0.15 + 0.8 * b * b) * on, off: [0, 0] });
    const sc = seg(b, 0.75, 1) * on;                                   // the dense scribble only while it is concentrated
    if (sc > 0) alphaDo(sc, () => scribbleFill(P, COL.sunD, { key: 'c3ps', gap: 8, w: 2.6, part: ev(tOn + 0.2, 0.8) }));
    // "rất sáng": a few ticks around the bright patch (c6 only)
    const sp = seg(TT, VW('c6', 'rất'), VW('c6', 'rất') + 0.9);
    if (sp > 0 && sp < 1) { sparkle(cx - 92, c3_FLOOR - 40, 26, sp, 'c3sp1'); sparkle(cx + 96, c3_FLOOR - 34, 22, seg(sp, 0.15, 1), 'c3sp2'); }
  }
  // the torch itself (drawn after the light so the lens sits on the beam)
  const ap = ev(tApp, 0.35);
  alphaDo(ap, () => { ctx.save(); ctx.translate(0, (1 - EZ.o3(ap)) * -20); flashlight(c3_LENS[0], c3_LENS[1], ang, 0.75, { on: on > 0 }); ctx.restore(); });
  return { ang, ap };
}
function c3_tracings() {
  // c6: the straight patch traced in dashed pencil + "4 ô" (stays)
  const t4 = VW('c6', 'vòng') - 0.1;
  if (TT > t4) { ctx.save(); ctx.setLineDash([12, 10]); gpencil(writeOn(loopPts(c3_LENS[0], c3_FLOOR, c3_P0 + 6, c3_P0 * c3_K + 5, 0.05, -2.2, 60), ev(t4, 0.5)), { w: 3, key: 'c3tr4', a: 0.95, passes: 1 }); ctx.restore();
    label('4 ô', c3_LENS[0], 952, 36, { reveal: ev(VW('c6', 'nhỏ') - 0.05, 0.4), key: 'c3l4' }); }
  // c7: the slanted patch traced, "gấp đôi" highlighted, "8 ô = ½"
  const t8 = VW('c7', 'vùng') - 0.05, cx8 = c3_LENS[0] - c3_LH * Math.tan(60 * DEG);
  if (TT > t8) { ctx.save(); ctx.setLineDash([12, 10]); gpencil(writeOn(loopPts(cx8, c3_FLOOR, 2 * c3_P0 + 8, c3_P0 * c3_K + 6, 0.04, -2.2, 80), ev(t8, 0.6)), { w: 3, key: 'c3tr8', a: 0.95, passes: 1 }); ctx.restore(); }
  const tg = VW('c7', 'gấp') - 0.1;
  if (TT > tg) { const sz = 36, [x0, x1] = label('gấp đôi', 1350, 760, sz, { reveal: ev(tg, 0.45), key: 'c3gd' });
    highlight(x0, x1, 760 - sz * 0.3, sz * 0.78, ev(VW('c7', 'đôi') + 0.25, 0.4), { key: 'c3gdh' });
    label('gấp đôi', 1350, 760, sz, { reveal: 1, key: 'c3gd' }); }
  const t8l = VW('c7', 'nên') - 0.05;
  if (TT > t8l) label('8 ô = ½', cx8, 952, 36, { reveal: (3 / 7) * ev(t8l, 0.35) + (4 / 7) * ev(VW('c7', 'một', 2) - 0.05, 0.5), key: 'c3l8' });
}
function c3_heroB() {
  const tIn = VW('c5', 'khác') - 0.1; if (TT < tIn) return;
  const [x, y0, r0] = c3_HB, k = EZ.back(seg(TT, tIn, tIn + 0.4)), r = r0 * Math.max(0.01, k);
  const bob = Math.abs(Math.sin(TT * 2.6)) * 4, y = y0 - bob;
  const tOn = VW('c6', 'chiếu'), tX = VW('c7', 'chiếu'), tG = VW('c7', 'gấp'), t9 = VW('c9', 'một') - 0.2;
  let mood = 'calm';
  if (TT < VW('c5', 'hãy')) mood = 'puzzled'; else if (TT > tOn + 0.2 && TT < tOn + 1.6) mood = 'wow';
  else if (TT > tX + 1.2 && TT < tG) mood = 'puzzled'; else if (TT > tG && TT < tG + 2.2) mood = 'happy'; else if (TT > t9) mood = 'happy';
  const th = c3_theta(), look = TT < VW('c5', 'đèn') ? [-0.3, -0.4] : [lerp(0.5, -0.4, th / (60 * DEG)), 0.9];
  const tApp = VW('c5', 'đèn') - 0.1, armUp = EZ.back(seg(TT, t9, t9 + 0.4));
  // the right arm reaches to the torch body (drawn under the hero's body, over the torch)
  if (TT > tApp) {
    const ang = Math.PI / 2 + th, d = [Math.cos(ang), Math.sin(ang)], hd = [c3_LENS[0] - d[0] * 95, c3_LENS[1] - d[1] * 95];
    const sh = [x + r * 0.85, y + r * 0.15], el = [lerp(sh[0], hd[0], 0.5) + 10, lerp(sh[1], hd[1], 0.5) + 14];
    alphaDo(ev(tApp, 0.35), () => { gline([sh, el, hd], { w: 4, key: 'c3arm', amp: 0.8, second: false, step: 8 });
      gline(loopPts(hd[0], hd[1], 7, 7, 0.1), { w: 3.5, key: 'c3hand', amp: 0.4, second: false }); });
  }
  hero(x, y, r, { mood, look, legs: true, arms: armUp > 0.01 ? [lerp(-0.6, 1.25, armUp), null] : null, key: 'c3hero' });
  if (armUp > 0.6) {   // one finger up
    const sh = [x - r * 0.9, y + r * 0.15], L = r * 0.85, a = lerp(-0.6, 1.25, armUp), hd = [sh[0] - L * Math.cos(a), sh[1] - L * Math.sin(a)];
    gline([[hd[0], hd[1] - 6], [hd[0] + 2, hd[1] - 6 - 20 * seg(armUp, 0.6, 1)]], { w: 4.5, key: 'c3fing', second: false, amp: 0.4 });
  }
  // "?" while it wonders (c5)
  const q = seg(TT, VW('c5', 'gì'), VW('c5', 'gì') + 0.25) * (1 - seg(TT, VW('c5', 'hãy') + 0.4, VW('c5', 'hãy') + 0.7));
  if (q > 0) alphaDo(q, () => handLetter('?', x + r * 0.95, y - r * 1.05, 60, { face: 'hand', key: 'c3q', col: SK.graph }));
  // "!" on "gấp đôi"
  const ex = seg(TT, tG, tG + 0.2) * (1 - seg(TT, tG + 1.6, tG + 1.9));
  if (ex > 0) alphaDo(ex, () => handLetter('!', x + r * 0.95, y - r * 1.0, 60, { face: 'hand', key: 'c3ex', col: SK.graph }));
}

// ---------------------------------------------------------------------------------------------------------------
//  C — summer / winter panels (c8)
// ---------------------------------------------------------------------------------------------------------------
function c3_panel(o) {
  const { x, w, t0, tLab, tSun, tRay, tHero, tSh, sun, rayAng, lab, labX, hx, sh, key } = o, y = 675, h = 280, gy = 910;
  if (TT < t0) return;
  const bx = sketchBox(x, y, w, h, 14);
  gfill(bx, SK.sheet, { key: key + 'bf', a: 0.55 * ev(t0, 0.3) });
  gpencil(bx, { w: 3, key: key + 'bp', part: ev(t0, 0.45), a: 0.9 });
  if (TT > t0 + 0.4) alphaDo(ev(t0 + 0.4, 0.3), () => gline(bx, { w: 3.5, key: key + 'bi', second: false }));
  gline([[x + 16, gy], [lerp(x + 16, x + w - 16, ev(t0 + 0.25, 0.4)), gy + 2]], { w: 4, key: key + 'gr', second: false });
  // rays (parallel bands, yellow), then the sun, the shadow, the hero
  const rp = ev(tRay, 0.6);
  if (rp > 0) {
    const d = [Math.cos(rayAng), Math.sin(rayAng)];
    ctx.save(); gclip(sketchBox(x + 4, y + 4, w - 8, gy - y - 2, 10));
    for (let i = -1; i <= 1; i++) { const n = [-d[1], d[0]], o0 = [sun[0] + n[0] * i * 18 + d[0] * 30, sun[1] + n[1] * i * 18 + d[1] * 30];
      const len = (gy - o0[1]) / d[1]; beam(o0, [o0[0] + d[0] * len, o0[1] + d[1] * len], 6, { part: seg(rp, i * 0.12 + 0.12, 1), key: key + 'ray' + i, a: 0.8 }); }
    ctx.restore();
  }
  drawSun(sun[0], sun[1], 26, { part: ev(tSun, 0.6), key: key + 'sun' });
  const sa = ev(tSh, 0.5);
  if (sa > 0) { const L = (hx - (sh[0] - sh[1])) * EZ.o3(sa), c = hx - L / 2 + 8, E = loopPts(c, gy + 2, L / 2 + 10, 9, 0, 0, 40);
    alphaDo(sa, () => { gfill(E, '#4a443e', { key: key + 'shf', a: 0.5, off: [0, 0] }); ctx.save(); gclip(E); ghatch(c - L / 2 - 12, gy - 10, c + L / 2 + 12, gy + 12, { ang: -0.8, gap: 7, col: SK.ink, w: 2, a: 0.6, key: key + 'shh' }); ctx.restore(); }); }
  const hk = EZ.back(seg(TT, tHero, tHero + 0.4));
  if (hk > 0) hero(hx, gy - 36 * 1.42, 36 * hk, { mood: o.mood, look: o.look, legs: true, key: key + 'hero' });
  labelAt(lab, labX, 740, 40, tLab, null, { d: 0.4 });
  return true;
}
function c3_regionC() {
  c3_panel({ key: 'c3ph', x: 200, w: 450, t0: VW('c8', 'mùa', 1) + 0.55, tLab: VW('c8', 'hè') - 0.05, tSun: VW('c8', 'hè') + 0.25, tRay: VW('c8', 'nắng', 1) - 0.05,
    tHero: VW('c8', 'gần') - 0.1, tSh: VW('c8', 'đứng') - 0.05, sun: [485, 722], rayAng: Math.PI / 2 + 0.17, lab: 'hè', labX: 262, hx: 420, sh: [404, 18], mood: 'happy', look: [0.2, -0.6] });
  c3_panel({ key: 'c3pd', x: 730, w: 450, t0: VW('c8', 'mùa', 2) - 0.15, tLab: VW('c8', 'đông') - 0.05, tSun: VW('c8', 'đông') + 0.3, tRay: VW('c8', 'nắng', 2) - 0.05,
    tHero: VW('c8', 'đông') + 0.1, tSh: VW('c8', 'xiên') - 0.05, sun: [1122, 808], rayAng: Math.PI - 0.5, lab: 'đông', labX: 800, hx: 958, sh: [872, 88], mood: 'calm', look: [0.7, -0.2] });
}

// ---------------------------------------------------------------------------------------------------------------
//  c9 — "½" and the page corner
// ---------------------------------------------------------------------------------------------------------------
function c3_half() {
  const t = VW('c9', 'một') - 0.05; if (TT < t) return;
  label('½', 1560, 420, 190, { reveal: ev(t, 0.5), key: 'c3half' });
}
function c3_curl() {
  const t = VW('c9', 'câu') - 0.2; if (TT < t) return;
  const k = EZ.o3(seg(TT, t, t + 0.9)) * (1 + 0.06 * Math.sin((TT - t) * 5) * seg(TT, t + 0.9, t + 1.2)), a = 190 * k, b = 140 * k;
  const C = [W, H], A = [W - a, H], Bp = [W, H - b];
  // the corner folded over the line A–B: the flap is the corner reflected across A–B
  const ex = Bp[0] - A[0], ey = Bp[1] - A[1], L2 = ex * ex + ey * ey, tt = ((C[0] - A[0]) * ex + (C[1] - A[1]) * ey) / L2;
  const F = [A[0] + ex * tt, A[1] + ey * tt], R = [2 * F[0] - C[0], 2 * F[1] - C[1]];
  gfill([A, C, Bp], '#d9cdb0', { key: 'c3cu0', off: [0, 0] });                 // the page underneath
  smudge((A[0] + Bp[0] + R[0]) / 3 - 10, (A[1] + Bp[1] + R[1]) / 3 - 8, a * 0.35 + 4, b * 0.25 + 4, 0.25 * k, -0.6);
  gfill([A, R, Bp], SK.sheet, { key: 'c3cu1', off: [0, 0] });
  ctx.save(); gclip([A, R, Bp]); ghatch(W - a - 10, H - b - 10, W, H, { ang: 0.9, gap: 9, col: SK.graphL, w: 1.8, a: 0.5, key: 'c3cuh' }); ctx.restore();
  gline(closeP([A, R, Bp]), { w: 3.5, key: 'c3cu2', second: false });
}

// ---------------------------------------------------------------------------------------------------------------
//  THE PAGE — every era draws it all, at its own time
// ---------------------------------------------------------------------------------------------------------------
function c3_page() {
  sketchPage({ grid: 'dots' });
  chTag();
  c3_regionA();
  c3_regionC();
  c3_floor();
  c3_tracings();
  c3_torch();
  c3_heroB();
  c3_half();
  c3_curl();
}
for (const id of IDS) SCENES[id] = c3_page;
