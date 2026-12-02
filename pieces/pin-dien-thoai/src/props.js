// =====================================================================
//  PROPS — pin điện thoại (director's shared helpers; scene agents use them, never edit them)
//  Colour = ONE meaning for the whole video:
//    TERRACOTTA COL.ion  = LITHIUM ION (ion liti, a ball with "+") ONLY — the hero
//    BLUE       COL.el   = ELECTRON (a smaller ball with "−") ONLY
//    YELLOW     COL.en   = ENERGY / light (stored energy, the lit screen, the charger bolt) ONLY
//    RED        C.red    = "blocked" (the ✕ where electrons can't pass the separator) and nothing else
//    graphite greys = cực âm (graphite layers) · sage COL.cat = cực dương (metal-oxide layers) · ink = everything else
//  THE CELL (cross-section, world coords; same in every cell era):
//    left  = CỰC DƯƠNG (+): aluminium foil + sage oxide layers   · middle = electrolyte + the SEPARATOR (màng ngăn)
//    right = CỰC ÂM (−): graphite layers on copper foil          · top    = the outside wire loop (charger / phone)
//  Ions park in SLOTS: 8 in the anode (between graphite layers), 8 in the cathode. Charging: cathode → anode.
//  Discharging: anode → cathode through the separator, while electrons go the LONG way round the top wire.
// =====================================================================
const COL = {
  ion: '#d97757', ionD: '#a9502f',             // LITHIUM ION only
  el: '#3f7fc4', elL: '#a9cdee',               // ELECTRON only
  en: '#f0c55a', enL: '#fbe7a6',               // ENERGY / light only
  gr: '#5f5a55', grL: '#8d877f',               // graphite (anode layers)
  cat: '#9db394', catD: '#6f8a66',             // metal-oxide cathode layers
  al: '#cfd3d6', cu: '#d9925a',                // current-collector foils (aluminium / copper) — thin strips only
  lyte: '#ece4cf',                             // electrolyte (pale, flat)
  sep: '#b9aed0',                              // separator membrane
  body: '#3b3632', bodyL: '#57504a',           // the phone's body
  screen: '#2b2f3a', glass: '#e8e4da',
};
// ---- THE CELL layout (cross-section). Content inside y 560–1220, x 80–960.
const CELL = {
  y0: 640, y1: 1190,                           // top / bottom of the electrodes
  alX: [86, 104],  catX: [104, 372],           // aluminium foil, cathode block
  sepX: [522, 552],                            // the separator (membrane)
  anX: [704, 946], cuX: [946, 964],            // graphite anode block, copper foil
  wireY: 452,                                  // the outside wire's top run
  midX: 525,                                   // where the charger / load sits on the wire
  LAYERS: [662, 782, 902, 1022, 1142],         // layer centre lines (both electrodes); ions sit in the gaps between
};
CELL.GAPS = [722, 842, 962, 1082];             // gap centre lines (y)
// slot positions [x, y] — index 0..7, gap-major (top gap first), two per gap
const SLOT_AN = CELL.GAPS.flatMap((y) => [[772, y], [878, y]]);
const SLOT_CAT = CELL.GAPS.flatMap((y) => [[172, y], [300, y]]);
// a point on the outside wire path, u 0..1, going from the CATHODE top (left foil) over the top to the ANODE top (right foil).
// (Charging electrons travel u: 0 → 1; discharging electrons travel u: 1 → 0.)
const WIRE_PTS = [[95, CELL.y0 - 4], [95, CELL.wireY], [955, CELL.wireY], [955, CELL.y0 - 4]];
function wirePoint(u) {
  const P = WIRE_PTS, L = []; let tot = 0;
  for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
  let s = clamp(u) * tot;
  for (let i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { const k = L[i] ? s / L[i] : 0; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; } s -= L[i]; }
  return P[P.length - 1];
}

