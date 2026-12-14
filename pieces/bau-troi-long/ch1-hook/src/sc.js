// =====================================================================
//  SCENES — chapter 1 "Mở đầu" (owned by the chapter agent). ONE page; every era draws the whole page (c1_page) at
//  its own time, the global camera (bridges.js) travels over it.
//
//  PAGE MAP (world = the 1920×1080 page):
//    h1–h2   the OPENING PICTURE (shared OPEN coords): paper sky → blue (on "xanh"), noon Sun, white ray to Bé,
//            "trắng?"; then the Sun slides down to the horizon yellow → orange → red, the sky turns sunset.
//    h3      a page-swipe (right → left) turns the same frame into the Moon: black sky, grey ground, bright Sun at
//            noon, a small blue Earth; Bé gets an astronaut helmet; "Mặt Trăng" on the ground.
//    h4      the big frame shrinks into the right-hand of three taped cards (blue / sunset / black) along the top;
//            two big "?" in the middle (on "đâu ra", "đổi màu"). Bé stays bottom-left, puzzled.
//    h5      two pencil arrows from the "?" to one bulb, "1 ý" (the page's ONE yellow highlight). Bé nods.
//    h6      a gift box bottom-right: the lid opens, a round peek of a dusty brown sky with a small Sun ringed in BLUE,
//            "?"; the lid closes on "để dành". Pull back to the whole page.
//  Colour: terracotta = Bé · yellow = Sun + white ray + the "1 ý" highlight · blue = blue sky / blue halo / Earth ·
//  orange-red = sunset sky + low Sun · night = Moon sky · dust = the gift's (Mars) sky · red marker = chTag only.
// =====================================================================
TITLES.h1 = 'Khung trời giấy, Mặt Trời trưa, tia nắng trắng tới Bé, "trắng?"; trời tô xanh dần, nhãn "xanh"';
TITLES.h2 = 'Mặt Trời trượt xuống chân trời, vàng → cam → đỏ; trời chuyển hoàng hôn; Bé quay theo, "wow"';
TITLES.h3 = 'Gạt trang: cùng khung thành Mặt Trăng — trời đen, Mặt Trời chói, Trái Đất xanh nhỏ; Bé đội mũ; "Mặt Trăng"';
TITLES.h4 = 'Khung lớn thu vào thẻ thứ ba; 3 thẻ dán băng dính (xanh / đỏ / đen); hai dấu "?" to giữa trang';
TITLES.h5 = 'Hai mũi tên chì từ hai "?" về một bóng đèn, nhãn "1 ý" (dạ quang); Bé gật';
TITLES.h6 = 'Hộp quà góc phải: nắp hé, trời nâu bụi với Mặt Trời nhỏ quầng xanh lam, "?"; nắp đóng; lùi ra cả trang';

// ---------------------------------------------------------------------------------------------------------------
//  timing (all from the voice)
// ---------------------------------------------------------------------------------------------------------------
const c1_T = {
  ray: VW('h1', 'nắng'), white: VW('h1', 'trắng'), blue: VW('h1', 'trời', 2) - 0.1, xanh: VW('h1', 'xanh'),
  rayOut: VW('h2', 'vẫn') - 0.2, set0: VW('h2', 'vẫn'), set1: VW('h2', 'ấy', 2) + 0.15, sunset: VW('h2', 'bầu') - 0.15,
  red: VW('h2', 'đỏ') - 0.1,
  wipe: VW('h3', 'còn') + 0.06, moonLb: VW('h3', 'trăng'), earth: VW('h3', 'giữa'), glare: VW('h3', 'chói'), dark: VW('h3', 'đen'),
  shrink: ET('h4') + 0.05, q1: VW('h4', 'đâu'), q2: VW('h4', 'đổi'), look2: VW('h4', 'vì'),
  ar1: VW('h5', 'trả'), ar2: VW('h5', 'hai'), bulbP: VW('h5', 'chỉ'), bulbI: VW('h5', 'một'), idea: VW('h5', 'ý'), duy: VW('h5', 'duy'), nod: VW('h5', 'nhất'),
  gift: ET('h6') + 0.1, open: VW('h6', 'hoàng') - 0.1, halo: VW('h6', 'xanh') - 0.15, close: VW('h6', 'để'), end: VW('h6', 'cuối'),
};
c1_T.shrinkE = c1_T.shrink + 0.9;
const c1_S = 400 / (OPEN.x1 - OPEN.x0);                       // the big frame → a card's picture (400 px wide)
const c1_CARDS = [
  { cx: 450, cy: 320, kind: 'blue', rot: -0.03, t: ET('h4') + 0.25 },
  { cx: 960, cy: 320, kind: 'sunset', rot: 0.025, t: ET('h4') + 0.55 },
  { cx: 1470, cy: 320, kind: 'moon', rot: 0, t: c1_T.shrink + 0.35 },
];
const c1_Q = [[720, 668], [1200, 668]];                       // the two big "?" (baselines)
const c1_BULB = [960, 790];
const c1_GIFT = { x: 1380, y: 740, w: 200, h: 140 };

