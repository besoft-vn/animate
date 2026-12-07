// =====================================================================
//  SCENES — chapter 2 "Ai cũng nghĩ thế" (owned by the chapter agent). ONE page, every era draws the same page
//  from absolute time TT (c2_page), so nothing jumps at a boundary.
//  Page map (world = 1920×1080):
//    left   x 180–580   the room: indoor unit (cool wind) + hero standing on the floor (y 818)
//    middle x 620–1080  m1–m4: two thought bubbles (crossed out in red, rubbed out at m5) → m5–m6: the hill
//                       (foot = the room, low left; top = outside, high right)
//    right  top         m4: two boxes "nóng" (full of heat) / "lạnh" (few) + highlight "thiếu nhiệt"
//    right  bottom      m7: the balcony: outer wall, pipe, outdoor unit blowing hot air, hero grimacing
//  m8: a dashed path from a heat blob in the hot air back over the wall, down the hill, into the room.
// =====================================================================
const C2 = {
  unit: [380, 250, 0.7],                 // indoor unit
  hero0: [380, 700], hr: 80,             // hero home in the room (feet ≈ 814)
  floorY: 818,
  b1: [850, 300, 220, 140], b2: [850, 705, 220, 160],   // thought bubbles cx, cy, rx, ry
  hill: [1060, 450, 560, 815],           // top (right, hot) → foot (left, cold), joins the floor
  boxC: [1300, 215, 205, 180], boxH: [1545, 215, 210, 180],  // "lạnh" box (left), "nóng" box (right)
  wallX: 1150, ou: [1420, 762, 0.68], hb: [1700, 790], hbr: 56,
};
// timing
const C2T = {
  m1: ET('m1'), m2: ET('m2'), m3: ET('m3'), m4: ET('m4'), m5: ET('m5'), m6: ET('m6'), m7: ET('m7'), m8: ET('m8'),
};
// a write-on window: 0 before t0, 1 after t0 + d
const c2_in = (t0, d = 0.5) => ev(t0, d);
// fade out over [t0, t0 + d]
const c2_out = (t0, d = 0.4) => 1 - seg(TT, t0, t0 + d);
// a point on the hill (u 0 = top right, 1 = foot left) and the ground under any x
const c2_hf = (u) => { const [x0, y0, x1, y1] = C2.hill; u = clamp(u); const e = u * u * (3 - 2 * u); return [lerp(x0, x1, u), lerp(y0, y1, e)]; };
const c2_ground = (x) => { const [x0, , x1] = C2.hill; return c2_hf((x0 - x) / (x0 - x1))[1]; };
// a scalloped thought cloud
function c2_cloudPts(cx, cy, rx, ry) {
  const P = []; for (let i = 0; i <= 72; i++) { const a = -2.2 + i / 72 * TAU * 1.03, k = 1 + 0.075 * Math.abs(Math.sin(a * 6)); P.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  return P;
}
function c2_bubble(b, part, key, trail, tpart) {
  const [cx, cy, rx, ry] = b; if (part <= 0 && tpart <= 0) return;
  trail.forEach(([x, y, r], i) => { const k = seg(tpart, i / trail.length, (i + 1) / trail.length); if (k > 0) { gfill(loopPts(x, y, r, r, 0), SK.sheet, { key: key + 'tf' + i, a: k }); gline(loopPts(x, y, r, r, 0.08), { w: 3.5, key: key + 'tr' + i, part: k, second: false }); } });
  if (part <= 0) return;
  const P = c2_cloudPts(cx, cy, rx, ry);
  gfill(P, SK.sheet, { key: key + 'f', a: 0.9 * seg(part, 0.3, 0.8) });
  gline(P, { w: 4.5, key: key + 'o', part: seg(part, 0, 0.8) });
}
// a snowflake (cold colour), six spokes with ticks
function c2_flake(x, y, r, k, key) {
  if (k <= 0) return; const rr = r * EZ.back(k);
  for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3 + 0.2, c = Math.cos(a), s = Math.sin(a);
    gline([[x - c * rr, y - s * rr], [x + c * rr, y + s * rr]], { w: 4, col: COL.coldD, key: key + 's' + i, second: false, amp: 0.5, step: 6 });
    for (const d of [-1, 1]) { const px = x + d * c * rr * 0.6, py = y + d * s * rr * 0.6;
      gline([[px + (-s - d * c) * rr * 0.25, py + (c - d * s) * rr * 0.25], [px, py], [px + (s - d * c) * rr * 0.25, py + (-c - d * s) * rr * 0.25]], { w: 3, col: COL.coldD, key: key + 't' + i + d, second: false, amp: 0.4, step: 5 }); } }
}
// the freezer ("tủ đá") in the first bubble: pencil → ink → cold snowflake
function c2_freezer(x, y, part) {
  if (part <= 0) return; const w = 124, h = 186, x0 = x - w / 2, y0 = y - h / 2;
  const P = sketchBox(x0, y0, w, h, 12);
  gpencil(P, { w: 2.5, key: 'c2fzp', part: seg(part, 0, 0.35), a: 0.8 * (1 - seg(part, 0.6, 0.9)) });
  gfill(P, SK.sheet, { key: 'c2fzf', a: seg(part, 0.3, 0.6) });
  gline(P, { w: 4.5, key: 'c2fzo', part: seg(part, 0.3, 0.7) });
  gline([[x0 + 4, y0 + h * 0.36], [x0 + w - 4, y0 + h * 0.36]], { w: 3.5, key: 'c2fzd', part: seg(part, 0.55, 0.75), second: false });
  gline([[x0 + w - 18, y0 + h * 0.12], [x0 + w - 18, y0 + h * 0.26]], { w: 5, key: 'c2fzh1', part: seg(part, 0.6, 0.8), second: false });
  gline([[x0 + w - 18, y0 + h * 0.46], [x0 + w - 18, y0 + h * 0.64]], { w: 5, key: 'c2fzh2', part: seg(part, 0.6, 0.8), second: false });
  c2_flake(x - 8, y0 + h * 0.67, 30, seg(part, 0.75, 1), 'c2fzfl');
}
// a gas canister (refrigerant bottle) with a grey-blue level 0..1, tick marks
function c2_canister(x, y, level, part) {
  if (part <= 0) return; const w = 96, h = 150, x0 = x - w / 2, y0 = y - h / 2;
  const P = sketchBox(x0, y0, w, h, 30);
  gfill(P, SK.sheet, { key: 'c2cnf', a: seg(part, 0.2, 0.5) });
  if (part > 0.5 && level > 0) { ctx.save(); gclip(P); const ly = y0 + h - 8 - level * (h - 26);
    gfill([[x0 - 10, ly], [x0 + w + 10, ly - 4], [x0 + w + 10, y0 + h + 10], [x0 - 10, y0 + h + 10]], COL.cold, { key: 'c2cnl', a: 0.85 * seg(part, 0.5, 0.8) }); ctx.restore(); }
  gline(P, { w: 4.5, key: 'c2cno', part: seg(part, 0, 0.6) });
  gline(sketchBox(x - 18, y0 - 18, 36, 20, 4), { w: 3.5, key: 'c2cnv', part: seg(part, 0.5, 0.8), second: false });
  for (let i = 1; i < 5; i++) gpencil([[x0 + w - 4, y0 + h * i / 5], [x0 + w + 12, y0 + h * i / 5]], { w: 2.2, key: 'c2cnt' + i, a: 0.75 * seg(part, 0.6, 0.9) });
}
// a wall calendar (rings, header, grid)
function c2_calendar(x, y, part) {
  if (part <= 0) return; const w = 136, h = 124, x0 = x - w / 2, y0 = y - h / 2;
  const P = sketchBox(x0, y0, w, h, 8);
  gfill(P, SK.sheet, { key: 'c2clf', a: seg(part, 0.2, 0.5) });
  gline(P, { w: 4, key: 'c2clo', part: seg(part, 0, 0.5) });
  gline([[x0 + 4, y0 + 30], [x0 + w - 4, y0 + 30]], { w: 3.5, key: 'c2clh', part: seg(part, 0.4, 0.6), second: false });
  for (let i = 0; i < 2; i++) gline([[x0 + 34 + i * 68, y0 - 12], [x0 + 34 + i * 68, y0 + 12]], { w: 5, key: 'c2clr' + i, part: seg(part, 0.5, 0.7), second: false });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) if (r * 4 + c < 10) gpencil(loopPts(x0 + 24 + c * 30, y0 + 50 + r * 25, 6, 5, 0.1), { w: 2.2, key: 'c2cld' + r + c, a: 0.7 * seg(part, 0.6 + (r * 4 + c) * 0.03, 0.7 + (r * 4 + c) * 0.03) });
}
// a pencil clock with hands (for "vài phút trước": the hands run backward)
function c2_clock(x, y, r, part, back) {
  if (part <= 0) return;
  gfill(loopPts(x, y, r, r, 0), SK.sheet, { key: 'c2ckf', a: seg(part, 0.3, 0.6) });
  gline(loopPts(x, y, r, r, 0.08), { w: 4, key: 'c2cko', part: seg(part, 0, 0.6) });
  if (part < 0.6) return;
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; gpencil([[x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78], [x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92]], { w: 2.5, key: 'c2ckt' + i }); }
  const am = -Math.PI / 2 - back * TAU * 1.5, ah = -Math.PI / 2 + 0.9 - back * TAU * 0.12;
  gline([[x, y], [x + Math.cos(am) * r * 0.72, y + Math.sin(am) * r * 0.72]], { w: 4, key: 'c2ckm', second: false, amp: 0.4, step: 6 });
  gline([[x, y], [x + Math.cos(ah) * r * 0.45, y + Math.sin(ah) * r * 0.45]], { w: 5, key: 'c2ckh', second: false, amp: 0.4, step: 6 });
}
// a dashed graphite path, written on with part
function c2_dashed(P, part, key, o = {}) {
  if (part <= 0) return; const Q = resample(P, false, 6), n = Q.length, upto = Math.floor(n * clamp(part)), dash = o.dash ?? 6, gap = o.gap ?? 4;
  for (let i = 0; i < upto; i += dash + gap) { const S = Q.slice(i, Math.min(upto, i + dash + 1)); if (S.length > 1) gline(S, { w: o.w ?? 4.5, col: o.col ?? SK.graph, key: key + i, second: false, amp: 0.5, step: 6 }); }
  if (part >= 0.97) { const e = Q[n - 1], d = Q[n - 4], an = Math.atan2(e[1] - d[1], e[0] - d[0]), k = seg(part, 0.97, 1);
    for (const s of [-1, 1]) gline([e, [e[0] - Math.cos(an + s * 0.5) * 24 * k, e[1] - Math.sin(an + s * 0.5) * 24 * k]], { w: o.w ?? 4.5, col: o.col ?? SK.graph, key: key + 'h' + s, second: false }); }
}
// a dashed pencil circle (a "missing" heat blob)
function c2_ghost(x, y, r, a, key) { if (a <= 0) return; alphaDo(a, () => { for (let i = 0; i < 8; i++) { const a0 = i / 8 * TAU; gpencil(arcPts(x, y, r, a0, a0 + TAU / 14, 5), { w: 2.6, key: key + i, amp: 0.4 }); } }); }

