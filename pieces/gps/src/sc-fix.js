// =====================================================================
//  sc-fix.js — err + four (owned by the sc-fix agent; prefix FX_).
//  err  (38.25–44.5) the diagram continues from "three" (no bridge). The phone's small yellow clock appears left of the
//       phone ("đồng hồ"); a red offset wedge on it ("lệch"). The three arcs turn RED and all grow by the SAME FX_D px
//       (same clock error → same extra distance) → they no longer meet: a small red gap triangle near P, shown enlarged
//       in a round inset (upper right). Readout (red): "lệch 1 phần triệu giây" / "→ sai ≈ 300 m". Quiet 43.5–44.5:
//       the red triangle pulses gently.
//  four (44.5–51.25, SLAM) the same diagram + S4 and its red arc, complete on the first frame. A yellow "sửa giờ" knob
//       slides to 0: ALL FOUR arcs shrink together by the same amount back to GEO.R, red → teal, meeting exactly at P.
//       On "chốt" the gold pin drops onto P + flash; "4 ẩn: x, y, z + giờ". The hero hops (happy), calm by 50.75.
// =====================================================================
const FX_D = 60;                               // the clock error as extra distance (px), the same on every arc
const FX_PH = { x: GEO.P[0], y: GEO.P[1] - 55, s: 0.22 };   // the small phone, bottom at GEO.P
const FX_CL = { x: 395, y: 912, r: 44 };       // the phone's clock (left of the phone, clear of every arc)
const FX_IN = { x: 615, y: 800, r: 105, k: 2.5 };   // the inset magnifier (screen spot, radius, zoom)

// the intersection of circles (Si, ri) and (Sj, rj) that is nearest to P
function FX_cc(i, j, ri, rj) {
  const [ax, ay] = GEO.S[i], [bx, by] = GEO.S[j], d = Math.hypot(bx - ax, by - ay);
  const a = (ri * ri - rj * rj + d * d) / (2 * d), h = Math.sqrt(Math.max(0, ri * ri - a * a));
  const mx = ax + (a * (bx - ax)) / d, my = ay + (a * (by - ay)) / d, nx = -(by - ay) / d, ny = (bx - ax) / d;
  const A = [mx + h * nx, my + h * ny], B = [mx - h * nx, my - h * ny];
  return dist(A, GEO.P) < dist(B, GEO.P) ? A : B;
}
// the gap triangle for an error of dl px (the 3 pairwise crossings of arcs 0, 1, 2)
const FX_tri = (dl) => [FX_cc(0, 1, GEO.R[0] + dl, GEO.R[1] + dl), FX_cc(1, 2, GEO.R[1] + dl, GEO.R[2] + dl), FX_cc(0, 2, GEO.R[0] + dl, GEO.R[2] + dl)];
// the world point the inset looks at: between P (top of the inset) and the full-error triangle (lower)
const FX_C = (() => { const T = FX_tri(FX_D), cx = (T[0][0] + T[1][0] + T[2][0]) / 3, cy = (T[0][1] + T[1][1] + T[2][1]) / 3; return [lerp(GEO.P[0], cx, 0.6), lerp(GEO.P[1], cy, 0.6)]; })();

