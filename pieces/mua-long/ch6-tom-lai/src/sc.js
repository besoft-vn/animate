// =====================================================================
//  SCENES — chapter 6 "Tóm lại" (owned by the chapter agent)
//  ONE SPREAD of the sketchbook: the LEFT page (world x < -160, drawn in local page coords shifted by C6_DX) holds
//  the recap — r1 ruler crossed out in red, r2 three small doodles with green ticks, r3 a small globe "hè / đông".
//  The RIGHT page (world 0..1920) IS the opening picture of chapter 1, already on the page: calendar "Tháng 7", the
//  hero in a Hà Nội street with a thermometer, the orbit sketch with the Earth at its far point. At r4 the camera
//  slides across the gutter onto it (the callback); the tilt toward the Sun is inked in, the hero smiles.
//  r5: the orbit sketch is rubbed out (right half x > 1000 stays EMPTY to the end, for the YouTube end screen);
//  the hero fans itself; an air-conditioner doodle with a "?" on the left-middle of the page.
//  Colour: terracotta = hero · yellow = Sun / sunlight / day · grey-blue = sea / cool air · red = tag underline +
//  the one cross on the ruler · green = ticks · the rest graphite / ink. Highlight: "≈ 23,5°" (once).
// =====================================================================
const C6_DX = -2080;                              // left page: local x → world x + C6_DX (its right edge = the gutter at -160)
const C6_T = { r2: ET('r2'), r3: ET('r3'), r4: ET('r4'), r5: ET('r5') };
const C6_PAN = [C6_T.r4 + 0.05, C6_T.r4 + 1.25];  // the slide across the gutter
const C6_ER = [VE('r4', 'nhất') + 0.02, VE('r4', 'nhất') + 0.72];   // rubbing out the orbit sketch (right half)

// ---- the spread: the kit page on the right, its mirror image on the left (seamless at the gutter), a soft gutter
function c6_page() {
  sketchPage({ grid: 'dots' });
  if (TT < C6_PAN[1] + 0.1) {
    ctx.save(); ctx.translate(-2 * SK_M, 0); ctx.scale(-1, 1);
    ctx.fillStyle = SK.paper; ctx.fillRect(-SK_M, -SK_M, W + 2 * SK_M, H + 2 * SK_M);
    ctx.drawImage(pageTex('dots'), -SK_M, -SK_M); ctx.restore();
    smudge(-SK_M, 540, 26, 760, 0.16, 0);
    gpencil([[-SK_M, -SK_M], [-SK_M + 2, 540], [-SK_M, H + SK_M]], { w: 2, key: 'c6gut', a: 0.35, passes: 1 });
  }
}

