// =====================================================================
//  sc-land.js — hook (A, the land: the crust under the hero starts to drift right; a fingernail card "vài cm / năm"),
//  plates (B, the globe: the crust is broken into plates; seams write on, plates creep apart / together; the wedge
//  opens on the hot soft mantle "đá nóng, dẻo"), end (A again: the same land, the house intact; an inset of the fence
//  from above, already offset, starts bending again on "đá lại cong"; the crust drifts on).
//  Colour: terracotta = hero · TAN = left plate/block · SAGE = right plate/block · RED-ORANGE = mantle ·
//  YELLOW = stored strain · graphite = arrows of motion.
//  Globals prefixed l_.
// =====================================================================
// distance covered by a trapezoid velocity profile (0 before a, ramps up a..b, 1 from b to c, ramps down c..d, 0 after)
function l_trap(t, a, b, c, d) {
  const up = (x) => (x <= a ? 0 : x >= b ? (b - a) / 2 + (x - b) : (x - a) ** 2 / (2 * (b - a)));
  let s = up(Math.min(t, c));
  if (t > c) { const tt = Math.min(t, d), dd = d - c; s += (tt - c) - (tt - c) ** 2 / (2 * dd); }
  return s;
}
// a gentle idle bob that dies out by `still`
const l_bob = (t0, still, amp = 5, per = 1.7) => amp * Math.sin(TAU * (TT - t0) / per) * (1 - seg(TT, still - 0.5, still)) * seg(TT, t0, t0 + 0.4);
const l_hop = (t0, d = 0.4) => Math.sin(Math.PI * seg(TT, t0, t0 + d));

// the fingernail card: a fingertip (side view) over a little ruler; the nail's free edge grows by `grow` px
function l_nailCard(a, grow, lk) {
  if (a <= 0.01) return;
  alphaDo(a, () => {
    const C = sketchBox(560, 420, 365, 240, 18);
    gfill(C, SK.sheet, { key: 'l_nc' });
    gline(C, { w: 4, key: 'l_nco', part: clamp(a * 1.2), second: false });
    tapeStrip(742, 422, 120, 0.04, 'l_nct', 34);
    // the ruler
    const Rr = [[600, 548], [895, 548], [895, 586], [600, 586]];
    gfill(Rr, SK.wood, { key: 'l_rlf' });
    gline(closeP(Rr), { w: 3.5, key: 'l_rlo', second: false });
    for (let i = 0; i <= 11; i++) { const x = 615 + i * 25; gline([[x, 548], [x, 548 + (i % 2 ? 11 : 20)]], { w: 2.5, key: 'l_rt' + i, second: false, amp: 0.3, step: 6 }); }
    // the fingertip, pointing right
    const F = [[580, 462], [790, 462], ...arcPts(790, 494, 32, -Math.PI / 2, Math.PI / 2, 12), [580, 526]];
    gfill(F, '#f3d9c4', { key: 'l_fgf' });
    gline(F, { w: 4.5, key: 'l_fgo' });
    gline([[640, 478], [652, 492], [640, 506]], { w: 2.5, key: 'l_fgk', second: false, amp: 0.4, step: 6 });   // a knuckle crease
    // the nail on top of the tip + its free edge (grows)
    const g = grow, N = [[742, 466], [800 + g, 466], [818 + g, 474], [806 + g, 482], [748, 484]];
    gfill(N, SK.sheet, { key: 'l_nf' });
    gline(closeP(N), { w: 3.5, key: 'l_no', second: false, amp: 0.4, step: 6 });
    gline([[800, 467], [804, 482]], { w: 2.5, key: 'l_nl', second: false, amp: 0.3, step: 6, a: 0.7 });       // where the nail leaves the skin
    if (g > 2) gpencil([[806, 452], [806 + g, 452]], { w: 4, key: 'l_ng', a: 0.9, amp: 0.4 });                 // growth tick
    label('vài cm / năm', 745, 632, 56, { reveal: lk, key: 'l_lvc' });
  });
}

