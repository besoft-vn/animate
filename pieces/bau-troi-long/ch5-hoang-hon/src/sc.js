// =====================================================================
//  SCENES — chapter 5 "Lời giải" (owned by the chapter agent). ONE page; every era draws the whole page (c5_page) at
//  its own time; one global camera (bridges.js) travels over it.
//
//  PAGE MAP (world = the 1920×1080 page):
//    A  v1–v4   the light-path diagram: Earth arc (centre x 470) + pale-blue air shell; Bé small on top of the arc at
//               (470, feet 774). Noon sun straight above (short vertical beam, "ngắn"); sunset sun at the right edge,
//               the long horizontal beam through the shell to Bé ("dài", "≈ 40×" = the page's highlight). Along it
//               blue → green → yellow arrows knocked out one by one; the beam's tail turns yellow → orange → red.
//    B  v5–v8   the diagram dissolves into the OPENING picture (OPEN coords, Bé grows 48 → 70 on the same feet):
//               sunset sky, the Sun sliding down yellow → orange → red, sea glitter, an orange beam to Bé.
//               v6 blue arrows pop out of that beam and fly up-left; v7 a taped card (small globe, night half hatched,
//               tiny Bé on the day/night line) catches them on its day side, "nơi còn chiều". v8 fine dust high up,
//               the sky deepens to red, "bụi mịn → đỏ rực".
//    C  v9–v10  a gift box on the sand spit opens; a circle wipes from it into the Mars picture (dust sky, red-brown
//               ground, small white sun with a BLUE halo, "Sao Hỏa"); Bé gets a helmet. v10 a loupe on one dust
//               grain: white light in, blue goes straight on (narrow), other colours spread wide; "lam đi thẳng".
//  Colour: terracotta = Bé · yellow = suns, white light, the "≈ 40×" + "Sao Hỏa" highlight · blue = blue light/arrows,
//  day sky, the Mars halo · orange/red = sunset light & sky · graphite = Earth, dust, globe · dust = Mars sky.
// =====================================================================
TITLES.v1 = 'Cung Trái Đất + vỏ khí xanh nhạt; Bé trên đỉnh cung; tia nắng trưa thẳng đứng, ngoặc "ngắn"';
TITLES.v2 = 'Mặt Trời thấp bên phải; tia nằm ngang xuyên vỏ khí một quãng dài tới Bé; ngoặc "dài", "≈ 40×" dạ quang';
TITLES.v3 = 'Dọc tia dài: 4 mũi tên lam bật ra từng cái; tia ngả vàng';
TITLES.v4 = 'Mũi tên lục, vàng bật ra; cuối tia thành cam rồi đỏ chạm mắt Bé; "còn cam, đỏ"';
TITLES.v5 = 'Hình mở đầu: trời hoàng hôn, Mặt Trời trượt xuống chân trời vàng → cam → đỏ, lấp lánh trên biển';
TITLES.v6 = 'Mũi tên lam bật ra khỏi tia hoàng hôn, bay lên sang trái';
TITLES.v7 = 'Thẻ dán: quả địa cầu nhỏ, nửa đêm gạch chì; mũi tên lam tô xanh nửa ngày; "nơi còn chiều"';
TITLES.v8 = 'Lớp bụi mịn trên cao, trời đỏ đậm hơn; "bụi mịn → đỏ rực"';
TITLES.v9 = 'Hộp quà mở ra thành Sao Hỏa: trời nâu bụi, Mặt Trời trắng nhỏ quầng xanh lam; Bé đội mũ; "Sao Hỏa"';
TITLES.v10 = 'Kính lúp vào một hạt bụi: ánh lam đi thẳng về phía Bé, màu khác tỏa rộng; "lam đi thẳng"; lùi ra';

