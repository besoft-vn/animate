// =====================================================================
//  SC — chương 4 "Bơm nhiệt lên dốc" (ch4-may-nen). ONE page, every era draws the same page from global time:
//  what an earlier line drew stays (finished), the current line draws its new part; vignettes (bike pump, hill,
//  sponges) are rubbed out / faded on purpose when the story moves on.
//  PAGE MAP (world = 1920×1080):
//    room (left of the wall x 840–880): indoor unit (480, 300) · hero (340, 700) · a "notes" corner x 420–820 that
//      holds the bike pump (n2), then the hill (n4), then the sponge (n8), then the "vòng kín" label (n9)
//    outside: outdoor unit 580×440 at (1250, 560) — fan + hot coil on the left, compressor bay on the right;
//      Sun (1680, 275); hot air out to the right
//    the loop: indoor unit → suction (over the top) → compressor → discharge → hot coil → liquid line (down) →
//      valve (560–820, y 870) → return (left, up) → indoor unit
//  Colour: terracotta = hero · orange = heat (hot gas, hot coil, heat blobs, hot air) · grey-blue = cold gas, cold
//  coil, cool air · yellow = Sun + the one highlight ("van tiết lưu") · the rest graphite/ink.
// =====================================================================
const C4 = {
  IU: [480, 300, 0.75],
  U: [1250, 560, 580, 440],
  CMP: [1435, 660, 0.65],
  COIL: [1130, 560, 300, 330, 5],
  HERO: [340, 700, 62],
  SUN: [1680, 275, 44],
  WALL: [840, 880, 170, 910],
};
const c4_SUC = [[675, 300], [1520, 300], [1520, 690], [1486, 690]];
const c4_DIS = [[1435, 580], [1435, 520], [1300, 520], [1300, 428], [1280, 428]];
const c4_LIQ = [[980, 692], [940, 692], [940, 870], [820, 870]];
const c4_RET = [[560, 870], [240, 870], [240, 300], [285, 300]];
const c4_PW = 30, c4_DR = 14, c4_SPEED = 170;

TITLES.n1 = 'Cục nóng mở ra: máy nén';
TITLES.n2 = 'Bơm xe đạp: đầu bơm nóng lên';
TITLES.n3 = 'Máy nén ép gas: vào xanh, ra cam';
TITLES.n4 = 'Gas nóng hơn 40°C: nhiệt xuống dốc ra ngoài';
TITLES.n5 = 'Dàn nóng + quạt: gas nguội, hoá lỏng';
TITLES.n6 = 'Van tiết lưu: đoạn ống thắt hẹp';
TITLES.n7 = 'Qua van: gas lạnh buốt, về phòng';
TITLES.n8 = 'Bọt biển: thấm trong phòng, vắt ngoài trời';
TITLES.n9 = 'Vòng kín: gas chạy mãi, không hao';

