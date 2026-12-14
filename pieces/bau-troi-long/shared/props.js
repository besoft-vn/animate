// =====================================================================
//  SHARED PROPS — "Vì sao bầu trời xanh mà hoàng hôn lại đỏ?" (long form, 6 chapters). Owned by the director: chapter
//  agents USE these, never edit them (chapter-only helpers go in your sc.js with your chapter prefix, e.g. c3_flash()).
//  Loaded right after the sketchbook kit, before the chapter's scene file.
//
//  COLOUR = MEANING (one colour, one meaning, across all 6 chapters):
//    TERRACOTTA (SK.terra)        the hero only: "Bé" the doodle sky-watcher (hero())
//    YELLOW (COL.sun)             the Sun and WHITE SUNLIGHT (sunRay: ink line + yellow glow), + ONE highlighter word/page
//    BLUE (COL.blue/blueL/blueD)  blue light, blue waves, scattered blue arrows, the blue sky
//    RED / ORANGE (COL.red, COL.orange, COL.orangeL)  red/orange light, long red waves, the sunset sky, the low sun
//    VIOLET (COL.violet)          violet light only;  GREEN (COL.green) only "lục" in the spectrum / eye curve
//    GRAPHITE                     molecules, dust, droplets, earth, labels' arrows
//    NIGHT (COL.night)            the black Moon sky only;  DUST (COL.dust) the Mars sky only
//    RED marker (SK.red)          one stamp / cross / underline per page (the chapter tag underline counts)
//  SIZES at 1920×1080: labels 44–64 px, ≤ 5 words, beside the thing; never repeat the narration as text.
//  SAFE: text in x 160–1760, y 120–960. Nothing important in y > 960 (YouTube captions).
// =====================================================================
const COL = {
  sun: '#f7d64a', sunD: '#d9b21e',
  blue: '#4a86c8', blueL: '#9cc3ea', blueD: '#2f5f95',
  red: '#d1453b', redL: '#eea197', orange: '#e8913a', orangeL: '#f6c49c',
  green: '#5fa65a', violet: '#7a5bb5', violetL: '#b9a8de',
  night: '#2f3440', nightL: '#4a505e', dust: '#c99a62', dustL: '#e2c49c',
  sea: '#5f87a8', seaL: '#a9c3d6', moon: '#cfcac0',
};
// the spectrum, long wave → short wave (đỏ, cam, vàng, lục, lam, tím)
const SPEC = [COL.red, COL.orange, COL.sun, COL.green, COL.blue, COL.violet];
const SPEC_NAME = ['đỏ', 'cam', 'vàng', 'lục', 'lam', 'tím'];
const HR = 70;
if (!SK.sheet) SK.sheet = '#fffdf6';
if (!SK.graphL) SK.graphL = '#9a948b';
// ---- alpha group
function alphaDo(a, f) { if (a <= 0.005) return; ctx.save(); ctx.globalAlpha *= clamp(a); f(); ctx.restore(); }
// ---- a short hand-lettered label (Pangolin: Vietnamese-safe), centred by default; returns [x0, x1]
const label = (str, x, y, size = 52, o = {}) => handLetter(str, x, y, size, { face: 'hand', align: o.align ?? 'center', col: o.col ?? SK.ink, reveal: o.reveal ?? 1, key: o.key ?? ('lb' + str), rot: o.rot, a: ctx.globalAlpha * (o.a ?? 1) });  // handLetter SETS globalAlpha: pass the group alpha through so alphaDo fades text
// a label written on at t0 over d, faded out over [t1 - 0.3, t1] (t1 null = stays)
function labelAt(str, x, y, size, t0, t1, o = {}) {
  const f = t1 == null ? 1 : 1 - seg(TT, t1 - 0.3, t1); if (TT < t0 || f <= 0) return;
  alphaDo(f * (o.a ?? 1), () => label(str, x, y, size, { ...o, reveal: ev(t0, o.d ?? 0.4) }));
}
// ---- the chapter tag: masking tape + hand lettering + red underline, top-left at screen size (DEFER: drawn after the camera)
function chTagDraw(str, now) {
  const size = 54, w = letterW(str, size, 'hand'), x = 170, y = 168;
  tapeStrip(x + w / 2, y - size * 0.3, w + 60, -0.03, 'chtape' + str, size * 1.15);
  const [x0, x1] = handLetter(str, x, y, size, { face: 'hand', align: 'left', reveal: now ? 1 : ev(0.15, 0.4), key: 'chtag' + str, jit: 0.7, a: ctx.globalAlpha });
  underline(x0, x1, y + 18, { col: SK.red, w: 4, key: 'chtagu' + str, part: now ? 1 : ev(0.55, 0.25) });
}
// chTag(): call once per frame from every era of the chapter (it reads CH_NUM / CH_TITLE); fades out after 6 s
const chTag = (o = {}) => {
  const a = o.a ?? (1 - seg(TT, 6, 6.6)); if (a <= 0.005) return;
  const f = () => alphaDo(a, () => chTagDraw(CH_NUM + '. ' + CH_TITLE, o.now)); if (DEFER) DEFER.push(f); else f();
};
// ---- an arrow in ink/graphite from a to b (written on), head flicks in last
function arrow(a, b, o = {}) {
  const part = o.part ?? 1; if (part <= 0) return;
  const P = o.bend ? [a, [(a[0] + b[0]) / 2 + o.bend[0], (a[1] + b[1]) / 2 + o.bend[1]], b] : [a, b];
  const Q = resample(P, false, 10), S = writeOn(Q, seg(part, 0, 0.85)); if (!S || S.length < 2) return;
  (o.pencil ? gpencil : gline)(S, { w: o.w ?? 4, key: o.key ?? 'arr', col: o.col ?? SK.ink, second: false, a: o.a });
  if (part > 0.85) { const e = Q[Q.length - 1], d = Q[Q.length - 3], an = Math.atan2(e[1] - d[1], e[0] - d[0]), h = o.head ?? 22, k = seg(part, 0.85, 1);
    for (const s of [-1, 1]) gline([e, [e[0] - Math.cos(an + s * 0.45) * h * k, e[1] - Math.sin(an + s * 0.45) * h * k]], { w: o.w ?? 4, key: (o.key ?? 'arr') + 'h' + s, col: o.col ?? SK.ink, second: false }); }
}
// ---- KHÔNG ĐƠ (no still frames): a gentle breathing camera for an era: ≤ 4 % push and a small drift; identity at both ends
function breathe(id, o = {}) { const z = o.z ?? 0.04, p = o.p ?? [960, 540];
  const u = seg(TT, ET(id) + 0.3, EE(id) - 0.3), k = Math.sin(Math.PI * u);
  return camOf({ z: 1 + z * k, p, to: [p[0] + (o.dx ?? 14) * Math.sin(2 * Math.PI * u), p[1] + (o.dy ?? 10) * Math.sin(Math.PI * u)] }); }


