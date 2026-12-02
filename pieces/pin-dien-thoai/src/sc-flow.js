// =====================================================================
//  sc-flow.js — beats 5, 6, 7, 9: uphill, discharge, detour, wear (one animation agent owns this file)
//  uphill   : ions parked in the graphite; a paper card over the top: a slope (cực dương low → cực âm high), the ion
//             ball pushed up by the charger's yellow bolt on "đẩy bóng lên dốc"; yellow glow at the hilltop +
//             "năng lượng"; the anode gets a soft yellow outline (stored energy). The card shrinks into the anode.
//  discharge: the charger swaps for the mini phone on "Khi bạn dùng máy"; on "lăn xuống dốc" ions 0,1,2 roll back
//             LEFT through the separator into the oxide; a few faint electrons run the wire right → left.
//  detour   : one electron tries the separator → red ✕ on "chặn", bounces back; on "đi vòng qua điện thoại" electrons
//             run the top wire right → left through the phone (which lights up); ions 3,4,5 return meanwhile. Pause: hold.
//  wear     : charge / discharge shuttles + a counter "lần sạc: 1 … 500"; the crust grows; ions 5 and 7 get stuck in
//             it (grey) on "bị kẹt lại"; the capacity bar shrinks on "pin chai dần".
// =====================================================================
const FL_SEPX = (CELL.sepX[0] + CELL.sepX[1]) / 2;                 // 537
const FL_JIG = (i, t = TT) => 3 * Math.sin(t * 2 + i);             // the parked jiggle (shared contract)
const FL_TRAPX = CELL.anX[0] - 14;                                 // where trapped ions stop (in the crust)

// ion radius: squeezes 26 → 22 inside the membrane
const FL_r = (x) => 26 - 4 * clamp(1 - (Math.abs(x - FL_SEPX) - 15) / 40);

// position of ion i along a list of legs [{ t0, t1, A, B, ez }] (holds at the ends); returns [x, y]
function FL_track(t, legs) {
  if (t <= legs[0].t0) return legs[0].A;
  for (let k = 0; k < legs.length; k++) {
    const L = legs[k];
    if (t < L.t1) { if (t < L.t0) return legs[k - 1].B; const e = (L.ez || EZ.io)(seg(t, L.t0, L.t1)); return [lerp(L.A[0], L.B[0], e), lerp(L.A[1], L.B[1], e)]; }
  }
  return legs[legs.length - 1].B;
}

// draw the 8 ions; P[i] = [x, y] (jiggle is added here), o.trap[i] = 0..1
function FL_ions(P, t, o = {}) {
  const order = [1, 2, 3, 4, 5, 6, 7, 0];                          // the hero on top
  for (const i of order) {
    const x = P[i][0], y = P[i][1] + FL_JIG(i, t);
    ion(x, y, { r: FL_r(x), key: 'i' + i, face: i === 0, trapped: o.trap ? o.trap[i] || 0 : 0 });
  }
}

// a label with a paper backing (legible over the diagram) and an ink leader to (px, py)
function FL_label(str, x, y, px, py, o = {}) {
  const sz = o.size ?? 52, fr = clamp(o.frac ?? 1), key = o.key || 'fll' + str;
  if (fr <= 0) return;
  const w = handW(str, sz);
  if (px != null) ink([[o.lx ?? x + w / 2, o.ly ?? y + 12], [px, py]], { w: 2.8, color: 'rgba(58,36,23,0.8)', key: key + 'l', frac: clamp(fr * 1.4), amt: 1 });
  paint(rrectPts(x - 10, y - sz * 0.85, w * fr + 20, sz * 1.15, 10), { fill: '#fbf5e6', key: key + 'bk', w: 2, lineAl: 0.5 * fr, fillAl: 0.92 });
  handText(str, x, y, sz, C.ink, { key, frac: fr });
}

// the soft yellow outline on the graphite block (stored energy); a: 0..1
function FL_anGlow(a) {
  if (a <= 0.01) return;
  const p = a * (0.82 + 0.18 * Math.sin(TT * 3));
  const R = rrectPts(CELL.anX[0] - 12, CELL.y0 - 12, CELL.anX[1] - CELL.anX[0] + 24, CELL.y1 - CELL.y0 + 24, 18);
  ink(R, { closed: true, w: 22, color: `rgba(240,197,90,${0.35 * p})`, key: 'flag1', amt: 1.2 });
  ink(R, { closed: true, w: 8, color: `rgba(240,197,90,${0.75 * p})`, key: 'flag2', amt: 1.2 });
}