// ---------------------------------------------------------------------------------------------------------------
//  helpers
// ---------------------------------------------------------------------------------------------------------------
const c1_hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const c1_mix = (a, b, u) => { const x = c1_hex(a), y = c1_hex(b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], clamp(u))).toString(16).padStart(2, '0')).join(''); };
const c1_on = (t0, t1, d = 0.3) => ev(t0, d) * (1 - ev(t1, d));               // a gesture held between t0 and t1
const c1_wig = (t, amt = 0.05) => (TT < t ? 0 : amt * Math.sin((TT - t) * 17) * Math.exp(-(TT - t) * 4.5));

// the sky colours, drawn UNDER skyScene({ sky: 'paper' }) so one outline serves every state
function c1_fillBlue(sp) {
  const { x0, y0, x1, hz } = OPEN, panel = sketchBox(x0, y0, x1 - x0, hz - y0, 18);
  gfill(panel, COL.blueL, { key: 'c1bf', a: 0.35 * sp });
  scribbleFill(panel, COL.blueL, { key: 'c1bs', gap: 24, w: 8, base: 0.3, part: sp });
}
function c1_fillSunset(sp) {
  const { x0, y0, x1, hz } = OPEN, panel = sketchBox(x0, y0, x1 - x0, hz - y0, 18);
  gfill(panel, COL.orangeL, { key: 'c1sf', a: 0.3 * sp });
  scribbleFill(sketchBox(x0, y0, x1 - x0, (hz - y0) * 0.45, 18), COL.blueL, { key: 'c1st', gap: 30, w: 7, base: 0.25, part: sp, a: 0.7 });
  scribbleFill(sketchBox(x0, y0 + (hz - y0) * 0.4, x1 - x0, (hz - y0) * 0.6, 4), COL.orangeL, { key: 'c1sm', gap: 22, w: 8, base: 0.3, part: sp });
  scribbleFill(sketchBox(x0, hz - 170, x1 - x0, 170, 4), COL.orange, { key: 'c1sb', gap: 20, w: 8, base: 0.3, part: sp, a: 0.85 });
}

