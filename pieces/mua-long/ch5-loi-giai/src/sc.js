// =====================================================================
//  SCENES — chapter 5 "Lời giải" (owned by the chapter agent). ONE page, two acts:
//   ACT A (v1–v3d): the chapter-1 opening picture (calendar "Tháng 7", hero in Hà Nội's street, thermometer, orbit
//     diagram with the July Earth at the far point) comes back; the camera leans into the far-point Earth (north half
//     leaning toward the Sun), then a doodle balance "nghiêng" beats "khoảng cách" (red stamp). The left of the page
//     then holds June/July calendars (seasonal lag question), the right a hand graph (sun peaks 21/6, temperature in
//     July) + a pot on a stove, and finally the hero under the overhead Sun (Hà Nội, twice a year).
//   ACT B (v4–v7, after the chapter's one soft dissolve): Vietnam map on the right; Sài Gòn sky panel bottom-left
//     (high Sun, small yearly loop, near-equal day bars), Sài Gòn climate panel top-left (27–29,5°C, rainy/dry);
//     Hà Nội: farther from the equator, cold north-east wind, four seasons.
//  Colour: terracotta = hero · yellow = Sun / sunlight (and the pot's flame, the "heat" family) · grey-blue = water,
//  cold, rain · red = chapter tag underline + ONE stamp ("nghiêng thắng!") · one highlight: "nghiêng về!".
// =====================================================================
TITLES.v1 = 'Hình mở đầu quay lại: lịch Tháng 7, hero đổ mồ hôi ở phố Hà Nội, quỹ đạo với Trái Đất ở điểm xa';
TITLES.v2 = 'Camera vào Trái Đất tháng 7: "xa hơn 3%" nhỏ, nửa Bắc ngả về Mặt Trời, "nghiêng về!" (highlight)';
TITLES.v3 = 'Nắng thẳng vào Hà Nội, vĩ tuyến sáng dài; lùi ra: cán cân "nghiêng" nặng hơn "khoảng cách", dấu đỏ';
TITLES.v3b = 'Lịch Tháng 6 và Tháng 7 cạnh nhau (28,9° / 29,2°), "hạ chí", hero thắc mắc "?"';
TITLES.v3c = 'Đồ thị tay: nắng đỉnh 21/6, nhiệt độ đỉnh tháng 7; nồi nước trên bếp, lửa nhỏ dần, hơi vẫn bốc';
TITLES.v3d = 'Gôm lịch; Mặt Trời đi lên đúng đỉnh đầu hero, bóng thu thành chấm tròn: "cuối 5", "giữa 7"';
TITLES.v4 = 'Hoà tan sang bản đồ Việt Nam: Sài Gòn, đường xích đạo ngay phía dưới';
TITLES.v5 = 'Bầu trời Sài Gòn: Mặt Trời cao, mũi tên lên; hai thanh ngày/đêm 12 giờ 45 ≈ 11 giờ 30';
TITLES.v6 = 'Nhiệt kế gần như đứng yên "27–29,5°C"; mây mưa "mùa mưa" | nắng khô "mùa khô"';
TITLES.v7 = 'Hà Nội xa xích đạo hơn; gió mùa đông bắc tràn xuống chéo từ đông bắc; bốn doodle xuân · hạ · thu · đông; lùi ra cả trang';

// ---------------------------------------------------------------------
//  small helpers (chapter prefix c5_)
// ---------------------------------------------------------------------
const c5_out = (t0, d = 0.4) => 1 - seg(TT, t0, t0 + d);
// a label written on at t0 (over d) with an alpha; returns [x0, x1]
function c5_lab(str, x, y, size, t0, o = {}) {
  if (TT < t0) return null; let r = null;
  alphaDo(o.a ?? 1, () => { r = label(str, x, y, size, { reveal: ev(t0, o.d ?? 0.4), key: 'c5' + (o.key ?? str), align: o.align, col: o.col }); });
  return r;
}
const c5_bob = (ph = 0, amp = 3) => amp * Math.sin(TT * 2.6 + ph);
// a dashed pencil polyline
function c5_dash(P, o = {}) { ctx.save(); ctx.setLineDash(o.dash ?? [16, 12]); gpencil(P, { w: o.w ?? 3, key: o.key ?? 'c5d', a: o.a ?? 0.85, part: o.part ?? 1, passes: 1, col: o.col }); ctx.restore(); }