// ---------------------------------------------------------------------
//  HOOK — the land. 0–2.2 the hero idles on the grass; on "không hề đứng yên" the crust strata start sliding RIGHT and
//  a big graphite arrow → grows in the crust (same direction); hero looks down, puzzled ("?"). On "nó" a card: a
//  fingertip over a ruler, "vài cm / năm"; on "móng tay" the nail's tip grows and the hero raises its hand to look at
//  its own nail. Everything is still from 6.5 (the land-block circle bridge at 7.0); the card is gone by 6.5.
// ---------------------------------------------------------------------
SCENES.hook = function () {
  sketchPage({ grid: 'plain' });
  const tk = VW('hook', 'không'), th = VW('hook', 'hề'), tn = VW('hook', 'nó'), tt = VW('hook', 'trôi'), tm = VW('hook', 'móng');
  const still = EE('hook') - 0.5;
  const drift = 60 * l_trap(TT, tk, tk + 0.7, still - 0.6, still - 0.05);
  const fl = ev(tt, 0.6) * (1 - seg(TT, still - 0.5, still - 0.05));
  landBlock({ key: 'l_lb', drift, mantle: 1, flow: fl });
  house(HOUSE_LAND[0], GROUND_Y, { key: 'l_hs' });
  // the drift arrow in the crust (graphite = motion), grows on "không hề đứng yên", nudges right while it drifts
  const pul = 9 * Math.sin(TAU * (TT - tk) * 0.9) * seg(TT, tk + 0.8, tk + 1.1) * (1 - seg(TT, still - 0.5, still - 0.05));
  bigArrow(370 + pul, 985, 710 + pul, 985, { col: SK.graphL, w: 52, part: EZ.o2(ev(tk + 0.25, 0.55)), key: 'l_ar' });
  // the hero
  const [bx, by] = HERO_LAND, hop = l_hop(th - 0.05, 0.35);
  const hy = by + l_bob(0, still) - 18 * hop;
  let ra = -0.6;
  if (TT >= tm - 0.25 && TT < still) ra = lerp(-0.6, 1.05, EZ.io(seg(TT, tm - 0.25, tm + 0.05))) * (1 - EZ.io(seg(TT, still - 0.4, still - 0.05))) + -0.6 * EZ.io(seg(TT, still - 0.4, still - 0.05)) + 0.06 * Math.sin(TT * 7);
  const look = TT < tk ? [0.8, -0.1] : TT < tt ? [0.3, 1] : TT < tm - 0.2 ? [0.9, 0.8] : TT < still - 0.3 ? [1, -0.5] : [0.2, 0.2];
  const mood = TT < tk ? 'calm' : TT < tt ? 'puzzled' : TT < tm ? 'wow' : TT < still - 0.3 ? 'happy' : 'calm';
  hero(bx, TT >= still ? by : hy, HR, { key: 'l_hero', look, mood, legs: true, arms: [-0.6, TT >= still ? -0.6 : ra], sx: 1 + 0.05 * hop, sy: 1 - 0.06 * hop });
  // "?" over the hero while it wonders
  const qa = ev(th + 0.1, 0.25) * (1 - seg(TT, tt - 0.1, tt + 0.15));
  alphaDo(qa, () => label('?', bx + 72, by - 92 + 4 * Math.sin(TT * 4), 72, { key: 'l_q' }));
  // the fingernail card (top right), written on "nó", gone by 6.5
  const ca = ev(tn + 0.05, 0.35) * (1 - seg(TT, still - 0.25, still - 0.02));
  l_nailCard(ca, 22 * EZ.io(seg(TT, tm, tm + 0.5)), ev(tn + 0.35, 0.4));
  viTag('Mặt đất đang trôi');
  pageCaption(['Đất dưới chân ta', 'trôi chậm như móng tay'], [[1, 'trôi']], { size: 62 });
};

