// =====================================================================
//  SCENES — chapter 2 "Ai cũng nghĩ thế" (owned by the chapter agent). ONE page; every era draws the whole page
//  (c2_page) at its own time, the global camera (bridges.js) travels over it.
//
//  PAGE MAP (world = the 1920×1080 page):
//    bubble 1   top-left   (530, 270)   m1   "phản chiếu / biển?": mini sea + ink arrow curving UP to a mini sky;
//                                       crossed out in RED on m3 "y như thế" (the page's one red mark)
//    beach      bottom-left x 170–880   m2   sky / sea / sand, small sun top-right; Bé stands on the sand (330, 868)
//                                       m4   a BLUE arrow from the sky DOWN to the sea, "ngược lại!"
//    desert     bottom-right x 1010–1740 m3  dunes, cactus, sun, sky coloured blue, "cách biển ~1.000 km";
//                                       rubbed out by the eraser at the start of m6
//    bubble 2   top-right  (1385, 270)  m5   2 dust grains + 2 droplets, "bụi? / hơi nước?"
//    frame C    x 1040–1400 y 470–790   m6   a small blue sky; dust is added (5 grains) and it goes hazy white;
//                                       "càng bụi → càng trắng"
//    lens                               m7   a magnifier sweeps over frame C (magnified for real: a big grain),
//                                            then slides off onto clean paper (1600, 590); Bé puzzled "?"
//                                       m8   3 gas molecules jiggle in the lens, "ni-tơ", "ô-xi"; "không khí"
//                                            (the page's ONE highlight); Bé breathes in. Pull back to z = 1.
//  Colour: terracotta = Bé only · blue = sky / sea / the reflected-light arrow · yellow = suns + the one highlight ·
//  graphite = dust, droplets, molecules, dunes · red = chTag underline + the cross on bubble 1.
// =====================================================================
TITLES.m1 = 'Bé + bong bóng nghĩ: biển xanh, mũi tên cong từ biển lên trời, "phản chiếu biển?"';
TITLES.m2 = 'Bãi biển vẽ quanh Bé (cát, biển, trời xanh, Mặt Trời nhỏ); Bé gật gù; "xanh = xanh"';
TITLES.m3 = 'Camera trượt phải: sa mạc (đồi cát, xương rồng), trời vẫn tô xanh, "cách biển ~1.000 km"; lùi ra, gạch chéo đỏ bong bóng 1';
TITLES.m4 = 'Quay về bãi biển: mũi tên lam từ trời xuống mặt biển, "ngược lại!"; mặt biển sáng lên';
TITLES.m5 = 'Bong bóng nghĩ thứ hai (trên phải): hạt bụi + giọt nước, "bụi? hơi nước?"';
TITLES.m6 = 'Gôm sa mạc; khung trời nhỏ: thêm bụi, trời nhạt dần sang trắng đục; "càng bụi → càng trắng"';
TITLES.m7 = 'Kính lúp quét qua khung trời: hạt bụi to trong lúp; trượt ra giấy trống; lùi ra, Bé bối rối "?"';
TITLES.m8 = 'Trong kính lúp: 3 phân tử khí rung, "ni-tơ", "ô-xi", "không khí" (dạ quang); Bé hít vào; lùi ra cả trang';