// ---------------------------------------------------------------------------------------------------------------
//  h1–h2: the opening picture on Earth
// ---------------------------------------------------------------------------------------------------------------
const c1_setU = () => EZ.io(seg(TT, c1_T.set0, c1_T.set1));
function c1_earthSide() {
  const sb = ev(c1_T.blue, 1.25), ks = ev(c1_T.sunset, 1.7);
  if (ks < 1) alphaDo(1 - ks, () => c1_fillBlue(sb));
  if (ks > 0) c1_fillSunset(ks);
  skyScene({ sky: 'paper' });
  // the Sun: noon → sliding down to the horizon, yellow → orange → red
  const u = c1_setU(), cr = ev(c1_T.red, 0.7), cu = seg(TT, c1_T.set0 + 0.3, c1_T.set1);
  const col = cr > 0 ? c1_mix(COL.orange, COL.red, cr) : c1_mix(COL.sun, COL.orange, cu);
  const colD = cr > 0 ? c1_mix(COL.orange, COL.red, cr) : c1_mix(COL.sunD, COL.orange, cu);
  drawSun(1400, lerp(300, OPEN.hz, u), lerp(85, 95, u), { col, colD, clipY: OPEN.hz, rays: 1 - 0.55 * u, key: 'c1sun' });
  // the glitter path on the sea under the low Sun (≤ 6 strokes)
  const gk = ev(c1_T.red + 0.2, 0.6);
  if (gk > 0) for (let i = 0; i < 5; i++) {
    const yy = OPEN.hz + 24 + i * 24, L = 120 - i * 16, tw = 0.55 + 0.45 * Math.sin(B * 0.9 + i * 1.7);
    gline([[1400 - L / 2 + (i % 2) * 14, yy], [1400 + L / 2 + (i % 2) * 14, yy + 2]], { w: 7, col: i < 2 ? COL.red : COL.orange, key: 'c1gl' + i, second: false, a: tw, part: clamp(gk * 1.6 - i * 0.15) });
  }
  // the white sunbeam to Bé (h1), gone as the Sun starts to sink
  const ra = 1 - ev(c1_T.rayOut, 0.5);
  if (ra > 0) {
    sunRay([1312, 352], [590, 622], { part: ev(c1_T.ray, 1.0), a: ra, key: 'c1ray', w: 12 });
    labelAt('trắng?', 1000, 440, 58, c1_T.white, null, { a: ra, key: 'c1lw' });
  }
  // "xanh" on the sky (a BLUE swipe: blue = the sky; the page's one yellow highlight is "1 ý")
  const xa = 1 - ks;
  if (TT > c1_T.xanh && xa > 0) alphaDo(xa, () => {
    const w = letterW('xanh', 62, 'hand'), x0 = 720 - w / 2;
    highlight(x0, x0 + w, 248 - 20, 42, ev(c1_T.xanh + 0.3, 0.3), { col: COL.blueL, a: 0.75, key: 'c1hx' });
    label('xanh', 720, 248, 62, { reveal: ev(c1_T.xanh, 0.35), key: 'c1lx' });
  });
}

// ---------------------------------------------------------------------------------------------------------------
//  h3: the same frame on the Moon
// ---------------------------------------------------------------------------------------------------------------
function c1_moonSide() {
  skyScene({ sky: 'black', sea: false, key: 'c1moon' });
  const { x0, y0, x1, hz } = OPEN, dk = ev(c1_T.dark, 0.5);
  if (dk > 0) gfill(sketchBox(x0, y0, x1 - x0, hz - y0, 18), COL.night, { key: 'c1mdk', a: 0.6 * dk });
  // a small blue Earth hanging in the black sky
  const ek = ev(c1_T.earth - 0.2, 0.7);
  const eb = 5 * Math.sin(TT * 1.3);   // the little Earth floats; it twinkles twice while the sky goes black
  sparkle(612, 200 + eb, 34, seg(TT, VW('h3', 'bầu') - 0.1, VW('h3', 'bầu') + 0.6), 'c1es1', SK.sheet);
  sparkle(508, 298 + eb, 30, seg(TT, c1_T.dark + 1.0, c1_T.dark + 1.7), 'c1es2', SK.sheet);
  if (ek > 0) { const E = loopPts(560, 250 + eb, 38, 38, 0.05);
    alphaDo(seg(ek, 0.2, 0.8), () => { gfill(E, COL.blue, { key: 'c1ef' }); gline(arcPts(552, 248 + eb, 22, 2.4, 4.2, 8), { w: 5, col: COL.blueL, key: 'c1ec', second: false }); });
    gline(E, { w: 4, col: SK.sheet, key: 'c1eo', part: ek, second: false }); }
  // the noon Sun, glaring: yellow rays (ink would vanish on the black sky) that flare on "chói"
  const fl = 1 + 0.5 * Math.sin(Math.PI * seg(TT, c1_T.glare - 0.1, c1_T.glare + 0.9));
  drawSun(1400, 300, 85, { rays: 0, key: 'c1msun' });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + 0.13, r0 = 85 * 1.2, r1 = 85 * (1.5 + 0.12 * ((i + B) % 2)) * fl;
    gline([[1400 + Math.cos(a) * r0, 300 + Math.sin(a) * r0], [1400 + Math.cos(a) * r1, 300 + Math.sin(a) * r1]], { w: 6, col: COL.sun, key: 'c1mr' + i, second: false, amp: 0.6 }); }
}