// ---- a LITHIUM ION: terracotta ball with a "+" (r ≥ 22). o: { r (26), key, al (alpha 0..1), face (false: tiny eyes for the hero), trapped (0..1: greys it — stuck in the crust) }
function ion(x, y, o = {}) {
  const r = o.r ?? 26, key = o.key || 'ion', al = o.al ?? 1, tr = clamp(o.trapped ?? 0);
  if (al <= 0.01) return;
  const mix = (a, b) => { const A = [parseInt(a.slice(1, 3), 16), parseInt(a.slice(3, 5), 16), parseInt(a.slice(5, 7), 16)], B = [parseInt(b.slice(1, 3), 16), parseInt(b.slice(3, 5), 16), parseInt(b.slice(5, 7), 16)]; return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], 0.45 * tr))).join(',')})`; };
  ctx.save(); ctx.globalAlpha = al;
  paint(ellipsePts(x, y, r, r, 0, 22), { fill: mix(COL.ion, '#9a948c'), key: key + 'b', w: 3.2, tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.35, dens: (px, py) => clamp((px - x + py - y) / (2 * r) + 0.5) }] });
  ctx.globalAlpha = al;
  if (o.face) {
    paint(ellipsePts(x - r * 0.32, y - r * 0.18, r * 0.12, r * 0.16, 0, 10), { fill: C.ink, line: false, key: key + 'e1' });
    paint(ellipsePts(x + r * 0.32, y - r * 0.18, r * 0.12, r * 0.16, 0, 10), { fill: C.ink, line: false, key: key + 'e2' });
    ink([[x + r * 0.4, y + r * 0.32], [x + r * 0.72, y + r * 0.32]], { w: 3.2, color: '#fff6e8', key: key + 'p1', amt: 0.3 });
    ink([[x + r * 0.56, y + r * 0.16], [x + r * 0.56, y + r * 0.48]], { w: 3.2, color: '#fff6e8', key: key + 'p2', amt: 0.3 });
  } else {
    ink([[x - r * 0.42, y], [x + r * 0.42, y]], { w: Math.max(3, r * 0.15), color: '#fff6e8', key: key + 'p1', amt: 0.3 });
    ink([[x, y - r * 0.42], [x, y + r * 0.42]], { w: Math.max(3, r * 0.15), color: '#fff6e8', key: key + 'p2', amt: 0.3 });
  }
  if (tr > 0.05) { ctx.globalAlpha = al * tr; ink(ellipsePts(x, y, r + 7, r + 7, 0, 22), { closed: true, w: 6, color: '#7d776f', key: key + 'cage', amt: 0.6 }); }
  ctx.restore();
}

// ---- an ELECTRON: smaller blue ball with a "−" (r ≥ 18). o: { r (19), key, al }
function electron(x, y, o = {}) {
  const r = o.r ?? 19, key = o.key || 'el', al = o.al ?? 1;
  if (al <= 0.01) return;
  ctx.save(); ctx.globalAlpha = al;
  paint(ellipsePts(x, y, r, r, 0, 18), { fill: COL.el, key: key + 'b', w: 3, tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.3, dens: (px, py) => clamp((px - x + py - y) / (2 * r) + 0.5) }] });
  ctx.globalAlpha = al;
  ink([[x - r * 0.45, y], [x + r * 0.45, y]], { w: Math.max(3, r * 0.17), color: '#eef5fc', key: key + 'm', amt: 0.3 });
  ctx.restore();
}

// ---- THE CELL cross-section. o: {
//   wire (true): draw the outside loop · lyte (true): electrolyte fill between the electrodes
//   sepGlow 0..1: highlight the separator · crust 0..1: the grey crust (SEI) growing on the graphite face (wear era)
//   labels 0..1: write-on of "cực dương (+)", "màng ngăn", "cực âm (−)" (above the electrodes)
//   key }
// Draws NO ions / electrons (the scenes place them with ion()/electron() at SLOT_AN / SLOT_CAT / wirePoint()).
function cell(o = {}) {
  const key = o.key || 'cell', y0 = CELL.y0, y1 = CELL.y1, h = y1 - y0;
  // the pouch outline (thin) around the whole cell
  paint(rrectPts(60, y0 - 44, 930, h + 88, 36), { fill: '#efe7d3', key: key + 'pouch', w: 3.5, tex: [{ k: 'hatch', a: 0.8, gap: 10, al: 0.12 }] });
  if (o.lyte !== false) paint(box(CELL.catX[1], y0, CELL.anX[0] - CELL.catX[1], h), { fill: COL.lyte, line: false, key: key + 'ly' });
  // foils
  paint(box(CELL.alX[0], y0 - 8, CELL.alX[1] - CELL.alX[0], h + 16), { fill: COL.al, key: key + 'al', w: 2.6 });
  paint(box(CELL.cuX[0], y0 - 8, CELL.cuX[1] - CELL.cuX[0], h + 16), { fill: COL.cu, key: key + 'cu', w: 2.6 });
  // cathode block: sage background + 5 oxide layers (rows of rounded tiles)
  paint(box(CELL.catX[0], y0, CELL.catX[1] - CELL.catX[0], h), { fill: '#e3e9dc', key: key + 'catb', w: 3.5 });
  CELL.LAYERS.forEach((ly, i) => {
    for (let k = 0; k < 4; k++) {
      const x = CELL.catX[0] + 12 + k * 64;
      paint(rrectPts(x, ly - 16, 54, 32, 10), { fill: COL.cat, key: key + 'ct' + i + k, w: 2.4, tex: [{ k: 'hatch', a: 0.8, gap: 5, al: 0.3 }] });
    }
  });
  // anode block: pale background + 5 graphite sheets (long bars with a hexagon zig-zag)
  paint(box(CELL.anX[0], y0, CELL.anX[1] - CELL.anX[0], h), { fill: '#e6e2dc', key: key + 'anb', w: 3.5 });
  CELL.LAYERS.forEach((ly, i) => {
    paint(rrectPts(CELL.anX[0] + 10, ly - 13, CELL.anX[1] - CELL.anX[0] - 20, 26, 8), { fill: COL.gr, key: key + 'gl' + i, w: 2.6, tex: [{ k: 'hatch', a: -0.8, gap: 5, al: 0.35, c: '#000' }] });
    const Z = []; for (let k = 0; k <= 12; k++) Z.push([CELL.anX[0] + 18 + k * 18.5, ly + (k % 2 ? -6 : 6)]);
    ink(Z, { w: 2.2, color: COL.grL, key: key + 'gz' + i, amt: 0.4 });
  });
  // the crust (SEI) on the graphite face toward the separator
  const cr = clamp(o.crust ?? 0);
  if (cr > 0.01) paint(box(CELL.anX[0] - 26 * cr, y0, 26 * cr, h), { fill: '#a39d94', key: key + 'sei', w: 2.4, tex: [{ k: 'cross', c: 'rgba(0,0,0,0.3)', al: 0.4, gap: 6 }] });
  // the separator: a porous membrane (dashed walls, pale violet)
  const sg = clamp(o.sepGlow ?? 0);
  if (sg > 0.01) paint(box(CELL.sepX[0] - 16, y0 - 10, CELL.sepX[1] - CELL.sepX[0] + 32, h + 20), { fill: `rgba(185,174,208,${0.45 * sg})`, line: false, key: key + 'sgl' });
  paint(box(CELL.sepX[0], y0 - 6, CELL.sepX[1] - CELL.sepX[0], h + 12), { fill: COL.sep, key: key + 'sep', w: 2.6, tex: [{ k: 'hatch', a: 1.57, gap: 9, al: 0.35 }] });
  for (let k = 0; k < 11; k++) {             // pores (gaps an ion can slip through)
    const py = y0 + 30 + k * (h - 60) / 10;
    paint(box(CELL.sepX[0] + 4, py - 6, CELL.sepX[1] - CELL.sepX[0] - 8, 12), { fill: COL.lyte, line: false, key: key + 'po' + k });
  }
  if (o.wire !== false) {
    ink(WIRE_PTS, { w: 14, color: C.ink, key: key + 'wo', amt: 0.6 });
    ink(WIRE_PTS, { w: 7, color: '#b8742f', key: key + 'wi', amt: 0.6 });
  }
  // terminal signs
  const lb = clamp(o.labels ?? 0);
  if (lb > 0.01) {
    handText('cực dương', 116, y0 - 66, 52, C.ink, { key: key + 'l1', frac: clamp(lb * 3) });
    handText('màng ngăn', 412, y0 - 66, 52, C.ink, { key: key + 'l2', frac: clamp(lb * 3 - 1) });
    handText('cực âm', 744, y0 - 66, 52, C.ink, { key: key + 'l3', frac: clamp(lb * 3 - 2) });
  }
}

// ---- the thing on the top wire at CELL.midX: kind 'charger' (a plug box with a yellow bolt) or 'phone' (a mini
// phone whose screen glows yellow by `lit` 0..1). Drawn over the wire. o: { kind, lit, key, s (1) }
function wireDevice(o = {}) {
  const key = o.key || 'wd', s = o.s ?? 1, x = CELL.midX, y = CELL.wireY, lit = clamp(o.lit ?? 0);
  if (o.kind === 'phone') {
    paint(rrectPts(x - 46 * s, y - 80 * s, 92 * s, 160 * s, 18 * s), { fill: COL.body, key: key + 'pb', w: 3.5 });
    paint(rrectPts(x - 36 * s, y - 66 * s, 72 * s, 132 * s, 10 * s), { fill: lit > 0.02 ? `rgb(${Math.round(lerp(43, 251, lit))},${Math.round(lerp(47, 231, lit))},${Math.round(lerp(58, 166, lit))})` : COL.screen, key: key + 'ps', w: 2.4 });
    if (lit > 0.3) ink(ellipsePts(x, y, 70 * s, 104 * s, 0, 30), { closed: true, w: 10 * s, color: `rgba(240,197,90,${0.4 * lit})`, key: key + 'pg' });
  } else {
    paint(rrectPts(x - 70 * s, y - 54 * s, 140 * s, 108 * s, 20 * s), { fill: '#f6f1e6', key: key + 'cb', w: 3.5, tex: [{ k: 'hatch', a: 0.8, gap: 7, al: 0.2 }] });
    paint([[x + 8 * s, y - 38 * s], [x - 22 * s, y + 6 * s], [x - 2 * s, y + 6 * s], [x - 10 * s, y + 38 * s], [x + 24 * s, y - 8 * s], [x + 4 * s, y - 8 * s]], { fill: COL.en, key: key + 'bolt', w: 2.8 });
  }
}

// ---- a red ✕ (blocked). o: { s (40), frac, key }
function blockX(x, y, o = {}) {
  const s = o.s ?? 40, f = clamp(o.frac ?? 1), key = o.key || 'bx';
  if (f <= 0) return;
  ink([[x - s, y - s], [x + s, y + s]], { w: 12, color: C.red, key: key + '1', frac: clamp(f * 2), amt: 0.6 });
  ink([[x + s, y - s], [x - s, y + s]], { w: 12, color: C.red, key: key + '2', frac: clamp(f * 2 - 1), amt: 0.6 });
}

// ---- a motion arrow (ink, thin; NOT a force: just "goes this way"). o: { w (7), head (26), frac, color, key, al }
function goArrow(ax, ay, bx, by, o = {}) {
  const L = Math.hypot(bx - ax, by - ay); if (L < 2) return;
  const f = clamp(o.frac ?? 1); if (f <= 0) return;
  const ux = (bx - ax) / L, uy = (by - ay) / L, h = o.head ?? 26, tx = ax + (bx - ax) * f, ty = ay + (by - ay) * f, a = Math.atan2(uy, ux);
  const col = o.color || C.ink, key = o.key || 'ga', al = o.al ?? 1;
  ink([[ax, ay], [tx - ux * 6, ty - uy * 6]], { w: o.w ?? 7, color: col, key: key + 's', alpha: al, amt: 0.6 });
  ink([[tx - Math.cos(a - 0.5) * h, ty - Math.sin(a - 0.5) * h], [tx, ty], [tx - Math.cos(a + 0.5) * h, ty - Math.sin(a + 0.5) * h]], { w: o.w ?? 7, color: col, key: key + 'h', alpha: al, amt: 0.6 });
}

// ---- a hand-lettered label with a thin ink leader to (px, py). o: { size (54), color, frac, key, al, lx, ly }
// The text's left edge is clamped so its right edge stays ≤ 930 (UI on the right).
function label(str, x, y, px, py, o = {}) {
  const sz = o.size ?? 54, key = o.key || 'lb' + str, al = o.al ?? 1, w = handW(str, sz), xx = Math.max(64, Math.min(x, 930 - w));
  if (al <= 0.01) return;
  ctx.save(); ctx.globalAlpha = al;
  if (px != null) ink([[xx + (o.lx ?? w / 2), y + (o.ly ?? 12)], [px, py]], { w: 2.8, color: 'rgba(58,36,23,0.8)', key: key + 'l', frac: o.frac, alpha: al, amt: 1 });
  handText(str, xx, y, sz, o.color || C.ink, { key, frac: o.frac, al });
  ctx.restore();
}

// ---- THE PHONE, front view, upright, centred at (x, y), height 820 * s (width 410 * s).
// o: { s (1), screen 0..1 (off → lit yellow-white), xray 0..1 (the lower body turns see-through: the battery pouch
//      appears at BAT), batt 0..1 (the battery-level icon on the screen), key }
// BAT = the battery pouch inside the phone (x-ray) — the bridge object to/from the cell (see BR in head).
function phone(x, y, o = {}) {
  const s = o.s ?? 1, key = o.key || 'ph', w = 410 * s, h = 820 * s, X = x - w / 2, Y = y - h / 2;
  const sc = clamp(o.screen ?? 0), xr = clamp(o.xray ?? 0);
  paint(rrectPts(X + 14 * s, Y + 18 * s, w, h, 56 * s), { fill: 'rgba(58,36,23,0.25)', line: false, key: key + 'sh', tex: [{ k: 'hatch', a: 0.8, gap: 4, al: 0.5 }] });
  paint(rrectPts(X, Y, w, h, 56 * s), { fill: COL.body, key: key + 'body', w: 5, tex: [{ k: 'pencil', c: COL.bodyL, al: 0.4, per: 60 }] });
  const sx = X + 22 * s, sy = Y + 22 * s, sw = w - 44 * s, shh = h - 44 * s;
  const lit = `rgb(${Math.round(lerp(43, 252, sc))},${Math.round(lerp(47, 241, sc))},${Math.round(lerp(58, 205, sc))})`;
  paint(rrectPts(sx, sy, sw, shh, 40 * s), { fill: lit, key: key + 'scr', w: 3 });
  if (sc > 0.3) ink(rrectPts(sx - 10 * s, sy - 10 * s, sw + 20 * s, shh + 20 * s, 48 * s), { closed: true, w: 12 * s, color: `rgba(240,197,90,${0.35 * sc})`, key: key + 'glo' });
  // notch / camera dot
  paint(ellipsePts(x, Y + 50 * s, 10 * s, 10 * s, 0, 12), { fill: '#141414', line: false, key: key + 'cam' });
  // x-ray: the battery pouch inside (a rounded rectangle with a cell sketch: sage | violet | graphite)
  if (xr > 0.01) {
    const [bx, by, br] = BAT, bw = br * 1.7 * s / 1, bh = br * 2.6 * s;
    ctx.save(); ctx.globalAlpha = xr;
    paint(rrectPts(bx - bw / 2, by - bh / 2, bw, bh, 22 * s), { fill: '#efe7d3', key: key + 'bp', w: 3.5, tex: [{ k: 'hatch', a: 0.8, gap: 8, al: 0.15 }] });
    ctx.globalAlpha = xr;
    paint(box(bx - bw / 2 + 16 * s, by - bh / 2 + 18 * s, bw * 0.3, bh - 36 * s), { fill: COL.cat, key: key + 'bc', w: 2.4, tex: [{ k: 'hatch', a: 0.8, gap: 6, al: 0.3 }] });
    ctx.globalAlpha = xr;
    paint(box(bx - 7 * s, by - bh / 2 + 18 * s, 14 * s, bh - 36 * s), { fill: COL.sep, key: key + 'bs', w: 2 });
    ctx.globalAlpha = xr;
    paint(box(bx + bw / 2 - 16 * s - bw * 0.3, by - bh / 2 + 18 * s, bw * 0.3, bh - 36 * s), { fill: COL.gr, key: key + 'bg', w: 2.4, tex: [{ k: 'hatch', a: -0.8, gap: 6, al: 0.3, c: '#000' }] });
    ctx.restore();
  }
  // battery-level icon near the top of the screen
  if (o.batt != null) {
    const bl = clamp(o.batt), ix = x - 60 * s, iy = Y + 110 * s;
    ink(rrectPts(ix, iy, 120 * s, 54 * s, 10 * s), { closed: true, w: 5 * s, color: sc > 0.5 ? C.ink : '#cfc8ba', key: key + 'bi' });
    paint(box(ix + 120 * s, iy + 16 * s, 10 * s, 22 * s), { fill: sc > 0.5 ? C.ink : '#cfc8ba', line: false, key: key + 'bt' });
    if (bl > 0.02) paint(box(ix + 8 * s, iy + 8 * s, (120 - 16) * s * bl, 38 * s), { fill: COL.en, key: key + 'bf', w: 2 });
  }
}