// ---------------------------------------------------------------------------------------------------------------
//  geometry + times
// ---------------------------------------------------------------------------------------------------------------
const c2_A = { x0: 170, x1: 880, y0: 440, hz: 700, sand: 790, y1: 900 };          // the beach panel
const c2_D = { x0: 1010, x1: 1740, y0: 440, y1: 900 };                             // the desert panel
const c2_C = { x0: 1040, x1: 1400, y0: 470, y1: 790 };                             // frame C (the dusty sky)
const c2_HERO = [330, 868, 62];
const c2_B1 = [530, 270, 380, 135], c2_B2 = [1385, 270, 370, 135];
const c2_LR = 165;                                                                  // lens radius
const c2_TER = () => ET('m4') + 0.1;                                                // the desert is rubbed out (m4 start)
const c2_TW1 = () => ET('m5') + 0.1;                                                // bubble 1 + the beach are rubbed out (m5)
const c2_TW2 = () => ET('m6') + 0.1;                                                // bubble 2 is rubbed out (m6 "Nhưng")
// draw fn clipped to what the eraser has not yet passed (a wipe from box x0 → x1 over [t0, t0 + d]), eraser riding the edge
function c2_wipeDo(t0, d, [x0, y0, x1, y1], fn) {
  const u = seg(TT, t0, t0 + d); if (u >= 1) return;
  if (u <= 0) { fn(); return; }
  const xw = lerp(x0 - 30, x1 + 30, u);
  ctx.save(); ctx.beginPath(); ctx.rect(xw, y0 - 60, x1 - xw + 160, y1 - y0 + 120); ctx.clip(); fn(); ctx.restore();
  const ym = (y0 + y1) / 2, A = (y1 - y0) / 2 - 50;
  eraserTool(xw, ym + A * Math.sin(u * Math.PI * 7), -0.5, 0.9);
}
const c2_fadeD = () => 1 - seg(TT, c2_TER() + 0.15, c2_TER() + 0.9);

