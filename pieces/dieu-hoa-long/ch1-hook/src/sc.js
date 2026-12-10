// =====================================================================
//  SCENES — chapter 1 "Mở đầu" (owned by the chapter agent). ONE page (1920×1080), drawn by ONE function for every era,
//  in GLOBAL time: what an earlier line drew stays (in its finished state) unless it is faded on purpose.
//  THE SHARED OPENING LAYOUT (ch5 v1, ch6 r4–r4b call it back — coordinates kept exactly as in brief.md):
//    roomBox(180, 220, 1060, 860)  · indoorUnit(600, 340, 1)  · hero (430, 700) r 80 (on a pencil stool)
//    thermo(250, 820, 200, 0.35, { cold: true }) "mát" at (250, 590)
//    outdoorUnit(1420, 600, 0.85) blowing right, pencil bracket from the wall at y 758
//    drawSun(1640, 230, 62)  · thermo(1720, 880, 240, 0.9) + "40°C" at (1630, 800) (the page's highlight)
//    double pipe from the indoor unit (860, ~340) through the wall at y ≈ 360 down to the outdoor unit top (1330, 460)
//  Ch1-only: the "1902" gift box on the room floor at (900, 790) (ch5 v9 opens it), labels in the strip y 145–190.
//  Colour: terracotta = hero · orange = heat (blobs, hot air, outside thermometer) · grey-blue = cool air, room
//  thermometer · yellow = Sun + the one highlight ("40°C") · red = the cross over "tạo ra lạnh?" (one per page).
// =====================================================================
TITLES.h1 = 'ngoài trời: Mặt Trời, cục nóng trên giá, nhiệt kế dâng lên "40°C"';
TITLES.h2 = 'camera trượt vào phòng: cục lạnh thổi gió xanh, hero mát, nhiệt kế "mát"';
TITLES.h3 = 'lùi ra cả bố cục: gió khựng, "tạo ra lạnh?" bị gạch đỏ, hero "?"';
TITLES.h4 = 'hạt nhiệt trong phòng bị hút vào cục lạnh, chạy theo ống ra cục nóng, gió nóng; "trong → ngoài"';
TITLES.h5 = 'zoom vào ống qua tường: hạt nhiệt dừng ở tường, "?" lớn, "bằng cách nào?"';
TITLES.h6 = 'hộp quà "1902" chưa mở cạnh tường, dấu "?"; lùi ra cả trang';

// ---- layout (shared opening layout — keep exact)
const c1_ROOM = [180, 220, 1060, 860];
const c1_IU = [600, 340, 1];
const c1_HERO = [430, 700, 80];
const c1_OU = [1420, 600, 0.85];
const c1_SUN = [1640, 230, 62];
const c1_GIFT = [900, 790];
// the double pipe (upper / lower run), and its midline (what a heat blob rides on)
const c1_PIPE_A = [[860, 326], [1000, 346], [1342, 348], [1342, 466]];
const c1_PIPE_B = [[860, 352], [1000, 372], [1318, 372], [1318, 466]];
const c1_PIPE_M = [[860, 339], [1000, 359], [1330, 360], [1330, 466]];

// ---- times (from the voice)
const c1_T = {
  sun: -0.5, ou: -0.6, blobs: VW('h1', 'tháng'), oth: -0.25, rise: VW('h1', 'ngoài'),
  c40: VW('h1', 'bốn'), hi: VW('h1', 'mươi') + 0.05,
  room: ET('h2') + 0.05, iu: VW('h2', 'chiếc'), hero: VW('h2', 'điều') + 0.1, blow: VW('h2', 'thổi'), ith: VW('h2', 'làn'), mat: VW('h2', 'mát'),
  pipe: ET('h3') + 0.2, lasso: VW('h3', 'chiếc'), stop: VW('h3', 'không'), q: VW('h3', 'không') + 0.2, tao: VW('h3', 'tạo'), x: VW('h3', 'lạnh'),
  bring: VW('h4', 'bê'), hot: VW('h4', 'nóng'), trong: VW('h4', 'trong'), suck: VW('h4', 'phòng') - 0.1, blow2: VW('h4', 'rồi') - 0.3,
  nem: VW('h4', 'ném'), ngoai: VW('h4', 'ngoài'),
  ride: VW('h5', 'bạn'), bq: VW('h5', 'bê'), cach: VW('h5', 'biết'),
  gift: VW('h6', 'bất') - 0.4, giftInk: VW('h6', 'bất') + 0.3, y1902: VW('h6', 'cỗ'), gq: VW('h6', 'không'), mat6: VW('h6', 'mát'),
};