// ---------------------------------------------------------------------
//  ACT A pieces — the shared opening layout (AGENT_BRIEF.md end)
// ---------------------------------------------------------------------
const c5_HOUSES = [[205, 84, 615], [289, 78, 578], [367, 96, 632], [463, 88, 592], [551, 74, 650], [625, 74, 604]];
function c5_houses(part = 1) {
  c5_HOUSES.forEach(([x, w, top], i) => {
    const k = seg(part, i * 0.09, i * 0.09 + 0.5); if (k <= 0) return;
    const P = [[x, 862], [x, top], [x + w, top], [x + w, 862]];
    alphaDo(k, () => gfill(P, SK.sheet, { key: 'c5hf' + i, a: 0.55 }));
    gpencil(P, { w: 2.8, key: 'c5ho' + i, part: k, a: 0.8 });
    if (k > 0.6) {
      alphaDo(seg(k, 0.6, 1), () => {
        gpencil(sketchBox(x + w * 0.22, top + 28, w * 0.56, 34, 3), { w: 2.2, key: 'c5hw' + i, a: 0.7 });
        gpencil([[x - 4, top + 96], [x + w + 4, top + 96]], { w: 2.2, key: 'c5hb' + i, a: 0.6 });
      });
    }
  });
  if (part > 0.3) gpencil([[172, 874], [782, 874]], { w: 3, key: 'c5grd', part: seg(part, 0.3, 0.8), a: 0.85 });
}
function c5_orbit(part, o = {}) {
  drawOrbit(1270, 470, 400, 330, { part: seg(part, 0, 0.6), key: 'c5orb' });
  if (o.beam > 0) beam([1304, 470], [1614, 470], 40, { part: o.beam, key: 'c5bm', a: 0.6 });
  drawSun(1240, 470, 62, { part: seg(part, 0.2, 0.8), key: 'c5sun' });
  return drawEarth(1670, 470, 58, { tilt: -TILT, part: seg(part, 0.45, 1), key: 'c5e7' });
}
function c5_hero(x, y, r, o = {}) { return hero(x, y + c5_bob(o.ph ?? 0), r, { legs: true, ...o }); }

// a doodle balance: pivot (cx, py), beam angle ang (positive = LEFT pan down)
function c5_scale(cx, py, ang, part) {
  const L = 280, foot = 800, ca = Math.cos(ang), sa = Math.sin(ang);
  const Lp = [cx - L * ca, py + L * sa], Rp = [cx + L * ca, py - L * sa];
  gline([[cx, py], [cx, foot]], { w: 6, key: 'c5sc_post', part: seg(part, 0, 0.3) });
  gline(loopPts(cx, foot + 8, 92, 16, 0.05), { w: 4, key: 'c5sc_ft', part: seg(part, 0.1, 0.35) });
  gline([[cx - 34, py + 40], [cx, py - 4], [cx + 34, py + 40]], { w: 4, key: 'c5sc_tri', part: seg(part, 0.15, 0.35), second: false });
  const pb = seg(part, 0.25, 0.55);
  if (pb > 0) gline([[lerp(cx, Lp[0], pb), lerp(py, Lp[1], pb)], [lerp(cx, Rp[0], pb), lerp(py, Rp[1], pb)]], { w: 6, key: 'c5sc_beam' });
  const k = seg(part, 0.5, 0.9);
  if (k > 0) for (const [P, nm] of [[Lp, 'l'], [Rp, 'r']]) {
    const pc = [P[0], P[1] + 120];
    gpencil([P, [pc[0] - 74, pc[1]]], { w: 2.6, key: 'c5sc_s1' + nm, part: k });
    gpencil([P, [pc[0] + 74, pc[1]]], { w: 2.6, key: 'c5sc_s2' + nm, part: k });
    const bowl = [[pc[0] - 84, pc[1]], [pc[0] - 52, pc[1] + 28], [pc[0] + 52, pc[1] + 28], [pc[0] + 84, pc[1]]];
    alphaDo(k, () => gfill(bowl, SK.sheet, { key: 'c5sc_bf' + nm }));
    gline(closeP(bowl), { w: 4, key: 'c5sc_b' + nm, part: k });
  }
  gline(loopPts(cx, py, 13, 13, 0.1), { w: 4, key: 'c5sc_piv' });
  return { Lp, Rp };
}
// the chapter's one red stamp, hand-lettered (the marker font stack is not on every machine)
function c5_stamp(str, x, y, s, rot) {
  if (s <= 0) return; const size = 64, w = letterW(str, size, 'hand') + 70;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  gline(sketchBox(-w / 2, -50, w, 100, 14), { w: 7, col: SK.red, key: 'c5st1', second: false });
  gline(sketchBox(-w / 2 + 12, -39, w - 24, 78, 10), { w: 2.6, col: SK.red, key: 'c5st2', second: false });
  handLetter(str, 0, 22, size, { face: 'hand', col: SK.red, key: 'c5stt', stroke: 2.4 });
  ctx.fillStyle = SK.paper; const R = RNG('c5stk');
  for (let i = 0; i < 160; i++) { ctx.globalAlpha = 0.5; ctx.fillRect(-w / 2 + R.f() * w, -50 + R.f() * 100, 2 + R.f() * 3, 2 + R.f() * 2); }
  ctx.restore();
}
// a small ruler doodle centred at (x, y)
function c5_ruler(x, y, k) {
  if (k <= 0) return; const P = sketchBox(x - 52, y - 13, 104, 26, 3);
  alphaDo(k, () => { gfill(P, SK.wood, { key: 'c5rlf', a: 0.8 }); gline(P, { w: 3, key: 'c5rlo' });
    for (let i = 1; i < 8; i++) gline([[x - 52 + i * 13, y - 13], [x - 52 + i * 13, y - 13 + (i % 2 ? 8 : 13)]], { w: 2, key: 'c5rlt' + i, second: false, amp: 0.5 }); });
}