// the yellow bolt (charger energy), centred at (x, y), rotated, scale s
function FL_bolt(x, y, rot, s, key) {
  if (s <= 0.01) return;
  const B = [[8, -38], [-22, 6], [-2, 6], [-10, 38], [24, -8], [4, -8]];
  paint(xform(B, x, y, rot, s), { fill: COL.en, key, w: 2.8 });
}

// =====================================================================
//  5 UPHILL — "Dồn ion về đây giống như đẩy bóng lên dốc: năng lượng được cất lại."
// =====================================================================
const FL_HC = { x: 100, y: 386, w: 820, h: 208 };                  // the card
const FL_LOW = 530, FL_TOP = 440, FL_R0 = 300, FL_R1 = 680;        // ground: low flat, ramp x0..x1, high flat
function FL_groundY(x) { return x <= FL_R0 ? FL_LOW : x >= FL_R1 ? FL_TOP : lerp(FL_LOW, FL_TOP, (x - FL_R0) / (FL_R1 - FL_R0)); }
function FL_hillCard(t) {
  const { x, y, w, h } = FL_HC;
  const tDay = VW('uphill', 'đẩy'), tNang = VW('uphill', 'năng');
  paint(rrectPts(x + 8, y + 10, w, h, 16), { fill: 'rgba(58,36,23,0.25)', line: false, key: 'flhcsh', tex: [{ k: 'hatch', a: 0.8, gap: 4, al: 0.5 }] });
  paint(rrectPts(x, y, w, h, 16), { fill: '#fbf5e6', key: 'flhc', w: 4, tex: [{ k: 'pencil', c: '#e8d6b0', al: 0.45, per: 90 }] });
  ctx.save(); trace(rrectPts(x + 3, y + 3, w - 6, h - 6, 14), true); ctx.clip();
  // the hilltop glow (behind the ground and the ball)
  const gl = 0.45 * EZ.o2(seg(t, tDay + 0.6, tDay + 1.1)) + 0.55 * EZ.o2(seg(t, tNang, tNang + 0.8));
  if (gl > 0.01) {
    const gr = 40 + 50 * gl + 4 * Math.sin(t * 4);
    paint(ellipsePts(790, FL_TOP - 26, gr * 1.5, gr, 0, 32), { fill: `rgba(251,231,166,${0.9 * gl})`, line: false, key: 'flhg1' });
    paint(ellipsePts(790, FL_TOP - 26, gr * 0.95, gr * 0.65, 0, 28), { fill: `rgba(240,197,90,${0.75 * gl})`, line: false, key: 'flhg2' });
  }
  // the ground
  const G = [[x + 12, y + h + 4], [x + 12, FL_LOW], [FL_R0, FL_LOW], [FL_R1, FL_TOP], [x + w - 12, FL_TOP], [x + w - 12, y + h + 4]];
  paint(G, { fill: '#e8dfcd', key: 'flgr', w: 4, tex: [{ k: 'hatch', a: -0.8, gap: 9, al: 0.22 }] });
  ctx.restore();
  ink(rrectPts(x, y, w, h, 16), { closed: true, w: 4, key: 'flhcol' });
  const lf = ev(ET('uphill') + 1.35, 0.4);
  handText('cực dương', 126, 578, 50, C.ink, { key: 'flhl1', frac: lf });
  handText('cực âm', 724, 520, 50, C.ink, { key: 'flhl2', frac: ev(ET('uphill') + 1.55, 0.35) });
  // the ion ball: waits at the bottom, pushed up on "đẩy bóng lên dốc"
  const p = EZ.io(seg(t, tDay, tDay + 1.1));
  const bx = lerp(200, 790, p) + (p < 0.01 ? 3 * Math.sin(t * 2.5) : 0);
  const ang = bx > FL_R0 && bx < FL_R1 ? Math.atan2(FL_TOP - FL_LOW, FL_R1 - FL_R0) : 0;
  const by = FL_groundY(bx) - 26 / Math.cos(ang);
  // the bolt pushing it (downhill side), pops in just before the push, shrinks once the top is reached
  const bs = EZ.back(seg(t, tDay - 0.35, tDay - 0.05)) * (1 - EZ.i2(seg(t, tDay + 1.15, tDay + 1.45)));
  FL_bolt(bx - 46 * Math.cos(ang), by - 46 * Math.sin(ang) + 4, ang + 0.15, 0.9 * bs, 'flbolt');
  ion(bx, by, { r: 26, face: true, key: 'flball' });
  // ink arrow under the slope (inside the ground): "goes up this way"
  const af = EZ.o2(seg(t, tDay, tDay + 0.6)) - EZ.i2(seg(t, tDay + 1.3, tDay + 1.6));
  if (af > 0.01) goArrow(352, 572, 640, 500, { frac: af, w: 6, key: 'flhar' });
  // "năng lượng" (top-left, leader to the glow)
  const nf = ev(tDay + 0.4, 0.3);
  if (nf > 0) {
    ink([[365, 436], [700, 424]], { w: 2.8, color: 'rgba(58,36,23,0.8)', key: 'flnll', frac: clamp(nf * 1.3), amt: 1 });
    handText('năng lượng', 126, 452, 52, C.ink, { key: 'flnl', frac: nf });
  }
}

