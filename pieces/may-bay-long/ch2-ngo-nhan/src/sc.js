// =====================================================================
//  SCENES — chapter 2 "Ai cũng nghĩ thế" (owned by the chapter agent). ONE page: every era draws the same page
//  (c2_page) at the current time; the camera (bridges.js) travels over it.
//  Page map (world = 1920×1080):
//    top-left   (350–1010, 170–640)  thought bubble with a small plane (m1) → the real plane grows out of it (m2):
//                                    graphite thrust arrow forward, green lift arrow up from the wing ("lực nâng" = the highlight)
//    top-right  (1100–1740, 190–620) the textbook page: flat-bottom wing, long/short paths, two air dots (m3–m8),
//                                    red cross (m7, the page's red mark), eraser rubs out the dashed "meeting" ring (m8)
//    bottom-left(160–990, 680–945)   wind tunnel: fan, tilted wing, two smoke lines, smoke pulses (m9)
//    bottom-right                    the hero rests at (1560, 730) from m3 on; the paper plane glides in at (1300, 770) (m10)
//  Colour: terracotta = hero · blue = air · green = lift · graphite = thrust/weight · yellow = 1 highlight · red = tag + 1 cross.
// =====================================================================
TITLES.m1 = 'Hero thinks: a small plane with its engine blowing DOWN and a graphite arrow pushing UP — "động cơ nhấc?"';
TITLES.m2 = 'Bubble pops; the plane grows: graphite thrust arrow forward ("lực đẩy"), green lift arrow up from the wing ("lực nâng", highlighted)';
TITLES.m3 = 'Camera pushes to the wing, then glides right: a textbook page opens; the hero floats over to it';
TITLES.m4 = 'In the book: wing curved on top, flat below; pencil path above "dài", below "ngắn"';
TITLES.m5 = 'Two blue air dots split at the leading edge and meet at the trailing edge in a dashed "meeting" ring';
TITLES.m6 = 'Replay: the top dot runs fast (speed lines); small green arrow "hút lên"; hero nods';
TITLES.m7 = 'Red cross over the book; hero puzzled';
TITLES.m8 = 'Eraser rubs out the meeting ring; the dots run again and do not wait: "?"';
TITLES.m9 = 'Wind tunnel: fan, tilted wing, two smoke lines; smoke pulses — the top puff reaches the trailing edge first, "trên tới trước!"';
TITLES.m10 = 'A big paper plane swoops in and glides, "cánh phẳng"; pull back to the whole page';

const C2 = {
  hero0: [230, 720], heroMid: [1010, 650], heroR: 62, heroRest: [1560, 730],
  pl: [680, 390], s0: 0.45, s1: 0.72,
  bub: [680, 400, 330, 180],
  book: { x: 1100, y: 190, w: 640, h: 430 },
  foil: { le: 1210, c: 460, base: 470 },
  tun: { x0: 160, x1: 990, y0: 680, y1: 945 },
  twing: { x: 560, y: 812, c: 270, aoa: 0.14 },
};
const c2_lab = (str, x, y, size, t0, o = {}) => { if (TT < t0) return; alphaDo(o.a ?? 1, () => label(str, x, y, size, { reveal: ev(t0, o.d ?? 0.45), key: 'c2l' + str, col: o.col, align: o.align })); };
// point at fraction u of a polyline's length
function c2_along(P, u) {
  const Q = resample(P, false, 4), i = Math.min(Q.length - 1, Math.max(0, Math.round(clamp(u) * (Q.length - 1))));
  const j = Math.min(Q.length - 1, i + 1), k = Math.max(0, i - 1);
  return { p: Q[i], an: Math.atan2(Q[j][1] - Q[k][1], Q[j][0] - Q[k][0]) };
}
// a blue air dot (r ≥ 16): filled, ink rim
function c2_dot(x, y, r, key, a = 1) {
  alphaDo(a, () => { const P = loopPts(x, y, r, r, 0, 0, 24); gfill(P, COL.air, { key: key + 'f' }); gline(loopPts(x, y, r, r, 0.08), { w: 3.5, key: key + 'o', second: false }); });
}

