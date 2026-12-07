// =====================================================================
//  PROPS — đèn LED (director's file; agents use, never edit).  Everything here draws in LOW-RES PIXELS inside
//  lowres(RES, ...) — call these only from inside a lowres draw.  Colours: see head.html (ONE COLOUR = ONE MEANING).
// =====================================================================

// ---- Vietnamese pixel text. The kit's FONT5 has no Vietnamese diacritics, so we rasterise Pangolin at the
// era's own pixel size and keep only the pixels that are mostly covered (hard pixels, no anti-aliasing).
// viText(str, x, y, col, { size = 14, count, align: 'left'|'center'|'right', bold = true, shadow }) -> width (px)
// (x, y) = top-left of the text box (align moves x).  size 14 px = 56 screen px (minimum for readable labels: 13).
const Q = PAL16;
const VI_CACHE = new Map();
function viGlyphs(str, size, bold) {
  const k = str + '|' + size + '|' + bold;
  if (VI_CACHE.has(k)) return VI_CACHE.get(k);
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
  g.font = `${size}px ${HAND_PX}`;
  const w = Math.ceil(g.measureText(str).width) + 4, h = Math.ceil(size * 1.5) + 2;
  c.width = Math.max(1, w); c.height = h;
  g.font = `${size}px ${HAND_PX}`; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
  const base = Math.round(size * 1.12);
  g.fillText(str, 1, base);
  if (bold) g.fillText(str, 1.45, base);
  const d = g.getImageData(0, 0, c.width, c.height).data, runs = [];
  for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width;) {
    if (d[(j * c.width + i) * 4 + 3] < 100) { i++; continue; }
    let e = i + 1; while (e < c.width && d[(j * c.width + e) * 4 + 3] >= 100) e++;
    runs.push([i, j, e - i]); i = e;
  }
  const out = { runs, w: w - 2, h };
  VI_CACHE.set(k, out);
  return out;
}
const viTextW = (str, size = 14, bold = true) => viGlyphs(str, size, bold).w;
function viText(str, x, y, col, o = {}) {
  const size = o.size ?? 14, bold = o.bold ?? true, full = viGlyphs(str, size, bold);
  const s = o.count == null ? str : str.slice(0, Math.max(0, Math.floor(o.count)));
  const gl = viGlyphs(s, size, bold), dx = o.align === 'center' ? -Math.round(full.w / 2) : o.align === 'right' ? -full.w : 0;
  const ox = Math.round(x) + dx - 1, oy = Math.round(y) - Math.round(size * 0.35);
  if (o.shadow) { ctx.fillStyle = o.shadow; for (const [i, j, n] of gl.runs) cellR(ox + i + 1, oy + j + 1, n, 1); }
  ctx.fillStyle = col; for (const [i, j, n] of gl.runs) cellR(ox + i, oy + j, n, 1);
  return full.w;
}
// a panel with Vietnamese text: viPanel(str, cx, cy, { fg, bg, edge, size, count }) centred at (cx, cy) px
function viPanel(str, cx, cy, o = {}) {
  const size = o.size ?? 14, tw = viTextW(str, size), bw = tw + 10, bh = Math.round(size * 1.45) + 4;
  const x0 = Math.round(cx - bw / 2), y0 = Math.round(cy - bh / 2);
  pixBox(x0, y0, bw, bh, { bg: o.bg ?? Q.ink, edge: o.edge ?? Q.white, shadow: o.shadow });
  viText(str, x0 + 5, y0 + 2 + Math.round(size * 0.35), o.fg ?? Q.white, { size, count: o.count });
  return [x0, y0, bw, bh];
}
// the caption (bottom, centred at CAP_Y): types on from `at` (absolute seconds; default E0 + 0.3) over `dur`;
// complete on its first frame when at <= E0 - 1 (use at: -10 after the SLAM).
function viCaption(str, o = {}) {
  const at = o.at ?? E0 + 0.3; if (TT < at) return;
  const n = Math.floor(clamp((TT - at) / (o.dur ?? 0.6)) * str.length + 1e-6);
  viPanel(str, Math.round(CX / G), CAP_Y, { ...o, count: n, size: o.size ?? 15 });
}
// the tag (top-left), pops on at `at` (default E0 + 0.2)
function viTag(str, o = {}) {
  const at = o.at ?? E0 + 0.2; if (TT < at) return;
  const size = 14, tw = viTextW(str, size), [x, y] = TAG_XY;
  pixBox(x, y, tw + 10, 25, { bg: Q.ink, edge: o.edge ?? Q.yellow });
  viText(str, x + 5, y + 2 + 5, o.fg ?? Q.yellow, { size });
}
// a label at (x, y) px, typed on from t0 (absolute), gone (blinks off, no fade) at t1
function viLabel(str, x, y, col, t0, t1, o = {}) {
  if (TT < t0 || (t1 != null && TT >= t1)) return;
  viText(str, x, y, col, { ...o, count: Math.floor(clamp((TT - t0) / (o.dur ?? 0.4)) * str.length + 1e-6) });
}


