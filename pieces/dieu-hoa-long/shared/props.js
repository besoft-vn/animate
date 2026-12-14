// =====================================================================
//  SHARED PROPS — "Điều hoà đẩy cái nóng ra ngoài" (long form, 6 chapters). Owned by the director: chapter agents USE these, never
//  edit them (write chapter-only helpers in your own scene file with your chapter prefix, e.g. c3_flash()).
//  Loaded right after the sketchbook kit, before the chapter's scene file.
//
//  COLOUR = MEANING (one colour, one meaning, across all 6 chapters):
//    TERRACOTTA (SK.terra)      the hero only (hero(): the doodle person who lives in the room)
//    ORANGE (COL.heat/heatL)    HEAT: heat blobs, hot air arrows, hot gas in the pipes, the hot coil, the bike-pump head
//    GREY-BLUE (COL.cold/coldL) COLD + WATER: cold gas, cool air arrows, the cold coil, water drops, condensate
//    YELLOW (COL.sun)           the Sun outside only (and a highlighter word, via highlight())
//    RED marker (SK.red)        one stamp or one underline per page (the chapter tag underline counts)
//    graphite / ink             everything else: walls, units, pipes' outlines, labels
//  SIZES at 1920×1080: labels 44–64 px (≥ 40), ≤ 3–5 words, beside the thing; never repeat the narration as text.
//  SAFE: text in x 160–1760, y 120–960. Nothing important in y > 960 (YouTube captions).
// =====================================================================
const COL = {
  heat: '#e8913a', heatD: '#c46a22', heatL: '#f6c99a',
  cold: '#5f86a6', coldD: '#3f6582', coldL: '#cfe0ec',
  sun: '#f7d64a', sunD: '#d9b21e', metal: '#d8d2c6', wall: '#e4d8bd',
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
//  AIR-CONDITIONER WORLD (shared by all chapters)
// =====================================================================
// ---- a heat blob ("hạt nhiệt"): a small orange flame-drop with a light squiggle. r ≈ 18–34. o.a alpha, o.key (stable!)
function heatBlob(x, y, r = 24, o = {}) {
  alphaDo(o.a ?? 1, () => {
    const P = [], k = o.key ?? 'hb';
    for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU, tip = Math.max(0, -Math.sin(a)) ** 3;
      P.push([x + Math.cos(a) * r * (1 - 0.45 * tip), y + Math.sin(a) * r * (1 + 0.6 * tip)]); }
    gfill(P, COL.heat, { key: k + 'f', a: 0.92 });
    gline(closeP(P), { w: Math.max(2.5, r * 0.12), key: k + 'o', col: COL.heatD, second: false });
    gline([[x - r * 0.4, y + r * 0.2], [x - r * 0.12, y - r * 0.15], [x + r * 0.12, y + r * 0.2], [x + r * 0.4, y - r * 0.12]], { w: Math.max(2, r * 0.09), key: k + 's', col: '#fff3e2', second: false });
  });
}
// ---- a wavy air arrow (o.hot → orange, else grey-blue) from a to b, written on with o.part; it ripples with TT
function airArrow(a, b, o = {}) {
  const part = o.part ?? 1; if (part <= 0) return;
  const col = o.hot ? COL.heat : COL.cold, n = 40, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  const amp = o.amp ?? 12, waves = o.waves ?? Math.max(2, Math.round(L / 120)), ph = o.phase ?? (TT * 3);
  const P = []; for (let i = 0; i <= n; i++) { const u = i / n, w = Math.sin(u * waves * TAU - ph) * amp * Math.sin(Math.PI * Math.min(1, u * 1.15));
    P.push([a[0] + dx * u + nx * w, a[1] + dy * u + ny * w]); }
  const S = writeOn(P, seg(part, 0, 0.85)); if (!S || S.length < 2) return;
  const key = o.key ?? 'air';
  gline(S, { w: o.w ?? 6, key: key + 'l', col, second: false });
  if (part > 0.85) { const e = P[n], d = P[n - 3], an = Math.atan2(e[1] - d[1], e[0] - d[0]), h = o.head ?? 22, k = seg(part, 0.85, 1);
    for (const s of [-1, 1]) gline([e, [e[0] - Math.cos(an + s * 0.5) * h * k, e[1] - Math.sin(an + s * 0.5) * h * k]], { w: o.w ?? 6, key: key + 'h' + s, col, second: false }); }
}
// ---- a water drop (grey-blue), r ≈ 14–30
function waterDrop(x, y, r = 18, o = {}) {
  alphaDo(o.a ?? 1, () => { const P = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU, tip = Math.max(0, -Math.sin(a)) ** 2.5;
      P.push([x + Math.cos(a) * r * (1 - 0.9 * tip), y + Math.sin(a) * r * (1 + 0.9 * tip)]); }
    const k = o.key ?? 'wd'; gfill(P, COL.cold, { key: k + 'f', a: 0.85 }); gline(closeP(P), { w: Math.max(2.4, r * 0.12), key: k + 'o', col: COL.coldD, second: false });
    gline([[x - r * 0.35, y - r * 0.05], [x - r * 0.25, y + r * 0.3]], { w: Math.max(2, r * 0.1), key: k + 'g', col: '#ffffff', second: false }); });
}
// ---- a zig-zag coil of copper pipe (the "dàn"): w × h box centred at (x, y). o.state 'cold' (grey-blue wash) | 'hot'
//  (orange wash) | none; o.k 0..1 blends the wash; o.fins (default true) thin graphite fins; o.rows; o.part writes on
function coil(x, y, w, h, o = {}) {
  const part = o.part ?? 1, rows = o.rows ?? 6, key = o.key ?? 'coil'; if (part <= 0) return;
  const P = []; for (let i = 0; i < rows; i++) { const yy = y - h / 2 + (i + 0.5) * h / rows; if (i % 2 === 0) P.push([x - w / 2, yy], [x + w / 2, yy]); else P.push([x + w / 2, yy], [x - w / 2, yy]); }
  const wash = o.state === 'hot' ? COL.heat : o.state === 'cold' ? COL.cold : null, k = o.k ?? 1;
  if (o.fins !== false) for (let i = 0; i <= 10; i++) { const xx = x - w / 2 + i * w / 10; gpencil([[xx, y - h / 2 - 6], [xx, y + h / 2 + 6]], { w: 1.8, key: key + 'fn' + i, a: 0.45 * seg(part, 0.5, 1) }); }
  const Q = resample(P, false, 8), S = writeOn(Q, part) ?? Q;
  if (wash && k > 0) gline(S, { w: o.ww ?? 16, key: key + 'w', col: wash, second: false, a: 0.8 * k });
  gline(S, { w: o.lw ?? 5, key: key + 'p', col: SK.ink, second: false });
}
// ---- the indoor unit (cục lạnh), wall-mounted: body 520·s × 150·s centred at (x, y).
//  o.open 0..1 fades the front grille away to show the cold coil inside (o.coil 0..1 its blue wash); o.flap 0..1 louvre;
//  o.blow 0..1 cool air arrows out of the bottom; o.part writes the outline on.
//  Returns { coil: [cx, cy, w, h], out: [x, y] } (coil box, air outlet)
function indoorUnit(x, y, s = 1, o = {}) {
  const w = 520 * s, h = 150 * s, part = o.part ?? 1, key = o.key ?? 'iu';
  const body = sketchBox(x - w / 2, y - h / 2, w, h, 26 * s), cv = [x, y - h * 0.06, w * 0.84, h * 0.52];
  if (part > 0) {
    gfill(body, '#fffdf6', { key: key + 'f', a: seg(part, 0.3, 0.6) });
    const op = o.open ?? 0;
    if (op > 0) alphaDo(op, () => coil(cv[0], cv[1], cv[2], cv[3], { key: key + 'cl', rows: 4, state: 'cold', k: o.coil ?? 1, lw: 4, ww: 12 }));
    if (op < 1) alphaDo((1 - op) * seg(part, 0.5, 1), () => { for (let i = 0; i < 3; i++) gpencil([[x - w * 0.42, y - h * 0.28 + i * h * 0.13], [x + w * 0.42, y - h * 0.28 + i * h * 0.13]], { w: 2, key: key + 'gr' + i, a: 0.5 }); });
    gline(body, { w: 4.5, key: key + 'o', part: seg(part, 0, 0.6) });
    const fl = o.flap ?? 0.6, fy = y + h * 0.34;
    gline([[x - w * 0.4, fy], [x + w * 0.4, fy + fl * 14 * s]], { w: 3.5, key: key + 'fl', part: seg(part, 0.5, 0.9), second: false });
    if (part > 0.8) { ctx.fillStyle = COL.cold; ctx.beginPath(); ctx.arc(x + w * 0.38, y - h * 0.3, 6 * s, 0, TAU); ctx.fill(); }
  }
  const out = [x, y + h * 0.45], bl = o.blow ?? 0;
  if (bl > 0) for (let i = -1; i <= 1; i++) airArrow([x + i * w * 0.25, out[1] + 14 * s], [x + i * w * 0.33, out[1] + 14 * s + 200 * s], { part: bl, key: key + 'air' + i, waves: 2, amp: 10 * s, phase: TT * 4 + i, w: 5, head: 18 * s });
  return { coil: cv, out };
}
// ---- the compressor (máy nén / "lốc"): a dark capsule standing up, 150·s × 260·s centred at (x, y).
//  o.squeeze 0..1 squashes it (the "press"); o.hot 0..1 orange glow on the dome; o.part writes on
function compressor(x, y, s = 1, o = {}) {
  const part = o.part ?? 1; if (part <= 0) return; const key = o.key ?? 'cmp', sq = o.squeeze ?? 0;
  const w = 150 * s * (1 + 0.12 * sq), h = 260 * s * (1 - 0.1 * sq), yy = y + 260 * s * 0.05 * sq;
  const P = sketchBox(x - w / 2, yy - h / 2, w, h, w * 0.45);
  gfill(P, '#6a635a', { key: key + 'f', a: seg(part, 0.3, 0.7) });
  if ((o.hot ?? 0) > 0) alphaDo(o.hot * seg(part, 0.6, 1), () => gfill(loopPts(x, yy - h * 0.28, w * 0.36, h * 0.15, 0), COL.heat, { key: key + 'g', a: 0.9 }));
  gline(P, { w: 4.5, key: key + 'o', part: seg(part, 0, 0.6) });
  gline([[x - w / 2 + 4, yy + h * 0.2], [x + w / 2 - 4, yy + h * 0.2]], { w: 3, key: key + 'b', col: SK.ink, second: false, part: seg(part, 0.5, 0.9) });
}
// ---- the outdoor unit (cục nóng): box 420·s × 330·s centred at (x, y); a round fan on the left part (o.spin radians),
//  a side grille on the right. o.open 0..1 fades the fan to show the inside: the hot coil (o.hot 0..1 orange wash) and the
//  compressor (bottom right, o.squeeze). o.blow 0..1 hot air arrows out of the front, to the right (o.dir 1) or left (-1).
//  Returns { fan: [x, y, r], comp: [x, y, s], coil: [cx, cy, w, h] }
function outdoorUnit(x, y, s = 1, o = {}) {
  const w = 420 * s, h = 330 * s, part = o.part ?? 1, key = o.key ?? 'ou', fr = 118 * s, fx = x - w * 0.14, fy = y;
  const body = sketchBox(x - w / 2, y - h / 2, w, h, 14 * s), op = o.open ?? 0, comp = [x + w * 0.33, y + h * 0.16, s * 0.5];
  const cl = [x - w * 0.14, y, w * 0.6, h * 0.76];
  if (part > 0) {
    gfill(body, '#ece6d8', { key: key + 'f', a: seg(part, 0.3, 0.6) });
    if (op > 0) alphaDo(op, () => { coil(cl[0], cl[1], cl[2], cl[3], { key: key + 'cl', rows: 7, state: 'hot', k: o.hot ?? 1, lw: 4, ww: 12 }); compressor(comp[0], comp[1], comp[2], { key: key + 'cp', squeeze: o.squeeze ?? 0, hot: o.hot ?? 1 }); });
    alphaDo((1 - op * 0.8) * seg(part, 0.4, 0.8), () => {
      gline(loopPts(fx, fy, fr, fr, 0.04), { w: 4, key: key + 'fg' });
      for (let i = 0; i < 3; i++) { const a = (o.spin ?? 0) + i * TAU / 3, P = [];
        for (let j = 0; j <= 10; j++) { const u = j / 10, aa = a + u * 0.9, rr = fr * (0.18 + 0.72 * u); P.push([fx + Math.cos(aa) * rr, fy + Math.sin(aa) * rr]); }
        for (let j = 10; j >= 0; j--) { const u = j / 10, aa = a + 0.55 + u * 0.75, rr = fr * (0.18 + 0.72 * u); P.push([fx + Math.cos(aa) * rr, fy + Math.sin(aa) * rr]); }
        gfill(P, '#bdb6a8', { key: key + 'bf' + i, a: 0.85 }); gline(closeP(P), { w: 2.5, key: key + 'bo' + i, second: false }); }
      gfill(loopPts(fx, fy, fr * 0.15, fr * 0.15, 0), SK.ink, { key: key + 'hub' });
    });
    if (op < 1) for (let i = 0; i < 7; i++) gpencil([[x + w * 0.2, y - h * 0.36 + i * h * 0.1], [x + w * 0.43, y - h * 0.36 + i * h * 0.1]], { w: 2.2, key: key + 'sg' + i, a: (1 - op) * 0.6 * seg(part, 0.5, 0.9) });
    gline(body, { w: 4.5, key: key + 'o', part: seg(part, 0, 0.6) });
    for (const sx of [-1, 1]) gline([[x + sx * w * 0.36, y + h / 2], [x + sx * w * 0.36, y + h / 2 + 18 * s]], { w: 5, key: key + 'ft' + sx, second: false, part: seg(part, 0.6, 1) });
  }
  const bl = o.blow ?? 0, dir = o.dir ?? 1;
  if (bl > 0) for (let i = -1; i <= 1; i++) { const a0 = [x + dir * (w * 0.55), fy + i * fr * 0.6]; airArrow(a0, [a0[0] + dir * 220 * s, a0[1] + i * 30 * s], { part: bl, hot: true, key: key + 'air' + i, waves: 2, amp: 10 * s, phase: TT * 4 + i, w: 5, head: 18 * s }); }
  return { fan: [fx, fy, fr], comp, coil: cl };
}
// ---- a pipe along polyline P (two ink edges, paper inside), with flowing gas dots.
//  o.dots count (≤ 10), o.flow phase (e.g. TT * 0.15 — dots move along P), o.state: 'hot' | 'cold' | 'warm' or a
//  function u → state (u 0..1 along the pipe), o.r dot radius, o.w pipe width, o.part writes it on.
function pipe(P, o = {}) {
  const part = o.part ?? 1; if (part <= 0) return; const key = o.key ?? 'pp', pw = o.w ?? 16, Q = resample(P, false, 8), S = writeOn(Q, part) ?? Q;
  gline(S, { w: pw + 7, key: key + 'e', col: SK.ink, second: false, amp: 0.4 });
  gline(S, { w: pw, key: key + 'b', col: '#f3ead6', second: false, amp: 0.4 });
  const n = o.dots ?? 0; if (!n || part < 1) return;
  const L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
  const tot = L[L.length - 1];
  const at = (u) => { const d = u * tot; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const f = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); return [lerp(Q[i - 1][0], Q[i][0], f), lerp(Q[i - 1][1], Q[i][1], f)]; };
  for (let k = 0; k < n; k++) { const u = (((k + 0.5) / n + (o.flow ?? 0)) % 1 + 1) % 1, p = at(u), st = typeof o.state === 'function' ? o.state(u) : (o.state ?? 'cold');
    ctx.fillStyle = st === 'hot' ? COL.heat : st === 'warm' ? COL.heatL : COL.cold; ctx.beginPath(); ctx.arc(p[0], p[1], o.r ?? pw * 0.42, 0, TAU); ctx.fill(); }
}
// ---- the expansion valve (van tiết lưu): a straight pipe that pinches to a narrow throat between (x0, y) and (x1, y).
//  o.r pipe half-width, o.throat the throat half-width, o.part writes on
function valve(x0, x1, y, o = {}) {
  const part = o.part ?? 1; if (part <= 0) return; const key = o.key ?? 'vlv', r = o.r ?? 22, rt = o.throat ?? 5, xm = (x0 + x1) / 2, q = (x1 - x0) * 0.22;
  const top = [[x0, y - r], [xm - q, y - r], [xm - q * 0.35, y - rt], [xm + q * 0.35, y - rt], [xm + q, y - r], [x1, y - r]];
  const bot = top.map(([a, b]) => [a, 2 * y - b]);
  gfill([...top, ...bot.slice().reverse()], '#f3ead6', { key: key + 'f', a: seg(part, 0.3, 0.7) });
  gline(writeOn(resample(top, false, 8), part) ?? top, { w: 4.5, key: key + 't', second: false }); gline(writeOn(resample(bot, false, 8), part) ?? bot, { w: 4.5, key: key + 'b', second: false });
}
// ---- a room in cross-section: floor/ceiling/left wall as a box x0..x1 × y0..y1, and a thick hatched outer wall on the
//  right (x1..x1+40) with the outside beyond it. o.part writes it on. Returns { wallX: outer face x, floor: y1 }
function roomBox(x0, y0, x1, y1, o = {}) {
  const part = o.part ?? 1, key = o.key ?? 'room'; if (part <= 0) return { wallX: x1 + 40, floor: y1 };
  const P = [[x1, y0], [x0, y0], [x0, y1], [x1, y1]];
  gfill(closeP(P), '#f7f0e2', { key: key + 'fl', a: 0.6 * seg(part, 0.4, 0.8) });
  gline(writeOn(resample(P, false, 10), seg(part, 0, 0.7)) ?? P, { w: 5, key: key + 'o', second: false });
  const wall = [[x1, y0 - 10], [x1 + 40, y0 - 10], [x1 + 40, y1], [x1, y1]];
  alphaDo(seg(part, 0.6, 1), () => { gfill(wall, COL.wall, { key: key + 'wf' }); ctx.save(); gclip(wall); ghatch(x1, y0 - 10, x1 + 40, y1, { ang: 0.8, gap: 12, col: SK.graph, w: 2, a: 0.6, key: key + 'wh' }); ctx.restore(); gline(closeP(wall), { w: 4, key: key + 'wo' }); });
  return { wallX: x1 + 40, floor: y1 };
}
// ---- a hill for "heat flows downhill like water": slope from (x0, y0) to (x1, y1) (smoothstep), hatched ground.
//  o.part writes it on. Returns f(u) → point on the slope (u 0 = top-left end, 1 = bottom end)
function hill(x0, y0, x1, y1, o = {}) {
  const f = (u) => { const e = u * u * (3 - 2 * u); return [lerp(x0, x1, u), lerp(y0, y1, e)]; };
  const part = o.part ?? 1; if (part <= 0) return f; const key = o.key ?? 'hill';
  const P = []; for (let i = 0; i <= 30; i++) P.push(f(i / 30));
  const base = Math.max(y0, y1) + 70, F = [...P, [x1, base], [x0, base]];
  alphaDo(seg(part, 0.5, 1), () => { ctx.save(); gclip(F); ghatch(Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), base, { ang: -0.8, gap: 16, col: SK.graph, w: 2, a: 0.55, key: key + 'h' }); ctx.restore(); });
  gline(writeOn(P, part) ?? P, { w: 5, key: key + 'o', second: false });
  return f;
}
// ---- a sponge (bọt biển) w × h centred at (x, y): o.soak 0..1 orange soak (full of heat), o.squeeze 0..1 squash; o.part
function sponge(x, y, w = 220, h = 140, o = {}) {
  const part = o.part ?? 1; if (part <= 0) return; const key = o.key ?? 'spg', sq = o.squeeze ?? 0, ww = w * (1 + 0.22 * sq), hh = h * (1 - 0.45 * sq), yy = y + (h - hh) / 2;
  const P = sketchBox(x - ww / 2, yy - hh / 2, ww, hh, 22);
  gfill(P, '#efe3b8', { key: key + 'f', a: seg(part, 0.3, 0.6) });
  const so = o.soak ?? 0; if (so > 0) alphaDo(so, () => gfill(P, COL.heatL, { key: key + 's', a: 0.95 }));
  const R = RNG(key); for (let i = 0; i < 8; i++) { const px = x + (R.f() - 0.5) * ww * 0.75, py = yy + (R.f() - 0.5) * hh * 0.6; gpencil(loopPts(px, py, 10 + R.f() * 7, (7 + R.f() * 5) * (1 - 0.4 * sq), 0.2), { w: 2.2, key: key + 'h' + i, a: 0.65 * seg(part, 0.5, 1) }); }
  gline(P, { w: 4.5, key: key + 'o', part: seg(part, 0, 0.6) });
}
// ---- a remote control showing a temperature string (e.g. "26°C"), centred at (x, y), scale s
function remote(x, y, s = 1, temp = '26°C', o = {}) {
  const w = 140 * s, h = 300 * s, P = sketchBox(x - w / 2, y - h / 2, w, h, 26 * s), key = o.key ?? 'rmt';
  gfill(P, '#fffdf6', { key: key + 'f' }); gline(P, { w: 4, key: key + 'o' });
  const sc = sketchBox(x - w * 0.38, y - h * 0.4, w * 0.76, h * 0.26, 8 * s); gfill(sc, '#dfe6da', { key: key + 'sf' }); gline(sc, { w: 3, key: key + 'so' });
  label(temp, x, y - h * 0.22, 44 * s, { key: key + 't' + temp });
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) gline(loopPts(x - w * 0.2 + j * w * 0.4, y + h * 0.1 + i * h * 0.2, 14 * s, 14 * s, 0.1), { w: 3, key: key + 'b' + i + j });
}
// ---- a lightning bolt for "điện" (electricity): graphite fill, ink outline, size r
function bolt(x, y, r = 40, o = {}) { alphaDo(o.a ?? 1, () => { const P = [[x - r * 0.05, y - r], [x + r * 0.5, y - r], [x + r * 0.12, y - r * 0.12], [x + r * 0.5, y - r * 0.12], [x - r * 0.3, y + r], [x - r * 0.02, y + r * 0.12], [x - r * 0.42, y + r * 0.12]];
  gfill(P, '#bdb6a8', { key: (o.key ?? 'bolt') + 'f' }); gline(closeP(P), { w: 3.5, key: (o.key ?? 'bolt') + 'o' }); }); }
