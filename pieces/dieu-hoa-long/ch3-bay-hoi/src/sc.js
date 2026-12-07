// =====================================================================
//  SCENES — chapter 3 "Bay hơi thì lấy nhiệt" (owned by the chapter agent). ONE page: every era draws the same
//  page (c3_page) at its own time (global TT); the camera (bridges.js, c3_cam) travels over it.
//
//  PAGE MAP (world = the 1920×1080 page; the camera zooms 1.35–1.8 onto one region at a time):
//    A  left        b1–b4   the hero (320, 770) with a little bottle of alcohol; a magnifier bubble (470, 420) r 170
//                           shows its hand: pencil (clear) drops of alcohol, vapour wisps that carry heat blobs off
//                           the skin; "bay hơi = / lấy nhiệt" (highlight) to the right. b4: the hero jogs, blue sweat
//                           drops, vapour off its head carries heat away.
//    B  bottom-mid  b5–b6   a flask of grey-blue liquid "môi chất lạnh (gas)", boiling bubbles; two thermometers:
//                           gas "−52°C" (lower) vs freezer "ngăn đá −18°C".
//    C  top-right   b7–b11  the indoor unit (1290, 290) ×1.1 opens on the cold coil "dàn lạnh"; gas dots run in it,
//                           heat blobs from the room air are pulled in, the gas boils; warm air in at the top, cool
//                           air out at the bottom over the hero (who walked over from A while the camera was on the
//                           coil). b10: the coil fills up with heat, dots turn light orange. b11: a wall (x 1620–1660)
//                           and two pipes out; heat blobs stop at the wall; outside the Sun and "40°C"; a big "?".
//  Colour: terracotta = hero only · orange = heat · grey-blue = cold / gas / water · yellow = Sun + 1 highlight ·
//  red = the chTag underline only. The alcohol is pencil, NOT blue.
// =====================================================================
TITLES.b1 = 'Trang mới: hero vẽ dần, tay cầm lọ "cồn"';
TITLES.b2 = 'Bong bóng phóng to bàn tay: giọt cồn (nét chì trong suốt) rơi lên da; hero rùng mình vui';
TITLES.b3 = 'Hơi chì lượn bay lên, mỗi sợi mang một hạt nhiệt cam rời da; giọt cồn nhỏ dần; "bay hơi = lấy nhiệt" (dạ quang)';
TITLES.b4 = 'Hero chạy bộ tại chỗ, giọt mồ hôi xanh, hơi từ đầu mang hạt nhiệt đi';
TITLES.b5 = 'Camera sang bình thuỷ tinh chứa chất lỏng xanh; nhãn "môi chất lạnh (gas)"';
TITLES.b6 = 'Bình sôi lăn tăn; nhiệt kế xanh tụt sâu "−52°C" cạnh nhiệt kế "ngăn đá −18°C"';
TITLES.b7 = 'Cụm bình/nhiệt kế được gôm (vệt chì + mờ); camera lên cục lạnh treo tường, vỏ mở ra lộ dàn ống; nhãn "dàn lạnh"';
TITLES.b8 = 'Chấm gas xanh chạy trong dàn; hạt nhiệt từ không khí bị hút vào ống; bong bóng sôi';
TITLES.b9 = 'Gió ấm (cam nhạt) vào từ trên, qua dàn, ra dưới thành gió xanh; hero đứng dưới gió, vui';
TITLES.b10 = 'Camera khựng rồi lùi ra: dàn lạnh đầy hạt nhiệt, chấm gas chuyển cam nhạt; hero nhíu mày';
TITLES.b11 = 'Tường + hai ống ra ngoài; hạt nhiệt dừng ở tường; ngoài trời Mặt Trời + "40°C"; dấu "?" lớn; lùi ra cả trang';

// ---------------------------------------------------------------------------------------------------------------
//  geometry
// ---------------------------------------------------------------------------------------------------------------
const c3_HA = [320, 770, 74];                  // the hero in region A
const c3_HC = [1490, 722, 62];                 // the hero under the indoor unit (region C)
const c3_BU = [470, 420, 170];                 // the magnifier bubble
const c3_IU = [1290, 290, 1.1];                // the indoor unit
const c3_CV = [1290, 290 - 165 * 0.06, 520 * 1.1 * 0.84, 150 * 1.1 * 0.52];   // its coil box (as indoorUnit computes it)
const c3_WALL = [1598, 1632, 130, 900];        // the outer wall in b11
const c3_FL = [800, 900];                      // the flask: centre x, base y
const c3_TG = [1010, 890, 230], c3_TF = [1210, 890, 230];   // the thermometers: gas / freezer
const c3_lvY = (T, lv) => T[1] - 20 - lv * (T[2] - 40);
// time marks
const c3_T = {
  walk0: 34.1, walk1: 40.2,
  erase: 29.35,                 // the lab bench (flask, thermometers) is rubbed out before the camera goes up to the unit
};

