// =====================================================================
//  SCENES — chapter 3 "Cánh hất gió xuống" (owned by the chapter agent). ONE page; every era draws the whole page
//  (c3_page) at its own time, the global camera (bridges.js) travels over it.
//
//  PAGE MAP (world = the 1920×1080 page):
//    A  top-left   b1–b4   car door + window (graphite/ink, x 590–900), a hand out of the window, fingertips LEFT into
//                          the wind; 3 blue flow lines past the hand (computed with the shared flowPts, WING borrowed);
//                          the hand tilts (0 → 0.2 rad) and hops up; green "lift" arrow up; blue arrow down behind it;
//                          "Newton 3".
//    B  top-right  b5–b7   the hand's outline travels/morphs (pencil) into the big wing section at the SAME angle;
//                          chord + wind reference + angle arc, "góc tấn" (the page's ONE highlight); 4 flow lines.
//    C  bottom     b8–b9   small high-wing plane "~1 tấn" with a blue column of air poured down "2,5–5 tấn/giây";
//                          the big airliner beside it with a much wider column, "nặng hơn".
//    b10–b11              whole page, hero puzzled, big "?" → zoom on the wing's upper surface: a blue line hugging the
//                          curve and bending down behind it, the "?" sits on it. Pull back to z = 1.
//  Colour: terracotta = hero only · blue = air · green = lift only · graphite = car, planes, guide lines ·
//  yellow = the "góc tấn" highlight only · red = chTag underline only.
// =====================================================================
TITLES.b1 = 'Cửa sổ ô tô, bàn tay thò ra (ngón tay hướng trái), gió xanh thổi từ trái sang';
TITLES.b2 = 'Bàn tay nghiêng mép trước lên, nảy lên; mũi tên xanh lá nhỏ hướng lên';
TITLES.b3 = 'Dòng khí xanh bị bẻ xuống sau tay; Gió cưỡi dòng khí, bị hất xuống';
TITLES.b4 = 'Cặp mũi tên bằng nhau: xanh dương xuống (gió), xanh lá lên (tay); nhãn "Newton 3"';
TITLES.b5 = 'Camera trượt sang phải: đường viền bàn tay biến thành mặt cắt cánh lớn, cùng góc';
TITLES.b6 = 'Dây cung nét đứt, phương gió, cung góc nhỏ; nhãn "góc tấn" (dạ quang)';
TITLES.b7 = '4 dòng khí (2 trên, 2 dưới) vẽ dần, uốn xuống sau mép sau; Gió cưỡi dòng trên';
TITLES.b8 = 'Máy bay nhỏ cánh trên "~1 tấn", cột gió xanh đổ xuống "2,5–5 tấn/giây"';
TITLES.b9 = 'Máy bay lớn cạnh đó "nặng hơn", cột gió xuống rộng hơn nhiều';
TITLES.b10 = 'Camera khựng, lùi ra cả trang; Gió bối rối, dấu "?" to';
TITLES.b11 = 'Zoom vào mặt trên cánh: dòng khí bám theo mặt cong rồi trút xuống, dấu "?" trên mặt trên; lùi ra';

// ---------------------------------------------------------------------------------------------------------------
//  geometry
// ---------------------------------------------------------------------------------------------------------------
const c3_H = { x: 370, y: 380, L: 280 };                 // the hand (centre, length): chord ±140
const c3_HANG = 0.2;                                      // the hand's final tilt = the wing's angle of attack
Object.assign(WING, { x: 1470, y: 380, c: 540, aoa: c3_HANG });
const c3_WING = { ...WING };
const c3_WING_R = { x: 960, y: 500, c: 900, aoa: c3_HANG };   // b10–b11: ONE big clean wing in the middle of the page
const c3_TA0 = 18.0;                                           // region A (car, hand) rubs out as the camera leaves it
const c3_TB0 = 34.1;                                           // region B (first wing) rubs out as the camera leaves it
const c3_TC0 = 42.55;                                          // region C (planes) rubs out at the riddle
const c3_TR = 42.75;                                           // the riddle wing starts
const c3_RH = [1600, 470];                                     // the hero beside the riddle wing
const c3_fadeA = () => 1 - seg(TT, c3_TA0, c3_TA0 + 0.9);
const c3_fadeB = () => 1 - seg(TT, c3_TB0, c3_TB0 + 0.6);
const c3_fadeC = () => 1 - seg(TT, c3_TC0, c3_TC0 + 0.5);
const c3_HAND_LOC = [[-180, 2], [-176, -12], [-150, -22], [-60, -30], [40, -36], [110, -40], [170, -34], [180, 26], [110, 30], [60, 34], [20, 46], [-20, 44], [-30, 30], [-100, 22], [-168, 16]];
const c3_WIN = { x: 640, y: 262, w: 200, h: 190 };        // the car window opening
const c3_SMALL = [430, 812], c3_BIG = [1300, 742, 0.5];   // region C planes