// ---- the world: a flat night wall and a dark floor the hero stands on (no stars, no specks)
const FLOOR_Y = 311;
function ledWorld() {
  pfill(Q.night);
  prect(0, FLOOR_Y, 270, 480 - FLOOR_Y, Q.ink);
  prect(0, FLOOR_Y, 270, 1, Q.slate);
}
const ledFloor = () => { prect(0, FLOOR_Y, 270, 480 - FLOOR_Y, Q.ink); prect(0, FLOOR_Y, 270, 1, Q.slate); };
// a pixel rectangle outline (w x h px, t px thick)
function pframe(x, y, w, h, col, t = 1) { prect(x, y, w, t, col); prect(x, y + h - t, w, t, col); prect(x, y, t, h, col); prect(x + w - t, y, t, h, col); }
// a pixel arrow from (x0, y0) to (x1, y1); 2 px thick; head of size hs at (x1, y1)
function parrow(x0, y0, x1, y1, col, hs = 4) {
  pline(x0, y0, x1, y1, col); pline(x0 + 1, y0, x1 + 1, y1, col);
  const a = Math.atan2(y1 - y0, x1 - x0);
  for (const s of [-1, 1]) { const hx = Math.round(x1 - hs * Math.cos(a + s * 0.6)), hy = Math.round(y1 - hs * Math.sin(a + s * 0.6)); pline(x1, y1, hx, hy, col); pline(x1 + 1, y1, hx + 1, hy, col); }
}
// whole-pixel wiggle: wig(period s, amp px, phase)
const wig = (per, amp, ph = 0) => Math.round(amp * Math.sin(TAU * (TT / per + ph)));

// ---- the hero (ALWAYS orange, at HERO_PX within 0.5 s of every boundary). o: mood, look, hop, blink
function heroAt(x = HERO_PX[0], y = HERO_PX[1], o = {}) {
  prect(x - 7, FLOOR_Y, 15, 1, Q.ink);
  return pixHero(x, y, HRP, { pal: HERO_PAL, key: o.key ?? 'hero', ...o });
}