// ---------------------------------------------------------------------
//  PLATES — the globe. Seams write on on "vỡ" (one plate tinted tan between two seams); the globe turns slowly; on
//  "trôi" three graphite arrows: the left plate moves away (apart at seam 1), the tan plate moves right and the right
//  plate left (together at seam 2). On "chầm chậm" the wedge opens: thin crust over the red-orange mantle,
//  "đá nóng, dẻo". Labels are gone by 12.75; from 12.6 everything is still (seam 2 sits in BR.globeFault.a).
// ---------------------------------------------------------------------
const L_GJ = (j, i) => 0.07 * Math.sin(j * 2.3 + i * 5);
function l_seamPts(i, sp) {   // the same seam geometry as props' globe(): front hemisphere, lat -1.25..1.25 (bottom→top)
  const [gx, gy, gr] = GLOBE, P = [], lon = -0.9 + i * 0.85 + sp;
  for (let j = 0; j <= 14; j++) {
    const lat = -1.25 + j * (2.5 / 14), jag = L_GJ(j, i);
    if (Math.cos(lon + jag) > 0) P.push([gx + gr * Math.sin(lon + jag) * Math.cos(lat), gy - gr * Math.sin(lat)]);
  }
  return P;
}
const l_lonX = (lon, y) => { const [gx, gy, gr] = GLOBE, lat = Math.asin(clamp((gy - y) / gr, -1, 1)); return gx + gr * Math.sin(lon) * Math.cos(lat); };
function l_globe(o) {
  const key = 'l_gl', [gx, gy, gr] = GLOBE, sp = o.spin, sk = o.seams, tk = o.tan, wk = o.wedge;
  const D = loopPts(gx, gy, gr, gr, 0, 0, 64);
  gfill(D, COL.plateBL, { key: key + 'f' });
  // the tan plate between seam 1 and seam 2, closed by short jagged seams at its top and bottom
  const S1 = l_seamPts(1, sp), S2 = l_seamPts(2, sp);
  if (tk > 0.01) {
    gfill([...S1, ...S2.slice().reverse()], COL.plateAL, { key: key + 'tf', a: tk, off: [0, 0] });
    scribbleFill([...S1, ...S2.slice().reverse()], COL.plateA, { key: key + 'ts', gap: 26, w: 4, base: 0, a: 0.35 * tk });
  }
  for (let i = 0; i < 3 && sk > 0.01; i++) {
    const P = l_seamPts(i, sp), k = clamp(sk * 1.6 - i * 0.3);
    if (P.length > 1 && k > 0.01) gline(writeOn(P, k) || P, { w: 5, key: key + 'sm' + i, amp: 0.6 });
  }
  if (tk > 0.01) for (const e of [0, 1]) {
    const a = e ? S1[S1.length - 1] : S1[0], b = e ? S2[S2.length - 1] : S2[0], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (e ? -10 : 10)];
    gline([a, m, b], { w: 5, key: key + 'cap' + e, amp: 0.6, part: tk });
  }
  if (wk > 0.01) {                                                     // the wedge, lower-right quarter (as in props' globe)
    const a0 = 0.05, a1 = 0.05 + 1.35 * EZ.o3(wk);
    const Wd = [[gx, gy], ...arcPts(gx, gy, gr, a0, a1, 20)];
    gfill(Wd, COL.hotL, { key: key + 'wf' });
    scribbleFill(Wd, COL.hot, { key: key + 'ws', gap: 22, w: 6, base: 0.35, a: 0.7 });
    const Cr = [...arcPts(gx, gy, gr, a0, a1, 20), ...arcPts(gx, gy, gr - 26, a1, a0, 20)];
    gfill(Cr, COL.plateAL, { key: key + 'cr' });
    gline(Cr, { w: 3.5, key: key + 'co', closed: true, second: false });
    gline(Wd, { w: 4.5, key: key + 'wo', closed: true });
  }
  gline(loopPts(gx, gy, gr, gr, 0.05), { w: 6, key: key + 'o' });
}
SCENES.plates = function () {
  sketchPage({ grid: 'plain' });
  const e0 = E0, still = EE('plates') - 0.5;
  const tv = VW('plates', 'vỡ'), tm = VW('plates', 'mảng'), tt = VW('plates', 'trôi'), tc = VW('plates', 'chầm'), tl = VW('plates', 'lớp');
  const fz = 1 - seg(TT, still - 0.15, still - 0.02);                 // motion gate: still from 12.75
  const sp = 0.05 - 0.25 * EZ.io(seg(TT, e0 + 0.5, still - 0.15));
  l_globe({ spin: sp, seams: ev(tv, 0.7), tan: ev(tv + 0.45, 0.5), wedge: ev(tc - 0.05, 0.8) });
  // the plates' arrows (graphite): left plate ←, tan plate →, right plate ← (apart at seam 1, together at seam 2)
  const AR = [[-0.45, 690, -1], [0.375, 720, 1], [1.1, 690, -1]];
  AR.forEach(([lon, y, dir], i) => {
    const k = EZ.o2(ev(tt + i * 0.15, 0.45)); if (k <= 0.01) return;
    const x = l_lonX(lon + sp, y), creep = 7 * Math.sin(TAU * (TT - tt) * 0.7) * fz;
    const x0 = x - dir * 48 + dir * creep, x1 = x + dir * 48 + dir * creep;
    bigArrow(x0, y, x1, y, { col: SK.graphL, w: 26, part: k, key: 'l_pa' + i });
  });
  // the hero standing on top of the globe, watching
  const [hx, hy] = [640, 447], hop = l_hop(tv + 0.1, 0.35);
  const look = TT < tv ? [0, 0.5] : TT < tt ? [-0.6, 1] : TT < tc ? [0.2, 1] : [0.8, 1];
  const mood = TT < tv ? 'calm' : TT < tt ? 'wow' : TT < tc + 0.5 ? 'puzzled' : 'calm';
  hero(hx, hy - 16 * hop + l_bob(e0 + 0.5, still, 3, 1.9), 40, { key: 'l_heroB', look, mood, legs: true, arms: [-0.7, -0.7], sx: 1 + 0.05 * hop, sy: 1 - 0.06 * hop });
  // labels: "mảng kiến tạo" (top left → the tan plate), "đá nóng, dẻo" (below right → the mantle in the wedge)
  const la = 1 - seg(TT, still - 0.3, still - 0.05);
  alphaDo(la, () => {
    label('mảng kiến tạo', 225, 500, 54, { reveal: ev(tm + 0.05, 0.4), key: 'l_lmk' });
    arrowPencil([[330, 532], [420, 560], [l_lonX(0.4 + sp, 610) - 20, 600]], ev(tm + 0.35, 0.35), { key: 'l_amk', w: 4 });
    label('đá nóng, dẻo', 720, 1218, 56, { col: COL.hot, reveal: ev(tc + 0.25, 0.4), key: 'l_ldn' });
    arrowPencil([[712, 1175], [700, 1120], [690, 1072]], ev(tc + 0.55, 0.3), { key: 'l_adn', w: 4 });
  });
  viTag('Vỏ Trái Đất');
  pageCaption(['Các mảng vỏ Trái Đất', 'trôi trên đá nóng'], [[0, 'mảng']], { size: 62 });
};

