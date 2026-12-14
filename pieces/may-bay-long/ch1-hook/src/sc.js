// =====================================================================
//  SCENES — chapter 1 "Mở đầu" (owned by the chapter agent). ONE page, drawn by ONE function for every era
//  (what was drawn earlier stays, in its finished state). Everything stays inside the 1920×1080 page; the camera
//  zooms (z 1.0–1.55) into the region being talked about and pulls back to the whole page at the end.
//  Page map:
//    centre/top   THE SHARED OPENING LAYOUT: horizon y 860 (x 120–1800), clouds (380, 300) / (1500, 220),
//                 planeSide(860, 380, 1, { rot: 0.12, gear: 0 }), "575 tấn" at (860, 650), hero r 60 at (1350, 560)
//    bottom-left  h1 scooters (y 840, x 300→1000) → faded in h3 → h5 taped card: wing section + blue airflow + "?"
//    bottom-right h4 the textbook (two pages): textbook wing, "dài" / "ngắn" paths, red cross + "sai?"
//    top-right    h6 a small plane looping round the cloud (upside down at the top), "!" and a gift box "?"
//  Colour: terracotta = hero · blue = air (h5 flow) · graphite = weight arrow, wind ticks, waves · yellow = the one
//  highlight ("575 tấn") · red = the textbook cross + "sai?" (the tag underline has faded by then).
// =====================================================================
TITLES.h1 = '"575 tấn" viết to giữa trang (dạ quang), hàng 5 xe máy, "≈ 6.000 xe máy"';
TITLES.h2 = 'máy bay hai tầng vẽ dần (chì → mực), "575 tấn" trượt xuống dưới bụng, mũi tên chì trọng lượng';
TITLES.h3 = 'máy bay ngóc mũi leo, mây trôi, vạch gió; xe máy mờ, sóng biển; Gió xuất hiện "wow"; lùi ra cả bố cục';
TITLES.h4 = 'camera xuống góc dưới phải: trang sách giáo khoa, cánh + đường "dài"/"ngắn", gạch chéo đỏ "sai?"';
TITLES.h5 = 'thẻ dán góc dưới trái: mặt cắt cánh, 4 dòng khí xanh, Gió cưỡi dòng khí, dấu "?" sau cánh';
TITLES.h6 = 'góc trên phải: máy bay nhỏ nhào lộn vòng quanh mây (lộn ngược ở đỉnh), "!", hộp quà "?"; lùi ra cả trang';

// ---- layout (shared opening layout — keep exact)
const c1_HZ = 860;
const c1_CLOUDS = [[380, 300, 1.0], [1500, 220, 0.9]];
const c1_HERO = [1350, 560, 60];
const c1_LBL = [860, 650];
const c1_BIKES = [300, 475, 650, 825, 1000];
const c1_BOOK = [1060, 645, 680, 290];                  // x, y, w, h (spine at x 1400)
const c1_CARD = [170, 580, 560, 370];
const c1_WING5 = { x: 370, y: 760, c: 260, aoa: 0.14 };
const c1_FLOWS = [-120, -55, 55, 110];
const c1_LOOP = [1500, 252, 140];                       // loop centre + radius (round the right cloud)
const c1_GIFT = [1695, 505];

// ---- times (from the voice)
const c1_T = {
  num: VW('h1', 'Năm') - 0.1, hi: VW('h1', 'tấn') + 0.05, bikes: VW('h1', 'Nặng') - 0.1, bikeLbl: VW('h1', 'sáu'),
  slide: ET('h2') + 0.15, pen: ET('h2') + 0.25, ink: VW('h2', 'tối'), wt: VW('h2', 'hai') - 0.05,
  climb: VW('h3', 'rời'), ocean: VW('h3', 'đại'), heroIn: VW('h3', 'chẳng') - 0.1, air: VW('h3', 'không'),
  book: VW('h4', 'lời') - 0.1, foil: VW('h4', 'lời') + 0.6, lines: VW('h4', 'lời') + 0.8, up: VW('h4', 'nhiều'), dn: VW('h4', 'từng'),
  sai: VW('h4', 'lại') - 0.05,
  hop5: ET('h5') + 0.15, card: ET('h5') + 0.05, foil5: ET('h5') + 0.6, flows: ET('h5') + 1.0, ride: VW('h5', 'cánh') + 0.2,
  q5: VW('h5', 'không') - 0.05,
  hop6: ET('h6') + 0.1, gift: VW('h6', 'bất') - 0.1, loop: VW('h6', 'máy') - 0.3, top: VW('h6', 'lộn'), bang: VW('h6', 'lộn') - 0.05,
};