// ---------------------------------------------------------------------
//  m1 / m2 — the bubble and the plane
// ---------------------------------------------------------------------
const c2_plS = () => lerp(C2.s0, C2.s1, EZ.io(seg(TT, 3.6, 4.5)));
function c2_bubble() {
  const k = 1, fade = 1 - seg(TT, 3.4, 3.95); if (k <= 0 || fade <= 0) return;
  const [x, y, rx, ry] = C2.bub, pop = 1 + 0.06 * Math.sin(Math.PI * seg(TT, 3.4, 3.95));
  alphaDo(fade, () => { ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop); ctx.translate(-x, -y);
    thoughtBubble(x, y, rx, ry, 300, 650, { key: 'c2tb', part: k }); ctx.restore(); });
}
function c2_plane() {
  const k = ev(0.5, 1.0); if (k <= 0) return;
  const s = c2_plS(), [x, y] = C2.pl;
  const lifted = TT < 4 ? -14 * EZ.io(seg(TT, 2.3, 3.0)) * (1 - seg(TT, 3.4, 3.9)) : 0;      // m1: "lifted" by the engine
  const yy = y + lifted;
  // m1: the engine blows DOWN (graphite wiggles) and a graphite arrow pushes UP — the wrong idea, gone at "Không phải"
  const wrong = seg(TT, 1.6, 1.9) * (1 - seg(TT, 3.4, 3.8));
  if (wrong > 0) alphaDo(wrong, () => {
    const [ex, ey] = planePt(-40, 130, x, yy, s);
    for (let i = 0; i < 3; i++) { const dx = (i - 1) * 16, L = 60 + 14 * Math.sin(TT * 10 + i * 2);
      gpencil([[ex + dx, ey + 4], [ex + dx - 6, ey + L * 0.35], [ex + dx + 6, ey + L * 0.7], [ex + dx, ey + L]], { w: 3, key: 'c2pm' + i, a: 0.85 }); }
    forceArrow(ex + 70, ey + 105, ex + 70, ey + 18, { col: SK.graphL, w: 28, part: ev(2.15, 0.45), key: 'c2up' });
  });
  planeSide(x, yy, s, { gear: 0, part: k, exhaust: seg(TT, 5.4, 5.8), key: 'c2pl' });
  if (TT > 2.4 && TT < 3.9) alphaDo(1 - seg(TT, 3.4, 3.8), () => label('động cơ nhấc?', 860, 650, 52, { reveal: ev(2.4, 0.5), key: 'c2nhac' }));
  // m2: thrust (graphite, FORWARD = left) from under the engine
  if (TT > 5.3) {
    forceArrow(720, 545, 440, 545, { col: SK.graphL, w: 38, part: EZ.o3(ev(5.4, 0.8)), key: 'c2th' });
    c2_lab('lực đẩy', 580, 630, 50, 6.2);
  }
  // m2: LIFT (green) up from the wing — the page's one highlight on "lực nâng"
  if (TT > 7.5) {
    const [wx, wy] = planePt(20, 30, x, y, C2.s1);
    forceArrow(wx, wy, wx, 175, { col: COL.lift, w: 46, part: EZ.o3(ev(7.6, 0.8)), key: 'c2lift' });
    if (TT > 8.1) { const sz = 54, w = letterW('lực nâng', sz, 'hand'), lx = wx + 48; void w;
      highlight(lx, lx + letterW('lực nâng', sz, 'hand'), 190 - sz * 0.28, sz * 0.6, ev(8.5, 0.35), { key: 'c2hi' });
      label('lực nâng', lx, 190, sz, { align: 'left', reveal: ev(8.05, 0.45), key: 'c2ln' }); }
  }
  // m2 "đôi cánh" → m3 "cánh nâng bằng cách nào?": a pencil ring round the wing, then a "?" beside it
  if (TT > 8.9) { const [cx, cy] = planePt(30, 32, x, y, C2.s1);
    gpencil(loopPts(cx, cy, 150, 46, 0.1, 2.6, 60), { w: 3.5, key: 'c2wr', part: ev(8.95, 0.6), a: 0.9 });
    if (TT > 10.5) { const s2 = popS(10.5); alphaDo(Math.min(1, s2), () => label('?', 890, 500, 80 * (0.7 + 0.3 * s2), { key: 'c2wq' })); } }
}