SCENES.uphill = function () {
  const t = TT, t0 = ET('uphill'), t1 = EE('uphill');
  paperSheet('uphill', { ruled: false });
  cell({ labels: 1 });
  FL_anGlow(EZ.io(seg(t, VW('uphill', 'năng') + 0.1, VW('uphill', 'cất') + 0.2)));
  wireDevice({ kind: 'charger' });
  FL_ions(SLOT_AN, t);
  // "Dồn ion về đây": a dashed ink loop around the parked ions (written on, then retracted)
  const lf = EZ.o2(seg(t, VW('uphill', 'dồn'), VW('uphill', 'dồn') + 0.55)) - EZ.i2(seg(t, VW('uphill', 'giống') + 0.1, VW('uphill', 'giống') + 0.45));
  if (lf > 0.01) { ctx.save(); ctx.setLineDash([22, 14]); ink(ellipsePts(825, 902, 165, 290, 0, 60), { closed: true, w: 5, key: 'fldon', frac: lf, amt: 1.2 }); ctx.restore(); }
  // the slope card: pops in on "giống như", shrinks into the anode (stored) before the seam
  const tIn = VW('uphill', 'giống') + 0.1;
  const s = EZ.back(seg(t, tIn, tIn + 0.35)) * (1 - EZ.i3(seg(t, t1 - 0.8, t1 - 0.52)));
  if (s > 0.01) {
    const ox = lerp(510, 825, seg(t, t1 - 0.8, t1 - 0.52)), oy = lerp(490, 700, seg(t, t1 - 0.8, t1 - 0.52));
    ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s); ctx.translate(-510, -490);
    FL_hillCard(t);
    ctx.restore();
  }
  inkTag('như đẩy lên dốc');
};