// graph of v3c (world coords): origin (880, 560)
const c5_GX0 = 880, c5_GY0 = 560;
const c5_sunY = (x) => c5_GY0 - 40 - 270 * Math.exp(-(((x - 1180) / 190) ** 2));
const c5_tmpY = (x) => c5_GY0 - 64 - 196 * Math.exp(-(((x - 1335) / 215) ** 2));
const c5_curve = (f) => { const P = []; for (let x = 905; x <= 1480; x += 12) P.push([x, f(x)]); return P; };
function c5_graph() {
  const E = ET('v3c');
  if (TT < E + 0.2) return;
  const ax = ev(VW('v3c', 'đất') - 0.1, 0.7);
  arrow([c5_GX0, c5_GY0], [1510, c5_GY0], { part: ax, key: 'c5gx', w: 4 });
  arrow([c5_GX0, c5_GY0], [c5_GX0, 190], { part: ax, key: 'c5gy', w: 4 });
  // the sunshine curve (yellow): peaks at 21/6
  const sk = ev(VW('v3c', 'biển'), 1.0), SP = c5_curve(c5_sunY);
  if (sk > 0) { gline(SP, { w: 7, col: COL.sunD, key: 'c5gsun', part: sk, second: false }); }
  c5_lab('nắng', 975, 292, 50, VW('v3c', 'thời'));
  // the temperature curve (graphite/ink): peaks later, in July
  const tk = ev(VW('v3c', 'tích') - 0.25, 1.0), TP = c5_curve(c5_tmpY);
  if (tk > 0) gline(TP, { w: 5, col: SK.ink, key: 'c5gtmp', part: tk });
  c5_lab('nhiệt độ', 1500, 405, 50, VW('v3c', 'nhiệt') + 0.2, { align: 'left' });
  // drop lines and dates
  const dk = ev(VW('v3c', 'như') - 0.2, 0.5);
  if (dk > 0) { c5_dash([[1180, c5_sunY(1180) + 14], [1180, c5_GY0]], { part: dk, key: 'c5gd1', w: 2.6 }); c5_dash([[1335, c5_tmpY(1335) + 12], [1335, c5_GY0]], { part: ev(VW('v3c', 'như') + 0.15, 0.5), key: 'c5gd2', w: 2.6 }); }
  c5_lab('21/6', 1180, 612, 46, VW('v3c', 'như') - 0.1);
  c5_lab('tháng 7', 1345, 612, 46, VW('v3c', 'như') + 0.3);
  // the lag: a graphite arrow along the axis from 21/6 to July
  if (TT > VW('v3c', 'nồi')) arrowPencil([[1190, 528], [1262, 518], [1322, 528]], ev(VW('v3c', 'nồi'), 0.5), { key: 'c5glag', w: 3.2 });
}
// a pot on a stove: steam keeps rising after the flame is turned down
function c5_pot() {
  const t0 = VW('v3c', 'nồi') - 0.15; if (TT < t0) return;
  const k = ev(t0, 0.6), x = 1600, top = 580, dy = -60;
  const fl = 1 - 0.62 * EZ.io(seg(TT, VW('v3c', 'vặn'), VE('v3c', 'lửa') + 0.1));       // flame turned down
  const st = seg(TT, VW('v3c', 'vẫn') - 0.2, VW('v3c', 'vẫn') + 0.8);                  // steam builds and keeps going
  // stove grate
  gline([[1478, 752], [1722, 752]], { w: 5, key: 'c5stg', part: k, second: false });
  gline([[1500, 752], [1490, 792]], { w: 4, key: 'c5stl1', part: k, second: false }); gline([[1700, 752], [1710, 792]], { w: 4, key: 'c5stl2', part: k, second: false });
  // flames (the "heat" family, yellow)
  if (k > 0.5) for (let i = 0; i < 3; i++) {
    const fx = x - 56 + i * 56, h = (40 + 10 * Math.sin(TT * 9 + i * 2)) * fl * seg(k, 0.5, 1), w = 18 * (0.6 + 0.4 * fl);
    const P = [[fx - w, 746], [fx - w * 0.6, 746 - h * 0.5], [fx, 746 - h], [fx + w * 0.6, 746 - h * 0.5], [fx + w, 746]];
    gfill(P, '#e8913a', { key: 'c5fl' + i, off: [0, 0] }); gline(P, { w: 3, key: 'c5flo' + i, second: false, amp: 0.8 });
  }
  // the pot
  const body = sketchBox(x - 95, top, 190, 124, 16);
  alphaDo(k, () => { gfill(body, '#d8d2c6', { key: 'c5potf' }); ctx.save(); gclip(body); ghatch(x - 100, top, x + 100, top + 130, { ang: 0.9, gap: 12, col: SK.graphL, w: 2, a: 0.5, key: 'c5poth' }); ctx.restore(); });
  gline(body, { w: 4.5, key: 'c5poto', part: k });
  gline([[x - 112, top], [x + 112, top]], { w: 6, key: 'c5potr', part: k, second: false });
  for (const s of [-1, 1]) gline([[x + s * 95, top + 26], [x + s * 124, top + 22], [x + s * 124, top + 42], [x + s * 95, top + 46]], { w: 4, key: 'c5poth' + s, part: k, second: false });
  // steam wisps (graphite, rising)
  if (st > 0) for (let i = 0; i < 3; i++) {
    const sx = x - 50 + i * 50, P = [], ph = TT * 2.2 + i * 1.7, len = (70 + 20 * (i % 2)) * EZ.o2(st);
    for (let j = 0; j <= 10; j++) { const u = j / 10; P.push([sx + 12 * Math.sin(u * 7 - ph * 1.6), top - 18 - u * len]); }
    gpencil(P, { w: 3, key: 'c5stm' + i, a: 0.75 * st, passes: 1, amp: 1.2 });
  }
}