// ---------------------------------------------------------------------
//  m3–m8 — the textbook page
// ---------------------------------------------------------------------
function c2_book() {
  const k = ev(11.9, 1.2); if (k <= 0) return;
  const { x, y, w, h } = C2.book, P = sketchBox(x, y, w, h, 10);
  alphaDo(seg(k, 0.15, 0.5), () => { smudge(x + w / 2 + 14, y + h / 2 + 16, w * 0.52, h * 0.52, 0.1); gfill(P, SK.sheet, { key: 'c2bkf' }); });
  gline(P, { w: 4, key: 'c2bko', part: seg(k, 0, 0.6) });
  gpencil([[x + 28, y + 10], [x + 28, y + h - 10]], { w: 2.6, key: 'c2bkg', part: seg(k, 0.4, 0.8), a: 0.7 });
  gpencil([[x + w - 52, y + h], [x + w, y + h - 46]], { w: 2.4, key: 'c2bkc', part: seg(k, 0.6, 1), a: 0.7 });
  c2_lab('Vật lí', x + 54, y + 62, 44, 12.9, { align: 'left', col: SK.graph });
}
// the textbook wing: flat bottom, humped top (leading edge LEFT)
function c2_bookFoilPts() {
  const { le, c, base } = C2.foil, U = [];
  for (let i = 0; i <= 36; i++) { const t = (1 - Math.cos(Math.PI * i / 36)) / 2;
    const th = 5 * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t ** 3 - 0.1036 * t ** 4);
    U.push([le + t * c, base - th * c * 0.2 * 1.55]); }
  return { top: U, bot: [[le + c, base], [le, base]] };
}
const c2_S = () => [C2.foil.le - 60, C2.foil.base - 6];
const c2_E = () => [C2.foil.le + C2.foil.c + 40, C2.foil.base - 6];
function c2_paths() {
  const { top } = c2_bookFoilPts(), { le, c, base } = C2.foil;
  const up = [c2_S(), ...top.filter((_, i) => i % 2 === 0).map(([px, py]) => [px, py - 42]), c2_E()];
  const lo = [c2_S(), [le, base + 40], [le + c, base + 40], c2_E()];
  return { up, lo };
}
function c2_bookFoil() {
  if (TT < 14.2) return;
  const { top, bot } = c2_bookFoilPts(), all = [...top, ...bot];
  if (TT > 16.0) alphaDo(ev(16.0, 0.5), () => { gfill(all, SK.sheet, { key: 'c2bff' }); litHatch(all, { key: 'c2bfh', gap: 10, a: 0.4 }); });
  gline(top, { w: 5.5, key: 'c2bft', part: ev(14.3, 0.9) });
  gline(bot, { w: 5.5, key: 'c2bfb', part: ev(15.5, 0.5) });
  // m4: the pencil paths, long above, short below
  const { up, lo } = c2_paths();
  gpencil(up, { w: 3, key: 'c2pu', part: ev(16.8, 1.0), a: 0.9 });
  gpencil(lo, { w: 3, key: 'c2pl2', part: ev(17.3, 0.7), a: 0.9 });
  c2_lab('dài', 1440, 300, 52, 17.95);
  c2_lab('ngắn', 1440, 572, 52, 18.3);
}
// where the two dots are (fractions along their paths) as the chapter runs
function c2_dotU() {
  let up = 0, lo = 0, a = 0;
  if (TT >= 19.3 && TT < 24.25) { a = popS(19.3); const u = EZ.io(seg(TT, 20.0, 23.3)); up = lo = u; }
  else if (TT >= 24.25 && TT < 28.1) { a = TT < 24.5 ? popS(24.25) : 1; const u = EZ.io(seg(TT, 24.9, 27.6)); up = lo = u; }
  else if (TT >= 28.1 && TT < 36.6) { a = TT < 28.35 ? popS(28.1) : 1; const u = EZ.io(seg(TT, 28.4, 30.0)); up = lo = u; }
  else if (TT >= 36.6) { a = TT < 36.85 ? popS(36.6) : 1; up = EZ.io(seg(TT, 36.8, 37.5)); lo = EZ.io(seg(TT, 36.8, 38.7)); }
  return { up, lo, a };
}
function c2_bookDots() {
  if (TT < 19.3) return;
  const { up, lo } = c2_paths(), d = c2_dotU(), E = c2_E();
  // m5: the dashed "meeting" ring at the trailing edge (erased in m8)
  const rk = ev(22.1, 0.6), rub = seg(TT, 35.4, 36.4);
  if (rk > 0 && rub < 1) alphaDo(1 - rub, () => { ctx.save(); ctx.setLineDash([10, 9]);
    gpencil(writeOn(loopPts(E[0], E[1], 38, 38, 0.02, -2.2, 48), rk) ?? [], { w: 3.2, key: 'c2ring', a: 0.95 }); ctx.restore(); });
  const A = c2_along(up, d.up), Bp = c2_along(lo, d.lo);
  // speed lines behind the top dot when it runs (m6 and later)
  const running = TT > 24.9 && d.up > 0.03 && d.up < 0.97;
  if (running) for (let i = 0; i < 3; i++) { const ca = Math.cos(A.an), sa = Math.sin(A.an), off = (i - 1) * 11, L = 30 + 12 * (i % 2) + 14 * seg(TT, 26.6, 27.0);
    const bx = A.p[0] - ca * 26 - sa * off, by = A.p[1] - sa * 26 + ca * off;
    gpencil([[bx, by], [bx - ca * L, by - sa * L]], { w: 3, key: 'c2sl' + i, a: 0.85 }); }
  c2_dot(Bp.p[0], Bp.p[1], 17, 'c2db', d.a);
  c2_dot(A.p[0], A.p[1], 17, 'c2da', d.a);
  // the meeting: a little sparkle when they arrive together (m5)
  sparkle(E[0], E[1] - 52, 22, seg(TT, 23.3, 23.9), 'c2spk');
  // m6: the small green "suck up" arrow of the old story
  if (TT > 29.55) { arrow([1545, 395], [1545, 288], { part: ev(29.6, 0.45), col: COL.lift, w: 5, key: 'c2hut', head: 18 }); c2_lab('hút lên', 1645, 268, 46, 29.85); }
  // m8: "?" — the dots do not wait for each other
  if (TT > 37.2) { const s = popS(37.2); alphaDo(Math.min(1, s), () => label('?', E[0] - 10, E[1] - 78, 74 * (0.7 + 0.3 * s), { key: 'c2q' })); }
}
// m7: the red cross over the book (the page's one red mark besides the tag)
function c2_cross() {
  if (TT < 32.4) return;
  const { x, y, w, h } = C2.book;
  gline([[x + 90, y + 110], [x + w - 40, y + h - 30]], { w: 9, col: SK.red, key: 'c2x1', part: ev(32.45, 0.3), amp: 1.5, second: false });
  gline([[x + w - 40, y + 110], [x + 90, y + h - 30]], { w: 9, col: SK.red, key: 'c2x2', part: ev(32.8, 0.3), amp: 1.5, second: false });
}
// m8: the eraser rubs out the meeting ring
function c2_eraser() {
  const t0 = 35.0, t1 = 36.6; if (TT < t0 || TT > t1 + 0.4) return;
  const k = seg(TT, t0, t0 + 0.3) * (1 - seg(TT, t1, t1 + 0.4)), E = c2_E();
  const x = E[0] + 40 * Math.sin((TT - t0) * 14), y = E[1] - 10 + lerp(-60, 0, seg(TT, t0, t0 + 0.4));
  for (let i = 0; i < 4; i++) { if (TT < 35.5 + i * 0.2) continue; const R = RNG('c2cr', i);
    alphaDo(1 - seg(TT, 36.6, 37.2), () => gpencil(loopPts(E[0] - 40 + i * 28 + R.n(6), E[1] + 52 + R.n(8), 7, 4, 0.1), { w: 3, key: 'c2crm' + i, col: SK.graph })); }
  alphaDo(k, () => eraserTool(x + 30, y - 30, -0.4, 0.75));
}