// =====================================================================
//  6 DISCHARGE — "Khi bạn dùng máy, ion liti lăn xuống dốc, len về cực dương."
// =====================================================================
const FL_dsT = () => VW('discharge', 'lăn');
function FL_dsLegs(i) { const s = FL_dsT() + 0.3 * i; return [{ t0: s, t1: s + 1.6, A: SLOT_AN[i], B: SLOT_CAT[i] }]; }
SCENES.discharge = function () {
  const t = TT, t1 = EE('discharge'), tKhi = VW('discharge', 'khi'), tL = FL_dsT();
  paperSheet('discharge', { ruled: false });
  cell({ labels: 1 });
  FL_anGlow(1 - 0.6 * EZ.io(seg(t, tL, tL + 2.3)));
  // faint electrons on the wire, right → left (u 1 → 0), while the ions roll back
  for (let k = 0; k < 3; k++) {
    const s0 = tL + 0.15 + 0.5 * k, u = 1 - seg(t, s0, s0 + 1.4);
    if (t > s0 && t < s0 + 1.4) { const [ex, ey] = wirePoint(u); electron(ex, ey, { key: 'fle' + k, al: 0.5 * clamp(Math.min(1 - u, u) / 0.05) }); }
  }
  // the charger pops out, the mini phone pops in (dim), and glows a little as the ions move
  const cs = 1 - EZ.i2(seg(t, tKhi, tKhi + 0.2)), ps = EZ.back(seg(t, tKhi + 0.2, tKhi + 0.45));
  if (cs > 0.01) wireDevice({ kind: 'charger', s: cs });
  if (ps > 0.01) wireDevice({ kind: 'phone', s: ps, lit: 0.3 * EZ.io(seg(t, tL, tL + 1.6)) });
  const P = SLOT_AN.map((p, i) => (i < 3 ? FL_track(t, FL_dsLegs(i)) : p));
  FL_ions(P, t);
  // a brief ink arrow, right → left, low in the electrolyte
  const af = EZ.o2(seg(t, tL, tL + 0.5)) - EZ.i2(seg(t, t1 - 0.5, t1 - 0.2));
  if (af > 0.01) goArrow(690, 1162, 390, 1162, { frac: af, w: 7, key: 'flda' });
  inkTag('dùng máy');
};

// =====================================================================
//  7 DETOUR — "Nhưng màng ngăn chặn electron, nên chúng phải đi vòng qua điện thoại."   (pause 36.0–36.75: hold)
// =====================================================================
SCENES.detour = function () {
  const tHold = snap8(VL('detour').t1);                          // the pause: everything holds
  const t = Math.min(TT, tHold);
  const t0 = ET('detour'), tChan = VW('detour', 'chặn'), tEl = VW('detour', 'electron'), tDi = VW('detour', 'đi'), tDt = VW('detour', 'điện');
  paperSheet('detour', { ruled: false });
  cell({ labels: 1 });
  FL_anGlow(0.4 - 0.25 * EZ.io(seg(t, tDi, tDi + 1.4)));
  // electrons running the top wire right → left (u 1 → 0), behind the phone (they pass through it). 3 at a time.
  const T = 1.5;
  for (let k = 0; k < 3; k++) {
    const s0 = tDi + 0.05 + 0.5 * k;
    if (t <= s0) continue;
    const ph = ((t - s0) / T) % 1, u = 1 - ph;
    const [ex, ey] = wirePoint(u);
    electron(ex, ey, { key: 'flw' + k, al: clamp(Math.min(ph, 1 - ph) / 0.05) });
  }
  wireDevice({ kind: 'phone', lit: 0.3 + 0.7 * EZ.io(seg(t, tDi + 0.4, tDt + 0.25)) });
  // ions 3, 4, 5 return while the electrons go round
  const legs = (i, s) => [{ t0: s, t1: s + 0.95, A: SLOT_AN[i], B: SLOT_CAT[i] }];
  const P = SLOT_AN.map((p, i) => (i < 3 ? SLOT_CAT[i] : i === 3 ? FL_track(t, legs(3, tDi + 0.05)) : i === 4 ? FL_track(t, legs(4, tDi + 0.25)) : i === 5 ? FL_track(t, legs(5, tDi + 0.45)) : p));
  FL_ions(P, t);
  // the electron that tries the membrane: leaves the graphite face, bumps the separator on "chặn", bounces back
  const ey = 902, xs = CELL.anX[0] - 8, xHit = CELL.sepX[1] + 21, xBack = 652;
  const tGo = t0 + 0.2;
  let ex;
  if (t < tChan) ex = lerp(xs, xHit, EZ.i2(seg(t, tGo, tChan)));
  else ex = lerp(xHit, xBack, EZ.o2(seg(t, tChan, tChan + 0.5))) + 2.5 * Math.sin((t - tChan) * 3) * seg(t, tChan + 0.5, tChan + 1);
  electron(ex, ey + 2 * Math.sin(t * 2.3), { key: 'flbump', al: clamp((t - tGo) / 0.2) });
  blockX(FL_SEPX, ey, { s: 30, frac: ev(tChan, 0.3), key: 'flbx' });
  FL_label('electron', 560, 800, 650, ey - 22, { frac: ev(tEl, 0.35), lx: 650, ly: 812, key: 'flel' });
  // "đi vòng": an ink arrow over the wire's right half (right → left) + the label under the wire
  const df = ev(tDi - 0.07, 0.3);
  if (df > 0) goArrow(910, 414, 740, 414, { frac: df, w: 6, key: 'fldva' });
  handText('đi vòng', 650, 518, 52, C.ink, { key: 'fldv', frac: df });
  inkTag('electron đi vòng');
};

