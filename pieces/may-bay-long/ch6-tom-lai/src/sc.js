// =====================================================================
//  SCENES — chapter 6 "Tóm lại" (owned by the chapter agent)
//  ONE SPREAD of the sketchbook. LEFT page (local page coords, world = local + C6_DX) = the recap: three pencil boxes
//  (r1 engine + graphite thrust forward, the "lift" arrow crossed out · r2 wing cross-section throwing blue air down ·
//  r3 low / high pressure + the green lift arrow, highlight "lực nâng"), then r4 a checklist row "nhanh · rộng ·
//  đúng góc" → a "trăm tấn" weight lifted by a green arrow. RIGHT page (world 0..1920) = the opening picture
//  (horizon y 860, clouds, the climbing double-decker, "575 tấn", the hero at (1350, 560)). r5: the camera crosses
//  the gutter, a cabin window frames the wing, the hero looks out. r6: blue air pours down behind the wing, green
//  lift up, the hero waves. r7: the plane flies off small into the sky, the hero walks left, the right half is rubbed
//  out (empty for the end screen), a sunset teaser fills the left half.
//  Colour: terracotta = hero · blue = air · green = lift · graphite = weight / thrust · yellow = Sun + 1 highlight ·
//  orange/red wash = the sunset teaser only · red marker = tag underline only.
// =====================================================================
const C6_DX = -2080;                                     // left page: local x → world x + C6_DX (gutter at world -160)
const C6_PAN = [ET('r5') + 0.05, ET('r5') + 1.25];        // the slide across the gutter
const C6_BX = [400, 960, 1520], C6_BY = 430, C6_BW = 460, C6_BH = 440;   // the three recap boxes (local)
const C6_W2 = { x: 950, y: 440, c: 300, aoa: 0.15 };      // r2 wing in box 2
const C6_W3 = { x: 1480, y: 465, c: 280, aoa: 0.1 };      // r3 wing in box 3
const C6_PL = [860, 380, 1.0, 0.12];                      // the opening plane (shared layout)
const C6_HERO = [1350, 560];
const C6_FLY = [ET('r7') + 0.05, ET('r7') + 1.6];         // the plane flies off
const C6_WALK = [ET('r7') + 0.05, ET('r7') + 0.95];       // the hero walks left
const C6_ER = [ET('r7') + 0.7, ET('r7') + 1.5];           // rubbing out the right half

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
// pencil first, then ink over it (k 0..1); fill (optional) once inked
function c6_ink(P, k, key, o = {}) {
  if (k <= 0) return;
  if (o.fill && k > 0.55) gfill(P, o.fill, { key: key + 'f', a: seg(k, 0.55, 0.8) * (o.fa ?? 1) });
  if (k < 0.9) gpencil(o.closed ? closeP(P) : P, { w: 2.6, key: key + 'p', part: seg(k, 0, 0.5), a: 0.8 * (1 - seg(k, 0.6, 0.9)) });
  if (k > 0.4) gline(o.closed ? closeP(P) : P, { w: o.w ?? 4.5, key: key + 'i', part: seg(k, 0.4, 1), second: o.second ?? true });
}

