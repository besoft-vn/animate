// =====================================================================
//  PROPS — gps (director's shared helpers; scene agents use them, never edit them)
//  Style: math (manim look: near-black flat stage, clean vector strokes, serif type that is Written on, no grain,
//  no boil). KHUNG HÌNH GỌN: one subject per frame, ≤ 12 small objects, each r ≥ 18; never fields of dots/stars.
//  Text: serif (MATH_SERIF renders Vietnamese), ≥ 50 px, inside x 60–940, never below y 1260.
//  Colour = one meaning (keep it everywhere: figure, labels, readouts):
//    BLUE   (COL.sig)  = the satellite's radio signal (arcs, pulses, the signal path)        only
//    YELLOW (COL.time) = time and clocks (atomic clock face, Δt, "giờ", the time readouts)    only
//    TEAL   (COL.dist) = distance and the distance spheres/circles (d, mặt cầu, radius)       only
//    RED    (COL.err)  = error (the phone's clock offset, the 300 m miss, the crossed arrow)   only
//    GOLD   (COL.you)  = YOUR position (the map pin, the found point)                        only
//    greys = satellites, phone, Earth outline, guides.  pi-blue = the hero only.
// =====================================================================
const COL = {
  sig: MC.blue, time: MC.yellow, dist: MC.teal, err: MC.red, you: MC.gold,
  dev: MC.grey, devD: MC.greyC, guide: MC.greyD, text: MC.white, textD: MC.grey,
};
const VFONT = MATH_SERIF;

// ---- the shared DIAGRAM geometry (acts travel → dist → sphere → three → err → four use the SAME layout, so beats
// continue on one picture with no bridge). The ground (Earth's surface) is a gentle arc; YOU stand at GEO.P.
// Satellites S1..S4 (S4 appears only in "four"). Every circle "through you" has radius |Si − P|.
const GEO = {
  P: [470, 1080],                                   // you (the phone) on the ground
  ground: { cx: 470, cy: 1080 + 2600, r: 2600 },    // Earth's surface: a huge circle whose top passes through P
  S: [[220, 470], [560, 420], [860, 600], [110, 820]],
};
GEO.R = GEO.S.map(([x, y]) => Math.hypot(x - GEO.P[0], y - GEO.P[1]));   // true distances (px)
GEO.ang = GEO.S.map(([x, y]) => Math.atan2(GEO.P[1] - y, GEO.P[0] - x)); // angle from Si towards P

// ---- text (serif, never boils). vt = Written text (p 0..1 from runS), vtNow = already written
const vt = (str, x, y, size, p, o = {}) => writeText(typeof str === 'string' ? [{ s: str, c: o.col ?? COL.text, it: o.it }] : str, x, y, size, p, { align: o.align ?? 'center', alpha: o.al ?? 1, lag: o.lag ?? 0.8 });
const vtNow = (str, x, y, size, o = {}) => vt(str, x, y, size, 1, o);

// ---- the section tag top-left: grey number + rule + white label (≥ 50 px), Written at era start, drawn after the camera
function viTagDraw(num, label, now) {
  const p = now ? 1 : runS(E0 + 0.15, 0.8);
  if (p <= 0.001) return;
  ctx.save(); ctx.font = fontM(44); const w = ctx.measureText(num).width; ctx.restore();
  writeText([{ s: num, c: MC.greyC }], 70, 330, 44, p, { align: 'left' });
  segLine(70 + w + 14, 316, 70 + w + 14 + 44 * smoothM(p), 316, MC.greyD, 3, 1);
  writeText([{ s: label, c: COL.text }], 70 + w + 74, 332, 52, p, { align: 'left', lag: 0.8 });
}
const viTag = (num, label) => { const f = () => viTagDraw(num, label, false); if (DEFER) DEFER.push(f); else f(); };
const viTagNow = (num, label) => { const f = () => viTagDraw(num, label, true); if (DEFER) DEFER.push(f); else f(); };

// ---- a caption card (manim BackgroundRectangle), y ≈ 1190 (keep ≤ 1250). segs: string or [{ s, c }]. at: s after era start
function viCaption(segs, at = 0.5, y = 1190, size = 56) { const f = () => mathCard(segs, CX, y, size, runS(E0 + at, 0.9)); if (DEFER) DEFER.push(f); else f(); }