// borrow the shared flow-line maths for any "wing" (the hand too): set WING, compute, restore
function c3_flow(wing, h, o = {}) { const keep = { ...WING }; Object.assign(WING, wing); const P = flowPts(h, o); Object.assign(WING, keep); return P; }
// n points evenly spaced along a closed outline (for the hand → wing morph)
function c3_resN(P, n) {
  const Q = resample(closeP(P), false, 4), L = pathLen(Q), out = []; let acc = 0, j = 0;
  for (let i = 0; i < n; i++) { const want = L * i / n;
    while (j < Q.length - 2 && acc + dist(Q[j], Q[j + 1]) < want) { acc += dist(Q[j], Q[j + 1]); j++; }
    const d = dist(Q[j], Q[j + 1]) || 1, u = (want - acc) / d; out.push([lerp(Q[j][0], Q[j + 1][0], u), lerp(Q[j][1], Q[j + 1][1], u)]); }
  return out;
}
const c3_frac = (x) => x - Math.floor(x);

// ---------------------------------------------------------------------------------------------------------------
//  A — the car window and the hand
// ---------------------------------------------------------------------------------------------------------------
function c3_handState() {
  const tN = VW('b2', 'nghiêng'), tB = VW('b2', 'bật');
  const ang = c3_HANG * EZ.io(seg(TT, tN - 0.05, tN + 0.9));
  const hop = -34 * EZ.back(seg(TT, tB - 0.1, tB + 0.35));
  const shake = 2.2 * Math.sin(TT * 17) * seg(TT, 0.2, 0.8);      // a little flutter in the wind
  return { x: c3_H.x, y: c3_H.y + hop + shake, ang };
}
function c3_handDown() {     // how hard the hand turns the air down (flow `down`)
  const hs = c3_handState(), base = 0.15 + 0.55 * hs.ang / c3_HANG;
  return base + 0.75 * EZ.io(seg(TT, VW('b3', 'hất') - 0.2, VW('b3', 'xuống') + 0.3));
}
function c3_car() {
  const k = 1 + 1.6 * Math.sin(TT * 11) * seg(TT, 0, 0.5);       // body judder of a running car
  ctx.save(); ctx.translate(0, k);
  // a car seen from the side, front LEFT: slanted windscreen pillar, roof, door, one wheel
  const D = [[586, 452], [668, 212], [884, 206], [906, 250], [906, 600], [586, 600]];
  const WH = [700, 612, 56];
  gfill(D, SK.sheet, { key: 'c3carf' });
  litHatch(D, { key: 'c3carh', gap: 12, a: 0.28 });
  gline(closeP(D), { w: 5, key: 'c3caro' });
  const Wn = [[c3_WIN.x + 44, c3_WIN.y], [c3_WIN.x + c3_WIN.w, c3_WIN.y - 4], [c3_WIN.x + c3_WIN.w + 6, c3_WIN.y + c3_WIN.h], [c3_WIN.x - 20, c3_WIN.y + c3_WIN.h]];
  gfill(Wn, '#e4ddcd', { key: 'c3winf' });
  ctx.save(); gclip(Wn); ghatch(c3_WIN.x - 30, c3_WIN.y, c3_WIN.x + c3_WIN.w + 10, c3_WIN.y + c3_WIN.h, { ang: -0.9, gap: 16, col: SK.graphL, w: 2, a: 0.45, key: 'c3winh' }); ctx.restore();
  gline(closeP(Wn), { w: 4.5, key: 'c3wino' });
  gline([[596, 505], [896, 505]], { w: 3.5, key: 'c3belt', second: false });        // door crease
  gline([[790, 540], [850, 540]], { w: 6, key: 'c3dh', second: false });             // door handle
  // the wheel (arch cut into the sill, tyre spinning)
  const arch = arcPts(WH[0], WH[1], WH[2] + 12, Math.PI, TAU, 16);
  gfill([...arch], SK.paper, { key: 'c3archf', off: [0, 0] });
  const tyre = loopPts(WH[0], WH[1], WH[2], WH[2], 0.04);
  gfill(tyre, '#4a443e', { key: 'c3tyf', a: 0.9 });
  gline(tyre, { w: 4.5, key: 'c3tyo' });
  gline(loopPts(WH[0], WH[1], 22, 22, 0.05), { w: 3.5, key: 'c3hub', col: SK.sheet, second: false });
  for (let i = 0; i < 3; i++) { const a = -TT * 9 + i * TAU / 3; gline([[WH[0] + Math.cos(a) * 8, WH[1] + Math.sin(a) * 8], [WH[0] + Math.cos(a) * 20, WH[1] + Math.sin(a) * 20]], { w: 3, key: 'c3sp' + i + 'w', col: SK.sheet, second: false }); }
  gline(arch, { w: 4.5, key: 'c3archo', second: false });
  ctx.restore();
  // speed lines trailing behind the car (it drives LEFT, so the wind comes from the left)
  for (let i = 0; i < 3; i++) { const y = 300 + i * 110, L = 34 + 14 * Math.sin(TT * 6 + i * 2);
    gpencil([[918, y], [918 + L, y]], { w: 3, key: 'c3sp' + i, a: 0.7 }); }
}
function c3_hand() {
  const hs = c3_handState(), t = c3_H.L / 360;
  // the forearm: from the sleeve's end into the window
  const S = xform([[270 * t, -48 * t], [270 * t, 40 * t]], hs.x, hs.y, hs.ang);
  const A = [c3_WIN.x + 26, c3_WIN.y + 96], Bp = [c3_WIN.x + 26, c3_WIN.y + 162];
  const ARM = [S[0], A, Bp, S[1]];
  gfill(ARM, COL.metal, { key: 'c3armf' });
  gline([S[0], A], { w: 5, key: 'c3arm1' }); gline([S[1], Bp], { w: 5, key: 'c3arm2' });
  handSide(hs.x, hs.y, c3_H.L, hs.ang, { key: 'c3hand', fill: '#efe3cf' });
  return hs;
}
const c3_HFL = [-110, -190, 115];
function c3_handFlows(hs) {
  const fade = 1 - 0.6 * seg(TT, ET('b4') + 0.2, ET('b4') + 0.8) - 0.4 * seg(TT, VW('b5', 'đúng'), VW('b5', 'chỉ') + 0.2);
  if (fade <= 0.01) return;
  const wing = { x: hs.x, y: hs.y, c: c3_H.L, aoa: hs.ang }, dn = c3_handDown();
  alphaDo(fade, () => c3_HFL.forEach((h, i) => {
    const P = c3_flow(wing, h, { x0: 170, x1: 620, down: dn * (h < 0 ? 1 : 0.9) });
    gline(P, { w: 5, col: COL.air, key: 'c3hf' + i, part: ev(0.25 + i * 0.25, 1.1), a: 0.9, amp: 1.2 });
    if (TT > 1.3 + i * 0.25) flowChevron(P, c3_frac(TT * 0.38 + i * 0.37), { key: 'c3hc' + i, s: 20 });
  }));
}
function c3_newton(hs) {
  // b2: a small green lift arrow pops up on "đẩy" (it stays and becomes the "tay lên" arrow of b4)
  const tD = VW('b2', 'đẩy') - 0.1, gk = EZ.o3(ev(tD, 0.5));
  if (gk > 0) { const x = hs.x - 20, y0 = hs.y - 52; forceArrow(x, y0, x, y0 - 135, { col: COL.lift, w: 38, part: gk, key: 'c3gup' }); }
  // b4: the equal blue arrow DOWN behind the hand on "đẩy gió xuống"
  const tW = VW('b4', 'đẩy') - 0.1, bk = EZ.o3(ev(tW, 0.5));
  if (bk > 0) { const x = 575, y0 = hs.y + 62; forceArrow(x, y0, x, y0 + 135, { col: COL.air, w: 38, part: bk, key: 'c3bdn' }); }
  labelAt('Newton 3', 300, 548, 54, VW('b4', 'định') - 0.05, null, { d: 0.55 });
}

