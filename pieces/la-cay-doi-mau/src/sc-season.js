// =====================================================================
//  sc-season.js — beats 4–7 (owned by the sc-season agent; prefix SE_).
//  renew  (18.0–23.75)  summer branch, the sun top-left. A "repair loop": one green panel at a time wears out (pale
//                       grey-green paper + a crack, the leaf winces), then a fresh green panel springs back in place.
//                       Right column: "hỏng" ↻ "làm mới" (a two-arrow ring that turns on each repair).
//  signal (23.75–29.75) the sun becomes a day/night dial: the day sector shrinks ("ngày ngắn lại"), the night grows
//                       ("đêm dài ra"); the sky cools to autumn beige; the loop slows; on "ngừng" the ring stops, the
//                       last worn panel is not repaired, tag "✕ làm mới"; hero calm → wow.
//  drain  (29.75–35.5)  autumn branch. LEAF(TT) shrinks the green panels; "phân giải" tag; 5 kraft parcels leave the
//                       shrinking panels, slide down the midrib + petiole into the branch, then LEFT along it.
//                       Label "cành ← đạm" on the grass under the branch.
//  reveal (35.5–40.0)   SLAM: complete on its first frame — the yellow-orange hero, happy, waving, 4 twinkles, tag
//                       "vàng cam!" in the sky, caption; on "ẩn" a ghost outline of a green panel floats up and away.
// =====================================================================
const SE_X = leafXf(HOME[0], HOME[1], HOME[2], 0);
const SE_RING = [815, 800, 58];          // the repair loop ring (renew + signal)
const SE_DIAL = [205, 525, 105];         // the day/night dial (signal), where the sun was in renew

// panel i of the hero at HOME, scaled by sc about its own centre (world points)
function SE_panelPts(i, sc) {
  const p = LF_PANELS[i];
  return p.U.map(([u, v]) => SE_X([p.c[0] + (u - p.c[0]) * sc, p.c[1] + (v - p.c[1]) * sc]));
}
// one wear/repair cycle: { i panel, tw wear start, tr repair (null = never), tg gone (for the unrepaired one) }
// returns 1 while the panel is worn and not yet repaired (the hero winces), 0 otherwise
function SE_cycle(c) {
  if (TT < c.tw) return 0;
  if (c.tr != null && TT >= c.tr + 0.55) return 0;
  let w = EZ.o2(seg(TT, c.tw, c.tw + 0.4));
  let al = 1;
  if (c.tg != null) { if (TT >= c.tg) return 0; al = 1 - EZ.io(seg(TT, c.tg - 0.6, c.tg)); }
  if (w > 0.02) {
    const P = SE_panelPts(c.i, 0.3 + 0.7 * w);
    ctx.save(); ctx.globalAlpha = al;
    cut(P, '#c9ccb2', { key: 'SEw' + c.i, tear: 0.9, sb: 2, sy: 1, grain: 0.3, crayon: '#8f9478', crAl: 0.35, crPer: 30 });
    ctx.restore();
    const p = LF_PANELS[c.i], d = p.s;   // a small crack across the worn paper
    const K = [[-0.11, -0.05], [-0.03, 0.02], [0.02, -0.03], [0.1, 0.04]].map(([u, v]) => SE_X([p.c[0] + u * d * w, p.c[1] + v * w]));
    ink(K, { w: 4, color: '#7d826a', amt: 0.4, key: 'SEk' + c.i, alpha: al });
  }
  if (c.tr != null && TT >= c.tr) {
    const s = springEase(TT - c.tr, SPRING.playful.k, SPRING.playful.d);
    if (s > 0.05) cut(SE_panelPts(c.i, s), COL.chl, { key: 'leafg' + c.i, tear: 0.35, amt: 0.5, sb: 3, sy: 2, grain: 0.3, crayon: COL.chlD, crAl: 0.16, crPer: 70 });
    return 0;
  }
  return w > 0.3 ? 1 : 0;
}
// the repair loop ring: two curved arrows chasing each other (clockwise), turned by angle a
function SE_ring(a, col = COL.textD) {
  const [x, y, r] = SE_RING;
  cut(ellipsePts(x, y, r + 30, r + 30, 0, 28), '#fbf6ea', { key: 'SEringbg', tear: 0.6, sb: 6, sy: 3, grain: false });
  for (let k = 0; k < 2; k++) {
    const a0 = a + k * Math.PI + 0.35, a1 = a + k * Math.PI + Math.PI - 0.35;
    ink(arcPts(x, y, r, a0, a1, 14), { w: 8, color: col, amt: 0.2, key: 'SErg' + k });
    const E = [x + Math.cos(a1) * r, y + Math.sin(a1) * r], tx = -Math.sin(a1), ty = Math.cos(a1), nx = Math.cos(a1), ny = Math.sin(a1), h = 20;
    ink([[E[0] - tx * h + nx * h * 0.6, E[1] - ty * h + ny * h * 0.6], E, [E[0] - tx * h - nx * h * 0.6, E[1] - ty * h - ny * h * 0.6]], { w: 8, color: col, amt: 0.2, key: 'SErh' + k });
  }
}

