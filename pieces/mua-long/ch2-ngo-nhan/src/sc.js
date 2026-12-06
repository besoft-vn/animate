// =====================================================================
//  SCENES — chapter 2 "Ai cũng nghĩ thế" (owned by the chapter agent). ONE page, every era draws the same page
//  (c2_page) at the current time; the camera (bridges.js) travels over it.
//  Page map (world = 1920×1080):
//    top-left   (160–800, 240–670)   campfire + hero + thought bubble        m1 (hero stays here all chapter)
//    centre     (740–1340, 160–640)  textbook page: flat ellipse (m2) → erased → near-circle orbit (m4)
//    bottom-mid (750–1300, 670–900)  three Harvard graduates + "gần hơn!" bubble + "1987"   m3
//    bottom-left(170–720, 730–930)   two distance bars 147 / 152 + "≈ 3%" (the page's ONE highlight)   m5
//    right      (1390–1760, 220–810) globe: Hà Nội "hè" / Úc "đông", equal distance, "trái mùa!" stamp (red)  m6–m7
//  Colour: terracotta = hero · yellow = fire / Sun / sunlight · grey-blue = cold (breath, wind, southern winter)
//  · red = tag underline + the one stamp · graphite / ink = the rest.
// =====================================================================
TITLES.m1 = 'Hero by a campfire: near = sweat, far = shiver; thought bubble Sun/Earth';
TITLES.m2 = 'Textbook page: a very flat ellipse, Earth at both ends "hè?" / "đông?"';
TITLES.m3 = 'Three Harvard graduates (graphite), one bubble "gần hơn!", "1987"';
TITLES.m4 = 'Eraser rubs out the flat ellipse; near-circle orbit drawn, Sun near centre, "gần như tròn"';
TITLES.m5 = 'Two distance bars 147 / 152 (triệu km), "≈ 3%" highlighted; hero shrugs';
TITLES.m6 = 'Globe (north tilted to the Sun): Hà Nội "hè" with sunlight, Úc "đông" with cold wind';
TITLES.m7 = 'Equal distance for both halves, two-way arrow, red stamp "trái mùa!", pull back to the page';

// ---- layout constants
const C2 = {
  ground: 600, fire: [300, 600], heroR: 64,
  book: { x: 740, y: 160, w: 600, h: 480 },
  ell: { cx: 1040, cy: 420, rx: 230 },              // the textbook's flat ellipse (ry animates)
  orb: { cx: 1040, cy: 425, r: 165 },                // the true, near-circular orbit
  sunA: [900, 420], sunB: [1028, 425],               // the Sun: textbook spot → near the centre
  grads: [[920, 850], [1080, 846], [1240, 852]], gradR: 40,
  globe: [1570, 440], globeR: 130,
};
const c2_HY = C2.ground - C2.heroR * 1.42;          // the hero's centre y (feet on the ground line)
const c2_lab = (str, x, y, size, t0, o = {}) => { if (TT < t0) return; alphaDo(o.a ?? 1, () => label(str, x, y, size, { reveal: ev(t0, o.d ?? 0.45), key: 'c2l' + str, col: o.col, align: o.align })); };