// ---- the textbook (and the waves it covers) is wiped once its point is made (h5), the card once h6 starts
let c1_A = 1;
const c1_fadeBook = () => 1 - seg(TT, ET('h5') + 0.1, ET('h5') + 0.7);
// ---- a wood-brown pencil (yellow is kept for the Sun / the one highlight)
function c1_pencil(tx, ty, ang, s = 1) {
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(ang); ctx.scale(s, s);
  gfill([[0, 0], [38, -13], [38, 13]], SK.wood, { off: [0, 0], key: 'c1pt1', amp: 0.6 });
  gfill([[0, 0], [12, -4], [12, 4]], SK.lead, { off: [0, 0], key: 'c1pt2', amp: 0.3 });
  const body = [[38, -13], [250, -13], [250, 13], [38, 13]];
  gfill(body, '#b48a62', { off: [3, 2], key: 'c1pt3', amp: 0.8 });
  gfill([[250, -14], [278, -14], [278, 14], [250, 14]], '#b9b3a8', { off: [0, 0], key: 'c1pt5', amp: 0.6 });
  gfill([[278, -13], [300, -12], [302, 12], [278, 13]], '#d9cbb8', { off: [0, 0], key: 'c1pt6', amp: 0.6 });
  gline([[0, 0], [38, -13], [300, -13], [302, 12], [38, 13], [0, 0]], { w: 3.2, key: 'c1pt7', amp: 0.8, second: false });
  ctx.restore();
}
// ---- a label with real alpha (handLetter sets globalAlpha itself, so alphaDo cannot fade it)
function c1_label(str, x, y, size, t0, o = {}) {
  if (TT < t0) return null;
  const a = c1_A * (o.a ?? 1) * (o.t1 == null ? 1 : 1 - seg(TT, o.t1 - 0.3, o.t1)); if (a <= 0.01) return null;
  return handLetter(str, x, y, size, { face: 'hand', align: o.align ?? 'center', col: o.col ?? SK.ink, reveal: ev(t0, o.d ?? 0.4), key: 'c1lb' + str, a, rot: o.rot });
}

// ---- camera: keyframes in GLOBAL time (continuous across every era boundary), monotone cubic between them.
//  Frame always on paper: z ≥ 1, centre x in [960/z, 1920 − 960/z], y in [540/z, 1080 − 540/z].
const c1_CK = [   // [t, z, world x at screen centre, world y at screen centre]
  [0.0, 1.0, 960, 540],
  [2.0, 1.16, 900, 520],                 // h1 push in on the number
  [ET('h2'), 1.10, 940, 560],            // ... drift down to the scooters
  [ET('h2') + 2.2, 1.12, 905, 492],      // h2 up to the plane being drawn
  [ET('h3'), 1.12, 900, 486],
  [ET('h3') + 2.6, 1.0, 960, 540],       // h3 pull back to the whole layout
  [ET('h4'), 1.02, 975, 545],
  [ET('h4') + 1.5, 1.5, 1280, 716],      // h4 down to the textbook (bottom right)
  [ET('h5'), 1.54, 1296, 728],
  [ET('h5') + 1.35, 1.5, 640, 718],      // h5 across to the card (bottom left)
  [ET('h6'), 1.54, 622, 726],
  [ET('h6') + 1.5, 1.12, 1063, 490],     // h6 back out to the plane + the loop (top right); book / card are gone
  [VW('h6', 'lộn') + 0.35, 1.14, 1066, 488],
  [DURATION - 0.5, 1.0, 960, 540],       // pull back: the whole page for the last 0.5 s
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
  // keep the frame on paper whatever the spline does
  const z = Math.max(1, out[0]), hx = 960 / z, hy = 540 / z;
  return [z, clamp(out[1], hx, 1920 - hx), clamp(out[2], hy, 1080 - hy)];
}