// ---------------------------------------------------------------------
//  RENEW (18.0–23.75) — "Nắng làm diệp lục hỏng dần mỗi ngày, nên suốt mùa hè cây phải làm mới nó liên tục."
// ---------------------------------------------------------------------
const SE_RENEW = [6, 1, 7, 0].map((i, k) => { const tw = 19.08 + k * 0.92; return { i, tw, tr: tw + 0.75 }; });
SCENES.renew = function () {
  branchWorld({ sky: COL.sky, sideLeaves: { green: 1, red: 0, warm: 0.3 } });
  // the sun flares a little each time a panel wears
  const fl = Math.max(0, ...SE_RENEW.map((c) => Math.sin(Math.PI * seg(TT, c.tw - 0.1, c.tw + 0.5))));
  sunDisc(190, 505, 62 + 6 * fl, { k: 0.65 + 0.35 * fl, key: 'SEsun' });
  // the hero: winces while a panel is worn, smiles as the new one springs in
  const worn = SE_RENEW.find((c) => TT >= c.tw + 0.15 && TT < c.tr);
  const fixedRecently = SE_RENEW.some((c) => TT >= c.tr && TT < c.tr + 0.5);
  const mood = worn ? 'focus' : fixedRecently ? 'happy' : 'calm';
  const look = worn ? 0.8 * LF_PANELS[worn.i].s : 0.4 * Math.sin(TT * 1.3);
  heroLeaf(...HOME, { ...LEAF(TT), mood, look });
  for (const c of SE_RENEW) SE_cycle(c);
  // the loop: "hỏng" ↻ "làm mới"; the ring turns half a turn on each repair + a slow drift
  const ang = -Math.PI / 2 + TT * 0.5 + SE_RENEW.reduce((s, c) => s + Math.PI * springEase(TT - c.tr, SPRING.smooth.k, SPRING.smooth.d), 0);
  if (TT > ET('renew') + 0.6) SE_ring(ang);
  vlabel('hỏng', SE_RING[0], 700, VW('renew', 'hỏng'), 54, { col: COL.textD });
  vlabel('làm mới', SE_RING[0], 935, SE_RENEW[0].tr, 54);
  viTag('04', TITLES.renew);
};