// ---------------------------------------------------------------------------------------------------------------
//  h4: three taped cards (mini pictures in the same geometry as the big frame, at c1_S)
// ---------------------------------------------------------------------------------------------------------------
function c1_cardSheet(c, i, part) {
  const ix = c.cx - 200, iy = c.cy - 110, h = (OPEN.y1 - OPEN.y0) * c1_S, S = sketchBox(ix - 22, iy - 22, 444, h + 44, 6);
  alphaDo(seg(part, 0, 0.35), () => { smudge(c.cx + 10, c.cy + 16, 240, 140, 0.08, 0); gfill(S, SK.sheet, { key: 'c1cs' + i, off: [0, 0] }); });
  gpencil(S, { closed: true, w: 2.6, key: 'c1co' + i, part: seg(part, 0.1, 0.6) });
  alphaDo(seg(part, 0.3, 0.6), () => tapeStrip(c.cx, iy - 22, 150, -c.rot * 2, 'c1tp' + i, 40));
}
function c1_cardPic(c, i, part) {
  const ix = c.cx - 200, iy = c.cy - 110, sh = (OPEN.hz - OPEN.y0) * c1_S, gh = (OPEN.y1 - OPEN.hz) * c1_S;
  const sky = sketchBox(ix, iy, 400, sh, 6), gr = [[ix, iy + sh], [ix + 400, iy + sh], [ix + 400, iy + sh + gh], [ix, iy + sh + gh]];
  const fp = seg(part, 0.3, 0.9), sp = seg(part, 0.5, 1), sx = ix + (1400 - OPEN.x0) * c1_S, sy = iy + (300 - OPEN.y0) * c1_S;
  if (fp > 0) {
    if (c.kind === 'blue') { gfill(sky, COL.blueL, { key: 'c1k' + i, a: 0.4 * fp }); scribbleFill(sky, COL.blueL, { key: 'c1ks' + i, gap: 11, w: 4, base: 0.3, part: fp }); }
    if (c.kind === 'sunset') { gfill(sky, COL.orangeL, { key: 'c1k' + i, a: 0.35 * fp });
      scribbleFill(sketchBox(ix, iy + sh * 0.45, 400, sh * 0.55, 3), COL.orange, { key: 'c1ks' + i, gap: 10, w: 4, base: 0.3, part: fp, a: 0.85 }); }
    if (c.kind === 'moon') gfill(sky, COL.night, { key: 'c1k' + i, a: 0.95 * fp });
    if (c.kind === 'moon') gfill(gr, COL.moon, { key: 'c1kg' + i, a: 0.85 * fp });
    else scribbleFill(gr, COL.seaL, { key: 'c1kg' + i, gap: 8, w: 3.5, base: 0.4, part: fp });
  }
  if (sp > 0) {
    if (c.kind === 'sunset') drawSun(sx, iy + sh, 28, { col: COL.red, clipY: iy + sh, rays: 0.8, part: sp, key: 'c1ksun' + i });
    else drawSun(sx, sy, 24, { part: sp, rays: c.kind === 'moon' ? 0 : 1, key: 'c1ksun' + i });
    if (c.kind === 'moon') { gfill(loopPts(ix + (560 - OPEN.x0) * c1_S, iy + (250 - OPEN.y0) * c1_S, 12, 12, 0.05), COL.blue, { key: 'c1ke' + i, a: sp });
      for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + 0.13; gline([[sx + Math.cos(a) * 30, sy + Math.sin(a) * 30], [sx + Math.cos(a) * 40, sy + Math.sin(a) * 40]], { w: 3, col: COL.sun, key: 'c1kr' + k, second: false, amp: 0.4 }); } }
  }
  gline(sky, { w: 3.5, key: 'c1kb' + i, part: seg(part, 0.05, 0.5) });
  gline([[ix, iy + sh + gh], [ix + 400, iy + sh + gh]], { w: 3, key: 'c1kgb' + i, part: seg(part, 0.2, 0.55), second: false });
}
function c1_card(c, i, part, pic = 1) {
  if (part <= 0) return;
  const wig = c1_wig(i === 0 ? c1_T.q1 : i === 1 ? c1_T.q2 - 1.3 : 1e9) + (i === 1 ? c1_wig(c1_T.q2, 0.04) : 0);
  ctx.save(); ctx.translate(c.cx, c.cy); ctx.rotate(c.rot + wig); ctx.translate(-c.cx, -c.cy);
  c1_cardSheet(c, i, part);
  if (pic > 0) alphaDo(pic, () => c1_cardPic(c, i, part));
  ctx.restore();
}
// the big frame (Moon state) shrinking onto card 3's picture
function c1_shrink(e) {
  const c = c1_CARDS[2], ix = c.cx - 200, iy = c.cy - 110, s = lerp(1, c1_S, e);
  ctx.save(); ctx.translate(lerp(0, ix - OPEN.x0 * c1_S, e), lerp(0, iy - OPEN.y0 * c1_S, e)); ctx.scale(s, s);
  c1_moonSide(); ctx.restore();
}