// ---------------------------------------------------------------------------------------------------------------
//  small helpers
// ---------------------------------------------------------------------------------------------------------------
// a cycling phase for item i of n with period p, from t0: returns u 0..1 (null before t0)
const c3_cyc = (t0, p, i, n) => (TT < t0 ? null : ((TT - t0) / p + i / n) % 1);
// polyline helper: point at fraction u of a resampled polyline
function c3_along(Q) {
  const L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
  const tot = L[L.length - 1];
  return (u) => { const d = clamp(u) * tot; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const f = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [lerp(Q[i - 1][0], Q[i][0], f), lerp(Q[i - 1][1], Q[i][1], f)]; };
}
// a gas dot
function c3_dot(x, y, r, col, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); }
// a wavy graphite wisp of vapour rising from (x, y0) to y1; the waves travel up with time
function c3_wisp(x, y0, y1, a, key, o = {}) {
  if (a <= 0.01) return; const P = [], n = 16, amp = o.amp ?? 9, dx = o.dx ?? 0;
  for (let i = 0; i <= n; i++) { const u = i / n; P.push([x + dx * u + Math.sin(u * 3.2 * Math.PI - TT * 5 + hash(key) % 7) * amp * Math.sin(Math.PI * Math.min(1, u * 1.3)), lerp(y0, y1, u)]); }
  const part = o.part ?? 1;
  gpencil(P, { w: o.w ?? 3, key, a: 0.75 * a, part, amp: 1.2, step: 8 });
}
// a pencil bubble (boiling)
function c3_bub(x, y, r, a, key) { if (a <= 0.01) return; gpencil(loopPts(x, y, r, r, 0.1), { w: 2.6, key, a: 0.9 * a, amp: 0.8, step: 6 }); }

