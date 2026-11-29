// =====================================================================
//  sc-light.js — the light scenes (owned by the sc-light agent; prefix LI_).
//  hook   (0–7.0)       branchWorld in autumn: the hero is a yellow-orange leaf. "màu mới?" pops, ink X on "không phải".
//                       On "nằm sẵn" the season REWINDS: a paper calendar flips 10 → 9 → 8 → 7, the sky turns summer blue,
//                       the green panels grow back (hero + side leaves). On "suốt cả mùa hè" panel 6 peels up like a
//                       sticker showing the yellow under it ("vàng ở dưới"), then lies back down by 6.3.
//  green  (7.0–13.25)   summer sky wall, the hero on a short twig, a paper sun top-left. Three wavy light arrows (red,
//                       blue, green): red + blue end INSIDE the leaf and sink into it (absorbed → "quang hợp" + a sugar
//                       cube), green stops on the leaf surface and bounces off to an eye at the right, then travels into it.
//  hidden (13.25–18.0)  a close look on a cream wall, hero at [540, 800, 300]. Bars "diệp lục" vs "vàng cam" (≈ 4 : 1);
//                       panel 7 peels up on "che kín", "ca-rô-tê-nô-ít" points under the flap; the flap is down by 17.3.
// =====================================================================
const LI_HID = [540, 800, 300];

// a wavy light arrow drawn only between fractions a..b of the path P0 → P1 (the wave stays put in space as it moves)
function LI_ray(P0, P1, a, b, col, key, o = {}) {
  a = clamp(a); b = clamp(b);
  const L = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]);
  if ((b - a) * L < 34) return;
  const A = [lerp(P0[0], P1[0], a), lerp(P0[1], P1[1], a)], B = [lerp(P0[0], P1[0], b), lerp(P0[1], P1[1], b)];
  waveArrow(A[0], A[1], B[0], B[1], { col, key, w: 10, amp: 11, head: 26, ph: -a * L / 24, ...o });
}

