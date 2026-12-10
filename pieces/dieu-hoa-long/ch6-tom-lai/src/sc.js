// =====================================================================
//  CH6 "Bật mấy độ thì đúng?" — ONE page, drawn by ONE function of the global time (c6_page), three acts on it:
//   A (t1–t5)  left: the hero + remote (18°C → 26°C) + a standing fan; right: two power dials (both hit "max"),
//              run-time bars with bolts; then the right half is rubbed out and becomes two graphs (inverter / bật–tắt).
//   B (r1–r3)  the page is rubbed out; three summary boxes: hút nhiệt (cold coil) · xả nhiệt (compressor, hot air) ·
//              điện + nhiệt (a bolt and a heat blob both blown out by a small outdoor unit).
//   C (r4–r5)  soft dissolve to the shared OPENING LAYOUT (exact coordinates from brief.md), zoom on the outdoor unit,
//              heat blobs travel room → pipe → hot air; then everything but the hero is rubbed out and a pencil plane
//              (teaser) climbs in the LEFT half; x > 1100 stays empty for the end screen.
//  Colour: terracotta = hero · orange = heat · grey-blue = cold/air from the cold side · yellow = Sun (+ 1 highlight
//  "≥26°C") · red = the "Không!" (the tag underline is the other red) · the rest graphite / ink.
// =====================================================================
const c6_A = ['t1', 't2', 't3', 't4', 't5'], c6_B = ['r1', 'r2', 'r3'];
// scale-pop a drawing about (x, y)
function c6_pop(x, y, k, fn) { if (k <= 0.001) return; const s = EZ.back(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); alphaDo(clamp(k * 3), fn); ctx.restore(); }
// an eraser rubbing zig-zag over a region during [t0, t1] (it leaves the frame / fades right after).
//  A cream, graphite-hatched eraser (no hot pink: off palette) with a faint graphite smear behind it.
function c6_eraser(t0, t1, xa, xb, y0, y1, zig = 3.5) {
  if (TT < t0 - 0.05 || TT > t1 + 0.35) return;
  const u = seg(TT, t0, t1), x = lerp(xa, xb, u), y = lerp(y0, y1, 0.5 + 0.5 * Math.sin(u * TAU * zig));
  const a = seg(TT, t0 - 0.05, t0 + 0.1) * (1 - seg(TT, t1, t1 + 0.3)), an = -0.45 + 0.15 * Math.sin(u * TAU * zig);
  if (a <= 0) return;
  for (let k = 1; k <= 3; k++) { const v = Math.max(0, u - k * 0.03); smudge(lerp(xa, xb, v), lerp(y0, y1, 0.5 + 0.5 * Math.sin(v * TAU * zig)), 70, 34, 0.05 * a, an); }
  alphaDo(a * 0.9, () => { ctx.save(); ctx.translate(x, y); ctx.rotate(an);
    const P = sketchBox(-75, -38, 150, 76, 16, 0);
    gfill(P, '#efe7d6', { key: 'c6erf', off: [3, 2] }); ctx.save(); gclip(P); ghatch(-75, -38, 75, 38, { ang: 0.9, gap: 11, col: SK.graph, w: 1.8, a: 0.35, key: 'c6erh' }); ctx.restore();
    gpencil(P, { w: 3.5, key: 'c6ero', a: 0.95 }); gpencil([[10, -38], [10, 38]], { w: 2.5, key: 'c6erl', a: 0.7 });
    ctx.restore(); });
}
// a standing fan (graphite), head centre (x, y), r; spin radians; part writes it on
function c6_fan(x, y, r, spin, part) {
  if (part <= 0) return;
  gpencil([[x, y + r], [x, y + r * 3.2]], { w: 6, key: 'c6fp', part: seg(part, 0, 0.4) });
  gline(loopPts(x, y + r * 3.3, r * 0.75, r * 0.16, 0.05), { w: 4, key: 'c6fb', part: seg(part, 0.2, 0.5) });
  alphaDo(seg(part, 0.3, 0.7), () => {
    gfill(loopPts(x, y, r, r, 0), '#fffdf6', { key: 'c6fcf' });
    for (let i = 0; i < 3; i++) { const a = spin + i * TAU / 3, P = [];
      for (let j = 0; j <= 8; j++) { const v = j / 8, aa = a + v * 0.8, rr = r * (0.2 + 0.68 * v); P.push([x + Math.cos(aa) * rr, y + Math.sin(aa) * rr]); }
      for (let j = 8; j >= 0; j--) { const v = j / 8, aa = a + 0.5 + v * 0.7, rr = r * (0.2 + 0.68 * v); P.push([x + Math.cos(aa) * rr, y + Math.sin(aa) * rr]); }
      gfill(P, '#bdb6a8', { key: 'c6fbl' + i, a: 0.9 }); gline(closeP(P), { w: 2.5, key: 'c6fbo' + i, second: false }); }
    gfill(loopPts(x, y, r * 0.14, r * 0.14, 0), SK.ink, { key: 'c6fhub' });
  });
  gline(loopPts(x, y, r, r, 0.06), { w: 4.5, key: 'c6fc', part: seg(part, 0.3, 0.8) });
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + 0.2; gpencil([[x + Math.cos(a) * r, y + Math.sin(a) * r], [x - Math.cos(a) * r, y - Math.sin(a) * r]], { w: 1.8, a: 0.45 * seg(part, 0.6, 1), key: 'c6fg' + i }); }
}
// a power dial: upper half circle, needle u 0..1 (1 = max, hatched zone at the right end)
function c6_dial(cx, cy, r, u, part, key) {
  if (part <= 0) return;
  const A0 = Math.PI, A1 = TAU - 0.35, arc = arcPts(cx, cy, r, Math.PI, TAU, 32);
  gfill([...arc, [cx, cy]], '#fffdf6', { key: key + 'f', a: seg(part, 0.3, 0.7) });
  gpencil(arcPts(cx, cy, r - 18, TAU - 0.6, TAU - 0.08, 10), { w: 14, key: key + 'mz', a: 0.6 * seg(part, 0.6, 1) });
  for (let i = 0; i <= 6; i++) { const a = A0 + i / 6 * Math.PI; gpencil([[cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86], [cx + Math.cos(a) * r, cy + Math.sin(a) * r]], { w: 3, key: key + 'tk' + i, a: 0.8 * seg(part, 0.5, 0.9) }); }
  gline(writeOn(resample([...arc, [cx - r, cy]], false, 10), seg(part, 0, 0.7)) ?? arc, { w: 4.5, key: key + 'o', second: false });
  if (part > 0.7) { const a = lerp(A0, A1, u), k = seg(part, 0.7, 1);
    gline([[cx, cy], [cx + Math.cos(a) * (r - 30) * k, cy + Math.sin(a) * (r - 30) * k]], { w: 6, key: key + 'nd', second: false });
    ctx.fillStyle = SK.ink; ctx.beginPath(); ctx.arc(cx, cy, 11, 0, TAU); ctx.fill(); }
}
// a clock face r with a spinning hand
function c6_clock(x, y, r, ang, key) {
  gfill(loopPts(x, y, r, r, 0), '#fffdf6', { key: key + 'f' }); gline(loopPts(x, y, r, r, 0.06), { w: 4, key: key + 'o' });
  gline([[x, y], [x + Math.cos(ang) * r * 0.72, y + Math.sin(ang) * r * 0.72]], { w: 4, key: key + 'h', second: false });
  gline([[x, y], [x, y - r * 0.45]], { w: 4, key: key + 'm', second: false });
}
// a run-time bar from x0 at row y, length len, written out by part (graphite hatch, ink edge)
function c6_bar(x0, y, len, part, key) {
  if (part <= 0) return; const x1 = x0 + len * part, h = 44, P = sketchBox(x0, y - h / 2, x1 - x0, h, 8, 0);
  gfill(P, '#fffdf6', { key: key + 'f' }); ctx.save(); gclip(P); ghatch(x0, y - h / 2, x1, y + h / 2, { ang: 0.9, gap: 13, col: SK.graph, w: 2, a: 0.55, key: key + 'h' }); ctx.restore();
  gline(P, { w: 4, key: key + 'o', second: false });
}
// a pencil doodle cloud
function c6_cloud(x, y, w, part, key) {
  if (part <= 0) return; const P = [];
  const bumps = [[-0.42, 0.1, 0.26], [-0.18, -0.18, 0.32], [0.16, -0.22, 0.34], [0.42, 0.05, 0.26]];
  for (const [bx, by, br] of bumps) { const n = 10; for (let i = 0; i <= n; i++) { const a = Math.PI + i / n * Math.PI; P.push([x + bx * w + Math.cos(a) * br * w, y + by * w + Math.sin(a) * br * w * 0.9]); } }
  P.push([x + 0.62 * w, y + 0.2 * w], [x - 0.62 * w, y + 0.2 * w], P[0]);
  gfill(P, '#fbf6ea', { key: key + 'f', a: seg(part, 0.5, 1) });
  gpencil(P, { w: 3.5, key: key + 'o', part, a: 0.9 });
}
// a side-view airliner doodle (graphite) centred (x, y), nose right, rotated ang; part writes it on
function c6_plane(x, y, ang, s, part) {
  if (part <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  const body = [[-140, -8], [-120, -22], [90, -22], [128, -14], [142, 0], [128, 12], [90, 18], [-118, 18], [-140, 8]];
  const fin = [[-112, -20], [-138, -78], [-112, -78], [-80, -21]];
  const wing = [[-10, 4], [40, 4], [-20, 62], [-52, 62]];
  const tail = [[-122, 2], [-150, 26], [-130, 26], [-104, 6]];
  gfill(closeP(body), '#fffdf6', { key: 'c6pbf', a: seg(part, 0.4, 0.8) }); gfill(closeP(fin), '#fffdf6', { key: 'c6pff', a: seg(part, 0.4, 0.8) });
  gfill(closeP(wing), '#e7e0d1', { key: 'c6pwf', a: seg(part, 0.5, 0.9) });
  gline(writeOn(resample(closeP(body), false, 8), seg(part, 0, 0.5)) ?? body, { w: 4.5, key: 'c6pb', col: SK.graph, second: false });
  gpencil(closeP(fin), { w: 3.5, key: 'c6pf', part: seg(part, 0.3, 0.6) });
  gpencil(closeP(wing), { w: 3.5, key: 'c6pw', part: seg(part, 0.45, 0.8) });
  gpencil(closeP(tail), { w: 3, key: 'c6pt', part: seg(part, 0.55, 0.85) });
  gpencil([[100, -14], [118, -8], [118, -2], [104, -2]], { w: 3, key: 'c6pc', part: seg(part, 0.6, 0.9) });
  for (let i = 0; i < 5; i++) if (part > 0.7 + i * 0.05) gpencil(loopPts(-80 + i * 34, -6, 7, 7, 0.1), { w: 2.6, key: 'c6pwin' + i });
  ctx.restore();
}

// ---------------------------------------------------------------------
//  ACT A — the remote, the dials, the bars, the graphs
// ---------------------------------------------------------------------
const c6_HERO_A = [520, 650];
function c6_actA() {
  const T = TT, tK = VW('t1', 'không', 2), t26 = VW('t4', 'hai'), tFan = VW('t4', 'quạt');
  // --- the standing fan (t4), blowing cool air on the hero
  c6_fan(250, 545, 64, T * 9, ev(tFan - 0.45, 0.7));
  if (T > tFan) for (let i = 0; i < 2; i++) airArrow([328, 520 + i * 52], [425, 528 + i * 52], { part: ev(tFan + 0.15 + i * 0.12, 0.5), key: 'c6fair' + i, waves: 1, amp: 8, w: 5, head: 16, phase: T * 5 + i });
  // --- the hero: hot and puzzled in t1 (sweat), calm, then happy under the fan
  const [hx, hy] = c6_HERO_A, bob = 3 * Math.sin(T * 2.6);
  const mood = T > tFan + 0.2 ? 'happy' : T > tK - 0.05 && T < tK + 1.4 ? 'wow' : T > 2.0 && T < tK ? 'puzzled' : 'calm';
  const look = T < 5.2 ? [1, 0.2] : T < 13.8 ? [1, -0.6] : T < 19.0 ? [1, 0] : [1, -0.4];
  const draw = 1;   // the page opens with the hero already there (no blank first frames)
  c6_pop(hx, hy, draw, () => hero(hx, hy + bob, 80, { mood, look, legs: true, arms: [null, 0.6] }));
  if (T < tFan) for (let i = 0; i < 2; i++) { const k = ((T * 0.7 + i * 0.5) % 1); if (T < 5.0) sweat(hx - 58 + i * 110, hy - 62, k, 'c6sw' + i); }
  labelAt('?', 470, 528, 84, VW('t1', 'không'), 5.4, { col: SK.graph, d: 0.25 });
  // --- the remote (18°C, then 26°C)
  const rk = 1, rx = 700, ry = 580;
  c6_pop(rx, ry, rk, () => remote(rx, ry, 0.75, T < t26 ? '18°C' : '26°C', { key: 'c6rm' }));
  sparkle(rx, ry - 86, 70, seg(T, 1.0, 1.5), 'c6spk1');
  sparkle(rx, ry - 86, 70, seg(T, t26 - 0.05, t26 + 0.5), 'c6spk2');
  // the red "Không!" (the page's one red mark besides the tag), gone when the advice comes
  labelAt('Không!', 720, 335, 64, tK, 9.7, { col: SK.red, d: 0.3 });
  // "≥26°C" + the page's one highlight
  if (T > t26 + 0.3) { const k = ev(t26 + 0.3, 0.45);
    const w = letterW('≥26°C', 60, 'hand'); highlight(720 - w / 2 - 6, 720 + w / 2 + 6, 744, 40, ev(t26 + 0.9, 0.35), { key: 'c6hl' });
    label('≥26°C', 720, 762, 60, { reveal: k, key: 'c6ge26' }); }
  // --- the right half: dials (t2) and bars (t3), rubbed out at the start of t5
  const wipe = 1 - seg(T, 13.85, 14.75);   // rubbed out as the advice starts (t4): no half-cut dials/bars on the left shot
  if (wipe > 0) alphaDo(wipe, () => {
    const tUp = VW('t2', 'máy'), tMax = VW('t2', 'tối'), u = EZ.io(seg(T, tUp, tMax + 0.2)) * 0.98 + (T > tMax ? 0.015 * Math.sin(T * 14) : 0);
    [[1110, '18°C'], [1530, '26°C']].forEach(([cx, s], i) => {
      c6_dial(cx, 440, 150, u, ev(5.1 + i * 0.35, 0.9), 'c6d' + i);
      labelAt(s, cx, 525, 54, 5.7 + i * 0.35, null, { d: 0.35 });
      labelAt('max', cx + 178, 372, 44, tMax, null, { d: 0.3 });
    });
    labelAt('=', 1320, 432, 64, VW('t2', 'đa'), null, { d: 0.2 });
    // t3: run time (bars + clocks) and electricity (bolts)
    const tRun = VW('t3', 'chạy'), tLong = VW('t3', 'hơn'), tPow = VW('t3', 'tốn');
    [[690, 600, 4, '18°C'], [835, 300, 2, '26°C']].forEach(([y, len, nb, s], i) => {
      if (T < 10.0) return;
      labelAt(s, 1012, y + 16, 50, 10.1 + i * 0.25, null, { d: 0.3 });
      const p = clamp(seg(T, tRun - 0.5, tLong + 0.4) * (600 / len));
      c6_bar(1090, y, len, p, 'c6bar' + i);
      if (T > tRun - 0.5) c6_clock(1090 + len * p + 44, y, 34, (T < tLong + 0.4 * (len / 600) + 0.6 ? T * 7 : 0) - Math.PI / 2 + i, 'c6clk' + i);
      for (let b = 0; b < nb; b++) c6_pop(1150 + b * 140, y - 64, ev(tPow + b * 0.16 + i * 0.1, 0.3), () => bolt(1150 + b * 140, y - 64, 26, { key: 'c6bo' + i + b }));
    });
  });
  c6_eraser(13.8, 14.75, 960, 1720, 300, 860, 4);
  // --- t5: two graphs where the dials were
  if (T > 20.3) {
    const tInv = VW('t5', 'khéo'), tNear = VW('t5', 'gần'), tSlow = VW('t5', 'máy'), tLai = VE('t5', 'lại'), tChu = VW('t5', 'chứ');
    labelAt('inverter', 1070, 292, 58, tInv, null, { align: 'left', d: 0.4 });
    arrow([1060, 525], [1060, 325], { part: ev(tInv + 0.3, 0.5), key: 'c6ax1y', head: 18 });
    arrow([1050, 520], [1720, 520], { part: ev(tInv + 0.5, 0.6), key: 'c6ax1x', head: 18 });
    const inv = []; for (let i = 0; i <= 40; i++) { const x = 1066 + i * 15.5, v = seg(x, 1066, 1420); inv.push([x, lerp(352, 470, v * v * (3 - 2 * v)) + (x > 1420 ? 4 * Math.sin(x * 0.05) : 0)]); }
    const pInv = 0.45 * seg(T, tNear, tSlow) + 0.55 * seg(T, tSlow, tLai);
    if (pInv > 0) gline(writeOn(inv, pInv) ?? inv, { w: 8, key: 'c6inv', second: false });
    labelAt('bật – tắt', 1070, 612, 54, tChu, null, { align: 'left', d: 0.4 });
    arrow([1060, 820], [1060, 640], { part: ev(tInv + 0.4, 0.5), key: 'c6ax2y', head: 18 });
    arrow([1050, 815], [1720, 815], { part: ev(tInv + 0.6, 0.6), key: 'c6ax2x', head: 18 });
    const sq = [[1066, 662]]; let x = 1066, on = true; const st = [190, 70, 80, 70, 80, 70, 80];
    for (const d of st) { x += d; sq.push([x, on ? 662 : 805]); on = !on; sq.push([x, on ? 662 : 805]); } sq.push([1700, sq[sq.length - 1][1]]);
    const pSq = seg(T, tChu + 0.2, VE('t5', 'tục') + 0.2);
    if (pSq > 0) gline(writeOn(resample(sq, false, 8), pSq) ?? sq, { w: 8, key: 'c6sq', second: false });
  }
}

// ---------------------------------------------------------------------
//  ACT B — three summary boxes
// ---------------------------------------------------------------------
const c6_BOX = [[180, 230, 660, 800], [720, 230, 1200, 800], [1260, 230, 1740, 800]];
function c6_actB() {
  const T = TT;
  c6_BOX.forEach(([x0, y0, x1, y1], i) => {
    const p = ev(28.6 + i * 0.4, 0.8); if (p <= 0) return; const P = sketchBox(x0, y0, x1 - x0, y1 - y0, 18);
    gfill(P, '#fbf6ea', { key: 'c6bxf' + i, a: 0.7 * seg(p, 0.4, 1) });
    gpencil(P, { w: 3, key: 'c6bxp' + i, part: seg(p, 0, 0.6), a: 0.7 });
    gline(P, { w: 4.5, key: 'c6bxo' + i, part: seg(p, 0.35, 1) });
    gpencil([[x0 + 30, y0 + 120], [x1 - 30, y0 + 120]], { w: 2.2, key: 'c6bxl' + i, a: 0.45 * seg(p, 0.6, 1) });
  });
  // r1: the one-line summary over the empty boxes (gone as the camera leans into box 1)
  labelAt('không tạo lạnh — bê nhiệt', 960, 178, 56, VW('r1', 'điều'), 31.3, { d: 0.6 });
  // box 1 — in the room: the cold coil, heat blobs drawn into it
  const tIn = VW('r2', 'trong'), tGas = VW('r2', 'gas'), tHut = VW('r2', 'hút');
  coil(420, 575, 300, 180, { rows: 5, state: 'cold', k: ev(tGas, 0.6), part: ev(tIn + 0.2, 1.0), key: 'c6b1c' });
  if (T > tGas + 0.2) for (let k = 0; k < 3; k++) {
    const st = [[235, 765], [610, 770], [615, 405]][k], ph = (((T - tGas - 0.2) / 2.4 + k / 3) % 1);
    const p = [lerp(st[0], 420, EZ.i2(ph)), lerp(st[1], 575, EZ.i2(ph))];
    heatBlob(p[0], p[1], 28 * (1 - 0.6 * seg(ph, 0.75, 1)), { a: seg(ph, 0, 0.12) * (1 - seg(ph, 0.8, 1)) * ev(tGas + 0.2, 0.4), key: 'c6b1h' + k });
  }
  labelAt('hút nhiệt', 420, 318, 56, tHut, null);
  // box 2 — outside: the compressor squeezes, hot air out
  const tOut = VW('r2', 'ngoài'), tEp = VW('r2', 'ép'), tXa = VW('r2', 'xả');
  compressor(880, 585, 0.9, { part: ev(tOut + 0.3, 0.9), squeeze: T > tEp ? 0.5 + 0.5 * Math.sin((T - tEp) * 7) : 0, hot: ev(VW('r2', 'nóng'), 0.5), key: 'c6b2' });
  for (let i = 0; i < 2; i++) airArrow([985, 520 + i * 120], [1165, 505 + i * 150], { hot: true, part: ev(tXa - 0.2 + i * 0.12, 0.6), key: 'c6b2a' + i, waves: 2, amp: 10, w: 6, head: 20, phase: T * 4 + i });
  if (T > tXa + 0.3) for (let k = 0; k < 2; k++) { const ph = ((T - tXa - 0.3) / 1.8 + k * 0.5) % 1;
    heatBlob(lerp(1000, 1150, ph), lerp(520 + k * 120, 505 + k * 150, ph) - 30, 24, { a: seg(ph, 0, 0.15) * (1 - seg(ph, 0.8, 1)), key: 'c6b2h' + k }); }
  labelAt('xả nhiệt', 960, 318, 56, tXa, null);
  // box 3 — the price is electricity; the outdoor unit blows out both
  const tGia = VW('r3', 'cái'), tDien = VW('r3', 'điện'), tCuc = VW('r3', 'cục'), tPha = VW('r3', 'phả');
  outdoorUnit(1390, 585, 0.5, { part: ev(tGia + 0.2, 0.9), spin: T * 5, blow: ev(tPha, 0.6), key: 'c6b3u' });
  // the bolt pops above the unit, then drops into it; a heat blob comes in from the left
  const drop = EZ.i2(seg(T, tDien + 0.5, tCuc + 0.1)), inA = 1 - seg(drop, 0.75, 1);
  if (T < tCuc + 0.2) c6_pop(1390, 430, ev(tDien, 0.3), () => bolt(1390, lerp(430, 560, drop), 46, { a: inA, key: 'c6b3b' }));
  if (T > tDien + 0.4 && T < tCuc + 0.4) { const u = EZ.io(seg(T, tDien + 0.4, tCuc + 0.2)); heatBlob(lerp(1300, 1360, u), lerp(430, 560, u), 30, { a: (1 - seg(u, 0.75, 1)) * ev(tDien + 0.4, 0.2), key: 'c6b3h0' }); }
  labelAt('điện + nhiệt', 1500, 318, 56, tDien + 0.1, null);
  // both ride out on the hot air
  if (T > tPha + 0.3) for (let k = 0; k < 2; k++) { const ph = ((T - tPha - 0.3) / 1.9 + k * 0.5) % 1, a = seg(ph, 0, 0.12) * (1 - seg(ph, 0.8, 1)), x = lerp(1525, 1690, ph);
    if (k === 0) bolt(x, 495, 28, { a, key: 'c6b3rb' }); else heatBlob(x, 675, 26, { a, key: 'c6b3rh' }); }
}

// ---------------------------------------------------------------------
//  ACT C — the shared opening layout (EXACT coordinates, brief.md "Bố cục hình mở đầu"), then the teaser
// ---------------------------------------------------------------------
const c6_PIPE1 = [[860, 326], [1000, 346], [1342, 348], [1342, 466]];   // same as ch1 (c1_PIPE_A / B)
const c6_PIPE2 = [[860, 352], [1000, 372], [1318, 372], [1318, 466]];
const c6_TRIP = [[520, 640], [560, 520], [610, 430], [720, 362], [860, 336], [1000, 346], [1342, 348], [1342, 470], [1430, 590], [1620, 600], [1800, 600]];
// the pencil stool the hero sits on in the opening layout (as ch1: seat y 792, legs to the floor at 860)
function c6_stool() {
  gline([[372, 792], [488, 792]], { w: 5, key: 'c6st', second: false });
  for (const [a, b] of [[[384, 794], [370, 858]], [[476, 794], [490, 858]]]) gline([a, b], { w: 4, key: 'c6stl' + a[0], second: false });
}
function c6_opening() {
  const T = TT;
  roomBox(180, 220, 1060, 860, { key: 'c6room' });
  // the balcony shelf the outdoor unit stands on (graphite bracket on the outer wall)
  gline([[1100, 758], [1596, 758]], { w: 4.5, key: 'c6shelf', second: false });
  gline([[1100, 858], [1236, 760]], { w: 4, key: 'c6brace', second: false });
  pipe(c6_PIPE1, { w: 12, key: 'c6pp1' }); pipe(c6_PIPE2, { w: 12, key: 'c6pp2' });
  indoorUnit(600, 340, 1, { blow: 1, flap: 0.6, key: 'c6iu' });
  outdoorUnit(1420, 600, 0.85, { spin: T * 5, blow: 1, dir: 1, key: 'c6ou' });
  thermo(250, 820, 200, 0.35, { cold: true }); label('mát', 250, 590, 52, { key: 'c6mat', col: COL.coldD });
  drawSun(1640, 230, 62, { key: 'c6sun' });
  thermo(1720, 880, 240, 0.9); label('40°C', 1612, 800, 58, { key: 'c6_40', col: COL.heatD });
}
function c6_actC() {
  const T = TT, wipe = 1 - seg(T, 52.0, 53.3);
  if (wipe > 0) alphaDo(wipe, () => {
    c6_opening();
    // r4: a pencil ring round the outdoor unit; a heat blob in its hot air
    gpencil(loopPts(1420, 600, 250, 200, 0.1), { w: 3.5, key: 'c6ring', part: ev(VW('r4', 'cục'), 0.7), a: 0.85 });
    const tNho = VW('r4', 'nhớ');
    if (T > tNho && T < 48.7) { const ph = ((T - tNho) / 1.5) % 1; heatBlob(lerp(1630, 1790, ph), 598 - 20, 24, { a: seg(ph, 0, 0.15) * (1 - seg(ph, 0.8, 1)) * (1 - seg(T, 48.3, 48.7)), key: 'c6r4h' }); }
    // r4b: the trip room → indoor unit → pipe → hot air, traced as a dashed pencil line, heat blobs along it
    const tBe = VW('r4b', 'bê'), Q = resample(c6_TRIP, false, 12), N = Q.length;
    const pd = ev(tBe - 0.6, 1.4);
    for (let i = 0; i + 1 < N; i += 3) if (i / N < pd) gpencil([Q[i], Q[i + 1]], { w: 3, key: 'c6dash' + i, a: 0.75 });
    const t0 = VW('r4b', 'luồng') + 0.3;
    if (T > t0) for (let k = 0; k < 4; k++) { const s = (T - t0) / 3.4 - k * 0.25; if (s < 0) continue; const u = s % 1;
      const p = pointAt(Q, u); heatBlob(p[0], p[1], 24, { a: seg(u, 0, 0.06) * (1 - seg(u, 0.9, 1)), key: 'c6trip' + k }); }
  });
  c6_eraser(52.0, 53.3, 1720, 260, 240, 860, 3);
  // the hero stays (exact opening spot): happy under the cool air, waves in r4b, then watches the plane
  const tWave = VW('r4b', 'phòng') - 0.4, tWhy = VW('r5', 'vì'), tUp = VW('r5', 'vẫn'), tEnd = VE('r5', 'được');
  const mood = T > tEnd ? 'happy' : T > tUp ? 'wow' : T > tWhy ? 'puzzled' : T > 52.0 ? 'calm' : 'happy';
  const wave = (T > tWave && T < 51.8) || T > tEnd + 0.1;
  const look = T > 52.4 ? [0.8, -0.8] : [0.6, -0.2];
  c6_stool();
  const bob = Math.sin(T * 3) * 0.02;
  hero(430, 700, 80, { mood, look, legs: false, sx: 1 + bob, sy: 1 - bob, arms: [null, wave ? 1.9 + 0.4 * Math.sin(T * 9) : 0.4] });
  // r5 teaser: clouds, a pencil plane (with "tấn" hanging under it) that climbs — all in the LEFT half (x < 1000)
  if (T > 52.8) {
    const tSee = VW('r5', 'xem'), tPlane = VW('r5', 'chiếc'), tHeavy = VW('r5', 'nặng');
    const dr = (T - 53) * 9; c6_cloud(560 - dr, 175, 150, ev(tSee - 0.4, 0.8), 'c6cl1'); c6_cloud(240 - dr * 0.7, 300, 120, ev(tSee, 0.8), 'c6cl2');
    const fly = 0.22 * seg(T, tPlane + 0.6, tUp) + 0.78 * seg(T, tUp, DURATION), px = lerp(300, 820, fly), py = lerp(440, 245, fly), ang = -0.3;
    // the dashed trail behind it
    if (fly > 0.02) for (let i = 0; i < 8; i++) { const u = i / 8 * fly; if (u + 0.04 > fly) break; const a = [lerp(300, 820, u) - 150, lerp(440, 245, u) + 40], b = [lerp(300, 820, u + 0.035) - 150, lerp(440, 245, u + 0.035) + 40]; gpencil([a, b], { w: 3, key: 'c6tr' + i, a: 0.6 }); }
    // the weight hangs under the plane: "tấn", with a gravity arrow; a lift arrow once it climbs
    const wk = ev(tHeavy, 0.35); if (wk > 0) {
      const ax = px - Math.sin(ang) * 20, ay = py + Math.cos(ang) * 20, sw = 0.14 * Math.sin((T - tHeavy) * 3.2), wx = ax + Math.sin(sw) * 108, wy = ay + Math.cos(sw) * 108;
      gpencil([[ax, ay], [wx, wy - 36]], { w: 2.6, key: 'c6wst', a: 0.8, part: wk });
      c6_pop(wx, wy, wk, () => { const P = [[wx - 34, wy - 36], [wx + 34, wy - 36], [wx + 48, wy + 34], [wx - 48, wy + 34]];
        gfill(closeP(P), '#c9c1b2', { key: 'c6wf' }); gpencil(closeP(P), { w: 3.5, key: 'c6wo' }); label('tấn', wx, wy + 16, 44, { key: 'c6tan' }); });
      arrowPencil([[wx, wy + 44], [wx, wy + 130]], ev(tHeavy + 0.3, 0.45), { key: 'c6gdn', w: 4 });
    }
    arrowPencil([[px - 10, py - 46], [px - 10, py - 150]], ev(tUp + 0.6, 0.45), { key: 'c6lift', w: 4 });
    c6_plane(px, py, ang, 1, ev(tPlane - 0.1, 0.9));
    labelAt('máy bay?', 700, 640, 60, tPlane + 0.4, null, { d: 0.45 });
  }
}

// ---------------------------------------------------------------------
//  the page
// ---------------------------------------------------------------------
function c6_page(id) {
  sketchPage({ grid: 'dots' });
  if (c6_A.includes(id)) c6_actA();
  else if (c6_B.includes(id)) {
    const f = 1 - seg(TT, 27.6, 28.6);
    if (f > 0) alphaDo(f, c6_actA);
    c6_eraser(27.55, 28.6, 300, 1650, 260, 860, 3);
    c6_actB();
  } else c6_actC();
  chTag({ now: true });
}
for (const id of IDS) SCENES[id] = () => c6_page(id);
Object.assign(TITLES, {
  t1: 'Hero bấm điều khiển 18°C; chữ đỏ "Không!"',
  t2: 'Hai đồng hồ công suất 18°C / 26°C đều chạm "max"',
  t3: 'Thanh thời gian chạy: 18°C dài hơn, nhiều tia điện hơn',
  t4: 'Điều khiển đổi 26°C ("≥26°C" dạ quang), quạt đứng thổi mát hero',
  t5: 'Gôm nửa phải; đồ thị inverter êm hạ dần vs bật–tắt răng cưa',
  r1: 'Gôm cả trang; ba ô tóm tắt vẽ dần',
  r2: 'Ô 1 dàn lạnh hút hạt nhiệt; ô 2 máy nén ép, gió nóng',
  r3: 'Ô 3: tia điện + hạt nhiệt cùng bay ra khỏi cục nóng',
  r4: 'Hình mở đầu (callback), khoanh và zoom vào cục nóng',
  r4b: 'Hạt nhiệt đi từ phòng theo ống ra gió nóng; hero vẫy tay',
  r5: 'Teaser: máy bay chì bay lên ở nửa trái; nửa phải trống',
});
