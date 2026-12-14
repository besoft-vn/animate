// =====================================================================
//  SCENES — chapter 4 "Bí mật áp suất" (owned by the chapter agent). ONE page, every era draws the same page
//  (c4_page) at its own time; the camera (bridges.js) travels over it.
//
//  PAGE MAP (world = the 1920×1080 page):
//    A  top-left      n1      Gió (430, 380) squeezed by blue pressure arrows from 4 sides, "áp suất" (the highlight).
//                             The arrows fade when Gió leaves (n2); the label stays.
//    B  top-centre    n2–n4   the big wing section (WING 1000, 400, c 540): upper flow line (Gió rides it), pale low
//                     n9–n10  zone + short arrows "thấp"; lower flow line, dense zone + long arrows "cao"; green lift
//                             arrow "lực nâng"; the wing nudges up. n9: the same wing tilts to ~15°, the upper flow
//                             detaches, graphite curls; n10: the lift arrow shrinks, "thất tốc", Gió panics.
//    Gió after n2 stands at (1330, 620) and watches.
//    C  bottom-left   n5      two boxes (hất gió xuống) = (chênh áp suất), ink checks, one pencil frame round both.
//    D  bottom-right  n6–n7   plan view of the airliner (nose left), wing grid, "845 m²"; one cell → callout slab with
//                             a graphite weight "≈ 680 kg", small green arrow under it.
//    E  top-right     n8      two speed dials ×1 / ×2 with 1 vs 4 green arrows, "×2 → ×4".
//  Colour: terracotta = Gió · blue = air / pressure · green = lift only · graphite = weight · yellow = the one
//  highlight ("áp suất") · red = chTag underline only. Checks are ink (green stays = lift).
// =====================================================================
TITLES.n1 = 'Gió đứng giữa trang, mũi tên xanh ép vào từ 4 phía; nhãn "áp suất" (dạ quang)';
TITLES.n2 = 'Gió cưỡi dòng khí uốn qua mặt trên cánh lớn; vùng xanh nhạt thưa, mũi tên trên ngắn, "thấp"';
TITLES.n3 = 'Dòng khí dưới cánh, vùng xanh đậm dày, mũi tên dưới dài, "cao"';
TITLES.n4 = 'Mũi tên dưới/trên nhấp; mũi tên xanh lá "lực nâng" mọc từ cánh, cánh nhích lên';
TITLES.n5 = 'Hai ô: hất gió xuống = chênh áp suất, dấu tích cả hai, một khung chì ôm cả hai';
TITLES.n6 = 'Camera trượt: máy bay nhìn từ trên xuống, cánh tô chì, nhãn "845 m²"';
TITLES.n7 = 'Lưới ô trên cánh; một ô phóng ra thành tấm, quả tạ "≈ 680 kg" rơi xuống, mũi tên xanh lá đỡ';
TITLES.n8 = 'Hai đồng hồ tốc độ ×1 / ×2: 1 mũi tên xanh lá vs 4 mũi tên; "×2 → ×4"';
TITLES.n9 = 'Cánh lớn chếch dần lên ~15°, dòng khí trên bứt khỏi mặt cánh, cuộn xoáy chì';
TITLES.n10 = 'Mũi tên lực nâng co lại, Gió hoảng, "thất tốc"; lùi ra cả trang';

// ---------------------------------------------------------------------------------------------------------------
//  times
// ---------------------------------------------------------------------------------------------------------------
const c4_T = {
  push: [VW('n1', 'đè'), VW('n1', 'mọi', 1), VW('n1', 'từ'), VW('n1', 'phía')],   // arrows L, T, R, B
  ap1: VW('n1', 'áp'), hop: VW('n2', 'khi') - 0.05,
  wing: ET('n2') + 0.05, up: VW('n2', 'uốn') - 0.35, low: VW('n2', 'áp'), lowA: VW('n2', 'tụt'),
  dn: VW('n3', 'dưới'), hi: VW('n3', 'dồn'), hiA: VW('n3', 'nhích') - 0.3,
  dPush: VW('n4', 'dưới'), uPush: VW('n4', 'trên'), lift: VW('n4', 'chênh') - 0.1, nudge: VW('n4', 'cánh'),
  b1: VW('n5', 'hất'), b2: VW('n5', 'chênh'), eq: VW('n5', 'cả'), ok: VW('n5', 'đúng'), fr: VW('n5', 'mặt'),
  plan: VW('n6', 'cánh'), tint: VW('n6', 'rộng'), area: VW('n6', 'tám'),
  grid: VW('n7', 'chia'), cell: VW('n7', 'mỗi'), wt: VW('n7', 'gánh'), kg: VW('n7', 'bảy'),
  d1: VW('n8', 'lực', 1), d2: VW('n8', 'nhanh', 2), a4: VW('n8', 'lực', 2), x4: VW('n8', 'bốn'),
  fade9: VW('n9', 'nhưng'), tilt0: VW('n9', 'chếch'), tilt1: VW('n9', 'độ') + 0.2, deg: VW('n9', 'mười'), sep: VW('n9', 'bứt'),
  drop: VW('n10', 'sụt'), stall: VW('n10', 'thất'),
};
const c4_A = [430, 330], c4_HS = [1290, 560];         // Gió in region A, then where it stands after the ride