// ---------------------------------------------------------------------
//  HOOK (0–7.0) — "Màu vàng của lá mùa thu không phải mới có: nó đã nằm sẵn trong lá suốt cả mùa hè."
// ---------------------------------------------------------------------
SCENES.hook = function () {
  const tVang = VW('hook', 'vàng'), tKhong = VW('hook', 'không'), tNam = VW('hook', 'nằm'), tSuot = VW('hook', 'suốt');
  // the rewind: sky, green panels, side leaves (summer comes back)
  const rw = EZ.io(seg(TT, tNam - 0.05, tNam + 0.9));
  const gr = EZ.io(seg(TT, tNam + 0.05, tNam + 0.85));
  const sky = mixC(COL.skyAut, COL.sky, rw);
  branchWorld({ sky, sideLeaves: { green: gr, red: 0, warm: lerp(0.5, 0.3, rw) } });

  // the calendar (top right): "tháng 10", flips back page by page to "tháng 7" on "nằm sẵn"
  const cs = pop(0.25, SPRING.smooth);
  if (cs > 0.01) {
    const flips = [0, 1, 2].map((i) => tNam - 0.1 + i * 0.22);
    let n = 10; for (const f of flips) if (TT > f + 0.11) n--;
    let sy = 1; for (const f of flips) { const u = seg(TT, f, f + 0.22); if (u > 0 && u < 1) sy = Math.abs(Math.cos(Math.PI * u)); }
    const cx = 805, cy = 470 + 4 * Math.sin(TT * 1.6), rt = 0.04 + 0.015 * Math.sin(TT * 1.3);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rt); ctx.scale(cs, cs * Math.max(0.05, sy));
    cut(rect(-125, -82, 250, 170, 8), PAL.paper, { key: 'licalp', sb: 8, sy: 5, grain: false });
    cut(rect(-125, -82, 250, 42, 8), '#9a8f84', { key: 'licalb', shadow: false, grain: false, tear: 0.3 });
    for (const rx of [-70, 70]) cut(capsulePts(rx, -98, rx, -66, 14, 4), PAL.ink, { key: 'licalr' + rx, shadow: false, grain: false, tear: 0 });
    vtext('tháng ' + n, 0, 52, 56, { col: COL.text });
    ctx.restore();
  }

  // "màu mới?" — pops on "màu vàng", crossed out on "không phải", folds away after
  const qs = pop(tVang - 0.1) * (1 - EZ.i2(seg(TT, 3.75, 4.05)));
  if (qs > 0.01) {
    const TX = 400, TY = 452 + 3 * Math.sin(TT * 2);
    ctx.save(); ctx.translate(TX, TY); ctx.scale(qs, qs); ctx.translate(-TX, -TY);
    tag('màu mới?', TX, TY, 58, { rot: -0.04 });
    if (TT > tKhong) {
      const w = handW('màu mới?', 58) + 56;
      ink([[TX - w / 2, TY - 40], [TX + w / 2, TY + 40]], { w: 11, color: PAL.ink, amt: 0.5, key: 'lix1', frac: seg(TT, tKhong, tKhong + 0.22) });
      ink([[TX - w / 2, TY + 40], [TX + w / 2, TY - 40]], { w: 11, color: PAL.ink, amt: 0.5, key: 'lix2', frac: seg(TT, tKhong + 0.2, tKhong + 0.42) });
    }
    ctx.restore();
  }

  // the peel: panel 6 (left side, band 3) lifts like a sticker on "suốt cả mùa hè", back down by 6.3
  const lk = EZ.io(seg(TT, tSuot, tSuot + 0.35)) * (1 - EZ.io(seg(TT, 5.95, 6.28)));
  // "vàng ở dưới" — a yellow tag at the left with an arrow under the flap (the arrow pulls back before the bridge)
  const vs = pop(tSuot + 0.1);
  const ar = seg(TT, tSuot + 0.2, tSuot + 0.45) * (1 - seg(TT, 6.0, 6.3));

  // the hero: autumn → green; happy, waves hello, wow at the X, looks at the calendar during the rewind
  const warm = lerp(0.5, 0.3, rw);
  const green = TT < 6.45 ? gr : 1;
  const mood = TT > tKhong - 0.05 && TT < tNam - 0.4 ? 'wow' : TT > tSuot - 0.1 && TT < 6.25 ? 'wow' : 'happy';
  const look = TT < tVang ? 0 : TT < 3.9 ? -0.6 : TT < 5.3 ? 0.7 : TT < 6.2 ? -0.7 : 0.3 * Math.sin((TT - 6.2) * 4);
  const wave = EZ.o2(seg(TT, 0.15, 0.5)) * (1 - EZ.io(seg(TT, 1.6, 2.0))) + 0.8 * Math.sin(Math.PI * seg(TT, tNam + 0.9, tSuot - 0.05));
  heroLeaf(HOME[0], HOME[1], HOME[2], { ...LEAF(TT), green, warm: TT < 6.45 ? warm : LEAF(TT).warm, mood, look, wave, lift: lk > 0.001 ? { j: 6, k: lk } : null });
  if (ar > 0.01) simpleArrow(372, 618, 492, 628, { col: PAL.ink, w: 7, head: 20, key: 'livua', part: ar });
  if (vs > 0.01) tag('vàng ở dưới', 205, 600 + 3 * Math.sin(TT * 2.2), 52, { s: vs, rot: -0.05, fill: COL.car });
  viTag('01', TITLES.hook);
};

