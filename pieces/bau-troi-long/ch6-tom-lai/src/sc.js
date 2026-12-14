// =====================================================================
//  SCENES — chapter 6 "Tóm lại" (owned by the chapter agent). ONE page: c6_page() draws everything at global time TT,
//  the global camera (bridges.js) travels over it.
//
//  PAGE MAP (world = the 1920×1080 page):
//    r1–r3   three taped summary cards across the page (centres x 470 / 960 / 1450, y 250–790):
//            1 prism + spectrum fan "trắng = mọi màu" · 2 molecule + 8 blue arrows "tán xạ" ·
//            3 earth arc + air shell, long grazing ray turning orange → red at a tiny Bé "còn cam, đỏ".
//            Bé (big) walks along under the cards, looking up at the card being talked about.
//    r4      the cards are cleared; the OPENING PICTURE (OPEN coords) is drawn: noon blue sky + Sun, white ray to Bé;
//            the Sun slides to the horizon, sky → sunset, a long orange/red ray; "khác quãng đường" (the ONE highlight).
//    r5      a "lost" ray: white from top-right, knocked by 3 molecules into a blue zigzag that ends at Bé; Bé happy.
//    r6      Bé sits to watch the sunset; on "nhớ" the picture shrinks into the LEFT half (x 140–980) so the right
//            half is blank paper from ~28 s; 5 blue arrows fly out of the sky to the LEFT; "sáng nơi khác" below.
//    r7      the whole picture shrinks into a taped thumbnail top-left; Bé stands on the page; microwave + fork with
//            orange sparks + "?" — all in x < 1000; the right half (x > 1100) stays blank for the end screen.
//  Colour: terracotta = Bé · yellow = Sun / white light / the one highlight · blue = blue light, blue sky ·
//  orange/red = sunset light & sky, sparks (fire = orange) · graphite = molecules, microwave, fork · red marker = tag.
// =====================================================================
TITLES.r1 = 'Ba thẻ tóm tắt dán băng dính; thẻ 1: lăng kính + dải màu "trắng = mọi màu"';
TITLES.r2 = 'Thẻ 2: phân tử khí rung, chùm 8 mũi tên lam "tán xạ"';
TITLES.r3 = 'Thẻ 3: cung Trái Đất + vỏ khí, tia dài đổi cam → đỏ tới Bé nhỏ, mũi tên lam bật ra "còn cam, đỏ"';
TITLES.r4 = 'Hình mở đầu: trời xanh + Mặt Trời trưa, Mặt Trời trượt xuống thành hoàng hôn; "khác quãng đường" (dạ quang)';
TITLES.r5 = 'Tia nắng lạc: trắng → gãy khúc lam qua 3 phân tử, tới mắt Bé; Bé vui, "lạc đường"';
TITLES.r6 = 'Bé ngồi ngắm hoàng hôn; 5 mũi tên lam bay ra khỏi khung trời sang trái; "sáng nơi khác"';
TITLES.r7 = 'Hình thu nhỏ góc trái; lò vi sóng + nĩa tóe lửa cam + "?" ở nửa trái; nửa phải trống cho end screen';

// ---------------------------------------------------------------------------------------------------------------
//  timing (all from the voice)
// ---------------------------------------------------------------------------------------------------------------
const c6_T = {
  cardOut: VW('r4', 'cùng') - 0.2,        // the three cards are cleared
  open: VW('r4', 'cùng') + 0.1,           // the opening picture is drawn
  set0: VW('r4', 'chỉ') + 0.1,            // the Sun starts to slide down
  set1: VW('r4', 'đường') + 0.3,          // …and sits on the horizon
  lost: VW('r5', 'bầu') + 0.05,           // the lost ray
  lostOut: VW('r6', 'lần') - 0.1,         // the lost ray is rubbed out
  sit: VW('r6', 'ngắm') - 0.1,            // Bé sits down
  fly: VW('r6', 'ánh'),                   // blue arrows fly out to the left
  shrinkA: VW('r6', 'nhớ') + 0.1,         // the picture shrinks into the LEFT half (right half blank from here on)
  shrink: ET('r7') - 0.1,                 // …then into a thumbnail
};
c6_T.shrinkEnd = c6_T.shrink + 1.0;