// ---------------------------------------------------------------------
//  SIGNAL (23.75–29.75) — "Sang thu, ngày ngắn lại, đêm dài ra: cây ngừng làm diệp lục mới."
// ---------------------------------------------------------------------
const SE_tStop = VW('signal', 'ngừng');
const SE_SIGNAL = [{ i: 1, tw: 24.35, tr: 25.2 }, { i: 7, tw: 25.6, tr: 26.6 }, { i: 6, tw: 26.95, tr: null, tg: 29.1 }];
function SE_dial(day) {
  const [x, y, r] = SE_DIAL;
  cut(ellipsePts(x, y, r + 14, r + 14, 0, 36), '#fbf6ea', { key: 'SEdrim', tear: 0.6, sb: 8, sy: 4, grain: false });
  cut(ellipsePts(x, y, r, r, 0, 36), COL.night, { key: 'SEdn', tear: 0.3, shadow: false, grain: false });
  const h = day * Math.PI, P = [[x, y]];
  for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 - h + 2 * h * i / 24; P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  cut(P, COL.sky, { key: 'SEdd', tear: 0.2, shadow: false, grain: false });
  sunDisc(x, y - r * 0.55, 22, { k: 0.6, key: 'SEds' });
  moon(x + 8, y + r * 0.52 + 4 * Math.sin(TT * 2), 28, { key: 'SEdm' });
  // the clock hand: days going by
  const ha = -Math.PI / 2 + TT * TAU / 3;
  ink([[x, y], [x + Math.cos(ha) * r * 0.82, y + Math.sin(ha) * r * 0.82]], { w: 7, color: '#fbf6ea', amt: 0.2, key: 'SEdh' });
  dot(x, y, 10, '#fbf6ea');
}
SCENES.signal = function () {
  const tNgan = VW('signal', 'ngắn'), tDai = VW('signal', 'dài');
  const sky = mixC(COL.sky, COL.skyAut, EZ.io(seg(TT, VW('signal', 'thu'), tDai + 0.8)));
  branchWorld({ sky, sideLeaves: { green: 1, red: 0, warm: 0.3 } });
  const day = 0.6 - 0.11 * EZ.io(seg(TT, tNgan, VE('signal', 'lại'))) - 0.13 * EZ.io(seg(TT, tDai, VE('signal', 'ra')));
  SE_dial(day);
  vlabel('ngày ngắn', SE_DIAL[0], 712, tNgan, 52);
  vlabel('đêm dài', SE_DIAL[0], 778, tDai, 52);
  // the hero: looks at the dial, then wow when the loop stops
  const worn = SE_SIGNAL.find((c) => TT >= c.tw + 0.15 && (c.tr == null ? TT < SE_tStop : TT < c.tr));
  const mood = TT >= SE_tStop ? 'wow' : worn ? 'focus' : 'calm';
  const look = TT >= SE_tStop ? 0.8 : TT > tNgan - 0.3 ? -0.9 : 0.3 * Math.sin(TT * 1.3);
  heroLeaf(...HOME, { ...LEAF(TT), mood, look });
  for (const c of SE_SIGNAL) SE_cycle(c);
  // the loop slows and stops on "ngừng"
  const tc = Math.min(TT, SE_tStop);
  const ang = -Math.PI / 2 + tc * 0.35 + SE_SIGNAL.reduce((s, c) => s + (c.tr == null ? 0 : Math.PI * springEase(TT - c.tr, SPRING.heavy.k, SPRING.heavy.d)), 0);
  const jolt = 0.12 * Math.sin(Math.PI * seg(TT, SE_tStop, SE_tStop + 0.35));
  SE_ring(ang + jolt);
  vlabel('hỏng', SE_RING[0], 700, ET('signal') - 1, 54, { col: COL.textD });
  const tX = VW('signal', 'cây');
  if (TT < tX) vlabel('làm mới', SE_RING[0], 935, ET('signal') - 1, 54);
  else tag('✕ làm mới', 772, 945, 50, { s: lerp(0.55, 1, springEase(TT - tX, SPRING.playful.k, SPRING.playful.d)), rot: -0.03 + 0.015 * Math.sin(TT * 2.2) * (1 - seg(TT, 28.4, 29.0)) });
  viTag('05', TITLES.signal);
};