// ---------------------------------------------------------------------
//  m9 — the wind tunnel with smoke pulses
// ---------------------------------------------------------------------
function c2_yAt(P, x) { for (let i = 1; i < P.length; i++) if (P[i][0] >= x) { const a = P[i - 1], b = P[i], u = (x - a[0]) / (b[0] - a[0] || 1); return lerp(a[1], b[1], u); } return P[P.length - 1][1]; }
// x of a smoke puff released at x0 at time tr: the top puff speeds up over the wing, the bottom one slows a little
function c2_puffX(tr, top) {
  const LE = C2.twing.x - C2.twing.c / 2, TE = C2.twing.x + C2.twing.c / 2;
  let x = 300; const dt = 1 / 48;
  for (let t = tr; t < TT; t += dt) {
    const w = clamp((x - (LE - 120)) / 120) * (1 - clamp((x - TE) / 140));
    x += 240 * (top ? 1 + 1.25 * w : 1 - 0.3 * w) * Math.min(dt, TT - t);
  }
  return x;
}
function c2_tunnel() {
  if (TT < 38.3) return;
  Object.assign(WING, C2.twing);
  const { x0, x1, y0, y1 } = C2.tun, k = ev(38.3, 0.9);
  alphaDo(0.14 * k, () => gfill([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], SK.glass, { key: 'c2tg', off: [0, 0] }));
  gline([[x0, y0], [x1, y0]], { w: 5, key: 'c2tt', part: k });
  gline([[x0, y1], [x1, y1]], { w: 5, key: 'c2tb', part: k });
  gpencil([[x0, y0], [x0, y1]], { w: 2.6, key: 'c2tl', part: seg(k, 0.5, 1), a: 0.5 });
  gpencil([[x1, y0], [x1, y1]], { w: 2.6, key: 'c2tr', part: seg(k, 0.5, 1), a: 0.5 });
  // the fan at the inlet: a hub and three turning blades
  const fk = ev(38.7, 0.5);
  if (fk > 0) { const fx = 214, fy = (y0 + y1) / 2, sp = TT * 9;
    gline(loopPts(fx, fy, 56, 56, 0.06), { w: 4, key: 'c2fo', part: fk });
    for (let i = 0; i < 3; i++) { const a = sp + i * TAU / 3, ca = Math.cos(a), sa = Math.sin(a);
      gfill([[fx, fy], [fx + ca * 48 - sa * 14, fy + sa * 48 + ca * 14], [fx + ca * 50 + sa * 10, fy + sa * 50 - ca * 10]], SK.graphL, { key: 'c2fb' + i, a: fk, off: [0, 0] }); }
    gline(loopPts(fx, fy, 9, 9, 0.05), { w: 3.5, key: 'c2fh', part: fk }); }
  // the real (tilted) wing
  if (TT > 39.0) airfoil({ part: ev(39.05, 0.7), key: 'c2tw' });
  // two smoke lines (pale blue), 1 above and 1 below
  const lk = ev(39.7, 0.8), H = [-62, 62];
  const LP = H.map((h) => flowPts(h, { x0: 290, x1: 975, down: 0.5 }));
  if (lk > 0) LP.forEach((P, i) => gline(P, { w: 5, col: COL.airL, key: 'c2sm' + i, part: lk, a: 0.95, amp: 1.2 }));
  // smoke pulses: each pair leaves together; a pencil line joins the pair, slanting as the top puff runs ahead
  for (const tr of [40.45, 41.65, 42.85]) {
    if (TT < tr) continue;
    const xu = c2_puffX(tr, true), xl = c2_puffX(tr, false), fade = 1 - seg(xl, 900, 960), a = Math.min(popS(tr), 1) * fade;
    if (a <= 0.01) continue;
    const pu = [Math.min(xu, 975), c2_yAt(LP[0], Math.min(xu, 975))], pd = [xl, c2_yAt(LP[1], Math.min(xl, 975))];
    alphaDo(a * (1 - seg(xu, 930, 975) * 0.5) * (1 - seg(xl, 860, 920)), () => gpencil([pu, pd], { w: 2.6, key: 'c2pj' + tr, a: 0.8, col: SK.graph }));
    alphaDo(1 - seg(xu, 925, 975), () => c2_dot(pu[0], pu[1], 16, 'c2pu' + tr, a));
    c2_dot(pd[0], pd[1], 16, 'c2pd' + tr, a);
  }
  // the trailing edge marker and the label
  if (TT > 41.8) { const te = foilTE(); gpencil([[te[0], te[1] - 50], [te[0], te[1] + 50]], { w: 3, key: 'c2te', part: ev(41.8, 0.4), a: 0.8 }); }
  c2_lab('trên tới trước!', 800, 726, 50, 42.75);
}