// the base picture (identical to the end of "three"): ground, the small phone, satellites S1..S3 (+ S4)
// (same order as GE_final: ground, arcs, satellites, phone; `arcs` draws the arcs + the gap)
function FX_base(n, arcs) {
  groundArc(1, 1);
  arcs();
  for (let i = 0; i < n; i++) satellite(GEO.S[i][0], GEO.S[i][1], 0.6, { aim: GEO.ang[i] });
  phone(FX_PH.x, FX_PH.y, FX_PH.s);
}
// arcs shorten a little after 38.25 (from sc-geo's 0.5) so they stay clear of the hero
const FX_span = () => 0.5 - 0.15 * EZ.io(seg(TT, ET('err') + 0.6, ET('err') + 1.4));
// the arcs: n arcs at radius R + dl; red = 0..1 (crossfade teal → red), w width
function FX_arcs(n, dl, red, w = 6) {
  for (let i = 0; i < n; i++) {
    if (red < 1) distArc(i, GEO.R[i] + dl, { span: FX_span(), w, al: 1 - red });
    if (red > 0) distArc(i, GEO.R[i] + dl, { span: FX_span(), w, c: COL.err, al: red });
  }
}
// the red gap triangle (fill + thin outline), al = strength
function FX_gap(dl, al) {
  if (al <= 0 || dl < 1) return;
  const T = FX_tri(dl);
  ctx.save(); ctx.globalAlpha = 0.45 * al; ctx.fillStyle = COL.err; polyPath(T); ctx.fill(); ctx.restore();
}
// a slow breath 0..1, period 2 s (so frames 1 s apart differ most)
const FX_breath = (t) => 0.5 - 0.5 * Math.cos((TAU * t) / 2);
// a soft red glow over the gap (the error, highlighted)
function FX_glowGap(dl, a) {
  if (a <= 0 || dl < 1) return;
  const T = FX_tri(dl);
  glowAt((T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3, 80 + 1.5 * dl, COL.err, a);
}
// the phone's clock: yellow face, its hand ticking; a red wedge = the offset (off = 0..1 of the full offset)
function FX_clock(p, off, redP) {
  if (p <= 0) return;
  const { x, y, r } = FX_CL, sec = 6 + (TT - ET('err')) * 2.5, am = -Math.PI / 2 + (sec / 60) * TAU, wa = 0.9 * off;
  if (redP > 0 && wa > 0.01) {
    const a0 = am - wa;
    ctx.save(); ctx.globalAlpha = 0.35 * redP; ctx.fillStyle = COL.err; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.9, a0, am); ctx.closePath(); ctx.fill(); ctx.restore();
    showCreation(arcPts(x, y, r + 9, a0, am, 16), redP, { c: COL.err, w: 6 });
    segLine(x, y, x + Math.cos(a0) * r * 0.8, y + Math.sin(a0) * r * 0.8, COL.err, 3, redP, 0.8);   // where the true time is
  }
  clockFace(x, y, r, sec, { p });
}
// the inset magnifier: the region around FX_C, k× larger, at FX_IN. Draws its own arcs (thin), the gap and P.
function FX_inset(al, n, dl, red, gapAl, pin = 0, fix = 0) {
  if (al <= 0) return;
  const I = FX_IN, k = I.k, f = 0.75 * fix, cx = lerp(FX_C[0], GEO.P[0], f), cy = lerp(FX_C[1], GEO.P[1], f);   // follows the gap as it closes
  // the marker around the magnified spot + one guide line to the inset
  const mr = I.r / k, dx = I.x - cx, dy = I.y - cy, dd = Math.hypot(dx, dy), ux = dx / dd, uy = dy / dd;
  showCreation(arcPts(cx, cy, mr, -Math.PI / 2, 1.5 * Math.PI, 40), al, { c: COL.textD, w: 3, al: 0.8 });
  segLine(cx + ux * mr, cy + uy * mr, I.x - ux * I.r, I.y - uy * I.r, COL.guide, 3, al);
  ctx.save(); ctx.globalAlpha = al;
  ctx.beginPath(); ctx.arc(I.x, I.y, I.r, 0, TAU); ctx.fillStyle = MC.bg; ctx.fill();
  ctx.clip();
  ctx.translate(I.x, I.y); ctx.scale(k, k); ctx.translate(-cx, -cy);
  const g = GEO.ground; ctx.lineCap = 'round';
  ctx.strokeStyle = COL.dev; ctx.lineWidth = 4 / k; ctx.beginPath(); ctx.arc(g.cx, g.cy, g.r, -Math.PI / 2 - 0.05, -Math.PI / 2 + 0.05); ctx.stroke();
  const arc = (i, c, a, w) => { const r = GEO.R[i] + dl, A = GEO.ang[i]; ctx.globalAlpha = al * a; ctx.strokeStyle = c; ctx.lineWidth = w / k; ctx.beginPath(); ctx.arc(GEO.S[i][0], GEO.S[i][1], r, A - 0.12, A + 0.12); ctx.stroke(); };
  for (let i = 0; i < n; i++) { if (red < 1) arc(i, COL.dist, 1 - red, 6); if (red > 0) arc(i, COL.err, red, 6); }
  if (gapAl > 0 && dl > 1) { ctx.globalAlpha = al * 0.7 * gapAl; ctx.fillStyle = COL.err; polyPath(FX_tri(dl)); ctx.fill(); }
  ctx.globalAlpha = al; ctx.fillStyle = COL.you; ctx.beginPath(); ctx.arc(GEO.P[0], GEO.P[1], (pin > 0 ? 10 + 4 * pin : 8) / k, 0, TAU); ctx.fill();
  ctx.restore();
  showCreation(arcPts(I.x, I.y, I.r, -Math.PI / 2, 1.5 * Math.PI, 64), al, { c: COL.textD, w: 4 });
}