// ---------------------------------------------------------------------
//  END — the land again (as in the hook); the house intact and still at HOUSE_LAND from the first frame. On "các mảng
//  lại trôi" the crust drifts right again (arrow →). Inset (top): the fence from above, ALREADY offset (left half up,
//  right half down); on "đá lại cong" the fault locks again (teeth) and the fence near the fault starts to bend again
//  (the far parts keep moving, left up / right down, the ends at the fault stay put) with a faint yellow strain glow.
// ---------------------------------------------------------------------
function l_fenceInset(a, bend, lk, push) {
  if (a <= 0.01) return;
  const X0 = 134, Y0 = 428, s = 0.8, BX = [120, 415, 780, 238];
  alphaDo(a, () => {
    const C = sketchBox(BX[0], BX[1], BX[2], BX[3], 16);
    gfill(C, SK.sheet, { key: 'l_fic' });
    ctx.save();
    ctx.beginPath(); ctx.rect(X0, Y0, 752, 212); ctx.clip();
    ctx.translate(X0, Y0); ctx.scale(s, s); ctx.translate(-70, -700);
    faultField({ key: 'l_ff', bend, slip: SLIP, locked: lk, push: 0, posts: 1 });
    // the strain glow on the re-bending fence near the fault (yellow = stored energy), multiplied under the ink
    const gk = clamp(bend / 0.45);
    if (gk > 0.02) {
      ctx.save(); ctx.globalCompositeOperation = 'multiply';
      for (const sd of [-1, 1]) {
        const P = []; for (let d = 12; d <= 300; d += 12) { const x = FAULT_X + sd * d; P.push([x, fenceY(x, bend, SLIP)]); }
        gline(P, { w: 30, col: COL.energy, key: 'l_fg' + sd, a: 0.55 * gk, second: false, amp: 0.6 });
      }
      ctx.restore();
    }
    // the blocks keep moving: left ↑ (tan), right ↓ (sage)
    if (push > 0.01) {
      const p = 8 * Math.sin(TAU * TT * 0.6);
      bigArrow(205, 955 - p, 205, 850 - p, { col: COL.plateA, w: 34, part: push, key: 'l_fiL' });
      bigArrow(880, 712 + p, 880, 817 + p, { col: COL.plateB, w: 34, part: push, key: 'l_fiR' });
    }
    ctx.restore();
    gline(C, { w: 4.5, key: 'l_fio', part: clamp(a * 1.3) });
    tapeStrip(510, 418, 130, -0.03, 'l_fit', 34);
  });
}
SCENES.end = function () {
  sketchPage({ grid: 'plain' });
  const e0 = E0, t1 = EE('end');
  const tc = VW('end', 'các'), tt = VW('end', 'trôi'), td = VW('end', 'đá'), tg = VW('end', 'cong'), tmd = VW('end', 'mặt'), tl = VW('end', 'lặng');
  const drift = 34 * l_trap(TT, tt - 0.3, tt + 0.7, 999, 1000);
  landBlock({ key: 'l_lb', drift, mantle: 1, flow: ev(tt, 0.8) });
  house(HOUSE_LAND[0], GROUND_Y, { key: 'l_hs' });
  const pul = 7 * Math.sin(TAU * (TT - tt) * 0.6) * seg(TT, tt + 0.6, tt + 1);
  bigArrow(370 + pul, 985, 710 + pul, 985, { col: SK.graphL, w: 52, part: EZ.o2(ev(tt, 0.6)), key: 'l_ar' });
  // the inset: written on after the bridge settles, offset fence; re-bends from "đá lại cong" to the end
  const bend = 0.42 * (0.35 * EZ.io(seg(TT, tg - 0.35, tg + 0.5)) + 0.65 * seg(TT, tg + 0.5, t1));
  l_fenceInset(ev(e0 + 0.55, 0.45), bend, ev(td, 0.4), EZ.o2(ev(tc, 0.5)));
  // the hero: relieved, looks up at the inset, then down at the ground on "mặt đất dưới chân ta", calm and thoughtful
  const [bx, by] = HERO_LAND, nod = l_hop(tl, 0.5);
  const look = TT < e0 + 0.6 ? [0.8, 0] : TT < tmd ? [0.4, -1] : TT < tl ? [0.3, 1] : [0.1, 0.3 + 0.4 * nod];
  const mood = TT < e0 + 0.6 ? 'calm' : TT < tg ? 'wow' : TT < tmd ? 'puzzled' : 'calm';
  hero(bx, by + l_bob(e0 + 0.6, 999, 5, 1.8) + 6 * nod, HR, { key: 'l_hero', look, mood, legs: true, arms: [-0.6, -0.6], sy: 1 - 0.04 * nod });
  viTag('Vẫn đang tích lực');
  pageCaption(['Mặt đất vẫn lặng lẽ', 'tích lực'], [[1, 'tích lực']], { size: 62 });
};