// ---------------------------------------------------------------------------------------------------------------
//  geometry + timing
// ---------------------------------------------------------------------------------------------------------------
Object.assign(EARTH, { cx: 470, cy: 2174, R: 1400, H: 300 });
const c5_FEET = [470, 774];                       // Bé's feet: the top of the Earth arc = the spit in the OPEN picture
const c5_RY = 706;                                 // the sunset beam's height (Bé's eye line in the diagram)
const c5_ENTRY = 1327, c5_EYE = 532;               // where the beam enters the air shell / reaches Bé
const c5_ux = (u) => lerp(c5_ENTRY, c5_EYE, u);
const c5_NOON = [470, 235, 55], c5_SSUN = [1730, 706, 55];
const c5_TD0 = 22.3, c5_TD1 = 23.2;               // the diagram dissolves into the opening picture
const c5_TM0 = 46.75, c5_TM1 = 48.0;               // the gift's circle wipe into Mars
const c5_GIFT = [310, 742];
const c5_OBEAM = [[1320, 752], [560, 682]];        // the low sun's beam to Bé in the opening picture
const c5_GLOBE = [420, 372, 138];                  // the small globe on the taped card (v7)
const c5_MSUN = [1400, 738, 36];                   // the Mars sun
const c5_GRAIN = [1000, 702, 16];                  // the dust grain under the loupe
const c5_LOUPE = [980, 400, 250];
const c5_D2R = Math.PI / 180;