// =====================================================================
//  SKY WORLD (shared by all chapters)
// =====================================================================
// ---- the hero "Bé": a terracotta doodle sky-watcher. Standing: feet at y + 1.42 r (o.legs default true).
const hero = (x, y, r = HR, o = {}) => doodleHero(x, y, r, { key: 'hero', legs: true, ...o });
const heroFeet = (x, yFeet, r = HR, o = {}) => hero(x, yFeet - r * 1.42, r, o);   // place by the feet

// ---- the Sun. o.col (default yellow; COL.orange / COL.red for a low sun), o.part, o.rays (0..1), o.key, o.clipY
//      (a horizon y: the disc is clipped below it — a setting sun)
function drawSun(x, y, r, o = {}) {
  const key = o.key ?? 'sun', part = o.part ?? 1; if (part <= 0) return;
  const col = o.col ?? COL.sun, colD = o.colD ?? (o.col ? o.col : COL.sunD);
  ctx.save(); if (o.clipY != null) { ctx.beginPath(); ctx.rect(x - r * 2, y - r * 2, r * 4, o.clipY - (y - r * 2)); ctx.clip(); }
  const P = loopPts(x, y, r, r, 0.06);
  if (part > 0.4) { gfill(P, col, { key: key + 'f', a: seg(part, 0.4, 0.7) }); scribbleFill(P, colD, { key: key + 's', gap: Math.max(9, r * 0.12), w: 3, part: seg(part, 0.5, 1), base: 0.0 }); }
  gline(P, { w: Math.max(3.5, r * 0.05), key: key + 'o', part: seg(part, 0, 0.5) });
  const rays = (o.rays ?? 1) * seg(part, 0.6, 1);
  if (rays > 0) for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU + 0.13, r0 = r * 1.18, r1 = r * (1.42 + 0.08 * ((i + B) % 2));
    gline([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * lerp(r0, r1, rays), y + Math.sin(a) * lerp(r0, r1, rays)]], { w: Math.max(3, r * 0.045), key: key + 'r' + i, col: SK.ink, second: false, amp: 0.6 });
  }
  ctx.restore();
}
// ---- a beam of light from a to b, written on (o.part). White sunlight (default): a soft yellow glow under an ink line.
//      o.col: a coloured beam (blue / red / ...) drawn as a thick colour stroke with a thin ink core. o.w, o.head (arrowhead)
function sunRay(a, b, o = {}) {
  const part = o.part ?? 1; if (part <= 0) return; const key = o.key ?? ('ray' + a[0] + '_' + a[1]);
  const Q = resample([a, b], false, 12), S = writeOn(Q, part); if (!S || S.length < 2) return;
  if (o.col) { gline(S, { w: o.w ?? 10, col: o.col, key: key + 'c', second: false, amp: 0.6, a: o.a }); }
  else { gline(S, { w: (o.w ?? 10) + 6, col: COL.sun, key: key + 'g', second: false, amp: 0.5, a: 0.7 * (o.a ?? 1) }); gline(S, { w: 3, key: key + 'i', second: false, a: o.a }); }
  if (o.head !== false && part > 0.9) { const e = S[S.length - 1], d = S[Math.max(0, S.length - 3)], an = Math.atan2(e[1] - d[1], e[0] - d[0]), h = o.headLen ?? 24;
    for (const s of [-1, 1]) gline([e, [e[0] - Math.cos(an + s * 0.45) * h, e[1] - Math.sin(an + s * 0.45) * h]], { w: 4, key: key + 'h' + s, col: o.col ?? SK.ink, second: false }); }
}
// ---- a light wave from x0 to x1 around y: wavelength lam (px), amplitude amp, colour col.
//      o: part (write-on 0..1), phase (px: animate with TT for travelling), w, key, ang (rotate the whole wave about (x0,y))
function wavePts(x0, x1, y, lam, amp, ph = 0) { const P = []; for (let x = x0; x <= x1 + 0.1; x += 5) P.push([x, y + Math.sin((x - x0 + ph) / lam * TAU) * amp]); return P; }
function waveLine(x0, x1, y, lam, amp, col, o = {}) {
  let P = wavePts(x0, x1, y, lam, amp, o.phase ?? 0);
  if (o.ang) { const c = Math.cos(o.ang), s = Math.sin(o.ang); P = P.map(([x, yy]) => [x0 + (x - x0) * c - (yy - y) * s, y + (x - x0) * s + (yy - y) * c]); }
  gline(P, { w: o.w ?? 7, col, key: o.key || ('wave' + col), part: o.part ?? 1, amp: 1.0, second: false });
}
// ---- a gas molecule (N2 / O2): two joined balls, graphite-shaded, LARGE (r ≥ 18). o: rot, key, col, shake (0..1: it
//      jiggles on 2s — "rung lên"), part (0..1 draw-on)
function molecule(x, y, r, o = {}) {
  const key = o.key || 'mol', sh = (o.shake ?? 0) * r * 0.12, part = o.part ?? 1; if (part <= 0) return;
  x += sh * Math.sin(B * 2.1 + hash(key)); y += sh * Math.cos(B * 1.7 + hash(key) * 3);
  const rot = (o.rot ?? 0) + (o.shake ? 0.08 * Math.sin(B * 1.3) : 0), dx = Math.cos(rot) * r * 0.75, dy = Math.sin(rot) * r * 0.75;
  alphaDo(seg(part, 0, 0.6), () => { for (const [s, i] of [[-1, 0], [1, 1]]) {
    const P = loopPts(x + s * dx, y + s * dy, r, r, 0.05);
    gfill(P, o.col || SK.sheet, { a: 1, key: key + 'f' + i });
    litHatch(P, { key: key + 'h' + i, gap: Math.max(7, r * 0.3) });
    gline(P, { w: Math.max(2.5, r * 0.12), key: key + 'o' + i, part: seg(part, 0, 1) });
  } });
}
// ---- light knocked out in every direction from (x, y): n arrows (≤ 8), radius r0 → r0 + len, colour col, part 0..1
//      (written on), o.rot (start angle), o.skip (array of indices to leave out), o.w
function scatterBurst(x, y, o = {}) {
  const n = Math.min(8, o.n ?? 8), r0 = o.r0 ?? 50, len = o.len ?? 120, part = o.part ?? 1, col = o.col ?? COL.blue; if (part <= 0) return;
  for (let i = 0; i < n; i++) { if (o.skip && o.skip.includes(i)) continue;
    const a = (o.rot ?? 0.3) + i / n * TAU, c = Math.cos(a), s = Math.sin(a), k = clamp(part * 1.3 - i * 0.04);
    if (k <= 0) continue;
    arrow([x + c * r0, y + s * r0], [x + c * (r0 + len), y + s * (r0 + len)], { col, w: o.w ?? 6, part: k, key: (o.key || 'sb') + i, head: 18 });
  }
}
// ---- a prism (equilateral-ish triangle, apex up) centred at (x, y), side ~ 2 s. o.part. Returns its 3 corners.
function prism(x, y, s, o = {}) {
  const P = [[x, y - s * 0.95], [x + s, y + s * 0.75], [x - s, y + s * 0.75]], key = o.key || 'prism', part = o.part ?? 1;
  if (part <= 0) return P;
  alphaDo(seg(part, 0.3, 0.8), () => gfill(P, SK.sheet, { key: key + 'f', a: 0.85 }));
  litHatch(P, { key: key + 'h', gap: 12, a: 0.5 * seg(part, 0.5, 1) });
  gline(closeP(P), { w: 4.5, key: key + 'o', part });
  return P;
}
// ---- a fan of the 6 spectrum colours leaving point p towards the right, spread over [a0, a1] (rad), length L.
//      o.part writes them on, o.only (array of band indices to draw), o.w
function spectrumFan(p, a0, a1, L, o = {}) {
  const part = o.part ?? 1; if (part <= 0) return;
  for (let i = 0; i < 6; i++) { if (o.only && !o.only.includes(i)) continue;
    const a = lerp(a0, a1, i / 5), q = [p[0] + Math.cos(a) * L, p[1] + Math.sin(a) * L];
    sunRay(p, q, { col: SPEC[i], w: o.w ?? 12, part: clamp(part * 1.25 - i * 0.05), head: false, key: (o.key || 'fan') + i });
  }
}
// ---- an eye (side-on almond, looking LEFT by default), centre (x, y), scale s (≈ 1 → 240 px wide). o.col iris colour,
//      o.dir (+1 looks right), o.part, o.key
function eyeDoodle(x, y, s = 1, o = {}) {
  const key = o.key || 'eye', part = o.part ?? 1, d = o.dir ?? -1; if (part <= 0) return;
  const w = 120 * s, h = 62 * s, top = [], bot = [];
  for (let i = 0; i <= 16; i++) { const u = i / 16, xx = x - w + 2 * w * u, k = Math.sin(Math.PI * u); top.push([xx, y - h * k]); bot.push([xx, y + h * 0.8 * k]); }
  const ix = x + d * w * 0.28, ir = 36 * s;
  gfill([...top, ...bot.slice().reverse()], SK.sheet, { key: key + 'w' });
  alphaDo(seg(part, 0.4, 0.8), () => { const I = loopPts(ix, y, ir, ir, 0.05); gfill(I, o.col || COL.blueL, { key: key + 'if' }); gline(I, { w: 3, key: key + 'io' });
    ctx.fillStyle = SK.ink; ctx.beginPath(); ctx.arc(ix, y, ir * 0.42, 0, TAU); ctx.fill(); ctx.fillStyle = SK.cream; ctx.beginPath(); ctx.arc(ix - ir * 0.15, y - ir * 0.2, ir * 0.14, 0, TAU); ctx.fill(); });
  gline(top, { w: 5, key: key + 't', part: seg(part, 0, 0.5) }); gline(bot, { w: 4, key: key + 'b', part: seg(part, 0.1, 0.6) });
  for (let i = 0; i < 5; i++) { const u = 0.25 + i * 0.12, p = top[Math.round(u * 16)]; gline([p, [p[0] + (u - 0.5) * 30 * s, p[1] - 22 * s]], { w: 3, key: key + 'l' + i, part: seg(part, 0.5, 0.8), second: false }); }
}
// ---- a puffy cloud centred (x, y), width ~ 2.2 r. o.fill (default sheet white), o.part, o.key
function cloud(x, y, r, o = {}) {
  const key = o.key || 'cloud', part = o.part ?? 1; if (part <= 0) return;
  const C = [[-0.7, 0.15, 0.5], [-0.25, -0.2, 0.62], [0.3, -0.12, 0.56], [0.75, 0.18, 0.42], [0.05, 0.25, 0.55]];
  alphaDo(seg(part, 0.3, 0.8), () => { for (const [dx, dy, k] of C) gfill(loopPts(x + dx * r, y + dy * r, k * r, k * r * 0.85, 0), o.fill || SK.sheet, { key: key + 'f' + dx }); });
  for (const [dx, dy, k] of C.slice(0, 4)) gline(arcPts(x + dx * r, y + dy * r, k * r, Math.PI * 0.95, Math.PI * 2.05, 14).map(([a, b]) => [a, b * 0.85 + (y + dy * r) * 0.15]), { w: 4, key: key + 'o' + dx, part: seg(part, 0, 0.7) });
  gline([[x - r * 1.15, y + r * 0.42], [x + r * 1.12, y + r * 0.42]], { w: 4, key: key + 'base', part: seg(part, 0.3, 0.8) });
}
// ---- a dust grain / water droplet (graphite blob), r ≥ 14
function blob(x, y, r, o = {}) { const P = loopPts(x, y, r, r * 0.92, 0.05); gfill(P, o.col || SK.graphL, { key: (o.key || 'bl') + 'f', a: o.a ?? 0.6 }); gline(P, { w: 3, key: (o.key || 'bl') + 'o', part: o.part ?? 1 }); }