// ---------------------------------------------------------------------------------------------------------------
//  h4–h5: the "?", the arrows, the bulb
// ---------------------------------------------------------------------------------------------------------------
function c1_q(i, t) {
  if (TT < t) return;
  const [x, y] = c1_Q[i], k = popS(t), bob = 5 * Math.sin(TT * 2.3 + i * 1.9);
  ctx.save(); ctx.translate(x, y - 60 + bob); ctx.scale(0.5 + 0.5 * k, 0.5 + 0.5 * k); ctx.rotate(c1_wig(c1_T.ar1 + i * 0.25, 0.08));
  handLetter('?', 0, 60, 170, { face: 'hand', key: 'c1q' + i, reveal: ev(t, 0.2) }); ctx.restore();
}
function c1_bulb() {
  const [x, y] = c1_BULB, pp = ev(c1_T.bulbP - 0.1, 0.6), pi = ev(c1_T.bulbI - 0.1, 0.5), lit = ev(c1_T.idea, 0.35);
  if (pp <= 0) return;
  const G = loopPts(x, y - 30, 58, 62, 0.04), N = [[x - 26, y + 22], [x - 24, y + 42], [x + 24, y + 42], [x + 26, y + 22]];
  const BS = sketchBox(x - 26, y + 42, 52, 32, 7), FIL = [[x - 14, y + 26], [x - 12, y - 28], [x - 4, y - 12], [x + 4, y - 28], [x + 12, y - 12], [x + 14, y + 26]];
  gpencil(G, { key: 'c1bp', part: pp, w: 2.6 }); gpencil(N, { key: 'c1bpn', part: pp, w: 2.6 });
  if (pi > 0) {
    alphaDo(seg(pi, 0, 0.4), () => { gfill(G, SK.sheet, { key: 'c1bgf' }); gfill(BS, SK.graphL, { key: 'c1bbf', a: 0.6 }); });
    gline(G, { w: 5, key: 'c1bgo', part: pi }); gline(N, { w: 4, key: 'c1bn', part: pi, second: false });
    gline(BS, { w: 4, key: 'c1bbo', part: pi, second: false });
    gline(FIL, { w: lerp(3, 5, lit), key: 'c1bfl', part: seg(pi, 0.4, 1), second: false });
  }
  // lit: ink rays open around the glass (no yellow: the page's yellow is the Sun, the ray and the one highlight)
  if (lit > 0) for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * 0.36, r0 = 80, r1 = 80 + 34 * EZ.back(lit) + 6 * Math.sin(B * 1.3 + i);
    if (Math.abs(i - 3.5) > 3.2) continue;
    gline([[x + Math.cos(a) * r0, y - 30 + Math.sin(a) * r0], [x + Math.cos(a) * r1, y - 30 + Math.sin(a) * r1]], { w: 5, key: 'c1bl' + i, second: false, amp: 0.5 }); }
  // "1 ý" (the page's one highlighter swipe)
  if (TT > c1_T.idea) { const w = letterW('1 ý', 64, 'hand'), lx = 1090, x0 = lx - w / 2;
    highlight(x0, x0 + w, 862 - 22, 46, ev(c1_T.duy, 0.35), { key: 'c1hi' });
    label('1 ý', lx, 862, 64, { reveal: ev(c1_T.idea, 0.35), key: 'c1l1' }); }
}
function c1_arrows() {
  arrow([c1_Q[0][0] + 50, c1_Q[0][1] + 30], [c1_BULB[0] - 72, c1_BULB[1] - 20], { pencil: true, col: SK.graph, w: 4, part: ev(c1_T.ar1, 0.7), bend: [-10, 30], key: 'c1a1' });
  arrow([c1_Q[1][0] - 50, c1_Q[1][1] + 30], [c1_BULB[0] + 72, c1_BULB[1] - 20], { pencil: true, col: SK.graph, w: 4, part: ev(c1_T.ar2, 0.7), bend: [10, 30], key: 'c1a2' });
}

