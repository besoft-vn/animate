// =====================================================================
//  SCENES — chapter 5 "Lời giải" (owned by the chapter agent). ONE page, drawn by c5_page() in every era.
//  Left: the opening layout (room, indoor unit, hero, "mát") — stays all chapter. Right of the wall: the balcony
//  (outdoor unit, sun, "40°C", the "1 điện → 3–4 nhiệt" sum, drain drips) — rubbed out at v9 to make room for the
//  1902 story (gift box → Carrier's machine over a printing press, a wavy sheet that flattens and lines up).
//  In the room: a fridge (v3b, rubbed out at v4), then a glass of iced tea (v4, faded at v9).
//  Colour: terracotta = hero · orange = heat · grey-blue = cold + water · yellow = sun + one highlight · red = tag only.
// =====================================================================
// ---- timings (voice words)
const c5_T = {
  ouOut0: 26.3, ouOut1: 27.15,           // rub-out of the balcony
};
// ---- opening layout (shared with ch1 / ch6 — exact coordinates)
const c5_PIPE1 = [[860, 326], [1000, 346], [1342, 348], [1342, 466]];   // = ch1 c1_PIPE_A / c1_PIPE_B
const c5_PIPE2 = [[860, 352], [1000, 372], [1318, 372], [1318, 466]];
const c5_GIFT = [900, 790];                                              // = ch1 c1_GIFT (the box on the room floor)
const c5_DRAIN = [[822, 412], [822, 440], [1140, 440], [1140, 492]];
// ---- path helpers
function c5_at(P, u) {
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const d = clamp(u) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
  const f = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)];
}
// a stream of n heat blobs along P, one cycle every per seconds, starting at t0; no new cycle after t1; fades at both ends
function c5_stream(P, n, per, t0, t1, key, r = 22, o = {}) {
  for (let k = 0; k < n; k++) {
    const s = TT - t0 - k * per / n; if (s < 0) continue;
    const start = TT - (s % per); if (start > t1) continue;
    const u = (s % per) / per, a = seg(u, 0, 0.08) * (1 - seg(u, 0.88, 1)) * (o.a ?? 1);
    const p = c5_at(P, EZ.io(u) * 0.3 + u * 0.7);
    (o.drop ? waterDrop : heatBlob)(p[0], p[1], r, { key: key + k, a });
  }
}
// a label written on at t0 (over o.d), faded over [t1 - 0.3, t1]; o.a multiplies (handLetter sets alpha itself, so pass it)
function c5_lab(str, x, y, size, t0, t1, o = {}) {
  let f = (t1 == null ? 1 : 1 - seg(TT, t1 - 0.3, t1)) * (o.a ?? 1); if (TT < t0 || f <= 0.005) return null;
  // keep labels out of the frame edges and the caption strip: a label the moving camera pushes toward an edge fades out
  const c = c5_cam(TT), w = letterW(str, size, 'hand'), al = o.align ?? 'center', lx = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x;
  const L = c.z * lx + c.tx, R = c.z * (lx + w) + c.tx, Tp = c.z * (y - size * 0.8) + c.ty, Bt = c.z * (y + size * 0.25) + c.ty;
  f *= Math.min(seg(L, 165, 190), 1 - seg(R, 1735, 1758), seg(Tp, 125, 150), 1 - seg(Bt, 930, 955)); if (f <= 0.005) return null;
  return handLetter(str, x, y, size, { face: 'hand', align: o.align ?? 'center', col: o.col ?? SK.ink, reveal: ev(t0, o.d ?? 0.4), key: 'c5lb' + str, a: f });
}
function c5_clipX(x0, x1, f) { ctx.save(); ctx.beginPath(); ctx.rect(x0, -400, x1 - x0, H + 800); ctx.clip(); f(); ctx.restore(); }
// ---- camera: one global path (continuous across every era boundary); centre clamped so the frame stays on the page
const c5_KEYS = [
  [0, 960, 540, 1.0], [1.3, 960, 540, 1.0], [3.0, 1234, 560, 1.4],            // v1: the whole layout, then into the balcony
  [8.7, 1250, 562, 1.44],                                                        // v2: slow push on the outdoor unit
  [10.2, 1272, 392, 1.5], [12.95, 1282, 382, 1.55],                              // v3: up to the sum
  [14.4, 925, 640, 1.6], [18.7, 935, 650, 1.65],                                 // v3b: the fridge in the room
  [20.2, 1080, 565, 1.3], [26.2, 1068, 572, 1.25],                                // v4: drain, coil, iced tea
  [28.2, 1060, 600, 1.3], [30.0, 1090, 590, 1.33],                               // v9: back a little: rub-out + the gift box
  [32.0, 1256, 432, 1.46], [36.2, 1240, 440, 1.48],                              // v9b: 1902, Carrier, the press
  [37.6, 1182, 470, 1.3], [41.2, 1172, 476, 1.32], [42.7, 960, 540, 1.0], [44.5, 960, 552, 1.025], [45.5, 960, 540, 1.0], [99, 960, 540, 1.0], // v10, back to the page
];
function c5_cam(t) {
  let i = 0; while (i < c5_KEYS.length - 2 && c5_KEYS[i + 1][0] <= t) i++;
  const a = c5_KEYS[i], b = c5_KEYS[i + 1], u = EZ.io(seg(t, a[0], b[0]));
  const z = lerp(a[3], b[3], u), hw = 960 / z, hh = 540 / z;
  const cx = clamp(lerp(a[1], b[1], u), hw, W - hw), cy = clamp(lerp(a[2], b[2], u), hh, H - hh);
  return camOf({ z, p: [cx, cy], to: [960, 540] });
}
// (CAMS[id] = c5_cam is set in bridges.js, which loads after this file)