function c5_hex(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function c5_mix(a, b, t) { const A = c5_hex(a), Bc = c5_hex(b), k = clamp(t); return '#' + A.map((v, i) => Math.round(lerp(v, Bc[i], k)).toString(16).padStart(2, '0')).join(''); }
// a soft round glow (world coords), colour rgb triple, alpha a
function c5_glow(x, y, r, rgb, a) { if (a <= 0.005) return; ctx.save(); const g = ctx.createRadialGradient(x, y, r * 0.1, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
// a pencil measuring bracket from a to b with end ticks (tick direction n)
function c5_bracket(a, b, n, part, key) { if (part <= 0) return;
  gpencil([[a[0] + n[0] * 16, a[1] + n[1] * 16], a, b, [b[0] + n[0] * 16, b[1] + n[1] * 16]], { w: 3.2, a: 0.95, key, part, col: SK.lead }); }
// a short arrow popping out of a beam at (x, y) in direction ang (deg), drifting outward after it pops
function c5_pop(x, y, ang, col, t, key, o = {}) {
  const p = ev(t, 0.35); if (p <= 0) return; const a = ang * c5_D2R, c = Math.cos(a), s = Math.sin(a);
  const d = 22 + 26 * EZ.o2(seg(TT, t + 0.3, t + 3.5)), L = o.len ?? 104;
  arrow([x + c * d, y + s * d], [x + c * (d + L), y + s * (d + L)], { col, w: 6, part: p, key, head: 18 });
}
const c5_bez = (P0, P1, P2, s) => [lerp(lerp(P0[0], P1[0], s), lerp(P1[0], P2[0], s), s), lerp(lerp(P0[1], P1[1], s), lerp(P1[1], P2[1], s), s)];

// ---------------------------------------------------------------------------------------------------------------
//  A — the light-path diagram (v1–v4)
// ---------------------------------------------------------------------------------------------------------------
function c5_earth() {
  const { cx, cy, R, H } = EARTH, a0 = -Math.PI / 2 - 0.45, a1 = -Math.PI / 2 + 0.95;
  const ground = arcPts(cx, cy, R, a0, a1, 70), top = arcPts(cx, cy, R + H, a0, a1, 70);
  const shell = [...top, ...ground.slice().reverse()];
  gfill(shell, COL.blueL, { key: 'c5af', a: 0.32 });
  scribbleFill(shell, COL.blueL, { key: 'c5as', gap: 30, w: 6, base: 0.15, a: 0.7 });
  gfill([...ground, [2000, 1400], [-300, 1400]], '#cbbd9d', { key: 'c5gf', a: 0.8 });
  gline(ground, { w: 5, key: 'c5g' });
  gpencil(top, { w: 3, key: 'c5t', a: 0.8 });
}
function c5_diagram() {
  c5_earth();
  labelAt('lớp khí', 268, 700, 46, 3.85, 11.6, { col: SK.lead });
  // noon: the Sun straight above, a short vertical beam
  const noonA = 1 - 0.4 * seg(TT, 11.0, 12.0);
  alphaDo(noonA, () => {
    drawSun(c5_NOON[0], c5_NOON[1], c5_NOON[2], { part: ev(1.5, 0.6), key: 'c5noon' });
    sunRay([470, 312], [470, 642], { part: ev(1.85, 0.9), key: 'c5nr' });
    c5_bracket([408, 478], [408, 642], [1, 0], ev(3.45, 0.6), 'c5bn');
    labelAt('ngắn', 330, 578, 52, 4.4, 11.6);
  });
  // sunset: the low Sun at the right, the long beam through the shell
  drawSun(c5_SSUN[0], c5_SSUN[1], c5_SSUN[2], { part: ev(5.7, 0.6), key: 'c5ss' });
  sunRay([1660, c5_RY], [c5_EYE, c5_RY], { part: ev(6.85, 1.3), key: 'c5sr', head: TT < 19.6 });
  c5_bracket([560, 746], [1320, 746], [0, -1], ev(8.55, 0.8), 'c5bd');
  labelAt('dài', 1180, 818, 56, 9.1, null);
  // "≈ 40×" — the page's highlight
  if (TT >= 10.0) { const s = 64, str = '≈ 40×', w = letterW(str, s, 'hand'), x = 1080, y = 470;
    highlight(x - w / 2, x + w / 2, y - s * 0.28, s * 0.62, ev(10.45, 0.35), { key: 'c5hi40' });
    label(str, x, y, s, { reveal: ev(10.0, 0.45), key: 'c5l40' }); }
  // the beam colours along its way: yellow → orange → red near the eye
  const segCol = (u0, u1, col, t, d, k, head) => { const p = ev(t, d); if (p <= 0) return;
    sunRay([c5_ux(u0), c5_RY], [lerp(c5_ux(u0), c5_ux(u1), p), c5_RY], { col, w: 13, head: head && p >= 1, key: k }); };
  segCol(0.36, 1, COL.sunD, 13.9, 1.3, 'c5cy', false);
  segCol(0.72, 1, COL.orange, 18.55, 0.8, 'c5co', false);
  segCol(0.86, 1, COL.red, 19.35, 0.6, 'c5cr', true);
  // knocked out along the way: blue, then green, then yellow
  [[0.06, -72, 13.3], [0.16, -58, 13.62], [0.26, -112, 13.95], [0.36, -94, 14.4]].forEach(([u, a, t], i) => c5_pop(c5_ux(u), c5_RY, a, COL.blue, t, 'c5pb' + i));
  [[0.46, 68, 16.35], [0.53, 106, 16.6]].forEach(([u, a, t], i) => c5_pop(c5_ux(u), c5_RY, a, COL.green, t, 'c5pg' + i, { len: 92 }));
  [[0.62, 76, 17.25], [0.69, 108, 17.5]].forEach(([u, a, t], i) => c5_pop(c5_ux(u), c5_RY, a, COL.sunD, t, 'c5py' + i, { len: 92 }));
  labelAt('còn cam, đỏ', 735, 640, 52, 18.75, null, { col: SK.ink });
  // the long red wave reaches the eye: a few red dashes running along the beam's tail
  if (TT > 20.1) for (let i = 0; i < 3; i++) { const u = ((TT - 20.1) * 0.55 + i / 3) % 1, x = lerp(c5_ux(0.74), c5_EYE + 20, u);
    alphaDo(Math.sin(Math.PI * u) * seg(TT, 20.1, 20.5), () => gline([[x + 18, c5_RY], [x - 18, c5_RY]], { w: 7, col: SK.sheet, key: 'c5rd' + i, second: false, amp: 0.4 })); }
}

// ---------------------------------------------------------------------------------------------------------------
//  B — the opening picture at sunset (v5–v8)
// ---------------------------------------------------------------------------------------------------------------
function c5_sunState() {
  const y = lerp(560, 762, EZ.io(seg(TT, 23.2, 29.4))) + 26 * seg(TT, 29.4, 46);
  let col = COL.sun; col = c5_mix(col, COL.orange, seg(TT, 25.85, 26.9)); col = c5_mix(col, COL.red, seg(TT, 27.6, 28.3));
  return { x: 1400, y, r: 95, col };
}
function c5_openPicture() {
  const k5 = seg(TT, 22.5, 26.0);
  skyScene({ sky: 'sunset', skyPart: ev(22.45, 2.6), part: ev(22.35, 0.8), key: 'c5open' });
  const panel = sketchBox(OPEN.x0, OPEN.y0, OPEN.x1 - OPEN.x0, OPEN.hz - OPEN.y0, 18), S = c5_sunState();
  ctx.save(); gclip(panel);
  // the sky warms as the Sun goes down, deeper still with fine dust (v8)
  const warm = seg(TT, 26.6, 28.6), dust = seg(TT, 42.55, 43.5);
  gfill(sketchBox(OPEN.x0, OPEN.hz - 330, OPEN.x1 - OPEN.x0, 330, 4), COL.orange, { key: 'c5w1', a: 0.22 * warm + 0.12 * dust });
  if (dust > 0) { scribbleFill(sketchBox(OPEN.x0, OPEN.y0 + 140, OPEN.x1 - OPEN.x0, 560, 4), COL.red, { key: 'c5dr', gap: 26, w: 7, base: 0.12, part: dust, a: 0.55 });
    gfill(panel, COL.red, { key: 'c5dr2', a: 0.12 * dust }); }
  c5_glow(S.x, S.y, 430 + 60 * dust, '232,145,58', 0.30 * k5 + 0.18 * warm + 0.12 * dust);
  c5_glow(S.x, S.y, 240, '209,69,59', 0.35 * warm);
  ctx.restore();
  drawSun(S.x, S.y, S.r, { col: S.col, clipY: OPEN.hz, part: ev(22.9, 0.7), key: 'c5sun', rays: 1 - 0.5 * warm });
  // the glitter path on the sea under the Sun (≤ 6 strokes)
  const gl = ev(26.2, 0.8); if (gl > 0) for (let i = 0; i < 6; i++) {
    const yy = OPEN.hz + 22 + i * 21, half = (70 - i * 7) * (0.75 + 0.25 * Math.sin(TT * 3.1 + i * 1.7)), xo = 10 * Math.sin(TT * 1.3 + i);
    gline([[S.x - half + xo, yy], [S.x + half + xo, yy + 2]], { w: 7, col: i % 2 ? COL.orange : COL.red, key: 'c5gl' + i, part: clamp(gl * 1.6 - i * 0.12), second: false, amp: 0.5 });
  }
  // two far birds crossing the warm sky
  if (TT > 23.3 && TT < 31.5) for (let i = 0; i < 2; i++) { const x = 1060 - (TT - 23.3) * 38 - i * 120, y = 330 + i * 46 + 6 * Math.sin(TT * 2 + i);
    alphaDo(seg(TT, 23.3, 24.0) * (1 - seg(TT, 30.6, 31.4)), () => doodleBird(x, y, 1.1 - i * 0.2, 0.5 + 0.5 * Math.sin(TT * 7 + i * 2), 'c5bird' + i)); }
  // the low Sun's orange beam to Bé
  sunRay(c5_OBEAM[0], c5_OBEAM[1], { col: COL.orange, w: 11, part: ev(28.35, 1.0), key: 'c5ob' });
  // "quả cầu lửa": a burst of sparkles round the Sun
  if (TT > 29.2 && TT < 31.0) for (let i = 0; i < 3; i++) { const a = -2.4 + i * 0.9; sparkle(S.x + Math.cos(a) * 150, S.y + Math.sin(a) * 150, 26, Math.sin(Math.PI * seg(TT, 29.2 + i * 0.12, 30.6)), 'c5spk' + i); }
  // v8: fine dust high up
  const DUST = [[520, 236, 18], [760, 300, 16], [980, 222, 20], [1180, 292, 16], [1390, 236, 18], [1600, 300, 16], [1700, 214, 16]];
  DUST.forEach(([x, y, r], i) => { const p = ev(39.7 + i * 0.12, 0.3); if (p <= 0) return;
    alphaDo(p, () => blob(x + 14 * Math.sin(TT * 0.6 + i), y + 6 * Math.sin(TT * 0.9 + i * 2), r * popS(39.7 + i * 0.12), { key: 'c5du' + i, a: 0.7 })); });
  labelAt('bụi mịn → đỏ rực', 1000, 420, 56, 40.2, null);
  // v9: the gift box on the spit
  c5_gift();
}
// v6–v7 blue arrows: pop off the orange beam, fly on a curve to the globe's day side
function c5_blueFlight() {
  if (TT < 30.5) return;
  const [gx, gy, gr] = c5_GLOBE, T0 = 30.6;
  [[0.12, -55], [0.27, -25], [0.42, 5], [0.57, 35], [0.72, 62]].forEach(([u, ang], i) => {
    const t0 = T0 + i * 0.17, P0 = [lerp(c5_OBEAM[0][0], c5_OBEAM[1][0], u), lerp(c5_OBEAM[0][1], c5_OBEAM[1][1], u)];
    const a = ang * c5_D2R, P2 = [gx + Math.cos(a) * (gr + 40), gy + Math.sin(a) * (gr + 40)], P1 = [(P0[0] + P2[0]) / 2 + 140, Math.min(P0[1], P2[1]) - 120];
    const s = EZ.io(seg(TT, t0, t0 + 4.4)), fade = 1 - seg(TT, t0 + 4.3, t0 + 4.8); if (s <= 0 || fade <= 0) return;
    const sa = Math.max(0, s - 0.1), A = c5_bez(P0, P1, P2, sa), Bp = c5_bez(P0, P1, P2, Math.max(s, 0.02));
    alphaDo(fade, () => arrow(A, Bp, { col: COL.blue, w: 6.5, part: 1, key: 'c5fa' + i, head: 18 }));
  });
}
// v7: the taped card with the small globe
function c5_card() {
  const a = ev(33.25, 0.45) * (1 - seg(TT, 38.35, 38.95)); if (a <= 0) return;
  const lift = -18 * seg(TT, 38.35, 38.95), sc = 0.92 + 0.08 * EZ.back(ev(33.25, 0.4));
  const [gx, gy, gr] = c5_GLOBE;
  alphaDo(a, () => { ctx.save(); ctx.translate(520, 355 + lift); ctx.rotate(-0.015); ctx.scale(sc, sc); ctx.translate(-520, -355);
    const box = sketchBox(170, 130, 700, 450, 10);
    ctx.save(); ctx.shadowColor = 'rgba(70,64,58,0.28)'; ctx.shadowBlur = 18; ctx.shadowOffsetX = 6; ctx.shadowOffsetY = 9; gfill(box, SK.sheet, { key: 'c5cdf', off: [0, 0] }); ctx.restore();
    gline(box, { w: 3.5, key: 'c5cdo', col: SK.lead });
    tapeStrip(200, 140, 120, -0.6, 'c5tp1', 38); tapeStrip(840, 140, 120, 0.6, 'c5tp2', 38);
    // the globe: graphite earth, the night half hatched, the day half's air turning blue as the arrows land
    const G = loopPts(gx, gy, gr, gr, 0.04);
    const day = seg(TT, 34.0, 36.2);
    if (day > 0) { const ring = [...arcPts(gx, gy, gr + 34, -Math.PI / 2, Math.PI / 2, 30), ...arcPts(gx, gy, gr - 2, Math.PI / 2, -Math.PI / 2, 30)];
      gfill(ring, COL.blueL, { key: 'c5rgf', a: 0.6 * day }); scribbleFill(ring, COL.blue, { key: 'c5rgs', gap: 14, w: 5, base: 0.2, part: day, a: 0.75 }); }
    gfill(G, '#d9cdb0', { key: 'c5glf' });
    ctx.save(); ctx.beginPath(); ctx.rect(gx - gr - 10, gy - gr - 10, gr + 10, 2 * gr + 20); ctx.clip(); gclip(G);
    ghatch(gx - gr, gy - gr, gx, gy + gr, { gap: 9, w: 3, a: 0.75, col: SK.lead, key: 'c5nh' }); ctx.restore();
    gline(G, { w: 4.5, key: 'c5glo' });
    gpencil([[gx, gy - gr - 4], [gx, gy + gr + 4]], { w: 2.6, key: 'c5term', a: 0.9 });
    heroFeet(gx, gy - gr + 2, 20, { key: 'c5tiny', look: [1, 0] });
    labelAt('nơi còn chiều', 700, 262, 48, 35.4, null);
    arrow([700, 284], [612, 330], { part: ev(35.75, 0.35), w: 3.5, key: 'c5na', head: 14, pencil: true });
    ctx.restore(); });
}
// v9: the gift box from ch1, sitting on the spit; its lid flips open, a blue glint inside
function c5_gift() {
  const p = popS(44.6); if (p <= 0) return;
  const [x, y] = c5_GIFT, s = 80 * p, open = EZ.back(ev(45.3, 0.45));
  ctx.save(); ctx.translate(x, y + 30); ctx.scale(p, p); ctx.translate(-x, -y - 30);
  // the blue glint from inside (a hint of the blue sunset)
  if (open > 0) { c5_glow(x, y - 20, 120, '74,134,200', 0.5 * clamp(open));
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.38, L = 50 + 14 * Math.sin(TT * 5 + i);
      gline([[x + Math.cos(a) * 36, y - 22 + Math.sin(a) * 36], [x + Math.cos(a) * (36 + L * clamp(open)), y - 22 + Math.sin(a) * (36 + L * clamp(open))]], { w: 4, col: COL.blue, key: 'c5gg' + i, second: false }); } }
  const body = sketchBox(x - 40, y - 22, 80, 60, 4);
  gfill(body, SK.sheet, { key: 'c5gbf' }); gline(body, { w: 4, key: 'c5gbo' });
  for (const dx of [-9, 9]) gline([[x + dx, y - 22], [x + dx, y + 38]], { w: 3.5, key: 'c5gr' + dx, second: false });
  // the lid, hinged at its left end
  ctx.save(); ctx.translate(x - 46, y - 22); ctx.rotate(-1.25 * open);
  const lid = sketchBox(0, -18, 92, 18, 3); gfill(lid, SK.sheet, { key: 'c5glf2' }); gline(lid, { w: 4, key: 'c5glo2' });
  gline([[46, -18], [46, 0]], { w: 4, key: 'c5glr', second: false });
  gline(loopPts(36, -28, 12, 9, 0.1), { w: 3.5, key: 'c5bow1', second: false }); gline(loopPts(56, -28, 12, 9, 0.1), { w: 3.5, key: 'c5bow2', second: false });
  ctx.restore(); ctx.restore(); void s;
}

// ---------------------------------------------------------------------------------------------------------------
//  C — Mars (v9–v10)
// ---------------------------------------------------------------------------------------------------------------
function c5_mars() {
  sketchPage({ grid: 'dots' });
  skyScene({ sky: 'mars', sea: false, key: 'c5mars' });
  const { x0, x1, hz, y1 } = OPEN;
  gfill([[x0, hz], [x1, hz], [x1, y1], [x0, y1]], '#a9673f', { key: 'c5mg', a: 0.85, off: [0, 0] });
  scribbleFill([[x0, hz], [x1, hz], [x1, y1], [x0, y1]], '#8a4f2f', { key: 'c5mgs', gap: 18, w: 5, base: 0, a: 0.6 });
  const [hx] = OPEN.hero, spit = [[hx - 230, hz + 2], [hx - 150, hz - 26], [hx + 120, hz - 30], [hx + 240, hz + 2]];
  gfill([...spit, [hx + 240, hz + 40], [hx - 230, hz + 40]], '#c27a4c', { key: 'c5msp' });
  gline(spit, { w: 4, key: 'c5mspo' });
  gline([[x0, hz], [x1, hz]], { w: 4, key: 'c5mhz' });
  [[900, 872, 40, 16], [1250, 900, 30, 12], [1620, 860, 46, 15]].forEach(([x, y, rx, ry], i) => { const P = loopPts(x, y, rx, ry, 0.05); gfill(P, SK.graphL, { key: 'c5rk' + i, a: 0.7 }); gline(P, { w: 3, key: 'c5rko' + i }); });
  // the small white sun low over the horizon, with its BLUE halo
  const [sx, sy, sr] = c5_MSUN, halo = 0.35 * seg(TT, 47.9, 48.8) + 0.65 * seg(TT, 49.5, 50.3), pulse = 1 + 0.06 * Math.sin(TT * 2.2) + 0.12 * seg(TT, 54.9, 56.6);
  c5_glow(sx, sy, 230 * pulse, '74,134,200', 0.62 * halo + 0.15 * seg(TT, 54.9, 56.6));
  c5_glow(sx, sy, 120 * pulse, '156,195,234', 0.7 * halo);
  if (halo > 0) for (let i = 0; i < 2; i++) gline(loopPts(sx, sy, (74 + i * 40) * pulse, (70 + i * 38) * pulse, 0.08), { w: 6 - i, col: COL.blue, key: 'c5hl' + i, part: clamp(halo * 1.4 - i * 0.3), a: 0.8, second: false });
  drawSun(sx, sy, sr, { col: '#fbf4d2', colD: '#efe2a8', key: 'c5msun', rays: 0.6, part: ev(47.2, 0.6), clipY: OPEN.hz });
  // a few dust motes in the Mars sky
  [[330, 470], [840, 430], [1180, 300], [1640, 440]].forEach(([x, y], i) => blob(x + 10 * Math.sin(TT * 0.7 + i), y + 6 * Math.sin(TT + i), 16, { key: 'c5md' + i, col: COL.dust, a: 0.9 }));
  if (TT >= 47.1) { const s = 64, str = 'Sao Hỏa', w = letterW(str, s, 'hand'), x = 1330, y = 250;
    highlight(x - w / 2, x + w / 2, y - s * 0.28, s * 0.62, ev(47.55, 0.35), { key: 'c5hiM' });
    label(str, x, y, s, { reveal: ev(47.1, 0.45), key: 'c5lM' }); }
  c5_loupe();
}
// v10: the loupe on one dust grain
function c5_loupe() {
  const [gx, gy, gr] = c5_GRAIN, gp = popS(50.55); if (gp <= 0) return;
  blob(gx, gy, gr * gp, { key: 'c5gr', col: COL.dust, a: 1 });
  const [lx, ly, lr] = c5_LOUPE, lp = ev(50.85, 0.6); if (lp <= 0) return;
  // pencil tangents from the grain to the loupe
  gpencil([[gx - 12, gy - 10], [lx - lr * 0.55, ly + lr * 0.83]], { key: 'c5lt1', part: lp, a: 0.7 });
  gpencil([[gx + 12, gy - 10], [lx + lr * 0.6, ly + lr * 0.8]], { key: 'c5lt2', part: lp, a: 0.7 });
  const C = loopPts(lx, ly, lr, lr, 0.03);
  alphaDo(seg(lp, 0.3, 1), () => gfill(C, SK.sheet, { key: 'c5lf', off: [0, 0] }));
  gline(C, { w: 6, key: 'c5lo', part: lp });
  if (lp < 0.6) return;
  const cx = lx + 20, cy = ly, R = 66 + 3 * Math.sin(TT * 1.6);
  const P = loopPts(cx, cy, R, R * 0.9, 0.05); gfill(P, COL.dust, { key: 'c5bgf', a: 0.95 }); litHatch(P, { key: 'c5bgh', gap: 12, a: 0.45 }); gline(P, { w: 4.5, key: 'c5bgo', part: seg(lp, 0.6, 1) });
  // white light comes in from the Sun's side (right)
  sunRay([lx + lr - 14, cy], [cx + R + 12, cy], { part: ev(51.65, 0.5), key: 'c5lw' });
  // blue goes straight on, a narrow beam towards Bé (left)
  const bl = ev(52.6, 0.6), wob = 4 * Math.sin(TT * 3);
  [-5, 0, 5].forEach((d, i) => { const a = Math.PI + d * c5_D2R, L = (i === 1 ? 290 : 250) + wob;
    arrow([cx + Math.cos(a) * (R + 10), cy + Math.sin(a) * (R + 10)], [cx + Math.cos(a) * (R + 10 + L), cy + Math.sin(a) * (R + 10 + L)], { col: COL.blue, w: i === 1 ? 9 : 6, part: clamp(bl * 1.2 - i * 0.1), key: 'c5lb' + i, head: 20 }); });
  // the other colours spread out wide
  [[-140, COL.red], [-90, COL.orange], [-38, COL.sunD], [38, COL.red], [90, COL.orange], [140, COL.sunD]].forEach(([d, col], i) => {
    const a = d * c5_D2R, L = 96 + 5 * Math.sin(TT * 2.4 + i);
    arrow([cx + Math.cos(a) * (R + 12), cy + Math.sin(a) * (R + 12)], [cx + Math.cos(a) * (R + 12 + L), cy + Math.sin(a) * (R + 12 + L)], { col, w: 5.5, part: ev(53.75 + i * 0.08, 0.35), key: 'c5lc' + i, head: 16 }); });
  labelAt('lam đi thẳng', 515, 315, 54, 53.15, null);
}

// ---------------------------------------------------------------------------------------------------------------
//  Bé: the same hero all chapter — small on the Earth arc, grows into the opening picture's Bé on the same feet
// ---------------------------------------------------------------------------------------------------------------
function c5_hero() {
  const g = EZ.io(seg(TT, c5_TD0, c5_TD1)), r = lerp(48, 70, g);
  let look = [0, -1], mood = 'calm', arms = [null, null];
  if (TT > 6.4) look = [lerp(0, 1, seg(TT, 6.4, 7.0)), lerp(-1, -0.1, seg(TT, 6.4, 7.0))];
  if (TT > 21.6 && TT < c5_TD0) mood = 'wow';
  if (TT >= c5_TD0) { look = [lerp(1, 0.9, g), lerp(-0.1, -0.25, g)]; mood = 'calm'; }
  if (TT > 29.0 && TT < 33.0) { mood = 'wow'; arms = [null, 0.9 * EZ.back(ev(29.2, 0.4))]; }
  if (TT > 33.0 && TT < 38.3) look = [-0.5, -1];
  if (TT > 42.6 && TT < 44.5) mood = 'wow';
  if (TT > 44.6 && TT < c5_TM0) { look = [-1, 0.3]; mood = 'happy'; }
  if (TT >= c5_TM0) { look = [1, 0.05]; mood = 'wow'; arms = [1.1 * EZ.back(ev(47.3, 0.4)), 1.1 * EZ.back(ev(47.3, 0.4))]; }
  if (TT > 54.0) { mood = 'happy'; arms = [null, null]; }
  const sy = 1 + 0.015 * Math.sin(TT * 2.6);
  heroFeet(c5_FEET[0], c5_FEET[1], r, { look, mood, arms, sy, key: 'hero' });
  // the helmet on Mars
  const hm = ev(47.35, 0.4); if (hm > 0) { const cy = c5_FEET[1] - 1.42 * r, H = loopPts(c5_FEET[0], cy, r * 1.3, r * 1.3, 0.06);
    gfill(H, SK.glass, { key: 'c5hmf', a: 0.22 * hm }); gline(H, { w: 4.5, key: 'c5hmo', part: hm }); }
}

// ---------------------------------------------------------------------------------------------------------------
//  the page
// ---------------------------------------------------------------------------------------------------------------
function c5_page() {
  sketchPage({ grid: 'dots' });
  const dA = 1 - EZ.io(seg(TT, c5_TD0, c5_TD1)), wipe = EZ.io(seg(TT, c5_TM0, c5_TM1)), wr = wipe * 2200;
  if (dA > 0.005 && TT < c5_TD1) alphaDo(dA, c5_diagram);
  if (TT > c5_TD0 && wipe < 1) alphaDo(EZ.io(seg(TT, c5_TD0 + 0.05, c5_TD1)), () => { c5_openPicture(); c5_card(); c5_blueFlight(); });
  if (wr > 0) { ctx.save(); gclip(loopPts(c5_GIFT[0], c5_GIFT[1] - 20, wr, wr, 0.02)); c5_mars(); ctx.restore();
    if (wipe < 1) gline(loopPts(c5_GIFT[0], c5_GIFT[1] - 20, wr, wr, 0.02), { w: 5, col: SK.lead, key: 'c5wipe', second: false, a: 1 - seg(wr, 250, 520) }); }
  c5_hero();
  chTag();
}
for (const id of IDS) SCENES[id] = c5_page;