// ---- a satellite (grey): a body box, two solar panels (with 2 cell lines each) and a small dish pointing DOWN-ish at
// angle `aim` (radians, default straight down = PI/2). (x, y) = body centre; s = 1 is a 70×70 body, 110×46 panels.
// o.p: ShowCreation progress; o.al alpha; o.tilt rotates the whole craft (radians). Returns { dish: [x, y] } = the
// antenna point the signal leaves from.
function satellite(x, y, s = 1, o = {}) {
  const al = o.al ?? 1, p = o.p ?? 1, tilt = o.tilt ?? 0, aim = o.aim ?? Math.PI / 2;
  const dish = [x + Math.cos(aim) * 62 * s, y + Math.sin(aim) * 62 * s];
  if (al <= 0 || p <= 0) return { dish };
  const R = (px, py) => [x + (px * Math.cos(tilt) - py * Math.sin(tilt)) * s, y + (px * Math.sin(tilt) + py * Math.cos(tilt)) * s];
  const rect = (l, t, w, h) => [R(l, t), R(l + w, t), R(l + w, t + h), R(l, t + h)];
  ctx.save(); ctx.globalAlpha = al;
  showCreation(rect(-35, -35, 70, 70), clamp(p * 1.5), { c: COL.dev, w: 5, closed: true, fill: 0.14 });
  const q = clamp(p * 1.5 - 0.4);
  for (const side of [-1, 1]) {
    const l = side < 0 ? -160 : 50;
    segLine(...R(side * 35, 0), ...R(side * 50, 0), COL.dev, 4 * s, q);
    showCreation(rect(l, -23, 110, 46), q, { c: COL.dev, w: 4, closed: true, fill: 0.08 });
    for (const k of [1, 2]) segLine(...R(l + (110 * k) / 3, -23), ...R(l + (110 * k) / 3, 23), COL.guide, 3 * s, q);
  }
  // the dish: a short stem towards `aim` and a small arc cupped toward it
  const a = aim, st = [x + Math.cos(a) * 35 * s, y + Math.sin(a) * 35 * s];
  segLine(st[0], st[1], dish[0], dish[1], COL.dev, 5 * s, q);
  showCreation(arcPts(dish[0] - Math.cos(a) * 10 * s, dish[1] - Math.sin(a) * 10 * s, 20 * s, a - 1.0, a + 1.0, 14), q, { c: COL.dev, w: 5 });
  ctx.restore();
  return { dish };
}

// ---- an atomic clock face (yellow): circle + 12 ticks + two hands; `sec` drives the second hand. (x, y) centre, r ≥ 30.
function clockFace(x, y, r, sec, o = {}) {
  const al = o.al ?? 1, p = o.p ?? 1; if (al <= 0 || p <= 0) return;
  const c = o.c ?? COL.time;
  ctx.save(); ctx.globalAlpha = al;
  showCreation(arcPts(x, y, r, -Math.PI / 2, 1.5 * Math.PI, 48), p, { c, w: Math.max(4, r * 0.08), closed: true, fill: 0.08 });
  const q = clamp(p * 1.6 - 0.6);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; segLine(x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78, x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92, c, 3, q); }
  const am = -Math.PI / 2 + (sec / 60) * TAU, ah = -Math.PI / 2 + (sec / 3600) * TAU * 5;
  segLine(x, y, x + Math.cos(ah) * r * 0.5, y + Math.sin(ah) * r * 0.5, c, Math.max(4, r * 0.09), q);
  segLine(x, y, x + Math.cos(am) * r * 0.8, y + Math.sin(am) * r * 0.8, c, Math.max(3, r * 0.05), q);
  mDot(x, y, Math.max(4, r * 0.07), c, q);
  ctx.restore();
}

// ---- the phone (grey outline). (x, y) centre, s = 1 is 260 × 500. screen(l, t, w, h) draws inside the screen (clipped).
function phone(x, y, s = 1, o = {}) {
  const al = o.al ?? 1, p = o.p ?? 1, w = 260 * s, h = 500 * s, l = x - w / 2, t = y - h / 2, r = 34 * s;
  if (al <= 0 || p <= 0) return { l, t, w, h };
  ctx.save(); ctx.globalAlpha = al;
  const P = [...arcPts(l + w - r, t + r, r, -Math.PI / 2, 0, 8), ...arcPts(l + w - r, t + h - r, r, 0, Math.PI / 2, 8), ...arcPts(l + r, t + h - r, r, Math.PI / 2, Math.PI, 8), ...arcPts(l + r, t + r, r, Math.PI, 1.5 * Math.PI, 8)];
  showCreation(P, clamp(p * 1.4), { c: COL.dev, w: 6, closed: true, fill: 0.06 });
  if (o.screen && p > 0.6) {
    const sl = l + 18 * s, st = t + 58 * s, sw = w - 36 * s, sh = h - 116 * s;
    ctx.save(); ctx.beginPath(); ctx.rect(sl, st, sw, sh); ctx.clip(); ctx.globalAlpha = al * clamp(p * 2.5 - 1.5);
    o.screen(sl, st, sw, sh); ctx.restore();
  }
  segLine(x - 30 * s, t + 30 * s, x + 30 * s, t + 30 * s, COL.devD, 5 * s, clamp(p * 2 - 1));
  ctx.restore();
  return { l, t, w, h };
}