// ---- the fridge in cross-section (v3b): body x0..x0+w, y0..y0+h, back coil on the right
function c5_fridge(part, heat, a) {
  if (part <= 0 || a <= 0) return;
  const x0 = 800, y0 = 525, w = 160, h = 335;
  alphaDo(a, () => {
    const body = sketchBox(x0, y0, w, h, 16);
    gfill(body, SK.sheet, { key: 'c5frf', a: seg(part, 0.2, 0.5) });
    alphaDo(seg(part, 0.4, 0.8), () => {
      gfill(sketchBox(x0 + 14, y0 + 16, w - 28, h - 96, 8), COL.coldL, { key: 'c5frc', a: 0.9 });
      for (let i = 1; i < 3; i++) gpencil([[x0 + 16, y0 + 16 + i * (h - 96) / 3], [x0 + w - 16, y0 + 16 + i * (h - 96) / 3]], { w: 2.4, key: 'c5frs' + i });
      gpencil([[x0 + 10, y0 + h - 70], [x0 + w - 10, y0 + h - 70]], { w: 2.4, key: 'c5frb' });
      compressor(x0 + w - 36, y0 + h - 36, 0.17, { key: 'c5frcp', hot: heat });
    });
    gline(body, { w: 4.5, key: 'c5fro', part: seg(part, 0, 0.5) });
    gline([[x0 + 22, y0 + 40], [x0 + 22, y0 + 110]], { w: 5, key: 'c5frh', second: false, part: seg(part, 0.5, 0.8) });
    // the back coil (zig-zag, vertical), orange once the heat arrives
    const C = []; for (let i = 0; i < 8; i++) { const yy = y0 + 30 + i * (h - 60) / 7; C.push(i % 2 ? [x0 + w + 32, yy] : [x0 + w + 10, yy]); }
    const S = writeOn(resample(C, false, 8), seg(part, 0.5, 1)); if (S) {
      if (heat > 0) gline(S, { w: 13, key: 'c5frcw', col: COL.heat, second: false, a: 0.8 * heat });
      gline(S, { w: 4, key: 'c5frco', second: false });
    }
  });
}
// ---- a glass of iced tea on a stool (v4)
function c5_glass(part, drops, a) {
  if (part <= 0 || a <= 0) return;
  alphaDo(a, () => {
    gline([[820, 800], [980, 800]], { w: 5, key: 'c5stt', second: false, part: seg(part, 0, 0.3) });
    for (const sx of [-1, 1]) gpencil([[900 + sx * 62, 800], [900 + sx * 70, 858]], { w: 3.5, key: 'c5stl' + sx, part: seg(part, 0.1, 0.4) });
    const G = [[848, 618], [952, 618], [942, 795], [858, 795]];
    gfill(G, SK.sheet, { key: 'c5glf', a: seg(part, 0.3, 0.6) });
    alphaDo(seg(part, 0.4, 0.8), () => { ctx.save(); gclip([[851, 650], [949, 650], [942, 793], [858, 793]]); ghatch(845, 645, 955, 800, { ang: -0.9, gap: 10, col: SK.graph, w: 2.2, a: 0.6, key: 'c5glh' }); ctx.restore(); });
    alphaDo(seg(part, 0.6, 1), () => {
      for (const [x, y, r] of [[882, 668, 0.2], [922, 700, -0.25]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); const Q = sketchBox(-20, -20, 40, 40, 6); gfill(Q, COL.coldL, { key: 'c5ic' + x }); gline(Q, { w: 3.2, key: 'c5ico' + x, col: COL.coldD, second: false }); ctx.restore(); }
      gpencil([[930, 640], [960, 560]], { w: 5, key: 'c5str' });
    });
    gline(closeP(G), { w: 4.5, key: 'c5glo', part: seg(part, 0, 0.6) });
    // condensation on the outside (water drops that form, then slide down)
    [[842, 690, 0], [957, 715, 0.35], [846, 750, 0.7]].forEach(([x, y, d], i) => {
      const k = seg(drops, d * 0.6, d * 0.6 + 0.4); if (k <= 0) return;
      const slide = (TT * 0.35 + i * 0.33) % 1;
      waterDrop(x + (i === 1 ? 2 : -2) * slide, y + 18 * slide, 18 * Math.min(1, k * 1.3), { key: 'c5gd' + i, a: k });
    });
  });
}
// ---- the pencil stool the hero sits on (= ch1 c1_stool)
function c5_stool(part) {
  if (part <= 0) return;
  gline([[372, 792], [488, 792]], { w: 5, key: 'c5st', part, second: false });
  for (const [p, q] of [[[384, 794], [370, 858]], [[476, 794], [490, 858]]]) gline([p, q], { w: 4, key: 'c5stl' + p[0], part: seg(part, 0.3, 1), second: false });
}
// ---- the gift box from ch1 ("1902", same drawing at the same spot on the room floor); open lifts the lid off its left hinge
function c5_gift(part, open, a) {
  if (part <= 0 || a <= 0) return;
  const [x, y] = c5_GIFT;
  alphaDo(a, () => {
    const body = sketchBox(x - 86, y - 42, 172, 110, 6);
    gfill(body, SK.sheet, { key: 'c5gbf', a: seg(part, 0.2, 0.6) });
    gline(body, { w: 4.5, key: 'c5gbi', part: seg(part, 0, 0.6) });
    alphaDo(seg(part, 0.4, 0.8), () => { ctx.save(); gclip(body); ghatch(x - 86, y - 42, x + 86, y + 68, { ang: -0.8, gap: 14, col: SK.graphL, w: 2, a: 0.45, key: 'c5gh' }); ctx.restore(); });
    gline([[x, y - 42], [x, y + 68]], { w: 9, key: 'c5grb', part: seg(part, 0.5, 0.8), col: SK.graph, second: false });
    handLetter('1902', x, y + 32, 50, { face: 'hand', key: 'c5gb1902', reveal: seg(part, 0.6, 1), a });
    // the lid (+ its ribbon and bow) swings open around its left end
    ctx.save(); ctx.translate(x - 96, y - 38); ctx.rotate(-0.95 * EZ.back(open)); ctx.translate(-(x - 96), -(y - 38) + 0);
    const lid = sketchBox(x - 96, y - 70, 192, 32, 6);
    gfill(lid, SK.sheet, { key: 'c5glf', a: seg(part, 0.2, 0.6) });
    gline(lid, { w: 4.5, key: 'c5gli', part: seg(part, 0.1, 0.6) });
    gline([[x, y - 70], [x, y - 38]], { w: 9, key: 'c5grl', part: seg(part, 0.5, 0.8), col: SK.graph, second: false });
    if (part > 0.6) for (const sx of [-1, 1]) gline(loopPts(x + sx * 30, y - 92, 30, 18, 0.05), { w: 4, key: 'c5gbow' + sx, part: seg(part, 0.6, 1) });
    ctx.restore();
  });
}
// ---- Carrier's machine (1902): a box with a cold coil and a fan, over the press
function c5_carrier(part, spin) {
  if (part <= 0) return;
  const x = 1290, y = 366, body = sketchBox(x - 140, y - 56, 280, 112, 14);
  gfill(body, SK.sheet, { key: 'c5cmf', a: seg(part, 0.2, 0.5) });
  alphaDo(seg(part, 0.4, 0.9), () => coil(x - 40, y, 170, 70, { key: 'c5cmc', rows: 3, state: 'cold', lw: 4, ww: 12 }));
  gline(body, { w: 4.5, key: 'c5cmo', part: seg(part, 0, 0.5) });
  alphaDo(seg(part, 0.5, 1), () => {
    const fx = x + 92, fr = 36; gline(loopPts(fx, y, fr, fr, 0.05), { w: 3.5, key: 'c5cmfo' });
    for (let i = 0; i < 3; i++) { const an = spin + i * TAU / 3; gline([[fx, y], [fx + Math.cos(an) * fr * 0.85, y + Math.sin(an) * fr * 0.85]], { w: 5, key: 'c5cmb' + i, second: false }); }
  });
}
// ---- the printing press: a frame with two rollers (spin), the paper web running through between them
function c5_press(part, spin) {
  if (part <= 0) return;
  const x = 1290, fr = sketchBox(x - 120, 548, 240, 212, 14);
  gfill(fr, '#ece6d8', { key: 'c5prf', a: seg(part, 0.2, 0.5) });
  gline(fr, { w: 4.5, key: 'c5pro', part: seg(part, 0, 0.45) });
  for (const sx of [-1, 1]) gline([[x + sx * 96, 760], [x + sx * 104, 790]], { w: 5, key: 'c5prl' + sx, second: false, part: seg(part, 0.4, 0.6) });
  alphaDo(seg(part, 0.35, 0.8), () => {
    for (const [ry, s] of [[602, 1], [702, -1]]) {
      const P = loopPts(x, ry, 47, 47, 0.04); gfill(P, COL.metal, { key: 'c5rl' + ry }); gline(P, { w: 4, key: 'c5rlo' + ry });
      for (let i = 0; i < 3; i++) { const an = s * spin + i * TAU / 3; gline([[x, ry], [x + Math.cos(an) * 38, ry + Math.sin(an) * 38]], { w: 3.5, key: 'c5rls' + ry + i, second: false }); }
    }
  });
  gline([[1130, 652], [1460, 652]], { w: 4, key: 'c5web', second: false, part: seg(part, 0.6, 1) });
}
// ---- the printed sheet: wav 0..1 (wavy, breathing edges), off = [dx, dy] misregistration of the graphite layer
function c5_sheet(cx, cy, part, wav, off, a) {
  if (part <= 0 || a <= 0) return;
  const w = 240, h = 320, br = 1 + 0.035 * wav * Math.sin(TT * 5.2);
  const edge = (p, q, n, s) => { const R = []; for (let i = 0; i <= n; i++) { const u = i / n, wv = wav * 12 * Math.sin(u * Math.PI * 3 + TT * 4 + s) * Math.sin(Math.PI * u);
    const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); R.push([p[0] + dx * u - dy / L * wv, p[1] + dy * u + dx / L * wv]); } return R; };
  const X0 = cx - w / 2 * br, X1 = cx + w / 2 * br, Y0 = cy - h / 2, Y1 = cy + h / 2;
  const P = [...edge([X0, Y0], [X1, Y0], 12, 0), ...edge([X1, Y0], [X1, Y1], 16, 1).slice(1), ...edge([X1, Y1], [X0, Y1], 12, 2).slice(1), ...edge([X0, Y1], [X0, Y0], 16, 3).slice(1)];
  alphaDo(a, () => {
    gfill(P, SK.sheet, { key: 'c5shf', a: seg(part, 0, 0.4) });
    gline(P, { w: 4, key: 'c5sho', part: seg(part, 0, 0.6) });
    alphaDo(seg(part, 0.5, 1), () => {
      const star = (sx, sy, r) => { const S = []; for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; S.push([sx + Math.cos(an) * rr, sy + Math.sin(an) * rr]); } return S; };
      const sx = cx, sy = cy - 40, A = star(sx + off[0], sy + off[1], 74);
      ctx.save(); gclip(A); ghatch(sx + off[0] - 80, sy + off[1] - 80, sx + off[0] + 80, sy + off[1] + 80, { ang: -0.8, gap: 9, col: SK.graph, w: 2.6, a: 0.8, key: 'c5sth' }); ctx.restore();
      gline(closeP(star(sx, sy, 74)), { w: 4.5, key: 'c5sto', second: false });
      for (let i = 0; i < 3; i++) gpencil([[cx - 80, cy + 76 + i * 28], [cx - 80 + [160, 130, 90][i], cy + 76 + i * 28]], { w: 3, key: 'c5shl' + i });
    });
  });
}