// ---------------------------------------------------------------------
//  m10 — the paper plane
// ---------------------------------------------------------------------
function c2_ppPos(t) {
  const P0 = [2120, 560], P1 = [1760, 500], P2 = [1480, 560], P3 = [1330, 745];
  if (t < 46.9) { const u = EZ.o3(seg(t, 45.6, 46.9)), v = 1 - u;
    const bz = (i) => v * v * v * P0[i] + 3 * v * v * u * P1[i] + 3 * v * u * u * P2[i] + u * u * u * P3[i];
    return [bz(0), bz(1)]; }
  const g = t - 46.9; return [P3[0] - 22 * g, P3[1] + 12 * Math.sin(g * 2.6)];
}
function c2_paper() {
  if (TT < 45.6) return;
  const [x, y] = c2_ppPos(TT), [px, py] = c2_ppPos(TT - 0.08);
  const an = TT < 46.9 ? Math.atan2(y - py, x - px) : Math.atan2(0.3 * (y - py), x - px);
  const fast = 1 - seg(TT, 46.5, 47.0);
  if (fast > 0) for (let i = 0; i < 3; i++) { const ca = Math.cos(an), sa = Math.sin(an), off = (i - 1) * 20;
    gpencil([[x - ca * 120 - sa * off, y - sa * 120 + ca * off], [x - ca * 210 - sa * off, y - sa * 210 + ca * off]], { w: 3, key: 'c2ps' + i, a: 0.8 * fast }); }
  // flying LEFT: mirror the kit plane (its nose is +x), tilt with the path
  ctx.save(); ctx.translate(x, y); ctx.scale(-1, 1); ctx.rotate(Math.PI - an); paperPlane(0, 0, 0, 2.6, 'c2pp'); ctx.restore();
  c2_lab('cánh phẳng', 1290, 905, 52, 46.75);
}