// a thought bubble: a scalloped loop (cusps point inwards), paper-filled
function c2_bubbleP(cx, cy, rx, ry, n = 13) {
  const P = [], N = 160;
  for (let i = 0; i <= N; i++) { const a = -2.0 + i / N * TAU * 1.03, k = 1 + 0.075 * Math.abs(Math.sin(n * a / 2)); P.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  return P;
}
function c2_bubble(B, part, key, tail) {
  if (part <= 0) return;
  const [cx, cy, rx, ry] = B, P = c2_bubbleP(cx, cy, rx, ry);
  alphaDo(seg(part, 0.15, 0.6), () => gfill(P, SK.sheet, { key: key + 'f', a: 0.96 }));
  gline(P, { w: 4.5, key: key + 'o', part: seg(part, 0, 0.8) });
  tail.forEach(([x, y, r], i) => { const k = seg(part, 0.55 + i * 0.12, 0.75 + i * 0.12); if (k <= 0) return;
    const L = loopPts(x, y, r * EZ.back(k), r * EZ.back(k) * 0.9, 0.06);
    gfill(L, SK.sheet, { key: key + 'tf' + i }); gline(L, { w: 3.5, key: key + 'to' + i, second: false }); });
}
// a water droplet (graphite teardrop, tip up)
function c2_drop(x, y, r, key, part = 1) {
  if (part <= 0) return; const P = [], s = EZ.back(part);
  for (let i = 0; i <= 28; i++) { const t = i / 28 * TAU; P.push([x + r * s * Math.sin(t) * Math.sin(t / 2) * 1.1, y - r * s * Math.cos(t) * 1.35]); }
  gfill(P, SK.graphL, { key: key + 'f', a: 0.45 }); gline(P, { w: 3, key: key + 'o', second: false });
  gline(arcPts(x - r * 0.25 * s, y + r * 0.35 * s, r * 0.45 * s, Math.PI * 1.1, Math.PI * 1.5, 6), { w: 2.5, key: key + 'g', col: SK.sheet, second: false });
}
// labelAt that respects the surrounding alphaDo (handLetter sets globalAlpha itself, so pass it through)
function c2_labelAt(str, x, y, size, t0, t1, o = {}) {
  if (TT < t0) return; const a = ctx.globalAlpha * (o.a ?? 1); if (a <= 0.005) return;
  handLetter(str, x, y, size, { face: 'hand', key: o.key ?? ('lb' + str), reveal: ev(t0, o.d ?? 0.4), a });
}
// a sky box coloured blue with a write-on scribble
function c2_skyBox(P, k, key) {
  if (k <= 0) return;
  gfill(P, COL.blueL, { key: key + 'f', a: 0.35 * clamp(k * 2) });
  scribbleFill(P, COL.blueL, { key: key + 's', gap: 22, w: 7, base: 0.3, part: k });
}

// ---------------------------------------------------------------------------------------------------------------
//  bubble 1 — "phản chiếu biển?" (m1), crossed out in red (m3)
// ---------------------------------------------------------------------------------------------------------------
function c2_bubble1() {
  c2_bubble(c2_B1, 1, 'c2b1', [[420, 428, 20], [388, 525, 15], [366, 612, 11]]);
  // mini sky (blue) up top, mini sea (waves) below
  const tS = VW('m1', 'trời') - 0.05, tW = VW('m1', 'biển') - 0.6, tA = VW('m1', 'phản') - 0.05;
  if (TT > tS) { const sk = loopPts(415, 222, 105, 42, 0.02);
    alphaDo(ev(tS, 0.3), () => gfill(sk, COL.blueL, { key: 'c2m1sf', a: 0.4 }));
    scribbleFill(sk, COL.blueL, { key: 'c2m1ss', gap: 16, w: 6, base: 0.25, part: ev(tS, 0.7) });
    gpencil(sk, { key: 'c2m1so', part: ev(tS, 0.5), a: 0.6 }); }
  const tSea = Math.min(tW, VW('m1', 'màu') - 0.1);
  for (let i = 0; i < 2; i++) { if (TT < tSea + i * 0.2) continue;
    waveLine(318, 520, 312 + i * 28, 70, 8, i ? COL.blueL : COL.blue, { part: ev(tSea + i * 0.2, 0.5), phase: TT * 40, w: 6, key: 'c2m1w' + i }); }
  // the "reflection" arrow: from the sea curving UP to the sky
  if (TT > tA) arrow([345, 300], [470, 238], { bend: [-20, -50], w: 5, part: ev(tA, 0.6), key: 'c2m1ar', head: 18 });
  const tL = VW('m1', 'chiếu') - 0.05;
  c2_labelAt('phản chiếu', 700, 258, 54, tL, null, { d: 0.5, key: 'c2l1a' });
  c2_labelAt('biển?', 700, 326, 54, VW('m1', 'biển') - 0.05, null, { d: 0.35, key: 'c2l1b' });
  // the red cross (m3 "y như thế")
  const tX = VW('m3', 'y') - 0.1;
  if (TT > tX) {
    gline([[215, 165], [845, 385]], { w: 9, col: SK.red, key: 'c2x1', part: ev(tX, 0.3), second: false, amp: 1.2 });
    gline([[225, 390], [835, 160]], { w: 9, col: SK.red, key: 'c2x2', part: ev(tX + 0.28, 0.3), second: false, amp: 1.2 });
  }
}

// ---------------------------------------------------------------------------------------------------------------
//  the beach (m2), the reversed arrow (m4)
// ---------------------------------------------------------------------------------------------------------------
function c2_beach() {
  const t0 = VW('m2', 'đứng') - 0.1; if (TT < t0) return;
  const { x0, x1, y0, hz, sand, y1 } = c2_A, pk = ev(t0, 0.8);
  const panel = sketchBox(x0, y0, x1 - x0, y1 - y0, 16);
  const tSand = VW('m2', 'bãi') - 0.1, tSky = VW('m2', 'trời') - 0.05, tSea = VW('m2', 'biển', 2) - 0.05;
  // sky
  c2_skyBox(sketchBox(x0, y0, x1 - x0, hz - y0, 16), ev(tSky, 0.8), 'c2Asky');
  // sea: pale wash + scribble, three swells sliding right; on m4 "mặt biển xanh" it deepens
  const sea = [[x0, hz], [x1, hz], [x1, sand], [x0, sand]];
  if (TT > tSea) {
    scribbleFill(sea, COL.seaL, { key: 'c2Asea', gap: 15, w: 6, base: 0.4, part: ev(tSea, 0.7) });
    const deep = seg(TT, VW('m4', 'mặt') - 0.1, VW('m4', 'xanh') + 0.4);
    if (deep > 0) scribbleFill(sea, COL.blueL, { key: 'c2Asea2', gap: 26, w: 7, base: 0.2, part: deep, a: 0.7 });
    for (let i = 0; i < 3; i++) { const yy = hz + 22 + i * 24, dx = ((TT * 26 + i * 110) % 260) - 130;
      gline([[x0 + 330 + dx + i * 90, yy], [x0 + 450 + dx + i * 90, yy + 2]], { w: 4, col: COL.blue, key: 'c2Asw' + i, second: false, a: 0.75 * ev(tSea + 0.2, 0.4) }); }
  }
  // sand
  if (TT > tSand) { const S = [[x0, sand], [x1, sand], [x1, y1], [x0, y1]], k = ev(tSand, 0.5);
    alphaDo(k, () => gfill(S, '#e7d7b4', { key: 'c2Asd', a: 0.95 }));
    gpencil([[x0 + 20, sand + 38], [x0 + 150, sand + 34]], { key: 'c2Asd1', part: k, a: 0.6 });
    gpencil([[x0 + 470, sand + 60], [x0 + 620, sand + 56]], { key: 'c2Asd2', part: k, a: 0.6 }); }
  gline(panel, { w: 4.5, key: 'c2Apo', part: pk });
  gline([[x0, hz], [x1, hz]], { w: 4, key: 'c2Ahz', part: ev(t0 + 0.3, 0.5) });
  gline([[x0, sand], [x1, sand]], { w: 3.5, key: 'c2Asl', part: ev(tSand, 0.5), second: false });
  if (TT > tSky) drawSun(790, 520, 40, { part: ev(tSky + 0.1, 0.7), key: 'c2Asun' });
  c2_labelAt('xanh = xanh', 690, 866, 50, VW('m2', 'cũng', 2) - 0.1, null, { d: 0.5, key: 'c2l2' });
  // m4: the true arrow — from the sky DOWN to the sea
  const tR = VW('m4', 'phản') - 0.1;
  if (TT > tR) arrow([640, 520], [665, 748], { bend: [70, 0], col: COL.blue, w: 7, part: ev(tR, 0.7), key: 'c2m4ar', head: 22 });
  c2_labelAt('ngược lại!', 515, 600, 54, VW('m4', 'ngược') - 0.05, null, { d: 0.45, key: 'c2l4' });
}

// ---------------------------------------------------------------------------------------------------------------
//  the desert (m3), rubbed out at m6
// ---------------------------------------------------------------------------------------------------------------
function c2_desert() {
  const t0 = VW('m3', 'giữa') - 0.15; if (TT < t0) return;
  const { x0, x1, y0, y1 } = c2_D, panel = sketchBox(x0, y0, x1 - x0, y1 - y0, 16);
  const dune = [[x0, 748], [1120, 715], [1250, 700], [1380, 735], [1470, 762], [1580, 722], [1680, 705], [x1, 718]];
  const tDu = VW('m3', 'mạc') - 0.25, tCa = VW('m3', 'cách') + 0.1, tSky = VW('m3', 'trời') - 0.05;
  c2_skyBox(sketchBox(x0, y0, x1 - x0, 720 - y0, 16), ev(tSky, 0.8), 'c2Dsky');
  if (TT > tDu) { const k = ev(tDu, 0.6), G = [...dune, [x1, y1], [x0, y1]];
    alphaDo(k, () => gfill(G, '#e7d7b4', { key: 'c2Ddf', a: 0.95 }));
    alphaDo(k, () => { ctx.save(); gclip(G); ghatch(x0, 700, x1, y1, { ang: -0.5, gap: 16, col: SK.graph, w: 2, a: 0.32, key: 'c2Ddh' }); ctx.restore(); });
    gline(dune, { w: 4, key: 'c2Ddl', part: k });
    gpencil([[1130, 812], [1250, 790], [1380, 822]], { key: 'c2Dd2', part: k, a: 0.7 }); }
  if (TT > tCa) { // a cactus, ink + graphite hatch
    const k = ev(tCa, 0.7), C = [[1548, 800], [1548, 700], [1556, 660], [1574, 652], [1592, 660], [1600, 700], [1600, 800]];
    const AL = [[1548, 740], [1510, 736], [1504, 690]], AR = [[1600, 722], [1636, 718], [1640, 680]];
    alphaDo(k, () => { gfill(C, SK.sheet, { key: 'c2Dcf' }); ctx.save(); gclip(C); ghatch(1540, 640, 1610, 800, { ang: 1.4, gap: 9, col: SK.graph, w: 2, a: 0.45, key: 'c2Dch' }); ctx.restore(); });
    gline(C, { w: 4, key: 'c2Dco', part: k });
    gline(AL, { w: 9, key: 'c2Dca', part: seg(k, 0.4, 1), second: false }); gline(AR, { w: 9, key: 'c2Dcb', part: seg(k, 0.5, 1), second: false }); }
  gline(panel, { w: 4.5, key: 'c2Dpo', part: ev(t0, 0.8) });
  if (TT > tSky - 0.6) drawSun(1660, 520, 38, { part: ev(tSky - 0.6, 0.7), key: 'c2Dsun' });
  c2_labelAt('cách biển ~1.000 km', 1318, 548, 52, VW('m3', 'cách') - 0.05, null, { d: 0.9, key: 'c2l3' });
}

// ---------------------------------------------------------------------------------------------------------------
//  bubble 2 — "bụi? hơi nước?" (m5)
// ---------------------------------------------------------------------------------------------------------------
function c2_bubble2() {
  const t0 = VW('m5', 'bảo') - 0.2; if (TT < t0) return;
  c2_bubble(c2_B2, ev(t0, 0.9), 'c2b2', [[1002, 420, 18], [958, 468, 13]]);
  const tW = VW('m5', 'hơi') - 0.05, tD = VW('m5', 'bụi') - 0.05;
  const bob = (i) => 5 * Math.sin(TT * 1.6 + i * 1.9);
  c2_drop(1195, 205 + bob(0), 22, 'c2dr1', ev(tW, 0.35));
  c2_drop(1285, 300 + bob(1), 19, 'c2dr2', ev(tW + 0.25, 0.35));
  if (TT > tD) { const s0 = EZ.back(ev(tD, 0.3)), s1 = EZ.back(ev(tD + 0.22, 0.3));
    if (s0 > 0) blob(1120, 290 + bob(2), 24 * s0, { key: 'c2bd1' });
    if (s1 > 0) blob(1300, 200 + bob(3), 20 * s1, { key: 'c2bd2' }); }
  c2_labelAt('bụi?', 1565, 248, 56, tD, null, { d: 0.3, key: 'c2l5a' });
  c2_labelAt('hơi nước?', 1565, 318, 56, tW, null, { d: 0.45, key: 'c2l5b' });
}

// ---------------------------------------------------------------------------------------------------------------
//  frame C — a small sky that goes hazy white as dust is added (m6)
// ---------------------------------------------------------------------------------------------------------------
const c2_DUST = [[1110, 560, 20], [1240, 525, 18], [1320, 650, 22], [1160, 705, 19], [1265, 735, 18]];
const c2_tC = () => VW('m6', 'nhiều') - 0.9;
function c2_haze() { return EZ.io(seg(TT, VW('m6', 'trời') - 0.1, VW('m6', 'trắng') + 0.4)); }
function c2_frameCInner(pk) {
  const { x0, x1, y0, y1 } = c2_C, box = sketchBox(x0, y0, x1 - x0, y1 - y0, 12);
  c2_skyBox(box, pk, 'c2Csky');
  const hz = c2_haze();
  drawSun(1345, 525, 28, { part: pk, key: 'c2Csun', rays: 1 - hz * 0.8 });
  if (hz > 0) { gfill(box, '#eceae4', { key: 'c2Chz', a: 0.82 * hz, off: [0, 0] });
    scribbleFill(box, '#d8d4cc', { key: 'c2Chs', gap: 26, w: 8, base: 0, part: hz, a: 0.6 * hz, ang: 0.5 }); }
  const tD = VW('m6', 'nhiều') - 0.1;
  c2_DUST.forEach(([x, y, r], i) => { const s = EZ.back(ev(tD + i * 0.32, 0.3)); if (s <= 0) return;
    blob(x + 10 * Math.sin(TT * 0.7 + i * 2.1), y + 7 * Math.sin(TT * 0.9 + i), r * s, { key: 'c2Cd' + i }); });
  gline(box, { w: 4.5, key: 'c2Cpo', part: pk });
}
function c2_frameC() {
  const t0 = c2_tC(); if (TT < t0) return;
  c2_frameCInner(ev(t0, 0.7));
  c2_labelAt('càng bụi → càng trắng', 1195, 872, 50, VW('m6', 'đục') - 0.1, null, { d: 0.9, key: 'c2l6' });
}

// ---------------------------------------------------------------------------------------------------------------
//  the magnifier (m7–m8)
// ---------------------------------------------------------------------------------------------------------------
function c2_lensPos() {
  const tA = VW('m7', 'thủ') - 0.2, tB = VW('m7', 'nhiều') + 0.1, tK = VW('m7', 'khắp') - 0.9, tK1 = VW('m7', 'nơi') + 0.3;
  const P0 = [1110, 565], P1 = [1315, 648], P2 = [1600, 590];
  const u = EZ.io(seg(TT, tA + 0.4, tB)), v = EZ.io(seg(TT, tK, tK1));
  let x = lerp(P0[0], P1[0], u), y = lerp(P0[1], P1[1], u) - 20 * Math.sin(Math.PI * u);
  x = lerp(x, P2[0], v); y = lerp(y, P2[1], v) - 40 * Math.sin(Math.PI * v);
  const dr = seg(TT, tK1, tK1 + 0.4);                                   // a slow float once it rests
  return [x + dr * 6 * Math.sin(TT * 0.8), y + dr * 5 * Math.sin(TT * 1.1)];
}
function c2_lens() {
  const t0 = VW('m7', 'thủ') - 0.3; if (TT < t0) return;
  const k = ev(t0, 0.6), [x, y] = c2_lensPos(), r = c2_LR;
  const ring = loopPts(x, y, r, r, 0.04);
  // handle (down-right)
  const a = 0.78, h0 = [x + Math.cos(a) * r * 1.04, y + Math.sin(a) * r * 1.04], h1 = [x + Math.cos(a) * r * 1.85, y + Math.sin(a) * r * 1.85];
  const nx = -Math.sin(a) * 16, ny = Math.cos(a) * 16, HD = [[h0[0] + nx, h0[1] + ny], [h1[0] + nx, h1[1] + ny], [h1[0] - nx, h1[1] - ny], [h0[0] - nx, h0[1] - ny]];
  alphaDo(seg(k, 0.4, 0.9), () => gfill(HD, SK.wood, { key: 'c2lhf' }));
  gline(closeP(HD), { w: 4, key: 'c2lho', part: seg(k, 0.3, 1) });
  // glass: paper inside + the magnified world
  alphaDo(seg(k, 0.2, 0.7), () => {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 3, 0, TAU); ctx.clip();
    ctx.fillStyle = SK.sheet; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    if (TT > c2_tC()) { ctx.save(); ctx.translate(x, y); ctx.scale(2.2, 2.2); ctx.translate(-x, -y); c2_frameCInner(1); ctx.restore(); }
    c2_molecules(x, y);
    ctx.restore();
  });
  gline(ring, { w: 9, key: 'c2lr', part: k });
  gline(loopPts(x, y, r + 12, r + 12, 0.02), { w: 3.5, key: 'c2lr2', part: seg(k, 0.3, 1), second: false });
  gline(arcPts(x, y, r * 0.78, Math.PI * 1.12, Math.PI * 1.42, 8), { w: 6, col: SK.sheet, key: 'c2lgl', a: 0.9 * k, second: false });
}
// m8: three gas molecules jiggling in the lens (lens-local placement)
const c2_MOL = [[-70, -62, 0.25, 26], [-65, 62, -0.3, 26], [62, 10, 0.05, 24]];
function c2_molecules(x, y) {
  const t0 = VW('m8', 'không') - 0.05; if (TT < t0) return;
  c2_MOL.forEach(([dx, dy, rot, r], i) => { const k = ev(t0 + i * 0.3, 0.5); if (k <= 0) return;
    molecule(x + dx + 5 * Math.sin(TT * 1.3 + i * 2), y + dy + 4 * Math.sin(TT * 1.1 + i), r, { rot: rot + 0.2 * Math.sin(TT * 0.9 + i), shake: 1, part: k, key: 'c2mol' + i }); });
}
function c2_lensLabels() {
  const t0 = VW('m8', 'không') - 0.05; if (TT < t0) return;
  const [x, y] = c2_lensPos();
  c2_labelAt('ni-tơ', x + 55, y - 50, 46, VW('m8', 'phân') - 0.05, null, { d: 0.35, key: 'c2lnt' });
  c2_labelAt('ô-xi', x + 50, y + 80, 46, VW('m8', 'khí', 2) - 0.05, null, { d: 0.35, key: 'c2lox' });
  // "không khí" under the lens: the page's ONE highlight
  const lx = 1610, ly = 880, sz = 62, tH = VW('m8', 'khí') + 0.05;
  if (TT > t0) { const [x0, x1] = letterBox('không khí', lx, sz);
    highlight(x0, x1, ly - sz * 0.3, sz * 0.78, ev(tH, 0.45), { key: 'c2hk' });
    label('không khí', lx, ly, sz, { reveal: ev(t0, 0.5), key: 'c2lkk' }); }
}
const letterBox = (s, x, sz) => { const w = letterW(s, sz, 'hand'); return [x - w / 2, x + w / 2]; };