// ---------------------------------------------------------------------
//  THE HERO through the chapter: position, size, pose from TT
// ---------------------------------------------------------------------
function c2_blobU() {   // the hill blob's position along the hill (u), or null before it exists
  if (TT < VW('m5', 'chảy') - 0.1) return null;
  const tRoll = VW('m5', 'nóng') + 0.3, u1 = 0.95;
  let u = lerp(0.03, u1, EZ.i2(seg(TT, tRoll, VE('m5', 'lạnh'))));
  const p0 = VW('m6', 'đẩy') + 0.2, p1 = VE('m6', 'dốc');
  if (TT > p0) { const k = seg(TT, p0, p1); u = lerp(u1, 0.5, EZ.io(k)) + 0.03 * Math.sin(k * Math.PI * 5) * Math.sin(Math.PI * k); }
  if (TT > C2T.m7 + 0.15) u = lerp(0.5, u1, EZ.i2(seg(TT, C2T.m7 + 0.15, C2T.m7 + 0.9)));
  return u;
}
const c2_blobP = (u, r = 24) => { const p = c2_hf(u); return [p[0], p[1] - r - 2]; };
function c2_heroState() {
  const [hx, hy] = C2.hero0, r0 = C2.hr, t6 = C2T.m6, p0 = VW('m6', 'đẩy') + 0.2;
  const S = { x: hx, y: hy, r: r0, mood: 'calm', look: [0.6, -0.6], arms: null, legs: true, step: 0, sx: 1, sy: 1, rot: 0, a: 1 };
  // m3: nod, then reach up into the cool wind
  const n0 = C2T.m3 + 0.1, n1 = VW('m3', 'gió');
  if (TT > n0 && TT < n1 + 0.2) { const k = seg(TT, n0, n1); S.sy = 1 - 0.07 * Math.abs(Math.sin(k * Math.PI * 3)); S.look = [0.2, 0.4 * Math.abs(Math.sin(k * Math.PI * 3))]; }
  if (TT > n0) S.mood = 'happy';
  if (TT > n1 - 0.1 && TT < C2T.m4 + 0.6) { const k = EZ.o3(seg(TT, n1 - 0.1, n1 + 0.4)) * (1 - EZ.io(seg(TT, C2T.m4 + 0.1, C2T.m4 + 0.6))); S.arms = [null, lerp(0.1, 1.25, k)]; S.look = [0.5, -1]; }
  // m4: puzzled
  if (TT > VW('m4', 'lạnh') - 0.1) { S.mood = 'puzzled'; S.look = [1, -0.3]; }
  if (TT > C2T.m5) { S.mood = 'calm'; S.look = [1, 0]; }
  // m6: step to the blob at the foot of the hill, then push it uphill
  if (TT > t6 + 0.4) {
    const u = c2_blobU(), r = lerp(r0, 70, seg(TT, t6 + 0.4, p0)), B = c2_blobP(u);
    const tx = B[0] - 24 - 1.38 * r, ty = c2_ground(tx) - 1.42 * r + 4;
    const w = EZ.io(seg(TT, t6 + 0.6, p0 - 0.1));
    S.x = lerp(hx, tx, w); S.y = lerp(hy, ty, w); S.r = r; S.step = (w > 0 && w < 1) ? Math.sin(TT * 14) : 0;
    if (TT > p0 - 0.5) { const sh = [S.x + 0.9 * r, S.y + 0.15 * r], d = [B[0] - 20 - sh[0], B[1] - sh[1]];
      S.arms = [null, Math.atan2(-d[1], d[0])]; S.rot = 0.18 * seg(TT, p0 - 0.5, p0); S.mood = 'puzzled'; S.look = [1, -0.5]; S.step = 0.35 * Math.sin(TT * 9); }
    S.legs = true;
  }
  // m7: off the hill (out of frame as the camera pans), drawn again on the balcony
  if (TT > C2T.m7) {
    S.a = 1 - seg(TT, C2T.m7 + 0.1, C2T.m7 + 0.4);
    if (TT > VW('m7', 'cục') - 0.2) { S.a = 1; S.x = C2.hb[0]; S.y = C2.hb[1]; S.r = C2.hbr; S.arms = null; S.step = 0; S.mood = 'calm'; S.look = [-1, 0]; S.rot = 0;
      const pop = popS(VW('m7', 'cục') - 0.2); S.sx = S.sy = 0.3 + 0.7 * pop;
      if (TT > VW('m7', 'phả')) { const k = seg(TT, VW('m7', 'phả'), VW('m7', 'phả') + 0.5); S.mood = 'puzzled'; S.rot = 0.16 * EZ.o3(k); S.look = [-1, -0.3]; S.arms = [lerp(0, 0.9, EZ.o3(k)), null]; }
      if (TT > C2T.m8 + 0.2) { S.mood = 'calm'; S.arms = null; S.rot = 0.16 * (1 - seg(TT, C2T.m8 + 0.2, C2T.m8 + 0.6)); S.look = [-1, -0.2]; }
      if (TT > VW('m8', 'phòng') - 0.1) S.mood = 'wow'; }
  }
  return S;
}

