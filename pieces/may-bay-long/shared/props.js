// =====================================================================
//  SHARED PROPS — "Máy bay nặng hàng trăm tấn sao bay được?" (long form, 6 chapters). Owned by the director: chapter
//  agents USE these, never edit them (chapter-only helpers go in your sc.js with your chapter prefix, e.g. c3_hand()).
//  Loaded right after the sketchbook kit, before the chapter's scene file.
//
//  COLOUR = MEANING (one colour, one meaning, across all 6 chapters):
//    TERRACOTTA (SK.terra)     the hero only: "Gió", a little parcel of air (heroAir / hero) that rides over the wing
//    BLUE (COL.air/airL/airD)  AIR and airflow: flow lines, chevrons, air pushed down, pressure zones
//                              (low pressure = pale airL, few strokes; high pressure = deeper air, dense strokes)
//    GREEN (COL.lift/liftD)    LIFT only (the up force on the wing / hand / plane)
//    GRAPHITE (SK.graphL)      weight (down) and thrust (forward) arrows — never green, never yellow
//    ORANGE (COL.heat)         heat only (hot day in ch5: shimmering hot air) — never for lift
//    YELLOW (COL.sun)          the Sun only, and ONE highlighter word per page (highlight())
//    RED marker (SK.red)       one stamp / cross / underline per page (the chapter tag underline counts)
//  SIZES at 1920×1080: labels 44–64 px, ≤ 5 words, beside the thing; never repeat the narration as text.
//  SAFE: text in x 160–1760, y 120–960. Nothing important in y > 960 (YouTube captions).
//  GLOBALS you may MUTATE in your sc.js (never redeclare): WING {x,y,c,aoa} (airfoil + flow lines),
//  PLANE {x,y,s} (planeSide default), RUNWAY_Y. HR = default hero radius.
// =====================================================================
const COL = {
  air: '#4a86c8', airL: '#9cc3ea', airD: '#2f5f95',
  lift: '#4f9d69', liftD: '#2f7347', heat: '#e8913a', heatD: '#c46a22',
  sun: '#f7d64a', sunD: '#d9b21e', sky: '#cfe2f2', ground: '#b9ad97', metal: '#d8d2c6',
};
const WING = { x: 960, y: 540, c: 760, aoa: 0.1 };
const PLANE = { x: 900, y: 700, s: 1 };
let RUNWAY_Y = 900;
const HR = 60;
if (!SK.sheet) SK.sheet = '#fffdf6';
if (!SK.graphL) SK.graphL = '#9a948b';
// ---- alpha group
function alphaDo(a, f) { if (a <= 0.005) return; ctx.save(); ctx.globalAlpha *= clamp(a); f(); ctx.restore(); }
// ---- a short hand-lettered label (Pangolin: Vietnamese-safe), centred by default; returns [x0, x1]
const label = (str, x, y, size = 52, o = {}) => handLetter(str, x, y, size, { face: 'hand', align: o.align ?? 'center', col: o.col ?? SK.ink, reveal: o.reveal ?? 1, key: o.key ?? ('lb' + str), rot: o.rot });
// a label written on at t0 over d, faded out over [t1 - 0.3, t1] (t1 null = stays)
function labelAt(str, x, y, size, t0, t1, o = {}) {
  const f = t1 == null ? 1 : 1 - seg(TT, t1 - 0.3, t1); if (TT < t0 || f <= 0) return;
  alphaDo(f * (o.a ?? 1), () => label(str, x, y, size, { ...o, reveal: ev(t0, o.d ?? 0.4) }));
}
// ---- the chapter tag: masking tape + hand lettering + red underline, top-left at screen size (DEFER: drawn after the camera)
function chTagDraw(str, now) {
  const size = 54, w = letterW(str, size, 'hand'), x = 170, y = 168;
  tapeStrip(x + w / 2, y - size * 0.3, w + 60, -0.03, 'chtape' + str, size * 1.15);
  const [x0, x1] = handLetter(str, x, y, size, { face: 'hand', align: 'left', reveal: now ? 1 : ev(0.15, 0.4), key: 'chtag' + str, jit: 0.7 });
  underline(x0, x1, y + 18, { col: SK.red, w: 4, key: 'chtagu' + str, part: now ? 1 : ev(0.55, 0.25) });
}
// chTag(): call once per frame from every era of the chapter (it reads CH_NUM / CH_TITLE); fades out after 6 s
const chTag = (o = {}) => {
  const a = o.a ?? (1 - seg(TT, 6, 6.6)); if (a <= 0.005) return;
  const f = () => alphaDo(a, () => chTagDraw(CH_NUM + '. ' + CH_TITLE, o.now)); if (DEFER) DEFER.push(f); else f();
};
// ---- the hero (terracotta doodle person who lives in the room). r ≈ 60–90 at 1920×1080. o: mood, look, arms, legs, step, sx, sy, rot
const hero = (x, y, r = 70, o = {}) => doodleHero(x, y, r, { key: 'hero', ...o });
// ---- the Sun: a highlighter disc, scribble-coloured, ink rim, short boiling rays. o.part 0..1 writes it on; o.rays (0..1)
function drawSun(x, y, r, o = {}) {
  const key = o.key ?? 'sun', part = o.part ?? 1; if (part <= 0) return;
  const P = loopPts(x, y, r, r, 0.06);
  if (part > 0.4) { gfill(P, COL.sun, { key: key + 'f', a: seg(part, 0.4, 0.7) }); scribbleFill(P, COL.sunD, { key: key + 's', gap: Math.max(9, r * 0.12), w: 3, part: seg(part, 0.5, 1), base: 0.0 }); }
  gline(P, { w: Math.max(3.5, r * 0.05), key: key + 'o', part: seg(part, 0, 0.5) });
  const rays = (o.rays ?? 1) * seg(part, 0.6, 1);
  if (rays > 0) for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU + 0.13, r0 = r * 1.18, r1 = r * (1.42 + 0.08 * ((i + B) % 2));
    gline([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * lerp(r0, r1, rays), y + Math.sin(a) * lerp(r0, r1, rays)]], { w: Math.max(3, r * 0.045), key: key + 'r' + i, col: SK.ink, second: false, amp: 0.6 });
  }
}
// ---- an arrow in ink/graphite from a to b (written on), head flicks in last
function arrow(a, b, o = {}) {
  const part = o.part ?? 1; if (part <= 0) return;
  const P = o.bend ? [a, [(a[0] + b[0]) / 2 + o.bend[0], (a[1] + b[1]) / 2 + o.bend[1]], b] : [a, b];
  const Q = resample(P, false, 10), S = writeOn(Q, seg(part, 0, 0.85)); if (!S || S.length < 2) return;
  (o.pencil ? gpencil : gline)(S, { w: o.w ?? 4, key: o.key ?? 'arr', col: o.col ?? SK.ink, second: false, a: o.a });
  if (part > 0.85) { const e = Q[Q.length - 1], d = Q[Q.length - 3], an = Math.atan2(e[1] - d[1], e[0] - d[0]), h = o.head ?? 22, k = seg(part, 0.85, 1);
    for (const s of [-1, 1]) gline([e, [e[0] - Math.cos(an + s * 0.45) * h * k, e[1] - Math.sin(an + s * 0.45) * h * k]], { w: o.w ?? 4, key: (o.key ?? 'arr') + 'h' + s, col: o.col ?? SK.ink, second: false }); }
}
// ---- a thermometer at (x, y) (bulb centre), height h, level 0..1 (mercury colour: terracotta-free: ink red marker)
function thermo(x, y, h, level, o = {}) {
  const w = 22, top = y - h;
  gfill(sketchBox(x - w / 2, top, w, h, w / 2), SK.paper, { key: 'thf' });
  const lv = clamp(level), my = y - 20 - lv * (h - 40), col = o.cold ? COL.cold : COL.heat;
  ctx.fillStyle = col; ctx.fillRect(x - 6, my, 12, y - my);
  gfill(loopPts(x, y + 8, 24, 24, 0), col, { key: 'thb' });
  gline(sketchBox(x - w / 2, top, w, h, w / 2), { w: 3.5, key: 'tho' }); gline(loopPts(x, y + 8, 26, 26, 0.08), { w: 3.5, key: 'thbo' });
  for (let i = 1; i < 6; i++) gpencil([[x + w / 2, top + i * h / 6], [x + w / 2 + 12, top + i * h / 6]], { w: 2, key: 'tht' + i, a: 0.7 });
}
// ---- KHÔNG ĐƠ (no still frames): a gentle breathing camera for an era: ≤ 4 % push and a small drift; identity at both ends
function breathe(id, o = {}) { const z = o.z ?? 0.04, p = o.p ?? [960, 540];
  const u = seg(TT, ET(id) + 0.3, EE(id) - 0.3), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + z * k, p, to: [p[0] + (o.dx ?? 14) * Math.sin(2 * Math.PI * u), p[1] + (o.dy ?? 10) * Math.sin(Math.PI * u)] }); }