// ---------------------------------------------------------------------------------------------------------------
//  the eraser rubbing the desert out (m6 start)
// ---------------------------------------------------------------------------------------------------------------
function c2_eraser() {
  const t0 = c2_TER(), t1 = t0 + 0.95; if (TT < t0 - 0.2 || TT > t1 + 0.3) return;
  const u = seg(TT, t0, t1), x = lerp(1120, 1660, u), y = 660 + 150 * Math.sin(u * Math.PI * 5);
  const a = 1 - seg(TT, t1, t1 + 0.3) - (1 - seg(TT, t0 - 0.2, t0));
  alphaDo(a, () => eraserTool(x, y, -0.5, 0.9));
}

// ---------------------------------------------------------------------------------------------------------------
//  the hero (Bé) on the beach
// ---------------------------------------------------------------------------------------------------------------
function c2_hero() {
  const [x, yf, r] = c2_HERO;
  let mood = 'calm', look = [0.6, -0.8], arms = null, sy = 1, sx = 1, dy = 0;
  // m1: looks up at bubble 1
  if (TT > VW('m2', 'nghe') - 0.1 && TT < VW('m2', 'đứng')) { const n = Math.sin(TT * 9); look = [0.3, n > 0 ? 0.6 : -0.2]; dy = 5 * Math.abs(n); mood = 'happy'; }
  else if (TT < ET('m3')) { look = TT > VW('m2', 'trời') ? [0.8, -0.6] : [0.5, -0.9];
    const n = TT > VW('m2', 'biển', 2) ? Math.sin((TT - VW('m2', 'biển', 2)) * 9) : 0; if (n) { dy = 5 * Math.abs(n); mood = 'happy'; look = [0.6, n > 0 ? 0.6 : -0.1]; } }
  else if (TT < ET('m4')) { look = [1, -0.3]; mood = TT > VW('m3', 'y') - 0.2 ? 'puzzled' : 'calm'; }
  else if (TT < ET('m5')) { mood = TT > VW('m4', 'ngược') ? 'wow' : 'puzzled'; look = TT > VW('m4', 'mặt') ? [0.9, 0.3] : [0.7, -0.6];
    if (TT > VW('m4', 'phản') - 0.3) arms = [null, 0.35 + 0.08 * Math.sin(TT * 3)]; }
  else if (TT < ET('m7')) { look = TT < ET('m6') ? [0.8, -0.9] : [1, -0.2]; mood = TT > VW('m6', 'trắng') ? 'puzzled' : 'calm'; }
  else if (TT < ET('m8')) { mood = 'puzzled'; look = [1, -0.4]; }
  else { mood = TT > VW('m8', 'hít') ? 'happy' : 'wow'; look = [1, -0.4];
    const br = Math.sin(Math.PI * seg(TT, VW('m8', 'hít') - 0.1, VW('m8', 'thở') + 0.7)); sy = 1 + 0.12 * br; sx = 1 + 0.06 * br; }
  heroFeet(x, yf - dy, r, { mood, look, arms, sx, sy, key: 'c2hero' });
  // m7: a "?" pops above
  const tQ = VW('m7', 'khắp') - 0.1;
  if (TT > tQ) alphaDo(1 - seg(TT, VW('m8', 'không'), VW('m8', 'không') + 0.4), () =>
    handLetter('?', 432 + 3 * Math.sin(TT * 3), 700, 84 * EZ.back(ev(tQ, 0.35)), { face: 'hand', key: 'c2q' }));
  // m8: two graphite breaths drawn into Bé
  const tB = VW('m8', 'hít') - 0.2;
  if (TT > tB) alphaDo(1 - seg(TT, VW('m8', 'thở') + 0.5, VW('m8', 'thở') + 0.9), () => {
    gpencil([[540, 720], [470, 760], [400, 800]], { key: 'c2br1', part: ev(tB, 0.6), w: 3.5, a: 0.8 });
    gpencil([[545, 840], [470, 822], [402, 812]], { key: 'c2br2', part: ev(tB + 0.15, 0.6), w: 3.5, a: 0.8 }); });
}

// ---------------------------------------------------------------------------------------------------------------
//  THE PAGE — every era draws it all, at its own time
// ---------------------------------------------------------------------------------------------------------------
function c2_page() {
  sketchPage({ grid: 'dots' });
  chTag();
  // old ideas are rubbed out on purpose (eraser wipes left → right) once the narration has moved on
  c2_wipeDo(c2_TW1(), 0.9, [140, 120, 920, 915], () => { c2_beach(); c2_bubble1(); });
  if (TT > c2_TW1()) gpencil([[235, 872], [430, 870]], { key: 'c2gnd', w: 3.5, a: 0.85, part: ev(c2_TW1() + 0.4, 0.4) });
  c2_wipeDo(c2_TER(), 0.9, [1000, 430, 1750, 910], c2_desert);
  c2_wipeDo(c2_TW2(), 0.8, [1000, 120, 1770, 490], c2_bubble2);
  c2_frameC();
  c2_hero();
  c2_lens();
  c2_lensLabels();
}
for (const id of IDS) SCENES[id] = c2_page;