// ---- a label with real alpha (handLetter sets globalAlpha itself, so alphaDo cannot fade it)
function c1_label(str, x, y, size, t0, o = {}) {
  if (TT < t0) return null;
  const a = (o.a ?? 1) * (o.t1 == null ? 1 : 1 - seg(TT, o.t1, o.t1 + 0.35)); if (a <= 0.01) return null;
  return handLetter(str, x, y, size, { face: 'hand', align: o.align ?? 'center', col: o.col ?? SK.ink, reveal: ev(t0, o.d ?? 0.45), key: 'c1lb' + str, a });
}
// 0..1: a world label's visibility on SCREEN — fades out as it nears the caption band (screen y > 930) or a frame edge
function c1_screenFade(x, y, w, size) {
  const tf = ctx.getTransform(), sx0 = tf.a * (x - w / 2) + tf.e, sx1 = tf.a * (x + w / 2) + tf.e, sy0 = tf.d * (y - size * 0.8) + tf.f, sy1 = tf.d * y + tf.f;
  return clamp((930 - sy1) / 50) * clamp((1880 - sx1) / 60) * clamp((sx0 - 40) / 60) * clamp((sy0 - 40) / 60);
}
// a point at fraction u (by length) along a polyline
function c1_at(P, u) {
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const d = clamp(u) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const f = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)];
}