// ---------------------------------------------------------------------
//  the hero
// ---------------------------------------------------------------------
function c2_heroPos(t) {
  // m2: drifts from its m1 corner to under the plane's tail (dips under the thrust label); m3: floats on to the book
  const [ax, ay] = C2.hero0, [mx, my] = C2.heroMid, [bx, by] = C2.heroRest, bob = 6 * Math.sin(t * 2.1);
  if (t < 9.0) { const u = EZ.io(seg(t, 4.4, 6.4)); return [lerp(ax, mx, u), lerp(ay, my, u) + 70 * Math.sin(Math.PI * u) + bob]; }
  const u = EZ.io(seg(t, 10.6, 13.2));
  return [lerp(mx, bx, u), lerp(my, by, u) + 30 * Math.sin(Math.PI * u) + bob];
}
function c2_hero() {
  const [x, y0] = c2_heroPos(TT); let y = y0;
  const moving = (TT > 4.4 && TT < 6.4) || (TT > 10.6 && TT < 13.2), wind = Math.max(Math.sin(Math.PI * seg(TT, 4.4, 6.4)), Math.sin(Math.PI * seg(TT, 10.6, 13.2)));
  const o = { mood: 'calm', look: [0.7, -0.6], wind: moving ? wind : 0, dir: 0 };
  if (TT > 3.2) o.look = [0.6, -0.8];
  if (TT > 6.4) o.look = [-0.6, -0.8];
  if (TT > 13.2) o.look = [-0.6, -0.8];                                   // up at the book
  // m2: a little head shake at "Không phải"
  if (TT > 3.25 && TT < 4.1) o.rot = 0.14 * Math.sin((TT - 3.25) * 22) * (1 - seg(TT, 3.8, 4.1));
  // m2: wow at the green lift arrow
  if (TT > 7.7 && TT < 9.6) o.mood = 'wow';
  // m6 + m7: nods ("gật gù", "gọn gàng")
  const nod = Math.max(0, Math.sin(Math.PI * 2 * seg(TT, 25.0, 26.4))) + Math.max(0, Math.sin(Math.PI * 2 * seg(TT, 30.7, 31.6)));
  if (nod > 0) { y += 9 * nod; o.mood = 'happy'; }
  if (TT > 32.5) { o.mood = 'puzzled'; o.look = [-0.7, -0.5]; }
  // m8: a shrug at "chẳng có luật nào"
  const sh = seg(TT, 34.6, 34.9) * (1 - seg(TT, 36.3, 36.7));
  if (sh > 0) { o.arms = [lerp(-0.6, 1.0, sh), lerp(-0.6, 1.0, sh)]; o.sy = 1 - 0.06 * sh; }
  if (TT > 38.3) { o.look = [-1, 0.3]; o.mood = 'calm'; }
  if (TT > 45.6) o.look = [0.8, -0.3];
  if (TT > 46.2) { o.look = [-0.9, 0.2]; o.mood = 'wow'; }
  if (TT > 47.6) o.mood = 'happy';
  const hop = Math.sin(Math.PI * seg(TT, 46.3, 46.75));
  heroAir(x, y - 22 * hop, C2.heroR, o);
}

// ---------------------------------------------------------------------
//  the page
// ---------------------------------------------------------------------
function c2_page() {
  sketchPage({ grid: 'dots' });
  chTag();
  c2_bubble();
  // m9: the plane + book groups fade out while the camera travels to the wind tunnel (nothing half-cut above it),
  // and come back as the camera pulls out to the whole page in m10
  const keep = TT < 38.3 ? 1 : 1 - seg(TT, 38.3, 38.9) + seg(TT, 44.4, 45.4);
  alphaDo(keep, () => { c2_plane(); c2_book(); c2_bookFoil(); c2_bookDots(); c2_cross(); c2_eraser(); });
  c2_tunnel();
  c2_hero();
  c2_paper();
}
for (const id of IDS) SCENES[id] = c2_page;
