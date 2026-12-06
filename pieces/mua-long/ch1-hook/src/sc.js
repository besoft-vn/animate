// =====================================================================
//  SCENES — chapter 1 "Mở đầu" (owned by the chapter agent). ONE page, drawn by ONE function for every era.
//  Left of the page (x 0–1920) = THE SHARED OPENING LAYOUT (ch5 v1–v2 and ch6 r4 call it back):
//    calendar  calendarPage(430, 360, 0.9, 'Tháng 7')
//    street    hero (430, 760) r 80, nhà ống x 200–660 / y 600–874, thermo(700, 860, 240, level)
//    diagram   drawSun(1240, 470, 62), drawOrbit(1270, 470, 400, 330), Earth July at (1670, 470) tilt −TILT
//              ("xa nhất" under it), Earth January at (870, 470) tilt −TILT with sunAng 0 ("gần nhất" under it)
//  The page runs on to the right (x 1920–3840, extra paper drawn here) for h4 (hè / đông frames, a big "?") and
//  h5 (Vietnam map, the hand-lettered title). The hero runs across the page with the camera in h4.
//  Colour: terracotta = hero · yellow = Sun / heat · grey-blue = cold (scarf, breath, snowflake, cold thermometer)
//  · red = the title underline in h5 (the tag's underline is gone by then) · graphite / ink = everything else.
// =====================================================================
TITLES.h1 = 'lịch Tháng 7 + sơ đồ quỹ đạo: Trái Đất ở điểm xa, "xa nhất"';
TITLES.h2 = 'hero đổ mồ hôi trên phố Hà Nội, nhiệt kế dâng';
TITLES.h3 = 'lịch lật "Tháng 1", Trái Đất về điểm gần, hero quàng khăn run';
TITLES.h4 = 'hero chạy sang trang phải: khung "hè" / "đông" và dấu ? lớn';
TITLES.h5 = 'bản đồ Việt Nam: Hà Nội nắng/lạnh luân phiên, Sài Gòn luôn nắng; tiêu đề "Vì sao có mùa?"';

// ---- layout constants (shared opening layout — keep exact)
const c1_CAL = [430, 360, 0.9];
const c1_HERO = [430, 760, 80];
const c1_GROUND = 874;
const c1_SUN = [1240, 470, 62];
const c1_ORB = [1270, 470, 400, 330];
const c1_ER = 58;
const c1_PAGE_R = 3840;                 // the page's right edge (world x)
// right-hand region (h4 / h5)
const c1_HERO2 = [2480, 720];           // where the hero lands after its run (under the "?")
const c1_HERO3 = [2960, 740];           // beside the map in h5
const c1_MAP = [3250, 520, 0.8];

// ---- times (from the voice)
const c1_T = {
  cal: 0.25, orb: VW('h1', 'Trái') - 0.35, earth: VW('h1', 'Trái'), sun: VW('h1', 'Mặt') - 0.15, dist: VW('h1', 'xa') + 0.1,
  xa: VW('h1', 'nhất') - 0.05, hi: VW('h1', 'năm') - 0.2,
  house: ET('h2') + 0.05, ink: VW('h2', 'đúng'), hero: VW('h2', 'lúc') - 0.1, heat: VW('h2', 'ấy'), hn: VW('h2', 'Hà'), hot: VW('h2', 'nóng') - 0.15,
  flip: VW('h3', 'tháng'), cool: VW('h3', 'một'), slide: VW('h3', 'tháng'), near: VW('h3', 'nhất'), scarf: VW('h3', 'Hà') - 0.2, ret: VW('h3', 'rét') - 0.25,
  run: ET('h4') + 0.1, land: ET('h4') + 1.55, q: VW('h4', 'điều'), he: VW('h4', 'mùa', 1) - 0.25, dong: VW('h4', 'mùa', 2) - 0.3,
  walk: ET('h5') + 0.05, title: VW('h5', 'video') + 0.1, map: VW('h5', 'và') - 0.1, hnD: VW('h5', 'biết'), sg: VW('h5', 'Sài'), sgSun: VW('h5', 'Gòn'),
  snow: VW('h5', 'mùa'), cross: VW('h5', 'đông'),
};