// =====================================================================
//  ERR (38.25–44.5) — "Nhưng đồng hồ điện thoại lệch một phần triệu giây, là sai tới ba trăm mét..."
// =====================================================================
SCENES.err = function () {
  const tDong = VW('err', 'đồng'), tLech = VW('err', 'lệch'), tMot = VW('err', 'một'), tGiay = VW('err', 'giây'), tSai = VW('err', 'sai');
  // red on "lệch", the same growth on every arc on "một phần triệu giây"
  const red = runS(tLech + 0.05, 0.6), g = EZ.io(seg(TT, tLech + 0.3, tGiay + 0.2)), dl = FX_D * g;
  const pulse = seg(TT, tSai, tSai + 0.6) * FX_breath(TT - tSai);
  FX_base(3, () => { FX_arcs(3, dl, red, 6 + 2 * red + 2 * pulse + 5 * thereBack(seg(TT, tLech, tLech + 0.9))); FX_gap(dl, g * (0.7 + 0.6 * pulse)); });
  FX_glowGap(dl, g * (0.1 + 0.45 * FX_breath(TT - tGiay)));
  // Indicate: the clock glows yellow as it appears, red on "lệch"
  glowAt(FX_CL.x, FX_CL.y, 130, COL.time, 0.15 * smoothM(seg(TT, tDong, tDong + 0.5)) + 0.35 * thereBack(seg(TT, tDong, tDong + 1.0)));
  glowAt(FX_CL.x, FX_CL.y, 150, COL.err, 0.7 * thereBack(seg(TT, tLech, tLech + 1.1)));
  FX_clock(runS(tDong, 0.7), 1, runS(tLech, 0.5));
  FX_inset(runS(tGiay + 0.1, 0.8), 3, dl, red, g * (0.7 + 0.6 * pulse));
  // the readout (red), upper left
  vt('lệch 1 phần triệu giây', 75, 645, 52, runS(tLech + 0.15, 1.3), { col: COL.err, align: 'left' });
  vt('→ sai ≈ 300 m', 75, 722, 56, runS(tSai, 0.8), { col: COL.err, align: 'left' });
  const mood = TT > tSai && TT < SIL ? 'wow' : 'calm';
  heroAt(...HOME, TT < ET('err') + 0.5 ? { mood: 'calm' } : { look: TT < tLech + 0.5 ? [FX_CL.x, FX_CL.y] : [GEO.P[0], GEO.P[1] + 30], mood });
  viTag('8', TITLES.err);
};