// the Sun's path across Hà Nội's sky (v3d): ellipse centre (430, 800)
const c5_ARC = (th) => [430 + 290 * Math.cos(th), 800 + 540 * Math.sin(th)];
function c5_sky() {
  const E = ET('v3d'); if (TT < E) return;
  const ak = ev(VW('v3d', 'chí') - 0.1, 1.0), P = [];
  for (let i = 0; i <= 40; i++) P.push(c5_ARC(-160 * DEG + i / 40 * 140 * DEG));
  if (ak > 0) c5_dash(P, { part: ak, key: 'c5arc', w: 3, a: 0.7 });
  // zenith guide from the hero's head
  const zk = ev(VW('v3d', 'hai') - 0.2, 0.6);
  if (zk > 0) c5_dash([[430, 655], [430, 330]], { part: zk, key: 'c5zen', w: 2.6, a: 0.6 * c5_out(VW('v3d', 'đỉnh'), 0.3) + 0.0 });
  // the Sun climbs to the top, the shadow shrinks to a small round dot under the feet
  const tS = VW('v3d', 'mặt'), tTop = VW('v3d', 'đỉnh') + 0.1;
  if (TT < tS - 0.1) return null;
  const u = EZ.io(seg(TT, tS, tTop)), th = lerp(-150, -90, u) * DEG, [sx, sy] = c5_ARC(th);
  return { sx, sy, u, sp: ev(tS - 0.1, 0.5) };
}