// =====================================================================
//  LEFT PAGE (local page coords)
// =====================================================================
function c6_ruler(cx, cy, w, h, part) {
  if (part <= 0) return;
  const P = sketchBox(cx - w / 2, cy - h / 2, w, h, 6);
  if (part > 0.45) gfill(P, SK.wood, { key: 'c6rf', a: seg(part, 0.45, 0.75) });
  gpencil(closeP(P), { w: 3, key: 'c6rp', part: seg(part, 0, 0.45) });
  if (part > 0.45) gline(closeP(P), { w: 3.5, key: 'c6ro', part: seg(part, 0.45, 0.9) });
  for (let i = 0; i <= 8; i++) {
    const x = cx - w / 2 + 18 + i * (w - 36) / 8, len = i % 4 === 0 ? h * 0.5 : h * 0.28, k = seg(part, 0.6 + i * 0.03, 0.7 + i * 0.03);
    if (k > 0) gpencil([[x, cy - h / 2 + 2], [x, cy - h / 2 + 2 + len * k]], { w: 2.4, key: 'c6rt' + i, a: 0.9, passes: 1 });
  }
}
// a clock face: day share as a pale-yellow wedge round the top (noon), hands turning
function c6_clock(x, y, r, part, day) {
  if (part <= 0) return;
  const disc = loopPts(x, y, r, r, 0, 0, 60);
  gfill(disc, SK.sheet, { key: 'c6ckf' });
  if (day > 0.01) {
    const a0 = -Math.PI / 2 - day * Math.PI, a1 = -Math.PI / 2 + day * Math.PI, S = [[x, y]];
    for (let i = 0; i <= 30; i++) { const a = lerp(a0, a1, i / 30); S.push([x + Math.cos(a) * r * 0.94, y + Math.sin(a) * r * 0.94]); }
    gfill(S, COL.lit, { key: 'c6ckd', a: 0.85 * seg(part, 0.5, 0.8) });
  }
  gline(loopPts(x, y, r, r, 0.07), { w: 4, key: 'c6cko', part: seg(part, 0, 0.6) });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, k = seg(part, 0.4 + i * 0.02, 0.5 + i * 0.02); if (k <= 0) continue;
    gpencil([[x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82], [x + Math.cos(a) * r * (0.82 + 0.1 * k), y + Math.sin(a) * r * (0.82 + 0.1 * k)]], { w: 2.4, key: 'c6ckt' + i, passes: 1 }); }
  if (part > 0.6) {
    const am = TT * 2.6, ah = TT * 0.22 - 1;
    gline([[x, y], [x + Math.cos(am) * r * 0.7, y + Math.sin(am) * r * 0.7]], { w: 3.5, key: 'c6ckm', second: false });
    gline([[x, y], [x + Math.cos(ah) * r * 0.45, y + Math.sin(ah) * r * 0.45]], { w: 5, key: 'c6ckh', second: false });
  }
}
// a torch shining onto a ground line: lens at L, the light hits the ground at G; patch half-width pw (written on by k)
function c6_torch(L, G, s, k, pw, keyp) {
  if (k <= 0) return;
  const ang = Math.atan2(G[1] - L[1], G[0] - L[0]);
  alphaDo(seg(k, 0, 0.3), () => flashlight(L[0], L[1], ang, s));
  const kb = seg(k, 0.3, 1); if (kb <= 0) return;
  const S = [L[0] + Math.cos(ang) * 8, L[1] + Math.sin(ang) * 8];
  beam(S, G, 17, { part: kb, w2: 22, key: keyp + 'b', a: 0.8 });
  if (kb > 0.9) gfill(loopPts(G[0], G[1] + 2, pw, 9, 0, 0, 30), COL.lit, { key: keyp + 'p', a: seg(kb, 0.9, 1) });
}