// ---- a graphite cloud (row of arcs on a flat base)
function c1_cloud(x, y, s, o = {}) {
  const key = o.key || 'c1cl', part = o.part ?? 1; if (part <= 0) return;
  alphaDo(o.a ?? 1, () => {
    const P = [...arcPts(x - 70 * s, y, 42 * s, Math.PI, Math.PI * 1.75, 10), ...arcPts(x - 8 * s, y - 18 * s, 56 * s, Math.PI * 1.15, Math.PI * 1.9, 12),
      ...arcPts(x + 62 * s, y - 2 * s, 42 * s, Math.PI * 1.2, Math.PI * 2, 10), [x + 104 * s, y + 4 * s], [x - 112 * s, y + 4 * s]];
    if (part >= 1) gfill(P, SK.sheet, { key: key + 'f', a: 0.6 });
    gpencil(P, { w: 3.2, key: key + 'o', part, a: 0.85, closed: true });
  });
}

// ---- the plane pose (h2: slightly lower, flatter; h3 'rời': climbs into the layout pose)
function c1_pose() {
  const k = EZ.io(seg(TT, c1_T.climb, c1_T.climb + 1.6)), bob = TT > c1_T.climb ? Math.sin((TT - c1_T.climb) * 1.7) * 4 * k : 0;
  return { x: 860, y: lerp(412, 380, k) + bob, rot: lerp(0.04, 0.12, k) };
}

// ---- the scooters (h1) and their label; faded out in h3 (the plane is over the ocean now)
function c1_bikes() {
  const fade = 1 - seg(TT, c1_T.ocean + 0.2, c1_T.ocean + 1.2); if (fade <= 0.01) return;
  c1_BIKES.forEach((x, i) => {
    const t0 = c1_T.bikes + i * 0.36; if (TT < t0) return;
    const p = EZ.back(seg(TT, t0, t0 + 0.3)), dx = (1 - seg(TT, t0, t0 + 0.4)) * -40;
    motorbike(x + dx, c1_HZ - 20 + 20 * p, 0.8, { key: 'c1mb' + i, part: ev(t0, 0.35), a: fade * seg(TT, t0, t0 + 0.15) });
  });
  c1_label('≈ 6.000 xe máy', 1110, 822, 54, c1_T.bikeLbl, { align: 'left', a: fade, d: 0.5 });
}

// ---- "575 tấn": big in the middle (h1), slides under the plane's belly (h2). One highlight on the page.
function c1_number() {
  if (TT < c1_T.num) return;
  const k = EZ.io(seg(TT, c1_T.slide, c1_T.slide + 0.8));
  const x = lerp(900, c1_LBL[0], k), y = lerp(480, c1_LBL[1], k), s = lerp(2.6, 1, k), str = '575 tấn', size = 64, w = letterW(str, size, 'hand');
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  highlight(-w / 2, w / 2, -size * 0.28, size * 0.62, ev(c1_T.hi, 0.45), { key: 'c1hi' });
  handLetter(str, 0, 0, size, { face: 'hand', key: 'c1num', reveal: ev(c1_T.num, 1.0), jit: 0.6 });
  ctx.restore();
}