// ---------------------------------------------------------------------------------------------------------------
//  the hero: where it is and what it does, by time
// ---------------------------------------------------------------------------------------------------------------
function c3_heroState() {
  const [ax, ay, ar] = c3_HA, [cx, cy, cr] = c3_HC;
  const w = EZ.io(seg(TT, c3_T.walk0, c3_T.walk1));
  const wy = EZ.io(seg(TT, 39.75, 40.45));   // it keeps low (out of the coil close-up) until the camera pulls back
  let x = lerp(ax, cx, w), r = lerp(ar, cr, wy), y = lerp(ay + ar * 1.42, cy + cr * 1.42, wy) - r * 1.42 + 90 * seg(w, 0, 0.1) * (1 - seg(TT, 39.75, 40.45));
  let mood = 'calm', look = [0.4, -0.3], step = 0, sx = 1, sy = 1, arms = [-0.5, 0.55];
  const jog = seg(TT, VW('b4', 'mồ') + 0.1, VW('b4', 'mồ') + 0.4) * (1 - seg(TT, EE('b4') - 0.5, EE('b4') - 0.1));
  if (TT < VW('b2', 'mát')) { mood = TT > VW('b2', 'cồn') ? 'wow' : 'calm'; look = TT > ET('b2') ? [0.5, -0.8] : [0.6, -0.2]; }
  else if (TT < ET('b4')) { mood = 'happy'; look = [0.5, -0.8];
    const sh = seg(TT, VW('b2', 'mát'), VW('b2', 'mát') + 0.15) * (1 - seg(TT, VW('b2', 'ngay') + 0.3, VW('b2', 'ngay') + 0.8));
    x += sh * 3.5 * Math.sin(TT * 47); }
  else if (TT < c3_T.walk0) { mood = jog > 0.5 ? 'calm' : 'happy'; look = [0.3, -0.2]; }
  else if (TT < c3_T.walk1) { mood = 'calm'; look = [0.9, -0.1]; }
  else if (TT < ET('b10')) { mood = TT > VW('b9', 'gió') ? 'happy' : 'calm'; look = [-0.3, -0.9]; }
  else { mood = 'puzzled'; look = TT > ET('b11') + 0.6 ? [0.9, -0.5] : [-0.3, -0.9]; }
  // jogging in place (b4) and walking (b7 → b9)
  if (jog > 0) { step = jog * Math.sin(TT * 11); y -= jog * Math.abs(Math.sin(TT * 11)) * 10; sy = 1 - 0.04 * jog * Math.abs(Math.cos(TT * 11)); arms = [lerp(-0.5, 0.2 + 0.5 * Math.sin(TT * 11), jog), lerp(0.55, 0.2 - 0.5 * Math.sin(TT * 11), jog)]; }
  const wk = seg(TT, c3_T.walk0 - 0.2, c3_T.walk0 + 0.2) * (1 - seg(TT, c3_T.walk1 - 0.2, c3_T.walk1 + 0.2));
  if (wk > 0) { step = wk * Math.sin(TT * 9); y -= wk * Math.abs(Math.sin(TT * 9)) * 6; arms = [-0.5, -0.5]; }
  if (TT >= c3_T.walk1) arms = TT > VW('b9', 'gió') ? [0.9 + 0.08 * Math.sin(TT * 3), 0.9 - 0.08 * Math.sin(TT * 3)] : [-0.4, -0.4];
  if (TT >= ET('b10')) arms = [-0.5, -0.5];
  if (TT >= ET('b4') && TT < c3_T.walk0 && jog <= 0) arms = [-0.4, -0.4];
  // b1: it lifts the bottle to show it ("bạn đã biết"), and lowers it as the bubble opens
  if (TT < ET('b4')) { const up = EZ.io(seg(TT, VW('b1', 'bạn') - 0.1, VW('b1', 'biết') + 0.1)) * (1 - EZ.io(seg(TT, ET('b2') + 0.2, ET('b2') + 0.8))); arms = [arms[0], arms[1] + 0.6 * up]; }
  // breathing so it never freezes
  sy *= 1 + 0.015 * Math.sin(TT * 2.3); sx *= 1 - 0.01 * Math.sin(TT * 2.3);
  return { x, y, r, mood, look, step, sx, sy, arms, jog };
}
function c3_hero() {
  const t0 = -0.3, S = c3_heroState(), { x, y, r } = S;
  if (TT < t0) return;
  // pencil circle first, then the hero hops in
  const pc = ev(t0, 0.5);
  if (TT < t0 + 0.9) alphaDo(1 - seg(TT, t0 + 0.6, t0 + 0.9), () => gpencil(loopPts(x, y, r, r, 0.08), { w: 3, key: 'c3hpc', part: pc }));
  const k = popS(t0 + 0.55); if (k <= 0) return;
  hero(x, y, r * k, { mood: S.mood, look: S.look, legs: true, step: S.step, sx: S.sx, sy: S.sy, arms: S.arms, key: 'c3hero' });
  // b1–b3: the bottle in its right hand
  { const hd = c3_hand(S), m = EZ.io(seg(TT, ET('b4') - 0.15, ET('b4') + 0.35)), lift = Math.sin(Math.PI * m) * 40;
    alphaDo(c3_benchA(), () => c3_bottle(lerp(hd[0] + 6, 520, m), lerp(hd[1] - 22, 846, m) - lift, 1, ev(t0 + 0.9, 0.6))); }
  // b2: a shiver sparkle at "mát lạnh"
  const tm = VW('b2', 'mát'); sparkle(x - r * 1.05, y - r * 0.9, 34, seg(TT, tm, tm + 0.7), 'c3spk1');
  sparkle(x + r * 0.2, y - r * 1.35, 28, seg(TT, tm + 0.3, tm + 1.0), 'c3spk2');
  // b4: sweat (blue drops) sliding off the body, vapour + heat off the head
  c3_sweat(S);
  // b9: sparkle under the cool air
  const tg = VW('b9', 'mát'); sparkle(x + r * 1.1, y - r * 0.9, 32, seg(TT, tg, tg + 0.8), 'c3spk3');
  // b10–b11: a little graphite "?" over the head
  const q = seg(TT, VW('b10', 'vấn'), VW('b10', 'vấn') + 0.3);
  if (q > 0) alphaDo(q, () => handLetter('?', x + r * 0.95, y - r * 1.05, 58, { face: 'hand', key: 'c3hq', col: SK.graph }));
}
// the right hand of the hero (as doodleHero places it)
function c3_hand(S) { const { x, y, r, arms } = S, a = arms[1], sh = [r * 0.9, r * 0.15], L = r * 0.85; return [x + sh[0] + L * Math.cos(a), y + sh[1] - L * Math.sin(a)]; }
// a small bottle of alcohol (graphite + paper; the liquid is pencil, NOT blue) with the label "cồn"
function c3_bottle(x, y, s, part, onFloor = false) {
  if (part <= 0) return;
  const w = 38 * s, h = 62 * s, body = sketchBox(x - w / 2, y - h / 2, w, h, 9 * s), cap = sketchBox(x - w * 0.28, y - h / 2 - 16 * s, w * 0.56, 17 * s, 4 * s);
  gfill(body, SK.sheet, { key: 'c3btf', a: seg(part, 0.3, 0.6) });
  ctx.save(); gclip(body); alphaDo(seg(part, 0.5, 1), () => ghatch(x - w / 2, y - h * 0.05, x + w / 2, y + h / 2, { ang: -0.8, gap: 7, col: SK.graphL, w: 1.8, a: 0.7, key: 'c3bth' })); ctx.restore();
  gline(body, { w: 3.5, key: 'c3bto', part: seg(part, 0, 0.6) });
  alphaDo(seg(part, 0.5, 0.8), () => { gfill(cap, '#bdb6a8', { key: 'c3bcf' }); gline(cap, { w: 3, key: 'c3bco' }); });
  if (part > 0.6) label('cồn', x + 56 * s + 14, y + 16, 46, { key: 'c3lbcon', reveal: seg(part, 0.6, 1) });
}

