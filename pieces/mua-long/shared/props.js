// =====================================================================
//  SHARED PROPS — "Vì sao có mùa?" (long form, 6 chapters). Owned by the director: chapter agents USE these, never
//  edit them (write chapter-only helpers in your own scene file with your chapter prefix, e.g. c3_flash()).
//  Loaded right after the sketchbook kit, before the chapter's scene file.
//
//  COLOUR = MEANING (one colour, one meaning, across all 6 chapters):
//    TERRACOTTA (SK.terra)      the hero only (doodleHero, via hero())
//    YELLOW (COL.sun/beam/lit)  the Sun and sunlight only: the sun disc, beams, the lit patch on the ground
//    GREY-BLUE (COL.sea/seaL)   water and cold: oceans on the globe, rain, a scarf/cold breath, the thermometer when cold
//    RED marker (SK.red)        one stamp or one underline per page (the chapter tag underline counts)
//    graphite / ink             everything else: globe outline, axis, orbit, arrows, guides, labels
//  SIZES at 1920×1080: labels 44–64 px (≥ 40), ≤ 3–5 words, beside the thing; never repeat the narration as text.
//  SAFE: text in x 160–1760, y 120–960. Nothing important in y > 960 (YouTube captions).
// =====================================================================
const COL = {
  sun: '#f7d64a', sunD: '#d9b21e', beam: '#fbefb0', lit: '#f9e27a',
  sea: '#5f86a6', seaL: '#cfe0ec',
};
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
// ---- the hero (terracotta doodle). r ≈ 60–90 at 1920×1080. o: mood, look, arms, legs, step, sx, sy, rot
const hero = (x, y, r = 70, o = {}) => doodleHero(x, y, r, { key: 'hero', ...o });
// a graphite scarf around the hero (cold): grey-blue knit, two tails
function heroScarf(x, y, r = 70, k = 1) {
  alphaDo(k, () => {
    const P = [[x - r * 0.8, y + r * 0.42], [x, y + r * 0.62], [x + r * 0.8, y + r * 0.42], [x + r * 0.78, y + r * 0.62], [x, y + r * 0.82], [x - r * 0.78, y + r * 0.62]];
    gfill(P, COL.sea, { key: 'scf', a: 0.9 }); gline(closeP(P), { w: 3.5, key: 'sco' });
    gline([[x + r * 0.45, y + r * 0.7], [x + r * 0.55, y + r * 1.25], [x + r * 0.32, y + r * 1.3]], { w: 3.5, key: 'sct', col: SK.ink });
  });
}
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
// ---- THE EARTH (side view, orthographic). The sun is to the LEFT unless o.sunAng says otherwise (radians, direction
//  FROM the earth TO the sun: Math.PI = left). tilt = axis tilt in DEGREES measured from screen-vertical; positive =
//  north pole leans to the RIGHT (away from a left-hand sun → northern WINTER); negative = leans LEFT (toward a
//  left-hand sun → northern SUMMER). Draws: paper disc, grey-blue sea wash, two simple graphite continents, equator
//  (ink), optional tropics/lat lines, the axis through both poles with an "N" by the north end, night half hatched.
//  o.part (0..1) writes it on; o.axis (0..1) draws the axis; o.night (0..1) hatches the night side; o.lats = [deg..]
//  Returns helpers: { pole: [x,y], south: [x,y], lat(phi) -> {a:[x,y], b:[x,y], c:[x,y]} the parallel at latitude phi
//  seen edge-on (a = sun-side end when sun is left/right, b = far end) }.
const TILT = 23.4;
function earthGeom(x, y, r, tiltDeg) {
  const t = tiltDeg * DEG, ux = Math.sin(t), uy = -Math.cos(t);            // axis unit vector (toward north) on screen
  const px = -uy, py = ux;                                                   // perpendicular (toward the right when tilt = 0)
  const pole = [x + ux * r * 1.0, y + uy * r * 1.0], south = [x - ux * r, y - uy * r];
  const lat = (phi) => { const s = Math.sin(phi * DEG), c = Math.cos(phi * DEG), cx = x + ux * r * s, cy = y + uy * r * s;
    return { c: [cx, cy], a: [cx - px * r * c, cy - py * r * c], b: [cx + px * r * c, cy + py * r * c] }; };
  return { ux, uy, px, py, pole, south, lat };
}
function drawEarth(x, y, r, o = {}) {
  const key = o.key ?? 'earth', part = o.part ?? 1; if (part <= 0) return earthGeom(x, y, r, o.tilt ?? 0);
  const tilt = o.tilt ?? 0, G = earthGeom(x, y, r, tilt), sunAng = o.sunAng ?? Math.PI;
  const disc = loopPts(x, y, r, r, 0, 0, 72);
  gfill(disc, SK.sheet ?? SK.paper, { key: key + 'p' });
  if (part > 0.3) {
    ctx.save(); gclip(disc);
    alphaDo(seg(part, 0.3, 0.6), () => { gfill(disc, COL.seaL, { key: key + 'sw', a: 0.75 });
      // two simple continents (graphite hatch), rotated with the axis so they read as "on the globe"
      const R = (lx, ly) => [x + (lx * G.px + ly * -G.ux) * r, y + (lx * G.py + ly * -G.uy) * r];
      const CONT = [[[-0.55, -0.62], [-0.15, -0.72], [0.25, -0.55], [0.18, -0.25], [-0.2, -0.12], [-0.5, -0.3]],
                    [[0.05, 0.05], [0.42, 0.0], [0.55, 0.3], [0.3, 0.62], [0.08, 0.45], [-0.05, 0.22]]];
      CONT.forEach((C, i) => { const P = C.map(([a, b]) => R(a, b)); gfill(P, '#cdbf9c', { key: key + 'cf' + i, a: 0.9 }); gpencil(closeP(P), { w: 2.6, key: key + 'co' + i, a: 0.8 }); });
    });
    // night side: hatch the half facing away from the sun
    const night = (o.night ?? 1) * seg(part, 0.6, 0.9);
    if (night > 0) { const nx = -Math.cos(sunAng), ny = -Math.sin(sunAng), H = [];
      for (let i = 0; i <= 36; i++) { const a = Math.atan2(ny, nx) - Math.PI / 2 + i / 36 * Math.PI; H.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
      ctx.save(); gclip(H); gfill(disc, '#3b3530', { key: key + 'nf', a: 0.28 * night }); ghatch(x - r, y - r, x + r, y + r, { ang: -0.7, gap: 11, col: SK.graph, w: 2.2, a: 0.75 * night, key: key + 'nh' }); ctx.restore(); }
    ctx.restore();
    // equator and other parallels, edge-on
    const lp = seg(part, 0.5, 0.8);
    const eq = G.lat(0); gline([eq.a, eq.b], { w: 3, key: key + 'eq', part: lp, second: false });
    for (const phi of o.lats ?? []) { const L = G.lat(phi); gpencil([L.a, L.b], { w: 2.4, key: key + 'lat' + phi, part: lp, a: 0.85 }); }
  }
  gline(loopPts(x, y, r, r, 0.07), { w: Math.max(4, r * 0.03), key: key + 'o', part: seg(part, 0, 0.4) });
  const ax = (o.axis ?? 1) * seg(part, 0.7, 1);
  if (ax > 0) {
    const ext = 1.32, a = [x - G.ux * r * ext, y - G.uy * r * ext], b = [x + G.ux * r * ext, y + G.uy * r * ext];
    gline([a, [lerp(a[0], b[0], ax), lerp(a[1], b[1], ax)]], { w: 4, key: key + 'ax', col: SK.ink, second: false });
    if (ax > 0.95 && o.nLabel !== false) label('B', b[0] + G.px * 34 + G.ux * 6, b[1] + G.py * 34 + G.uy * 6 + 16, 40, { key: key + 'N' });
  }
  return G;
}
// a dot on the globe (a city) at latitude phi, fraction u along the parallel (0 = sun-side end a, 1 = far end b)
function earthDot(G, phi, u, o = {}) { const L = G.lat(phi), p = [lerp(L.a[0], L.b[0], u), lerp(L.a[1], L.b[1], u)];
  ctx.fillStyle = o.col ?? SK.red; ctx.beginPath(); ctx.arc(p[0], p[1], o.r ?? 9, 0, TAU); ctx.fill(); gline(loopPts(p[0], p[1], (o.r ?? 9) + 3, (o.r ?? 9) + 3, 0.1), { w: 2.5, key: (o.key ?? 'dot') + phi }); return p; }
// ---- an orbit: graphite dashed ellipse, written on (part)
function drawOrbit(cx, cy, rx, ry, o = {}) {
  const P = loopPts(cx, cy, rx, ry, 0, 0, 120), part = o.part ?? 1;
  ctx.save(); ctx.setLineDash(o.dash ?? [18, 14]); gpencil(writeOn(P, part) ?? P, { w: o.w ?? 3, key: o.key ?? 'orb', a: o.a ?? 0.85, passes: 1 }); ctx.restore();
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
// ---- a sunbeam band from a to b with half-width w (yellow, see-through, graphite edges)
function beam(a, b, w, o = {}) {
  const part = o.part ?? 1; if (part <= 0) return; const e = [lerp(a[0], b[0], part), lerp(a[1], b[1], part)];
  const an = Math.atan2(e[1] - a[1], e[0] - a[0]), nx = -Math.sin(an) * w, ny = Math.cos(an) * w, w2 = o.w2 ?? w, nx2 = -Math.sin(an) * w2, ny2 = Math.cos(an) * w2;
  const P = [[a[0] + nx, a[1] + ny], [e[0] + nx2, e[1] + ny2], [e[0] - nx2, e[1] - ny2], [a[0] - nx, a[1] - ny]];
  gfill(P, COL.beam, { key: (o.key ?? 'bm') + 'f', a: o.a ?? 0.75 });
  gpencil([P[0], P[1]], { w: 2.4, key: (o.key ?? 'bm') + 'e1', a: 0.6 }); gpencil([P[3], P[2]], { w: 2.4, key: (o.key ?? 'bm') + 'e2', a: 0.6 });
}
// ---- a flashlight (torch): body along angle ang (radians, the direction the light goes), lens at (x, y), scale s
function flashlight(x, y, ang, s = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const P = [[-210 * s, -26 * s], [-40 * s, -26 * s], [0, -46 * s], [0, 46 * s], [-40 * s, 26 * s], [-210 * s, 26 * s]];
  gfill(P, '#d8d2c6', { key: 'flf' }); ctx.save(); gclip(P); ghatch(-220 * s, -50 * s, 10, 50 * s, { ang: 0.9, gap: 10, col: SK.graphL, w: 2, a: 0.6, key: 'flh' }); ctx.restore();
  gline(closeP(P), { w: 4, key: 'flo' }); gline([[-150 * s, -26 * s], [-150 * s, 26 * s]], { w: 3, key: 'flb', second: false });
  if (o.on !== false) { gfill(loopPts(0, 0, 10 * s, 42 * s, 0), COL.sun, { key: 'fll' }); }
  ctx.restore();
}
// ---- a thermometer at (x, y) (bulb centre), height h, level 0..1 (mercury colour: terracotta-free: ink red marker)
function thermo(x, y, h, level, o = {}) {
  const w = 22, top = y - h;
  gfill(sketchBox(x - w / 2, top, w, h, w / 2), SK.paper, { key: 'thf' });
  const lv = clamp(level), my = y - 20 - lv * (h - 40), col = o.cold ? COL.sea : SK.red;
  ctx.fillStyle = col; ctx.fillRect(x - 6, my, 12, y - my);
  gfill(loopPts(x, y + 8, 24, 24, 0), col, { key: 'thb' });
  gline(sketchBox(x - w / 2, top, w, h, w / 2), { w: 3.5, key: 'tho' }); gline(loopPts(x, y + 8, 26, 26, 0.08), { w: 3.5, key: 'thbo' });
  for (let i = 1; i < 6; i++) gpencil([[x + w / 2, top + i * h / 6], [x + w / 2 + 12, top + i * h / 6]], { w: 2, key: 'tht' + i, a: 0.7 });
}
// ---- a wall-calendar page: binding rings, a big month line ("Tháng 7"), a grid of days. o.part writes it on
function calendarPage(x, y, s, month, o = {}) {
  const w = 300 * s, h = 340 * s, part = o.part ?? 1, key = o.key ?? 'cal' + month;
  const P = sketchBox(x - w / 2, y - h / 2, w, h, 10 * s);
  gfill(P, SK.card ?? '#fffdf6', { key: key + 'f' }); gline(P, { w: 3.5, key: key + 'o', part: seg(part, 0, 0.5) });
  alphaDo(seg(part, 0.3, 0.6), () => { ctx.fillStyle = SK.red; ctx.fillRect(x - w / 2 + 6, y - h / 2 + 6, w - 12, 70 * s); });
  for (let i = 0; i < 2; i++) gline(loopPts(x - w * 0.25 + i * w * 0.5, y - h / 2, 10 * s, 18 * s, 0.1), { w: 3, key: key + 'ring' + i });
  if (part > 0.5) label(month, x, y - h / 2 + 140 * s, 72 * s, { key: key + 'm', reveal: seg(part, 0.5, 0.8) });
  if (part > 0.8) for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) gpencil(loopPts(x - w * 0.36 + c * w * 0.145, y + 30 * s + r * 50 * s, 6 * s, 6 * s, 0), { w: 2, key: key + 'd' + r + c, a: 0.55 });
}
// ---- Vietnam, a simple hand-drawn outline (S-shape), centred near (x, y), height ≈ 760·s. Returns { HN, SG, HUE, P }
const VN_PTS = [[-150, -330], [-90, -385], [0, -395], [60, -370], [150, -310], [110, -280], [80, -240], [60, -200], [40, -160], [20, -120], [10, -80], [30, -40], [60, 0], [95, 40], [120, 90], [140, 150], [150, 210], [130, 260], [90, 290], [40, 310], [10, 330], [-40, 350], [-90, 385], [-110, 370], [-100, 330], [-80, 300], [-40, 290], [0, 270], [40, 240], [60, 200], [55, 140], [40, 90], [20, 40], [-10, 0], [-30, -30], [-50, -70], [-80, -110], [-110, -150], [-140, -190], [-180, -230], [-200, -280]];
function vnMap(x, y, s = 1, o = {}) {
  const P = VN_PTS.map(([a, b]) => [x + a * s, y + b * s]), part = o.part ?? 1;
  if (part > 0.6) gfill(P, '#e7dcc0', { key: 'vnf', a: seg(part, 0.6, 0.9) });
  gline(writeOn(closeP(P), part) ?? P, { w: 4, key: 'vno' });
  return { P, HN: [x + 35 * s, y - 285 * s], HUE: [x + 45 * s, y - 5 * s], SG: [x - 10 * s, y + 300 * s] };
}
// a city marker: red dot + hand label
function city(p, name, o = {}) { ctx.fillStyle = SK.red; ctx.beginPath(); ctx.arc(p[0], p[1], o.r ?? 10, 0, TAU); ctx.fill(); if (name) label(name, p[0] + (o.dx ?? 28), p[1] + (o.dy ?? 16), o.size ?? 46, { align: o.align ?? 'left', key: 'city' + name, reveal: o.reveal ?? 1 }); }
// ---- KHÔNG ĐƠ (no still frames): a gentle breathing camera for an era: ≤ 4 % push and a small drift; identity at both ends
function breathe(id, o = {}) { const z = o.z ?? 0.04, p = o.p ?? [960, 540];
  const u = seg(TT, ET(id) + 0.3, EE(id) - 0.3), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + z * k, p, to: [p[0] + (o.dx ?? 14) * Math.sin(2 * Math.PI * u), p[1] + (o.dy ?? 10) * Math.sin(Math.PI * u)] }); }