// ---- the airliner: pencil construction lines, then the ink plane revealed nose → tail with the pencil at the edge
function c1_plane() {
  const T = c1_T, P = c1_pose();
  if (TT < T.pen) return P;
  // pencil construction (stays faint under the ink)
  const pk = ev(T.pen, 0.9), pa = 0.75 - 0.4 * seg(TT, T.ink + 1.2, T.ink + 1.8);
  const body = [planePt(-410, 0, P.x, P.y, 1, P.rot), planePt(0, -64, P.x, P.y, 1, P.rot), planePt(410, -50, P.x, P.y, 1, P.rot), planePt(0, 64, P.x, P.y, 1, P.rot)];
  const BP = resample([body[0], body[1], body[2], body[3], body[0]], false, 20);
  gpencil(BP, { w: 2.4, key: 'c1cb', part: pk, a: pa });
  gpencil([planePt(-140, 30, P.x, P.y, 1, P.rot), planePt(200, 40, P.x, P.y, 1, P.rot)], { w: 2.4, key: 'c1cw', part: seg(pk, 0.5, 1), a: pa });
  gpencil([planePt(260, -60, P.x, P.y, 1, P.rot), planePt(360, -225, P.x, P.y, 1, P.rot)], { w: 2.4, key: 'c1cf', part: seg(pk, 0.7, 1), a: pa });
  if (TT < T.pen + 0.9 && TT < T.ink) { const e = writeEnd(BP, pk); c1_pencil(e[0], e[1], -0.6, 0.5); }
  // ink plane, revealed left → right
  const ik = EZ.io(ev(T.ink, 1.3));
  if (ik > 0) {
    const xr = lerp(380, 1360, ik);
    ctx.save(); if (ik < 1) { ctx.beginPath(); ctx.rect(-200, -200, xr + 200, 1500); ctx.clip(); }
    planeSide(P.x, P.y, 1, { rot: P.rot, gear: 0, key: 'c1pl' });
    ctx.restore();
    if (ik < 1) c1_pencil(xr, P.y + 20 - 60 * Math.sin(ik * 9), -0.55, 0.5);
  }
  return P;
}

// ---- weight: a chunky graphite arrow down from the belly (follows the plane)
function c1_weight(P) {
  const k = EZ.o2(ev(c1_T.wt, 0.6)); if (k <= 0) return;
  const a = planePt(178, 60, P.x, P.y, 1, P.rot);
  forceArrow(a[0], a[1] + 6, a[0], a[1] + 168, { col: SK.graphL, w: 34, part: k, key: 'c1wt' });
}

// ---- h3 wind: graphite ticks streaming back (right) past the plane + small cloud wisps drifting right
function c1_wind(P) {
  const k = seg(TT, c1_T.climb - 0.3, c1_T.climb + 0.6) * (1 - seg(TT, ET('h4') + 0.2, ET('h4') + 0.9)); if (k <= 0) return;
  const rows = [[-50, 0.0], [20, 0.37], [85, 0.71]];
  rows.forEach(([ly, ph], i) => {
    const u = mod((TT - c1_T.climb) * 0.75 + ph, 1), base = planePt(420, ly, P.x, P.y, 1, P.rot);
    const x0 = base[0] + 30 + u * 300, L = 120;
    alphaDo(k * Math.sin(Math.PI * u), () => gpencil([[x0, base[1] + 6 * i], [x0 + L, base[1] + 6 * i + 10]], { w: 3, key: 'c1wd' + i, a: 0.8 }));
  });
  // two wisps, crossing the sky behind the plane (left → right = air flowing back past the plane)
  [[c1_T.climb, 140, 0.55], [c1_T.climb + 2.6, 770, 0.45]].forEach(([t0, y, s], i) => {
    const u = (TT - t0) / 5.2; if (u <= 0 || u >= 1) return;
    c1_cloud(lerp(180, 1720, u), y, s, { key: 'c1wsp' + i, a: 0.7 * Math.sin(Math.PI * u) });
  });
}

// ---- h3 ocean under the horizon (graphite)
function c1_waves() {
  const k = ev(c1_T.ocean, 0.8); if (k <= 0) return;
  [[1120, 900, 260], [1420, 930, 300], [1560, 892, 180]].forEach(([x, y, L], i) => {
    const P = []; for (let j = 0; j <= 16; j++) { const v = j / 16; P.push([x + v * L, y + Math.sin(v * TAU * 2 + i) * 7]); }
    gpencil(P, { w: 2.8, key: 'c1wv' + i, part: seg(k, i * 0.2, 0.6 + i * 0.2), a: 0.75 });
  });
}