// ---------------------------------------------------------------------
//  GREEN (7.0–13.25) — "Mùa hè, diệp lục hút ánh sáng đỏ và xanh lam để quang hợp, hắt lại màu xanh lục."
// ---------------------------------------------------------------------
const LI_SUN = [175, 500];
const LI_EYE = [868, 440];
SCENES.green = function () {
  const tDiep = VW('green', 'diệp'), tHut = VW('green', 'hút'), tDo = VW('green', 'đỏ'), tXanh = VW('green', 'xanh'),
    tQuang = VW('green', 'quang'), tHat = VW('green', 'hắt'), tXanh2 = VW('green', 'xanh', 2);
  // summer sky wall, a soft far hill, one cloud, the short twig
  cut(rect(-40, -40, W + 80, H + 80, 0), COL.sky, { key: 'ligsky', shadow: false, tear: 0, grain: 0.3 });
  const cx = 820 + 50 * Math.sin(TT * 0.45);
  cut(ellipsePts(cx, 1000, 110, 36, 0, 20), PAL.paper, { key: 'ligcl', sb: 6, sy: 3, grain: false });
  cut(ellipsePts(cx + 46, 976, 60, 32, 0, 18), PAL.paper, { key: 'ligcm', shadow: false, grain: false });
  twig(-60, 1150, 640, 1100, 64, { key: 'ligtw' });

  // the sun (top-left), breathing a little
  const ss = pop(E0 + 0.1, SPRING.smooth);
  if (ss > 0.01) sunDisc(LI_SUN[0], LI_SUN[1], 78 * ss * (1 + 0.03 * Math.sin(TT * 3)), { key: 'ligsun', k: 0.8 + 0.2 * Math.sin(TT * 2) });

  // the light arrows: start at the sun's rim
  const S0 = (ang) => [LI_SUN[0] + Math.cos(ang) * 105, LI_SUN[1] + Math.sin(ang) * 105];
  const R1 = [478, 745], B1 = [520, 678], G1 = [592, 692];          // red + blue end deep INSIDE the blade; green hits the blade's face (upper right)
  const R0 = S0(0.85), B0 = S0(0.35), G0 = S0(-0.15);              // three separate rays fanned around the sun's rim
  const G2 = [LI_EYE[0] - 70, LI_EYE[1] + 14];                    // out again up-right: a clear V at G1
  // red + blue: grow on "hút ánh sáng đỏ" / "xanh lam", sink into the leaf from "quang hợp"
  const rIn = EZ.o2(seg(TT, tHut + 0.1, tDo + 0.1)), bIn = EZ.o2(seg(TT, tDo + 0.05, tXanh));
  const sink = EZ.i2(seg(TT, tQuang - 0.1, tQuang + 0.6)), sinkB = EZ.i2(seg(TT, tQuang + 0.05, tQuang + 0.75));
  // green: grows after blue, waits on the surface; bounces off on "hắt lại"; the light travels on into the eye
  const gIn = EZ.o2(seg(TT, tXanh - 0.1, tXanh + 0.45));
  const gOut = EZ.o2(seg(TT, tHat, tHat + 0.45));
  const gGo = EZ.i2(seg(TT, tXanh2 - 0.1, 12.6));
  const LI_arrows = () => {
  // absorption: a small ring where each arrow sinks in
  // rings: red + blue swallowed (bold, two each); green hits the surface (on arrival and again as it bounces)
  for (const [P, t0, c, k] of [[R1, tQuang + 0.3, COL.lightR, 'r'], [B1, tQuang + 0.45, COL.lightB, 'b'], [G1, tXanh + 0.4, COL.lightG, 'g'], [G1, tHat - 0.05, COL.lightG, 'g2']]) {
    for (const d of [0, 0.25]) {
      const u = seg(TT, t0 + d, t0 + d + 0.55);
      if (u > 0 && u < 1) ink(arcPts(P[0], P[1], 16 + 40 * EZ.o2(u), 0, TAU, 22), { w: 12 * (1 - u) + 2, color: c, amt: 0.2, key: 'liab' + k + d });
    }
  }
  LI_ray(R0, R1, sink, rIn, COL.lightR, 'lir');
  LI_ray(B0, B1, sinkB, bIn, COL.lightB, 'lib');
  // green in: tail chases toward the leaf once the light goes on to the eye
  LI_ray(G0, G1, EZ.i2(seg(gGo, 0, 0.5)), gIn, COL.lightG, 'ligi');
  LI_ray(G1, G2, EZ.i2(seg(gGo, 0.35, 1)), gOut, COL.lightG, 'ligo');
  };

  // the eye (looking left at the leaf): arrives before "hắt lại", opens wide when the green reaches it
  const es = pop(tHat - 0.5);
  if (es > 0.01) {
    const wide = 1 + 0.18 * EZ.o2(seg(TT, tXanh2 - 0.1, tXanh2 + 0.3));
    eyeIcon(LI_EYE[0], LI_EYE[1] + 4 * Math.sin(TT * 2.4), 62 * es * wide, -1, { key: 'ligeye' });
  }

  // "diệp lục" with a green underline (right of the leaf), pointing at a green panel
  const dl = pop(tDiep, SPRING.smooth);
  if (dl > 0.01) {
    vlabel('diệp lục', 812, 880, tDiep, 60);
    ink([[715, 902], [910, 898]], { w: 9, color: COL.chl, amt: 0.4, key: 'lidlu', frac: seg(TT, tDiep + 0.1, tDiep + 0.45) });
    simpleArrow(730, 840, 650, 800, { col: PAL.ink, w: 6, head: 18, key: 'lidla', part: seg(TT, tDiep + 0.2, tDiep + 0.5) });
  }
  // "quang hợp" + a sugar cube made by the leaf (lower left)
  const qh = pop(tQuang);
  if (qh > 0.01) tag('quang hợp', 230, 930 + 3 * Math.sin(TT * 2), 54, { s: qh, rot: -0.04 });
  const cs = pop(tQuang + 0.35);
  if (cs > 0.01) {
    const cy = 1035 + 6 * Math.sin(TT * 3);
    ctx.save(); ctx.translate(250, cy); ctx.scale(cs, cs); ctx.translate(-250, -cy);
    sugarCube(250, cy, 30, { key: 'ligcube', a: 0.15 + 0.08 * Math.sin(TT * 2) });
    ctx.restore();
  }

  // the hero: calm → happy when it eats the light, watches the green go to the eye
  const mood = TT < tHut ? 'calm' : TT < tQuang ? 'focus' : 'happy';
  const look = TT < tHut ? 0.3 * Math.sin(TT * 2) : TT < tHat ? -0.8 : TT < 12.65 ? 0.8 : 0.2 * Math.sin((TT - 12.65) * 5);
  heroLeaf(HOME[0], HOME[1], HOME[2], { ...LEAF(TT), mood, look });
  LI_arrows();
  viTag('02', TITLES.green);
};