// ---------------------------------------------------------------------------------------------------------------
//  h6: the gift box and its secret (a dusty sky, a small Sun with a BLUE halo) — no name written: it is a secret
// ---------------------------------------------------------------------------------------------------------------
function c1_peek(e) {
  if (e <= 0.01) return;
  const { x, y, w } = c1_GIFT, cx = x + w / 2, cy = lerp(y + 40, 585, e), r = lerp(12, 96, e), C = loopPts(cx, cy, r, r, 0.03), hy = cy + r * 0.38;
  const halo = ev(c1_T.halo, 0.7), sy = hy - r * 0.04;
  ctx.save(); gclip(C);
  gfill(C, COL.dustL, { key: 'c1pf', a: 0.95, off: [0, 0] });
  scribbleFill(C, COL.dust, { key: 'c1ps', gap: 13, w: 4, base: 0.25, a: 0.75 });
  if (halo > 0) { const Hh = loopPts(cx, sy, r * 0.46, r * 0.46, 0); gfill(Hh, COL.blueL, { key: 'c1ph', a: 0.9 * halo, off: [0, 0] });
    gline(loopPts(cx, sy, r * 0.36, r * 0.36, 0.05), { w: 5, col: COL.blue, key: 'c1pho', part: halo, second: false }); }
  const Sd = loopPts(cx, sy, r * 0.2, r * 0.2, 0.04); gfill(Sd, SK.sheet, { key: 'c1psf', off: [0, 0] }); gfill(Sd, COL.sun, { key: 'c1psy', a: 0.35, off: [0, 0] });
  gline(Sd, { w: 3, key: 'c1pso', second: false });
  const Gd = [[cx - r - 4, hy], [cx - r * 0.3, hy - 6], [cx + r * 0.4, hy + 2], [cx + r + 4, hy - 4], [cx + r + 4, cy + r + 4], [cx - r - 4, cy + r + 4]];
  gfill(Gd, COL.dust, { key: 'c1pg', off: [0, 0] }); gline(Gd.slice(0, 4), { w: 3.5, key: 'c1pgl', second: false });
  ctx.restore();
  gline(C, { w: 5, key: 'c1po' });
}
function c1_gift() {
  const { x, y, w, h } = c1_GIFT, pp = ev(c1_T.gift, 0.6), pi = ev(c1_T.gift + 0.45, 0.6); if (pp <= 0) return;
  const lid = 1.75 * EZ.o3(seg(TT, c1_T.open, c1_T.open + 0.55)) * (1 - EZ.io(seg(TT, c1_T.close + 0.15, c1_T.close + 0.6)));
  const e = EZ.o3(seg(TT, c1_T.open + 0.2, c1_T.open + 0.8)) * (1 - EZ.io(seg(TT, c1_T.close - 0.05, c1_T.close + 0.4)));
  const bounce = 1 - 0.06 * Math.sin(Math.PI * seg(TT, c1_T.close + 0.55, c1_T.close + 0.85));
  c1_peek(e);
  ctx.save(); ctx.translate(x + w / 2, y + h); ctx.scale(1 / Math.sqrt(bounce), bounce); ctx.translate(-x - w / 2, -y - h);
  const Bx = sketchBox(x, y, w, h, 6);
  gpencil(Bx, { closed: true, key: 'c1gp', part: pp, w: 2.6 });
  if (pi > 0) {
    alphaDo(seg(pi, 0, 0.4), () => { gfill(Bx, SK.sheet, { key: 'c1gf' }); litHatch(Bx, { key: 'c1gh', gap: 12, a: 0.3 }); });
    gline(Bx, { closed: true, w: 5, key: 'c1go', part: pi });
    for (const dx of [-12, 12]) gline([[x + w / 2 + dx, y], [x + w / 2 + dx, y + h]], { w: 3.5, key: 'c1gr' + dx, part: seg(pi, 0.4, 1), second: false });
  }
  // the lid, hinged at its left end (opens up-left so the peek is clear)
  ctx.save(); ctx.translate(x - 12, y); ctx.rotate(-lid); ctx.translate(-(x - 12), -y);
  const L = sketchBox(x - 12, y - 40, w + 24, 40, 6);
  gpencil(L, { closed: true, key: 'c1lp', part: pp, w: 2.6 });
  if (pi > 0) {
    alphaDo(seg(pi, 0, 0.4), () => { gfill(L, SK.sheet, { key: 'c1lf' }); litHatch(L, { key: 'c1lh', gap: 12, a: 0.3 }); });
    gline(L, { closed: true, w: 5, key: 'c1lo', part: pi });
    for (const dx of [-12, 12]) gline([[x + w / 2 + dx, y - 40], [x + w / 2 + dx, y]], { w: 3.5, key: 'c1lr' + dx, part: seg(pi, 0.4, 1), second: false });
    for (const s of [-1, 1]) gline(loopPts(x + w / 2 + s * 24, y - 56, 24, 15, 0.08), { w: 4, key: 'c1bow' + s, part: seg(pi, 0.6, 1) });
  }
  ctx.restore(); ctx.restore();
  // the "?" of the secret, and two sparkles once it is closed ("để dành")
  if (TT > c1_T.halo + 0.45) handLetter('?', 1598, 566 + 4 * Math.sin(TT * 2.6), 110, { face: 'hand', key: 'c1gq', reveal: ev(c1_T.halo + 0.45, 0.25) });
  sparkle(x - 34, y - 30, 30, seg(TT, c1_T.end - 0.1, c1_T.end + 0.6), 'c1sp1');
  sparkle(x + w + 30, y + 10, 26, seg(TT, c1_T.end + 0.2, c1_T.end + 0.9), 'c1sp2');
}