// ---------------------------------------------------------------------------------------------------------------
//  B — the wing section
// ---------------------------------------------------------------------------------------------------------------
const c3_T_MO0 = () => VW('b5', 'cánh') + 0.1, c3_T_MO1 = () => VW('b5', 'khổng') - 0.3;
function c3_morph() {
  const t0 = c3_T_MO0(), t1 = c3_T_MO1(); if (TT < t0 || TT > t1 + 0.9) return;
  const u = EZ.io(seg(TT, t0, t1)), t = c3_H.L / 360, hs = c3_handState();
  const A = c3_resN(xform(c3_HAND_LOC.map(([a, b]) => [a * t, b * t]), hs.x, hs.y, hs.ang), 64);
  const Bp = c3_resN(airfoilPts(), 64);
  const P = A.map((p, i) => [lerp(p[0], Bp[i][0], u), lerp(p[1], Bp[i][1], u) - 70 * Math.sin(Math.PI * u)]);
  alphaDo(1 - seg(TT, t1 + 0.3, t1 + 0.9), () => gpencil(closeP(P), { w: 3.5, key: 'c3mo', a: 0.9 }));
}
function c3_wing() {
  const tI = c3_T_MO1() - 0.1; if (TT < tI) return null;
  return airfoil({ part: ev(tI, 0.9), key: 'c3foil' });
}
function c3_angle() {
  const LE = foilLE(), ca = Math.cos(WING.aoa), sa = Math.sin(WING.aoa), TE = foilTE();
  const tC = VW('b6', 'chếch', 1) - 0.1, tW = VW('b6', 'luồng') - 0.1, tG = VW('b6', 'góc', 1) - 0.1;
  if (TT < tC) return;
  const ext = [LE[0] - 220 * ca, LE[1] - 220 * sa];
  ctx.save(); ctx.setLineDash([14, 11]);
  gpencil([ext, [TE[0] + 40 * ca, TE[1] + 40 * sa]], { w: 3.2, key: 'c3chord', part: ev(tC, 0.8), a: 0.9 });
  ctx.restore();
  if (TT > tW) arrow([LE[0] - 230, LE[1]], [LE[0] - 18, LE[1]], { col: COL.air, w: 5, part: ev(tW, 0.6), key: 'c3wref', head: 20 });
  if (TT > tG) {
    const R = 200, a0 = Math.PI, a1 = Math.PI + WING.aoa, k = ev(tG, 0.5);
    const Wd = [LE, ...arcPts(LE[0], LE[1], R, a0, lerp(a0, a1, k), 10)];
    alphaDo(0.5, () => { ctx.save(); gclip(Wd); ghatch(LE[0] - R, LE[1] - R * 0.4, LE[0], LE[1] + 4, { ang: 0.9, gap: 9, col: SK.graph, w: 2, a: 0.7, key: 'c3wedge' }); ctx.restore(); });
    gline(arcPts(LE[0], LE[1], R, a0, lerp(a0, a1, k), 10), { w: 5, key: 'c3arc', second: false });
  }
  const tL = VW('b6', 'góc', 2) - 0.1, tT = VW('b6', 'tấn');
  if (TT > tL) {
    const sz = 58, x = LE[0] - 135, y = LE[1] + 92;
    const [x0, x1] = label('góc tấn', x, y, sz, { reveal: ev(tL, 0.5), key: 'c3gt' });
    highlight(x0, x1, y - sz * 0.3, sz * 0.78, ev(tT + 0.1, 0.4), { key: 'c3gth' });
    label('góc tấn', x, y, sz, { reveal: 1, key: 'c3gt' });
  }
}
const c3_WFL = [180, 115, -120, -200];                    // 2 under (written first: "mặt dưới"), 2 over
function c3_wingDown() { return 1 + 0.3 * EZ.io(seg(TT, VW('b7', 'trút') - 0.1, VW('b7', 'xuống') + 0.5)); }
function c3_wingFlows() {
  const tU = VW('b7', 'dưới') - 0.1, tO = VW('b7', 'trên') - 0.1; if (TT < tU) return;
  const dim = 1 - 0.6 * seg(TT, VW('b10', 'vẫn'), VW('b10', 'vẫn') + 0.5);
  const dn = c3_wingDown();
  alphaDo(dim, () => c3_WFL.forEach((h, i) => {
    const t0 = h > 0 ? tU + (i ? 0.25 : 0) : tO + (i === 3 ? 0.25 : 0);
    if (TT < t0) return;
    const P = flowPts(h, { x0: 960, x1: 1830, down: dn });
    gline(P, { w: 5, col: COL.air, key: 'c3wf' + i, part: ev(t0, 1.1), a: 0.9, amp: 1.2 });
    const tc = VW('b7', 'bẻ') - 0.2;
    if (TT > tc && TT < VW('b11', 'mặt') + 0.3) flowChevron(P, c3_frac((TT - tc) * 0.3 + i * 0.29), { key: 'c3wc' + i, s: 20 });
  }));
  // "mặt dưới" / "mặt trên": the two surfaces of the wing glow blue for a beat
  const P = airfoilPts(), U = P.slice(0, 41), L = P.slice(40);
  const gU = Math.sin(Math.PI * seg(TT, VW('b7', 'trên') - 0.1, VW('b7', 'trên') + 1.4));
  const gL = Math.sin(Math.PI * seg(TT, VW('b7', 'dưới') - 0.1, VW('b7', 'dưới') + 1.4));
  if (gL > 0) gline(L, { w: 10, col: COL.air, key: 'c3sl', a: 0.55 * gL, second: false });
  if (gU > 0) gline(U, { w: 10, col: COL.air, key: 'c3su', a: 0.55 * gU, second: false });
}