// ---------------------------------------------------------------------
//  DRAIN (29.75–35.5, silence 34.75–35.5) — "Lá phân giải diệp lục, thu hồi chất đạm gửi về cành, để dành cho năm sau..."
// ---------------------------------------------------------------------
// 4 parcels: pop out of a shrinking panel (0.25 s), route around the face to the lower midrib (A), slide down the
// midrib + petiole (B, 0.7 s), then left along the branch (C) and slip into the bark at x ≈ 115 (sink)
const SE_PARCELS = [8, 9, 0, 6].map((i, k) => ({ i, tp: VW('drain', 'hồi') + k * 0.36 }));
const SE_PT = { pop: 0.25, A: 0.6, B: 0.7, C: 1.0, sink: 0.3 };
const SE_brY = (x) => 1100 + (640 - x) / 700 * 38;   // the branch's centre line
function SE_routeA(i) {
  const p = LF_PANELS[i], [cu, cv] = p.c, s = p.s;
  const U = cv > 0.45 ? [[cu, cv], [0, 0.72]] : [[cu, cv], [s * 0.42, Math.max(cv, -0.1)], [s * 0.44, 0.38], [s * 0.2, 0.62], [0, 0.72]];
  return U.map(SE_X);
}
function SE_parcelAt(q) {   // -> [x, y, scale, onBranch] or null
  const t = TT - q.tp, T = SE_PT;
  if (t < 0) return null;
  const sc0 = clamp(pop(q.tp));
  let tt = t - T.pop;
  if (tt < 0) { const c = SE_X(LF_PANELS[q.i].c); return [c[0], c[1], sc0, false]; }
  if (tt < T.A) { const [x, y] = pointAt(SE_routeA(q.i), EZ.io(tt / T.A)); return [x, y, 1, false]; }
  tt -= T.A;
  const top = SE_X([0, 0.72]), a = BW.attach;
  if (tt < T.B) { const u = EZ.io(tt / T.B); return [top[0], lerp(top[1], a[1] - 4, u), 1, false]; }
  tt -= T.B;
  if (tt < T.C) { const x = lerp(a[0], 135, EZ.io(tt / T.C)); return [x, SE_brY(x) - 6, 1, true]; }
  tt -= T.C;
  if (tt < T.sink) { const u = tt / T.sink, x = lerp(135, 112, u); return [x, SE_brY(x) - 6 + 10 * u, 1 - EZ.i2(u), true]; }
  return null;
}
SCENES.drain = function () {
  const L = LEAF(TT), tPhan = VW('drain', 'phân');
  branchWorld({ sideLeaves: { green: L.green, red: 0, warm: L.warm } });
  ptag('phân giải', 235, 520, tPhan, 54, { rot: -0.05 + 0.02 * Math.sin(TT * 1.8) });
  if (TT > tPhan + 0.3) simpleArrow(330, 575, 410, 640, { part: EZ.o2(seg(TT, tPhan + 0.3, tPhan + 0.8)), key: 'SEpa' });
  const mood = TT < tPhan ? 'calm' : TT < VW('drain', 'gửi') ? 'focus' : 'wow';
  const look = TT > VW('drain', 'gửi') ? -0.7 : 0.25 * Math.sin(TT * 1.5);
  heroLeaf(...HOME, { ...L, mood, look });
  for (const q of SE_PARCELS) {
    const r = SE_parcelAt(q); if (!r) continue;
    const [x, y, k, onB] = r, s = 24 * k;
    if (s < 4) continue;
    parcel(x, y, s, { a: onB ? 0.05 : -0.1 + 0.08 * Math.sin(TT * 5 + q.i), key: 'SEpc' + q.i });
  }
  vlabel('cành ← đạm', 250, 1246, VW('drain', 'đạm'), 54);
  viTag('06', TITLES.drain);
};

// ---------------------------------------------------------------------
//  REVEAL (35.5–40.0) — the SLAM. "Thế là sắc vàng cam vốn ẩn bấy lâu hiện ra." Complete on frame one.
// ---------------------------------------------------------------------
SCENES.reveal = function () {
  branchWorld({ sideLeaves: { green: 0, red: 0, warm: 0.5 } });
  const tEnd = EE('reveal');
  // the tag in the sky (no pop: it is there on the cut)
  tag('vàng cam!', 745, 455, 64, { fill: COL.car, rot: -0.05 + 0.025 * Math.sin(TT * 1.7) });
  const wave = 1 - EZ.io(seg(TT, tEnd - 1.0, tEnd - 0.55));
  heroLeaf(...HOME, { ...LEAF(TT), mood: 'happy', wave, look: 0.2 * Math.sin(TT * 1.4) });
  // the one effect: four soft twinkles around the leaf (gone before the bridge)
  const tw = 1 - EZ.io(seg(TT, tEnd - 1.0, tEnd - 0.6));
  [[372, 600, 0], [708, 655, 1.6], [356, 905, 3.1], [728, 930, 4.4]].forEach(([x, y, ph]) => {
    const s = (22 + 10 * Math.sin(TT * 4 + ph)) * tw;
    if (s > 2) sparkle(x, y, s, '#fff4c8');
  });
  // on "ẩn": a ghost outline of a green panel lifts off and floats up and away
  const tA = VW('reveal', 'ẩn'), g = seg(TT, tA, tA + 1.25);
  if (g > 0 && g < 1) {
    const e = EZ.o2(g), P = SE_panelPts(6, 1.05).map(([x, y]) => [x - 70 * e + 10 * Math.sin(TT * 3), y - 260 * e]);
    ink([...P, P[0]], { w: 6, color: COL.chlL, alpha: 1 - EZ.i2(seg(g, 0.55, 1)), amt: 0.6, key: 'SEghost' });
  }
  viCaption(['vàng cam có sẵn từ lâu'], [0, 'vàng cam'], { now: true, col: COL.car });
  viTagNow('07', TITLES.reveal);
};