// ---- a label with real alpha (handLetter sets globalAlpha itself, so alphaDo cannot fade it)
function c1_label(str, x, y, size, t0, o = {}) {
  if (TT < t0) return null;
  const a = (o.a ?? 1) * (o.t1 == null ? 1 : 1 - seg(TT, o.t1 - 0.3, o.t1)); if (a <= 0.01) return null;
  return handLetter(str, x, y, size, { face: 'hand', align: o.align ?? 'center', col: o.col ?? SK.ink, reveal: ev(t0, o.d ?? 0.4), key: 'c1lb' + str, a });
}

// ---- the page: the kit page for x ≤ 1920, the same paper running on to x = 3840, a desk around it (seen only in the
//  ). The extension is built once and cached; it fades in over x 1560–2080 so there is no seam.
let c1_EXT = null;
function c1_extTex() {
  if (c1_EXT) return c1_EXT;
  const X0 = 1560, BW = 520, X1 = c1_PAGE_R, Y0 = -SK_M, Y1 = H + SK_M, c = document.createElement('canvas');
  c.width = X1 - X0; c.height = Y1 - Y0; const g = c.getContext('2d'), R = RNG('c1page');
  const wgt = (x) => { const u = clamp((x - X0) / BW); return u * u * (3 - 2 * u); };
  // paper over the kit page's right margin (smoothstep 0 → 1 across BW), solid beyond; the top/bottom edge darkening
  // is painted into the same columns with the same weight, so it meets the kit page's vignette softly
  const vt = (a) => { const v = g.createLinearGradient(0, 0, 0, c.height);
    v.addColorStop(0, `rgba(226,214,190,${a})`); v.addColorStop(0.2, `rgba(242,234,216,${a})`); v.addColorStop(0.78, `rgba(242,234,216,${a})`); v.addColorStop(1, `rgba(224,211,186,${a})`); return v; };
  for (let i = 0; i < BW; i += 4) { g.fillStyle = vt(wgt(X0 + i + 2).toFixed(3)); g.fillRect(i, 0, 4, c.height); }
  g.fillStyle = vt(1); g.fillRect(BW, 0, c.width - BW, c.height);
  const vr = g.createLinearGradient(c.width - 360, 0, c.width, 0); vr.addColorStop(0, 'rgba(125,92,48,0)'); vr.addColorStop(1, 'rgba(125,92,48,0.22)');
  g.fillStyle = vr; g.fillRect(c.width - 360, 0, 360, c.height);
  // dot grid on the kit page's 54 px lattice (weighted so washed-out kit dots + these stay one even grid)
  for (let y = 27 - 54 * 3; y < H + SK_M; y += 54) for (let x = 27; x < X1 + 60; x += 54) { const w = wgt(x); if (x < X0 || w <= 0) continue; g.fillStyle = `rgba(110,100,86,${(0.22 * w).toFixed(3)})`; g.fillRect(x - X0 - 1.3, y - Y0 - 1.3, 2.6, 2.6); }
  // tooth specks
  for (const [rgb, al, n] of [['95,72,40', 0.05, 9000], ['255,253,245', 0.09, 9000]]) { g.fillStyle = `rgba(${rgb},${al})`; g.beginPath();
    for (let i = 0; i < n; i++) { const x = BW + R.r(0, c.width - BW); g.rect(x, R.r(0, c.height), 1 + R.f() * 1.6, 1 + R.f() * 1.6); } g.fill(); }
  // edges of the pages below, at the right edge
  for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(120,100,80,${0.16 - i * 0.03})`; g.lineWidth = 1.4; g.beginPath(); g.moveTo(c.width - 30 + i * 5, 0); g.lineTo(c.width - 32 + i * 5, c.height); g.stroke(); }
  // the spiral binding, redrawn on the same 62 px pitch over the washed zone and carried on to the right edge
  for (let x = 40; x < X1 - 30; x += 62) { if (x < X0 - 30) continue; const hx = x - X0, hy = 56 - Y0;
    g.fillStyle = 'rgba(40,32,26,0.85)'; g.beginPath(); g.ellipse(hx, hy, 9, 11, 0, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(80,78,76,0.9)'; g.lineWidth = 5; g.beginPath(); g.moveTo(hx + 2, hy + 2); g.bezierCurveTo(hx + 10, hy - 60, hx - 22, hy - 80, hx - 18, hy - 120); g.stroke();
    g.strokeStyle = 'rgba(230,228,222,0.6)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(hx + 4, hy - 4); g.bezierCurveTo(hx + 10, hy - 58, hx - 18, hy - 78, hx - 15, hy - 118); g.stroke(); }
  return (c1_EXT = c);
}
function c1_page() {
  ctx.save(); ctx.fillStyle = '#4a3d33'; ctx.fillRect(-6000, -4000, 16000, 10000); ctx.restore();   // the desk
  sketchPage({ grid: 'dots' });
  ctx.drawImage(c1_extTex(), 1560, -SK_M);
}

// ---- camera: keyframes in GLOBAL time (continuous across every era boundary), monotone cubic between them
const c1_CK = [   // [t, z, world x at screen centre, world y at screen centre]
  [0.0, 1.06, 990, 470],
  [ET('h2'), 1.12, 1020, 466],
  [ET('h3'), 1.12, 880, 590],
  [ET('h3') + 2.4, 1.0, 960, 540],
  [ET('h4'), 1.03, 962, 534],
  [ET('h4') + 1.8, 1.0, 2372, 540],
  [ET('h5'), 1.0, 2362, 528],
  [ET('h5') + 1.9, 1.0, 2860, 540],
  [23.0, 1.04, 2872, 530],
  [DURATION, 0.9, 2760, 540],    // gentle pull-back that stays on paper (page turn into ch2)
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
  return out;
}

// ---- the street: four narrow tube houses (nhà ống), pencilled then inked
const c1_HOUSES = [[200, 312, 622], [312, 410, 600], [410, 540, 640], [540, 660, 612]];
function c1_houses(pen, ink) {
  if (pen <= 0) return;
  c1_HOUSES.forEach(([x0, x1, top], i) => {
    const P = [[x0, c1_GROUND], [x0, top], [x1, top], [x1, c1_GROUND]], k = clamp(pen * 4 - i * 0.7);
    if (ink > 0) gfill(P, SK.sheet, { key: 'c1hf' + i, a: 0.9 * ink, off: [0, 0] });
    gpencil(P, { w: 2.6, key: 'c1hp' + i, part: k, a: 0.7 });
    const ik = clamp(ink * 4 - i * 0.7);
    if (ik > 0) {
      gline(P, { w: 3.4, key: 'c1hi' + i, part: ik, second: false });
      gline([[x0 - 8, top], [x1 + 8, top]], { w: 4, key: 'c1hr' + i, part: ik, second: false });                    // roof ledge
      const wx = (x0 + x1) / 2, ww = Math.min(38, (x1 - x0) * 0.32);
      for (let f = 0; f < 2; f++) { const wy = top + 42 + f * 82; if (wy + 46 > c1_GROUND - 70) break;
        gpencil(sketchBox(wx - ww / 2, wy, ww, 46, 3), { w: 2.6, key: 'c1hw' + i + f, a: 0.85 * ik });
        gline([[x0 + 6, wy + 60], [x1 - 6, wy + 60]], { w: 2.6, key: 'c1hb' + i + f, part: ik, second: false, amp: 0.8 }); }   // balcony rail
    }
  });
  if (ink > 0) gline([[150, c1_GROUND], [lerp(150, 780, ink), c1_GROUND]], { w: 3.6, key: 'c1gnd', second: false });
}
// heat shimmer above the roofs (yellow = sunlight / heat)
function c1_heat(a) {
  if (a <= 0.01) return;
  alphaDo(a, () => c1_HOUSES.forEach(([x0, x1, top], i) => {
    const x = (x0 + x1) / 2, P = []; for (let j = 0; j <= 8; j++) { const v = j / 8; P.push([x + Math.sin(v * 7 + B * 0.9 + i) * 8, top - 14 - v * 44]); }
    gline(P, { w: 4, col: COL.sunD, key: 'c1ht' + i, second: false, amp: 0.6 });
  }));
}
// a cold breath puff (grey-blue loop drifting up-left from the mouth)
function c1_breath(x, y, t0) {
  for (let i = 0; i < 3; i++) { const u = mod(TT - t0 - i * 0.33, 1.0); if (TT < t0 + i * 0.33) continue;
    const px = x - 26 - u * 70, py = y - u * 46, r = 14 + u * 14;
    ctx.save(); ctx.globalAlpha *= (1 - u) * 0.9; gpencil(loopPts(px, py, r, r * 0.75, 0.1), { w: 3, col: COL.sea, key: 'c1br' + i, a: 1 }); ctx.restore(); }
}
// a grey-blue snowflake doodle
function c1_flake(x, y, r, part, key) {
  if (part <= 0) return;
  for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3 + Math.PI / 2, k = clamp(part * 3 - i), dx = Math.cos(a) * r, dy = Math.sin(a) * r;
    if (k <= 0) continue;
    gline([[x - dx * k, y - dy * k], [x + dx * k, y + dy * k]], { w: 4.5, col: COL.sea, key: key + 'l' + i, second: false, amp: 0.6 });
    if (k > 0.8) for (const s of [-1, 1]) { const bx = x + dx * 0.6 * s, by = y + dy * 0.6 * s, ba = a + (s > 0 ? Math.PI : 0);
      for (const q of [-0.6, 0.6]) gline([[bx, by], [bx + Math.cos(ba + Math.PI + q) * -r * 0.3, by + Math.sin(ba + Math.PI + q) * -r * 0.3]], { w: 3.5, col: COL.sea, key: key + 'b' + i + s + q, second: false, amp: 0.4 }); }
  }
}
// a small framed panel (pencil box, then ink, paper inside)
function c1_frame(cx, cy, w, h, part, key) {
  if (part <= 0) return;
  const P = sketchBox(cx - w / 2, cy - h / 2, w, h, 10);
  gfill(P, SK.sheet, { key: key + 'f', a: seg(part, 0.3, 0.7) });
  gpencil(P, { w: 2.6, key: key + 'p', part: seg(part, 0, 0.5), a: 0.7 });
  gline(P, { w: 4, key: key + 'i', part: seg(part, 0.4, 1) });
}
// the Earth on the orbit at angle a (0 = July / far point on the right, π = January / near point on the left)
const c1_orbPt = (a) => [c1_ORB[0] + c1_ORB[2] * Math.cos(a), c1_ORB[1] + c1_ORB[3] * Math.sin(a)];
// a double-headed distance arrow between x0 and x1 at height y
function c1_dist(x0, x1, y, part, key) {
  if (part <= 0) return; const m = (x0 + x1) / 2;
  arrow([m, y], [x0, y], { part, key: key + 'a', w: 3.5, head: 18 }); arrow([m, y], [x1, y], { part, key: key + 'b', w: 3.5, head: 18 });
}

// =====================================================================
//  THE PAGE, every era (what was drawn earlier stays, drawn in its finished state)
// =====================================================================
function c1_scene() {
  c1_page();
  chTag();
  c1_pageCurl();
  const T = c1_T;

  // ---------------- h1 · calendar (left) ----------------
  const flip = EZ.io(seg(TT, T.flip, T.flip + 0.45));
  if (TT >= T.flip) calendarPage(c1_CAL[0], c1_CAL[1], c1_CAL[2], 'Tháng 1', { key: 'c1cal1', part: 0.5 + 0.5 * seg(flip, 0.5, 1) });   // its month writes on once the July page is mostly lifted
  if (flip < 1) {
    const top = c1_CAL[1] - 340 * c1_CAL[2] / 2;
    ctx.save(); ctx.translate(0, top); ctx.scale(1, 1 - flip); ctx.translate(0, -top);
    calendarPage(c1_CAL[0], c1_CAL[1], c1_CAL[2], 'Tháng 7', { part: ev(T.cal, 1.3), key: 'c1cal7' });
    ctx.restore();
  }
  if (TT < T.cal + 1.0 && TT > T.cal) {          // the pencil that draws the calendar
    const w = 270, h = 306, P = sketchBox(c1_CAL[0] - w / 2, c1_CAL[1] - h / 2, w, h, 9), e = writeEnd(P, ev(T.cal, 0.65));
    pencilTool(e[0], e[1], -0.6, 0.55);
  }

  // ---------------- h1 · orbit diagram (right) ----------------
  drawOrbit(c1_ORB[0], c1_ORB[1], c1_ORB[2], c1_ORB[3], { part: EZ.o2(ev(T.orb, 1.1)), key: 'c1orb' });
  const slide = EZ.io(seg(TT, T.slide, T.slide + 1.15)), ang = Math.PI * slide;
  const [ex, ey] = c1_orbPt(ang), sunAng = Math.atan2(c1_SUN[1] - ey, c1_SUN[0] - ex);
  // a pencil ghost where July's Earth was
  const ghost = seg(slide, 0.25, 0.7);
  if (ghost > 0) { ctx.save(); ctx.setLineDash([12, 10]); gpencil(loopPts(1670, 470, c1_ER, c1_ER, 0.04), { w: 2.6, key: 'c1gh', a: 0.6 * ghost, passes: 1 }); ctx.restore(); }
  drawEarth(ex, ey, c1_ER, { tilt: -TILT, sunAng, part: ev(T.earth, 0.8), key: 'c1e' });
  drawSun(c1_SUN[0], c1_SUN[1], c1_SUN[2], { part: ev(T.sun, 0.7), key: 'c1sun' });
  // distance: July (far)
  const dA = 1 - seg(TT, T.slide - 0.3, T.slide);
  if (dA > 0) alphaDo(dA, () => c1_dist(1350, 1598, 470, ev(T.dist, 0.5), 'c1d7'));
  const xaT1 = T.slide + 0.7, xa = c1_label('xa nhất', 1640, 612, 54, T.xa, { t1: xaT1 });   // fades as the Earth leaves
  if (xa) { const hf = 1 - seg(TT, xaT1 - 0.3, xaT1); if (hf > 0.01) highlight(xa[0], xa[1], 596, 40, ev(T.hi, 0.4), { key: 'c1hi', a: 0.8 * hf }); }
  // distance: January (near)
  c1_dist(945, 1140, 470, ev(T.near - 0.1, 0.45), 'c1d1');
  c1_label('gần nhất', 870, 612, 54, T.near);

  // ---------------- h2 / h3 · the street ----------------
  c1_houses(ev(T.house, 1.0), ev(T.ink, 0.9));
  if (TT > T.house && TT < T.house + 0.9) { const e = writeEnd([[200, c1_GROUND], [200, 622], [312, 622]], ev(T.house, 0.6)); pencilTool(e[0], e[1], -0.5, 0.55); }
  // sunlit pavement + heat (fade when the calendar turns to January)
  const hot = ev(T.heat, 0.6) * (1 - seg(TT, T.cool, T.cool + 0.6));
  if (hot > 0.01) {
    const P = loopPts(430, c1_GROUND + 6, 230, 22, 0, 0, 40);
    gfill(P, COL.lit, { key: 'c1lit', a: 0.55 * hot, off: [0, 0] });
    c1_heat(hot);
  }
  c1_label('Hà Nội', 296, 936, 52, T.hn);
  // thermometer: up in July, down (and grey-blue) in January
  const lvHot = lerp(0.32, 0.92, EZ.o2(ev(T.hot, 0.8))), lvCold = lerp(lvHot, 0.1, EZ.io(seg(TT, T.ret, T.ret + 0.8)));
  if (TT >= T.house + 0.3) alphaDo(ev(T.house + 0.3, 0.4), () => thermo(700, 860, 240, lvCold, { cold: TT > T.ret + 0.35 }));

  // ---------------- the hero ----------------
  c1_heroAll();

  // ---------------- h4 · the right page: "?" between a summer and a winter frame ----------------
  if (TT >= T.q - 0.1) {
    const qk = ev(T.q, 0.5);
    handLetter('?', c1_HERO2[0], 470, 300, { face: 'hand', key: 'c1q', reveal: qk, jit: 0.6 });
  }
  c1_frame(2140, 330, 300, 240, ev(T.he - 0.35, 0.6), 'c1fh');
  if (TT >= T.he - 0.1) {
    drawSun(2140, 318, 54, { part: ev(T.he - 0.05, 0.6), key: 'c1fsun' });
    gpencil([[2010, 420], [2270, 420]], { w: 2.6, key: 'c1fhg', part: ev(T.he + 0.2, 0.3), a: 0.8 });
  }
  c1_label('hè', 2140, 528, 56, VW('h4', 'hè'));
  c1_frame(2820, 330, 300, 240, ev(T.dong - 0.35, 0.6), 'c1fd');
  c1_flake(2820, 316, 62, ev(T.dong, 0.6), 'c1ff');
  if (TT >= T.dong + 0.2) gpencil([[2690, 420], [2950, 420]], { w: 2.6, key: 'c1fdg', part: ev(T.dong + 0.2, 0.3), a: 0.8 });
  c1_label('đông', 2820, 528, 56, VW('h4', 'đông'));

  // ---------------- h5 · title + Vietnam map ----------------
  const tt = c1_label('Vì sao có mùa?', 2480, 660, 84, T.title, { d: 1.1 });
  if (tt) underline(tt[0], tt[1], 690, { col: SK.red, w: 6, key: 'c1tul', part: ev(T.title + 1.15, 0.35) });
  const mp = ev(T.map, 1.2);
  if (mp > 0) {
    const M = vnMap(c1_MAP[0], c1_MAP[1], c1_MAP[2], { part: mp });
    if (mp < 1) { const e = writeEnd(closeP(M.P), mp); pencilTool(e[0], e[1], -0.6, 0.55); }
    if (TT >= T.hnD) city(M.HN, 'Hà Nội', { dx: 100, dy: 16, size: 48, reveal: ev(T.hnD, 0.4) });
    if (TT >= T.sg) city(M.SG, 'Sài Gòn', { dx: 132, dy: 18, size: 48, reveal: ev(T.sg, 0.4) });
    // Hà Nội: sun / snow, taking turns
    const t0 = T.hnD + 0.4;
    if (TT >= t0) { const k = Math.floor((TT - t0) / 0.9), pk = EZ.back(clamp((TT - t0 - k * 0.9) / 0.25)), px = 3612, py = 286;
      if (k % 2 === 0) drawSun(px, py, 26 * (0.6 + 0.4 * pk), { key: 'c1hns', rays: 1 }); else c1_flake(px, py, 30 * (0.6 + 0.4 * pk), 1, 'c1hnf'); }
    // Sài Gòn: always sunny; a winter flake tried and crossed out
    if (TT >= T.sgSun) drawSun(3600, 762, 28, { part: ev(T.sgSun, 0.5), key: 'c1sgs' });
    if (TT >= T.snow) { c1_flake(3692, 770, 24, ev(T.snow, 0.3), 'c1sgf');
      gline([[3666, 744], [3718, 796]], { w: 5, key: 'c1x1', part: ev(T.cross, 0.15), second: false });
      gline([[3718, 744], [3666, 796]], { w: 5, key: 'c1x2', part: ev(T.cross + 0.15, 0.15), second: false }); }
  }
}


// ---- page turn: in the last 0.7 s the bottom-right corner curls up toward the upper-left (screen space, DEFER),
//  so the cut to ch2's fresh page lands as the page turns. Fresh paper shows under the lifted corner.
function c1_pageCurl() {
  const k = EZ.i2(seg(TT, DURATION - 0.7, DURATION)); if (k <= 0) return;
  const f = () => {
    const s = lerp(40, 1250, k), A = [W - s, H], Bp = [W, H - s * 0.78], Cc = [W, H];
    // reflect the corner across the fold line A–B: the flap's tip
    const dx = Bp[0] - A[0], dy = Bp[1] - A[1], L2 = dx * dx + dy * dy, u = ((Cc[0] - A[0]) * dx + (Cc[1] - A[1]) * dy) / L2;
    const F = [A[0] + u * dx, A[1] + u * dy], Pt = [2 * F[0] - Cc[0], 2 * F[1] - Cc[1]];
    // the next page under the corner
    ctx.save(); ctx.fillStyle = SK.paper; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...Bp); ctx.lineTo(...Cc); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 0.18; ctx.fillStyle = '#7d5c30'; ctx.fill(); ctx.restore();
    smudge((A[0] + Bp[0]) / 2 + 30, (A[1] + Bp[1]) / 2 + 30, s * 0.42, 40 + s * 0.05, 0.22, Math.atan2(dy, dx));
    // the flap (back of the sheet) with a soft shadow, a curl shade along the fold, and a graphite edge
    const Pf = [A, Pt, Bp];
    ctx.save(); ctx.shadowColor = 'rgba(60,48,36,0.38)'; ctx.shadowBlur = 30; ctx.shadowOffsetX = -12; ctx.shadowOffsetY = -10;
    ctx.fillStyle = '#ebe1cb'; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...Pt); ctx.lineTo(...Bp); ctx.closePath(); ctx.fill(); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...Pt); ctx.lineTo(...Bp); ctx.closePath(); ctx.clip();
    const g = ctx.createLinearGradient(F[0], F[1], Pt[0], Pt[1]); g.addColorStop(0, 'rgba(120,100,80,0.28)'); g.addColorStop(0.35, 'rgba(255,253,245,0.25)'); g.addColorStop(1, 'rgba(120,100,80,0.06)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    gline(closeP(Pf), { w: 3.5, key: 'c1curl', col: SK.graph, second: false, amp: 0.8 });
  };
  if (DEFER) DEFER.push(f); else f();
}

// ---- the hero across the whole chapter
function c1_heroAll() {
  const T = c1_T, [hx0, hy0, r] = c1_HERO;
  if (TT < T.hero) return;
  const p = popS(T.hero);
  // position: street → runs right (h4) → walks to the map (h5)
  const run = seg(TT, T.run, T.land), runE = EZ.io(run), walk = seg(TT, T.walk, T.walk + 0.85), walkE = EZ.io(walk);
  let x = lerp(hx0, c1_HERO2[0], runE), y = lerp(hy0, c1_HERO2[1], runE);
  x = lerp(x, c1_HERO3[0], walkE); y = lerp(y, c1_HERO3[1], walkE);
  const moving = (run > 0 && run < 1) || (walk > 0 && walk < 1);
  if (moving) y -= 34 * Math.abs(Math.sin(TT * 11));
  // shiver in the cold (h3), until it runs off
  const cold = seg(TT, T.ret - 0.2, T.ret + 0.1) * (1 - seg(TT, T.run, T.run + 0.2));
  if (cold > 0) x += (B % 2 ? 3.5 : -3.5) * cold;
  // mood / look
  let mood = 'calm', look = [0.2, -0.1];
  if (TT > T.hot) look = [0.7, 0.2];
  if (TT > T.cool) look = [0.5, -0.4];
  if (TT > T.scarf) mood = 'puzzled';
  if (TT > T.land - 0.2) { mood = 'puzzled'; look = [0, -0.8]; }
  if (TT > T.he) look = [-0.8, -0.5];
  if (TT > T.dong) look = [0.8, -0.5];
  if (TT > T.walk) { mood = 'calm'; look = [0.8, -0.2]; }
  if (TT > T.sg) mood = 'wow';
  if (TT > T.sgSun + 0.6) mood = 'happy';
  const bob = moving ? 0 : Math.sin(TT * 3) * 0.02;
  const rr = r * p, rot = (TT > T.land && TT < T.walk) ? 0.06 * Math.sin(TT * 2.2) : 0;
  hero(x, y, rr, { mood, look, legs: true, step: moving ? Math.sin(TT * 11) : 0, sx: 1 + bob, sy: 1 - bob, rot,
    arms: (TT > T.land && TT < T.walk) ? [null, 2.2] : null });
  // sweat in July
  const sw = ev(T.heat, 0.3) * (1 - seg(TT, T.cool - 0.2, T.cool + 0.2));
  if (sw > 0) for (let i = 0; i < 2; i++) { const t0 = T.heat + i * 0.45, k = mod(TT - t0, 0.9) / 0.9; if (TT > t0) alphaDo(sw, () => sweat(x + (i ? -1 : 1) * rr * 0.92, y - rr * 0.35, k, 'c1sw' + i)); }
  // scarf + breath in January (scarf put away as it heads to Sài Gòn)
  const sc = ev(T.scarf, 0.5) * (1 - seg(TT, T.walk, T.walk + 0.5));
  if (sc > 0) heroScarf(x, y, rr, sc);
  const brA = 1 - seg(TT, T.run, T.run + 0.3);
  if (TT > T.ret && brA > 0) alphaDo(brA, () => c1_breath(x - rr * 0.1, y + rr * 0.35, T.ret));
}

for (const id of IDS) SCENES[id] = c1_scene;