// ---------------------------------------------------------------------------------------------------------------
//  r1–r3: the three summary cards
// ---------------------------------------------------------------------------------------------------------------
const c6_CARDS = [{ x: 470, rot: -0.018 }, { x: 960, rot: 0.012 }, { x: 1450, rot: -0.01 }];
const c6_CY = 520;
function c6_card(i, fn) {
  const c = c6_CARDS[i];
  ctx.save(); ctx.translate(c.x, c6_CY); ctx.rotate(c.rot);
  const box = sketchBox(-220, -270, 440, 540, 14);
  smudge(12, 16, 230, 282, 0.07);
  gfill(box, SK.sheet, { key: 'c6cf' + i, off: [0, 0] });
  gline(box, { w: 4, key: 'c6co' + i });
  label(String(i + 1), -180, -205, 52, { col: SK.graph, key: 'c6n' + i });
  ctx.save(); gclip(box); fn(); ctx.restore();
  tapeStrip(0, -268, 160, 0.04 * (i - 1), 'c6tp' + i, 42);
  ctx.restore();
}
// card 1: a little Sun (top-left, as in ch3), a white ray into a prism, the spectrum fanning out to the right
function c6_c1() {
  drawSun(-112, -128, 40, { part: ev(VW('r1', 'ánh') - 0.15, 0.5), key: 'c6s1' });
  sunRay([-80, -98], [-26, 0], { part: ev(VW('r1', 'trắng') - 0.05, 0.45), key: 'c6r1', w: 8, head: false });
  prism(10, 10, 70, { part: ev(VW('r1', 'là') - 0.1, 0.5), key: 'c6pr' });
  spectrumFan([40, 5], -0.34, 0.36, 180, { part: ev(VW('r1', 'mọi'), 0.9), key: 'c6fan', w: 11 });
  label('trắng = mọi màu', 0, 190, 46, { reveal: ev(VW('r1', 'trộn') - 0.1, 0.5), key: 'c6l1' });
}
// card 2: a molecule shaken by a white ray, throwing 8 blue arrows all round
function c6_c2() {
  const t0 = VL('r2').t0, mx = -10, my = -20;
  sunRay([200, -250], [mx + 34, my - 36], { part: ev(t0 + 0.2, 0.6), key: 'c6r2', w: 8, head: false });
  const tH = VW('r2', 'hất'), tV = VW('r2', 'văng');
  molecule(mx, my, 34, { rot: 0.5, key: 'c6m2', part: ev(t0 - 0.1, 0.5), shake: TT > tH ? 1 : 0 });
  const len = 70 + 32 * EZ.o3(seg(TT, tV, tV + 0.7)) + (TT > tV + 0.7 ? 4 * Math.sin((TT - tV) * 5) : 0);
  scatterBurst(mx, my, { n: 8, r0: 62, len, part: ev(tH, 1.0), col: COL.blue, w: TT > VW('r2', 'lam') ? 7 : 6, rot: 5.82, key: 'c6b2' });
  label('tán xạ', 0, 205, 56, { reveal: ev(VW('r2', 'màu') - 0.1, 0.4), key: 'c6l2' });
}
// card 3: earth arc + air shell; a long grazing ray from a low orange Sun to a tiny Bé, blue knocked out on the way
const c6_E3 = { cy: 900, R: 800, H: 130 };
const c6_gy = (x) => c6_E3.cy - Math.sqrt(c6_E3.R * c6_E3.R - x * x);
function c6_c3() {
  const t0 = VW('r3', 'lúc') - 0.1, { cy, R, H } = c6_E3, a0 = -Math.PI / 2 - 0.32, a1 = -Math.PI / 2 + 0.32;
  ctx.save(); ctx.translate(0, 10); ctx.scale(1.25, 1.25);
  const ground = arcPts(0, cy, R, a0, a1, 30), top = arcPts(0, cy, R + H, a0, a1, 30), p = ev(t0, 0.8);
  alphaDo(seg(p, 0.2, 0.8), () => {
    gfill([...top, ...ground.slice().reverse()], COL.blueL, { key: 'c6e3a', a: 0.45, off: [0, 0] });
    gfill([...ground, [300, 400], [-300, 400]], '#cbbd9d', { key: 'c6e3g', a: 0.85, off: [0, 0] });
  });
  gline(ground, { w: 4, key: 'c6e3l', part: p });
  gpencil(top, { w: 3, key: 'c6e3t', part: seg(p, 0.2, 1) });
  drawSun(168, 22, 32, { col: COL.orange, part: ev(t0 + 0.3, 0.5), key: 'c6s3', rays: 0.6 });
  alphaDo(ev(t0 + 0.5, 0.4), () => heroFeet(-135, c6_gy(-135) + 2, 22, { key: 'c6hero3', look: [0.9, -0.2], mood: TT > VW('r3', 'đỏ') ? 'wow' : 'calm' }));
  // the long ray: white → orange → red, written on along "nắng đi đường dài"
  const A = [140, 32], Bp = [-108, 76], P = (u) => [lerp(A[0], Bp[0], u), lerp(A[1], Bp[1], u)];
  const pr = ev(VW('r3', 'nắng'), 1.1), kO = ev(VW('r3', 'cam') - 0.15, 0.4), kR = ev(VW('r3', 'đỏ') - 0.15, 0.4);
  sunRay(A, P(1), { part: pr, key: 'c6r3w', w: 7, head: kR < 1 });
  if (kO > 0) sunRay(P(0.42), P(0.72), { col: COL.orange, w: 9, part: kO, head: false, key: 'c6r3o' });
  if (kR > 0) sunRay(P(0.72), P(1), { col: COL.red, w: 9, part: kR, key: 'c6r3r', headLen: 18 });
  // blue knocked out upward along the path
  const tL = VW('r3', 'lam') - 0.1;
  [0.12, 0.3, 0.48, 0.64].forEach((u, i) => { const q = P(u);
    arrow([q[0], q[1] - 10], [q[0] + 18 - i * 10, q[1] - 72], { col: COL.blue, w: 5, head: 14, part: ev(tL + i * 0.32, 0.35), key: 'c6b3' + i }); });
  ctx.restore();
  label('còn cam, đỏ', 0, -170, 50, { reveal: ev(VW('r3', 'còn') - 0.1, 0.5), key: 'c6l3' });
}
// big Bé walking along under the cards, looking up at the card being talked about
function c6_walkX(t) {
  const k1 = EZ.io(seg(t, VL('r2').t0 - 0.6, VL('r2').t0 + 0.7)), k2 = EZ.io(seg(t, VL('r3').t0 - 0.5, VL('r3').t0 + 0.9));
  return lerp(lerp(470, 960, k1), 1450, k2);
}
function c6_cardBe() {
  const x = c6_walkX(TT), xm = c6_walkX(TT + 0.1), moving = Math.abs(xm - x) > 1;
  const mood = TT > VW('r3', 'đỏ') ? 'happy' : TT > VW('r2', 'văng') && TT < VL('r3').t0 - 0.5 ? 'wow' : 'calm';
  const hop = TT > VW('r1', 'mọi') && TT < VW('r1', 'mọi') + 0.4 ? Math.sin(Math.PI * seg(TT, VW('r1', 'mọi'), VW('r1', 'mọi') + 0.4)) * 14 : 0;
  heroFeet(x, 928 - hop, 48, { key: 'c6heroW', look: [moving ? Math.sign(xm - x) * 0.8 : 0.1, moving ? -0.2 : -0.9], mood, step: moving ? Math.sin(TT * 9) : 0 });
}
function c6_cards() {
  if (TT > c6_T.cardOut + 0.7) return;
  const a = 1 - seg(TT, c6_T.cardOut, c6_T.cardOut + 0.6), s = 1 - 0.05 * seg(TT, c6_T.cardOut, c6_T.cardOut + 0.6);
  alphaDo(a, () => {
    [c6_c1, c6_c2, c6_c3].forEach((fn, i) => { ctx.save(); ctx.translate(c6_CARDS[i].x, c6_CY); ctx.scale(s, s); ctx.translate(-c6_CARDS[i].x, -c6_CY); c6_card(i, fn); ctx.restore(); });
    c6_cardBe();
  });
}