// =====================================================================
//  LEFT PAGE (local coords)
// =====================================================================
// a recap box: pencil frame from the start, inked when its content arrives
function c6_box(i, inkAt) {
  const x = C6_BX[i] - C6_BW / 2, y = C6_BY - C6_BH / 2, P = sketchBox(x, y, C6_BW, C6_BH, 18, 0.03);
  gpencil(closeP(P), { w: 2.6, key: 'c6bx' + i, part: 0.35 + 0.65 * ev(0.1 * i, 0.6), a: 0.75 });
  const k = ev(inkAt, 0.6); if (k > 0) gline(closeP(P), { w: 4, key: 'c6bxi' + i, part: k, second: false, amp: 1.2 });
  const nk = ev(inkAt + 0.2, 0.3); if (nk > 0) label(String(i + 1), x + 36, y + 58, 44, { key: 'c6bn' + i, reveal: nk, col: SK.graph });
}
// a jet engine hanging under a wing stub, side view, intake LEFT; exhaust shimmer (graphite) behind it
function c6_engine(x, y, k) {
  if (k <= 0) return;
  const WS = [[x - 150, y - 82], [x + 150, y - 76], [x + 172, y - 62], [x - 140, y - 66]];
  c6_ink(WS, seg(k, 0, 0.7), 'c6ws', { fill: SK.sheet, closed: true });
  c6_ink([[x - 30, y - 66], [x - 2, y - 38]], seg(k, 0.2, 0.8), 'c6py', { w: 4 });
  const BD = sketchBox(x - 100, y - 40, 200, 80, 36, 0.02);
  c6_ink(BD, seg(k, 0.15, 0.9), 'c6en', { fill: SK.sheet, closed: true, w: 5 });
  if (k > 0.7) litHatch(BD, { key: 'c6enh', gap: 9, a: 0.45 * seg(k, 0.7, 1) });
  c6_ink(loopPts(x - 96, y, 15, 38, 0.05), seg(k, 0.35, 1), 'c6ei', { w: 4 });
  c6_ink([[x + 100, y - 26], [x + 140, y - 12], [x + 140, y + 12], [x + 100, y + 26]], seg(k, 0.4, 1), 'c6ec', { w: 4 });
  const ex = seg(k, 0.8, 1);
  if (ex > 0) for (let i = 0; i < 3; i++) {
    const yy = y - 14 + i * 14, L = (32 + 14 * Math.sin(TT * 9 + i * 2)) * ex;
    gpencil([[x + 146, yy], [x + 146 + L * 0.5, yy - 5], [x + 146 + L, yy + 2]], { w: 3, key: 'c6ex' + i, a: 0.7 });
  }
}
function c6_left() {
  const T = TT;
  // ---- the three boxes
  c6_box(0, 0.45); c6_box(1, ET('r2') + 0.1); c6_box(2, ET('r3') + 0.1);

  // ---- r1: the engine only pushes FORWARD (graphite arrow left); the dashed "lifts it up?" arrow is crossed out
  const EX = 440, EY = 500;
  c6_engine(EX, EY, ev(0.55, 1.1));
  const uk = ev(VW('r1', 'máy') - 0.05, 0.5);
  if (uk > 0) { ctx.save(); ctx.setLineDash([16, 12]); arrow([EX, EY - 96], [EX, EY - 250], { pencil: true, w: 4, part: uk, key: 'c6up', head: 24, col: SK.graph }); ctx.restore(); }
  labelAt('?', EX + 96, EY - 168, 60, VW('r1', 'không') + 0.05, null, { key: 'c6upq', col: SK.graph });
  const xk = ev(VW('r1', 'nhấc') - 0.05, 0.25), xk2 = ev(VW('r1', 'nhấc') + 0.15, 0.25);
  if (xk > 0) gline([[EX - 52, EY - 222], [EX + 52, EY - 130]], { w: 8, key: 'c6x1', part: xk, second: false, amp: 1.2 });
  if (xk2 > 0) gline([[EX + 52, EY - 222], [EX - 52, EY - 130]], { w: 8, key: 'c6x2', part: xk2, second: false, amp: 1.2 });
  const tk = ev(VW('r1', 'động') - 0.1, 0.55);
  if (tk > 0) forceArrow(EX - 112, EY, EX - 262, EY, { col: SK.graphL, w: 34, part: EZ.o2(tk), key: 'c6th' });
  labelAt('lực đẩy', 300, EY + 104, 50, VW('r1', 'lên') - 0.1, null, { key: 'c6lth' });

  // ---- r2: the wing, tilted, throwing air DOWN behind it
  Object.assign(WING, C6_W2);
  const wk = ev(ET('r2') + 0.2, 0.8);
  if (wk > 0) airfoil({ x: C6_W2.x, y: C6_W2.y, c: C6_W2.c, aoa: C6_W2.aoa, part: wk, key: 'c6f2' });
  const FL2 = [-62, -112, 56];
  FL2.forEach((h, i) => { const fk = ev(VW('r2', 'hất') - 0.1 + i * 0.25, 0.9); if (fk > 0) flowLine(h, { x0: 740, x1: 1185, down: 1.1, part: fk, key: 'c6fl2' + i }); });
  const ck2 = seg(T, VW('r2', 'khối'), VW('r2', 'khối') + 0.5);
  if (ck2 > 0) FL2.forEach((h, i) => alphaDo(ck2, () => flowChevron(flowPts(h, { x0: 740, x1: 1185, down: 1.1 }), 0.08 + 0.87 * ((T * 0.4 + i / 3) % 1), { key: 'c6ch2' + i })));
  const dk = ev(VW('r2', 'xuống') - 0.15, 0.5);
  if (dk > 0) forceArrow(1110, 548, 1150, 620, { col: COL.air, w: 30, part: EZ.o2(dk), key: 'c6dw2' });
  labelAt('hất gió xuống', 960, 280, 46, VW('r2', 'những'), null, { key: 'c6lhx' });

  // ---- r3: high pressure under, low pressure over, the green lift arrow
  Object.assign(WING, C6_W3);
  const w3 = ev(ET('r3') + 0.15, 0.7);
  if (w3 > 0) airfoil({ x: C6_W3.x, y: C6_W3.y, c: C6_W3.c, aoa: C6_W3.aoa, part: w3, key: 'c6f3' });
  const hz = ev(VW('r3', 'dưới') - 0.1, 0.7), lz = ev(VW('r3', 'trên') - 0.15, 0.7);
  if (hz > 0) { airZone(1480, 568, 135, 38, { col: COL.air, part: hz, key: 'c6zh', a: 0.75 }); pressArrows(1480, 514, -Math.PI / 2, 0.75, { n: 3, spread: 200, part: seg(hz, 0.3, 1), key: 'c6ph' }); }
  if (lz > 0) { airZone(1480, 392, 135, 32, { col: COL.airL, part: lz, key: 'c6zl', a: 0.6 }); pressArrows(1480, 428, Math.PI / 2, 0.1, { n: 2, spread: 200, part: seg(lz, 0.3, 1), key: 'c6pl' }); }
  labelAt('cao', 1690, 588, 46, VW('r3', 'cao') - 0.05, null, { key: 'c6lca' });
  labelAt('thấp', 1690, 408, 46, VW('r3', 'trên') + 0.1, null, { key: 'c6ltp' });
  const lk = ev(VW('r3', 'được') - 0.1, 0.55), bump = 10 * Math.sin(Math.PI * seg(T, VW('r3', 'đẩy'), VW('r3', 'đẩy') + 0.5));
  if (lk > 0) forceArrow(1500, 452 - bump, 1500, 322 - bump, { col: COL.lift, w: 36, part: EZ.o2(lk), key: 'c6lf3' });
  const LL = label('lực nâng', 1500, 292, 48, { key: 'c6lln', reveal: ev(VW('r3', 'lên') - 0.15, 0.4) });
  highlight(LL[0], LL[1], 276, 36, ev(VW('r3', 'lên') + 0.2, 0.35), { key: 'c6hi' });

  // ---- r4: the checklist row → a weight of "trăm tấn" lifted by a green arrow
  const ROW = [['nhanh', 220, VW('r4', 'nhanh')], ['rộng', 640, VW('r4', 'rộng')], ['đúng góc', 1060, VW('r4', 'góc')]];
  ROW.forEach(([s, x, t], i) => {
    checkMark(x, 790, 0.75, ev(t + 0.1, 0.3), SK.ink, 'c6k' + i);
    labelAt(s, x + 52, 812, 56, t - 0.15, null, { key: 'c6lr' + i, align: 'left' });
  });
  const ak = ev(VW('r4', 'là') + 0.25, 0.4);
  if (ak > 0) arrow([1360, 792], [1460, 792], { pencil: true, w: 4, part: ak, key: 'c6ar4', head: 20, col: SK.graph });
  const gk = ev(VW('r4', 'là') - 0.1, 0.4);
  if (gk > 0) {
    const lift = 26 * EZ.o3(seg(T, VW('r4', 'nâng'), VW('r4', 'nâng') + 0.6)) + 4 * Math.sin(T * 2.2) * seg(T, VW('r4', 'nâng') + 0.6, VW('r4', 'nâng') + 1.2);
    const by = 862 - lift, WT = [[1480, by], [1505, by - 124], [1695, by - 124], [1720, by]];
    c6_ink(WT, gk, 'c6wt', { fill: COL.metal, closed: true, w: 5 });
    if (gk > 0.7) gline(loopPts(1600, by - 140, 26, 18, 0.06), { w: 4.5, key: 'c6wth', part: seg(gk, 0.7, 1), second: false });
    label('trăm tấn', 1600, by - 46, 46, { key: 'c6ltt', reveal: seg(gk, 0.2, 0.8) });
    const fk = ev(VW('r4', 'nâng') - 0.15, 0.5);
    if (fk > 0) forceArrow(1600, 925, 1600, by + 8, { col: COL.lift, w: 40, part: EZ.o2(fk), key: 'c6lf4' });
  }
}