// ---------------------------------------------------------------------------------------------------------------
//  C — small plane and big plane, each with its column of air poured down
// ---------------------------------------------------------------------------------------------------------------
function c3_cessna(x, y, s, o = {}) {
  const key = 'c3ce', part = o.part ?? 1, P = (L) => L.map(([a, b]) => [x + a * s, y + b * s]);
  const BODY = P([[-140, -4], [-122, -30], [-62, -40], [40, -30], [150, -22], [152, -6], [40, 10], [-60, 18], [-124, 14]]);
  const FIN = P([[108, -24], [130, -78], [158, -78], [152, -20]]);
  const WG = P([[-96, -52], [52, -50], [52, -40], [-96, -42]]);
  if (part >= 1) { gfill(FIN, SK.sheet, { key: key + 'ff' }); gfill(BODY, SK.sheet, { key: key + 'bf' }); litHatch(BODY, { key: key + 'bh', gap: 10, a: 0.3 }); gfill(WG, SK.sheet, { key: key + 'wf' }); }
  gline(closeP(FIN), { w: 4.5, key: key + 'fo', part });
  gline(closeP(BODY), { w: 4.5, key: key + 'bo', part });
  gline(closeP(WG), { w: 4.5, key: key + 'wo', part });
  gline(P([[-30, -42], [-46, 6]]), { w: 3.5, key: key + 'st', part, second: false });                // wing strut
  gline(P([[-96, -32], [-66, -36], [-58, -12], [-104, -10]]), { w: 3.5, key: key + 'win', part });    // cabin window
  for (const [gx, gy] of [[-86, 18], [-10, 14]]) {
    gline(P([[gx, gy], [gx - 4, gy + 22]]), { w: 3.5, key: key + 'gl' + gx, part, second: false });
    const Wl = loopPts(x + (gx - 4) * s, y + (gy + 30) * s, 10 * s, 10 * s, 0.05); if (part >= 1) gfill(Wl, SK.ink, { key: key + 'gw' + gx, a: 0.85 });
    gline(Wl, { w: 3.5, key: key + 'gwo' + gx, part });
  }
  const pr = 46 * Math.abs(Math.sin(TT * 23)) + 8;                                                   // the propeller blur
  if (part > 0.6) gline(P([[-146, -10 - pr], [-146, -10 + pr]]), { w: 4, key: key + 'pr', second: false });
}
// a column of air poured down below a wing: a pale blue band + blue arrows sliding down it (clipped)
function c3_column(cx, y0, y1, w0, w1, k, key, o = {}) {
  if (k <= 0) return;
  const yb = lerp(y0, y1, EZ.o3(k));
  const Z = [[cx - w0 / 2, y0], [cx + w0 / 2, y0], [cx + w0 / 2 + (w1 - w0) / 2 * k, yb], [cx - w0 / 2 - (w1 - w0) / 2 * k, yb]];
  gfill(Z, COL.airL, { key: key + 'z', a: 0.35 });
  scribbleFill(Z, COL.airL, { key: key + 'zs', gap: 18, w: 4, base: 0.2, a: 0.55 });
  ctx.save(); gclip(Z);
  const n = o.n ?? 1, aw = o.aw ?? 40, L = o.L ?? 90, sp = (y1 - y0) * 0.62;
  for (let i = 0; i < n; i++) {
    const ax = cx + (n > 1 ? (i - (n - 1) / 2) * (w0 * 0.62 / (n - 1)) : 0);
    for (let j = 0; j < 2; j++) { const yy = y0 - L + c3_frac(TT * 0.55 + j * 0.5 + i * 0.27) * (sp + L);
      forceArrow(ax, yy, ax, yy + L, { col: COL.air, w: aw * (i === (n - 1) / 2 ? 1 : 0.7), key: key + 'a' + i + j }); }
  }
  ctx.restore();
}
function c3_regionC() {
  // b8: the small plane
  const tS = VW('b8', 'nhỏ') - 0.25;
  if (TT > tS) {
    const bob = 4 * Math.sin(TT * 2.1);
    c3_cessna(c3_SMALL[0], c3_SMALL[1] + bob, 1.2, { part: ev(tS, 0.8) });
    labelAt('~1 tấn', 720, 770, 56, VW('b8', 'một') - 0.05, null, { d: 0.45 });
    c3_column(c3_SMALL[0] + 20, c3_SMALL[1] + 50, 955, 130, 180, ev(VW('b8', 'hất') - 0.1, 0.9), 'c3c1', { n: 1, aw: 40, L: 80 });
    labelAt('2,5–5 tấn/giây', 780, 905, 52, VW('b8', 'vài') - 0.05, null, { d: 0.6 });
  }
  // b9: the big plane, and a far wider column
  const tB = VW('b9', 'máy') - 0.15;
  if (TT > tB) {
    const [x, y, s] = c3_BIG, bob = 3 * Math.sin(TT * 1.7 + 1);
    planeSide(x, y + bob, s, { gear: 0, part: ev(tB, 0.8), key: 'c3big' });
    labelAt('nặng hơn', 975, 720, 56, VW('b9', 'nặng') - 0.05, null, { d: 0.45 });
    const wx = planePt(20, 40, x, y, s)[0];
    const grow = ev(VW('b9', 'khối') - 0.1, 1.0), more = EZ.o3(ev(VW('b9', 'lớn', 1) - 0.4, 0.6));
    c3_column(wx + 10, y + 50, 955, 260 + 80 * more, 420 + 80 * more, grow, 'c3c2', { n: 3, aw: 70, L: 100 });
  }
}