// ---------------------------------------------------------------------------------------------------------------
//  A — the magnifier bubble on the hand (b2–b3) and the label
// ---------------------------------------------------------------------------------------------------------------
const c3_HANDP = [[290, 474], [340, 460], [410, 450], [480, 446], [540, 447], [588, 454], [614, 472], [606, 493], [578, 502], [530, 505], [482, 510], [446, 528], [400, 546], [330, 562], [280, 572]];
const c3_DROPS = [[418, 449], [482, 446], [546, 448]];
function c3_dropShape(x, y, s) { const P = [], rx = 24 * s, ry = 20 * s; for (let i = 0; i <= 14; i++) { const a = Math.PI + i / 14 * Math.PI; P.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry * 1.05 - (i > 4 && i < 10 ? 0 : 0)]); } return P; }
function c3_bubble() {
  const [bx, by, br] = c3_BU, t0 = ET('b2') + 0.15; if (TT < t0) return;
  const S = c3_heroState(), hd = c3_hand(S);
  // the magnifier cone: two dashed pencil lines from the hand to the bubble (fades when the hero walks away)
  const ca = ev(t0, 0.5) * (1 - seg(TT, c3_T.walk0 - 0.6, c3_T.walk0 - 0.1)) * (TT < ET('b4') ? 1 : 0.55);
  if (ca > 0) { ctx.save(); ctx.setLineDash([12, 10]);
    for (const s of [-1, 1]) { const tx = bx + s * br * 0.55, ty = by + br * 0.83; gpencil([[hd[0] + 4, hd[1] - 14], [tx, ty]], { w: 2.4, key: 'c3cone' + s, a: 0.8 * ca, part: ev(t0, 0.5) }); }
    ctx.restore(); }
  const disc = loopPts(bx, by, br, br, 0, 0, 64);
  gfill(disc, SK.sheet, { key: 'c3bubf', a: 0.92 * ev(t0 + 0.2, 0.4) });
  gpencil(loopPts(bx, by, br, br, 0.07), { w: 3, key: 'c3bubp', part: ev(t0, 0.5) });
  if (TT > t0 + 0.4) alphaDo(ev(t0 + 0.4, 0.3), () => gline(loopPts(bx, by, br, br, 0.07), { w: 4.5, key: 'c3bubo' }));
  // the hand inside, clipped by the bubble
  ctx.save(); gclip(disc);
  const th = t0 + 0.35, hp = ev(th, 0.6);
  gfill(c3_HANDP, SK.cream, { key: 'c3hf', a: seg(hp, 0.3, 0.8) });
  // warm skin: an orange wash that drains away as the heat leaves (b3)
  const warm = seg(hp, 0.5, 1) * (1 - 0.85 * seg(TT, VW('b3', 'lấy', 1), VW('b3', 'bạn') + 0.4));
  if (warm > 0) gfill(c3_HANDP, COL.heatL, { key: 'c3hw', a: 0.55 * warm });
  gpencil(c3_HANDP, { w: 3, key: 'c3hp', part: hp, a: 0.9 });
  if (TT > th + 0.4) alphaDo(ev(th + 0.4, 0.3), () => {
    gline(c3_HANDP, { w: 4.2, key: 'c3ho', second: false });
    gpencil([[552, 474], [604, 479]], { w: 2.4, key: 'c3fg1' }); gpencil([[548, 489], [596, 493]], { w: 2.4, key: 'c3fg2' });
    gpencil([[505, 462], [512, 472]], { w: 2.2, key: 'c3kn1', a: 0.6 }); gpencil([[530, 461], [536, 471]], { w: 2.2, key: 'c3kn2', a: 0.6 });
  });
  ctx.restore();
  c3_drops();
}
// the alcohol drops: they fall onto the skin at "cồn … lên tay", then shrink away while they evaporate (b3)
function c3_drops() {
  const tf = VW('b2', 'cồn') - 0.05, tA = VW('b3', 'bay') + 0.1, tB = VW('b3', 'bạn') + 0.3;
  for (let i = 0; i < 3; i++) {
    const [x, y] = c3_DROPS[i], ti = tf + i * 0.22; if (TT < ti) continue;
    const fall = EZ.i2(seg(TT, ti, ti + 0.38)), sz = (1 - EZ.io(seg(TT, tA + i * 0.35, tB - (2 - i) * 0.3)));
    if (sz <= 0.02) continue;
    if (fall < 1) { const yy = lerp(y - 150, y - 16, fall); gpencil(loopPts(x, yy, 11, 16, 0.1), { w: 2.8, key: 'c3dfa' + i, a: 0.9 }); continue; }
    const sq = 1 + 0.18 * Math.exp(-(TT - ti - 0.38) * 9) * Math.sin((TT - ti - 0.38) * 30);
    const P = c3_dropShape(x, y, sz); for (const p of P) p[1] = y + (p[1] - y) / sq;
    gfill(P, '#ffffff', { key: 'c3dfw' + i, a: 0.55 });
    gpencil(closeP(P), { w: 3, key: 'c3dp' + i, a: 0.95 });
    gpencil([[x - 9 * sz, y - 12 * sz], [x - 4 * sz, y - 16 * sz]], { w: 2.4, key: 'c3dh' + i, a: 0.8 });
  }
  // vapour wisps rising off each drop, each one carrying a heat blob off the skin
  const wa = seg(TT, VW('b3', 'bay'), VW('b3', 'bay') + 0.5) * (1 - seg(TT, tB + 0.2, tB + 0.8));
  if (wa > 0) for (let i = 0; i < 3; i++) { const [x, y] = c3_DROPS[i];
    c3_wisp(x, y - 22, 278, wa, 'c3wp' + i, { part: ev(VW('b3', 'bay') + i * 0.15, 0.6), dx: (i - 1) * 14, amp: 8 }); }
  const hT = VW('b3', 'lấy', 1) - 0.05, hEnd = tB;
  for (let i = 0; i < 3; i++) {
    const p = 1.45, u = c3_cyc(hT, p, i, 3); if (u == null) continue;
    const born = hT + ((Math.floor((TT - hT) / p + i / 3)) - i / 3) * p; if (born > hEnd) continue;   // no new blob after the drops are gone
    const [x] = c3_DROPS[i], yy = lerp(478, 270, EZ.o2(u)), a = seg(u, 0, 0.12) * (1 - seg(u, 0.8, 1));
    heatBlob(x + (i - 1) * 14 * u + Math.sin(u * 7 + i) * 6, yy, 20, { key: 'c3hbA' + i, a });
  }
  // the label: "bay hơi =" / "lấy nhiệt" (the page's one highlight)
  const t1 = VW('b3', 'bay'), t2 = VW('b3', 'lấy', 1);
  if (TT > t2 + 0.5) { const w2 = letterW('lấy nhiệt', 56, 'hand'); highlight(800 - w2 / 2, 800 + w2 / 2, 470, 48, ev(t2 + 0.5, 0.5), { key: 'c3hi' }); }
  labelAt('bay hơi =', 800, 410, 56, t1, null, { d: 0.5 });
  labelAt('lấy nhiệt', 800, 486, 56, t2, null, { d: 0.5 });
}