// =====================================================================
//  RIGHT PAGE = the opening picture (shared layout), world coords
// =====================================================================
function c6_cloud(x, y, s, key) {
  const P = [];
  const bumps = [[-90, 0, 46], [-30, -26, 56], [40, -18, 50], [92, 4, 38]];
  for (const [bx, by, r] of bumps) for (const p of arcPts(x + bx * s, y + by * s, r * s, Math.PI * 0.95, Math.PI * 2.05, 9)) P.push(p);
  gpencil([...P, [x + 128 * s, y + 30 * s], [x - 134 * s, y + 30 * s], P[0]], { w: 3, key, a: 0.85 });
}
function c6_porthole(k) {
  if (k <= 0) return;
  const [cx, cy] = planePt(15, 45, ...C6_PL), w = 540, h = 420;
  const M = sketchBox(cx - w / 2, cy - h / 2, w, h, 170, 0.0);
  alphaDo(seg(k, 0.4, 0.8), () => gline(closeP(M), { w: 34, col: COL.metal, key: 'c6phm', second: false, amp: 0.8 }));
  const O = sketchBox(cx - w / 2 - 20, cy - h / 2 - 20, w + 40, h + 40, 188, 0.03), I = sketchBox(cx - w / 2 + 18, cy - h / 2 + 18, w - 36, h - 36, 152, 0.03);
  c6_ink(O, seg(k, 0, 0.8), 'c6pho', { closed: true, w: 5, second: false });
  c6_ink(I, seg(k, 0.15, 1), 'c6phi', { closed: true, w: 4, second: false });
}
// blue air poured down behind the wing (in the plane's frame: from the trailing edge, curving down and back)
function c6_downPts(i) {
  const [x, y, s, r] = C6_PL, a = planePt(150 + i * 6, 40 + i * 34, x, y, s, r);
  return resample([[a[0] - 90, a[1] - 14], [a[0] + 20, a[1] + 2], [a[0] + 110, a[1] + 36 + i * 6], [a[0] + 175, a[1] + 105 + i * 12], [a[0] + 205, a[1] + 185 + i * 16]], false, 10);
}
function c6_right() {
  const T = TT, [px0, py0, ps0, pr] = C6_PL;
  // ---- r7 sky wash (left half only) under everything
  const bk = ev(VW('r7', 'bầu') - 0.2, 1.1), rk = ev(VW('r7', 'hoàng') - 0.1, 1.2);
  const FR = sketchBox(150, 140, 870, 717, 26, 0.02);
  ctx.save(); ctx.beginPath(); trace(FR, true); ctx.clip();
  if (bk > 0) scribbleFill(sketchBox(140, 130, 890, 480, 0, 0), COL.sky, { key: 'c6skb', gap: 18, w: 7, base: 0.12, part: bk, a: 0.85 });
  if (rk > 0) {
    scribbleFill(sketchBox(140, 600, 890, 270, 0, 0), COL.heat, { key: 'c6skr', gap: 16, w: 7, base: 0.12, part: rk, a: 0.6 });
    scribbleFill(loopPts(520, 860, 330, 120, 0, 0, 40), SK.red, { key: 'c6skd', gap: 18, w: 6, base: 0.08, part: seg(rk, 0.4, 1), a: 0.35 });
  }
  ctx.restore();
  const fk = ev(VW('r7', 'bầu') - 0.5, 0.9);
  if (fk > 0) c6_ink(FR, fk, 'c6tfr', { closed: true, w: 4, second: false });
  // ---- the Sun setting on the horizon (clipped above it), sinking slowly
  const sk = ev(VW('r7', 'hoàng') - 0.3, 0.9);
  if (sk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-SK_M, -SK_M, W + 2 * SK_M, 857 + SK_M); ctx.clip();
    drawSun(520, 840 + 34 * seg(T, VW('r7', 'hoàng'), DURATION), 82, { part: sk, key: 'c6sun', rays: 0.8 }); ctx.restore(); }
  // ---- horizon + clouds; the right half rubbed out in r7 (x > 1000 stays empty for the end screen)
  gpencil([[120, 860], [600, 858], [1000, 861]], { w: 3, key: 'c6hzL', passes: 1, a: 0.9 });
  const e = EZ.io(seg(T, C6_ER[0], C6_ER[1])), ex = lerp(1000, 1960, e);
  if (e < 1) { ctx.save(); ctx.beginPath(); ctx.rect(ex, -SK_M, 3000, H + 2 * SK_M); ctx.clip();
    gpencil([[1000, 861], [1400, 859], [1800, 860]], { w: 3, key: 'c6hzR', passes: 1, a: 0.9 });
    c6_cloud(1500 - 8 * Math.sin(T * 0.3), 220, 1.0, 'c6cl2'); ctx.restore(); }
  c6_cloud(380 + 10 * Math.sin(T * 0.25), 300, 1.0, 'c6cl1');
  // ---- r6 air poured down behind the wing (under the plane)
  const fa = 1 - seg(T, ET('r7') + 0.05, ET('r7') + 0.5);
  for (let i = 0; i < 3; i++) {
    const k = ev(VW('r6', 'hất') - 0.3 + i * 0.25, 0.9); if (k <= 0 || fa <= 0) continue;
    const P = c6_downPts(i);
    alphaDo(fa, () => { gline(P, { w: 7, col: COL.air, key: 'c6dn' + i, part: k, a: 0.9, amp: 1.2 });
      if (k >= 1) flowChevron(P, ((T - VW('r6', 'hất')) * 0.55 + i / 3) % 1, { key: 'c6dc' + i }); });
  }
  const dwk = ev(VW('r6', 'hàng') - 0.2, 0.5);
  if (dwk > 0 && fa > 0) { const A = c6_downPts(1), p0 = A[Math.floor(A.length * 0.45)];
    alphaDo(fa, () => forceArrow(p0[0] + 70, p0[1] - 10, p0[0] + 110, p0[1] + 190, { col: COL.air, w: 46, part: EZ.o2(dwk), key: 'c6dw6' })); }
  // ---- the plane: climbing (opening layout), then flying off small into the sky in r7
  const f = EZ.io(seg(T, C6_FLY[0], C6_FLY[1])), drift = 40 * seg(T, C6_FLY[1], DURATION);
  const PX = lerp(px0, 700, f) - drift, PY = lerp(py0, 236, f) - drift * 0.3, PS = lerp(ps0, 0.3, f);
  planeSide(PX, PY, PS, { rot: pr, gear: 0, key: 'c6pl' });
  alphaDo((1 - seg(T, VW('r5', 'cửa') - 0.3, VW('r5', 'cửa') + 0.1) * (1 - seg(T, VW('r6', 'giây') + 0.2, VW('r6', 'giây') + 0.6))) * (1 - seg(T, ET('r7') + 0.05, ET('r7') + 0.45)), () => label('575 tấn', 860, 650, 64, { key: 'c6l575' }));
  // ---- r6 green lift up from the wing
  const lk = ev(VW('r6', 'giữ') - 0.35, 0.6), la = 1 - seg(T, ET('r7') + 0.05, ET('r7') + 0.45);
  const WP = planePt(20, 22, ...C6_PL);
  if (lk > 0 && la > 0) alphaDo(la, () => forceArrow(WP[0], WP[1], WP[0], 178, { col: COL.lift, w: 44, part: EZ.o2(lk), key: 'c6lf6' }));
  // ---- r5 the cabin window around the wing (fades as the camera pulls back in r6)
  const pk = ev(VW('r5', 'cửa') - 0.15, 0.9), pa = 1 - seg(T, VW('r6', 'giây'), VW('r6', 'giây') + 0.5);
  if (pa > 0) alphaDo(pa, () => c6_porthole(pk));
  const ok = ev(VW('r5', 'cánh', 1) - 0.1, 0.5), oa = 1 - seg(T, VW('r6', 'giây') - 0.2, VW('r6', 'giây') + 0.3);
  if (ok > 0 && oa > 0) alphaDo(oa, () => gline(loopPts(...planePt(30, 30, ...C6_PL), 200, 66, 0.12), { w: 4, key: 'c6look', part: ok, second: false, amp: 1.4 }));
  c6_hero();
  // ---- r7 labels for the teaser
  labelAt('trời xanh?', 430, 470, 58, VW('r7', 'xanh') - 0.2, null, { key: 'c6ltx', d: 0.5 });
  labelAt('hoàng hôn đỏ?', 560, 715, 58, VW('r7', 'đỏ') - 0.3, null, { key: 'c6lhd', d: 0.6 });
  // the eraser over the right half
  if (e > 0 && e < 1) eraserTool(ex + 30, 540 + 300 * Math.sin(e * Math.PI * 5), -0.5 + 0.25 * Math.sin(e * Math.PI * 12), 0.8);
}
// the hero: looks up at the plane (r5 start) → looks out of the window (wow on "ngắm") → happy, waving (r6) →
// walks left in r7 and watches the sunset (wow, then puzzled at the "?")
function c6_hero() {
  const T = TT, R = 60, w = EZ.io(seg(T, C6_WALK[0], C6_WALK[1]));
  const X = lerp(C6_HERO[0], 870, w), Y = lerp(C6_HERO[1], 772, w) - 70 * Math.sin(Math.PI * w);
  let mood = 'calm', look = [-0.6, -0.6], arms = null, legs = false, step = 0;
  if (T >= VW('r5', 'ngắm') - 0.1) { mood = 'wow'; look = [-0.8, -0.3]; }
  if (T >= VW('r6', 'giữ') - 0.3) { mood = 'happy'; arms = [null, 1.2 + 0.45 * Math.sin(T * 10)]; }
  if (T >= C6_WALK[0]) { mood = 'calm'; arms = null; legs = true; step = Math.sin(T * 14) * (1 - seg(T, C6_WALK[1] - 0.2, C6_WALK[1])); look = [-0.8, 0]; }
  if (T >= VW('r7', 'bầu')) { mood = 'wow'; look = [-0.5, -0.8]; }
  if (T >= VW('r7', 'đỏ')) { mood = 'puzzled'; look = [-0.7, -0.4]; }
  const hop = Math.sin(Math.PI * seg(T, VW('r5', 'ngắm') - 0.1, VW('r5', 'ngắm') + 0.25)) + 0.8 * Math.sin(Math.PI * seg(T, VW('r6', 'bạn'), VW('r6', 'bạn') + 0.35))
    + 0.6 * Math.sin(Math.PI * seg(T, VW('r7', 'xanh'), VW('r7', 'xanh') + 0.3));
  const sq = 1 - 0.05 * Math.sin(T * 3.1);
  heroAir(X, Y - 22 * hop, R, { mood, look, arms, legs, step, sx: 2 - sq, sy: sq, rot: 0.08 * Math.sin(T * 1.7) });
  sparkle(X - 84, Y - 80, 30, seg(T, VW('r5', 'ngắm'), VW('r5', 'ngắm') + 0.5), 'c6sp1');
  sparkle(X + 90, Y - 90, 28, seg(T, VW('r6', 'lơ'), VW('r6', 'lơ') + 0.5), 'c6sp2');
  // the "?" over the hero at the end
  const qk = popS(VE('r7', 'rực') - 0.3);
  if (qk > 0) { ctx.save(); ctx.translate(X + 70, Y - 120 - 8 * Math.sin(T * 3)); ctx.rotate(0.12 * Math.sin(T * 2.4)); ctx.scale(qk, qk);
    handLetter('?', 0, 0, 90, { face: 'hand', key: 'c6q' }); ctx.restore(); }
}