// =====================================================================
//  AIRPLANE WORLD (shared by all chapters) — from pieces/may-bay/src/props.js
// =====================================================================
// ---- THE HERO: one parcel of air = doodleHero (terracotta) + optional little graphite wind ticks behind it showing
// which way it is moving. o: everything doodleHero takes, plus wind (0..1 strength), dir (rad, direction of travel).
function heroAir(x, y, r = HR, o = {}) {
  const k = clamp(o.wind ?? 0);
  if (k > 0) {
    const d = o.dir ?? 0, ca = Math.cos(d), sa = Math.sin(d);
    for (let i = -1; i <= 1; i++) {
      const bx = x - ca * r * 1.35 - sa * i * r * 0.45, by = y - sa * r * 1.35 + ca * i * r * 0.45, L = r * (0.9 - Math.abs(i) * 0.3) * k;
      gpencil([[bx, by], [bx - ca * L, by - sa * L]], { w: 3, key: (o.key || 'hero') + 'wt' + i, a: 0.7 });
    }
  }
  return doodleHero(x, y, r, o);
}

// ---- a chunky hand-drawn force arrow from (x0, y0) to (x1, y1): colour scribble inside an ink outline.
// o: { col (fill), w (shaft width, 44), head (head length, 1.6*w), part (grow 0..1 from the tail), key, a }
// LIFT: col COL.lift. Air pushed down: COL.air. Thrust / weight: SK.graphL (graphite) — never yellow.
function forceArrow(x0, y0, x1, y1, o = {}) {
  const k = clamp(o.part ?? 1); if (k <= 0.01) return;
  const L = Math.hypot(x1 - x0, y1 - y0) * k, ux = (x1 - x0) / Math.hypot(x1 - x0, y1 - y0), uy = (y1 - y0) / Math.hypot(x1 - x0, y1 - y0);
  const w = o.w ?? 44, hl = Math.min(o.head ?? w * 1.6, L * 0.6), nx = -uy, ny = ux, sl = L - hl;
  const pt = (s, n) => [x0 + ux * s + nx * n, y0 + uy * s + ny * n];
  const P = [pt(0, -w / 2), pt(sl, -w / 2), pt(sl, -w), pt(L, 0), pt(sl, w), pt(sl, w / 2), pt(0, w / 2), pt(0, -w / 2)];
  const key = o.key || 'fa';
  gfill(P, SK.sheet || '#fffdf6', { a: 1, key: key + 'p' });
  scribbleFill(P, o.col || SK.graphL || '#9a948b', { key: key + 's', gap: 12, w: 4, base: 0.45, a: o.a ?? 0.9 });
  gline(P, { w: 4.5, key: key + 'o', a: o.a ?? 1 });
}