// ---------------------------------------------------------------------
//  m1 — campfire + hero
// ---------------------------------------------------------------------
function c2_fire(x, y, k) {
  if (k <= 0) return;
  // a faint warm wash on the ground (yellow = heat/light)
  alphaDo(seg(k, 0.5, 1) * 0.22, () => gfill(loopPts(x, y - 30, 120, 70, 0, 0, 40), '#f0a35a', { key: 'c2fw', off: [0, 0] }));
  // logs: two crossed sticks (graphite hatch, ink outline)
  for (const s of [-1, 1]) {
    const P = xform([[-80, -12], [80, -12], [84, 0], [80, 12], [-80, 12], [-84, 0]], x, y - 10, s * 0.32);
    gfill(P, '#d8ccb0', { key: 'c2lg' + s, a: seg(k, 0, 0.3) });
    gline(closeP(P), { w: 3.5, key: 'c2lo' + s, part: seg(k, 0, 0.35) });
  }
  // flames: three tongues that flicker on the boil
  const fk = seg(k, 0.35, 1); if (fk <= 0) return;
  [[-34, 0.75, 0], [0, 1.0, 1], [32, 0.7, 2]].forEach(([dx, h, i]) => {
    const fl = Math.sin(TT * 9 + i * 2.1) * 0.08, hh = 118 * h * fk * (1 + fl), sw = 6 * Math.sin(TT * 7 + i);
    const bx = x + dx, by = y - 18, w = 34 * h;
    const P = [[bx - w, by], [bx - w * 0.9, by - hh * 0.4], [bx - w * 0.3 + sw * 0.5, by - hh * 0.75], [bx + sw, by - hh], [bx + w * 0.45 + sw * 0.5, by - hh * 0.62], [bx + w * 0.9, by - hh * 0.35], [bx + w, by]];
    gfill(P, '#e8913a', { key: 'c2ff' + i, a: 0.95 });
    if (i === 1) { const Q = P.map(([px, py]) => [bx + (px - bx) * 0.5, by + (py - by) * 0.55]); gfill(Q, '#f4bd7e', { key: 'c2fi', a: 0.95 }); }
    gline(P, { w: 3.2, key: 'c2fo' + i, amp: 1.0, col: '#c4632a' });
  });
}
// the hero's x along the chapter: hops in mid, walks to the fire, backs away, stays there
function c2_heroX(t) {
  const near = EZ.io(seg(t, 2.4, 2.95)), far = EZ.io(seg(t, 3.85, 4.5));
  return 560 + (450 - 560) * near + (630 - 450) * far;
}
function c2_hero() {
  if (TT < 0.9) return;
  const walking = (TT > 2.4 && TT < 2.95) || (TT > 3.85 && TT < 4.5);
  const hot = seg(TT, 2.8, 3.0) * (1 - seg(TT, 3.85, 4.0));
  const cold = seg(TT, 4.3, 4.5) * (1 - seg(TT, 6.2, 6.8));
  let x = c2_heroX(TT), y = c2_HY, r = C2.heroR * popS(0.9);
  if (cold > 0) x += (B % 2 ? 3 : -3) * cold;                      // shiver
  let o = { legs: true, step: walking ? Math.sin(TT * 16) : 0, look: [-0.8, 0], mood: 'calm' };
  if (TT > 3.85) o.look = [-0.6, 0];
  if (hot > 0.5) o.mood = 'wow';
  if (cold > 0.5) o.mood = 'puzzled';
  if (TT > 5.6) o.look = [0.9, -0.5];                                // looking at the textbook
  if (TT > 12.2) o.look = [0.9, 0.6];                                // at the graduates
  if (TT > 17.6) o.look = [0.9, -0.4];                               // back at the orbit
  if (TT > 22.3) o.look = [0, 0.8];                                  // at the bars below
  // m5: the shrug ("chỉ chênh nhau")
  const sh = seg(TT, 24.3, 24.6) * (1 - seg(TT, 25.9, 26.3));
  if (sh > 0) { o.arms = [lerp(-0.6, 1.0, sh), lerp(-0.6, 1.0, sh)]; o.sy = 1 - 0.07 * sh; o.sx = 1 + 0.04 * sh; o.mood = 'calm'; o.look = [0, -0.2]; }
  if (TT > 27.0) o.look = [1, -0.3];                                 // at the globe
  // m2: two nods ("nghe càng hợp lý")
  const nod = Math.max(0, Math.sin(Math.PI * 2 * seg(TT, 10.9, 11.9)));
  if (nod > 0) { y += 8 * nod; o.look = [0.9, 0.2 * nod]; o.mood = 'happy'; }
  // m7: a small hop when the stamp lands
  const hop = Math.sin(Math.PI * seg(TT, 37.75, 38.15));
  if (TT > 37.7) o.mood = 'wow';
  y -= 26 * hop;
  hero(x, y, r, o);
  // sweat by the fire
  if (hot > 0) for (let i = 0; i < 2; i++) sweat(x + (i ? 52 : -50), y - 40, ((TT - 2.8) * 1.4 + i * 0.5) % 1, 'c2sw' + i);
  // cold breath (grey-blue puffs) away from the fire
  if (cold > 0) alphaDo(cold, () => { for (let i = 0; i < 2; i++) { const u = ((TT - 4.3) * 1.2 + i * 0.5) % 1;
    alphaDo(1 - u, () => gpencil(loopPts(x + r * 0.95 + u * 50, y + r * 0.2 - u * 26, 10 + u * 12, 7 + u * 8, 0.1), { col: COL.sea, w: 3, key: 'c2br' + i, a: 0.95 })); } });
  // m7: "!" above the hero
  if (TT > 37.75) alphaDo(seg(TT, 37.75, 37.9), () => label('!', x + r * 0.9, y - r * 1.05, 56, { key: 'c2ex' }));
}
// the thought bubble: Sun + Earth, the Earth close (the guess carried over to the sky)
function c2_bubble() {
  const k = ev(4.6, 0.6); if (k <= 0) return;
  const cx = 545, cy = 318, hx = c2_heroX(TT);
  const tails = [[hx - 22, c2_HY - C2.heroR - 18, 9], [hx - 40, c2_HY - C2.heroR - 44, 14]];
  tails.forEach(([x, y, r], i) => { if (k > 0.15 * (i + 1)) { gfill(loopPts(x, y, r, r, 0, 0, 20), SK.sheet, { key: 'c2bt' + i }); gpencil(loopPts(x, y, r, r, 0.08), { w: 2.6, key: 'c2bto' + i }); } });
  const P = []; for (let i = 0; i < 64; i++) { const a = i / 64 * TAU, w = 1 + 0.07 * Math.sin(a * 9); P.push([cx + Math.cos(a) * 140 * w, cy + Math.sin(a) * 74 * w]); }
  if (k > 0.3) gfill(P, SK.sheet, { key: 'c2bf', a: seg(k, 0.3, 0.6) });
  gpencil(writeOn(closeP(P), seg(k, 0.1, 0.7)) ?? P, { w: 3, key: 'c2bo' });
  const kk = ev(5.0, 0.6);
  if (kk > 0) {
    drawSun(cx - 60, cy, 26, { key: 'c2bs', part: kk, rays: 0.7 });
    const ex = cx - 60 + lerp(56, 112, EZ.io(seg(TT, 5.6, 6.4)) * (1 - EZ.io(seg(TT, 6.6, 7.2))));   // drifts out and back in
    drawEarth(ex, cy, 18, { key: 'c2be', part: seg(kk, 0.3, 1), axis: 0, night: 0.8 });
  }
}