// ---------------------------------------------------------------------------------------------------------------
//  r4–r6: the opening picture (OPEN coordinates, untouched)
// ---------------------------------------------------------------------------------------------------------------
// sky colour only (the shared skyScene's colour pass, so blue → sunset can cross-fade under one outline)
function c6_skyCol(kind, a, sp = 1) {
  if (a <= 0.005 || sp <= 0) return;
  alphaDo(a, () => {
    const { x0, x1, y0, hz } = OPEN, key = 'c6sky' + kind, panel = sketchBox(x0, y0, x1 - x0, hz - y0, 18);
    if (kind === 'blue') { gfill(panel, COL.blueL, { key: key + 'sf', a: 0.35 * sp }); scribbleFill(panel, COL.blueL, { key: key + 'ss', gap: 24, w: 8, base: 0.3, part: sp }); return; }
    gfill(panel, COL.orangeL, { key: key + 'sf', a: 0.3 });
    scribbleFill(sketchBox(x0, y0, x1 - x0, (hz - y0) * 0.45, 18), COL.blueL, { key: key + 'st', gap: 30, w: 7, base: 0.25, a: 0.7 });
    scribbleFill(sketchBox(x0, y0 + (hz - y0) * 0.4, x1 - x0, (hz - y0) * 0.6, 4), COL.orangeL, { key: key + 'sm', gap: 22, w: 8, base: 0.3 });
    scribbleFill(sketchBox(x0, hz - 170, x1 - x0, 170, 4), COL.orange, { key: key + 'sb', gap: 20, w: 8, base: 0.3, a: 0.85 });
  });
}
const c6_setU = () => EZ.io(seg(TT, c6_T.set0, c6_T.set1));
function c6_sun() {
  const u = c6_setU(), sink = 28 * EZ.io(seg(TT, VL('r6').t0, VL('r6').t1));
  const y = lerp(OPEN.sunDay[1], OPEN.sunSet[1], u) + sink, r = lerp(OPEN.sunDay[2], OPEN.sunSet[2], u), c = seg(u, 0.25, 0.85);
  const part = ev(c6_T.open + 0.3, 0.6);
  alphaDo(1 - c, () => drawSun(1400, y, r, { part, key: 'c6sunD', clipY: OPEN.hz }));
  alphaDo(c, () => drawSun(1400, y, r, { col: COL.orange, part, key: 'c6sunS', clipY: OPEN.hz }));
  // the glitter path on the sea under the low Sun (≤ 6 strokes)
  alphaDo(seg(u, 0.7, 1), () => { for (let i = 0; i < 5; i++) { const yy = OPEN.hz + 24 + i * 24, w = 120 - i * 18, dx = 8 * Math.sin(B * 0.9 + i * 1.7);
    gline([[1400 - w / 2 + dx, yy], [1400 + w / 2 + dx, yy + 2]], { w: 7, col: i % 2 ? COL.orangeL : COL.orange, key: 'c6gl' + i, second: false, amp: 0.8 }); } });
}
// a coloured ray in three stretches (white → orange → red), written on by p
function c6_tri(A, Bp, p, key, a = 1) {
  if (p <= 0 || a <= 0) return; const P = (u) => [lerp(A[0], Bp[0], u), lerp(A[1], Bp[1], u)];
  alphaDo(a, () => {
    sunRay(A, P(0.38), { part: clamp(p / 0.38), head: false, key: key + 'w', w: 9 });
    if (p > 0.38) sunRay(P(0.38), P(0.7), { col: COL.orange, w: 11, part: clamp((p - 0.38) / 0.32), head: false, key: key + 'o' });
    if (p > 0.7) sunRay(P(0.7), Bp, { col: COL.red, w: 11, part: clamp((p - 0.7) / 0.3), key: key + 'r' });
  });
}
function c6_r4() {
  // noon ray, gone as the Sun leaves
  sunRay([1282, 347], [552, 640], { part: ev(VW('r4', 'bầu') - 0.1, 0.6), key: 'c6noon', a: 1 - seg(TT, c6_T.set0, c6_T.set0 + 0.5) });
  // the long sunset ray along the horizon
  c6_tri([1300, 782], [552, 690], ev(VW('r4', 'quãng'), 1.0), 'c6set', 1 - seg(TT, VE('r4', 'đi') + 0.1, VE('r4', 'đi') + 0.45));
  // the label (the page's ONE highlight)
  const tLb = VW('r4', 'khác') - 0.05, aL = 1 - seg(TT, VE('r4', 'đi') + 0.1, VE('r4', 'đi') + 0.45);
  if (TT > tLb && aL > 0) alphaDo(aL, () => {
    const s = 'khác quãng đường', sz = 60, w = letterW(s, sz, 'hand');
    highlight(960 - w / 2, 960 + w / 2, 230 - sz * 0.3, sz * 0.62, ev(VW('r4', 'đường') + 0.1, 0.4), { key: 'c6hi' });
    label(s, 960, 230, sz, { reveal: ev(tLb, 0.6), key: 'c6l4' });
  });
}
// r5: the lost ray
const c6_LOST = [[1640, 170], [1300, 300], [1010, 200], [760, 360], [548, 642]];
function c6_r5() {
  const a = 1 - seg(TT, c6_T.lostOut, c6_T.lostOut + 0.5); if (TT < c6_T.lost || a <= 0) return;
  alphaDo(a, () => {
    const L = c6_LOST, tZ = VW('r5', 'thật'), pz = ev(tZ, VW('r5', 'lạc') - tZ + 0.2);
    sunRay(L[0], L[1], { part: ev(c6_T.lost, 0.6), key: 'c6lw', w: 9, head: false });
    for (let i = 1; i <= 3; i++) { const hit = lerp(tZ, VW('r5', 'lạc'), (i - 1) / 3);
      molecule(L[i][0], L[i][1], 24, { rot: 0.6 * i, key: 'c6lm' + i, part: ev(c6_T.lost + 0.1 * i, 0.4), shake: TT > hit && TT < hit + 1.2 ? 1 : 0 }); }
    const Q = gline(L.slice(1), { w: 9, col: COL.blue, key: 'c6lz', part: pz, amp: 1.2, second: false });
    if (pz >= 1 && Q) { const e = Q[Q.length - 1], d = Q[Q.length - 3], an = Math.atan2(e[1] - d[1], e[0] - d[0]);
      for (const s of [-1, 1]) gline([e, [e[0] - Math.cos(an + s * 0.45) * 26, e[1] - Math.sin(an + s * 0.45) * 26]], { w: 7, col: COL.blue, key: 'c6lzh' + s, second: false }); }
    label('lạc đường', 1150, 410, 54, { reveal: ev(VW('r5', 'lạc') - 0.1, 0.5), key: 'c6l5' });
  });
}
// r6: blue arrows leave the sky to the left
const c6_FLY = [[1150, 190], [950, 300], [1260, 250], [820, 220], [1080, 390]];
function c6_r6label() {
  if (TT < c6_T.fly || TT > c6_T.shrink + 0.3) return;
  alphaDo(1 - seg(TT, c6_T.shrink, c6_T.shrink + 0.3), () => label('sáng nơi khác', 340, 790, 52, { reveal: ev(VW('r6', 'làm') - 0.1, 0.5), key: 'c6l6' }));
}
function c6_r6() {
  if (TT < c6_T.fly || TT > c6_T.shrink + 0.3) return;
  const g = 1 - seg(TT, c6_T.shrink, c6_T.shrink + 0.3);
  c6_FLY.forEach(([sx, sy], i) => { const t0 = c6_T.fly + i * 0.34; if (TT < t0) return;
    const hx = sx - 150 - 560 * Math.max(0, TT - t0 - 0.3), a = g * seg(hx, 20, 170); if (a <= 0) return;
    alphaDo(a, () => arrow([hx + 150, sy], [hx, sy - 6], { col: COL.blue, w: 12, head: 30, part: ev(t0, 0.3), key: 'c6fy' + i })); });
}
// the whole opening picture (without the big Bé, who lives on the page)
function c6_open() {
  const p = ev(c6_T.open, 0.8), c = seg(c6_setU(), 0.15, 0.8);
  c6_skyCol('blue', 1 - c, ev(c6_T.open + 0.2, 0.8));
  c6_skyCol('sunset', c);
  skyScene({ sky: 'paper', part: p, key: 'c6open' });
  c6_sun();
  if (TT < c6_T.shrink) { c6_r4(); c6_r5(); c6_r6(); }
}
// the big Bé from r4 on: stands on the spit, sits in r6, stands and walks to the microwave in r7
function c6_bigBe() {
  const tO = c6_T.open, a = ev(tO + 0.2, 0.4); if (a <= 0) return;
  const kSit = seg(TT, c6_T.sit, c6_T.sit + 0.45) - seg(TT, c6_T.shrink, c6_T.shrink + 0.3);
  const kGo = EZ.io(seg(TT, c6_T.shrink + 0.2, c6_T.shrinkEnd + 0.4));
  const [mx, mf, ms] = c6_map(OPEN.hero[0], OPEN.hz - 26);
  const x = lerp(mx, 230, kGo), feet = lerp(mf, 792, kGo), r = lerp(HR * ms, 58, kGo);
  let mood = 'calm', look = [0.6, -0.8], arms = [null, null], hop = 0;
  if (TT > c6_T.set0) { const u = c6_setU(); look = [lerp(0.6, 0.95, u), lerp(-0.8, 0.1, u)]; }
  if (TT > VW('r4', 'quãng')) mood = 'wow';
  if (TT > VL('r5').t0) { mood = 'calm'; look = [0.7, -0.6]; }
  const tLac = VW('r5', 'lạc');
  if (TT > tLac) { mood = 'happy'; hop = 22 * Math.sin(Math.PI * seg(TT, tLac, tLac + 0.45)); arms = [null, TT < c6_T.lostOut ? 0.9 : null]; }
  if (TT > c6_T.sit) { mood = 'calm'; look = [0.9, 0.0]; arms = [null, null]; }
  if (TT > c6_T.fly) look = [-0.8, -0.5];
  if (TT > VW('r6', 'sáng')) mood = 'happy';
  if (TT > c6_T.shrink) { mood = 'calm'; look = [0.9, 0.1]; }
  if (TT > VW('r7', 'nấu')) mood = 'puzzled';
  const tSp = VW('r7', 'tóe');
  if (TT > tSp) { mood = 'wow'; hop = 18 * Math.sin(Math.PI * seg(TT, tSp, tSp + 0.4)); arms = [null, 1.1]; }
  const walking = kGo > 0.02 && kGo < 0.98;
  alphaDo(a, () => {
    const cy = feet - r * 1.42 + kSit * r * 0.5 - hop;
    if (kSit > 0.5) {   // sitting on the spit: legs out to the right
      for (const s of [-1, 1]) { const hip = [x + s * r * 0.3, cy + r * 0.8], foot = [x + r * 1.05 + s * r * 0.2, feet + 2];
        gline([hip, [lerp(hip[0], foot[0], 0.5), cy + r * 0.62], foot], { w: Math.max(3, r * 0.065), key: 'c6sitL' + s, second: false, amp: 0.6, step: 8 });
        gline([foot, [foot[0] + r * 0.2, foot[1] - 4]], { w: Math.max(3.5, r * 0.08), key: 'c6sitF' + s, second: false, amp: 0.5, step: 6 }); }
      hero(x, cy, r, { key: 'c6hero', legs: false, mood, look, arms });
    } else hero(x, cy, r, { key: 'c6hero', mood, look, arms, step: walking ? Math.sin(TT * 9) : 0 });
  });
}