// ---- h4 the textbook (open, two pages) with the "equal transit" wing, its long / short paths, red cross + "sai?"
function c1_book() {
  const T = c1_T; if (TT < T.book) return;
  const [bx, by, bw, bh] = c1_BOOK, pk = ev(T.book, 0.8), sx = bx + bw / 2;
  const P = sketchBox(bx, by, bw, bh, 10);
  gfill(P, SK.sheet, { key: 'c1bkf', a: seg(pk, 0.2, 0.6) });
  gpencil(P, { w: 2.6, key: 'c1bkp', part: seg(pk, 0, 0.5), a: 0.7 });
  gline(P, { w: 4.5, key: 'c1bki', part: seg(pk, 0.35, 1) });
  gline([[sx, by + 4], [sx - 4, by + bh / 2], [sx, by + bh - 4]], { w: 3.5, key: 'c1bks', part: seg(pk, 0.5, 1) });
  if (pk > 0.6) { smudge(sx - 14, by + bh / 2, 16, bh * 0.45, 0.16 * seg(pk, 0.6, 1)); smudge(sx + 14, by + bh / 2, 16, bh * 0.45, 0.12 * seg(pk, 0.6, 1)); }
  // right page: text lines (pencil)
  [[700, 230], [742, 200], [866, 220], [906, 160]].forEach(([y, L], i) => gpencil([[sx + 40, y], [sx + 40 + L, y]], { w: 3, key: 'c1bt' + i, part: ev(T.lines + i * 0.15, 0.35), a: 0.7 }));
  // left page: the textbook wing + paths
  const fx = 1230, fy = 792, fc = 240;
  if (TT >= T.foil) airfoil({ x: fx, y: fy, c: fc, aoa: 0, part: ev(T.foil, 0.6), key: 'c1bfo', hatch: true });
  const top = airfoilPts(fx, fy, fc, 0).slice(0, 41).map(([x, y]) => [x, y - 26]);
  const upP = [[1100, fy - 20], ...top, [1372, fy - 16]];
  const dnP = [[1100, fy + 30], [1372, fy + 30]];
  ctx.save(); ctx.setLineDash([16, 12]);
  gpencil(upP, { w: 3.4, key: 'c1bup', part: ev(T.up, 0.7), a: 0.95, col: SK.ink });
  gpencil(dnP, { w: 3.4, key: 'c1bdn', part: ev(T.dn, 0.4), a: 0.95, col: SK.ink });
  ctx.restore();
  c1_label('dài', fx, 714, 46, T.up + 0.35);
  c1_label('ngắn', fx, 880, 46, T.dn + 0.25);
  // the page's one red mark: a cross over the diagram + "sai?"
  if (TT >= T.sai) {
    gline([[1104, 704], [1366, 896]], { w: 7, col: SK.red, key: 'c1x1', part: ev(T.sai, 0.22), second: false });
    gline([[1366, 708], [1108, 892]], { w: 7, col: SK.red, key: 'c1x2', part: ev(T.sai + 0.2, 0.22), second: false });
    c1_label('sai?', sx + 170, 822, 76, T.sai + 0.35, { col: SK.red, rot: -0.08 });
  }
}

// ---- h5 the taped card: the real wing section + blue airflow + a big "?" where the air goes
function c1_card() {
  const T = c1_T; if (TT < T.card) return;
  const [cx, cy, cw, ch] = c1_CARD, pk = ev(T.card, 0.7), P = sketchBox(cx, cy, cw, ch, 12);
  gfill(P, SK.sheet, { key: 'c1cdf', a: seg(pk, 0.1, 0.5) });
  gpencil(P, { w: 2.6, key: 'c1cdp', part: seg(pk, 0, 0.5), a: 0.7 });
  gline(P, { w: 4, key: 'c1cdi', part: seg(pk, 0.3, 1) });
  if (pk > 0.5) alphaDo(seg(pk, 0.5, 0.9), () => { tapeStrip(cx + 70, cy + 4, 120, -0.18, 'c1tp1', 40); tapeStrip(cx + cw - 70, cy + 4, 120, 0.16, 'c1tp2', 40); });
  const W0 = { ...WING }; Object.assign(WING, c1_WING5);
  if (TT >= T.foil5) airfoil({ part: ev(T.foil5, 0.6), key: 'c1f5' });
  c1_FLOWS.forEach((h, i) => { if (TT >= T.flows + i * 0.22) flowLine(h, { x0: 196, x1: 600, down: 0.9, part: ev(T.flows + i * 0.22, 0.7), key: 'c1fl' + i, w: 5 }); });
  // three chevrons riding the flow (the air visibly moves)
  [[1, 0.0], [2, 0.45], [3, 0.8]].forEach(([li, ph], i) => {
    const t0 = T.flows + 1.0; if (TT < t0) return;
    alphaDo(seg(TT, t0, t0 + 0.3), () => flowChevron(flowPts(c1_FLOWS[li], { x0: 196, x1: 600, down: 0.9 }), mod((TT - t0) * 0.42 + ph, 1), { key: 'c1cv' + i, s: 20 }));
  });
  Object.assign(WING, W0);
  c1_label('?', 668, 830, 130, T.q5, { d: 0.35 });
}