// ---- the airliner, side view, nose LEFT. Centre (x, y), scale s (1 = ~820 px long). The main wheels touch y + 140*s
// when gear = 1 and rot = 0. o: { rot (pitch, rad, + = nose up, about the main wheels), gear (0 up .. 1 down),
// part (pencil -> ink write-on 0..1), exhaust (0..1: graphite heat-shimmer strokes behind the engine), key }
const PLANE_MAIN = [40, 140];                                    // local: the main wheels' contact point (pivot for rot)
function planeSide(x, y, s = 1, o = {}) {
  const key = o.key || 'pl', part = o.part ?? 1, rot = o.rot ?? 0, g = clamp(o.gear ?? 1);
  ctx.save();
  ctx.translate(x + PLANE_MAIN[0] * s, y + PLANE_MAIN[1] * s); ctx.rotate(-rot); ctx.scale(s, s); ctx.translate(-PLANE_MAIN[0], -PLANE_MAIN[1]);
  // landing gear (behind the body)
  if (g > 0.01) for (const [gx, gl] of [[-280, 48], [40, 62]]) {
    const yb = 60 + gl * g;
    gline([[gx, 50], [gx, yb]], { w: 6, key: key + 'gs' + gx, part });
    const wr = gx === 40 ? 19 : 15, W = loopPts(gx, yb + wr * 0.6, wr, wr, 0.05);
    gfill(W, SK.ink, { a: 0.85, key: key + 'gw' + gx }); gline(W, { w: 4, key: key + 'gwo' + gx, part });
  }
  // the tail fin
  const FIN = [[250, -58], [330, -225], [398, -225], [408, -52]];
  gfill(FIN, SK.sheet || '#fffdf6', { key: key + 'ff' }); litHatch(FIN, { key: key + 'fh', gap: 10, a: 0.35 });
  gline(FIN, { w: 5, key: key + 'fo', part });
  // the fuselage: rounded nose (left), tapering tail cone (right)
  const BODY = [...arcPts(-330, 0, 60, Math.PI / 2, Math.PI * 1.5, 14).map(([px, py]) => [-330 + (px + 330) * 1.45, py]),
    [300, -60], [412, -54], [416, -36], [230, 60], [-330, 60]];
  gfill(BODY, SK.sheet || '#fffdf6', { key: key + 'bf' });
  litHatch(BODY, { key: key + 'bh', gap: 12, a: 0.3, ly: 0.9, lx: 0.1, lr: 0.9 });
  gline(BODY, { w: 5.5, key: key + 'bo', part, closed: true });
  // cockpit + a short row of windows (few, big enough to read as windows, not specks)
  gline([[-392, -18], [-360, -30], [-330, -30], [-330, -14], [-392, -14]], { w: 4, key: key + 'ck', part });
  for (let i = 0; i < 9; i++) { const wx = -270 + i * 52; gline(loopPts(wx, -20, 9, 11, 0.05), { w: 3.2, key: key + 'w' + i, part, second: false }); }
  // the horizontal stabiliser (side-on sliver)
  gline([[300, -30], [420, -44], [395, -20], [300, -22]], { w: 4, key: key + 'hs', part });
  // the wing (side view: a thin swept sliver) and the engine under it
  const WG = [[-130, 18], [150, 22], [190, 44], [-110, 42]];
  gfill(WG, SK.sheet || '#fffdf6', { key: key + 'wf' }); gline(WG, { w: 4.5, key: key + 'wo', part, closed: true });
  const EN = sketchBox(-120, 64, 160, 66, 30, 0.02);
  gfill(EN, SK.sheet || '#fffdf6', { key: key + 'ef' }); litHatch(EN, { key: key + 'eh', gap: 9, a: 0.45 });
  gline(EN, { w: 5, key: key + 'eo', part });
  gline(loopPts(-118, 97, 12, 30, 0.05), { w: 4, key: key + 'ei', part });
  gline([[-60, 42], [-40, 64]], { w: 4, key: key + 'py', part });
  const ex = clamp(o.exhaust ?? 0);
  if (ex > 0) for (let i = 0; i < 3; i++) {
    const yy = 80 + i * 17, L = (70 + 40 * Math.sin(TT * 9 + i * 2)) * ex;
    gpencil([[50, yy], [50 + L * 0.5, yy - 5], [50 + L, yy + 2]], { w: 3, key: key + 'ex' + i, a: 0.75 });
  }
  ctx.restore();
}
// world position of a point given in planeSide's local coords (follows x, y, s, rot) — e.g. the engine [-40, 97],
// the wing [20, 30], the nose [-410, 0], the tail [410, -100]
function planePt(lx, ly, x = PLANE.x, y = PLANE.y, s = PLANE.s, rot = 0) {
  const dx = (lx - PLANE_MAIN[0]) * s, dy = (ly - PLANE_MAIN[1]) * s, c = Math.cos(-rot), sn = Math.sin(-rot);
  return [x + PLANE_MAIN[0] * s + dx * c - dy * sn, y + PLANE_MAIN[1] * s + dx * sn + dy * c];
}
// the runway: a long ink line at RUNWAY_Y with a few big dashed centre marks (they slide left with `slide` px to show speed)
function runway(o = {}) {
  const y = o.y ?? RUNWAY_Y, key = o.key || 'rw', sl = o.slide ?? 0;
  const xa = o.x0 ?? 60, xb = o.x1 ?? 1860, span = xb - xa + 240;
  gline([[xa, y], [xb, y]], { w: 5, key: key + 'l', part: o.part ?? 1 });
  const n = Math.ceil(span / 260) + 1;
  for (let i = 0; i < n; i++) { const x0 = ((i * 260 - sl) % span + span) % span + xa - 120; if (x0 + 120 < xa || x0 > xb) continue; gpencil([[Math.max(xa, x0), y + 40], [Math.min(xb, x0 + 120), y + 40]], { w: 7, key: key + 'd' + i, a: 0.6 * (o.part ?? 1) }); }
}