// ---------------------------------------------------------------------------------------------------------------
//  A (b4) — sweat: blue drops slide off the jogging hero, vapour off its head carries heat away
// ---------------------------------------------------------------------------------------------------------------
function c3_sweat(S) {
  const t0 = VW('b4', 'hôi'), t1 = EE('b4') - 0.2; if (TT < t0 - 0.1 || TT > t1 + 1.2) return;
  const { x, y, r } = S, env = seg(TT, t0, t0 + 0.4) * (1 - seg(TT, t1, t1 + 0.6));
  if (env <= 0) return;
  // two sweat drops on the body, sliding down and re-forming
  for (let i = 0; i < 2; i++) { const u = c3_cyc(t0, 1.3, i, 2); if (u == null) continue;
    const s = i ? 1 : -1, dx = s * r * 0.78, dy = -r * 0.35 + u * r * 0.7;
    waterDrop(x + dx, y + dy, 15, { key: 'c3sw' + i, a: env * seg(u, 0, 0.15) * (1 - seg(u, 0.75, 1)) }); }
  // vapour wisps off the head, each carrying a heat blob up and away
  const tv = VW('b4', 'làm');
  for (let i = 0; i < 2; i++) {
    const hx = x + (i ? 26 : -30), hy = y - r - 8;
    c3_wisp(hx, hy, hy - 150, env * seg(TT, tv - 0.2, tv + 0.3), 'c3wb' + i, { part: ev(tv - 0.2 + i * 0.15, 0.5), dx: (i ? 18 : -18), amp: 7 });
    const u = c3_cyc(tv, 1.5, i, 2); if (u == null) continue;
    heatBlob(hx + (i ? 18 : -18) * u, lerp(hy + 6, hy - 150, EZ.o2(u)), 19, { key: 'c3hbB' + i, a: env * seg(u, 0, 0.12) * (1 - seg(u, 0.78, 1)) });
  }
}
// A: the floor under the hero, and the bottle set down on it in b4
function c3_floorA() {
  gpencil([[175, 878], [lerp(175, 610, ev(-0.25, 0.6)), 879]], { w: 3, key: 'c3flA', a: 0.8 });
}