// ---------------------------------------------------------------------------------------------------------------
//  the hero (Gió): rides the hand's flow (b3), hops to the wing (b5), rides the wing's flow (b7), wonders (b10–b11)
// ---------------------------------------------------------------------------------------------------------------
const c3_HR = 38;
function c3_onLine(P, x) { for (let i = 1; i < P.length; i++) if (P[i][0] >= x) { const u = (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0] || 1); return lerp(P[i - 1][1], P[i][1], u); } return P[P.length - 1][1]; }
function c3_heroDraw() {
  const tIn = ET('b3') + 0.1; if (TT < tIn) return;
  const r = c3_HR, hs = c3_handState();
  const handP = c3_flow({ x: hs.x, y: hs.y, c: c3_H.L, aoa: hs.ang }, c3_HFL[0], { x0: 170, x1: 620, down: c3_handDown() });
  const wingP = flowPts(c3_WFL[2], { x0: 960, x1: 1830, down: c3_wingDown() });
  const tR0 = tIn + 0.15, tR1 = VW('b3', 'xuống') + 0.3;                  // ride 1
  const tJ0 = VW('b5', 'máy') + 0.2, tJ1 = VW('b5', 'chỉ') + 0.4;          // hop to the wing
  const tK0 = VW('b7', 'bẻ') - 0.5, tK1 = VW('b7', 'cánh') + 0.2;          // ride 2 (over the wing)
  const W1 = [530, c3_onLine(handP, 530) - r * 0.9], WAIT = [1080, 196];
  const xr2 = (t) => lerp(960, 1745, EZ.io(seg(t, tK0 + 0.35, tK1)));
  let x, y, mood = 'calm', look = [0.4, 0.2], wind = 0, dir = 0, rot = 0;
  if (TT < tR1) { const u = seg(TT, tR0, tR1), xx = lerp(185, 530, u * (0.6 + 0.4 * u)); x = xx; y = c3_onLine(handP, xx) - r * 0.9; wind = u < 1 ? 1 : 0; dir = 0.15 + 0.4 * seg(TT, VW('b3', 'hất'), tR1);
    mood = TT > VW('b3', 'hất') ? 'wow' : 'happy'; look = [1, 0.6]; }
  else if (TT < tJ0) { x = W1[0]; y = c3_onLine(handP, 530) - r * 0.9 - Math.abs(Math.sin(TT * 2.6)) * 5;
    mood = TT < VW('b4', 'bạn') ? 'wow' : TT > VW('b4', 'đó') ? 'happy' : 'calm'; look = TT < VW('b4', 'thì') ? [-0.2, 0.9] : [-0.9, -0.6]; }
  else if (TT < tJ1) { const u = EZ.io(seg(TT, tJ0, tJ1)); x = lerp(W1[0], WAIT[0], u); y = lerp(W1[1], WAIT[1], u) - 170 * Math.sin(Math.PI * u); wind = 1; dir = Math.atan2(WAIT[1] - W1[1], WAIT[0] - W1[0]) - 1.2 * Math.cos(Math.PI * u); mood = 'happy'; look = [1, -0.2]; rot = 0.25 * Math.sin(Math.PI * u); }
  else if (TT < tK0) { x = WAIT[0]; y = WAIT[1] - Math.abs(Math.sin(TT * 2.4)) * 5; look = TT > VW('b6', 'góc', 1) - 0.2 ? [0.6, 0.9] : [1, 0.5];
    mood = TT > VW('b6', 'tấn') && TT < VW('b6', 'tấn') + 1.4 ? 'happy' : 'calm'; }
  else if (TT < tK0 + 0.35) { const u = EZ.io(seg(TT, tK0, tK0 + 0.35)), yy = c3_onLine(wingP, 960) - r * 0.9; x = lerp(WAIT[0], 960, u); y = lerp(WAIT[1], yy, u) - 40 * Math.sin(Math.PI * u); look = [1, 0.5]; }
  else if (TT < tK1) { const xx = xr2(TT); x = xx; y = c3_onLine(wingP, xx) - r * 0.9; wind = 1; dir = TT > VW('b7', 'trút') ? 0.45 : 0.05; mood = TT > VW('b7', 'trút') ? 'wow' : 'happy'; look = [1, 0.5]; }
  else if (TT < c3_TR) { x = 1745; y = c3_onLine(wingP, 1745) - r * 0.9 - Math.abs(Math.sin(TT * 2.2)) * 4; look = [-0.8, 0.6]; }
  else { x = c3_RH[0]; y = c3_RH[1] - Math.abs(Math.sin(TT * 2.2)) * 4;
    const tP = VW('b10', 'vẫn') - 0.2;
    mood = TT > tP ? 'puzzled' : 'calm'; look = TT > VW('b11', 'mặt') ? [-1, 0.3] : [-0.6, -0.8]; }
  const pop = TT < c3_TR ? 1 - seg(TT, c3_TB0, c3_TB0 + 0.5) : EZ.back(seg(TT, c3_TR + 0.4, c3_TR + 0.8));
  if (pop <= 0.01) return;
  if (TT >= c3_TR) { heroAir(x, y, r * pop, { key: 'c3hero', mood, look, arms: TT > VW('b10', 'câu') - 0.2 && TT < VW('b11', 'sao') ? [0.9 + 0.1 * Math.sin(TT * 3), null] : null }); return; }
  alphaDo(pop, () => heroAir(x, y, r, { key: 'c3hero', mood, look, wind, dir, rot }));
  return;
  heroAir(x, y, r, { key: 'c3hero', mood, look, wind, dir, rot, arms: TT > VW('b10', 'câu') - 0.2 && TT < VW('b11', 'sao') ? [0.9 + 0.1 * Math.sin(TT * 3), null] : null });
}