// ---- THE WING CROSS-SECTION (airfoil), leading edge LEFT, cambered ~4%, 12% thick, tilted nose-up by aoa.
// airfoilPts(cx, cy, c, aoa) -> closed outline (world). airfoil(o) draws it: { x, y, c, aoa, part, key, hatch }
function _foilLocal(c) {
  const N = 40, U = [], L = [], m = 0.045, p = 0.4;
  for (let i = 0; i <= N; i++) {
    const t = (1 - Math.cos(Math.PI * i / N)) / 2;
    const th = 0.12 * 5 * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t ** 3 - 0.1036 * t ** 4);
    const cb = t < p ? m / (p * p) * (2 * p * t - t * t) : m / ((1 - p) ** 2) * (1 - 2 * p + 2 * p * t - t * t);
    U.push([(t - 0.5) * c, -(cb + th) * c]); L.push([(t - 0.5) * c, -(cb - th) * c]);
  }
  return [...U, ...L.reverse()];
}
const airfoilPts = (cx = WING.x, cy = WING.y, c = WING.c, aoa = WING.aoa) => xform(_foilLocal(c), cx, cy, aoa);
function airfoil(o = {}) {
  const P = airfoilPts(o.x ?? WING.x, o.y ?? WING.y, o.c ?? WING.c, o.aoa ?? WING.aoa), key = o.key || 'foil';
  if ((o.part ?? 1) >= 1) { gfill(P, SK.sheet || '#fffdf6', { key: key + 'f' }); if (o.hatch !== false) litHatch(P, { key: key + 'h', gap: 10, a: 0.4 }); }
  gline(P, { w: 6, key: key + 'o', part: o.part ?? 1, closed: true });
  return P;
}
// the wing's leading / trailing edge in world coords (for the default WING)
const foilLE = () => xform([[-WING.c / 2, 0]], WING.x, WING.y, WING.aoa)[0];
const foilTE = () => xform([[WING.c / 2, 0]], WING.x, WING.y, WING.aoa)[0];