// =====================================================================
//  9 WEAR — "Mỗi lần sạc xả, vài ion bị kẹt lại, nên pin chai dần theo năm tháng."
// =====================================================================
const FL_TRAP = [5, 7];
function FL_wearLegs(i) {
  const a = VW('wear', 'lần'), st = 0.04 * i;
  const L1 = { t0: a + st, t1: a + 0.7 + st, A: SLOT_AN[i], B: SLOT_CAT[i] };
  const R = { t0: a + 0.75 + st, t1: a + 1.45 + st, A: SLOT_CAT[i], B: SLOT_AN[i] };
  const L2 = FL_TRAP.includes(i)
    ? { t0: a + 1.5 + st, t1: a + 1.95 + st, A: SLOT_AN[i], B: [FL_TRAPX, SLOT_AN[i][1]], ez: EZ.o2 }
    : { t0: a + 1.5 + st, t1: a + 2.2 + st, A: SLOT_AN[i], B: SLOT_CAT[i] };
  return [L1, R, L2];
}
SCENES.wear = function () {
  const t = TT, a = VW('wear', 'lần'), tKet = VW('wear', 'kẹt'), tChai = VW('wear', 'chai'), tPin = VW('wear', 'pin');
  paperSheet('wear', { ruled: false });
  const crust = 0.15 + 0.6 * EZ.io(seg(t, a, a + 2.0)) + 0.25 * EZ.io(seg(t, a + 2.0, a + 3.6));
  cell({ labels: 0, crust: t < a ? 0.15 * seg(t, ET('wear'), a) : crust });
  const P = SLOT_AN.map((p, i) => FL_track(t, FL_wearLegs(i)));
  const trap = []; FL_TRAP.forEach((i) => { trap[i] = EZ.io(seg(t, tKet - 0.15, tKet + 0.35)); });
  FL_ions(P, t, { trap });
  // the counter
  const n = t < a + 0.75 ? 1 : t < a + 1.5 ? 2 : Math.round(2 + 498 * EZ.i2(seg(t, a + 1.5, a + 3.4)));
  handText('lần sạc: ' + n, 120, 572, 60, C.ink, { key: 'flcnt', frac: ev(ET('wear') + 0.15, 0.3) });
  // the capacity bar (yellow = stored energy), shrinks a little on "pin chai dần"
  const bx = 640, by = 528, bw = 220, bh = 50, cap = 1 - 0.25 * EZ.io(seg(t, tPin + 0.1, tChai + 0.8));
  const bf = ev(ET('wear') + 0.3, 0.3);
  if (bf > 0) {
    paint(box(bx + 6, by + 6, (bw - 12) * cap, bh - 12), { fill: COL.en, key: 'flcapf', w: 2 });
    if (cap < 0.99) paint(box(bx + 6 + (bw - 12) * cap, by + 6, (bw - 12) * (1 - cap), bh - 12), { fill: '#b9b2a8', key: 'flcapg', w: 2, tex: [{ k: 'hatch', a: 0.8, gap: 6, al: 0.4 }] });
    ink(rrectPts(bx, by, bw, bh, 8), { closed: true, w: 5, key: 'flcapo', frac: bf });
    paint(box(bx + bw, by + 15, 10, 20), { fill: C.ink, line: false, key: 'flcapn' });
    handText('dung lượng', bx, by - 16, 50, C.ink, { key: 'flcapl', frac: ev(ET('wear') + 0.5, 0.4) });
  }
  FL_label('ion bị kẹt', 372, 1186, FL_TRAPX - 20, 1100, { frac: ev(tKet + 0.1, 0.35), lx: 560, ly: 1150, key: 'flkt' });
  inkTag('pin chai');
};