// ---- THE OPENING PICTURE (ch1 h1–h2, ch5 sunset, ch6 callback): KEEP THESE COORDINATES so the callback reads at once.
//  A sky panel (x 120–1800, y 110–OPEN.hz) over a sea strip (OPEN.hz–940); the hero stands on a small sand spit at
//  the left (OPEN.hero), looking up-right; the Sun at OPEN.sunDay (noon) or OPEN.sunSet (half sunk on the horizon).
const OPEN = { x0: 120, x1: 1800, y0: 110, hz: 800, y1: 940, hero: [470, 800], sunDay: [1400, 300, 85], sunSet: [1400, 800, 95] };
// skyScene(o): o.sky 'blue' | 'sunset' | 'black' | 'mars' | 'paper' (no colour); o.skyPart 0..1 (scribble colour-in),
// o.part (outline write-on), o.sea (default true; false = grey ground for the Moon), o.key
function skyScene(o = {}) {
  const { x0, x1, y0, hz, y1 } = OPEN, key = o.key || 'open', part = o.part ?? 1, sp = o.skyPart ?? 1, sky = o.sky ?? 'blue';
  const panel = sketchBox(x0, y0, x1 - x0, hz - y0, 18);
  if (sp > 0 && sky !== 'paper') {
    if (sky === 'blue') { gfill(panel, COL.blueL, { key: key + 'sf', a: 0.35 * sp }); scribbleFill(panel, COL.blueL, { key: key + 'ss', gap: 24, w: 8, base: 0.3, part: sp }); }
    if (sky === 'sunset') {
      gfill(panel, COL.orangeL, { key: key + 'sf', a: 0.3 * sp });
      scribbleFill(sketchBox(x0, y0, x1 - x0, (hz - y0) * 0.45, 18), COL.blueL, { key: key + 'st', gap: 30, w: 7, base: 0.25, part: sp, a: 0.7 });
      scribbleFill(sketchBox(x0, y0 + (hz - y0) * 0.4, x1 - x0, (hz - y0) * 0.6, 4), COL.orangeL, { key: key + 'sm', gap: 22, w: 8, base: 0.3, part: sp });
      scribbleFill(sketchBox(x0, hz - 170, x1 - x0, 170, 4), COL.orange, { key: key + 'sb', gap: 20, w: 8, base: 0.3, part: sp, a: 0.85 });
    }
    if (sky === 'black') { gfill(panel, COL.night, { key: key + 'sf', a: 0.92 * sp }); }
    if (sky === 'mars') { gfill(panel, COL.dustL, { key: key + 'sf', a: 0.45 * sp }); scribbleFill(panel, COL.dust, { key: key + 'ss', gap: 26, w: 7, base: 0.3, part: sp, a: 0.8 }); }
  }
  // the ground / sea strip
  const strip = [[x0, hz], [x1, hz], [x1, y1], [x0, y1]];
  if (o.sea === false) { gfill(strip, COL.moon, { key: key + 'gf', a: 0.8 * part }); for (let i = 0; i < 5; i++) { const cx = x0 + 200 + i * 330, cy = hz + 50 + (i % 2) * 40; gline(loopPts(cx, cy, 70 - (i % 3) * 15, 16, 0.08), { w: 3, key: key + 'cr' + i, part }); } }
  else { const sc = o.seaCol || (sky === 'sunset' ? COL.seaL : COL.seaL); scribbleFill(strip, sc, { key: key + 'w', gap: 16, w: 6, base: 0.4, part });
    for (let i = 0; i < 4; i++) { const yy = hz + 35 + i * 26, dx = ((TT * 22 + i * 90) % 240) - 120; gpencil([[800 + dx + i * 160, yy], [980 + dx + i * 160, yy + 3]], { w: 3, key: key + 'sw' + i, a: 0.55 }); } }
  gline(panel, { w: 4.5, key: key + 'po', part });
  gline([[x0, hz], [x1, hz]], { w: 4, key: key + 'hz', part });
  // the sand spit under the hero
  const [hx] = OPEN.hero, spit = [[hx - 230, hz + 2], [hx - 150, hz - 26], [hx + 120, hz - 30], [hx + 240, hz + 2]];
  gfill([...spit, [hx + 240, hz + 40], [hx - 230, hz + 40]], o.sea === false ? COL.moon : '#e7d7b4', { key: key + 'spf', a: part });
  gline(spit, { w: 4, key: key + 'sp', part });
}
// the hero standing on the spit (r default 70), looking up-right; extra doodleHero options pass through
const heroOpen = (o = {}) => heroFeet(OPEN.hero[0], OPEN.hz - 26, o.r ?? HR, { look: [0.6, -0.8], arms: [null, null], ...o });