// ---- an AIRFLOW line past the default WING (air flows LEFT -> RIGHT). h = its height far upstream relative to WING.y
// (negative = above; keep |h| ≥ 110 so it never cuts the wing). It rises a little before the wing (upwash), follows
// the curve, and leaves the trailing edge bent DOWN (downwash) by `down` (0..1.5, default 1).
// flowPts(h, o) -> points; flowLine(h, o) draws it in COL.air: { x0, x1, down, part, w, key, col, a }
function flowPts(h, o = {}) {
  const c = WING.c, ca = Math.cos(WING.aoa), sa = Math.tan(WING.aoa), LEx = WING.x - c / 2 * ca, TEx = WING.x + c / 2 * ca;
  const d = Math.exp(-Math.abs(h) / 300), above = h < 0, dw = 120 * (o.down ?? 1), sm = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
  const surf = (xx) => (xx - WING.x) * sa;                           // the chord line's height (down positive)
  const P = [];
  for (let x = o.x0 ?? 50; x <= (o.x1 ?? 1030); x += 10) {
    // every term is continuous: the slope of the wing (upwash ahead, held behind), the wing's thickness/camber inside
    // the chord, and the downwash that builds from the leading edge to well behind the trailing edge
    let off = x < LEx ? sm(LEx - 300, LEx, x) * surf(LEx) : surf(Math.min(x, TEx));
    if (x > LEx && x < TEx) {
      const t = (x - LEx) / (TEx - LEx), th = 0.6 * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t * t + 0.2843 * t ** 3 - 0.1036 * t ** 4) * c;
      const cb = 0.045 * c * (t < 0.4 ? (0.8 * t - t * t) / 0.16 : (0.2 + 0.8 * t - t * t) / 0.36);
      off += -cb + (above ? -th * 0.9 : th * 0.35);
    }
    off += dw * sm(LEx, TEx + 320, x);
    P.push([x, WING.y + h + off * d]);
  }
  return P;
}
function flowLine(h, o = {}) {
  return gline(flowPts(h, o), { w: o.w ?? 5, col: o.col || COL.air, key: o.key || ('fl' + h), part: o.part ?? 1, a: o.a ?? 0.9, amp: 1.2 });
}
// a small blue chevron riding along a path at fraction u (0..1) — animate u with time so the air visibly MOVES
function flowChevron(P, u, o = {}) {
  const Q = resample(P, false, 8), i = Math.min(Q.length - 2, Math.max(0, Math.floor(clamp(u) * (Q.length - 1))));
  const [ax, ay] = Q[i], [bx, by] = Q[i + 1], an = Math.atan2(by - ay, bx - ax), s = o.s ?? 18;
  gline([[ax - Math.cos(an - 0.6) * s, ay - Math.sin(an - 0.6) * s], [ax, ay], [ax - Math.cos(an + 0.6) * s, ay - Math.sin(an + 0.6) * s]], { w: o.w ?? 5, col: o.col || COL.airD, key: (o.key || 'chv'), second: false });
}
// a soft blue "air zone" (pressure): a scribbled blob, light (low pressure) or deeper (high pressure). o: { col, part, key, a }
function airZone(cx, cy, rx, ry, o = {}) {
  const P = loopPts(cx, cy, rx, ry, 0.04);
  scribbleFill(P, o.col || COL.airL, { key: (o.key || 'az') + 's', gap: 16, w: 5, base: 0.3, part: o.part ?? 1, a: o.a ?? 0.7 });
  gpencil(P, { key: (o.key || 'az') + 'o', a: 0.6, part: o.part ?? 1 });
}