// ---- h6 the aerobatic plane looping round the right cloud (upside down at the top), its dashed trail, "!", gift box
function c1_loopPlane() {
  const T = c1_T; if (TT < T.loop) return;
  const [lx, ly, r] = c1_LOOP, w = 2.9;
  // angle grows: bottom (π/2) moving left, up the left side, over the top (3π/2, upside down) — phased to be at the top on "lộn"
  const thAt = (t) => Math.PI * 1.5 + TAU + (t - T.top) * w, th = thAt(TT), thS = thAt(T.loop);
  // the dashed trail (pencil): grows behind the plane for the first lap, then the whole loop
  const trail = arcPts(lx, ly, r, Math.max(thS, th - TAU + 0.15), th, 40);
  ctx.save(); ctx.setLineDash([12, 14]); gpencil(trail, { w: 2.6, key: 'c1lt', a: 0.6 }); ctx.restore();
  const px = lx + r * Math.cos(th), py = ly + r * Math.sin(th), a = seg(TT, T.loop, T.loop + 0.25);
  ctx.save(); ctx.translate(px, py); ctx.rotate(th + Math.PI / 2 - Math.PI); ctx.scale(a, a);
  planeSide(0, 10, 0.25, { gear: 0, key: 'c1lp' });
  ctx.restore();
  if (TT >= T.bang) { const s = EZ.back(seg(TT, T.bang, T.bang + 0.3)); ctx.save(); ctx.translate(1712, 238); ctx.scale(s, s); handLetter('!', 0, 0, 120, { face: 'hand', key: 'c1bang', jit: 0.6 }); ctx.restore(); }
}
function c1_gift() {
  const T = c1_T; if (TT < T.gift) return;
  const [gx, gy] = c1_GIFT, k = ev(T.gift, 0.7), wob = Math.sin((TT - T.gift) * 3.2) * 0.04 * (TT > T.gift + 0.7 ? 1 : 0);
  ctx.save(); ctx.translate(gx, gy + 40); ctx.rotate(wob); ctx.translate(-gx, -gy - 40);
  const BX = sketchBox(gx - 56, gy - 34, 112, 76, 6), LID = sketchBox(gx - 64, gy - 56, 128, 24, 5);
  if (k > 0.5) { gfill(BX, SK.sheet, { key: 'c1gbf' }); litHatch(BX, { key: 'c1gbh', gap: 10, a: 0.3 }); gfill(LID, SK.sheet, { key: 'c1glf' }); }
  gline(BX, { w: 4, key: 'c1gb', part: seg(k, 0, 0.6) });
  gline(LID, { w: 4, key: 'c1gl', part: seg(k, 0.3, 0.8) });
  gline([[gx, gy - 56], [gx - 30, gy - 86], [gx - 8, gy - 60]], { w: 3.5, key: 'c1gb1', part: seg(k, 0.7, 1), second: false });
  gline([[gx, gy - 56], [gx + 30, gy - 86], [gx + 8, gy - 60]], { w: 3.5, key: 'c1gb2', part: seg(k, 0.7, 1), second: false });
  c1_label('?', gx, gy + 30, 64, T.gift + 0.5);
  ctx.restore();
}