// ---------------------------------------------------------------------
//  m2 / m4 — the textbook page
// ---------------------------------------------------------------------
function c2_book() {
  const k = ev(5.35, 1.0); if (k <= 0) return;
  const { x, y, w, h } = C2.book;
  const P = sketchBox(x, y, w, h, 10);
  alphaDo(seg(k, 0.2, 0.6), () => { smudge(x + w / 2 + 14, y + h / 2 + 18, w * 0.52, h * 0.52, 0.12); gfill(P, SK.sheet, { key: 'c2bkf' }); });
  gline(P, { w: 4, key: 'c2bko', part: seg(k, 0, 0.6) });
  // the gutter of the book on the left, and the corner of the next page
  gpencil([[x + 26, y + 10], [x + 26, y + h - 10]], { w: 2.6, key: 'c2bkg', part: seg(k, 0.4, 0.8), a: 0.7 });
  gpencil([[x + w - 50, y + h], [x + w, y + h - 46]], { w: 2.4, key: 'c2bkc', part: seg(k, 0.6, 1), a: 0.7 });
  if (TT > 5.9) label('Địa lí', x + 50, y + 58, 40, { align: 'left', col: SK.graph, reveal: ev(5.9, 0.4), key: 'c2geo' });
}
// x of the eraser (m4), and its sweep
const c2_ERASE = [17.75, 18.95];
function c2_eraserX(t) { return lerp(760, 1340, EZ.io(seg(t, c2_ERASE[0], c2_ERASE[1]))); }
function c2_textbookDiagram() {
  if (TT < 6.7) return;
  const ex = TT > c2_ERASE[0] ? c2_eraserX(TT) : -1e4;
  if (ex > 1335) return;                                                  // all rubbed out
  ctx.save(); ctx.beginPath(); ctx.rect(ex, -500, 1e5, 3000); ctx.clip();
  const { cx, cy, rx } = C2.ell, ry = lerp(128, 84, EZ.io(seg(TT, 9.1, 9.6)));   // "dẹt": it squashes flatter
  drawOrbit(cx, cy, rx, ry, { part: ev(6.8, 1.3), key: 'c2fe', w: 3.2, dash: [16, 12] });
  const ek = ev(8.6, 0.7);
  if (ek > 0) {
    drawEarth(cx - rx, cy, 20, { key: 'c2e1', part: ek, axis: 0, sunAng: 0, night: 0.9 });
    drawEarth(cx + rx, cy, 20, { key: 'c2e2', part: seg(ek, 0.2, 1), axis: 0, night: 0.9 });
  }
  if (TT > 9.8) label('hè?', cx - rx + 10, cy + 122, 48, { reveal: ev(9.8, 0.4), key: 'c2he' });
  if (TT > 10.4) label('đông?', cx + rx - 20, cy + 122, 48, { reveal: ev(10.4, 0.4), key: 'c2dong' });
  // "nghe càng hợp lý": pencil arrows Sun → each Earth (short / long)
  const ak = ev(10.75, 0.6);
  if (ak > 0) { arrow([C2.sunA[0] - 40, cy - 30], [cx - rx + 18, cy - 24], { part: ak, key: 'c2pa1', w: 3, pencil: true, head: 14 });
    arrow([C2.sunA[0] + 44, cy - 30], [cx + rx - 26, cy - 24], { part: ev(11.0, 0.8), key: 'c2pa2', w: 3, pencil: true, head: 16 }); }
  ctx.restore();
}
function c2_sunPos() { const u = EZ.io(seg(TT, 18.9, 19.5)); return [lerp(C2.sunA[0], C2.sunB[0], u), lerp(C2.sunA[1], C2.sunB[1], u)]; }
function c2_bookSun() { const k = ev(7.5, 0.8); if (k <= 0) return; const [x, y] = c2_sunPos(); drawSun(x, y, 34, { key: 'c2sun', part: k }); }
// the true orbit (m4 on): near-circle, ink, an Earth riding slowly round it
function c2_trueOrbit() {
  if (TT < 19.0) return;
  const { cx, cy, r } = C2.orb;
  const P = loopPts(cx, cy, r, r * 0.985, 0.04, 0.2, 120);
  gline(writeOn(P, ev(19.0, 1.4)) ?? P, { w: 3.6, key: 'c2to' });
  const ek = ev(19.9, 0.6);
  if (ek > 0) {
    const a = -(TT - 19.9) * 0.3, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.985, [sx, sy] = c2_sunPos();
    drawEarth(x, y, 20, { key: 'c2te', part: ek, axis: 0, sunAng: Math.atan2(sy - y, sx - x), night: 0.9 });
  }
  if (TT > 20.9) label('gần như tròn', cx, C2.book.y + 66, 52, { reveal: ev(20.9, 0.5), key: 'c2tron' });
}
function c2_eraser() {
  if (TT < c2_ERASE[0] - 0.3 || TT > c2_ERASE[1] + 0.4) return;
  const k = seg(TT, c2_ERASE[0] - 0.3, c2_ERASE[0]) * (1 - seg(TT, c2_ERASE[1] + 0.1, c2_ERASE[1] + 0.4));
  const x = c2_eraserX(TT), y = C2.ell.cy + 10 + 46 * Math.sin((TT - c2_ERASE[0]) * 22);
  // a few crumbs left behind (≤ 6, r ≥ 18 apart from each other)
  for (let i = 0; i < 6; i++) { const cxm = 800 + i * 95; if (x > cxm + 30) { const R = RNG('c2cr', i), cy = C2.ell.cy + R.n(70);
    alphaDo(1 - seg(TT, c2_ERASE[1] + 0.2, c2_ERASE[1] + 1.0), () => gpencil(loopPts(cxm, cy, 7, 4, 0.1), { w: 3, key: 'c2crm' + i, col: SK.graph })); } }
  alphaDo(k, () => eraserTool(x, y, -0.35, 0.8));
}