// ---- camera: keyframes in GLOBAL time (continuous across every era boundary), monotone cubic between them.
//  Every keyframe keeps the frame inside the 1920×1080 page (z ≥ 1).
const c1_CK = [   // [t, z, world x at screen centre, world y at screen centre]
  [0.0, 1.22, 1133, 556],           // h1: the whole outside (Sun, outdoor unit, thermometer) from frame 0
  [2.9, 1.25, 1150, 562],            //     slow push in toward the thermometer + "40°C"
  [ET('h2'), 1.2, 1080, 575],
  [ET('h2') + 1.7, 1.3, 760, 560],  // h2: slide left into the room
  [ET('h3'), 1.32, 745, 560],
  [ET('h3') + 1.85, 1.0, 960, 540], // h3: pull back to the whole opening layout
  [ET('h4'), 1.03, 955, 543],
  [EE('h4'), 1.05, 985, 540],       // h4: drift with the heat, room → outside
  [ET('h5') + 1.1, 1.5, 1150, 400], // (a quick move: the hero leaves the frame fast; "40°C" fades by screen position)// h5: in on the pipe through the wall
  [EE('h5'), 1.56, 1150, 395],
  [ET('h6') + 1.65, 1.66, 1085, 680],// h6: tilt down to the gift box (frame x ≥ 520: the hero never half-enters; "40°C" fades at the edge)
  [VW('h6', 'người') - 0.1, 1.7, 1085, 690],
  [DURATION - 0.5, 1.0, 960, 540],  // pull back: the whole page for the last 0.5 s
  [DURATION, 1.0, 960, 540],
];
function c1_cam(t) {
  const K = c1_CK, n = K.length; if (t <= K[0][0]) return K[0].slice(1); if (t >= K[n - 1][0]) return K[n - 1].slice(1);
  let i = 0; while (t > K[i + 1][0]) i++;
  const t0 = K[i][0], t1 = K[i + 1][0], h = t1 - t0, u = (t - t0) / h, out = [];
  for (let c = 1; c < 4; c++) {
    const slope = (a, b) => (K[b][c] - K[a][c]) / (K[b][0] - K[a][0]);
    const tan = (j) => { if (j <= 0 || j >= n - 1) return 0; const s0 = slope(j - 1, j), s1 = slope(j, j + 1); return s0 * s1 <= 0 ? 0 : 2 / (1 / s0 + 1 / s1); };
    const p0 = K[i][c], p1 = K[i + 1][c], m0 = tan(i) * h, m1 = tan(i + 1) * h, u2 = u * u, u3 = u2 * u;
    out.push((2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * p1 + (u3 - u2) * m1);
  }
  // keep the frame on the page whatever the spline does between keyframes
  const z = Math.max(1, out[0]), hx = 960 / z, hy = 540 / z;
  return [z, clamp(out[1], hx, 1920 - hx), clamp(out[2], hy, 1080 - hy)];
}

// ---- small chapter props
// the wall bracket under the outdoor unit (pencil, then ink)
function c1_bracket(pen, ink) {
  const P = [[1100, 758], [1596, 758]], S = [[1100, 858], [1236, 760]];
  gpencil(P, { w: 2.6, key: 'c1brp', part: pen, a: 0.7 }); gpencil(S, { w: 2.6, key: 'c1brs', part: seg(pen, 0.4, 1), a: 0.7 });
  if (ink > 0) { gline(P, { w: 4.5, key: 'c1bri', part: ink, second: false }); gline(S, { w: 4, key: 'c1brj', part: ink, second: false }); }
}
// a pencil stool the hero sits on (so it rests on the floor at y 860)
function c1_stool(part) {
  if (part <= 0) return;
  gline([[372, 792], [488, 792]], { w: 5, key: 'c1st', part, second: false });
  for (const [a, b] of [[[384, 794], [370, 858]], [[476, 794], [490, 858]]]) gline([a, b], { w: 4, key: 'c1stl' + a[0], part: seg(part, 0.3, 1), second: false });
}
// the gift box ("1902", unopened): pencil → ink → ribbon + bow; rot wobbles it
function c1_gift(pen, ink, rot) {
  if (pen <= 0) return;
  const [x, y] = c1_GIFT;
  ctx.save(); ctx.translate(x, y + 68); ctx.rotate(rot); ctx.translate(-x, -(y + 68));
  const body = sketchBox(x - 86, y - 42, 172, 110, 6), lid = sketchBox(x - 96, y - 70, 192, 32, 6);
  gfill(body, SK.sheet, { key: 'c1gbf', a: seg(pen, 0.3, 0.8) }); gfill(lid, SK.sheet, { key: 'c1glf', a: seg(pen, 0.3, 0.8) });
  gpencil(body, { w: 2.6, key: 'c1gbp', part: seg(pen, 0, 0.6), a: 0.75 }); gpencil(lid, { w: 2.6, key: 'c1glp', part: seg(pen, 0.4, 1), a: 0.75 });
  if (ink > 0) {
    gline(body, { w: 4.5, key: 'c1gbi', part: ink }); gline(lid, { w: 4.5, key: 'c1gli', part: ink });
    ctx.save(); gclip(body); ghatch(x - 86, y - 42, x + 86, y + 68, { ang: -0.8, gap: 14, col: SK.graphL, w: 2, a: 0.45 * ink, key: 'c1gh' }); ctx.restore();
    const rb = seg(ink, 0.4, 1);
    gline([[x, y - 70], [x, y + 68]], { w: 9, key: 'c1grb', part: rb, col: SK.graph, second: false });
    if (rb > 0.6) for (const s of [-1, 1]) gline(loopPts(x + s * 30, y - 92, 30, 18, 0.05), { w: 4, key: 'c1gbow' + s, part: seg(rb, 0.6, 1) });
  }
  ctx.restore();
}

// =====================================================================
//  THE PAGE, every era
// =====================================================================
function c1_scene() {
  sketchPage({ grid: 'dots' });
  chTag();
  const T = c1_T;

  // ---------------- h2 · the room (pencil follows the outline) ----------------
  const rp = ev(T.room, 1.25);
  roomBox(...c1_ROOM, { part: rp });
  if (TT > T.room && rp < 0.72) { const e = writeEnd([[1060, 220], [180, 220], [180, 860], [1060, 860]], rp / 0.7); pencilTool(e[0], e[1], -0.55, 0.6); }

  // ---------------- the double pipe (drawn in h3 as the camera pulls back) ----------------
  const pp = ev(T.pipe, 1.0);
  pipe(c1_PIPE_A, { part: pp, w: 12, key: 'c1pa' });
  pipe(c1_PIPE_B, { part: seg(pp, 0.15, 1), w: 12, key: 'c1pb' });

  // ---------------- h1 · outside: bracket, outdoor unit ----------------
  c1_bracket(ev(T.ou + 0.4, 0.6), ev(T.ou + 0.9, 0.5));
  const spin = 1.1 * TT + 5 * Math.max(0, TT - T.nem);
  const hotBlow = ev(T.nem, 0.6);
  outdoorUnit(...c1_OU, { part: ev(T.ou, 0.9), spin, blow: hotBlow, dir: 1 });

  // ---------------- h2 · indoor unit + cool air (stops in h3, back in h4) ----------------
  const iuP = ev(T.iu, 0.8);
  const flap = lerp(0.6, 0, seg(TT, T.stop, T.stop + 0.4)) + 0.6 * seg(TT, T.blow2, T.blow2 + 0.4);
  indoorUnit(...c1_IU, { part: iuP, flap });
  const coolA = TT < T.stop + 0.6 ? 1 - seg(TT, T.stop, T.stop + 0.5) : ev(T.blow2, 0.5);
  const coolP = TT < T.stop + 0.6 ? ev(T.blow, 0.7) : ev(T.blow2, 0.7);
  if (coolA > 0.01 && coolP > 0) alphaDo(coolA, () => {
    const [x, y, s] = c1_IU, w = 520 * s, oy = y + 150 * s * 0.45;
    for (let i = -1; i <= 1; i++) airArrow([x + i * w * 0.25, oy + 14], [x + i * w * 0.33, oy + 214], { part: coolP, key: 'c1air' + i, waves: 2, amp: 10, phase: TT * 4 + i, w: 5, head: 18 });
  });
  // h3: a pencil lasso around "that machine"
  const las = ev(T.lasso, 0.6), lasA = 1 - seg(TT, ET('h4'), ET('h4') + 0.4);
  if (las > 0 && lasA > 0) { ctx.save(); ctx.setLineDash([16, 12]); gpencil(loopPts(600, 342, 300, 112, 0.08), { w: 3, key: 'c1las', part: las, a: 0.75 * lasA }); ctx.restore(); }

  // ---------------- h2 · room thermometer "mát" ----------------
  if (TT >= T.ith) alphaDo(ev(T.ith, 0.4), () => thermo(250, 820, 200, lerp(0.62, 0.35, EZ.io(ev(T.ith + 0.3, 1.1))), { cold: true }));
  c1_label('mát', 250, 590, 52, T.mat, { col: COL.coldD });

  // ---------------- h1 · the Sun (pencil follows), the outside thermometer, "40°C" ----------------
  const sp = ev(T.sun, 0.95);
  drawSun(...c1_SUN, { part: sp, key: 'c1sun' });
  if (TT > T.sun && sp < 0.5) { const e = writeEnd(loopPts(c1_SUN[0], c1_SUN[1], c1_SUN[2], c1_SUN[2], 0.06), sp / 0.5); pencilTool(e[0], e[1], -0.6, 0.6); }
  if (TT >= T.oth) alphaDo(ev(T.oth, 0.4), () => thermo(1720, 880, 240, lerp(0.3, 0.9, EZ.o2(ev(T.rise, 1.4)))));
  const a40 = c1_screenFade(1612, 800, letterW('40°C', 58, 'hand'), 58);
  const c40 = c1_label('40°C', 1612, 800, 58, T.c40, { col: COL.heatD, d: 0.3, a: a40 });
  if (c40) highlight(c40[0], c40[1], 800 - 58 * 0.3, 58 * 0.6, ev(T.hi, 0.4), { key: 'c1hi', a: 0.8 * a40 });

  // ---------------- h1 · heat blobs hanging in the hot air outside ----------------
  [[1330, 262], [1505, 395], [1790, 440]].forEach(([x, y], i) => {
    const t0 = T.blobs + i * 0.28; if (TT < t0) return;
    heatBlob(x + 6 * Math.sin(TT * 1.3 + i * 2), y + 10 * Math.sin(TT * 1.7 + i), 22 * popS(t0), { key: 'c1ob' + i });
  });

  // ---------------- h3 · "tạo ra lạnh?" crossed out in red ----------------
  const taoOut = ET('h4') + 0.2;
  const tao = c1_label('tạo ra lạnh?', 600, 188, 56, T.tao, { t1: taoOut });
  if (tao) { const a = 1 - seg(TT, taoOut, taoOut + 0.35);
    alphaDo(a, () => { gline([[tao[0] - 10, 196], [tao[1] + 10, 140]], { w: 7, col: SK.red, key: 'c1x1', part: ev(T.x, 0.2), second: false });
      gline([[tao[0] - 10, 140], [tao[1] + 10, 196]], { w: 7, col: SK.red, key: 'c1x2', part: ev(T.x + 0.2, 0.2), second: false }); }); }

  // ---------------- h4 · heat in the room → into the indoor unit → along the pipe → out of the outdoor unit ----------------
  c1_heatRun();
  // "trong → ngoài" (faded when h5 starts)
  const h5out = ET('h5') + 0.05;
  c1_label('trong', 640, 190, 52, T.trong, { t1: h5out });
  const arA = 1 - seg(TT, h5out, h5out + 0.35);
  if (arA > 0) alphaDo(arA, () => arrow([722, 172], [1318, 172], { bend: [0, -30], part: ev(T.nem, 0.6), w: 5, head: 26, key: 'c1io' }));
  c1_label('ngoài', 1405, 190, 52, T.ngoai, { t1: h5out });

  // ---------------- h5 · one heat blob stuck at the wall, a big "?", "bằng cách nào?" ----------------
  const rideA = 1 - seg(TT, ET('h6') + 0.1, ET('h6') + 0.5);
  if (TT >= T.ride && rideA > 0) {
    const u = 0.48 * EZ.io(seg(TT, T.ride, T.bq + 0.1)), p = c1_at(c1_PIPE_M, u), stuck = seg(TT, T.bq + 0.1, T.bq + 0.3);
    heatBlob(p[0] + stuck * 3 * Math.sin(TT * 9), p[1] - 2, 22 * popS(T.ride), { key: 'c1rb', a: rideA });
  }
  const h6out = ET('h6') + 0.4;
  c1_label('?', 1200, 302, 150, T.bq, { d: 0.35, col: SK.ink, t1: h6out });
  c1_label('bằng cách nào?', 1000, 190, 54, T.cach, { d: 0.5, t1: h6out });

  // ---------------- h6 · the gift box "1902" ----------------
  const gw = T.gq + 0.6, wob = 0.05 * Math.sin(TT * 14) * (seg(TT, gw, gw + 0.15) - seg(TT, gw + 0.5, gw + 0.7) + seg(TT, gw + 1.3, gw + 1.45) - seg(TT, gw + 1.8, gw + 2.0));
  const gpen = ev(T.gift, 0.8);
  c1_gift(gpen, ev(T.giftInk, 0.7), wob);
  if (TT > T.gift && gpen < 1) { const e = writeEnd(sketchBox(c1_GIFT[0] - 86, c1_GIFT[1] - 42, 172, 110, 6), gpen / 0.6); pencilTool(e[0], e[1], -0.55, 0.6); }
  c1_label('1902', c1_GIFT[0], c1_GIFT[1] + 32, 50, T.y1902, { d: 0.4 });
  c1_label('?', 1010, 690, 96, T.gq, { d: 0.3, col: SK.graph });

  // ---------------- the hero ----------------
  c1_stool(ev(T.hero - 0.3, 0.4));
  c1_heroAll();
}

// ---- h4: four heat blobs: appear in the room (on "bê"), pulse on "nóng", get sucked into the indoor unit, ride the
//  pipe through the wall, and are blown out of the outdoor unit to the right with the hot air
const c1_RUN = [[292, 470], [800, 540], [640, 760], [962, 650]];
function c1_heatRun() {
  const T = c1_T;
  const ride = [[760, 334], ...c1_PIPE_M];
  c1_RUN.forEach(([x0, y0], k) => {
    const t0 = T.bring + k * 0.16; if (TT < t0) return;
    const s = T.suck + k * 0.24, inU = s + 0.55, out = inU + 1.0, ex = out + 0.15, gone = ex + 0.85;
    if (TT >= gone) return;
    const pulse = 1 + 0.25 * Math.sin(Math.PI * seg(TT, T.hot - 0.05, T.hot + 0.4)) + 0.05 * Math.sin(TT * 5 + k);
    let p, r = 24 * popS(t0) * pulse, a = 1;
    if (TT < s) p = [x0 + 6 * Math.sin(TT * 1.6 + k * 1.7), y0 + 8 * Math.sin(TT * 2.1 + k)];
    else if (TT < inU) { const u = EZ.i2(seg(TT, s, inU)); p = [lerp(x0, ride[0][0], u), lerp(y0, ride[0][1], u)]; r = lerp(24, 20, u); }
    else if (TT < out) { const u = seg(TT, inU, out); p = c1_at(ride, u); r = 20; a = u < 0.15 ? 0.45 : 1; }
    else if (TT < ex) return;                                       // inside the outdoor unit
    else { const u = EZ.o2(seg(TT, ex, gone)); p = [lerp(1630, 1830, u), lerp(560 + k * 30, 530 + k * 45, u)]; r = 22; a = 1 - seg(TT, gone - 0.35, gone); }
    heatBlob(p[0], p[1], r, { key: 'c1hr' + k, a });
  });
}

// ---- the hero: sits on its stool under the cool air; happy in the cool, puzzled at "không hề", watches the heat go,
//  looks up at the pipe, then at the gift box
function c1_heroAll() {
  const T = c1_T, [x, y, r] = c1_HERO;
  if (TT < T.hero) return;
  const p = popS(T.hero);
  let mood = 'calm', look = [0.4, -0.5], arms = null;
  if (TT > T.mat) { mood = 'happy'; look = [0.3, -0.7]; }
  if (TT > T.stop) { mood = 'puzzled'; look = [0.5, -0.8]; }
  if (TT > T.bring) { mood = 'wow'; look = [-0.6, -0.4]; }
  if (TT > T.suck) look = [0.6, -0.8];
  if (TT > T.nem) { mood = 'calm'; look = [1, -0.6]; arms = [null, 1.0]; }
  if (TT > ET('h5')) { mood = 'puzzled'; look = [1, -0.9]; arms = null; }
  if (TT > T.gift) { mood = 'wow'; look = [1, 0.3]; }
  if (TT > T.gq) { mood = 'puzzled'; look = [1, 0.2]; }
  if (TT > T.mat6) { mood = 'happy'; look = [0.2, -0.6]; }
  const hop = TT > T.mat && TT < T.mat + 0.5 ? Math.sin(Math.PI * seg(TT, T.mat, T.mat + 0.5)) : 0;
  const hop2 = TT > T.mat6 ? Math.sin(Math.PI * seg(TT, T.mat6, T.mat6 + 0.45)) : 0;
  const bob = Math.sin(TT * 3) * 0.02, jump = 14 * (hop + hop2);
  hero(x, y - jump, r * p, { mood, look, legs: false, arms, sx: 1 + bob, sy: 1 - bob });
  // the "?" by its head in h3
  c1_label('?', x + 98, y - 70, 76, T.q, { d: 0.25, col: SK.graph, t1: ET('h4') });
}

for (const id of IDS) SCENES[id] = c1_scene;