function c6_left() {
  const T = TT;
  // ---- r1: Sun — ruler — Earth; the distance is crossed out in red
  drawSun(330, 370, 54, { part: ev(0.25, 0.8), key: 'c6s1' });
  drawEarth(850, 370, 48, { part: ev(0.55, 0.8), tilt: 0, axis: 0, key: 'c6e1' });
  c6_ruler(590, 372, 330, 52, ev(VW('r1', 'mùa') - 0.1, 0.7));
  labelAt('khoảng cách', 590, 300, 48, VW('r1', 'đến'), null, { d: 0.5, key: 'c6lkc' });
  const xk = ev(VW('r1', 'khoảng'), 0.35), xk2 = ev(VW('r1', 'khoảng') + 0.3, 0.35);
  if (xk > 0) gline([[452, 258], [590, 340], [730, 420]], { w: 9, col: SK.red, key: 'c6x1', part: xk, second: false, amp: 1.4 });
  if (xk2 > 0) gline([[730, 256], [592, 338], [452, 422]], { w: 9, col: SK.red, key: 'c6x2', part: xk2, second: false, amp: 1.4 });

  // ---- r2: three doodles in a row, each gets a green tick
  // (a) the tilted axis ≈ 23,5°
  const ea = ev(C6_T.r2 + 0.75, 0.9);
  if (ea > 0) {
    const G = drawEarth(420, 665, 82, { part: ea, tilt: -TILT, key: 'c6e2', axis: ev(VW('r2', 'nghiêng') - 0.1, 0.45) });
    const vk = ev(VW('r2', 'nghiêng') + 0.2, 0.4);
    if (vk > 0) { ctx.save(); ctx.setLineDash([12, 10]); gpencil([[420, 665 - 82 * 1.45 * vk], [420, 665 + 82 * 1.45 * vk]], { w: 2.4, key: 'c6v2', a: 0.8, passes: 1 }); ctx.restore(); }
    const ak = ev(VW('r2', 'của'), 0.35);
    if (ak > 0) { const A = arcPts(420, 665, 108, -Math.PI / 2 - TILT * DEG * ak, -Math.PI / 2, 12); gline(A, { w: 3.5, key: 'c6a2', second: false }); }
    const L = label('≈ 23,5°', 420, 835, 54, { key: 'c6l23', reveal: ev(VW('r2', 'của') + 0.2, 0.4) });
    highlight(L[0], L[1], 818, 40, ev(VW('r2', 'Trái') + 0.15, 0.35), { key: 'c6hi' });
    checkMark(560, 550, 0.85, ev(VW('r2', 'Đất') + 0.05, 0.3), SK.ink, 'c6k1');
  }
  // (b) the torch: straight (small bright spot) and slanted (long, paler)
  const gk = ev(VW('r2', 'nắng') - 0.2, 0.4);
  if (gk > 0) gpencil([[800, 772], [800 + 340 * gk, 772]], { w: 3, key: 'c6gr', passes: 1 });
  c6_torch([872, 595], [872, 770], 0.6, ev(VW('r2', 'chiếu'), 0.55), 26, 'c6t1');
  c6_torch([985, 612], [1098, 770], 0.6, ev(VW('r2', 'hay') - 0.05, 0.55), 58, 'c6t2');
  labelAt('thẳng', 872, 840, 46, VW('r2', 'thẳng') + 0.1, null, { key: 'c6lth' });
  labelAt('xiên', 1098, 840, 46, VW('r2', 'xiên') + 0.1, null, { key: 'c6lxi' });
  checkMark(1110, 550, 0.85, ev(VE('r2', 'xiên') - 0.05, 0.3), SK.ink, 'c6k2');
  // (c) the clock: day long, then short
  const ck = ev(VW('r2', 'ngày') - 0.15, 0.6);
  c6_clock(1395, 660, 64, ck, lerp(0.3, 0.64, EZ.io(ev(VW('r2', 'dài'), 0.5))));
  c6_clock(1610, 660, 64, ev(VW('r2', 'hay', 2) - 0.1, 0.6), lerp(0.5, 0.34, EZ.io(ev(VW('r2', 'ngắn'), 0.5))));
  labelAt('ngày dài', 1395, 820, 44, VW('r2', 'dài') + 0.05, null, { key: 'c6lda' });
  labelAt('ngày ngắn', 1610, 820, 44, VW('r2', 'ngắn') + 0.05, null, { key: 'c6lng' });
  checkMark(1725, 560, 0.85, ev(VE('r2', 'ngắn') - 0.05, 0.3), SK.ink, 'c6k3');

  // ---- r3: one small globe, two halves, opposite seasons
  const gb = ev(VW('r3', 'Hai') + 0.05, 0.8);
  if (gb > 0) {
    for (let i = 0; i < 3; i++) { const y = 300 + i * 62, bk = ev(VW('r3', 'nghiêng') + i * 0.12, 0.45);
      beam([1130, y], [1300 - (i === 1 ? 20 : 0) - Math.abs(i - 1) * -4, y], 9, { part: bk, key: 'c6b3' + i, a: 0.7 }); }
    drawEarth(1400, 362, 118, { part: gb, tilt: -TILT, key: 'c6e3', axis: ev(VW('r3', 'nghiêng'), 0.5) });
    labelAt('hè', 1610, 272, 56, VW('r3', 'mùa'), null, { key: 'c6lhe' });
    labelAt('đông', 1618, 470, 56, VW('r3', 'cũng'), null, { key: 'c6ldo' });
    const dk = ev(VW('r3', 'ngược', 2) - 0.05, 0.4);
    if (dk > 0) { arrow([1612, 352], [1612, 296], { part: dk, key: 'c6d3a', w: 4, head: 18 }); arrow([1612, 368], [1612, 420], { part: dk, key: 'c6d3b', w: 4, head: 18 }); }
  }
}