// =====================================================================
//  FOUR (44.5–51.25, SLAM) — "Vệ tinh thứ tư giải luôn sai số đồng hồ, và chốt đúng chỗ bạn đứng!"
// =====================================================================
const FX_SL = { x0: 120, x1: 470, y: 728 };   // the "sửa giờ" slider (upper left, where the readout was)
SCENES.four = function () {
  const tTu = VW('four', 'tư'), tGiai = VW('four', 'giải'), tHo = VW('four', 'hồ,'), tChot = VW('four', 'chốt'), tDung = VW('four', 'đứng!');
  const u = EZ.io(seg(TT, tGiai + 0.05, tHo + 0.35)), dl = FX_D * (1 - u), red = 1 - smoothM(seg(u, 0.45, 1));
  FX_base(4, () => { FX_arcs(4, dl, red, 6 + 2 * red); FX_gap(dl, 1 - u); });
  FX_glowGap(dl, (1 - u) * (0.1 + 0.45 * FX_breath(TT - VW('err', 'giây'))));
  // the new satellite is Indicated: a soft glow that settles
  glowAt(GEO.S[3][0], GEO.S[3][1], 150, COL.dev, 0.4 * (1 - smoothM(seg(TT, SLAM + 0.3, SLAM + 1.8))));
  // S4 says hello: a few blue fronts DOWN towards you
  const [dx, dy] = [GEO.S[3][0] + Math.cos(GEO.ang[3]) * 37, GEO.S[3][1] + Math.sin(GEO.ang[3]) * 37];
  sigArcs(dx, dy, TT - SLAM, { dir: GEO.ang[3], r0: 20, r1: 230, speed: 170, half: 0.35, al: 1 - seg(TT, tGiai, tGiai + 0.5) });
  FX_clock(1, 1 - u, 1);
  glowAt(FX_CL.x, FX_CL.y, 130, COL.time, 0.15);
  const pin = runS(tChot, 0.45), inAl = 1;
  FX_inset(inAl, 4, dl, red, 1 - u, pin, u);
  // the slider "sửa giờ": track, a 0 tick, the knob slides from the error back to 0; it steps aside on "chốt"
  const sa = 1 - seg(TT, tChot - 0.3, tChot + 0.2), S = FX_SL;
  if (sa > 0) {
    ctx.save(); ctx.globalAlpha = sa;
    vtNow('sửa giờ', 75, 645, 54, { col: COL.time, align: 'left' });
    segLine(S.x0, S.y, S.x1, S.y, COL.guide, 6, 1);
    segLine(S.x0, S.y - 22, S.x0, S.y + 22, COL.time, 4, 1);
    const kx = lerp(S.x1 - 30, S.x0, u);
    segLine(S.x0, S.y, kx, S.y, COL.err, 6, 1, 1 - u);
    glowAt(kx, S.y, 50, COL.time, 0.3); mDot(kx, S.y, 22, COL.time);
    ctx.restore();
  }
  // YOUR position: the gold pin drops onto P + flash
  if (pin > 0) glowAt(GEO.P[0], GEO.P[1] - 30, 170, COL.you, pin * (0.15 + 0.5 * FX_breath(TT - tChot - 0.5)));
  if (pin > 0) { const yy = GEO.P[1] - 90 * (1 - pin); youPin(GEO.P[0], yy, 1.2, Math.min(1, pin * 1.5)); }
  flashAt(GEO.P[0], GEO.P[1] - 25, seg(TT, tChot + 0.45, tChot + 0.95), COL.you, 44);
  // the answer: 4 unknowns
  vt([{ s: '4 ẩn: ', c: COL.text }, { s: 'x, y, z', c: COL.you, it: true }, { s: ' + ', c: COL.text }, { s: 'giờ', c: COL.time }], 75, 680, 58, runS(tChot + 0.25, 0.9), { align: 'left' });
  // the hero: happy hop on "tư", another on "đứng!"; calm and still from 50.75
  const h1 = seg(TT, tTu, tTu + 0.55), h2 = seg(TT, tDung, tDung + 0.55);
  const hop = TT < EE('four') - 0.6 ? Math.max(h1 < 1 ? h1 : 0, h2 < 1 ? h2 : 0) : 0;
  heroAt(...HOME, { look: [GEO.P[0], GEO.P[1] - 20], mood: TT > tTu - 0.1 && TT < EE('four') - 0.5 ? 'happy' : 'calm', hop });
  viTagNow('9', TITLES.four);
};