// ---------------------------------------------------------------------------------------------------------------
//  B — the flask of refrigerant (b5) and the two thermometers (b6)
// ---------------------------------------------------------------------------------------------------------------
function c3_flask() {
  const t0 = VW('b5', 'chất') - 0.1; if (TT < t0) return;
  const [x, by] = c3_FL;
  const P = [[x - 26, 680], [x - 26, 760], [x - 95, by - 6], [x - 88, by], [x + 88, by], [x + 95, by - 6], [x + 26, 760], [x + 26, 680]];
  const part = ev(t0, 0.7);
  gfill(P, SK.sheet, { key: 'c3flf', a: seg(part, 0.3, 0.8) });
  // the liquid (grey-blue): a scribble fill from the bottom up to y 820
  const lq = ev(VW('b5', 'lỏng'), 0.6);
  if (lq > 0) { const top = 822 + 4 * Math.sin(TT * 2.2), L = [[x - 59, top], [x - 93, by - 6], [x - 86, by - 1], [x + 86, by - 1], [x + 93, by - 6], [x + 59, top]];
    gfill(L, COL.coldL, { key: 'c3lqw', a: 0.9 * lq }); scribbleFill(L, COL.cold, { key: 'c3lqs', gap: 13, w: 3.5, part: lq });
    gline([[x - 59, top], [x + 59, top]], { w: 3, col: COL.coldD, key: 'c3lqt', second: false, a: lq }); }
  gpencil(closeP(P), { w: 3, key: 'c3flp', part, a: 0.9 });
  if (TT > t0 + 0.5) alphaDo(ev(t0 + 0.5, 0.4), () => { gline(P, { w: 4.5, key: 'c3flo' }); gline(loopPts(x, 680, 30, 7, 0.06), { w: 3.5, key: 'c3flr' }); });
  labelAt('môi chất lạnh (gas)', 800, 640, 50, VW('b5', 'môi') - 0.05, null, { d: 2.1 });
  // b6: it boils — bubbles rise in the liquid, wisps over the neck
  const tb = VW('b6', 'sôi'), be = seg(TT, tb, tb + 0.4) * (1 - seg(TT, EE('b6') + 0.2, EE('b6') + 0.9));
  if (be > 0) {
    for (let i = 0; i < 3; i++) { const u = c3_cyc(tb, 0.9, i, 3); c3_bub(x - 40 + i * 40 + Math.sin(u * 9 + i) * 5, lerp(888, 826, u), 9 + 5 * u, be * (1 - seg(u, 0.85, 1)), 'c3fb' + i); }
    for (let i = 0; i < 2; i++) c3_wisp(x - 8 + i * 16, 672, 600, be * 0.9, 'c3fw' + i, { dx: i ? 16 : -16, amp: 6, w: 2.6 });
  }
}
function c3_thermos() {
  const t0 = VW('b6', 'sôi') - 0.15; if (TT < t0) return;
  const fall = EZ.io(seg(TT, VW('b6', 'âm'), VW('b6', 'độ') + 0.2)), lv = lerp(0.62, 0.08, fall);
  alphaDo(ev(t0, 0.4), () => thermo(c3_TG[0], c3_TG[1], c3_TG[2], lv, { cold: true }));
  if (fall > 0.02) arrow([c3_TG[0] - 44, c3_lvY(c3_TG, 0.6)], [c3_TG[0] - 44, c3_lvY(c3_TG, 0.1)], { part: ev(VW('b6', 'âm'), 0.6), w: 3.5, key: 'c3tga', col: SK.graph, head: 16 });
  labelAt('−52°C', c3_TG[0] + 34, c3_lvY(c3_TG, 0.08) + 18, 52, VW('b6', 'năm') - 0.1, null, { align: 'left', d: 0.5 });
  const t1 = VW('b6', 'ngăn') - 0.25; if (TT < t1) return;
  alphaDo(ev(t1, 0.4), () => thermo(c3_TF[0], c3_TF[1], c3_TF[2], 0.33 * EZ.o3(seg(TT, t1, t1 + 0.6)), { cold: true }));
  labelAt('ngăn đá', c3_TF[0] + 34, 712, 46, t1 + 0.1, null, { align: 'left', d: 0.4 });
  labelAt('−18°C', c3_TF[0] + 34, c3_lvY(c3_TF, 0.33) + 18, 46, t1 + 0.45, null, { align: 'left', d: 0.4 });
  // a dashed pencil line across from the freezer level: the gas goes far lower
  const dl = ev(t1 + 0.8, 0.5);
  if (dl > 0) { ctx.save(); ctx.setLineDash([10, 9]); gpencil([[c3_TF[0] - 16, c3_lvY(c3_TF, 0.33)], [lerp(c3_TF[0] - 16, c3_TG[0] + 16, dl), c3_lvY(c3_TF, 0.33)]], { w: 2.4, key: 'c3tdl', a: 0.8 }); ctx.restore(); }
}