// ---------------------------------------------------------------------
//  HIDDEN (13.25–18.0) — "Diệp lục nhiều đến mức che kín lớp sắc tố vàng cam nằm ngay bên dưới."
// ---------------------------------------------------------------------
SCENES.hidden = function () {
  const tNhieu = VW('hidden', 'nhiều'), tChe = VW('hidden', 'che'), tSac = VW('hidden', 'sắc'), tVang = VW('hidden', 'vàng');
  cut(rect(-40, -40, W + 80, H + 80, 0), PAL.cream, { key: 'lihw', shadow: false, tear: 0, grain: 0.3 });
  // a soft paper floor shadow under the petiole so the leaf is not floating on nothing
  cut(ellipsePts(540, 1236, 210, 22, 0, 24), '#e6dac0', { key: 'lihfl', shadow: false, tear: 0.5, grain: false });

  // the ratio bars (top): "diệp lục" long green bar, "vàng cam" ~1/4 as long, "≈ 4 : 1"
  const b1 = EZ.o3(seg(TT, tNhieu - 0.05, tNhieu + 0.55)), b2 = EZ.o3(seg(TT, tNhieu + 0.25, tNhieu + 0.6));
  const bx = 300, bl = 300, br = 0.012 * Math.sin(TT * 2.6);
  vlabel('diệp lục', 175, 432, tNhieu - 0.15, 52);
  vlabel('vàng cam', 175, 506, tNhieu + 0.1, 52);
  if (b1 > 0.01) cut(rect(bx, 400, bl * b1 * (1 + br), 40, 8), COL.chl, { key: 'lihb1', sb: 4, sy: 3, grain: false, crayon: COL.chlD, crAl: 0.16, crPer: 70 });
  if (b2 > 0.01) cut(rect(bx, 474, (bl / 4) * b2 * (1 - br), 40, 8), COL.car, { key: 'lihb2', sb: 4, sy: 3, grain: false, crayon: COL.carD, crAl: 0.16, crPer: 70 });
  vlabel('≈ 4 : 1', 820, 470, tNhieu + 0.6, 60, { weight: 700 });

  // panel 7 (right side, band 3) peels up on "che kín", shows the yellow under it, lies back down by 17.3
  const lk = 0.72 * EZ.io(seg(TT, tChe, tChe + 0.8)) * (1 - EZ.io(seg(TT, 16.6, 17.3))) + 0.04 * Math.sin(TT * 4) * seg(TT, tChe + 0.8, tChe + 1.2) * (1 - seg(TT, 16.3, 16.6));
  // the carotenoid tag + an arrow under the flap (the arrow pulls back as the flap closes)
  const ar = seg(TT, tSac, tSac + 0.3) * (1 - seg(TT, 16.55, 16.95));
  const mood = TT < tNhieu ? 'calm' : TT < tChe + 0.2 ? 'wow' : TT < 16.6 ? 'happy' : 'calm';
  const look = TT < tNhieu ? 0.3 * Math.sin(TT * 2) : TT < tChe ? -0.7 : TT < 16.8 ? 0.8 : 0.25 * Math.sin((TT - 16.8) * 4);
  heroLeaf(LI_HID[0], LI_HID[1], LI_HID[2], { ...LEAF(TT), mood, look, lift: lk > 0.001 ? { j: 7, k: lk } : null });
  const ts = pop(tSac - 0.05);
  if (ts > 0.01) tag('ca-rô-tê-nô-ít', 700, 1078 + 3 * Math.sin(TT * 2.1), 50, { s: ts, rot: -0.03, fill: COL.car });
  if (ar > 0.01) simpleArrow(742, 1040, 630, 690, { col: PAL.ink, w: 7, head: 22, key: 'lihca', part: ar });
  viTag('03', TITLES.hidden);
};