// ---------------------------------------------------------------------------------------------------------------
//  b10–b11: the riddle — big "?", then the blue line hugging the upper surface and bending down behind it
// ---------------------------------------------------------------------------------------------------------------
function c3_hugPts() {
  const P = airfoilPts(), U = P.slice(0, 41), out = [];
  for (let i = 0; i < U.length; i++) { const a = U[Math.max(0, i - 1)], b = U[Math.min(U.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], m = Math.hypot(dx, dy) || 1;
    out.push([U[i][0] + dy / m * 28, U[i][1] - dx / m * 28]); }
  const s = out[0], e = out[out.length - 1], pre = [[s[0] - 230, s[1] + 14], [s[0] - 110, s[1] + 8]];
  const k = 1 + 0.25 * EZ.io(seg(TT, VW('b11', 'kéo') - 0.1, VW('b11', 'xuống') + 0.4));
  const post = []; for (let j = 1; j <= 6; j++) { const u = j / 6; post.push([e[0] + 120 * u, e[1] + (22 * u + 60 * u * u) * k]); }
  return [...pre, ...out.slice(3), ...post];
}
function c3_riddle() {
  if (TT < c3_TR) return;
  airfoil({ part: ev(c3_TR + 0.2, 1.0), key: 'c3foilR' });
  const tQ = VW('b10', 'câu') - 0.15; if (TT < tQ) return;
  // the hugging line (b11)
  const tH = VW('b11', 'mặt') - 0.05;
  if (TT > tH) {
    const H = c3_hugPts(), k = ev(tH, 1.6);
    const Q = gline(H, { w: 7.5, col: COL.airD, key: 'c3hug', part: k, amp: 0.9 });
    if (k >= 1 && Q) { const e = Q[Q.length - 1], d = Q[Q.length - 3], an = Math.atan2(e[1] - d[1], e[0] - d[0]);
      for (const sg of [-1, 1]) gline([e, [e[0] - Math.cos(an + sg * 0.5) * 26, e[1] - Math.sin(an + sg * 0.5) * 26]], { w: 7, col: COL.airD, key: 'c3hugh' + sg, second: false }); }
    if (TT > VW('b11', 'sao') - 0.1) flowChevron(H, c3_frac((TT - VW('b11', 'sao')) * 0.45), { key: 'c3hugc', s: 22, col: COL.airD });
  }
  // the big "?" (b10) flies onto the upper surface (b11)
  const fly = EZ.io(seg(TT, VW('b11', 'mặt') + 0.1, VW('b11', 'cánh') + 0.5));
  const x = lerp(960, 900, fly), y = lerp(250, 330, fly), sz = lerp(150, 96, fly) * (1 + 0.04 * Math.sin(TT * 3.2));
  handLetter('?', x, y, sz, { face: 'hand', key: 'c3q', reveal: ev(tQ, 0.35), col: SK.ink });
}

// ---------------------------------------------------------------------------------------------------------------
//  THE PAGE — every era draws it all, at its own time
// ---------------------------------------------------------------------------------------------------------------
function c3_page() {
  Object.assign(WING, TT < c3_TR ? c3_WING : c3_WING_R);
  sketchPage({ grid: 'dots' });
  chTag();
  const hs = c3_handState();
  alphaDo(c3_fadeA(), () => { c3_car(); c3_hand(); c3_handFlows(hs); c3_newton(hs); });
  if (TT < c3_TC0 + 0.5) alphaDo(c3_fadeC(), c3_regionC);
  if (TT < c3_TB0 + 0.6) alphaDo(c3_fadeB(), () => { c3_angle(); c3_wing(); c3_wingFlows(); });
  c3_morph();
  c3_riddle();
  c3_heroDraw();
  Object.assign(WING, c3_WING);
}
for (const id of IDS) SCENES[id] = c3_page;