// ---- YOUR position: a gold map pin whose TIP is at (x, y). s = 1 is ~44 px wide, 64 tall. p: grows in.
function youPin(x, y, s = 1, p = 1, al = 1) {
  if (p <= 0 || al <= 0) return;
  const k = s * smoothM(p), r = 22 * k, cy = y - 42 * k;
  ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = COL.you; ctx.beginPath();
  ctx.moveTo(x, y); ctx.arc(x, cy, r, Math.PI * 0.82, Math.PI * 0.18); ctx.closePath(); ctx.fill();
  ctx.fillStyle = MC.bg; ctx.beginPath(); ctx.arc(x, cy, r * 0.42, 0, TAU); ctx.fill(); ctx.restore();
}

// ---- the signal (blue). sigArcs: few thick wave-front arcs leaving (x, y) toward angle `dir` (radians), spreading at
// `speed` px/s from r0 to r1, fading. sigPulse: one bright blue dot + short tail travelling A → B with progress u (0..1).
function sigArcs(x, y, t, o = {}) {
  const n = o.n ?? 3, r0 = o.r0 ?? 30, r1 = o.r1 ?? 420, sp = o.speed ?? 180, dir = o.dir ?? Math.PI / 2, half = o.half ?? 0.45, al = o.al ?? 1;
  if (al <= 0) return;
  const span = r1 - r0, gap = span / n;
  for (let i = 0; i < n; i++) {
    const r = r0 + mod(t * sp + i * gap, span), f = 1 - (r - r0) / span, k = Math.min(1, (r - r0) / 30) * f;
    if (k > 0.02) showCreation(arcPts(x, y, r, dir - half, dir + half, 30), 1, { c: COL.sig, w: o.w ?? 7, al: al * k });
  }
}
function sigPulse(A, B, u, o = {}) {
  if (u <= 0 || u >= 1.0001) return;
  const x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u), tl = o.tail ?? 0.12, u0 = Math.max(0, u - tl);
  segLine(lerp(A[0], B[0], u0), lerp(A[1], B[1], u0), x, y, COL.sig, 8, 1, 0.6 * (o.al ?? 1));
  glowAt(x, y, 46, COL.sig, 0.45 * (o.al ?? 1)); mDot(x, y, 18, COL.sig, o.al ?? 1);
}

// ---- the ground: the arc of Earth's surface through GEO.P (grey line + very faint fill below), x from 40 to 1040
function groundArc(p = 1, al = 1) {
  const g = GEO.ground, a0 = Math.atan2(-Math.sqrt(g.r * g.r - (40 - g.cx) ** 2), 40 - g.cx), a1 = Math.atan2(-Math.sqrt(g.r * g.r - (1040 - g.cx) ** 2), 1040 - g.cx);
  const P = arcPts(g.cx, g.cy, g.r, a0, a1, 80);
  ctx.save(); ctx.globalAlpha = 0.07 * al; ctx.fillStyle = COL.devD; ctx.beginPath(); P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineTo(1040, 1500); ctx.lineTo(40, 1500); ctx.closePath(); ctx.fill(); ctx.restore();
  showCreation(P, p, { c: COL.dev, w: 5, al });
}

// ---- a distance circle (teal) of radius r around satellite i (2-D slice of the sphere). Draw only the arc within
// ±span (radians) of the direction to P, so the frame stays clean; o.full draws the whole circle (clipped by canvas).
// o.p ShowCreation, o.w width, o.c colour override (red for the wrong-clock circles), o.fill faint disk fill.
function distArc(i, r, o = {}) {
  const [sx, sy] = GEO.S[i], a = GEO.ang[i], span = o.full ? Math.PI : (o.span ?? 0.5), p = o.p ?? 1;
  if (p <= 0) return;
  if (o.fill) { ctx.save(); ctx.globalAlpha = o.fill; ctx.fillStyle = o.c ?? COL.dist; ctx.beginPath(); ctx.arc(sx, sy, r, 0, TAU); ctx.fill(); ctx.restore(); }
  showCreation(arcPts(sx, sy, r, a - span, a + span, o.full ? 160 : 60), p, { c: o.c ?? COL.dist, w: o.w ?? 6, al: o.al ?? 1 });
}

// ---- the hero at its contract spot: (x, y, r) as in BR. Same drawing as the bridge (STYLE.hero), so joins are seamless.
function heroAt(x, y, r = 100, o = {}) { piHero(x, y + r * 0.68, r / 110, { key: 'hero', ...o }); }