// ---------------------------------------------------------------------
//  m3 — three graduates
// ---------------------------------------------------------------------
function c2_grad(x, y, r, k, i) {
  if (k <= 0) return;
  const bob = -10 * Math.max(0, Math.sin(Math.PI * seg(TT, 15.9 + i * 0.2, 16.3 + i * 0.2)));  // a nod each: "như vậy"
  y += bob;
  // gown shoulders
  const G = [[x - r * 1.35, y + r * 1.25], [x - r * 1.1, y + r * 0.7], [x - r * 0.4, y + r * 0.55], [x + r * 0.4, y + r * 0.55], [x + r * 1.1, y + r * 0.7], [x + r * 1.35, y + r * 1.25]];
  alphaDo(seg(k, 0.2, 0.5), () => gfill(G, '#d9d2c4', { key: 'c2gg' + i }));
  gpencil(G, { w: 3, key: 'c2ggo' + i, part: seg(k, 0, 0.5) });
  // head
  const H = loopPts(x, y, r, r, 0, 0, 36);
  alphaDo(seg(k, 0.2, 0.5), () => gfill(H, SK.sheet, { key: 'c2gh' + i }));
  gpencil(loopPts(x, y, r, r, 0.08), { w: 3.2, key: 'c2gho' + i, part: seg(k, 0, 0.5) });
  if (k > 0.5) { for (const s of [-1, 1]) { ctx.fillStyle = SK.ink; ctx.beginPath(); ctx.arc(x + s * r * 0.32, y + r * 0.08, r * 0.08, 0, TAU); ctx.fill(); }
    gline(arcPts(x, y + r * 0.22, r * 0.28, 0.25 * Math.PI, 0.75 * Math.PI, 8), { w: 3, key: 'c2gm' + i, second: false, amp: 0.4 }); }
  // mortarboard
  const ck = seg(k, 0.5, 1); if (ck <= 0) return;
  const top = y - r * 0.95, D = [[x - r * 1.25, top], [x, top - r * 0.38], [x + r * 1.25, top], [x, top + r * 0.38]];
  gfill([[x - r * 0.62, top + 4], [x + r * 0.62, top + 4], [x + r * 0.58, y - r * 0.55], [x - r * 0.58, y - r * 0.55]], SK.lead, { key: 'c2gc' + i, a: 0.85 * ck });
  gfill(D, SK.lead, { key: 'c2gd' + i, a: 0.9 * ck });
  gline(closeP(D), { w: 3, key: 'c2gdo' + i, part: ck });
  if (ck > 0.6) { const sw = 4 * Math.sin(TT * 5 + i); gline([[x, top], [x + r * 0.95, top + r * 0.1], [x + r * 1.0 + sw, top + r * 0.6]], { w: 2.6, key: 'c2gt' + i, second: false, amp: 0.4 });
    gline(loopPts(x + r * 1.0 + sw, top + r * 0.68, 5, 7, 0.1), { w: 3, key: 'c2gtb' + i, second: false }); }
}
function c2_grads() {
  C2.grads.forEach(([x, y], i) => c2_grad(x, y, C2.gradR, ev(12.0 + i * 0.45, 0.9), i));
  // the one bubble the three of them share
  const k = ev(14.8, 0.6);
  if (k > 0) {
    const cx = 1080, cy = 714, P = loopPts(cx, cy, 165, 40, 0, 0, 48);
    for (const [gx] of C2.grads) gpencil([[gx + (cx - gx) * 0.1, 778], [lerp(gx, cx, 0.35), 750]], { w: 2.6, key: 'c2bbt' + gx, part: seg(k, 0.5, 1) });
    if (k > 0.3) gfill(P, SK.sheet, { key: 'c2bbf', a: seg(k, 0.3, 0.6) });
    gline(writeOn(closeP(P), seg(k, 0, 0.7)) ?? P, { w: 3.2, key: 'c2bbo' });
    if (TT > 15.3) label('gần hơn!', cx, cy + 16, 48, { reveal: ev(15.3, 0.5), key: 'c2ganhon' });
  }
  if (TT > 13.7) label('1987', 1296, 884, 48, { align: 'left', reveal: ev(13.7, 0.4), key: 'c2y87', col: SK.ink });
}