// ---------------------------------------------------------------------
//  ACT A — v1 … v3d (one page)
// ---------------------------------------------------------------------
function c5_actA() {
  sketchPage({ grid: 'dots' }); chTag();
  const t2 = ET('v2'), t3 = ET('v3'), t3b = ET('v3b'), t3c = ET('v3c'), t3d = ET('v3d');
  // --- group alphas
  const tDo = VW('v3', 'độ');
  const orbA = (1 - 0.92 * seg(TT, tDo, tDo + 0.6)) * c5_out(t3b, 0.7);           // ghost in v3, gone early in v3b
  const zoomLabA = c5_out(tDo, 0.4);                                                // labels of the close-up
  const scaleA = c5_out(t3b + 0.1, 0.6);
  // --- the eraser in v3d sweeps the calendars away (left → right zigzag)
  const eU = seg(TT, t3d + 0.15, t3d + 1.25), eX = lerp(130, 800, eU), eY = 350 + 120 * Math.sin(eU * TAU * 3);
  const calClip = (f) => { if (eU >= 1) return; ctx.save(); if (eU > 0) { ctx.beginPath(); ctx.rect(eX, -500, 3000, 2500); ctx.clip(); } f(); ctx.restore(); };

  // --- sky path + Sun of v3d (behind houses)
  const S = c5_sky();
  if (S && S.u > 0.02) {   // the shadow (graphite smudge) under the hero: long to the right, then a small round dot
    const L = 1 - S.u, sxh = 430 + 130 * L, rx = 34 + 120 * L;
    smudge(sxh, 884, rx, 12, 0.35 * S.sp);
    alphaDo(S.sp, () => gpencil(loopPts(sxh, 884, rx, 11, 0.05), { w: 2.6, key: 'c5shd', a: 0.6 }));
  }
  // --- houses, ground, thermometer
  c5_houses(ev(0.35, 1.1));
  if (TT > 0.9) alphaDo(ev(0.9, 0.4), () => thermo(700, 860, 240, 0.55 + 0.32 * EZ.o2(seg(TT, 1.1, 2.6)) + 0.02 * Math.sin(TT * 3)));
  c5_lab('Hà Nội', 300, 936, 48, 1.6, { a: c5_out(t3b, 0.4) });

  // --- calendars (left)
  calClip(() => {
    const slide = EZ.io(seg(TT, VW('v3b', 'tháng') - 0.2, VW('v3b', 'tháng') + 0.6));
    const cx = lerp(430, 620, slide), cy = lerp(360, 350, slide);
    const bounce = 1 + 0.06 * Math.sin(Math.PI * seg(TT, VW('v2', 'tháng'), VW('v2', 'tháng') + 0.5));
    ctx.save(); ctx.translate(cx, cy); ctx.scale(bounce, bounce); ctx.translate(-cx, -cy);
    calendarPage(cx, cy, 0.9, 'Tháng 7', { part: ev(0.2, 1.0), key: 'c5cal7' });
    ctx.restore();
    if (TT > VW('v3b', 'tháng', 2) - 0.2) calendarPage(300, 350, 0.9, 'Tháng 6', { part: ev(VW('v3b', 'tháng', 2) - 0.2, 0.7), key: 'c5cal6' });
    c5_lab('29,2°', 620, 452, 44, VW('v3b', 'nóng'));
    c5_lab('28,9°', 300, 452, 44, VW('v3b', 'sáu') + 0.1);
    c5_lab('hạ chí', 300, 556, 50, VW('v3b', 'hạ'));
  });
  if (eU > 0 && eU < 1) alphaDo(seg(eU, 0, 0.1) * (1 - seg(eU, 0.9, 1)), () => eraserTool(eX + 40, eY, -0.5 + 0.1 * Math.sin(eU * 30), 0.95));

  // --- the Sun over Hà Nội (v3d) + the vertical beam
  if (S) {
    if (S.u > 0.98) beam([430, S.sy + 50], [430, 655], 22, { part: ev(VW('v3d', 'đỉnh') + 0.1, 0.4), key: 'c5zb', a: 0.6 });
    drawSun(S.sx, S.sy, 50, { part: S.sp, key: 'c5sun2' });
    c5_lab('cuối 5', 250, 300, 52, VW('v3d', 'cuối'));
    c5_lab('giữa 7', 612, 300, 52, VW('v3d', 'giữa'));
  }

  // --- the hero
  const tHot = t2, mood = TT > VW('v3d', 'đỉnh') ? 'wow' : TT > t3d ? 'calm' : TT > t3b + 0.3 ? 'puzzled' : TT > VW('v3', 'thắng') ? 'happy' : 'calm';
  let look = [0.3, -0.2];
  if (TT > VW('v2', 'trái') && TT < t3) look = [1, -0.4];
  if (TT > t3b + 0.3 && TT < t3c) look = [0.4, -1];
  if (TT > t3c && TT < t3d) look = [1, 0];
  if (TT > t3d + 1.2) look = [0, -1];
  const hk = popS(0.75);
  if (hk > 0) c5_hero(430, 760, 80, { mood, look, sx: hk, sy: hk });
  // sweat (hot July), not while happy / puzzled
  if (TT > 1.6 && (TT < VW('v3', 'thắng') || TT > VW('v3d', 'đỉnh') + 0.4)) { const k = (TT * 0.8) % 1; sweat(500, 700 + c5_bob(), k, 'c5sw1'); sweat(368, 694 + c5_bob(), (k + 0.45) % 1, 'c5sw2'); }
  if (TT > VW('v3b', 'khi')) c5_lab('?', 540, 690, 96, VW('v3b', 'khi'), { col: SK.graph, a: c5_out(t3d - 0.1, 0.4), d: 0.25 });

  // --- the orbit diagram (right) + its close-up marks (v2, v3)
  if (orbA > 0.005) alphaDo(orbA, () => {
    const beamK = ev(VW('v2', 'về') - 0.1, 0.7);
    const G = c5_orbit(ev(0.9, 1.6), { beam: beamK });
    c5_lab('xa nhất', 1670, 604, 52, 2.3, { a: c5_out(VW('v2', 'hơn'), 0.4) });
    alphaDo(zoomLabA, () => {
      // distance: a little farther (≈ 3 %)
      const dk = ev(VW('v2', 'xa') - 0.05, 0.6);
      if (dk > 0) arrow([1312, 552], [1600, 552], { part: dk, key: 'c5dist', w: 4, head: 18 });
      c5_lab('xa hơn 3%', 1456, 612, 36, VW('v2', 'hơn'));
      // the north half leaning toward the Sun
      const nk = ev(VW('v2', 'nửa') - 0.05, 0.6);
      if (nk > 0) { const an = Math.atan2(G.uy, G.ux); gline(arcPts(1670, 470, 70, an - Math.PI / 2 + 0.1, an + Math.PI / 2 - 0.1, 24), { w: 5, key: 'c5nh', part: nk, second: false }); }
      const lk = ev(VW('v2', 'ngả') - 0.05, 0.5);
      if (lk > 0) alphaDo(c5_out(t3 + 0.1, 0.4), () => arrow([1596, 392], [1496, 396], { part: lk, key: 'c5lean', w: 4, bend: [0, -20], head: 18 }));
      const hiT = VW('v2', 'hẳn'), hs = 44, str = 'nghiêng về!', w = letterW(str, hs, 'hand');
      if (TT > hiT) highlight(1652 - w / 2, 1652 + w / 2, 318 - hs * 0.32, hs * 0.85, ev(VW('v2', 'phía', 2), 0.4), { key: 'c5hi' });
      c5_lab(str, 1652, 318, hs, hiT);
      // v3: the near-vertical noon Sun on Hà Nội, and the long lit part of its parallel
      if (TT > t3) {
        const L = G.lat(21), us = (1670 - L.a[0]) / (L.b[0] - L.a[0]), mid = [lerp(L.a[0], L.b[0], us), lerp(L.a[1], L.b[1], us)];
        const pk = ev(VW('v3', 'ngày') - 0.1, 0.6);
        if (pk > 0) { gline([L.a, mid], { w: 8, col: COL.sunD, key: 'c5lat1', part: pk, second: false }); gpencil([mid, L.b], { w: 3, key: 'c5lat2', part: seg(pk, 0.5, 1) }); }
        const hn = earthDot(G, 21, 0.03, { r: 9, key: 'c5hn' });
        const rk = ev(VW('v3', 'nắng') - 0.1, 0.5);
        if (rk > 0) arrow([hn[0] - 150, hn[1]], [hn[0] - 16, hn[1]], { part: rk, key: 'c5ray', w: 5, col: COL.sunD, head: 18 });
        c5_lab('nắng thẳng', 1452, 420, 36, VW('v3', 'đứng'));
        c5_lab('ngày dài', 1670, 604, 40, VW('v3', 'dài') - 0.1);
      }
    });
  });

  // --- v3: the balance (nghiêng beats khoảng cách) + the one red stamp
  const tSc = tDo + 0.25;
  if (TT > tSc && scaleA > 0.005) alphaDo(scaleA, () => {
    const tilt = 0.24 * EZ.back(seg(TT, VW('v3', 'nghiêng'), VW('v3', 'thắng') + 0.2)) + 0.012 * Math.sin(TT * 3.1) * seg(TT, VW('v3', 'thắng'), VW('v3', 'thắng') + 0.5);
    const { Lp, Rp } = c5_scale(1270, 470, tilt, ev(tSc, 0.8));
    const ik = ev(tSc + 0.5, 0.4);
    if (ik > 0) { alphaDo(ik, () => drawEarth(Lp[0], Lp[1] + 78, 40, { tilt: -TILT, key: 'c5se', nLabel: false })); c5_ruler(Rp[0], Rp[1] + 104, ik); }
    c5_lab('nghiêng', Lp[0], Lp[1] + 214, 52, VW('v3', 'nghiêng'));
    c5_lab('khoảng cách', Rp[0], Rp[1] + 206, 50, VW('v3', 'khoảng'));
    const tSt = VW('v3', 'thắng') + 0.05;
    if (TT > tSt) c5_stamp('nghiêng thắng!', 1270, 226, popS(tSt), -0.06);
  });

  // --- v3c: graph and pot (right)
  c5_graph(); c5_pot();
}