// =====================================================================
//  RIGHT PAGE = the opening picture (shared layout), world coords
// =====================================================================
function c6_houses() {
  const HS = [[200, 312, 600], [312, 424, 640], [424, 566, 590], [566, 700, 650]];
  HS.forEach(([x0, x1, top], i) => {
    const P = [[x0, 872], [x0, top], [x1, top], [x1, 872]];
    gfill(P, SK.sheet, { key: 'c6hf' + i, a: 0.9 });
    gpencil(P, { w: 3, key: 'c6ho' + i, a: 0.9 });
    gpencil([[x0 - 6, top + 4], [x1 + 6, top + 4]], { w: 3, key: 'c6hr' + i, a: 0.9, passes: 1 });
    for (let r = 0; r < 2; r++) { const wy = top + 34 + r * 70; if (wy > 760) continue;
      gpencil(closeP(sketchBox((x0 + x1) / 2 - 22, wy, 44, 40, 3)), { w: 2.4, key: 'c6hw' + i + r, a: 0.75, passes: 1 }); }
  });
  gpencil([[160, 874], [780, 872]], { w: 3, key: 'c6grd', passes: 1 });
}
// the orbit sketch: Sun, near-circular orbit, the July Earth at the far point, distance arrow, "xa nhất"; with the
// tilt inked in during r4
function c6_orbit() {
  const T = TT;
  const rays = 1 + 0.3 * Math.sin(Math.PI * seg(T, VW('r4', 'nắng'), VE('r4', 'lửa') + 0.2)) * (0.6 + 0.4 * Math.sin(T * 9));
  drawSun(1240, 470, 62, { key: 'c6s4', rays });
  drawOrbit(1270, 470, 400, 330, { key: 'c6orb' });
  drawEarth(1670, 470, 58, { tilt: -TILT, key: 'c6e4' });
  arrow([1325, 470], [1592, 470], { pencil: true, w: 3, key: 'c6dist', head: 18, a: 0.85 });
  arrow([1592, 470], [1325, 470], { pencil: true, w: 3, key: 'c6dist2', head: 18, a: 0.85, part: 1 });
  const L = label('xa nhất', 1670, 622, 50, { key: 'c6lxa' });
  // the new thing: the tilt toward the Sun, inked bold, with a dashed upright for reference and an arrow "ngả về"
  const tk = ev(VW('r4', 'lúc') + 0.5, 0.5);
  if (tk > 0) {
    const G = earthGeom(1670, 470, 58, -TILT), ext = 1.32;
    ctx.save(); ctx.setLineDash([10, 9]); gpencil([[1670, 470 - 58 * 1.4 * tk], [1670, 470 + 58 * 1.4 * tk]], { w: 2.4, key: 'c6v4', a: 0.8, passes: 1 }); ctx.restore();
    const a = [1670 - G.ux * 58 * ext, 470 - G.uy * 58 * ext], b = [1670 + G.ux * 58 * ext, 470 + G.uy * 58 * ext];
    gline([a, [lerp(a[0], b[0], tk), lerp(a[1], b[1], tk)]], { w: 7, key: 'c6ax4', col: SK.ink, second: false });
    arrow([b[0] - 6, b[1] - 10], [1462, 400], { part: ev(VW('r4', 'đó') + 0.6, 0.5), bend: [0, -14], key: 'c6lean', w: 4, head: 20 });
    labelAt('Bắc ngả về', 1560, 300, 48, VW('r4', 'ta') + 0.3, null, { key: 'c6lbn' });
  }
  underline(L[0], L[1], 638, { key: 'c6ulxa', part: ev(VW('r4', 'xa') + 0.05, 0.35), w: 4 });
}
function c6_right() {
  const T = TT;
  calendarPage(430, 360, 0.9, 'Tháng 7');
  const ck = ev(VW('r4', 'tháng') - 0.05, 0.6);
  if (ck > 0) gpencil(writeOn(loopPts(430, 316, 122, 50, 0.1), ck) ?? [], { w: 3.5, key: 'c6cal', passes: 2 });
  c6_houses();
  // thermometer: hot, climbs a bit more on "nắng như đổ lửa"
  thermo(700, 860, 240, 0.85 + 0.12 * EZ.io(ev(VW('r4', 'nắng'), 1.0)));
  label('Hà Nội', 300, 936, 48, { key: 'c6lhn' });
  // heat shimmer above the street while it is "nắng như đổ lửa" (r4) and again at the start of r5
  const hs = seg(T, VW('r4', 'nắng') - 0.2, VW('r4', 'nắng') + 0.3) * (1 - seg(T, VW('r4', 'nhớ'), VW('r4', 'nhớ') + 0.4))
    + seg(T, VW('r5', 'nắng') - 0.1, VW('r5', 'nắng') + 0.3) * (1 - seg(T, VW('r5', 'Video'), VW('r5', 'Video') + 0.5));
  if (hs > 0) for (let i = 0; i < 3; i++) {
    const u = ((T * 0.7 + i / 3) % 1), y = 560 - u * 70, x = 290 + i * 110, P = [];
    for (let j = 0; j <= 10; j++) P.push([x + Math.sin(j * 0.9 + T * 6 + i) * 9, y - j * 7]);
    alphaDo(hs * Math.sin(Math.PI * u), () => gpencil(P, { w: 3, key: 'c6hs' + i, passes: 1 }));
  }
  // the orbit sketch: rubbed out left → right after r4, and gone (x > 1000 stays empty) for r5 and the tail
  if (T < C6_ER[1] + 0.05) {
    const e = EZ.io(seg(T, C6_ER[0], C6_ER[1])), ex = lerp(790, 1900, e);
    ctx.save(); ctx.beginPath(); ctx.rect(ex, -SK_M, 3000, H + 2 * SK_M); ctx.clip(); c6_orbit(); ctx.restore();
    if (e > 0 && e < 1) {
      const ey = 470 + 250 * Math.sin(e * Math.PI * 7);
      for (let i = 0; i < 5; i++) { const R = RNG('c6cr', i), cx = ex - 40 - R.r(0, 120), cy = ey + R.n(60) + (T - C6_ER[0]) * 120;
        gpencil([[cx, cy], [cx + R.r(-10, 10), cy + R.r(6, 14)]], { w: 4, key: 'c6crumb' + i, passes: 1, a: 0.7 }); }
      eraserTool(ex + 30, ey, -0.5 + 0.25 * Math.sin(e * Math.PI * 14), 0.75);
    }
  }
  c6_hero();
  c6_ac();
}
// the hero: sweating (r4 start) → happy + sparkle on "nhớ" → back to sweating and fanning (r5) → puzzled on
// "làm sao cho mát?" → wow at the air conditioner → happy
function c6_hero() {
  const T = TT, X = 430, Y = 760, R = 80;
  const nho = VW('r4', 'nhớ'), con = VW('r5', 'Còn'), mat = VW('r5', 'làm'), dh = VW('r5', 'điều'), be = VW('r5', 'phòng');
  let mood = 'calm', look = [0.5, -0.3], arms = null;
  if (T >= nho - 0.1 && T < con) { mood = 'happy'; look = [0.6, -0.4]; arms = [1.2, 1.2]; }
  if (T >= con) { const f = ev(con + 0.4, 0.3); arms = [null, 0.55 + f * 0.55 * Math.sin(T * 15)]; look = [0.2, 0]; }
  if (T >= mat) { mood = 'puzzled'; look = [0.5, -0.6]; }
  if (T >= dh) { mood = 'wow'; look = [0.6, -0.8]; }
  if (T >= be) { mood = 'happy'; }
  const hop = Math.sin(Math.PI * seg(T, nho - 0.05, nho + 0.35)) + 0.6 * Math.sin(Math.PI * seg(T, dh, dh + 0.3))
    + 0.7 * Math.sin(Math.PI * seg(T, VW('r5', 'mát'), VW('r5', 'mát') + 0.35)) + 0.5 * Math.sin(Math.PI * seg(T, VW('r5', 'mát') + 0.75, VW('r5', 'mát') + 1.05));
  const rot = 0.16 * Math.sin(Math.PI * 2 * seg(T, VW('r5', 'mát') + 0.2, VW('r5', 'Video') + 0.2));
  const sq = 1 - 0.06 * Math.sin(T * 3.2);   // a slow breath
  hero(X, Y - 26 * hop, R, { mood, look, arms, legs: true, sx: 2 - sq, sy: sq, rot });
  // sweat while hot
  const hot = (T < nho - 0.1) || (T >= con && T < be);
  if (hot) for (let i = 0; i < 2; i++) { const k = ((T - i * 0.45) / 0.9) % 1; sweat(X + (i ? 74 : -78), Y - 50, k, 'c6sw' + i); }
  // a sparkle on "nhớ", and again a beat later
  sparkle(X + 108, Y - 92, 34, seg(T, nho, nho + 0.5), 'c6sp1');
  sparkle(X - 104, Y - 70, 28, seg(T, nho + 0.45, nho + 0.95), 'c6sp2');
  sparkle(X + 100, Y - 96, 30, seg(T, be + 0.2, be + 0.7), 'c6sp3');
  // the hand fan (r5): a paper fan in the right hand
  if (arms && arms[1] != null && T >= con) {
    const a = arms[1], hx = X + R * 0.9 + R * 0.85 * Math.cos(a), hy = Y + R * 0.15 - R * 0.85 * Math.sin(a);
    alphaDo(ev(con + 0.2, 0.3), () => {
      const rot = -a - 0.6, F = [[hx, hy]];
      for (let i = 0; i <= 10; i++) { const t = rot - 0.7 + i * 0.14; F.push([hx + Math.cos(t) * 54, hy + Math.sin(t) * 54]); }
      gfill(F, SK.sheet, { key: 'c6fanf' }); gline(closeP(F), { w: 3, key: 'c6fano' });
      for (let i = 1; i < 5; i++) { const t = rot - 0.7 + i * 0.28; gpencil([[hx, hy], [hx + Math.cos(t) * 52, hy + Math.sin(t) * 52]], { w: 2, key: 'c6fanr' + i, passes: 1, a: 0.8 }); }
    });
  }
}
// the air conditioner (teaser), left-middle of the page, x < 900: pencil → ink; heat squiggles carried in and out the
// top; a "?" ; a cool breeze at the end
function c6_ac() {
  const T = TT, t0 = VW('r5', 'Video'), part = ev(t0 - 1.1, 2.4); if (part <= 0) return;
  const x = 790, y = 345, w = 280, h = 108, P = sketchBox(x - w / 2, y - h / 2, w, h, 16);
  // heat path: from the hero into the unit and out of the room at the top
  const Q = [[512, 650], [600, 520], [680, 420], [740, 330], [800, 240], [880, 160]];
  const pk = ev(VW('r5', 'bê') - 0.05, 0.8);
  if (pk > 0) arrow(Q[0], Q[5], { part: pk, bend: [-40, 30], key: 'c6heat', w: 4, head: 22, pencil: true });
  if (pk > 0.6) for (let i = 0; i < 3; i++) {
    const u = ((T - VW('r5', 'bê')) * 0.45 + i / 3) % 1, QQ = resample([Q[0], [lerp(Q[0][0], Q[5][0], 0.5) - 40, lerp(Q[0][1], Q[5][1], 0.5) + 30], Q[5]], false, 10);
    const p = QQ[Math.min(QQ.length - 1, Math.floor(u * (QQ.length - 1)))], S = [];
    if (p[0] > x - w / 2 - 10 && p[0] < x + w / 2 + 10 && p[1] > y - h / 2 - 10 && p[1] < y + h / 2 + 10) continue;   // hidden inside the unit
    for (let j = 0; j <= 8; j++) S.push([p[0] - 26 + Math.sin(j * 1.2 + T * 7) * 6 + j * 2, p[1] - j * 5]);
    alphaDo(Math.sin(Math.PI * u) * seg(pk, 0.6, 1), () => gpencil(S, { w: 3.5, key: 'c6hq' + i, passes: 1 }));
  }
  gfill(P, SK.sheet, { key: 'c6acf', a: seg(part, 0.2, 0.5) });
  gpencil(closeP(P), { w: 3, key: 'c6acp', part: seg(part, 0, 0.45) });
  if (part > 0.45) gline(closeP(P), { w: 4, key: 'c6aco', part: seg(part, 0.45, 0.85) });
  for (let i = 0; i < 3; i++) { const k = seg(part, 0.55 + i * 0.1, 0.75 + i * 0.1); if (k > 0) gline([[x - w / 2 + 26, y + 18 + i * 12], [x - w / 2 + 26 + (w - 52) * k, y + 18 + i * 12]], { w: 2.6, key: 'c6acl' + i, second: false, amp: 0.6 }); }
  if (part > 0.8) { gpencil(closeP(sketchBox(x + 70, y - 38, 56, 26, 4)), { w: 2.4, key: 'c6acd', passes: 1 }); gpencil([[x - 120, y - 30], [x + 20, y - 30]], { w: 2.4, key: 'c6acs', passes: 1, a: 0.7 }); }
  // the "?" pops (a reaction), wiggles, hops again on "như thế nào"
  const q0 = VW('r5', 'hoà'), qk = popS(q0), hop = Math.sin(Math.PI * seg(T, VW('r5', 'như', 2), VW('r5', 'như', 2) + 0.35));
  if (qk > 0) { ctx.save(); ctx.translate(700, 250 - 20 * hop); ctx.rotate(0.12 * Math.sin(T * 2.4)); ctx.scale(qk, qk);
    handLetter('?', 0, 0, 104, { face: 'hand', key: 'c6q' }); ctx.restore(); }
  // a cool breeze to the hero once the heat is carried out
  const ck = ev(VW('r5', 'phòng'), 0.5);
  if (ck > 0) for (let i = 0; i < 3; i++) {
    const S = [], x0 = 690 + i * 28, ph = T * 5 + i;
    for (let j = 0; j <= 10; j++) S.push([x0 - j * 9 + Math.sin(j * 0.9 + ph) * 6, y + h / 2 + 18 + j * 8]);
    gline(writeOn(S, ck) ?? S, { w: 3.5, col: COL.sea, key: 'c6cool' + i, second: false, amp: 0.6 });
  }
}