// ---------------------------------------------------------------------
//  THE PAGE (every era draws all of it, in the state it has at TT)
// ---------------------------------------------------------------------
function c5_page() {
  sketchPage({ grid: 'dots' });
  const t = TT;
  // frame 0 already shows the opening layout as faint pencil; it inks up over the first second
  ctx.save(); ctx.globalAlpha = lerp(0.3, 1, EZ.io(seg(t, 0.05, 1.0)));
  const outA = 1 - seg(t, c5_T.ouOut0 + 0.15, c5_T.ouOut1);        // balcony rubbed out at v9
  // ============ the room (stays all chapter) ============
  roomBox(180, 220, 1060, 860, { part: 1 });
  alphaDo(1, () => thermo(250, 820, 200, 0.35, { cold: true }));
  c5_lab('mát', 250, 590, 52, 0.95, null, { d: 0.35, col: COL.coldD });
  c5_stool(1);
  // the indoor unit: opens at v4 ("Dàn lạnh") to show the cold coil, closes again at v9
  const iuOpen = EZ.io(seg(t, VW('v4', 'dàn'), VW('v4', 'dàn') + 0.5)) * (1 - EZ.io(seg(t, 26.4, 27.0)));
  const endK = seg(t, VW('v10', 'làm') - 0.2, VW('v10', 'làm') + 0.4);
  indoorUnit(600, 340, 1, { part: 1, open: iuOpen, blow: ev(0.8, 0.7) * (0.85 + 0.15 * endK) });
  // the drain hose (v4): inside part stays; the outside part goes with the balcony
  const drP = ev(VW('v4', 'ống'), 0.6);
  if (drP > 0) {
    const D = resample(c5_DRAIN, false, 8), S = writeOn(D, drP) ?? D;
    c5_clipX(0, 1100, () => { gline(S, { w: 15, key: 'c5dre', second: false, amp: 0.4 }); gline(S, { w: 8, key: 'c5drb', col: '#f3ead6', second: false, amp: 0.4 }); });
    alphaDo(outA, () => c5_clipX(1100, W + 200, () => { gline(S, { w: 15, key: 'c5dre', second: false, amp: 0.4 }); gline(S, { w: 8, key: 'c5drb', col: '#f3ead6', second: false, amp: 0.4 }); }));
  }
  // pipes: the room side always, the balcony side fades with it
  const ppP = 1;
  c5_clipX(0, 1100, () => { pipe(c5_PIPE1, { part: ppP, key: 'c5p1', w: 12 }); pipe(c5_PIPE2, { part: ppP, key: 'c5p2', w: 12 }); });
  // the hero: cool under the indoor unit's breeze; looks where the story goes; arms up at the end ("mát cho người")
  const look = t < 13 ? [1, -0.3] : t < 26.3 ? [0.8, 0] : [1, -0.2];
  const bounce = endK * Math.abs(Math.sin((t - 42.3) * 5)) * 10;
  alphaDo(1, () => hero(430, 700 - bounce, 80, { mood: 'happy', legs: false, look, arms: endK > 0 ? [lerp(-0.6, 1.1, endK), lerp(-0.6, 1.1, endK)] : null }));
  if (endK > 0) { sparkle(330, 590, 34, seg(t, 42.9, 43.7), 'c5sp1'); sparkle(540, 575, 30, seg(t, 43.3, 44.1), 'c5sp2'); }

  // ============ the balcony (v1–v4) — rubbed out at v9 ============
  alphaDo(outA, () => {
    c5_clipX(1100, W + 200, () => { pipe(c5_PIPE1, { part: ppP, key: 'c5p1', w: 12 }); pipe(c5_PIPE2, { part: ppP, key: 'c5p2', w: 12 }); });
    // a pencil bracket fixed into the wall
    gline([[1100, 758], [1596, 758]], { w: 4.5, key: 'c5brk1', part: 1, second: false });
    gline([[1100, 858], [1236, 760]], { w: 4, key: 'c5brk2', part: 1, second: false });
    const ou = outdoorUnit(1420, 600, 0.85, { part: 1, spin: t * 5 });
    // hot air out to the right (custom arrows: they stop short of the outdoor thermometer)
    const bl = ev(0.95, 0.6);
    [[[1612, 525], [1748, 458]], [[1612, 592], [1752, 560]], [[1612, 658], [1692, 630]]].forEach(([a, b], i) =>
      airArrow(a, b, { part: bl, hot: true, key: 'c5hot' + i, waves: 2, amp: 9, phase: t * 4 + i, w: 5, head: 16 }));
    drawSun(1640, 230, 62, { part: 1 });
    alphaDo(1, () => thermo(1720, 880, 240, 0.9));
    c5_lab('40°C', 1612, 800, 58, 1.0, null, { d: 0.35, col: COL.heatD, a: outA });

    // ---- v2: heat from the room (along the pipe) + heat from electricity (the bolt) leave in the hot air
    const tPh = VW('v2', 'phòng'), tDien = VW('v2', 'điện'), fadeV2 = 1 - seg(t, 12.9, 13.4);
    const RP = [[690, 478], [790, 410], [870, 328], [1000, 346], [1342, 348], [1342, 482], [1395, 560], [1612, 525], [1745, 462]];
    c5_stream(RP, 3, 3.3, VW('v2', 'nhiệt') - 0.1, 11.4, 'c5rb', 22);
    c5_lab('phòng', 1180, 432, 50, tPh, 9.0, { d: 0.4, a: outA });
    alphaDo(fadeV2, () => {
      const bk = popS(tDien - 0.15); if (bk > 0) {
        gpencil([[1100, 600], [1135, 600]], { w: 3, key: 'c5wire0' });
        gpencil([[1196, 610], [1243, 640]], { w: 3, key: 'c5wire', part: ev(tDien, 0.4) });
        ctx.save(); ctx.translate(1168, 600); ctx.scale(bk, bk); bolt(0, 0, 36 + 3 * Math.sin(t * 6), { key: 'c5bolt' }); ctx.restore();
      }
    });
    c5_lab('điện', 1168, 692, 50, tDien + 0.1, 9.0, { d: 0.35, a: outA });
    const BP = [[1168, 600], [1245, 640], [1380, 650], [1612, 658], [1692, 630]];
    c5_stream(BP, 1, 1.7, tDien + 0.3, 11.6, 'c5eb', 20, { a: fadeV2 });

    // ---- v3: the sum: 1 bolt → 3–4 heat blobs, label + the page's one highlight
    const tD3 = VW('v3', 'điện'), tBe = VW('v3', 'bê'), tBa = VW('v3', 'ba'), tBon = VW('v3', 'bốn'), tNh = VW('v3', 'nhiệt');
    const eqA = 1 - seg(t, ET('v3b') + 0.05, ET('v3b') + 0.6);      // the sum is rubbed away when the fridge starts
    alphaDo(eqA, () => {
      const b3 = popS(tD3 - 0.1); if (b3 > 0) { ctx.save(); ctx.translate(1170, 205); ctx.scale(b3, b3); bolt(0, 0, 38, { key: 'c5bolt3' }); ctx.restore(); }
      arrow([1218, 205], [1294, 205], { part: ev(tBe - 0.2, 0.4), key: 'c5ar3', w: 4.5, head: 18 });
      [[1330, tBe + 0.25], [1384, tBe + 0.5], [1438, tBe + 0.75], [1492, tBe + 1.05]].forEach(([x, t0], i) => {
        const s = popS(t0); if (s <= 0) return;
        const bob = Math.sin(t * 3 + i) * 3;
        if (i === 3) { const k = ev(tBon - 0.05, 0.4); alphaDo(1 - k, () => gpencil(loopPts(x, 205 + bob, 22 * s, 22 * s, 0.1), { w: 3, key: 'c5dash' })); heatBlob(x, 205 + bob, 22 * s, { key: 'c5eq' + i, a: k }); }
        else heatBlob(x, 205 + bob, 22 * s, { key: 'c5eq' + i });
      });
    });
    c5_lab('1 điện', 1170, 302, 48, tD3 + 0.15, null, { d: 0.4, a: outA * eqA });
    const sz = 48, str = '3–4 nhiệt', wl = letterW(str, sz, 'hand'), lx = 1412;
    const hk = ev(tBa - 0.1, 0.45); if (hk > 0) highlight(lx - wl / 2, lx + wl / 2, 302 - sz * 0.32, sz * 0.8, hk, { key: 'c5hi', a: 0.8 * outA * eqA });
    c5_lab(str, lx, 302, sz, tBe + 0.7, null, { d: 0.6, a: outA * eqA });

    // ---- v4: drips out of the drain, onto the balcony floor
    const tGiot = VW('v4', 'giọt');
    if (t > tGiot - 0.2) for (let k = 0; k < 2; k++) {
      const s = t - (tGiot - 0.2) - k * 0.55; if (s < 0) continue; const u = (s % 1.1) / 1.1;
      waterDrop(1140, lerp(508, 730, EZ.i2(u)), 18, { key: 'c5dd' + k, a: seg(u, 0, 0.1) * (1 - seg(u, 0.85, 1)) });
    }
  });

  // ============ v3b: the fridge — rubbed out at the start of v4 ============
  const tTu = VW('v3b', 'tủ'), tVong = VW('v3b', 'vòng'), tBe3 = VW('v3b', 'bê'), tSau = VW('v3b', 'sau');
  const frA = 1 - seg(t, 18.85, 19.45);
  const frHeat = seg(t, tSau - 0.4, tSau + 0.4);
  c5_fridge(ev(tTu, 1.1), frHeat, frA);
  c5_lab('tủ lạnh', 880, 496, 50, tTu + 0.4, 19.3, { d: 0.4 });
  if (t > tVong - 0.1 && frA > 0) alphaDo(frA, () => arrowPencil(arcPts(880, 700, 150, 0.15 * Math.PI, -1.25 * Math.PI, 26), ev(tVong - 0.1, 0.9), { key: 'c5loop', w: 3.2 }));
  if (frA > 0) {
    // two heat blobs: inside the fridge → through the back → up the coil → out as warm air over the top
    const FP = [[[850, 610], [930, 640], [985, 690], [978, 560], [1000, 470]], [[860, 700], [935, 720], [985, 760], [980, 590], [1008, 480]]];
    FP.forEach((P, i) => {
      const s = t - tBe3 - i * 0.6; if (s < -2) return;
      const u = clamp(s / 2.0), p = c5_at(P, u > 0 ? (i === 0 ? u : u) : 0);
      const bob = u <= 0 ? Math.sin(t * 3 + i) * 3 : 0, a = u >= 1 ? Math.max(0, 1 - (s - 2.0) / 0.6) : 1;
      if (a > 0) heatBlob(p[0], p[1] + bob, 20, { key: 'c5fb' + i, a: a * frA * ev(tTu + 0.6, 0.4) });
    });
    alphaDo(frA, () => airArrow([1010, 515], [1030, 420], { part: ev(tSau, 0.5), hot: true, key: 'c5frair', waves: 1, amp: 7, w: 5, head: 14 }));
  }

  // ============ v4: condensation on the cold coil → drain; the iced-tea glass ============
  const tHoi = VW('v4', 'hơi'), tDong = VW('v4', 'đọng'), tCoc = VW('v4', 'cốc');
  if (t > tHoi && t < 27.2) {
    const a = 1 - seg(t, 26.4, 27.0);
    [[480, 0], [600, 0.35], [720, 0.7]].forEach(([x, d], i) => {
      const s = t - tHoi - d; if (s < 0) return;
      const per = 2.2, u = (s % per) / per, grow = seg(u, 0, 0.35), slide = seg(u, 0.45, 1);
      const P = [[x, 380], [822, 392], [822, 430]], p = slide > 0 ? c5_at(P, EZ.i2(slide)) : [x, 380];
      waterDrop(p[0], p[1] + 6, 18 * Math.max(0.3, grow), { key: 'c5cd' + i, a: a * grow * (1 - seg(slide, 0.85, 1)) });
    });
  }
  c5_glass(ev(tCoc - 0.75, 0.8), seg(t, VW('v4', 'trà') - 0.1, VW('v4', 'đá') + 0.6), 1 - seg(t, 26.4, 26.9));

  // ============ v9: rubbing out the balcony, the gift box opens, the humidity drop pops out ============
  const tVa = VW('v9', 'và'), tNgo = VW('v9', 'ngờ'), tAm = VW('v9', 'ẩm');
  if (t > c5_T.ouOut0 - 0.1 && t < c5_T.ouOut1 + 1) smudge(1420, 560, 300 * seg(t, c5_T.ouOut0, c5_T.ouOut1), 230, 0.05 * (1 - seg(t, c5_T.ouOut1 + 0.3, c5_T.ouOut1 + 1)));
  const gbA = 1 - seg(t, 30.0, 30.6), gbP = ev(26.9, 0.8), gbO = ev(tNgo - 0.25, 0.55);
  c5_gift(gbP, gbO, gbA);
  if (t > tNgo && t < 31.5) sparkle(c5_GIFT[0], 680, 60, seg(t, tNgo + 0.15, tNgo + 0.9), 'c5gsp');
  // the drop of humidity: out of the box, hovers, then lands on the printed sheet (v9b)
  const tIn = VW('v9b', 'in'), tSheet = tIn - 0.4;
  if (t > tNgo + 0.1) {
    const up = EZ.o3(seg(t, tNgo + 0.1, tNgo + 0.9)), go = EZ.io(seg(t, 30.1, 31.3)), land = EZ.i2(seg(t, tSheet + 0.6, tSheet + 1.1));
    let x = c5_GIFT[0], y = lerp(740, 600, up); x = lerp(x, 1660, go); y = lerp(y, 450, go) + Math.sin(t * 2.6) * 6 * (1 - land); y = lerp(y, 560, land);
    const r = lerp(lerp(18, 34, up), 20, Math.max(go * 0.5, land)), dropA = 1 - seg(t, 36.6, 37.6);
    if (t < 36.6) waterDrop(x, y, r, { key: 'c5hd' });
    else { const k = EZ.io(seg(t, 36.6, 37.6)); waterDrop(lerp(x, 1250, k), lerp(y, 372, k), r * (1 - 0.4 * k), { key: 'c5hd', a: dropA }); }
  }
  c5_lab('hơi ẩm', c5_GIFT[0], 532, 50, tNgo + 0.5, 30.4, { d: 0.35, col: COL.coldD });

  // ============ v9b: 1902, Willis Carrier, the machine over the printing press ============
  const tNam = VW('v9b', 'năm'), tKy = VW('v9b', 'kỹ'), tChe = VW('v9b', 'chế'), tNha = VW('v9b', 'nhà');
  c5_lab('1902', 1252, 230, 60, tNam + 0.1, null, { d: 1.0 });
  c5_lab('Willis Carrier', 1545, 230, 52, tKy + 0.2, null, { d: 0.9 });
  const spin = t * 2.4;
  c5_carrier(ev(tChe - 0.05, 0.9), t * 6);
  alphaDo(ev(tChe + 0.9, 0.4), () => airArrow([1220, 430], [1214, 536], { part: ev(tChe + 0.9, 0.5), key: 'c5dry', waves: 1, amp: 6, w: 4.5, head: 14 }));
  c5_press(ev(tNha - 0.55, 1.0), spin);
  // the sheet: slides out of the press, wavy and misregistered; v10: dried, flattens, the layers line up
  const tHut = VW('v10', 'hút'), tGiay = VW('v10', 'giấy'), tCac = VW('v10', 'các'), tLech = VW('v10', 'nhau');
  const shOut = EZ.o3(seg(t, tSheet, tSheet + 0.8));
  const wav = 1 - EZ.io(seg(t, tGiay, tGiay + 1.0));
  const reg = EZ.io(seg(t, tCac + 0.2, tLech + 0.1));
  c5_sheet(lerp(1440, 1600, shOut), 640, ev(tSheet, 0.5), wav, [lerp(26, 0, reg), lerp(-18, 0, reg)], 1);
  // two more drops of humidity on the sheet; sucked up into the machine at "hút"
  [[1530, 520], [1690, 760]].forEach(([x, y], i) => {
    const appear = popS(tSheet + 0.7 + i * 0.3); if (appear <= 0) return;
    const k = EZ.io(seg(t, tHut + 0.15 * i, tHut + 1.0 + 0.15 * i));
    waterDrop(lerp(x, 1250, k), lerp(y, 372, k), 19 * appear * (1 - 0.4 * k), { key: 'c5sd' + i, a: 1 - seg(k, 0.75, 1) });
  });
  if (t > tHut - 0.1 && t < tHut + 1.6) arrowPencil([[1520, 470], [1440, 400], [1372, 380]], ev(tHut - 0.1, 0.5) * (1 - seg(t, tHut + 1.1, tHut + 1.6)), { key: 'c5suck', w: 3.2 });
  // "co giãn": two pencil stretch ticks beside the wavy sheet, gone once it is dry
  if (wav > 0.02 && shOut > 0.9) alphaDo(wav, () => { for (const s of [-1, 1]) gpencil([[1600 + s * 136, 640], [1600 + s * (150 + 6 * Math.sin(t * 5.2)), 640]], { w: 3.5, key: 'c5tick' + s }); });
  if (t > tLech + 0.2) checkMark(1712, 470, 0.9, ev(tLech + 0.2, 0.4), SK.ink, 'c5chk');

  // ============ the eraser (rubs out the fridge at v4, the balcony at v9) ============
  const er = (t0, t1, x0, x1, yc, ry, key) => { if (t < t0 || t > t1 + 0.5) return; const A = 1 - seg(t, t1, t1 + 0.5);
    const at = (u) => [lerp(x0, x1, u), yc + ry * Math.sin(u * Math.PI * 7)], u = seg(t, t0, t1), P = [];
    for (let i = 0; i <= 14; i++) P.push(at(Math.max(0, u - 0.18 + i * 0.18 / 14)));
    const p = at(u); smudge(p[0], p[1], 70, 46, 0.16 * A);
    gpencil(P, { w: 9, key: key + 'tr', a: 0.35 * A, amp: 3 }); };
  er(18.8, 19.5, 820, 1000, 690, 140, 'c5er1');
  er(c5_T.ouOut0, c5_T.ouOut1 + 0.1, 1180, 1720, 520, 260, 'c5er2');
  ctx.restore();
  chTag({ now: true });
}
for (const id of IDS) SCENES[id] = c5_page;