// ---------------------------------------------------------------------
//  ACT B — v4 … v7 (after the soft dissolve): Vietnam
// ---------------------------------------------------------------------
const c5_MAP = [1330, 500], c5_MS = 0.95;
function c5_cloud(cx, cy, k, key) {
  const P = []; for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; P.push([cx + 112 * Math.cos(a) * (1 + 0.1 * Math.cos(5 * a)), cy + 50 * Math.sin(a) * (1 + 0.22 * Math.cos(5 * a + 0.4))]); }
  alphaDo(k, () => gfill(P, COL.seaL, { key: key + 'f' }));
  gline(closeP(P), { w: 4, key: key + 'o', part: k });
}
function c5_flower(x, y, k) {   // a peach blossom (graphite / ink)
  if (k <= 0) return;
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * TAU / 5, px = x + Math.cos(a) * 20, py = y + Math.sin(a) * 20;
    gline(loopPts(px, py, 15, 15, 0.08), { w: 3.2, key: 'c5flw' + i, part: seg(k, i * 0.12, i * 0.12 + 0.5), second: false }); }
  if (k > 0.6) { ctx.fillStyle = SK.ink; ctx.beginPath(); ctx.arc(x, y, 6, 0, TAU); ctx.fill(); }
  gpencil([[x - 30, y + 46], [x - 6, y + 22]], { w: 3, key: 'c5flst', part: k });
}
function c5_leaf(x, y, k) {     // a yellowing leaf (pale yellow + graphite)
  if (k <= 0) return;
  const P = [[x - 34, y + 18], [x - 10, y - 18], [x + 30, y - 26], [x + 22, y + 6], [x - 6, y + 26]];
  alphaDo(k, () => gfill(P, '#c98a3a', { key: 'c5lff', a: 0.85 }));
  gline(closeP(P), { w: 3.2, key: 'c5lfo', part: k, second: false });
  gpencil([[x - 40, y + 26], [x + 20, y - 14]], { w: 2.4, key: 'c5lfv', part: k });
}
function c5_snow(x, y, k) {     // a snowflake (grey-blue = cold)
  if (k <= 0) return;
  for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3 + 0.2, dx = Math.cos(a) * 34, dy = Math.sin(a) * 34;
    gline([[x - dx, y - dy], [x + dx, y + dy]], { w: 4, col: COL.sea, key: 'c5sn' + i, part: seg(k, i * 0.2, i * 0.2 + 0.5), second: false, amp: 0.5 });
    for (const s of [-1, 1]) { const ex = x + s * dx * 0.65, ey = y + s * dy * 0.65;
      for (const t of [-1, 1]) gline([[ex, ey], [ex + Math.cos(a + t * 2.4) * s * 12, ey + Math.sin(a + t * 2.4) * s * 12]], { w: 3, col: COL.sea, key: 'c5snb' + i + s + t, part: seg(k, 0.5, 1), second: false, amp: 0.4 }); } }
}
function c5_scarf(x, y, k) {    // a knitted scarf (grey-blue = cold)
  if (k <= 0) return;
  const P = [[x - 44, y - 16], [x + 44, y - 16], [x + 44, y + 4], [x - 44, y + 4]], T = [[x + 18, y + 4], [x + 34, y + 4], [x + 38, y + 46], [x + 20, y + 46]];
  alphaDo(k, () => { gfill(P, COL.sea, { key: 'c5scf' }); gfill(T, COL.sea, { key: 'c5sct' }); });
  gline(closeP(P), { w: 3.2, key: 'c5sco', part: k, second: false }); gline(closeP(T), { w: 3.2, key: 'c5scto', part: k, second: false });
  for (let i = 0; i < 3; i++) gpencil([[x - 30 + i * 20, y - 14], [x - 30 + i * 20, y + 2]], { w: 2, key: 'c5scl' + i, part: k, a: 0.6 });
}
function c5_wavy(Q, part, key) {   // a grey-blue wind stroke with a head
  if (part <= 0) return; gline(Q, { w: 5, col: COL.sea, key, part: seg(part, 0, 0.85), second: false, amp: 0.8 });
  if (part > 0.85) { const e = Q[Q.length - 1], d = Q[Q.length - 3], an = Math.atan2(e[1] - d[1], e[0] - d[0]), k = seg(part, 0.85, 1);
    for (const s of [-1, 1]) gline([e, [e[0] - Math.cos(an + s * 0.5) * 20 * k, e[1] - Math.sin(an + s * 0.5) * 20 * k]], { w: 5, col: COL.sea, key: key + 'h' + s, second: false, amp: 0.5 }); }
}
function c5_bar(x, y, w, frac, part, key) {   // a day/night bar: yellow day, hatched night
  if (part <= 0) return;
  const h = 38, P = sketchBox(x, y, w, h, 8), dx = x + w * frac;
  ctx.save(); gclip(P);
  alphaDo(seg(part, 0.2, 0.7), () => { gfill([[x - 6, y - 6], [dx, y - 6], [dx, y + h + 6], [x - 6, y + h + 6]], COL.lit, { key: key + 'd', off: [0, 0] }); });
  alphaDo(seg(part, 0.5, 1), () => { gfill([[dx, y - 6], [x + w + 6, y - 6], [x + w + 6, y + h + 6], [dx, y + h + 6]], '#3b3530', { key: key + 'n', a: 0.25, off: [0, 0] });
    ghatch(dx, y, x + w, y + h, { ang: -0.7, gap: 10, col: SK.graph, w: 2.2, a: 0.8, key: key + 'h' }); });
  ctx.restore();
  gline(P, { w: 4, key: key + 'o', part: seg(part, 0, 0.5) });
  if (part > 0.5) gline([[dx, y - 4], [dx, y + h + 4]], { w: 3, key: key + 'm', second: false, part: seg(part, 0.5, 0.8) });
}