// ---------------------------------------------------------------------------------------------------------------
//  wing helpers
// ---------------------------------------------------------------------------------------------------------------
function c4_setWing() {
  WING.x = 1000; WING.c = 540;
  WING.y = 400 - 14 * EZ.io(seg(TT, c4_T.nudge, c4_T.nudge + 0.5));
  WING.aoa = 0.1 + 0.162 * EZ.io(seg(TT, c4_T.tilt0, c4_T.tilt1));
}
// the y of the upper / lower surface at x (current WING)
function c4_surfY(x, upper) {
  const P = airfoilPts(), S = upper ? P.slice(0, 41) : P.slice(41).reverse();
  if (x <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (S[i][0] >= x) { const u = (x - S[i - 1][0]) / (S[i][0] - S[i - 1][0] || 1); return lerp(S[i - 1][1], S[i][1], u); }
  return S[S.length - 1][1];
}
const c4_PX = [-180, -90, 100, 190];                    // where the pressure arrows press (offsets from WING.x)
// a soft pressure zone hugging a surface: between the surface (gap g0) and g1 further out
function c4_zone(upper, g0, g1, dense, part, a, key) {
  if (part <= 0 || a <= 0.01) return;
  const s = upper ? -1 : 1, xs = []; for (let x = WING.x - 230; x <= WING.x + 220; x += 15) xs.push(x);
  const near = xs.map((x) => [x, c4_surfY(x, upper) + s * g0]);
  const far = xs.map((x, i) => { const e = Math.sin(Math.PI * i / (xs.length - 1)) ** 0.6; return [x, c4_surfY(x, upper) + s * (g0 + (g1 - g0) * e)]; });
  const P = [...near, ...far.reverse()];
  alphaDo(a, () => {
    scribbleFill(P, dense ? COL.air : COL.airL, { key: key + 's', gap: dense ? 9 : 22, w: dense ? 4.5 : 4, base: dense ? 0.38 : 0.22, part, a: dense ? 0.85 : 0.7, ang: -0.5 });
    gpencil(P, { key: key + 'o', a: 0.5, part, closed: true });
  });
}

// ---------------------------------------------------------------------------------------------------------------
//  A — Gió under pressure (n1). Arrows fade when it leaves.
// ---------------------------------------------------------------------------------------------------------------
function c4_regionA() {
  const out = 1 - seg(TT, c4_T.hop - 0.1, c4_T.hop + 0.6);
  if (out > 0) alphaDo(out, () => {
    const [x, y] = c4_A, gap = 80;
    const dirs = [[x - gap, y, 0], [x, y - gap, Math.PI / 2], [x + gap, y, Math.PI], [x, y + gap, -Math.PI / 2]];
    dirs.forEach(([px, py, ang], i) => {
      const t0 = c4_T.push[i], pulse = 0.08 * Math.sin(TT * 3.1 + i * 1.7);
      pressArrows(px, py, ang, 0.55 + pulse, { n: 3, spread: 110, part: ev(t0, 0.45), key: 'c4pa' + i });
    });
  });
  // "áp suất" — the page's one highlight
  const t = c4_T.ap1 - 0.05;
  if (TT >= t) c4_layer(Math.max(1 - seg(TT, c4_T.hop, c4_T.hop + 0.5), c4_back()), () => {
    const w = letterW('áp suất', 62, 'hand');
    highlight(430 - w / 2, 430 + w / 2, 567, 46, ev(t + 0.6, 0.4), { key: 'c4aph' });
    label('áp suất', 430, 585, 62, { reveal: ev(t, 0.5), key: 'c4ap' });
  });
}

// ---------------------------------------------------------------------------------------------------------------
//  B — the big wing (n2–n4, n9–n10)
// ---------------------------------------------------------------------------------------------------------------
const c4_upPts = () => flowPts(-125, { x0: 640, x1: 1420 });
const c4_dnPts = () => flowPts(135, { x0: 640, x1: 1190 });
// the upper flow line: attached until "bứt", then it leaves the surface near the leading edge
function c4_upperPath() {
  const P = c4_upPts(), k = EZ.io(seg(TT, c4_T.sep - 0.1, c4_T.sep + 0.9)); if (k <= 0) return P;
  const LEx = WING.x - WING.c / 2 * Math.cos(WING.aoa), xs = LEx + 30;
  let i0 = P.findIndex((p) => p[0] >= xs); if (i0 < 1) i0 = 1;
  const [sx, sy] = P[i0], sl = (P[i0][1] - P[i0 - 1][1]) / (P[i0][0] - P[i0 - 1][0]);
  return P.map(([x, y], i) => { if (i <= i0) return [x, y]; const d = x - sx, ys = sy + sl * 40 * (1 - Math.exp(-d / 40)) - 8 * (1 - Math.exp(-d / 250)); return [x, lerp(y, ys, k)]; });
}
function c4_regionB() {
  if (TT < c4_T.wing) return;
  const f9 = 1 - seg(TT, c4_T.fade9, c4_T.fade9 + 0.6);                // n9: the pressure picture is put away
  // zones (behind the wing)
  c4_zone(true, 10, 78, false, ev(c4_T.low, 0.8), f9, 'c4zl');
  c4_zone(false, 10, 70, true, ev(c4_T.hi, 0.9), f9, 'c4zh');
  // the wing: pencil, then ink
  const wp = ev(c4_T.wing, 0.9);
  if (wp < 1) gpencil(airfoilPts(), { key: 'c4wp', part: wp, closed: true, w: 3 });
  if (TT > c4_T.wing + 0.5) airfoil({ part: ev(c4_T.wing + 0.5, 0.6), key: 'c4w' });
  // flow lines + riding chevrons
  const up = c4_upperPath(), dn = c4_dnPts();
  const upP = ev(c4_T.up, 1.0), dnP = ev(c4_T.dn, 1.0);
  if (upP > 0) gline(up, { w: 5, col: COL.air, key: 'c4fu', part: upP, a: 0.9, amp: 1.2 });
  if (dnP > 0) gline(dn, { w: 5, col: COL.air, key: 'c4fd', part: dnP, a: 0.9, amp: 1.2 });
  for (let k = 0; k < 2; k++) {
    if (upP >= 1) flowChevron(up, (TT * 0.22 + k * 0.5) % 1, { key: 'c4cu' + k });
    if (dnP >= 1) flowChevron(dn, (TT * 0.22 + k * 0.5 + 0.25) % 1, { key: 'c4cd' + k });
  }
  // pressure arrows on the surfaces: short on top, long below
  const pu = 0.3 * Math.exp(-((TT - c4_T.uPush - 0.3) ** 2) / 0.08), pd = 0.25 * Math.exp(-((TT - c4_T.dPush - 0.3) ** 2) / 0.08);
  if (f9 > 0) alphaDo(f9, () => c4_PX.forEach((dx, i) => {
    const x = WING.x + dx, yu = c4_surfY(x, true) - 6, yd = c4_surfY(x, false) + 6;
    const Lu = 46 * (1 + pu), Ld = 128 * (1 + pd);
    arrow([x, yu - Lu], [x, yu], { w: 3.5, col: COL.air, key: 'c4au' + i, part: ev(c4_T.lowA + i * 0.08, 0.35), head: 14 });
    arrow([x, yd + Ld], [x, yd], { w: 6, col: COL.airD, key: 'c4ad' + i, part: ev(c4_T.hiA + i * 0.08, 0.45), head: 22 });
  }));
  if (f9 > 0) alphaDo(f9, () => {
    labelAt('thấp', 1215, 232, 58, c4_T.lowA + 0.1, null, { key: 'c4lo' });
    labelAt('cao', 1065, 652, 58, c4_T.hiA + 0.3, null, { key: 'c4hi' });
  });
  // the lift arrow: grows at "chênh", shrinks at "sụt"
  const lp = ev(c4_T.lift, 0.9);
  if (lp > 0) {
    const y0 = c4_surfY(WING.x, true) - 4, L = 230 * (1 - 0.72 * EZ.io(seg(TT, c4_T.drop, c4_T.drop + 0.7)));
    forceArrow(WING.x, y0, WING.x, y0 - L, { col: COL.lift, w: 46, part: lp, key: 'c4lift' });
    labelAt('lực nâng', 950, 165, 54, c4_T.lift + 0.6, null, { key: 'c4ln', align: 'right' });
  }
  // n9: the angle (~15°) at the leading edge, drawn ahead of the wing
  c4_angle();
  // n9: curls behind the detached flow
  const ck = seg(TT, c4_T.sep + 0.2, c4_T.sep + 0.8);
  if (ck > 0) [-40, 130, 300].forEach((dx, i) => {
    const x = WING.x + dx, y = c4_surfY(x, true) - 36 - i * 6, rot = TT * 3.2 + i * 2, R = 30 + i * 3, Q = [];
    for (let j = 0; j <= 26; j++) { const u = j / 26, a = rot + u * TAU * 1.7, r = R * (0.25 + 0.75 * u); Q.push([x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8]); }
    gpencil(Q, { key: 'c4curl' + i, w: 3.6, a: 0.9 * ck, part: ck, col: SK.graph });
  });
  labelAt('thất tốc', 1040, 650, 64, c4_T.stall - 0.05, null, { key: 'c4st' });
}
function c4_angle() {
  const t = c4_T.tilt0 + 0.1; if (TT < t) return;
  const LE = foilLE(), L = 250, a = WING.aoa, p = ev(t, 0.6);
  const dash = (A, Bp, key) => { const n = 7; for (let i = 0; i < n; i++) { const u0 = i / n, u1 = u0 + 0.6 / n; if (u0 > p) break;
    gpencil([[lerp(A[0], Bp[0], u0), lerp(A[1], Bp[1], u0)], [lerp(A[0], Bp[0], Math.min(u1, p)), lerp(A[1], Bp[1], Math.min(u1, p))]], { key: key + i, w: 3, a: 0.9 }); } };
  dash(LE, [LE[0] - L, LE[1]], 'c4dh');                                                 // the wind direction
  dash(LE, [LE[0] - L * Math.cos(a), LE[1] - L * Math.sin(a)], 'c4dc');                 // the chord, extended
  if (TT > c4_T.deg - 0.2) {
    gline(arcPts(LE[0], LE[1], 190, Math.PI, Math.PI + a, 10), { w: 4, key: 'c4arc', part: ev(c4_T.deg - 0.2, 0.4), second: false });
    labelAt('~15 độ', LE[0] - 170, LE[1] - 62, 54, c4_T.deg, null, { key: 'c4deg' });
  }
}

// ---------------------------------------------------------------------------------------------------------------
//  Gió (the hero): region A (n1), rides the upper flow line (n2), then stands at c4_HS and watches
// ---------------------------------------------------------------------------------------------------------------
function c4_hero() {
  const tH = c4_T.hop, tR0 = tH + 0.55, tR1 = tR0 + 1.9, tL = tR1 + 0.5;
  let x, y, r = 66, o = { mood: 'calm', look: [0, 0] };
  const up = c4_upPts(), atX = (xx) => { const i = Math.max(0, Math.min(up.length - 1, Math.round((xx - 640) / 10))); return up[i]; };
  if (TT < tH) {
    // squeezed: a little squash on each push, looks toward the side being pushed
    const hit = c4_T.push.reduce((s, t, i) => s + Math.exp(-((TT - t - 0.35) ** 2) / 0.02) * (i % 2 ? 1 : -1), 0);
    const hp = TT < 1.9 ? Math.abs(Math.sin(Math.PI * TT / 0.6)) * 26 * (1 - seg(TT, 1.5, 1.9)) : 0;
    x = c4_A[0]; y = c4_A[1] + 5 * Math.sin(TT * 2.1) - hp;
    o = { mood: TT > c4_T.ap1 ? 'happy' : TT > c4_T.push[0] ? 'puzzled' : 'calm', look: [0.6 * Math.sin(TT * 0.9), -0.2], sx: 1 + 0.07 * hit, sy: 1 - 0.07 * hit };
  } else if (TT < tR0) {
    const u = EZ.io(seg(TT, tH, tR0)), e = atX(640);
    x = lerp(c4_A[0], e[0], u); y = lerp(c4_A[1], e[1] - 50, u) - 110 * Math.sin(Math.PI * u); r = lerp(66, 56, u);
    o = { mood: 'happy', look: [0.8, -0.3] };
  } else if (TT < tR1) {
    const u = EZ.io(seg(TT, tR0, tR1)), xx = lerp(640, 1400, u), p = atX(xx), q = atX(xx + 20);
    x = p[0]; y = p[1] - 50; r = 56;
    o = { mood: 'wow', look: [0.8, 0.3], rot: Math.atan2(q[1] - p[1], q[0] - p[0]) * 0.8, wind: 1, dir: Math.atan2(q[1] - p[1], q[0] - p[0]) };
  } else if (TT < tL) {
    const u = seg(TT, tR1, tL), e = atX(1400);
    x = lerp(e[0], c4_HS[0], EZ.o2(u)); y = lerp(e[1] - 50, c4_HS[1], EZ.i2(u)); r = lerp(56, 52, u);
    o = { mood: 'wow', look: [-0.3, 0.5], legs: u > 0.5 };
  } else {
    const land = Math.exp(-((TT - tL) ** 2) / 0.02);
    x = c4_HS[0]; y = c4_HS[1] + 4 * Math.sin(TT * 1.9); r = 52;
    let look = [-0.7, -0.6];                                         // the wing (n2–n4)
    if (TT > ET('n5')) look = [-0.9, 0.5];                           // the boxes, bottom-left
    if (TT > ET('n6')) look = [0.4, 0.8];                            // the plane below
    if (TT > ET('n8')) look = [0.7, -0.8];                           // the dials above
    if (TT > ET('n9')) look = [-0.8, -0.6];                          // back to the wing
    const panic = seg(TT, c4_T.drop, c4_T.drop + 0.15);
    const hop = panic > 0 ? Math.max(0, Math.sin((TT - c4_T.drop) * 9)) * 18 * (1 - seg(TT, c4_T.drop + 1.2, c4_T.drop + 1.6)) : 0;
    y -= hop;
    o = { mood: panic > 0 ? 'wow' : TT > c4_T.lift + 0.5 && TT < ET('n5') ? 'happy' : 'calm', look, legs: true, sx: 1 + 0.12 * land, sy: 1 - 0.12 * land,
      arms: panic > 0 ? [1.3, 1.3] : null };
    if (panic > 0) { sweat(x + r * 1.05, y - r * 0.6, seg(TT, c4_T.drop + 0.2, c4_T.drop + 1.1), 'c4sw1'); sweat(x - r * 1.0, y - r * 0.4, seg(TT, c4_T.drop + 0.7, c4_T.drop + 1.6), 'c4sw2');
      alphaDo(1 - seg(TT, c4_T.drop + 2.2, c4_T.drop + 2.6), () => handLetter('!', x + r * 0.9, y - r * 1.2, 60, { face: 'hand', key: 'c4ex', col: SK.graph })); }
  }
  heroAir(x, y, r, { key: 'c4hero', ...o });
}

// ---------------------------------------------------------------------------------------------------------------
//  C — two boxes (n5)
// ---------------------------------------------------------------------------------------------------------------
function c4_box(x0, t0, key, inner) {
  if (TT < t0) return;
  const B0 = sketchBox(x0, 712, 320, 180, 16);
  gfill(B0, SK.sheet, { key: key + 'bf', a: 0.6 * ev(t0, 0.3) });
  gpencil(B0, { w: 3, key: key + 'bp', part: ev(t0, 0.45) });
  if (TT > t0 + 0.4) alphaDo(ev(t0 + 0.4, 0.3), () => gline(B0, { w: 3.5, key: key + 'bi', second: false }));
  inner(t0 + 0.3);
}
function c4_regionC() {
  // box 1: the wing throws the air down
  c4_box(200, c4_T.b1, 'c4b1', (t) => {
    const cx = 335, cy = 800;
    if (TT > t) airfoil({ x: cx, y: cy, c: 170, aoa: 0.14, part: ev(t, 0.4), key: 'c4m1', hatch: false });
    const U = [[225, 770], [270, 762], [320, 756], [370, 760], [415, 778], [455, 805], [495, 838]];
    const D = [[225, 832], [290, 830], [350, 832], [405, 845], [450, 862], [490, 880]];
    gline(U, { w: 4, col: COL.air, key: 'c4m1u', part: ev(t + 0.3, 0.5), second: false });
    gline(D, { w: 4, col: COL.air, key: 'c4m1d', part: ev(t + 0.4, 0.5), second: false });
    forceArrow(440, 812, 470, 872, { col: COL.air, w: 20, head: 24, part: ev(t + 0.8, 0.4), key: 'c4m1a' });
    forceArrow(335, 776, 335, 728, { col: COL.lift, w: 20, head: 22, part: ev(t + 1.0, 0.35), key: 'c4m1l' });
  });
  label('hất gió xuống', 360, 694, 44, { reveal: ev(c4_T.b1 + 0.2, 0.5), key: 'c4b1t' });
  // box 2: low pressure above, high below
  c4_box(620, c4_T.b2, 'c4b2', (t) => {
    const cx = 760, cy = 806, P = airfoilPts(cx, cy, 170, 0.14);
    const top = loopPts(cx, cy - 38, 92, 20, 0, 0, 30), bot = loopPts(cx, cy + 34, 92, 18, 0, 0, 30);
    scribbleFill(top, COL.airL, { key: 'c4m2t', gap: 16, w: 3.5, base: 0.2, part: ev(t + 0.3, 0.5), a: 0.7 });
    scribbleFill(bot, COL.air, { key: 'c4m2b', gap: 7, w: 3.5, base: 0.4, part: ev(t + 0.5, 0.5), a: 0.85 });
    if (TT > t) airfoil({ x: cx, y: cy, c: 170, aoa: 0.14, part: ev(t, 0.4), key: 'c4m2', hatch: false });
    labelAt('−', 870, 790, 44, t + 0.6, null, { key: 'c4m2m', col: COL.airD });
    labelAt('+', 870, 862, 44, t + 0.8, null, { key: 'c4m2p', col: COL.airD });
    forceArrow(745, 772, 745, 726, { col: COL.lift, w: 20, head: 22, part: ev(t + 1.0, 0.35), key: 'c4m2l' });
    void P;
  });
  label('chênh áp suất', 780, 694, 44, { reveal: ev(c4_T.b2 + 0.2, 0.5), key: 'c4b2t' });
  // "=" and the two ink checks
  if (TT > c4_T.eq) label('=', 570, 830, 96, { reveal: ev(c4_T.eq, 0.3), key: 'c4eq' });
  if (TT > c4_T.ok - 0.1) { checkMark(496, 740, 0.75, ev(c4_T.ok - 0.1, 0.3), SK.ink, 'c4ck1'); checkMark(916, 740, 0.75, ev(c4_T.ok + 0.2, 0.3), SK.ink, 'c4ck2'); }
  // one frame round both: two faces of the same airflow
  if (TT > c4_T.fr) gpencil(sketchBox(176, 646, 788, 268, 34), { w: 4, key: 'c4fr', part: ev(c4_T.fr, 1.2), a: 0.95 });
}

// ---------------------------------------------------------------------------------------------------------------
//  D — plan view (n6) + one square metre (n7)
// ---------------------------------------------------------------------------------------------------------------
const c4_CY = 790;
const c4_WU = [[1370, 770], [1490, 655], [1530, 655], [1460, 770]];            // upper wing (plan)
const c4_WL = c4_WU.map(([x, y]) => [x, 2 * c4_CY - y]);
function c4_plan() {
  const t = c4_T.plan; if (TT < t) return;
  ctx.save(); ctx.translate(-70, 0); c4_planBody(t); ctx.restore();
  c4_callout();
}
function c4_planBody(t) {
  const pp = ev(t, 0.9), ip = ev(t + 0.7, 0.8);
  const FUS = [...arcPts(1250, c4_CY, 22, Math.PI / 2, Math.PI * 1.5, 10).map(([px, py]) => [1250 + (px - 1250) * 1.6, py]),
    [1590, c4_CY - 20], [1620, c4_CY - 8], [1620, c4_CY + 8], [1590, c4_CY + 20]];
  const TU = [[1560, 772], [1595, 730], [1612, 730], [1600, 772]], TL = TU.map(([x, y]) => [x, 2 * c4_CY - y]);
  const shapes = [[c4_WU, 'wu'], [c4_WL, 'wl'], [TU, 'tu'], [TL, 'tl'], [FUS, 'fu']];
  // the wing tint (n6 "rộng") and the grid (n7 "chia")
  for (const [S, k] of shapes) { if (ip >= 1) gfill(S, SK.sheet, { key: 'c4pf' + k }); }
  const tp = ev(c4_T.tint, 0.8);
  if (tp > 0) for (const [S, k] of [[c4_WU, 'u'], [c4_WL, 'l']]) scribbleFill(S, SK.graphL, { key: 'c4pt' + k, gap: 13, w: 3, base: 0.18, part: tp, a: 0.55 });
  const gp = seg(TT, c4_T.grid - 0.1, c4_T.grid + 1.1);
  if (gp > 0) for (const S of [c4_WU, c4_WL]) {
    ctx.save(); gclip(S);
    for (let i = 0; i < 12; i++) { const x = 1360 + i * 28; if (gp * 12 > i) gpencil([[x, 640], [x, 940]], { key: 'c4gx' + i, w: 2, a: 0.7 }); }
    for (let j = 0; j < 12; j++) { const y = 650 + j * 28; if (gp * 12 > j) gpencil([[1350, y], [1550, y]], { key: 'c4gy' + j, w: 2, a: 0.7 }); }
    ctx.restore();
  }
  for (const [S, k] of shapes) { if (pp < 1) gpencil(S, { key: 'c4pp' + k, part: pp, closed: true });
    if (ip > 0) gline(S, { w: 4.5, key: 'c4pi' + k, part: ip, closed: true }); }
  // engines: two pods under each wing
  if (ip > 0.5) for (const s of [-1, 1]) for (const [ex, ey] of [[1418, 742], [1462, 700]]) {
    const E = sketchBox(ex - 22, c4_CY + s * (c4_CY - ey) - 9, 44, 18, 8); gfill(E, SK.sheet, { key: 'c4ef' + ex + s }); gline(E, { w: 3.5, key: 'c4eo' + ex + s, part: seg(ip, 0.5, 1) }); }
  const tc = c4_T.cell; if (TT < tc) return;
  const C = [[1444, 678], [1472, 678], [1472, 706], [1444, 706]], ck = ev(tc, 0.35);
  gfill(C, SK.sheet, { key: 'c4cf', a: ck });
  gline(closeP(C), { w: 4.5, key: 'c4co', part: ck, second: false });
}
function c4_callout() {
  labelAt('845 m²', 1085, 880, 58, c4_T.area, null, { key: 'c4area' });
  // n7: one cell (plan shifted 70 left) -> the slab with its weight
  const tc = c4_T.cell; if (TT < tc) return;
  const lp = ev(tc + 0.3, 0.5);
  gpencil([[1402, 678], [lerp(1402, 1620, lp), lerp(678, 782, lp)]], { key: 'c4cl1', w: 2.4, a: 0.8 });
  gpencil([[1402, 706], [lerp(1402, 1620, lp), lerp(706, 810, lp)]], { key: 'c4cl2', w: 2.4, a: 0.8 });
  const sp = ev(tc + 0.6, 0.45);
  if (sp > 0) { const S = sketchBox(1620, 782, 104, 28, 6); gfill(S, SK.sheet, { key: 'c4slf', a: sp }); gline(S, { w: 4.5, key: 'c4slo', part: sp }); }
  // the weight drops onto the slab on "gánh"
  const wt = c4_T.wt - 0.1;
  if (TT > wt) {
    const u = seg(TT, wt, wt + 0.35), dy = -90 * (1 - EZ.i2(u)), sq = Math.exp(-((TT - wt - 0.38) ** 2) / 0.006);
    alphaDo(seg(TT, wt, wt + 0.1), () => {
      ctx.save(); ctx.translate(1672, 780 + dy); ctx.scale(1 + 0.12 * sq, 1 - 0.12 * sq);
      const Bd = loopPts(0, -30, 36, 30, 0, 0, 30), Hd = arcPts(0, -58, 18, Math.PI * 1.05, Math.PI * 1.95, 10);
      gline(Hd, { w: 7, key: 'c4kh', second: false });
      gfill(Bd, SK.graphL, { key: 'c4kf' }); litHatch(Bd, { key: 'c4kx', gap: 8, a: 0.5 }); gline(closeP(Bd), { w: 4.5, key: 'c4ko' });
      ctx.restore();
    });
    forceArrow(1672, 905, 1672, 822, { col: COL.lift, w: 26, head: 28, part: ev(wt + 0.45, 0.4), key: 'c4kl' });
  }
  labelAt('≈ 680 kg', 1662, 668, 46, c4_T.kg - 0.05, null, { key: 'c4kg' });
}

// ---------------------------------------------------------------------------------------------------------------
//  E — two speed dials (n8)
// ---------------------------------------------------------------------------------------------------------------
function c4_dial(cx, cy, val, t0, lab, key) {
  if (TT < t0) return;
  const p = ev(t0, 0.6), r = 58;
  gline(arcPts(cx, cy, r, Math.PI, TAU, 18), { w: 4.5, key: key + 'a', part: p });
  gline([[cx - r - 6, cy], [cx + r + 6, cy]], { w: 4, key: key + 'b', part: p, second: false });
  for (let i = 0; i <= 4; i++) { const a = Math.PI + i * Math.PI / 4; if (p > i / 5) gline([[cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78], [cx + Math.cos(a) * r, cy + Math.sin(a) * r]], { w: 3, key: key + 't' + i, second: false, amp: 0.5 }); }
  if (p > 0.6) { const a = Math.PI + val * Math.PI; gline([[cx, cy], [cx + Math.cos(a) * r * 0.85, cy + Math.sin(a) * r * 0.85]], { w: 5, key: key + 'n', second: false, amp: 0.4, col: SK.ink });
    ctx.fillStyle = SK.ink; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, TAU); ctx.fill(); }
  labelAt(lab, cx, cy + 70, 50, t0 + 0.4, null, { key: key + 'l' });
}
function c4_regionE() {
  c4_dial(1470, 488, 0.3, c4_T.d1, '×1', 'c4d1');
  forceArrow(1470, 412, 1470, 338, { col: COL.lift, w: 26, head: 28, part: ev(c4_T.d1 + 1.2, 0.4), key: 'c4e1' });
  const swing = 0.3 + 0.38 * EZ.back(seg(TT, c4_T.d2 + 0.2, c4_T.d2 + 0.9)) + 0.02 * Math.sin(TT * 6) * seg(TT, c4_T.d2 + 0.9, c4_T.d2 + 1.2);
  c4_dial(1680, 488, swing, c4_T.d2 - 0.4, '×2', 'c4d2');
  [[1648, 412], [1712, 412], [1648, 330], [1712, 330]].forEach(([x, y], i) =>
    forceArrow(x, y, x, y - 74, { col: COL.lift, w: 26, head: 28, part: ev(c4_T.a4 + i * 0.22, 0.3), key: 'c4e4' + i }));
  labelAt('×2 → ×4', 1575, 205, 60, c4_T.x4 - 0.1, null, { key: 'c4x4' });
}