// ---------------------------------------------------------------------------------------------------------------
//  r7: thumbnail + microwave (left half only)
// ---------------------------------------------------------------------------------------------------------------
function c6_grp() {
  const k1 = EZ.io(seg(TT, c6_T.shrinkA, c6_T.shrinkA + 1.0)), k2 = EZ.io(seg(TT, c6_T.shrink, c6_T.shrinkEnd));
  return { s: lerp(lerp(1, 0.5, k1), 0.24, k2), cx: lerp(lerp(960, 560, k1), 360, k2), cy: lerp(lerp(525, 500, k1), 290, k2) };
}
const c6_map = (X, Y) => { const g = c6_grp(); return [g.cx + (X - 960) * g.s, g.cy + (Y - 525) * g.s, g.s]; };
function c6_thumb() {
  const { s, cx, cy } = c6_grp();
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-960, -525); c6_open(); ctx.restore();
  if (TT > c6_T.shrinkEnd) alphaDo(ev(c6_T.shrinkEnd, 0.3), () => tapeStrip(360, 188, 130, -0.05, 'c6thtape', 36));
}
function c6_microwave() {
  const t0 = VW('r7', 'lò') - 0.15; if (TT < t0 - 0.6) return;
  label('Video sau', 800, 310, 60, { reveal: ev(VW('r7', 'video') + 0.15, 0.5), key: 'c6l7' });
  if (TT < t0) return;
  const body = sketchBox(330, 480, 520, 310, 16), win = sketchBox(362, 512, 320, 246, 10);
  const pp = ev(t0, 0.5), pi = ev(t0 + 0.35, 0.6);
  alphaDo(seg(pi, 0, 0.6), () => gfill(body, SK.sheet, { key: 'c6mwf' }));
  gpencil(closeP(body), { w: 3, part: pp, key: 'c6mwp', a: 0.6 * (1 - seg(pi, 0.6, 1)) });
  gline(body, { w: 5, part: pi, key: 'c6mwo' });
  const pw = ev(t0 + 0.7, 0.5);
  alphaDo(seg(pw, 0.3, 1), () => gfill(win, SK.graphL, { key: 'c6mww', a: 0.22, off: [0, 0] }));
  gline(win, { w: 4, part: pw, key: 'c6mwwo' });
  gline([[712, 492], [712, 778]], { w: 3.5, part: pw, key: 'c6mwdv', second: false });
  for (let i = 0; i < 2; i++) { const P = loopPts(782, 575 + i * 95, 26, 26, 0.08); alphaDo(seg(pw, 0.3, 1), () => litHatch(P, { key: 'c6kh' + i, gap: 7 })); gline(P, { w: 3.5, part: pw, key: 'c6kn' + i });
    gline([[782, 575 + i * 95], [782 + 18 * Math.cos(-0.9 + i), 575 + i * 95 + 18 * Math.sin(-0.9 + i)]], { w: 3.5, part: pw, key: 'c6kp' + i, second: false }); }
  for (const fx of [370, 810]) gline([[fx, 792], [fx + 8, 808]], { w: 5, part: pw, key: 'c6ft' + fx, second: false });
  // inside: a plate and a potato; steam on "nấu chín"
  const pf = ev(t0 + 1.0, 0.5);
  gline(loopPts(500, 724, 112, 20, 0.05), { w: 3.5, part: pf, key: 'c6pl' });
  const pot = loopPts(486, 690, 62, 38, 0.05);
  alphaDo(seg(pf, 0.3, 1), () => { gfill(pot, SK.wood, { key: 'c6potf' }); litHatch(pot, { key: 'c6poth', gap: 8, col: SK.graph }); });
  gline(pot, { w: 4, part: pf, key: 'c6poto' });
  const tSt = VW('r7', 'nấu');
  for (let i = 0; i < 3; i++) { const x = 456 + i * 30, rise = 6 * Math.sin(TT * 3 + i), P = [];
    for (let j = 0; j <= 8; j++) P.push([x + 8 * Math.sin(j * 1.1 + i), 640 - j * 10 - rise]);
    gpencil(P, { w: 3, part: ev(tSt + i * 0.15, 0.4), key: 'c6st' + i, col: SK.graph }); }
  // the fork, then orange sparks (fire = orange)
  const tF = VW('r7', 'kim') - 0.1, pk = ev(tF, 0.45), fx = 612, fy = 742, ang = -1.25, ux = Math.cos(ang), uy = Math.sin(ang);
  const tip = [fx + ux * 150, fy + uy * 150];
  gline([[fx, fy], [fx + ux * 100, fy + uy * 100]], { w: 6, part: pk, key: 'c6fk', second: false, col: SK.lead });
  for (let i = -1; i <= 1; i++) { const nx = -uy * i * 12, ny = ux * i * 12, b = [fx + ux * 100 + nx, fy + uy * 100 + ny];
    gline([b, [b[0] + ux * 50, b[1] + uy * 50]], { w: 4, part: seg(pk, 0.5, 1), key: 'c6fkt' + i, second: false, col: SK.lead }); }
  gline([[fx + ux * 100 - uy * 14, fy + uy * 100 + ux * 14], [fx + ux * 100 + uy * 14, fy + uy * 100 - ux * 14]], { w: 4, part: seg(pk, 0.4, 1), key: 'c6fkb', second: false, col: SK.lead });
  const tSp = VW('r7', 'tóe') - 0.05;
  if (TT > tSp) for (let i = 0; i < 3; i++) { const k = ((TT - tSp) * 2.2 + i / 3) % 1, a = -1.9 + i * 0.9;
    sparkle(tip[0] + Math.cos(a) * 34, tip[1] + Math.sin(a) * 34, 30, k, 'c6spk' + i, COL.orange); }
  // the "?"
  const tQ = VW('r7', 'không'), tQ2 = VW('r7', 'sao');
  const sz = 140 * (1 + 0.04 * Math.sin(TT * 3.1) + 0.12 * Math.sin(Math.PI * seg(TT, tQ2, tQ2 + 0.4)));
  handLetter('?', 935, 650, sz, { face: 'hand', reveal: ev(tQ - 0.1, 0.35), key: 'c6q' });
}

// ---------------------------------------------------------------------------------------------------------------
//  THE PAGE — every era draws it all, at its own time
// ---------------------------------------------------------------------------------------------------------------
function c6_page() {
  sketchPage({ grid: 'dots' });
  chTag();
  c6_cards();
  if (TT > c6_T.open - 0.05) {
    c6_thumb();
    c6_r6label();
    c6_microwave();
    c6_bigBe();
  }
}
for (const id of IDS) SCENES[id] = c6_page;