// ---------------------------------------------------------------------
//  m5 — the two distance bars
// ---------------------------------------------------------------------
function c2_bars() {
  if (TT < 22.3) return;
  const x0 = 222, px = 2.6, sun = [184, 806];
  drawSun(sun[0], sun[1], 22, { key: 'c2bsun', part: ev(22.3, 0.5), rays: 0.6 });
  [[147, 770, 22.45], [152, 842, 23.35]].forEach(([v, y, t0], i) => {
    const k = ev(t0, 0.6); if (k <= 0) return;
    const x1 = x0 + v * px, xx = lerp(x0, x1, EZ.o2(k)), P = sketchBox(x0, y - 17, xx - x0, 34, 4);
    gfill(P, '#d9d2c4', { key: 'c2bf' + i });
    ctx.save(); gclip(P); ghatch(x0, y - 20, xx, y + 20, { ang: -0.8, gap: 10, col: SK.graph, w: 2, a: 0.7, key: 'c2bh' + i }); ctx.restore();
    gline(P, { w: 3.2, key: 'c2bo' + i });
    if (k > 0.8) label(String(v), x1 + 18, y + 16, 48, { align: 'left', reveal: seg(k, 0.8, 1), key: 'c2bn' + v });
  });
  if (TT > 23.9) label('triệu km', 222, 920, 44, { align: 'left', col: SK.graph, reveal: ev(23.9, 0.4), key: 'c2tkm' });
  // the gap between the two ends: two pencil ticks
  const tk = ev(24.4, 0.4);
  if (tk > 0) for (const v of [147, 152]) gpencil([[x0 + v * px, 745], [x0 + v * px, 868 + 0 * tk]], { w: 2.6, key: 'c2tk' + v, part: tk, a: 0.85 });
  if (TT > 25.2) {
    const w = letterW('≈ 3%', 56, 'hand');
    highlight(540 - w / 2 - 10, 540 + w / 2 + 10, 902, 36, ev(25.8, 0.35), { key: 'c2hl' });
    handLetter('≈ 3%', 540, 920, 56, { face: 'hand', reveal: ev(25.2, 0.4), key: 'c2pct' });
  }
}