// ---- the Earth seen from space, for the noon vs sunset light path (ch5): a big ground arc (centre (cx, cy), radius R)
//      and the atmosphere shell (thickness H, drawn pale blue). o.part, o.key. Returns { R, H, cx, cy }.
const EARTH = { cx: 960, cy: 2300, R: 1500, H: 260 };
function earthAtmo(o = {}) {
  const { cx, cy, R, H } = EARTH, key = o.key || 'earth', part = o.part ?? 1, a0 = -Math.PI / 2 - 0.62, a1 = -Math.PI / 2 + 0.62;
  const ground = arcPts(cx, cy, R, a0, a1, 60), top = arcPts(cx, cy, R + H, a0, a1, 60);
  alphaDo(seg(part, 0.3, 0.9), () => { gfill([...top, ...ground.slice().reverse()], COL.blueL, { key: key + 'af', a: 0.35 });
    scribbleFill([...top, ...ground.slice().reverse()], COL.blueL, { key: key + 'as', gap: 28, w: 6, base: 0.2, part: seg(part, 0.4, 1) }); });
  gfill([...ground, [cx + R, cy + R], [cx - R, cy + R]], '#cbbd9d', { key: key + 'gf', a: 0.8 * seg(part, 0.2, 0.6) });
  gline(ground, { w: 5, key: key + 'g', part: seg(part, 0, 0.5) });
  gpencil(top, { w: 3, key: key + 't', part: seg(part, 0.2, 0.7), a: 0.8 });
  return EARTH;
}
const earthPt = (ang, h = 0) => [EARTH.cx + Math.cos(ang) * (EARTH.R + h), EARTH.cy + Math.sin(ang) * (EARTH.R + h)];