// ---- polyline helpers
function c4_len(P) { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; }
function c4_at(P, d) {
  for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    if (d <= l || i === P.length - 1) { const f = clamp(d / Math.max(1e-6, l)); return [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]; } d -= l; }
  return P[P.length - 1];
}
// gas dots moving along a pipe at one speed for the whole loop; col(u) → colour; a alpha
function c4_dots(P, n, col, a = 1, r = c4_DR) {
  if (a <= 0.005) return; const L = c4_len(P), ph = TT * c4_SPEED / L;
  alphaDo(a, () => { for (let k = 0; k < n; k++) { const u = (((k + 0.5) / n + ph) % 1 + 1) % 1, p = c4_at(P, u * L);
    ctx.fillStyle = col(u); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); } });
}
const c4_col = (st) => (st === 'hot' ? COL.heat : st === 'warm' ? COL.heatL : COL.cold);
const c4_mix = (a, b, u) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], u))).join(',')})`; };

// a label's alpha from its distance to the frame edge (screen space): text never shows half cut while the camera travels
function c4_edge(x0, x1, y0, y1) {
  const a = toScreen(x0, y0), b = toScreen(x1, y1), m = 30;
  return clamp(Math.min(a[0] - 10, W - 10 - b[0], a[1] - 10, 950 - b[1]) / m);
}
function c4_label(str, x, y, size, t0, key) {
  const w = letterW(str, size) / 2; labelAt(str, x, y, size, t0, null, { key, a: c4_edge(x - w, x + w, y - size * 0.85, y + size * 0.3) });
}
// ---- the hot coil (rows from the top right, snaking down, out at the bottom left); hot 0..1 orange wash,
//  warm 0..1 lower rows turn light orange (the gas cools and liquefies)
function c4_coilPts() {
  const [x, y, w, h, rows] = C4.COIL, P = [];
  for (let i = 0; i < rows; i++) { const yy = y - h / 2 + (i + 0.5) * h / rows; if (i % 2 === 0) P.push([x + w / 2, yy], [x - w / 2, yy]); else P.push([x - w / 2, yy], [x + w / 2, yy]); }
  return P;
}
function c4_coil(hot, warm) {
  const [x, y, w, h, rows] = C4.COIL, P = c4_coilPts();
  for (let i = 0; i <= 10; i++) { const xx = x - w / 2 + i * w / 10; gpencil([[xx, y - h / 2 - 6], [xx, y + h / 2 + 6]], { w: 1.8, key: 'c4fn' + i, a: 0.45 }); }
  if (hot > 0) for (let i = 0; i < rows; i++) {
    const col = c4_mix(COL.heat, COL.heatL, clamp(warm) * i / (rows - 1));
    const R = [P[2 * i], P[2 * i + 1]]; if (i + 1 < rows) R.push(P[2 * i + 2]);
    gline(R, { w: 15, key: 'c4cw' + i, col, second: false, a: 0.85 * hot });
  }
  gline(resample(P, false, 8), { w: 4.5, key: 'c4cp', col: SK.ink, second: false });
}
// ---- the outdoor fan: ring + three blades; fill false = a ghost outline over the open coil
function c4_fan(fx, fy, fr, spin, a, fill) {
  alphaDo(a, () => {
    gline(loopPts(fx, fy, fr, fr, 0.04), { w: 4, key: 'c4fg' });
    for (let i = 0; i < 3; i++) { const an = spin + i * TAU / 3, P = [];
      for (let j = 0; j <= 10; j++) { const u = j / 10, aa = an + u * 0.9, rr = fr * (0.18 + 0.72 * u); P.push([fx + Math.cos(aa) * rr, fy + Math.sin(aa) * rr]); }
      for (let j = 10; j >= 0; j--) { const u = j / 10, aa = an + 0.55 + u * 0.75, rr = fr * (0.18 + 0.72 * u); P.push([fx + Math.cos(aa) * rr, fy + Math.sin(aa) * rr]); }
      if (fill) gfill(P, '#bdb6a8', { key: 'c4bf' + i, a: 0.85 });
      gline(closeP(P), { w: 2.8, key: 'c4bo' + i, second: false }); }
    gfill(loopPts(fx, fy, fr * 0.15, fr * 0.15, 0), SK.ink, { key: 'c4hub' });
  });
}
// ---- the bike pump vignette (n2): barrel, T handle at hy, hose, a bike wheel; heat 0..1 orange at the barrel foot
function c4_pump(hy, heat, a) {
  alphaDo(a, () => {
    const bx = 485, R = 60, wx = 640, wy = 800;
    // wheel (graphite)
    gpencil(loopPts(wx, wy, R, R, 0.05), { w: 4, key: 'c4wh0' }); gpencil(loopPts(wx, wy, R * 0.82, R * 0.82, 0.03), { w: 2.5, key: 'c4wh1', a: 0.8 });
    for (let i = 0; i < 6; i++) { const an = i * Math.PI / 3 + 0.2; gpencil([[wx, wy], [wx + Math.cos(an) * R * 0.8, wy + Math.sin(an) * R * 0.8]], { w: 2, key: 'c4sp' + i, a: 0.7 }); }
    gfill(loopPts(wx, wy, 8, 8, 0), SK.graph, { key: 'c4wh2' });
    // hose
    gline([[bx + 12, 846], [540, 872], [575, 840], [wx - R * 0.7, wy - R * 0.55]], { w: 4, key: 'c4hose', col: SK.ink, second: false });
    // barrel + foot
    const body = sketchBox(bx - 16, 740, 32, 110, 6);
    gfill(body, '#e6dfd0', { key: 'c4bb' });
    if (heat > 0) alphaDo(heat, () => gfill(sketchBox(bx - 16, 790, 32, 60, 6), COL.heat, { key: 'c4bh', a: 0.95 }));
    gline(body, { w: 4, key: 'c4bo' });
    gline([[bx - 40, 852], [bx + 40, 852]], { w: 6, key: 'c4ft', second: false });
    // rod + T handle
    gline([[bx, hy], [bx, 742]], { w: 4, key: 'c4rod', second: false });
    gline([[bx - 44, hy], [bx + 44, hy]], { w: 9, key: 'c4bar', second: false });
  });
}
// ---- the hero (terracotta), always in the room; pumping in n2
function c4_hero(o) {
  const [x, y, r] = C4.HERO, s = 1;
  if (s <= 0) return;
  const hop = 26 * (Math.sin(Math.PI * seg(TT, VW('n9', 'không'), VW('n9', 'không') + 0.4)) + Math.sin(Math.PI * seg(TT, VW('n9', 'rò'), VW('n9', 'rò') + 0.4)));
  const br = 1 + 0.025 * Math.sin(TT * 2.2);
  doodleHero(x, y - hop, r * s, { mood: o.mood, look: o.look, arms: o.arms, sx: (o.sx ?? 1) / br, sy: (o.sy ?? 1) * br });
}

// ---------------------------------------------------------------------
//  THE PAGE (one function for every era: all timing is global)
// ---------------------------------------------------------------------
function c4_draw() {
  sketchPage({ grid: 'dots' });
  chTag();
  const V = VW;
  // ---------- times
  const tOpen = V('n1', 'khối') - 0.2, tMayNen = V('n1', 'máy');
  const tNen2 = V('n2', 'nén'), tHot2 = V('n2', 'nóng');
  const tEp = V('n3', 'ép'), tHung = V('n3', 'hừng');
  const tGas4 = V('n4', 'gas'), tTroi = V('n4', 'trời'), tChay = V('n4', 'chảy');
  const tQuat = V('n5', 'quạt'), tDan = V('n5', 'dàn'), tNhiet5 = V('n5', 'nhiệt'), tNguoi = V('n5', 'nguội');
  const tChui = V('n6', 'chui'), tHep6 = V('n6', 'hẹp'), tVan = V('n6', 'van');
  const tHep7 = V('n7', 'hẹp'), tTut = V('n7', 'tụt'), tLanh7 = V('n7', 'lạnh'), tQuay = V('n7', 'quay');
  const tBot = V('n8', 'bọt'), tPhong8 = V('n8', 'phòng'), tNgoai8 = V('n8', 'ngoài'), tVat = V('n8', 'vắt');
  const tVong = V('n9', 'vòng');

  // ---------- the wall between room and outside
  const [w0, w1, wy0, wy1] = C4.WALL, wp = 1;
  if (wp > 0) {
    const WP = [[w0, wy0], [w1, wy0], [w1, wy1], [w0, wy1]];
    alphaDo(seg(wp, 0.4, 1), () => { gfill(WP, COL.wall, { key: 'c4wf' }); ctx.save(); gclip(WP); ghatch(w0, wy0, w1, wy1, { ang: 0.8, gap: 13, col: SK.graph, w: 2, a: 0.55, key: 'c4wh' }); ctx.restore(); });
    gline(writeOn(resample(closeP(WP), false, 12), wp) ?? WP, { w: 4, key: 'c4wo', second: false });
  }
  // ---------- the Sun outside
  drawSun(...C4.SUN, { part: ev(1.4, 1.0), key: 'c4sun' });

  // ---------- indoor unit (callback): closed, opens when the cold gas comes back (n7), blows cool air (n9)
  const iuOpen = ev(tQuay + 0.3, 0.8), iuBlow = ev(tVong, 0.9);
  indoorUnit(...C4.IU, { part: 1, open: iuOpen, coil: 1, blow: iuBlow, key: 'c4iu' });

  // ---------- outdoor unit: body, inside
  const [ux, uy, uw, uh] = C4.U, upart = ev(0.15, 1.3), op = EZ.io(ev(tOpen, 0.9));
  const sq = TT < tEp ? 0 : (0.5 - 0.5 * Math.cos(TAU * (TT - tEp) / 0.6)) * (TT < ET('n4') ? 1 : 0.45);
  const cHot = seg(TT, V('n3', 'tới'), tHung + 0.2);
  const coilHot = ev(tDan, 0.7), coilWarm = ev(tNguoi, 1.2);
  const body = sketchBox(ux - uw / 2, uy - uh / 2, uw, uh, 16);
  if (upart > 0) {
    gfill(body, '#ece6d8', { key: 'c4uf', a: seg(upart, 0.3, 0.6) });
    if (op > 0) alphaDo(op, () => {
      c4_coil(coilHot, coilWarm);
      gpencil([[1330, uy - uh / 2 + 8], [1330, uy + uh / 2 - 8]], { w: 2.5, key: 'c4div', a: 0.7 });
      compressor(...C4.CMP, { key: 'c4cmp', squeeze: sq, hot: cHot, part: ev(tOpen + 0.3, 0.8) });
    });
    if (op < 1) alphaDo((1 - op) * seg(upart, 0.5, 0.9), () => { for (let i = 0; i < 7; i++) gpencil([[1350, 380 + i * 58], [1520, 380 + i * 58]], { w: 2.4, key: 'c4gr' + i, a: 0.65 }); });
  }
  // the pencil ring that singles the compressor out (n1), gone when n3 starts
  const ring = ev(tMayNen - 0.1, 0.6) * (1 - seg(TT, ET('n3') + 0.2, ET('n3') + 0.6));
  if (ring > 0) gpencil(loopPts(C4.CMP[0], C4.CMP[1], 92, 120, 0.1), { w: 3.5, key: 'c4ring', part: ring, a: 0.9 });

  // ---------- pipes (drawn on through the story) and their gas
  const pSuc = ev(V('n3', 'máy'), 1.0), pDis = ev(V('n3', 'gas') + 0.1, 0.6), pLiq = ev(tNguoi, 0.9), pVal = ev(V('n6', 'gas'), 0.9), pRet = ev(tLanh7 - 0.2, 1.3);
  pipe(c4_SUC, { w: c4_PW, key: 'c4ps', part: pSuc });
  pipe(c4_DIS, { w: c4_PW, key: 'c4pd', part: pDis });
  pipe(c4_LIQ, { w: c4_PW, key: 'c4pl', part: pLiq });
  pipe(c4_RET, { w: c4_PW, key: 'c4pr', part: pRet });
  valve(560, 820, 870, { r: 24, throat: 6, key: 'c4vlv', part: pVal });
  if (pSuc >= 1) c4_dots(c4_SUC, 2, () => COL.cold, ev(V('n3', 'gas') + 0.5, 0.3));
  if (pDis >= 1) c4_dots(c4_DIS, 2, () => COL.heat, ev(V('n3', 'lại'), 0.3));
  if (pLiq >= 1) c4_dots(c4_LIQ, 1, () => COL.heatL, ev(V('n5', 'hoá'), 0.3));
  if (pRet >= 1) c4_dots(c4_RET, 2, () => COL.cold, ev(tQuay - 0.3, 0.3));
  // the valve's own gas: slow and crowded before the throat (light orange), fast and spread out after (blue, from n7)
  if (pVal >= 1) alphaDo(ev(tChui, 0.3), () => {
    const L = 260, ph = TT * c4_SPEED / L * 0.8, cold = TT >= tHep7;
    for (let k = 0; k < 3; k++) { const v = (((k + 0.5) / 3 + ph) % 1 + 1) % 1, d = v < 0.65 ? v / 0.65 * 0.5 : 0.5 + (v - 0.65) / 0.35 * 0.5;
      const x = 820 - d * L, thr = 1 - 0.55 * Math.exp(-(((x - 690) / 34) ** 2));
      ctx.fillStyle = cold && x < 690 ? COL.cold : COL.heatL; ctx.beginPath(); ctx.arc(x, 870, c4_DR * thr * (cold && x < 690 ? 1.1 : 1), 0, TAU); ctx.fill(); }
  });

  // ---------- outdoor unit: front (fan), outline, feet
  if (upart > 0) {
    const spin = TT * (TT < tQuat ? 2.2 : 3.6), fanA = lerp(1, 0, op) + 0.6 * ev(tQuat, 0.6) * op;
    c4_fan(C4.COIL[0], uy, 150, spin, fanA * seg(upart, 0.4, 0.8), op < 0.5);
    gline(body, { w: 4.5, key: 'c4uo', part: seg(upart, 0, 0.6) });
    for (const sx of [-1, 1]) gline([[ux + sx * uw * 0.36, uy + uh / 2], [ux + sx * uw * 0.36, uy + uh / 2 + 20]], { w: 5, key: 'c4ft' + sx, second: false, part: seg(upart, 0.6, 1) });
  }
  // hot air out to the right (the outdoor unit's breath); stronger with the fan line; steps aside for the sponge (n8)
  const airA = 1 - seg(TT, ET('n4') + 0.1, ET('n4') + 0.6) + seg(TT, ET('n5') + 0.6, ET('n5') + 1.2) - seg(TT, ET('n7') + 0.4, ET('n7') + 1.0) + seg(TT, ET('n9') + 0.1, ET('n9') + 0.7);
  if (airA > 0.005) alphaDo(clamp(airA), () => {
    const amp = 10 + 6 * ev(tQuat, 0.8);
    for (let i = -1; i <= 1; i++) airArrow([1562, uy + i * 95], [1742, uy + i * 95 + i * 22], { part: ev(1.9 + 0.15 * (i + 1), 0.8), hot: true, key: 'c4air' + i, waves: 2, amp, phase: TT * 4 + i, w: 6, head: 22 });
  });
  // heat blobs leave with the hot air (n5) — the heat flying off the coil
  for (let k = 0; k < 2; k++) { const t0 = tNhiet5 + k * 0.5, u = seg(TT, t0, t0 + 1.3); if (u <= 0 || u >= 1) continue;
    heatBlob(lerp(1180, 1720, EZ.o2(u)), uy - 40 + k * 90 + 14 * Math.sin(u * 6), 22, { key: 'c4fly' + k, a: Math.min(1, u * 5) * (1 - seg(u, 0.75, 1)) }); }
  // heat puffs off the hot compressor (n3 "hừng hực")
  for (let k = 0; k < 2; k++) { const t0 = tHung - 0.1 + k * 0.3, u = seg(TT, t0, t0 + 0.9); if (u <= 0 || u >= 1) continue;
    heatBlob(1405 + k * 60 + (k ? 18 : -18) * u, 600 - 90 * EZ.o2(u), 20, { key: 'c4puff' + k, a: Math.min(1, u * 5) * (1 - seg(u, 0.6, 1)) }); }

  // ---------- labels on the diagram
  c4_label('máy nén', 1402, 470, 44, tMayNen, 'c4lb1');
  c4_label('dàn nóng', C4.COIL[0], 862, 52, tDan, 'c4lb2');
  if (TT >= tVan) alphaDo(c4_edge(690 - 160, 690 + 160, 805 - 46, 805 + 16), () => { const [x0, x1] = [690 - letterW('van tiết lưu', 54) / 2, 690 + letterW('van tiết lưu', 54) / 2];
    highlight(x0, x1, 788, 46, ev(V('n6', 'lưu') + 0.2, 0.5), { key: 'c4hl' });
    label('van tiết lưu', 690, 805, 54, { reveal: ev(tVan, 0.7), key: 'c4lb3' }); });
  // the valve's throat singled out (n6 "rất hẹp"), the pressure falling (n7 "tụt mạnh")
  const thr = ev(tHep6 - 0.1, 0.5) * (1 - seg(TT, tVan - 0.3, tVan + 0.1));
  if (thr > 0) gpencil(loopPts(690, 870, 52, 42, 0.1), { w: 3.5, key: 'c4thr', part: thr });
  const tut = ev(tTut - 0.1, 0.5) * (1 - seg(TT, ET('n8') - 0.6, ET('n8') - 0.2));
  if (tut > 0) arrowPencil([[520, 760], [520, 830]], tut, { key: 'c4tut', w: 3.5 });
  // the cold gas heading back into the room (n7)
  const back = ev(tQuay - 0.1, 0.7) * (1 - seg(TT, ET('n8') + 1.0, ET('n8') + 1.5));
  if (back > 0) arrowPencil([[196, 800], [196, 430]], back, { key: 'c4back', w: 3.5 });

  // ---------- n2 the bike pump (in the room's notes corner), rubbed out in n3
  const pumpA = ev(V('n2', 'bơm') - 0.1, 0.5) * (1 - seg(TT, V('n3', 'như') + 0.1, V('n3', 'tới') + 0.3));
  let hy = 690;
  if (TT >= tNen2 && TT < V('n3', 'tới')) hy = 690 + 38 * (0.5 - 0.5 * Math.cos(TAU * (TT - tNen2) / 0.7));
  if (pumpA > 0) c4_pump(hy, seg(TT, V('n2', 'mạnh'), tHot2 + 0.2), pumpA);
  for (let k = 0; k < 2; k++) { const t0 = tHot2 - 0.1 + k * 0.35, u = seg(TT, t0, t0 + 1.0); if (u <= 0 || u >= 1) continue;
    heatBlob(470 + k * 46, 820 - 110 * EZ.o2(u), 20, { key: 'c4pb' + k, a: Math.min(1, u * 5) * (1 - seg(u, 0.6, 1)) }); }
  { const t0 = V('n3', 'như') + 0.1, t1 = V('n3', 'tới') + 0.3, u = seg(TT, t0, t1);
    if (u > 0 && u < 1) alphaDo(0.5, () => eraserTool(lerp(440, 720, u), 800 + 26 * Math.sin(u * 14), -0.3, 0.6)); }

  // ---------- n4 the hill: gas hotter than outside → heat rolls downhill, out
  const hillA = 1 - seg(TT, ET('n5') + 0.4, ET('n5') + 1.0);
  if (hillA > 0 && TT >= tGas4 - 0.1) alphaDo(hillA, () => {
    const f = hill(1575, 610, 1885, 905, { part: ev(V('n4', 'nên') - 0.1, 1.0), key: 'c4hill' });
    const tg = ev(tGas4 - 0.1, 0.5), to = ev(tTroi - 0.1, 0.5);
    if (tg > 0) alphaDo(tg, () => thermo(1600, 580, 140, lerp(0.35, 0.95, EZ.o2(ev(tGas4 + 0.2, 0.8)))));
    if (to > 0) alphaDo(to, () => thermo(1852, 800, 110, lerp(0.3, 0.6, EZ.o2(ev(tTroi + 0.2, 0.6)))));
    c4_label('gas nóng', 1705, 500, 44, V('n4', 'nóng'), 'c4lb4');
    c4_label('40°C', 1752, 700, 46, V('n4', 'bốn'), 'c4lb5');
    for (let k = 0; k < 3; k++) { const t0 = V('n4', 'nhiệt') + k * 0.5, s = seg(TT, t0, t0 + 1.6) * 1.35; if (s <= 0 || s >= 1.35) continue;
      const r = 20, p = s <= 1 ? f(EZ.i2(s)) : [1885 + (s - 1) / 0.35 * 120, 905];
      heatBlob(p[0], p[1] - r - 4, r, { key: 'c4roll' + k, a: Math.min(1, s * 6) * (1 - seg(p[0], 1840, 1920)) }); }
  });

  // ---------- n8 the sponges: soak in the room, wrung out outside
  const spA = 1 - seg(TT, ET('n9') + 0.2, ET('n9') + 0.8);
  if (spA > 0 && TT >= tBot - 0.2) alphaDo(spA, () => {
    const soak = seg(TT, V('n8', 'thấm'), V('n8', 'nhiệt') + 0.4);
    sponge(600, 600, 200, 120, { part: ev(tBot - 0.2, 0.7), soak, key: 'c4spL' });
    const starts = [[470, 455], [760, 470], [790, 735]];
    for (let k = 0; k < 3; k++) { const t0 = tPhong8 - 0.2 + k * 0.22, u = seg(TT, t0, t0 + 0.9); if (u <= 0 || u >= 1) continue;
      heatBlob(lerp(starts[k][0], 560 + k * 40, EZ.io(u)), lerp(starts[k][1], 600, EZ.io(u)), 20, { key: 'c4sb' + k, a: Math.min(1, u * 5) * (1 - seg(u, 0.8, 1)) }); }
    // outside: the same sponge, full, squeezed between two plates
    const pR = ev(tNgoai8 - 0.2, 0.6); if (pR > 0) {
      const sq = EZ.io(seg(TT, tVat - 0.1, tVat + 0.4)), h = 100, hh = h * (1 - 0.45 * sq), top = 590 + h / 2 - hh;
      sponge(1660, 590, 160, h, { part: pR, soak: 1 - 0.9 * sq, squeeze: sq, key: 'c4spR' });
      alphaDo(seg(pR, 0.4, 1), () => {
        gfill(sketchBox(1560, top - 26, 200, 16, 5), COL.metal, { key: 'c4plt' }); gline(sketchBox(1560, top - 26, 200, 16, 5), { w: 4, key: 'c4plto' });
        gfill(sketchBox(1560, 590 + h / 2 + 8, 200, 16, 5), COL.metal, { key: 'c4plb' }); gline(sketchBox(1560, 590 + h / 2 + 8, 200, 16, 5), { w: 4, key: 'c4plbo' });
      });
      for (let k = 0; k < 2; k++) { const t0 = tVat + 0.15 + k * 0.25, u = seg(TT, t0, t0 + 0.9); if (u <= 0 || u >= 1) continue;
        heatBlob(1620 + k * 80, lerp(top + 30, 790, EZ.i2(u)), 20, { key: 'c4dr' + k, a: Math.min(1, u * 5) * (1 - seg(u, 0.7, 1)) }); }
    }
  });

  // ---------- n9 the closed loop
  const lk = ev(tVong - 0.1, 1.2);
  if (lk > 0) { const P = []; for (let i = 0; i <= 40; i++) { const a = -2.6 + i / 40 * TAU * 0.86; P.push([640 + Math.cos(a) * 170, 600 + Math.sin(a) * 70]); }
    arrowPencil(P, lk, { key: 'c4loop', w: 3.5 }); }
  c4_label('vòng kín', 640, 618, 56, V('n9', 'vòng'), 'c4lb6');

  // ---------- the hero
  const pumping = TT >= V('n2', 'bơm') + 0.2 && TT < V('n3', 'như') + 0.1;
  let arms = null;
  if (pumping) { const a = Math.asin(clamp((709.3 - hy) / 52.7, -1, 1)); arms = [null, a]; }
  const mood = TT >= tVong ? 'happy' : (TT >= tHot2 && TT < ET('n3') + 0.5) ? 'wow' : (TT >= V('n4', 'nhiệt') && TT < ET('n5')) ? 'wow' : 'calm';
  let look = [1, -0.4];
  if (pumping) look = [1, 0.6];
  else if (TT >= ET('n4') && TT < ET('n5')) look = [1, 0.2];
  else if (TT >= ET('n7') + 3 && TT < ET('n9')) look = [1, -0.6];
  else if (TT >= ET('n9')) look = [0.3, -1];
  c4_hero({ mood, look, arms });
  if (pumping) { const k = ((TT - V('n2', 'mạnh')) % 1.1) / 1.1; if (TT > V('n2', 'mạnh')) sweat(C4.HERO[0] - 50, C4.HERO[1] - 60, k, 'c4sw'); }
}
for (const id of IDS) SCENES[id] = c4_draw;