// ---- the hero: appears in h3 under the plane, watches the textbook (h4), hops onto the card and rides the airflow
//  (h5), hops back and watches the loop (h6)
function c1_hop(a, b, u, hgt) { const e = EZ.io(u); return [lerp(a[0], b[0], e), lerp(a[1], b[1], e) - Math.sin(Math.PI * u) * hgt]; }
function c1_heroAll() {
  const T = c1_T, [hx, hy, R] = c1_HERO; if (TT < T.heroIn) return;
  const p = popS(T.heroIn);
  // the ride (h5): along the top flow line, from its start to past the trailing edge
  const W0 = { ...WING }; Object.assign(WING, c1_WING5);
  const FP = flowPts(c1_FLOWS[0], { x0: 196, x1: 600, down: 0.9 }); Object.assign(WING, W0);
  const RR = 36, onLine = (x) => { const i = clamp(Math.round((x - 196) / 10), 0, FP.length - 1); return FP[i][1] - RR - 6; };
  const rideA = [232, onLine(232)], ru = EZ.io(seg(TT, T.ride, T.ride + 2.3)), rx = lerp(232, 572, ru), rideB = [572, onLine(572)];
  let x = hx, y = hy, r = R, mood = 'calm', look = [-0.3, -0.7], arms = null, rot = 0, legs = false;
  if (TT < T.hop5) {                                         // h3 / h4
    if (TT > T.ocean + 0.6) mood = 'wow';
    if (TT > T.air) arms = [0.9 + 0.15 * Math.sin(TT * 5), 0.9 + 0.15 * Math.sin(TT * 5 + 1)];
    if (TT > T.book - 0.1) { mood = 'calm'; arms = null; look = [0.1, 0.9]; }
    if (TT > T.sai + 0.2) mood = 'puzzled';
    y += Math.sin(TT * 2.6) * 3;
  } else if (TT < T.hop6) {                                  // h5
    const u = seg(TT, T.hop5, T.hop5 + 1.05);
    if (u < 1) { [x, y] = c1_hop([hx, hy], rideA, u, 260); r = lerp(R, RR, u); rot = -u * TAU * 0.5 * (1 - u); mood = 'happy'; }
    else { x = rx; y = onLine(rx) + (TT < T.ride ? Math.sin(TT * 4) * 2 : 0); r = RR; look = [0.8, 0.2]; mood = TT > T.ride ? 'happy' : 'calm';
      if (TT > T.ride && ru < 1) rot = Math.atan2(onLine(rx + 10) - onLine(rx - 10), 20) * 0.8 + Math.sin(TT * 8) * 0.04;
      if (ru >= 1) { mood = 'wow'; look = [0.6, 0.6]; rot = 0.25; } }
  } else {                                                   // h6
    const u = seg(TT, T.hop6, T.hop6 + 1.1);
    if (u < 1) { [x, y] = c1_hop(rideB, [hx, hy], u, 300); r = lerp(RR, R, u); rot = u * TAU * 0.5 * (1 - u); mood = 'happy'; }
    else {
      const [lx, ly] = c1_LOOP; look = [clamp((lx - hx) / 300, -1, 1), -0.8];
      mood = TT > T.top ? 'wow' : 'calm'; if (TT > T.top + 1.2) mood = 'happy';
      if (TT > T.top) arms = [1.4, 1.4 + 0.2 * Math.sin(TT * 6)];
      y += Math.sin(TT * 2.6) * 3;
    }
  }
  heroAir(x, y, r * p, { key: 'c1hero', mood, look, arms, rot, legs });
}

// =====================================================================
//  THE PAGE, every era
// =====================================================================
function c1_scene() {
  sketchPage({ grid: 'dots' });
  chTag();
  // the sky + horizon (there from the first frame)
  gline([[120, c1_HZ], [1800, c1_HZ]], { w: 3.4, key: 'c1hz', col: SK.graph, second: false, amp: 1.0, a: 0.85 });
  c1_CLOUDS.forEach(([x, y, s], i) => c1_cloud(x, y, s, { key: 'c1cl' + i }));
  c1_A = c1_fadeBook(); alphaDo(c1_A, c1_waves); c1_A = 1;
  c1_bikes();
  const P = c1_plane();
  c1_wind(P);
  if (TT >= c1_T.wt) c1_weight(P);
  c1_number();
  c1_A = c1_fadeBook(); alphaDo(c1_A, c1_book); c1_A = 1 - seg(TT, ET('h6') + 0.1, ET('h6') + 0.7); alphaDo(c1_A, c1_card); c1_A = 1;
  c1_gift();
  c1_loopPlane();
  c1_heroAll();
}
for (const id of IDS) SCENES[id] = c1_scene;