TITLES.v1 = 'Bố cục mở đầu vẽ lại nhanh (phòng, cục lạnh, hero mát, cục nóng, Mặt Trời, 40°C) → zoom vào cục nóng';
TITLES.v2 = 'Hạt nhiệt từ phòng chạy theo ống ra gió nóng; tia điện cũng thành hạt nhiệt ("phòng", "điện")';
TITLES.v3 = 'Phép tính doodle: 1 tia điện → 3–4 hạt nhiệt; nhãn "1 điện" / "3–4 nhiệt" (highlight)';
TITLES.v3b = 'Tủ lạnh cắt ngang trong phòng: hạt nhiệt đi ra dàn sau lưng tủ (cam), gió ấm bay lên';
TITLES.v4 = 'Gôm tủ lạnh; ống thoát nước nhỏ giọt ngoài ban công; dàn lạnh mở, giọt đọng chảy về ống; cốc trà đá đọng giọt';
TITLES.v9 = 'Gôm cả ban công; hộp quà "1902" mở ra, giọt hơi ẩm bật lên';
TITLES.v9b = '"1902", "Willis Carrier"; máy của Carrier (dàn lạnh + quạt) trên máy in trục; tờ giấy lượn sóng đọng hơi ẩm';
TITLES.v10 = 'Máy hút giọt ẩm, giấy phẳng lại, lớp in khớp (dấu tích); lùi ra cả trang, hero giơ tay mát dưới gió';