// ---------------------------------------------------------------------------------------------------------------
//  Bé (stays at the OPEN spot the whole chapter)
// ---------------------------------------------------------------------------------------------------------------
function c1_mood() {
  const t = TT, T = c1_T;
  if (t > T.halo - 0.6 && t < T.close + 0.3) return 'wow';
  if (t > T.idea) return 'happy';
  if (t > T.shrink + 0.4) return 'puzzled';
  if (t > T.dark + 0.3) return 'puzzled';
  if (t > T.red && t < T.wipe + 0.6) return 'wow';
  if (t > T.xanh && t < T.xanh + 1.4) return 'wow';
  if (t > VW('h1', 'vậy') && t < T.xanh) return 'puzzled';
  return 'calm';
}
function c1_hero() {
  const T = c1_T, u = c1_setU();
  // where Bé looks: the Sun (noon → horizon), the Moon Sun, the cards, the bulb, the gift
  let L = [lerp(0.6, 0.95, u), lerp(-0.8, -0.1, u)];
  const mv = (to, k) => { L = [lerp(L[0], to[0], k), lerp(L[1], to[1], k)]; };
  mv([0.6, -0.8], ev(T.wipe + 0.5, 0.5));
  mv([0.15, -1], ev(T.dark + 0.8, 0.5));   // looks up at the little Earth
  mv([0.25, -0.9], ev(T.shrink + 0.1, 0.5));
  mv([0.8, -0.45], ev(T.look2, 0.4));
  mv([0.9, 0.25], ev(T.ar1, 0.5));
  mv([1, -0.15], ev(T.gift, 0.6));
  const nod = Math.max(0, Math.sin(Math.PI * 2 * seg(TT, T.nod - 0.1, T.nod + 0.9)));
  L[1] += 0.9 * nod;
  // arms: hanging; the right one points at the Sun (h1) and at the gift (h6); both up on "đỏ rực"
  const hang = -1.25, up = c1_on(T.red, T.wipe - 0.2, 0.3);
  const aR = hang + (0.75 - hang) * Math.max(c1_on(VW('h1', 'mặt'), VW('h1', 'vậy'), 0.3), up) + (0.2 - hang) * c1_on(T.gift + 0.6, T.close + 0.4, 0.35);
  const aL = hang + (0.75 - hang) * up;
  const hop = -18 * Math.sin(Math.PI * seg(TT, T.red, T.red + 0.4));
  heroFeet(OPEN.hero[0], OPEN.hz - 26 + hop, HR, { look: L, mood: c1_mood(), arms: [aL, aR], sy: 1 - 0.06 * nod, sx: 1 + 0.03 * nod });
  // the astronaut helmet (h3): appears when the swipe passes Bé, goes when the frame becomes a card
  const hx = OPEN.hero[0], hy = OPEN.hz - 26 + hop - HR * 1.42, wx = c1_wipeX();
  const hk = clamp((560 - wx) / 160), ha = 1 - ev(T.shrink, 0.4);
  if (hk > 0 && ha > 0) alphaDo(ha, () => { gline(loopPts(hx, hy - 4, HR * 1.32, HR * 1.3, 0.06), { w: 4.5, key: 'c1hel', part: hk });
    gline(arcPts(hx, hy - 4, HR * 1.12, 3.6, 4.3, 8), { w: 4, col: SK.sheet, key: 'c1helg', part: hk, second: false }); });
}