// ---- WORLD EXTRAS for the long video
// a side-view scooter (xe máy) icon, wheels on y, centre x, scale s (1 = ~180 px long). For "≈ 6.000 xe máy" piles.
function motorbike(x, y, s = 1, o = {}) {
  const key = o.key || 'mb', part = o.part ?? 1, lw = Math.max(2.5, 4.5 * s); alphaDo(o.a ?? 1, () => {
    const r = 24 * s, P = (L) => L.map(([a, b]) => [x + a * s, y + b * s]);
    // scooter body: rear cowl + floorboard + front shield (filled, so it never reads as a bicycle)
    const BODY = P([[-92, -30], [-80, -70], [-20, -78], [0, -56], [30, -40], [44, -100], [62, -104], [70, -40], [80, -24], [-92, -24]]);
    if (part >= 1) { gfill(BODY, o.fill || COL.metal, { key: key + 'bf' }); litHatch(BODY, { key: key + 'bh', gap: 8, a: 0.35 }); }
    gline(closeP(BODY), { w: lw, key: key + 'b', part });
    gline(P([[-82, -82], [-20, -88]]), { w: lw * 2, key: key + 's', part, second: false });          // seat
    gline(P([[52, -104], [48, -122], [26, -126]]), { w: lw, key: key + 'h', part });                  // handlebar
    for (const dx of [-66, 64]) { const W = loopPts(x + dx * s, y - r, r, r, 0.05);
      if (part >= 1) gfill(W, SK.ink, { key: key + 'wf' + dx, a: 0.85 }); gline(W, { w: lw, key: key + 'w' + dx, part }); }
  });
}
// a big flat open hand seen from the side (palm down), fingers pointing LEFT into the wind, tilted by ang (rad, + = leading
// edge up), centre (x, y), length L. Returns its outline. o: { part, key, fill (default SK.sheet) }
function handSide(x, y, L = 360, ang = 0, o = {}) {
  const key = o.key || 'hand', t = L / 360, part = o.part ?? 1;
  // fingertips LEFT (rounded), knuckles, thumb tucked under, wrist + sleeve on the RIGHT
  const loc = [[-180, 2], [-176, -12], [-150, -22], [-60, -30], [40, -36], [110, -40], [170, -34], [180, 26], [110, 30], [60, 34], [20, 46], [-20, 44], [-30, 30], [-100, 22], [-168, 16]];
  const P = xform(loc.map(([a, b]) => [a * t, b * t]), x, y, ang);
  if (part >= 1) { gfill(P, o.fill || '#f4dcc0', { key: key + 'f' }); litHatch(P, { key: key + 'h', gap: 10, a: 0.3 }); }
  gline(closeP(P), { w: 5, key: key + 'o', part });
  for (let i = 0; i < 3; i++) gpencil(xform([[-170 + i * 6, -6 + i * 7], [-70, -12 + i * 7]].map(([a, b]) => [a * t, b * t]), x, y, ang), { w: 2.5, key: key + 'fg' + i, a: 0.6 * part });
  gpencil(xform([[-30, 30], [40, 26]].map(([a, b]) => [a * t, b * t]), x, y, ang), { w: 2.5, key: key + 'th', a: 0.6 * part });
  const SL = xform([[170, -48], [270, -52], [270, 40], [176, 38]].map(([a, b]) => [a * t, b * t]), x, y, ang);
  if (part >= 1) gfill(SL, o.sleeve || COL.metal, { key: key + 'sf' });
  gline(closeP(SL), { w: 5, key: key + 'sl', part });
  return P;
}
// a pressure "pusher": n little push-arrows pressing on a surface (air pressure). From (x, y) pointing along ang (rad),
// strength k 0..1 sets length/density. Blue. o: { key, part, n, spread }
function pressArrows(x, y, ang, k = 1, o = {}) {
  const n = o.n ?? 4, sp = o.spread ?? 220, key = o.key || 'pa', part = o.part ?? 1; if (part <= 0) return;
  const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, L = 40 + 90 * k;
  for (let i = 0; i < n; i++) { const s = (i - (n - 1) / 2) * sp / Math.max(1, n - 1), bx = x + nx * s - ux * L, by = y + ny * s - uy * L;
    arrow([bx, by], [bx + ux * L, by + uy * L], { w: 3 + 3 * k, col: k > 0.5 ? COL.airD : COL.air, key: key + i, part, head: 14 + 8 * k }); }
}
// a thought bubble (ink) with its tail toward (tx, ty); content drawn by the caller inside [x, y, rx, ry]
function thoughtBubble(x, y, rx, ry, tx, ty, o = {}) {
  const key = o.key || 'tb', part = o.part ?? 1; if (part <= 0) return;
  const P = []; for (let i = 0; i <= 48; i++) { const a = i / 48 * TAU, bump = 1 + 0.07 * Math.abs(Math.sin(a * 5)); P.push([x + Math.cos(a) * rx * bump, y + Math.sin(a) * ry * bump]); }
  if (part >= 1) gfill(P, SK.sheet, { key: key + 'f' });
  gline(P, { w: 4, key: key + 'o', part });
  for (let i = 0; i < 2; i++) { const u = 0.45 + i * 0.3, cx = lerp(x, tx, u), cy = lerp(y + ry * 0.8, ty, u), r = 18 - i * 6;
    if (part > 0.6 + i * 0.2) gline(loopPts(cx, cy, r, r, 0.05), { w: 3.5, key: key + 'd' + i }); }
}