// ---------------------------------------------------------------------------------------------------------------
//  THE PAGE — every era draws it all, at its own time
// ---------------------------------------------------------------------------------------------------------------
// ---- REGION VISIBILITY: a finished cluster fades out as the camera leaves it (so nothing old is cut at the frame
// edge or sits in the caption band), and everything comes back for the whole-page pull-back at the end.
const c4_back = () => seg(TT, 53.6, 54.6);
const c4_win = (on, off) => Math.min(seg(TT, on, on + 0.6), 1 - seg(TT, off, off + 0.6));
let c4_OFF = null;
function c4_layer(a, f) {
  if (a <= 0.01) return; if (a >= 0.99) return f();
  const main = ctx, cv = main.canvas;
  if (!c4_OFF || c4_OFF.width !== cv.width || c4_OFF.height !== cv.height) { c4_OFF = document.createElement('canvas'); c4_OFF.width = cv.width; c4_OFF.height = cv.height; }
  const g = c4_OFF.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, cv.width, cv.height); g.setTransform(main.getTransform());
  ctx = g; try { f(); } finally { ctx = main; }
  main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.globalAlpha = a; main.drawImage(c4_OFF, 0, 0); main.restore();
}
function c4_page() {
  c4_setWing();
  sketchPage({ grid: 'dots' });
  chTag();
  const bk = c4_back(), vB = Math.max(c4_win(-9, 22.5), c4_win(38.5, 999), bk);
  c4_regionA();
  c4_layer(Math.max(c4_win(-9, 30.0), bk), c4_regionC);
  c4_layer(Math.max(c4_win(-9, 38.5), bk), c4_plan);
  c4_layer(Math.max(c4_win(-9, 44.75), bk), c4_regionE);
  c4_layer(vB, c4_regionB);
  c4_layer(vB, c4_hero);
}
for (const id of IDS) SCENES[id] = c4_page;