// ---------------------------------------------------------------------
//  THE PAGE
// ---------------------------------------------------------------------
function c2_page() {
  sketchPage({ grid: 'dots' });
  chTag();
  const T = TT;
  // ---- the room: floor line, indoor unit, cool wind (always on, written on early)
  const [ux, uy, us] = C2.unit;
  gpencil([[180, C2.floorY], [C2.hill[2] + 4, C2.floorY]], { w: 3, key: 'c2floor', part: seg(T, 0.3, 1.0), a: 0.9 });
  indoorUnit(ux, uy, us, { part: seg(T, 0.2, 1.3), flap: 0.7 });
  const windP = seg(T, 1.0, 1.9), windW = 5 + 2 * seg(T, VW('m3', 'gió') - 0.2, VW('m3', 'gió') + 0.3) * (1 - seg(T, C2T.m4, C2T.m4 + 0.6));
  for (let i = -1; i <= 1; i++) airArrow([ux + i * 95, uy + 64], [ux + i * 128, uy + 285], { part: windP, key: 'c2wind' + i, waves: 2, amp: 9, phase: T * 4 + i, w: windW, head: 18 });

  // ---- m1/m2 thought bubbles (crossed in m4, rubbed out at the start of m5)
  const erase0 = C2T.m5 + 0.05, erase1 = C2T.m5 + 1.0, bubA = 1 - seg(T, erase0 + 0.1, erase1);
  if (bubA > 0) alphaDo(bubA, () => {
    const t1 = VW('m1', 'nghĩ'), t2 = C2T.m2 + 0.05;
    c2_bubble(C2.b1, seg(T, t1 + 0.25, t1 + 0.9), 'c2b1', [[470, 585, 11], [522, 540, 15], [585, 490, 20]], seg(T, t1 - 0.1, t1 + 0.35));
    c2_bubble(C2.b2, seg(T, t2 + 0.35, t2 + 1.0), 'c2b2', [[478, 650, 11], [530, 666, 15], [592, 684, 20]], seg(T, t2, t2 + 0.4));
    // bubble 1: the freezer that blows wind + snowflakes; "sinh ra lạnh?"
    const tz = VW('m1', 'tủ'), tg = VW('m1', 'thổi'), ts = VW('m1', 'sinh');
    c2_freezer(760, 300, seg(T, tz - 0.15, tz + 0.8));
    for (let i = 0; i < 2; i++) airArrow([838, 262 + i * 76], [960, 248 + i * 100], { part: seg(T, tg + i * 0.15, tg + 0.6 + i * 0.15), key: 'c2fw' + i, waves: 2, amp: 8, phase: T * 4 + i, w: 5, head: 16 });
    c2_flake(1000, 232, 26, seg(T, ts, ts + 0.3), 'c2sf1');
    c2_flake(1012, 370, 22, seg(T, ts + 0.25, ts + 0.55), 'c2sf2');
    labelAt('sinh ra lạnh?', 850, 498, 50, VW('m1', 'sinh') + 0.1, null, { d: 0.6, key: 'c2l_sinh' });
    // bubble 2: the canister's level drops, a calendar, a refill arrow, the level jumps back
    const tg2 = VW('m2', 'gas'), th = VW('m2', 'hao'), tn = VW('m2', 'năm'), tp = VW('m2', 'nạp');
    let lv = lerp(0.9, 0.18, EZ.io(seg(T, tg2 + 0.4, th + 0.35)));
    lv = lerp(lv, 0.9, EZ.o3(seg(T, tp + 0.1, tp + 0.6)));
    c2_canister(745, 735, lv, seg(T, tg2 - 0.2, tg2 + 0.5));
    labelAt('gas', 745, 625, 46, tg2 + 0.1, null, { d: 0.3, key: 'c2l_gas' });
    c2_calendar(935, 690, seg(T, tn - 0.3, tn + 0.4));
    labelAt('mỗi năm', 930, 808, 46, tn, null, { d: 0.4, key: 'c2l_nam' });
    arrowPencil([[880, 660], [835, 615], [800, 650]], seg(T, tp - 0.3, tp + 0.25), { key: 'c2refill', w: 3.5 });
    // m4: ONE red mark for the page: a big red X over both ideas
    const tx = VW('m4', 'lạnh'), tz2 = VW('m4', 'không');
    gline([[640, 172], [1062, 858]], { w: 10, col: SK.red, key: 'c2x1', part: EZ.o2(seg(T, tx - 0.05, tx + 0.35)), second: false, amp: 1.2 });
    gline([[1062, 176], [644, 852]], { w: 10, col: SK.red, key: 'c2x2', part: EZ.o2(seg(T, tz2, tz2 + 0.35)), second: false, amp: 1.2 });
  });
  // the eraser that rubs the bubbles out (m5 start)
  if (T > erase0 && T < erase1 + 0.2) { const k = seg(T, erase0, erase1), zz = Math.sin(k * Math.PI * 7);
    eraserTool(lerp(700, 1000, k) + zz * 40, lerp(220, 780, k), -0.5 + zz * 0.1, 0.9); }
  // the hero's "?" in m4
  { const tq = VW('m4', 'lạnh'); const qa = seg(T, tq, tq + 0.3) * (1 - seg(T, VW('m4', 'lạnh', 2) - 0.2, VW('m4', 'lạnh', 2) + 0.2));
    if (qa > 0) alphaDo(qa, () => label('?', 500, 602, 64, { key: 'c2q' })); }

  // ---- m4: two boxes: "lạnh" (few heat blobs) and "nóng" (full); highlight "thiếu nhiệt"
  const tb = C2T.m4 + 1.9, tbc = VW('m4', 'lạnh', 2) - 0.3;
  { const [x, y, w, h] = C2.boxH, pk = seg(T, tb, tb + 0.6);
    if (pk > 0) { const P = sketchBox(x, y, w, h, 10); gfill(P, COL.heatL, { key: 'c2bhf', a: 0.35 * seg(pk, 0.4, 1) }); gline(P, { w: 4.5, key: 'c2bho', part: pk });
      labelAt('nóng', x + w / 2, y - 26, 52, tb + 0.3, null, { d: 0.3, key: 'c2l_bh' });
      const pos = [[x + 46, y + 55], [x + 112, y + 48], [x + 172, y + 66], [x + 76, y + 128], [x + 148, y + 134]];
      pos.forEach(([px, py], i) => { const k = popS(tb + 0.5 + i * 0.12); if (k > 0) heatBlob(px + 3 * Math.sin(T * 5 + i * 2), py + 3 * Math.cos(T * 4 + i), 24 * k, { key: 'c2bh' + i }); }); } }
  { const [x, y, w, h] = C2.boxC, pk = seg(T, tbc, tbc + 0.6);
    if (pk > 0) { const P = sketchBox(x, y, w, h, 10); gfill(P, COL.coldL, { key: 'c2bcf', a: 0.5 * seg(pk, 0.4, 1) }); gline(P, { w: 4.5, key: 'c2bco', part: pk });
      labelAt('lạnh', x + w / 2, y - 26, 52, tbc + 0.3, null, { d: 0.3, key: 'c2l_bc' });
      const k = popS(tbc + 0.6); if (k > 0) heatBlob(x + 70 + 2 * Math.sin(T * 2), y + 110, 24 * k, { key: 'c2bc0' });
      c2_ghost(x + 145, y + 70, 24, seg(T, tbc + 0.8, tbc + 1.1), 'c2gh1');
      const tt = VW('m4', 'thiếu'), [x0, x1] = [x + w / 2 - letterW('thiếu nhiệt', 54) / 2, x + w / 2 + letterW('thiếu nhiệt', 54) / 2];
      if (T > tt) highlight(x0, x1, y + h + 54, 42, seg(T, VE('m4', 'nhiệt') - 0.1, VE('m4', 'nhiệt') + 0.35), { key: 'c2hi' });
      labelAt('thiếu nhiệt', x + w / 2, y + h + 68, 54, tt, null, { d: 0.45, key: 'c2l_thieu' }); } }

  // ---- m5/m6: the hill (foot = the room, top = outside)
  const th0 = VW('m5', 'chảy') - 0.5;
  if (T > th0) {
    const [hx0, hy0, hx1, hy1] = C2.hill;
    hill(hx0, hy0, hx1, hy1, { part: seg(T, th0, th0 + 0.8), key: 'c2hill' });
    // top flat (outside) and a pencil ground line at the top
    gpencil([[hx0, hy0], [hx0 + 70, hy0]], { w: 3, key: 'c2hilltop', part: seg(T, th0 + 0.6, th0 + 0.9) });
    // labels: m5 "nóng" (top) / "lạnh" (foot) → m6 "ngoài trời nóng" / "phòng mát"
    const tN = VW('m5', 'nóng'), tL = VW('m5', 'lạnh'), tP = VW('m6', 'phòng'), tO = VW('m6', 'ngoài');
    labelAt('nóng', 1010, 400, 52, tN - 0.1, tO + 0.1, { d: 0.3, key: 'c2l_hn' });
    labelAt('lạnh', 612, 738, 50, tL - 0.1, tP + 0.25, { d: 0.3, key: 'c2l_hl' });
    labelAt('phòng mát', 380, 884, 54, tP + 0.2, null, { d: 0.5, key: 'c2l_pm' });
    labelAt('ngoài trời nóng', 920, 392, 54, tO + 0.1, null, { d: 0.6, key: 'c2l_ntn' });
    // the heat blob rolling down (m5), pushed up (m6), rolling back (m7)
    const u = c2_blobU(); if (u != null) { const k = popS(VW('m5', 'chảy') - 0.1), [bx, by] = c2_blobP(u); heatBlob(bx, by, 24 * k, { key: 'c2hb' }); }
    // "như nước chảy xuống dốc": a water drop runs down beside it, then goes
    const tw = VW('m5', 'nước'), wa = seg(T, tw - 0.1, tw + 0.15) * (1 - seg(T, C2T.m6 + 0.1, C2T.m6 + 0.5));
    if (wa > 0) { const wu = lerp(0.08, 0.84, EZ.i2(seg(T, tw + 0.2, VE('m5', 'dốc')))), [wx, wy] = c2_hf(wu); waterDrop(wx, wy - 26, 22, { key: 'c2wd', a: wa }); }
    // m6: an uphill pencil arrow while it is pushed
    const tA = VW('m6', 'ngoài', 2), aA = 1 - seg(T, C2T.m7, C2T.m7 + 0.3);
    if (T > tA && aA > 0) { const P = []; for (let i = 0; i <= 10; i++) { const p = c2_hf(lerp(0.62, 0.22, i / 10)); P.push([p[0] - 30, p[1] - 80]); } alphaDo(aA, () => arrowPencil(P, seg(T, tA, tA + 0.7), { key: 'c2up', w: 4 })); }
  }

  // ---- m7: the balcony: wall, pipe, outdoor unit blowing hot air, heat blobs in the air
  const tB = C2T.m7 + 0.2, tC = VW('m7', 'cục') - 0.3, tPh = VW('m7', 'phả');
  if (T > tB) {
    const wx = C2.wallX, wall = [[wx, 560], [wx + 36, 560], [wx + 36, 912], [wx, 912]], pk = seg(T, tB, tB + 0.8);
    alphaDo(pk, () => { gfill(wall, COL.wall, { key: 'c2wf' }); ctx.save(); gclip(wall); ghatch(wx, 560, wx + 36, 912, { ang: 0.8, gap: 12, col: SK.graph, w: 2, a: 0.6, key: 'c2wh' }); ctx.restore(); gline(closeP(wall), { w: 4, key: 'c2wo' }); });
    gline([[wx + 36, 908], [1760, 908]], { w: 4, key: 'c2bfloor', part: seg(T, tB + 0.3, tB + 1.0), second: false });
    const [ox, oy, os] = C2.ou, spin = T * 9;
    // the bracket under the unit
    gline([[wx + 36, 892], [ox - 60, oy + 128], [ox - 60, oy + 112]], { w: 4, key: 'c2brk', part: seg(T, tC, tC + 0.5), second: false });
    pipe([[wx + 36, 610], [ox - 90, 610], [ox - 90, oy - 112]], { part: seg(T, tC + 0.2, tC + 0.7), key: 'c2pp', w: 14 });
    outdoorUnit(ox, oy, os, { part: seg(T, tC, tC + 0.9), spin: spin * seg(T, tC + 0.6, tC + 1.2) });
    // hot air out of the front (to the right), short so the hero stands in it
    const ab = seg(T, tPh - 0.1, tPh + 0.5), wR = 286 / 2;
    for (let i = -1; i <= 1; i++) airArrow([ox + wR + 14, oy - 10 + i * 56], [ox + wR + 112, oy - 10 + i * 62], { part: ab, hot: true, key: 'c2ha' + i, waves: 2, amp: 8, phase: T * 5 + i, w: 6, head: 18 });
    // heat blobs carried in the hot air (the top one is the one m8 traces back)
    const ha = VW('m7', 'hầm');
    for (let i = 0; i < 2; i++) { const k = popS(ha + i * 0.25); if (k > 0) heatBlob(1612 + 10 * Math.sin(T * 3 + i * 2), 690 + i * 120 + 6 * Math.cos(T * 4 + i), 22 * k, { key: 'c2ab' + i }); }
    // hero's wave-off: two sweat drops while the hot air hits him
    if (T > tPh + 0.3 && T < C2T.m8 + 0.5) for (let i = 0; i < 2; i++) sweat(C2.hb[0] + 30 + i * 18, C2.hb[1] - 60 + i * 10, ((T - tPh) * 1.3 + i * 0.5) % 1, 'c2sw7' + i);
  }

  // ---- m8: the dashed path from the heat blob in the hot air back into the room; a clock runs backward
  const tc = VW('m8', 'cái'), tv = VW('m8', 'vài'), tcon = VW('m8', 'còn'), tph = VW('m8', 'phòng');
  if (T > tc) {
    gpencil(loopPts(1612, 690, 44, 44, 0.12), { w: 3.5, key: 'c2circ', part: seg(T, tc, tc + 0.4) });
    const [hx0, hy0] = C2.hill, P = [[1580, 668], [1480, 610], [1400, 598], [1240, 586], [1150, 560], [hx0 + 40, hy0 - 40]];
    for (let i = 1; i <= 12; i++) { const p = c2_hf(i / 12 * 0.96); P.push([p[0] - 26, p[1] - 44]); }
    P.push([520, 690], [440, 650]);
    c2_dashed(P, EZ.io(seg(T, tv - 0.1, tph + 0.2)), 'c2dash');
    const ka = popS(tph + 0.2); if (ka > 0) { alphaDo(0.9, () => heatBlob(395, 640, 24 * ka, { key: 'c2gb', a: 0.75 })); }
    c2_clock(770, 285, 48, seg(T, tv - 0.15, tv + 0.35), EZ.io(seg(T, tv + 0.2, tcon)));
  }

  // ---- the hero (last, on top)
  const S = c2_heroState(); if (T > 0.5) {
    const k = popS(0.5);
    alphaDo(S.a, () => hero(S.x, S.y, S.r, { mood: S.mood, look: S.look, arms: S.arms, legs: S.legs, step: S.step, sx: S.sx * (0.3 + 0.7 * k), sy: S.sy * (0.3 + 0.7 * k), rot: S.rot }));
    // m6: sweat while pushing
    const p0 = VW('m6', 'đẩy');
    if (T > p0 && T < C2T.m7) for (let i = 0; i < 2; i++) sweat(S.x - S.r * 0.75 + i * 14, S.y - S.r * 0.6 + i * 8, ((T - p0) * 1.4 + i * 0.5) % 1, 'c2sw6' + i);
  }
}
for (const id of IDS) SCENES[id] = c2_page;
Object.assign(TITLES, {
  m1: 'Hero nghĩ: điều hoà = tủ đá thổi gió, "sinh ra lạnh?"',
  m2: 'Bong bóng 2: bình gas vơi dần, lịch "mỗi năm", mũi tên nạp',
  m3: 'Hero gật gù, giơ tay vào gió mát',
  m4: 'Dấu X đỏ trên hai ý; hai ô "nóng" / "lạnh", highlight "thiếu nhiệt"',
  m5: 'Gôm bong bóng; dốc: hạt nhiệt lăn từ "nóng" xuống "lạnh", giọt nước cũng thế',
  m6: 'Nhãn lật: "phòng mát" / "ngoài trời nóng"; hero đẩy hạt nhiệt lên dốc',
  m7: 'Ban công: cục nóng quạt quay, gió cam hầm hập, hero nhăn mặt',
  m8: 'Nét đứt từ hạt nhiệt trong gió nóng về phòng; đồng hồ quay ngược; lùi ra cả trang',
});