// ---- ELECTRON (LIME ball, ink "−"), r px (>= 5 so it is >= 20 screen px). HOLE (empty ring: white rim, ink inside,
// small grey "+"), same size.  These are the ONLY two particle kinds inside the chip; keep <= ~10 of each on screen.
function electron(x, y, r = ER) {
  x = Math.round(x); y = Math.round(y);
  pcircle(x, y, r, Q.ink); pcircle(x, y, r - 1, Q.lime);
  pdither(x - r + 1, y - r + 1, r, r, Q.lime, Q.white, (i, j) => (((i - (x - r + 1)) + (j - (y - r + 1))) < r * 0.5 ? 0.6 : 0));
  prect(x - 2, y, 5, 1, Q.ink);
}
function hole(x, y, r = ER) {
  // an EMPTY spot: an open white ring (2 px), the background shows through, a bold white "+" inside
  x = Math.round(x); y = Math.round(y);
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j); if (d <= r + 0.5 && d > r - 1.6) pset(x + i, y + j, Q.white); }
  prect(x - 2, y, 5, 1, Q.white); prect(x, y - 2, 1, 5, Q.white);
}
// ---- PHOTON: a little wave packet (3 pixel zig-zags + a bright head) travelling along direction (dx, dy),
// coloured by ITS LIGHT: Q.sky = blue light (our chip), Q.red = red light (colour beat only), Q.yellow = the
// phosphor's yellow light, Q.white = white light (blue + yellow mixed).  len px long, head at (x, y).
function photon(x, y, col, dx = 0, dy = -1, len = 30) {
  const n = Math.hypot(dx, dy) || 1, ux = dx / n, uy = dy / n, px = -uy, py = ux;
  let lx = x, ly = y;
  for (let k = 0; k <= len; k++) {
    const s = ((k >> 2) % 2 ? 1 : -1) * ((k & 3) === 0 ? 0 : 4);
    const qx = Math.round(x - ux * k + px * s), qy = Math.round(y - uy * k + py * s);
    if (k) { pline(lx, ly, qx, qy, col); pline(lx + 1, ly, qx + 1, qy, col); }
    lx = qx; ly = qy;
  }
  prect(Math.round(x) - 3, Math.round(y) - 3, 7, 7, col); prect(Math.round(x) - 1, Math.round(y) - 1, 3, 3, Q.white);
}
// ---- HEAT (PINK wavy rising lines = wasted heat). Three columns of wavy pixels above (x, y), height h, scrolling up.
function heatWaves(x, y, h = 26, col = Q.pink, n = 3, gap = 9) {
  const sc = Math.floor(TT * 12) % 8;
  for (let c = 0; c < n; c++) {
    const cx = Math.round(x + (c - (n - 1) / 2) * gap);
    for (let k = 0; k < h; k++) {
      const yy = y - k, s = Math.round(2 * Math.sin((k + sc + c * 3) * 0.6));
      prect(cx + s, yy, 2, 1, col);
    }
  }
}

// ---- BULBS (the room).  Both bulbs are drawn hanging from a cord; (cx, cy) = centre of the glass globe; globe radius R.
// bulbOld(cx, cy, { on: 0..1, R }): clear glass, a zig-zag tungsten FILAMENT (white-hot core + red rim when on),
// screw base below?  — no: these hang base-UP (cord from the ceiling into the base, globe below).
// bulbLED(cx, cy, { on, R, xray: 0..1 }): frosted milky globe (white/ice when on, grey off), a tiny CHIP square on a
// short stem in the middle — shown when xray > 0 (the globe goes see-through) — and NO filament.
const BULB_R = 22;
function bulbBase(cx, cy, R) {
  const bx = cx - 9, by = cy - R - 16;
  prect(cx, 0, 1, by, Q.grey);                                   // cord from the ceiling
  prect(bx, by, 18, 17, Q.slate);
  for (let k = 0; k < 4; k++) prect(bx, by + 2 + k * 4, 18, 1, Q.grey);   // screw ridges
  prect(bx + 2, by + 17, 14, 2, Q.ink);
}
function bulbGlass(cx, cy, R, fill, edge) {
  pcircle(cx, cy, R, edge); pcircle(cx, cy, R - 1, fill);
  prect(cx - 7, cy - R - 1, 15, 4, fill);                       // neck
  prect(cx - 8, cy - R - 1, 1, 4, edge); prect(cx + 8, cy - R - 1, 1, 4, edge);
}
function bulbOld(cx, cy, o = {}) {
  const R = o.R ?? BULB_R, on = o.on ?? 1;
  if (on > 0.5) { pcircle(cx, cy, R + 5, Q.yellow); pcircle(cx, cy, R + 3, Q.night); }   // a solid halo ring (no dither specks)
  bulbBase(cx, cy, R);
  bulbGlass(cx, cy, R, on > 0.5 ? Q.yellow : Q.night, Q.grey);   // warm glass (never sky: sky = blue light)
  // two support wires + filament zig-zag
  prect(cx - 6, cy - R + 2, 1, R - 2, Q.grey); prect(cx + 6, cy - R + 2, 1, R - 2, Q.grey);
  const hot = on > 0.5;
  for (let k = 0; k < 6; k++) pline(cx - 6 + 2 * k, cy + (k % 2 ? -3 : 3), cx - 4 + 2 * k, cy + (k % 2 ? 3 : -3), hot ? Q.white : Q.slate);
  if (hot) { prect(cx - 7, cy - 4, 15, 1, Q.red); prect(cx - 7, cy + 4, 15, 1, Q.red); }
}
const CHIP_IN_BULB = (cx, cy) => [cx - 3, cy + 2, 7, 5];   // the chip square inside bulbLED (x, y, w, h)
function bulbLED(cx, cy, o = {}) {
  const R = o.R ?? BULB_R, on = o.on ?? 1, xr = o.xray ?? 0;
  if (on > 0.5) { pcircle(cx, cy, R + 5, Q.white); pcircle(cx, cy, R + 3, Q.night); }
  bulbBase(cx, cy, R);
  bulbGlass(cx, cy, R, xr > 0.5 ? Q.night : on > 0.5 ? Q.white : Q.grey, xr > 0.5 ? Q.white : Q.grey);
  if (xr > 0.5) {
    prect(cx - 1, cy - R + 2, 3, R, Q.slate);                   // stem / driver column
    const [x, y, w, h] = CHIP_IN_BULB(cx, cy);
    prect(x - 1, y - 1, w + 2, h + 2, Q.grey); prect(x, y, w, h, on > 0.5 ? Q.sky : Q.slate);
  } else if (on > 0.5) {
    prect(cx - 3, cy + 1, 7, 4, Q.ice);                          // a faint bright spot where the chip is
  }
}
// light rays around a lit bulb: n short rays that blink on the beat (white for a LED; yellow-ish ice for the old one)
function bulbRays(cx, cy, R, col = Q.white, n = 8) {
  const on = Math.floor(TT / E8) % 2;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * TAU + (on ? 0.2 : 0), r0 = R + 6, r1 = R + 11 + on * 2;
    pline(Math.round(cx + r0 * Math.cos(a)), Math.round(cy + r0 * Math.sin(a)), Math.round(cx + r1 * Math.cos(a)), Math.round(cy + r1 * Math.sin(a)), col);
  }
}