// ---------------------------------------------------------------------------------------------------------------
//  C — the indoor unit, its cold coil, the gas, the air, the heat (b7–b11)
// ---------------------------------------------------------------------------------------------------------------
// the coil's zig-zag (same as coil(): 4 rows)
const c3_COILQ = (() => { const [x, y, w, h] = c3_CV, P = []; for (let i = 0; i < 4; i++) { const yy = y - h / 2 + (i + 0.5) * h / 4; if (i % 2 === 0) P.push([x - w / 2, yy], [x + w / 2, yy]); else P.push([x + w / 2, yy], [x - w / 2, yy]); } return resample(P, false, 8); })();
const c3_coilAt = c3_along(c3_COILQ);
// heat blobs held inside the coil once it is "full" (b10–b11)
const c3_FULL = [[0.07, 0], [0.31, 0.5], [0.55, 1], [0.8, 0.5], [0.95, 0]].map(([u]) => u);
function c3_unit() {
  const t0 = VW('b7', 'cục') - 0.15; if (TT < t0) return;
  const [x, y, s] = c3_IU, op = EZ.io(seg(TT, VW('b7', 'dàn', 1), VW('b7', 'dàn', 1) + 0.9));
  const bl = ev(VW('b9', 'gió') - 0.1, 0.9);
  indoorUnit(x, y, s, { part: ev(t0, 1.0), open: op, coil: 1, blow: bl, flap: 0.6 + 0.15 * bl, key: 'c3iu' });
  // the label "dàn lạnh" to the left, with a pencil leader to the coil
  const tl = VW('b7', 'dàn', 2) - 0.05;
  labelAt('dàn lạnh', 880, 300, 56, tl, null, { d: 0.5 });
  if (TT > tl + 0.3) arrowPencil([[985, 290], [1020, 288], [1060, 278]], ev(tl + 0.3, 0.4), { key: 'c3dla', w: 3 });
  // the gas dots running round the coil (blue; light orange once the gas is full of heat in b10)
  const tg = VW('b8', 'gas') - 0.1; if (TT < tg) return;
  const warm = seg(TT, ET('b10') + 0.3, ET('b10') + 1.4), n = 5, ga = ev(tg, 0.4);
  for (let k = 0; k < n; k++) { const u = (((k + 0.5) / n + (TT - tg) * 0.07) % 1), p = c3_coilAt(u);
    const col = (warm > (k + 0.5) / n) ? COL.heatL : COL.cold;
    c3_dot(p[0], p[1], 11, col, ga * seg(u, 0, 0.04) * (1 - seg(u, 0.96, 1))); }
  // the gas boils in the coil (b8 "sôi" → b9): bubbles pop up off the pipe rows
  const tb = VW('b8', 'sôi') - 0.05, be = seg(TT, tb, tb + 0.3) * (1 - seg(TT, ET('b10') + 0.2, ET('b10') + 0.7));
  if (be > 0) for (let i = 0; i < 3; i++) { const u = c3_cyc(tb, 0.8, i, 3), base = c3_coilAt(0.15 + i * 0.3);
    c3_bub(base[0] + 10 * Math.sin(i * 2.1), base[1] - 6 - u * 26, 8 + 4 * u, be * (1 - seg(u, 0.7, 1)), 'c3cb' + i); }
}
// heat blobs drawn from the room air into the coil (b8), riding the warm air in from the top (b9)
function c3_heatIn() {
  const [cx, cy, cw] = c3_CV;
  // b8: from the air around the unit, pulled into the pipes
  const t8 = VW('b8', 'hơi') - 0.1, e8 = EE('b9') - 0.6;
  const START = [[1100, 520], [1290, 560], [1480, 510]];
  if (TT > t8) for (let i = 0; i < 3; i++) {
    const p = 2.2, u = c3_cyc(t8, p, i, 3), born = t8 + Math.floor((TT - t8) / p + i / 3) * p - i / 3 * p; if (born > VW('b9', 'quạt') - 0.4) continue;
    const s = START[i], tgt = c3_coilAt(0.12 + i * 0.36), e = EZ.io(u);
    const pt = [lerp(s[0], tgt[0], e) + Math.sin(u * 6 + i) * 12, lerp(s[1], tgt[1], e)];
    heatBlob(pt[0], pt[1], 22 * (1 - 0.6 * seg(u, 0.75, 1)), { key: 'c3hbC' + i, a: seg(u, 0, 0.15) * (1 - seg(u, 0.8, 1)) * (1 - seg(TT, e8, e8 + 0.4)) });
  }
  // b9: warm room air (light orange) enters at the top, carrying heat blobs down into the coil
  const t9 = VW('b9', 'quạt') - 0.1, wa = ev(t9, 0.8) * (1 - seg(TT, ET('b10') + 0.3, ET('b10') + 0.9));
  if (wa > 0) {
    alphaDo(0.6, () => { for (let i = -1; i <= 1; i++) airArrow([cx + i * 170 - 40, 120], [cx + i * 150, 196], { part: wa, hot: true, key: 'c3wai' + i, waves: 1, amp: 8, phase: TT * 4 + i, w: 5, head: 16 }); });
    for (let i = 0; i < 2; i++) { const u = c3_cyc(t9 + 0.4, 1.6, i, 2); if (u == null) continue;
      const xx = cx + (i ? 90 : -110), yy = lerp(120, cy - 10, EZ.i2(u));
      heatBlob(xx, yy, 20 * (1 - 0.5 * seg(u, 0.8, 1)), { key: 'c3hbW' + i, a: wa * seg(u, 0, 0.15) * (1 - seg(u, 0.82, 1)) }); }
  }
  // b10: the coil is FULL of heat — blobs settle in the pipes one by one and stay (jiggling)
  const tf = ET('b10') + 0.15; if (TT < tf) return;
  for (let i = 0; i < 5; i++) {
    const ti = tf + i * 0.22, k = EZ.back(seg(TT, ti, ti + 0.3)); if (k <= 0) continue;
    let p = c3_coilAt(c3_FULL[i]);
    // b11: three of them set off through the pipe and stop at the wall
    if (i >= 2) { const m = c3_pipeRun(i - 2); if (m) p = m; }
    heatBlob(p[0] + 2 * Math.sin(TT * 9 + i), p[1] + 2 * Math.cos(TT * 7 + i), 18 * k, { key: 'c3hbF' + i });
  }
}
// b11: the pipes out through the wall
const c3_PIPE = [[1578, 262], [1700, 262], [1745, 280]];
const c3_PIPE2 = [[1578, 306], [1700, 306], [1745, 324]];
function c3_pipes() {
  const t0 = ET('b11') + 0.6; if (TT < t0) return;
  pipe(c3_PIPE, { part: ev(t0, 0.7), key: 'c3p1', w: 16 });
  pipe(c3_PIPE2, { part: ev(t0 + 0.2, 0.7), key: 'c3p2', w: 16 });
}
// heat blob j (0..2) moving out of the coil along the pipe to the wall, then bouncing back off it
function c3_pipeRun(j) {
  const t = VW('b11', 'làm') + 0.1 + j * 0.3; if (TT < t) return null;
  const from = c3_coilAt(c3_FULL[j + 2]), mid = [1540, 306], stop = [c3_WALL[0] - 20 - j * 38, 306];
  const u = seg(TT, t, t + 1.0);
  if (u < 0.5) { const e = EZ.io(u * 2); return [lerp(from[0], mid[0], e), lerp(from[1], mid[1], e)]; }
  const e = EZ.io((u - 0.5) * 2), x = lerp(mid[0], stop[0], e);
  // at the wall: it bumps and is pushed back (it can't go "uphill")
  const b = TT - (t + 1.0), bump = b > 0 ? -Math.abs(Math.sin(b * 4.5)) * 14 * Math.exp(-b * 0.3) : 0;
  return [x + bump, 306];
}
// b11: the wall, the outside: the Sun, "40°C", a big "?"
function c3_outside() {
  const t0 = ET('b11') + 0.1; if (TT < t0) return;
  const [x0, x1, y0, y1] = c3_WALL, wall = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], p = ev(t0, 0.6);
  gfill(wall, COL.wall, { key: 'c3wf', a: p });
  if (p > 0.3) { ctx.save(); gclip(wall); alphaDo(seg(p, 0.3, 1), () => ghatch(x0, y0, x1, y1, { ang: 0.8, gap: 12, col: SK.graph, w: 2, a: 0.6, key: 'c3wh' })); ctx.restore(); }
  gline([[x0, y0], [x0, y1]], { w: 4, key: 'c3wl', part: p }); gline([[x1, y0], [x1, y1]], { w: 4, key: 'c3wr', part: p });
  // outside
  const ts = VW('b11', 'ngoài') - 0.2;
  drawSun(1812, 205, 46, { part: ev(ts, 0.8), key: 'c3sun' });
  labelAt('40°C', 1700, 440, 50, VW('b11', 'nóng') - 0.25, null, { d: 0.4 });
  // heat off the hot outside air (two orange wisps near the label) — it is hotter out there
  const ha = ev(VW('b11', 'trời') - 0.1, 0.5);
  if (ha > 0) for (let i = 0; i < 2; i++) { const u = c3_cyc(VW('b11', 'trời') - 0.1, 1.6, i, 2); heatBlob(1695 + i * 80, lerp(590, 500, u), 18, { key: 'c3hbO' + i, a: ha * seg(u, 0, 0.2) * (1 - seg(u, 0.75, 1)) }); }
  // the big question mark over the wall
  const tq = VW('b11', 'sao') - 0.05, qk = popS(tq);
  if (qk > 0) { ctx.save(); ctx.translate(1732, 715); ctx.scale(qk, qk); handLetter('?', 0, 0, 150, { face: 'hand', key: 'c3bigq', rot: 0.08 * Math.sin(TT * 2.2) }); ctx.restore(); }
}
// B is rubbed out on purpose before the camera climbs to the unit (an invisible eraser: graphite rub marks + fade)
const c3_benchA = () => 1 - EZ.io(seg(TT, c3_T.erase + 0.15, c3_T.erase + 0.75));
function c3_bench() {
  const tE = c3_T.erase, g = c3_benchA();
  if (g > 0) alphaDo(g, () => { c3_flask(); c3_thermos(); });
  const rb = seg(TT, tE, tE + 0.3) * (1 - seg(TT, tE + 0.7, tE + 1.1));
  if (rb > 0) for (let i = 0; i < 3; i++) { const P = [], y0 = 640 + i * 95;
    for (let k = 0; k <= 12; k++) P.push([470 + k * 62 + (k % 2) * 18, y0 + (k % 2 ? 48 : 0)]);
    gpencil(P, { w: 7, key: 'c3rub' + i, a: 0.35 * rb, col: SK.graphL, part: seg(TT, tE + i * 0.08, tE + 0.45 + i * 0.08) }); }
}
// C: the floor under the hero once it has arrived
function c3_floorC() { const t = c3_T.walk1 - 0.6; if (TT < t) return; gpencil([[1390, 812], [lerp(1390, 1600, ev(t, 0.6)), 813]], { w: 3, key: 'c3flC', a: 0.8 }); }

// ---------------------------------------------------------------------------------------------------------------
//  THE PAGE — every era draws it all, at its own time
// ---------------------------------------------------------------------------------------------------------------
function c3_page() {
  sketchPage({ grid: 'dots' });
  chTag({ now: true });
  c3_floorA();
  c3_bench();
  c3_outside();
  c3_pipes();
  c3_unit();
  c3_heatIn();
  c3_floorC();
  c3_bubble();
  c3_hero();
}
for (const id of IDS) SCENES[id] = c3_page;