// ---------------------------------------------------------------------
//  m6 / m7 — the globe
// ---------------------------------------------------------------------
const c2_GTILT = -TILT;                                    // north leans LEFT, toward the (off-page, left) Sun: July
function c2_globe() {
  const k = ev(26.5, 1.4); if (k <= 0) return null;
  const [x, y] = C2.globe, r = C2.globeR;
  const pulse = 1 + 0.03 * Math.sin(Math.PI * seg(TT, 33.6, 34.1));      // "cùng một Trái Đất"
  const G = drawEarth(x, y, r * pulse, { key: 'c2g', part: k, tilt: c2_GTILT, night: 1, nLabel: false });
  // the "B" on the LEFT of the north tip (keeps the right side clear for the Hà Nội label)
  if (k > 0.98) { const b = [x + G.ux * r * 1.32, y + G.uy * r * 1.32]; label('B', b[0] - G.px * 30, b[1] - G.py * 30 + 14, 40, { key: 'c2gB' }); }
  const HN = G.lat(21), AU = G.lat(-25);
  const hn = [lerp(HN.a[0], HN.b[0], 0.25), lerp(HN.a[1], HN.b[1], 0.25)], au = [lerp(AU.a[0], AU.b[0], 0.22), lerp(AU.a[1], AU.b[1], 0.22)];
  // m7: the two halves, two seasons (a wash each side of the equator)
  const hk = ev(36.3, 0.6);
  if (hk > 0) {
    const disc = loopPts(x, y, r * pulse, r * pulse, 0, 0, 72), eq = G.lat(0), U = [G.ux * r * 2.2, G.uy * r * 2.2];
    ctx.save(); gclip(disc); ctx.beginPath(); ctx.moveTo(eq.a[0] - G.px * 40, eq.a[1] - G.py * 40); ctx.lineTo(eq.b[0] + G.px * 40, eq.b[1] + G.py * 40);
    ctx.lineTo(eq.b[0] + U[0] + G.px * 40, eq.b[1] + U[1]); ctx.lineTo(eq.a[0] + U[0] - G.px * 40, eq.a[1] + U[1]); ctx.closePath(); ctx.clip();
    gfill(disc, COL.lit, { key: 'c2hN', a: 0.4 * hk, off: [0, 0] }); ctx.restore();
    ctx.save(); gclip(disc); ctx.beginPath(); ctx.moveTo(eq.a[0] - G.px * 40, eq.a[1] - G.py * 40); ctx.lineTo(eq.b[0] + G.px * 40, eq.b[1] + G.py * 40);
    ctx.lineTo(eq.b[0] - U[0] + G.px * 40, eq.b[1] - U[1]); ctx.lineTo(eq.a[0] - U[0] - G.px * 40, eq.a[1] - U[1]); ctx.closePath(); ctx.clip();
    gfill(disc, COL.sea, { key: 'c2hS', a: 0.3 * hk, off: [0, 0] }); ctx.restore();
  }
  // Hà Nội: a dot, sunlight from the left (the Sun is off to the left)
  if (TT > 29.2) {
    const pk = popS(29.2);
    ctx.fillStyle = SK.ink; ctx.beginPath(); ctx.arc(hn[0], hn[1], 10 * pk, 0, TAU); ctx.fill();
    gline(loopPts(hn[0], hn[1], 14 * pk, 14 * pk, 0.1), { w: 2.6, key: 'c2hnr' });
    gpencil([[hn[0] + 6, hn[1] - 14], [1556, 300]], { w: 2.4, key: 'c2hnl', part: ev(29.4, 0.3), a: 0.8 });
    if (TT > 29.6) label('Hà Nội: hè', 1548, 296, 48, { align: 'left', reveal: ev(29.6, 0.45), key: 'c2lhn' });
    const rk = ev(29.9, 0.6);
    for (let i = 0; i < 3; i++) { const yy = hn[1] - 24 + i * 24, a0 = [1400, yy - 26 + i * 4], a1 = [hn[0] - 24, yy];
      beam(a0, a1, 7, { key: 'c2ray' + i, part: seg(rk, i * 0.15, 0.7 + i * 0.15), a: 0.9 }); }
  }
  // Úc: a dot, cold wind (grey-blue)
  if (TT > 30.8) {
    const pk = popS(30.8);
    ctx.fillStyle = SK.ink; ctx.beginPath(); ctx.arc(au[0], au[1], 10 * pk, 0, TAU); ctx.fill();
    gline(loopPts(au[0], au[1], 14 * pk, 14 * pk, 0.1), { w: 2.6, key: 'c2aur' });
    gpencil([[au[0] + 6, au[1] + 14], [1590, 618]], { w: 2.4, key: 'c2aul', part: ev(31.0, 0.3), a: 0.8 });
    if (TT > 31.2) label('Úc: đông', 1610, 664, 48, { reveal: ev(31.2, 0.45), key: 'c2lau' });
    const wk = ev(32.0, 0.6);
    for (let i = 0; i < 2; i++) { const wx = 1430 + i * 8, wy = au[1] + 36 + i * 34, drift = 6 * Math.sin(TT * 3 + i);
      const P = [[wx - 30 + drift, wy], [wx + 20 + drift, wy - 4], [wx + 42 + drift, wy - 18], [wx + 30 + drift, wy - 32], [wx + 16 + drift, wy - 22]];
      gline(writeOn(P, seg(wk, i * 0.25, 0.7 + i * 0.25)) ?? P, { w: 3.6, col: COL.sea, key: 'c2wd' + i, second: false }); }
  }
  return { G, hn, au };
}
// m7: the same distance (two equal dashed lines toward the Sun), a two-way arrow, the stamp
function c2_globeM7(g) {
  if (!g || TT < 33.5) return;
  // "cùng một Trái Đất": one pencil loop round the whole globe
  { const [x, y] = C2.globe, r = C2.globeR + 26, P = loopPts(x, y, r, r, 0.1, -2.4, 80); gpencil(writeOn(P, ev(33.55, 0.9)) ?? P, { w: 3, key: 'c2loop', a: 0.8 }); }
  if (TT < 34.6) return;
  const { hn, au } = g, L = 108;
  const dk = ev(34.75, 0.6);
  ctx.save(); ctx.setLineDash([12, 10]);
  gpencil([[hn[0] - 18, hn[1]], [hn[0] - 18 - L * dk, hn[1]]], { w: 3, key: 'c2dq1', a: 0.9 });
  gpencil([[au[0] - 18, au[1]], [au[0] - 18 - L * dk, au[1]]], { w: 3, key: 'c2dq2', a: 0.9 });
  ctx.restore();
  if (dk > 0.9) { const xm = Math.min(hn[0], au[0]) - 18 - L - 4; for (const [p] of [[hn], [au]]) gline([[p[0] - 18 - L, p[1] - 12], [p[0] - 18 - L, p[1] + 12]], { w: 3, key: 'c2dqe' + p[1], second: false }); void xm; }
  // two-way arrow outside the globe on the right (from the middle out to both halves)
  const ak = ev(36.85, 0.6), [x, y] = C2.globe, r = C2.globeR;
  arrow([x + r + 42, y], [x + r * 0.62, y - r * 0.92], { part: ak, bend: [30, 6], key: 'c2a1', w: 4 });
  arrow([x + r + 42, y], [x + r * 0.62, y + r * 0.92], { part: ak, bend: [30, -6], key: 'c2a2', w: 4 });
  // the stamp (red, the page's one)
  if (TT > 37.65) { const s = popS(37.65); c2_stamp('trái mùa!', 1572, 770, 1 + 0.25 * (1 - s), -0.06, Math.min(1, s * 1.3)); }
}