// ---- one function for every era: the spread, both pages (each only while the camera can see it), the tag
function c6_scene() {
  c6_page();
  if (TT < C6_PAN[1] + 0.05) { ctx.save(); ctx.translate(C6_DX, 0); c6_left(); ctx.restore(); }
  if (TT > C6_PAN[0] - 0.05) c6_right();
  chTag();
}
for (const id of IDS) SCENES[id] = c6_scene;

// ---- the camera: one global path (continuous across every era boundary), keyframes [t, z, px, py] in WORLD coords
const C6L = (x) => x + C6_DX;
const C6K = [
  [0.0, 1.0, C6L(960), 540], [0.45, 1.0, C6L(960), 540],
  [1.8, 1.1, C6L(950), 500], [ET('r2') + 0.6, 1.12, C6L(960), 498],                       // r1–r3: all three boxes,
  [ET('r3') + 0.6, 1.1, C6L(972), 502], [ET('r4') - 0.1, 1.12, C6L(965), 500],             //   a gentle breath only
  [ET('r4') + 1.0, 1.15, C6L(960), 600], [VW('r4', 'nâng') + 0.3, 1.15, C6L(975), 604],    // r4: the row
  [ET('r5') - 0.15, 1.0, C6L(960), 540], [C6_PAN[0], 1.0, C6L(960), 540],                // the whole left page
  [C6_PAN[1], 1.0, 960, 540], [VW('r5', 'cửa') - 0.1, 1.02, 965, 535],                    // r5: across the gutter
  [VW('r5', 'cửa') + 1.2, 1.45, 1000, 470], [ET('r6') - 0.1, 1.45, 985, 478],             //     the window, the wing
  [ET('r6') + 1.6, 1.15, 960, 520], [ET('r7') - 0.1, 1.15, 945, 515],                     // r6: the air poured down
  [ET('r7') + 1.6, 1.0, 960, 540], [DURATION, 1.0, 960, 540],                             // r7: the whole page
];
function c6_cam(t) {
  const K = C6K; let z = K[K.length - 1][1], px = K[K.length - 1][2], py = K[K.length - 1][3];
  if (t <= K[0][0]) { [, z, px, py] = K[0]; }
  else for (let i = 0; i < K.length - 1; i++) if (t < K[i + 1][0]) { const u = EZ.io(seg(t, K[i][0], K[i + 1][0]));
    z = lerp(K[i][1], K[i + 1][1], u); px = lerp(K[i][2], K[i + 1][2], u); py = lerp(K[i][3], K[i + 1][3], u); break; }
  z += 0.025 * Math.sin(Math.PI * seg(t, ET('r7') + 1.6, DURATION - 0.5));                // a slow breath on the teaser
  return camOf({ z, p: [px, py], to: [960 + 6 * Math.sin(t * 0.9), 540 + 4 * Math.sin(t * 0.7 + 1)] });
}

TITLES.r1 = 'Trang trái, ô 1: động cơ + mũi tên chì "lực đẩy" chĩa tới; mũi tên lên "?" bị gạch chéo';
TITLES.r2 = 'Ô 2: mặt cắt cánh chếch, 3 dòng khí xanh trút xuống sau cánh, mũi tên xanh xuống';
TITLES.r3 = 'Ô 3: vùng "cao" dưới / "thấp" trên cánh, mũi tên xanh lá "lực nâng" (dạ quang)';
TITLES.r4 = 'Hàng tích: nhanh · rộng · đúng góc → khối "trăm tấn" được mũi tên xanh lá nâng lên';
TITLES.r5 = 'Qua gáy sổ sang hình mở đầu: máy bay leo, "575 tấn"; ô cửa sổ khoang quanh cánh, Gió nhìn ra';
TITLES.r6 = 'Dòng khí xanh trút xuống sau cánh, mũi tên xanh lá lên; Gió vẫy tay';
TITLES.r7 = 'Máy bay bay xa, Gió sang trái; gôm nửa phải; hoàng hôn: trời xanh / đỏ cam, Mặt Trời lặn, "?"';