// ---- one function for every era: the spread, both pages (each only while the camera can see it), the tag
function c6_scene() {
  c6_page();
  if (TT < C6_PAN[1] + 0.05) { ctx.save(); ctx.translate(C6_DX, 0); c6_left(); ctx.restore(); }
  if (TT > C6_PAN[0] - 0.05) c6_right();
  chTag();
}
for (const id of IDS) SCENES[id] = c6_scene;

// ---- the camera: one global path (continuous across every era boundary), keyframes in WORLD coords (point at centre)
const C6L = (x) => x + C6_DX;
const C6K = [
  [0.0, 1.0, C6L(960), 540], [0.45, 1.0, C6L(960), 540],
  [1.6, 1.4, C6L(590), 380], [3.5, 1.4, C6L(610), 392],                             // r1: the ruler
  [4.6, 1.24, C6L(640), 650], [6.4, 1.24, C6L(720), 652],                           // r2: (a) tilt
  [7.3, 1.24, C6L(960), 652], [8.6, 1.24, C6L(1000), 652],                          //     (b) torch
  [9.6, 1.12, C6L(990), 600], [10.75, 1.12, C6L(1000), 596],                       //     (c) clock
  [11.7, 1.15, C6L(1272), 560], [13.5, 1.15, C6L(1262), 555],                       // r3: the globe
  [14.7, 1.0, C6L(960), 540], [C6_PAN[0], 1.0, C6L(960), 540],                      // the whole left page
  [C6_PAN[1], 1.0, 960, 540],                                                       // r4: across the gutter
  [VW('r4', 'lúc'), 1.04, 920, 545],                                                //     lean on the street
  [VW('r4', 'lúc') + 1.4, 1.75, 1540, 445], [VW('r4', 'xa'), 1.75, 1552, 452],      //     the Earth, far point
  [C6_ER[0] - 0.1, 1.0, 960, 540],                                                  //     back out
  [VW('r5', 'Video'), 1.03, 930, 552], [VW('r5', 'bê'), 1.04, 918, 560],            // r5: the left half only
  [VOICE.lines[4].t1, 1.04, 915, 556], [DURATION, 0.985, 950, 540],                 // tail: breathe out
];
function c6_cam(t) {
  const K = C6K; let z = K[K.length - 1][1], px = K[K.length - 1][2], py = K[K.length - 1][3];
  if (t <= K[0][0]) { [, z, px, py] = K[0]; }
  else for (let i = 0; i < K.length - 1; i++) if (t < K[i + 1][0]) { const u = EZ.io(seg(t, K[i][0], K[i + 1][0]));
    z = lerp(K[i][1], K[i + 1][1], u); px = lerp(K[i][2], K[i + 1][2], u); py = lerp(K[i][3], K[i + 1][3], u); break; }
  z -= 0.1 * Math.sin(Math.PI * seg(t, C6_PAN[0], C6_PAN[1]));                     // a little lift while crossing
  return camOf({ z, p: [px, py], to: [960 + 7 * Math.sin(t * 0.9), 540 + 5 * Math.sin(t * 0.7 + 1)] });
}

TITLES.r1 = 'Trang trái: Mặt Trời — thước "khoảng cách" — Trái Đất; thước bị gạch chéo đỏ';
TITLES.r2 = 'Ba doodle: trục nghiêng ≈ 23,5° · đèn pin thẳng / xiên · đồng hồ ngày dài / ngắn, mỗi cái một dấu tích';
TITLES.r3 = 'Quả cầu nhỏ nghiêng: "hè" trên, "đông" dưới, mũi tên hai chiều; lùi ra cả trang trái';
TITLES.r4 = 'Camera qua gáy sổ sang hình mở đầu: lịch Tháng 7, hero đổ mồ hôi, Trái Đất ở điểm xa — trục ngả về Mặt Trời tô đậm';
TITLES.r5 = 'Gôm sơ đồ bên phải (để trống cho end screen); hero quạt tay, cục điều hoà + "?" ở trái giữa trang';