// ---------------------------------------------------------------------------------------------------------------
//  THE PAGE
// ---------------------------------------------------------------------------------------------------------------
const c1_wipeX = () => lerp(OPEN.x1 + 40, OPEN.x0 - 40, EZ.io(seg(TT, c1_T.wipe, c1_T.wipe + 0.75)));
function c1_page() {
  sketchPage({ grid: 'dots' });
  chTag();
  const T = c1_T, wx = c1_wipeX();
  if (TT < T.shrink) {
    // h1–h3: the big frame; the swipe (right → left) turns Earth into the Moon
    if (wx > OPEN.x0 - 39) { ctx.save(); ctx.beginPath(); ctx.rect(-200, -200, wx + 200, 1500); ctx.clip(); c1_earthSide(); ctx.restore(); }
    if (wx < OPEN.x1 + 39) {
      ctx.save(); ctx.beginPath(); ctx.rect(wx, -200, 2400, 1500); ctx.clip(); c1_moonSide(); ctx.restore();
      if (wx > OPEN.x0 - 39) { smudge(wx + 26, 525, 30, 420, 0.18, 0); gpencil([[wx, OPEN.y0 - 30], [wx - 6, OPEN.y1 + 30]], { w: 3.5, key: 'c1wipe', a: 0.9 }); }
    }
  } else {
    // h4: the big Moon frame shrinks onto card 3; cards 1, 2 are drawn beside it
    const e = EZ.io(seg(TT, T.shrink, T.shrinkE)), sw = seg(TT, T.shrinkE - 0.05, T.shrinkE + 0.3);
    c1_card(c1_CARDS[0], 0, ev(c1_CARDS[0].t, 0.9));
    c1_card(c1_CARDS[1], 1, ev(c1_CARDS[1].t, 0.9));
    c1_card(c1_CARDS[2], 2, ev(c1_CARDS[2].t, 0.5), sw > 0 ? sw : 0);
    if (sw < 1) alphaDo(1 - sw, () => c1_shrink(e));
    // Bé's patch of ground once the frame has gone
    const gk = ev(T.shrink + 0.4, 0.5);
    if (gk > 0) { smudge(OPEN.hero[0] + 6, OPEN.hz - 22, 110, 16, 0.14 * gk, 0); gpencil([[OPEN.hero[0] - 150, OPEN.hz - 24], [OPEN.hero[0] + 150, OPEN.hz - 22]], { w: 3, key: 'c1grd', part: gk }); }
    // "chiều tối": a pencil loop rings the sunset card before the second "?"
    const rl = ev(VW('h4', 'chiều') - 0.1, 1.1);
    if (rl > 0) gpencil(loopPts(c1_CARDS[1].cx, c1_CARDS[1].cy, 262, 160, 0.12, 2.6), { w: 3.2, key: 'c1ring', part: rl, a: 0.85 });
    c1_q(0, T.q1); c1_q(1, T.q2);
    c1_arrows(); c1_bulb(); c1_gift();
  }
  if (TT < T.shrink + 0.3) alphaDo(1 - ev(T.shrink, 0.25), () => { if (wx < 700) labelAt('Mặt Trăng', 960, 720, 58, T.moonLb, null, { key: 'c1lm', col: SK.sheet }); });
  c1_hero();
}
for (const id of IDS) SCENES[id] = c1_page;