function c5_actB() {
  sketchPage({ grid: 'dots' }); chTag();
  const t4 = ET('v4'), t5 = ET('v5'), t6 = ET('v6'), t7 = ET('v7');
  // --- the map (right)
  const mp = ev(VW('v4', 'còn') - 0.1, 1.5);
  const M = vnMap(c5_MAP[0], c5_MAP[1], c5_MS, { part: mp });
  if (mp > 0 && mp < 1) pencilTool(...writeEnd(closeP(M.P), mp), -0.6, 0.55);
  if (TT > VW('v4', 'gòn') - 0.05) city(M.SG, 'Sài Gòn', { reveal: ev(VW('v4', 'gòn') - 0.05, 0.4) });
  // the equator (schematic: just below the map) + Sài Gòn's short distance to it
  const eqk = ev(VW('v4', 'đường') - 0.4, 0.9);
  if (eqk > 0) c5_dash([[1000, 900], [1750, 900]], { part: eqk, key: 'c5eq', w: 3.5, a: 0.9, col: SK.ink });
  c5_lab('xích đạo', 1212, 884, 46, VW('v4', 'xích') - 0.1, { align: 'right' });
  const sgk = ev(VW('v4', 'gần') - 0.1, 0.4);
  if (sgk > 0) arrow([M.SG[0], M.SG[1] + 18], [M.SG[0], 892], { part: sgk, key: 'c5sgeq', w: 3.5, head: 14 });

  // --- v5: Sài Gòn's sky (bottom-left panel)
  if (TT > t5) {
    const lk = ev(VW('v5', 'ở') - 0.1, 0.6);
    if (lk > 0) arrowPencil([[M.SG[0] - 26, M.SG[1] + 18], [1180, 880], [1080, 884]], lk, { key: 'c5lead', w: 3 });
    gpencil([[190, 902], [1050, 902]], { w: 3, key: 'c5gnd2', part: ev(t5 + 0.15, 0.6), a: 0.85 });
    // the Sun stays high: a small loop (the year) around a high point
    const sk = ev(VW('v5', 'mặt') - 0.1, 0.6), lc = [560, 640];
    const spos = [lc[0], lc[1] - 14 * EZ.o2(seg(TT, VW('v5', 'lên'), VW('v5', 'cao') + 0.3)) + 3 * Math.sin(TT * 2)];
    if (TT > VW('v5', 'lên')) arrowPencil([[650, 700], [650, 600]], ev(VW('v5', 'lên'), 0.5), { key: 'c5high', w: 3.4 });
    drawSun(spos[0], spos[1], 42, { part: sk, key: 'c5sun3' });
    // day / night bars: nearly equal
    c5_bar(720, 692, 320, 12.75 / 24, ev(VW('v5', 'ngày'), 0.7), 'c5b1');
    c5_lab('12 giờ 45', 720, 674, 44, VW('v5', 'ngày') + 0.2, { align: 'left', a: 1 - seg(TT, 61.0, 61.8) + seg(TT, 67.5, 68.0) });   // off while the camera leans on Hà Nội (it would sit in the caption band)
    c5_bar(720, 806, 320, 11.5 / 24, ev(VW('v5', 'đêm'), 0.7), 'c5b2');
    c5_lab('11 giờ 30', 720, 788, 44, VW('v5', 'đêm') + 0.2, { align: 'left' });
    c5_lab('≈', 1078, 790, 64, VW('v5', 'bằng') - 0.1);
    // the hero, looking up at the high Sun
    const hk = popS(t5 + 0.3);
    if (hk > 0) c5_hero(320, 798, 64, { mood: TT > VW('v7', 'đủ') ? 'happy' : 'calm', look: [0.7, -0.9], sx: hk, sy: hk, ph: 1 });
    if (TT > VW('v7', 'đông', 2)) sparkle(400, 720, 34, seg(TT, VW('v7', 'đông', 2), VW('v7', 'đông', 2) + 0.9), 'c5spk');
  }

  // --- v6: Sài Gòn's climate (top-left panel)
  if (TT > t6) {
    const tk = ev(VW('v6', 'nhiệt') - 0.1, 0.5);
    if (tk > 0) alphaDo(tk, () => thermo(250, 480, 300, 0.64 + 0.025 * Math.sin(TT * 2.3)));
    c5_lab('27–29,5°C', 400, 238, 52, VW('v6', 'hai'), { align: 'left' });
    const dvk = ev(VW('v6', 'chia') - 0.1, 0.6);
    if (dvk > 0) gpencil([[775, 230], [775, 500]], { w: 3, key: 'c5div', part: dvk });
    // rainy season
    const ck = ev(VW('v6', 'mưa') - 0.15, 0.6);
    if (ck > 0) {
      for (let i = 0; i < 5; i++) { const u = ((TT * 1.3 + i * 0.37) % 1), x = 570 + i * 34, y = 385 + u * 50;
        alphaDo(ck * Math.sin(Math.PI * u), () => gline([[x, y], [x - 8, y + 26]], { w: 4, col: COL.sea, key: 'c5rn' + i, second: false, amp: 0.4 })); }
      c5_cloud(640, 330, ck, 'c5cl');
    }
    c5_lab('mùa mưa', 640, 488, 50, VW('v6', 'mưa', 2) - 0.1);
    // dry season: a small sun over cracked ground
    const dk = ev(VW('v6', 'mùa', 3) - 0.1, 0.6);
    if (dk > 0) {
      drawSun(905, 300, 38, { part: dk, key: 'c5sun4' });
      gline([[820, 412], [990, 412]], { w: 4, key: 'c5dg', part: dk, second: false });
      gpencil([[860, 412], [872, 428], [864, 444]], { w: 2.4, key: 'c5ck1', part: seg(dk, 0.4, 1) });
      gpencil([[930, 412], [918, 430], [930, 446], [922, 456]], { w: 2.4, key: 'c5ck2', part: seg(dk, 0.5, 1) });
    }
    c5_lab('mùa khô', 905, 488, 50, VW('v6', 'khô') - 0.1);
  }

  // --- v7: Hà Nội — farther from the equator, the cold north-east wind, four seasons
  if (TT > t7) {
    city(M.HN, 'Hà Nội', { reveal: ev(VW('v7', 'hà'), 0.4), align: 'right', dx: -28 });
    const fa = c5_out(VW('v7', 'gió') + 0.3, 0.5);
    const fk = ev(VW('v7', 'xa') - 0.1, 0.7);
    if (fk > 0 && fa > 0) alphaDo(fa, () => { arrow([1530, 890], [1530, 248], { part: fk, key: 'c5far', w: 4, head: 20 }); gpencil([[1490, 230], [1570, 230]], { w: 2.6, key: 'c5fart', part: fk }); });
    c5_lab('xa hơn', 1556, 580, 50, VW('v7', 'hơn') - 0.05, { align: 'left', a: fa });
    // the cold wind (grey-blue) pouring down from the north-east onto Hà Nội
    const wa = c5_out(VW('v7', 'có') - 0.2, 0.5), wk = ev(VW('v7', 'gió') - 0.05, 0.9);
    if (wk > 0 && wa > 0) alphaDo(wa, () => {
      [[[1700, 70], [1570, 130], [1420, 205]], [[1745, 130], [1610, 190], [1440, 245]], [[1745, 210], [1620, 250], [1450, 285]]].forEach((P, i) => {
        const Q = []; for (let j = 0; j <= 16; j++) { const u = j / 16, a = P[0], b = P[1], c = P[2];
          const x = (1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], y = (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1];
          Q.push([x, y + 8 * Math.sin(u * 9 - TT * 5 + i)]); }
        c5_wavy(Q, seg(wk, i * 0.15, i * 0.15 + 0.7), 'c5w' + i);
      });
      c5_lab('gió mùa đông bắc', 1560, 370, 46, VW('v7', 'gió') + 0.3, { col: COL.sea });
    });
    // four seasons around Hà Nội
    const tX = VW('v7', 'xuân'), tH = VW('v7', 'hạ'), tT = VW('v7', 'thu'), tD = VW('v7', 'đông', 2);
    c5_flower(1215, 150, ev(tX - 0.15, 0.6)); c5_lab('xuân', 1160, 168, 50, tX, { align: 'right' });
    if (TT > tH - 0.15) drawSun(1520, 152, 30, { part: ev(tH - 0.15, 0.6), key: 'c5sun5' }); c5_lab('hạ', 1580, 170, 50, tH, { align: 'left' });
    c5_leaf(1522, 350, ev(tT - 0.15, 0.6)); c5_lab('thu', 1580, 366, 50, tT, { align: 'left' });
    c5_snow(1150, 335, ev(tD - 0.15, 0.6)); c5_lab('đông', 1102, 351, 50, tD, { align: 'right' });
  }
}

for (const id of ['v1', 'v2', 'v3', 'v3b', 'v3c', 'v3d']) SCENES[id] = c5_actA;
for (const id of ['v4', 'v5', 'v6', 'v7']) SCENES[id] = c5_actB;