// ---- THE CHIP (cross-section; screen B): N layer on top (SLATE, electrons), P layer below (PURPLE, holes),
// the junction between them (a dashed white line).  Wires: the top electrode goes to the battery's "−", the bottom
// to its "+" (forward bias).  chipSection({ glow }) draws the block + electrodes + labels only (no particles).
const CHIP = { x: 50, y: 112, w: 170, nH: 80, pH: 80 };      // N: y 112..192, P: y 192..272, junction y = JUNC_Y
const JUNC_Y = CHIP.y + CHIP.nH;
function chipSection(o = {}) {
  const { x, y, w, nH, pH } = CHIP;
  prect(x - 2, y - 6, w + 4, 6, Q.grey);                         // top electrode (metal)
  prect(x - 2, y + nH + pH, w + 4, 6, Q.grey);                   // bottom electrode
  prect(x, y, w, nH, Q.slate);
  prect(x, y + nH, w, pH, Q.purple);
  pframe(x - 1, y - 1, w + 2, nH + pH + 2, Q.ink);
  for (let i = x; i < x + w; i += 6) prect(i, JUNC_Y - 1, 3, 2, o.junc ?? Q.white);   // dashed junction line
}
// ---- THE ENERGY STEP (screen C): an upper ledge (the electrons' level) and a lower ledge (the holes' level).
// stepAt(h): the drop height in px (STEP_H = blue light; STEP_H_RED = red light).  Upper ledge top y = LOW_Y - h.
const STEP_X = 128, LOW_Y = 262, STEP_H = 110, STEP_H_RED = 64;
function energyStep(h = STEP_H, o = {}) {
  const top = LOW_Y - h;
  prect(30, top, STEP_X - 30, 6, Q.slate); prect(30, top, STEP_X - 30, 1, Q.grey);     // upper ledge
  prect(STEP_X, LOW_Y, 232 - STEP_X, 6, Q.purple); prect(STEP_X, LOW_Y, 232 - STEP_X, 1, Q.grey);   // lower ledge
  for (let yy = top + 6; yy < LOW_Y; yy += 4) prect(STEP_X - 1, yy, 1, 2, Q.grey);      // the drop (dotted)
  // the energy axis on the left: an up arrow "năng lượng"
  if (o.axis !== false) { parrow(18, LOW_Y + 4, 18, 96, Q.grey, 4); }
}