// a red rubber stamp in the hand face (Pangolin): rough double box, worn specks knocked out
function c2_stamp(str, x, y, s, rot, a) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  const size = 60, w = letterW(str, size, 'hand') + 64, h = 92;
  gline(sketchBox(-w / 2, -h / 2, w, h, 12), { w: 6, col: SK.red, key: 'c2st1', second: false });
  gline(sketchBox(-w / 2 + 10, -h / 2 + 9, w - 20, h - 18, 9), { w: 2.6, col: SK.red, key: 'c2st2', second: false });
  handLetter(str, 0, 20, size, { face: 'hand', col: SK.red, key: 'c2stt', jit: 0.5 });
  ctx.fillStyle = SK.paper; const R = RNG('c2stk');
  for (let i = 0; i < 140; i++) { ctx.globalAlpha = 0.5 * a; ctx.fillRect(-w / 2 + R.f() * w, -h / 2 + R.f() * h, 2 + R.f() * 3, 2 + R.f() * 2); }
  ctx.restore();
}
// ---------------------------------------------------------------------
//  the page
// ---------------------------------------------------------------------
function c2_page() {
  sketchPage({ grid: 'dots' });
  chTag();
  // m1
  const gk = ev(0.2, 0.7);
  if (gk > 0) gpencil([[180, C2.ground], [lerp(180, 760, gk), C2.ground]], { w: 3, key: 'c2gr', a: 0.85 });
  c2_fire(C2.fire[0], C2.fire[1], ev(0.3, 1.2));
  if (TT > 3.0) label('gần: nóng', 415, 664, 46, { reveal: ev(3.0, 0.4), key: 'c2gn' });
  if (TT > 4.45) label('xa: lạnh', 645, 664, 46, { reveal: ev(4.45, 0.4), key: 'c2xl' });
  // m2 / m4
  c2_book();
  c2_textbookDiagram();
  c2_trueOrbit();
  c2_bookSun();
  // m3
  c2_grads();
  // m5
  c2_bars();
  // m6 / m7
  const g = c2_globe();
  c2_globeM7(g);
  // the hero and its bubble on top of its corner
  c2_bubble();
  c2_hero();
  c2_eraser();
}
for (const id of IDS) SCENES[id] = c2_page;
