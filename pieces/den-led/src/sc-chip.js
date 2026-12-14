// =====================================================================
//  sc-chip — chip (12–20.25): the chip cross-section, N layer full of electrons, P layer full of holes;
//  push (20.25–26.25): a battery in forward bias (top/N to "−", bottom/P to "+") pushes both to the junction,
//  pairs meet, vanish, tiny sky flash; white (43.75–51.75): a cut-away white LED: blue chip, yellow phosphor
//  dome, sky + yellow photons merging into a white beam, then the silence act (hold, blink only).
//  chip -> push is a CONTINUATION: both scenes draw cp_B(), a pure function of TT.  Owner: sc-chip agent.
// =====================================================================

// ---- helpers (cp_ prefix) ---------------------------------------------------------------------------------
const cp_q = (t) => Math.floor(t * 12 + 1e-6) / 12;                 // the 12 fps motion grid
const cp_lerp = (a, b, u) => a + (b - a) * u;
// whole-pixel thermal wander of particle i
const cp_wand = (i, t, a = 7) => [
  Math.round(a * Math.sin(TAU * (t / (2.0 + 0.19 * i)) + i * 1.3)),
  Math.round(a * Math.sin(TAU * (t / (2.6 + 0.13 * i)) + i * 2.1)),
];
// thermal drift of particle i: glides across its layer (bouncing off the side walls) with a small vertical wobble
function cp_drift(i, base, t) {
  const A = 9, v = 11 + 2 * (i % 4), ph = i * 13;
  let u = ((t * v + ph) % (4 * A) + 4 * A) % (4 * A); if (u > 2 * A) u = 4 * A - u;      // 0..2A..0 triangle wave
  return [base[0] - A + Math.round(u), base[1] + Math.round(3 * Math.sin(TAU * (t / (1.6 + 0.15 * i)) + i * 2.1))];
}
// a bold vertical arrow from y0 to its tip at y1: a 4 px shaft and a 13 px head, with an ink rim
function cp_arrowV(x, y0, y1, col) {
  const d = Math.sign(y1 - y0), hb = y1 - d * 6, a = Math.min(y0, hb), len = Math.abs(hb - y0) + 1;
  prect(x - 3, a - 1, 6, len + 2, Q.ink);
  for (let k = 0; k <= 6; k++) prect(x - k - 1, y1 - d * k, 2 * k + 2, 1, Q.ink);   // head rim
  prect(x - 2, a, 4, len, col);
  for (let k = 1; k <= 6; k++) prect(x - k, y1 - d * k, 2 * k, 1, col);
}
// a dotted pixel line
function cp_dots(x0, y0, x1, y1, col, gap = 3) {
  const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / gap));
  for (let k = 0; k <= n; k++) prect(Math.round(cp_lerp(x0, x1, k / n)), Math.round(cp_lerp(y0, y1, k / n)), 1, 1, col);
}
// a tiny sky flash (recombination): a plus with a white core, bigger on its first boil
function cp_flash(x, y, big) {
  const L = big ? 6 : 4;
  prect(x - L, y - 1, 2 * L + 1, 3, Q.sky); prect(x - 1, y - L, 3, 2 * L + 1, Q.sky);
  if (big) { pset(x - 4, y - 4, Q.sky); pset(x + 4, y - 4, Q.sky); pset(x - 4, y + 4, Q.sky); pset(x + 4, y + 4, Q.sky); }
  prect(x - 1, y - 1, 3, 3, Q.white);
}
// a typed multi-colour line: parts [[str, col], ...], centred at cx, typed from t0 over dur
function cp_multi(parts, cx, y, t0, dur = 0.6) {
  if (TT < t0) return;
  const full = parts.map((p) => p[0]).join(''), tot = viTextW(full);
  let n = Math.floor(clamp((TT - t0) / dur) * full.length + 1e-6), x = Math.round(cx - tot / 2), acc = '';
  for (const [s, c] of parts) {
    if (n <= 0) break;
    const x0 = Math.round(cx - tot / 2) + (acc ? viTextW(acc) : 0);
    viText(s, x0, y, c, { count: Math.min(n, s.length) });
    n -= s.length; acc += s;
  }
  return x;
}

// =====================================================================
//  SCREEN B — chip + push (one continuous drawing)
// =====================================================================
const CP_E = [[66, 150], [94, 174], [118, 150], [154, 174], [178, 150], [204, 174]];   // electrons (N)
const CP_H = [[66, 230], [94, 206], [118, 230], [154, 206], [178, 230], [204, 206]];   // holes (P), same lanes
const CP_ORDER = [2, 0, 4, 1, 5, 3];          // pair k meets the CP_ORDER[k]-th
const CP_EY = JUNC_Y - 4, CP_HY = JUNC_Y + 4;  // where an electron / a hole stops at the junction (they touch)
const CP_SPAWN_E = 144, CP_SPAWN_H = 240, CP_P = 1.3;
const CP_SMALL = [206, 91, 12, 12];            // the tiny "real size" chip, top-right
const CP_BIG = [CHIP.x - 2, CHIP.y - 6, CHIP.w + 4, CHIP.nH + CHIP.pH + 12];

// the section drawn as a scaled box (during the zoom): electrodes grey, N slate, P purple
function cp_box(x, y, w, h) {
  x = Math.round(x); y = Math.round(y); w = Math.max(3, Math.round(w)); h = Math.max(4, Math.round(h));
  const e = Math.max(1, Math.round(h * 6 / 172));
  prect(x, y, w, h, Q.grey);
  const ih = h - 2 * e, nh = Math.round(ih / 2);
  prect(x + 1, y + e, w - 2, nh, Q.slate); prect(x + 1, y + e + nh, w - 2, ih - nh, Q.purple);
}

// the cp_B timing (all from the words)
function cp_T() {
  return {
    tSmall: ET('chip') + 0.35, tGuide: VW('chip', 'một'), tGrow: VW('chip', 'chip'),
    tN: VW('chip', 'N'), tLopN: VW('chip', 'lớp'), tP: VW('chip', 'P'), tLopP: VW('chip', 'lớp', 2),
    tBat: Math.max(ET('push') + 0.25, VW('push', 'điện')), tDung: VW('push', 'đúng'),
    tPush: Math.max(ET('push') + 0.25, VW('push', 'điện')) + 0.3, tDay: VW('push', 'đẩy'), tCho: VW('push', 'chỗ'), tMeet: VW('push', 'gặp'),
  };
}
// electron / hole k at time t -> [x, y] or null (gone)
function cp_part(k, t, T, isE) {
  const base = isE ? CP_E[k] : CP_H[k], tOn = (isE ? (k % 2 ? VW('chip', 'electron') + 0.2 : T.tN) : k % 2 ? VW('chip', 'trống') : T.tP) + 0.1 + k * 0.08;
  if (t < tOn) return null;
  const tM = T.tMeet + CP_ORDER[k] * 0.24, endY = isE ? CP_EY : CP_HY;
  const w = (tt) => cp_drift(k + (isE ? 0 : 6), base, tt);
  if (t < T.tPush) return w(t);
  if (t < tM) {                          // pushed: from where it was to the junction, in its own lane
    const p0 = w(T.tPush), u = seg(cp_q(t), T.tPush, tM);
    return [Math.round(cp_lerp(p0[0], base[0], Math.min(1, u * 4))) + wig(0.5, 1, k * 0.3), Math.round(cp_lerp(p0[1], endY, u))];
  }
  // after the first meeting: new ones keep coming in from the electrode, one per CP_P
  const n = Math.floor((t - tM) / CP_P), t0 = tM + n * CP_P + 0.18, t1 = tM + (n + 1) * CP_P;
  if (t < t0) return null;
  const y0 = isE ? CP_SPAWN_E : CP_SPAWN_H;
  return [base[0] + wig(0.5, 1, k * 0.3), Math.round(cp_lerp(y0, endY, EZ.i2(seg(t, t0, t1))))];
}
// meeting flashes alive at time t: [[x, y, big], ...]
function cp_flashes(t, T) {
  const out = [];
  for (let k = 0; k < 6; k++) {
    const tM = T.tMeet + CP_ORDER[k] * 0.24;
    for (let n = 0; n < 4; n++) { const tm = tM + n * CP_P; if (t >= tm && t < tm + 0.25) out.push([CP_E[k][0], JUNC_Y, t < tm + 1 / 12]); }
  }
  return out;
}

function cp_B() {
  const t = TT, T = cp_T(), tq = cp_q(t);
  ledWorld();
  // ---- the zoom: a tiny chip (real size ~1 mm) grows into the big cross-section
  const g = EZ.io(seg(tq, T.tGrow, T.tGrow + 0.6));
  if (t >= T.tSmall && t < T.tLopN + 0.6) {
    const [sx, sy, sw, sh] = CP_SMALL;
    if (t >= T.tGuide && g < 1) {         // dotted guides reach out from the tiny chip toward the big one
      const u = EZ.o2(seg(tq, T.tGuide, T.tGrow));
      const [bx, by, bw, bh] = CP_BIG;
      cp_dots(sx, sy + sh, Math.round(cp_lerp(sx, bx, u)), Math.round(cp_lerp(sy + sh, by + bh, u)), Q.grey);
      cp_dots(sx, sy, Math.round(cp_lerp(sx, bx, u)), Math.round(cp_lerp(sy, by, u)), Q.grey);
    }
    pframe(sx - 2, sy - 2, sw + 4, sh + 4, Q.grey);
    cp_box(sx, sy, sw, sh);
  }
  if (t >= T.tGrow && g < 1) {
    const [sx, sy, sw, sh] = CP_SMALL, [bx, by, bw, bh] = CP_BIG;
    cp_box(cp_lerp(sx, bx, g), cp_lerp(sy, by, g), cp_lerp(sw, bw, g), cp_lerp(sh, bh, g));
  }
  const full = g >= 1;
  if (t >= T.tSmall + 0.1 && t < T.tLopN + 0.6) {   // the real-size note, on top of the growing box
    const s = 'chip ~1 mm', tw = viTextW(s, 13), x0 = CP_SMALL[0] - 10 - tw;
    pixBox(x0 - 4, 83, tw + 8, 20, { bg: Q.ink, edge: Q.grey });
    viLabel(s, x0, 89, Q.white, T.tSmall + 0.1, null, { size: 13, dur: 0.25 });
  }
  // ---- the battery (push): slides in from the right, clicks, wires join: TOP (N) to "−", BOTTOM (P) to "+"
  if (t >= T.tBat) {
    const sl = Math.round(40 * (1 - EZ.o3(seg(tq, T.tBat, T.tBat + 0.25)))), bx = 230 + sl;
    if (sl === 0) {
      prect(CHIP.x + CHIP.w, CHIP.y - 4, 25, 2, Q.grey); prect(243, CHIP.y - 4, 2, 52, Q.grey);         // top wire -> "−"
      prect(CHIP.x + CHIP.w, JUNC_Y + CHIP.pH + 2, 25, 2, Q.grey); prect(243, 226, 2, 50, Q.grey);         // bottom wire -> "+"
    }
    prect(bx + 8, 154, 10, 4, Q.grey);                     // terminal nub
    pixBox(bx, 158, 26, 70, { bg: Q.grey, edge: Q.ink });
    prect(bx + 7, 172, 12, 2, Q.ink);                      // "−" (top)
    prect(bx + 7, 210, 12, 2, Q.ink); prect(bx + 12, 205, 2, 12, Q.ink);   // "+" (bottom)
    if (t >= T.tBat + 0.25 && t < T.tBat + 0.25 + 1 / 6) {   // the click
      for (const [cx, cy] of [[243, CHIP.y - 3], [243, 275]]) { prect(cx - 4, cy, 9, 1, Q.white); prect(cx, cy - 4, 1, 9, Q.white); }
    }
  }
  if (full) {
    // the junction brightens on "chỗ hai lớp gặp nhau"
    const jOn = t >= T.tCho;
    chipSection({ junc: jOn ? Q.ice : Q.white });
    if (jOn) { const bl = Math.floor(t / E8) % 2; prect(CHIP.x, JUNC_Y - 1, CHIP.w, 2, bl ? Q.ice : Q.white); prect(44, JUNC_Y - 1, 3, 2, Q.ice); prect(CHIP.x + CHIP.w + 3, JUNC_Y - 1, 3, 2, Q.ice); }
    // edge flashes on "lớp N" / "lớp P"
    const fl = (t0) => t >= t0 && t < t0 + 0.75 && Math.floor((t - t0) * 8) % 2 === 0;
    if (fl(T.tLopN)) pframe(CHIP.x, CHIP.y, CHIP.w, CHIP.nH, Q.ice, 2);
    if (fl(T.tLopP)) pframe(CHIP.x, JUNC_Y, CHIP.w, CHIP.pH, Q.ice, 2);
    // a steady glow on "thừa electron" / "đầy lỗ trống": this layer is full of them
    const st = (w) => t >= VW('chip', w) && t < VW('chip', w) + 0.75;
    if (st('electron')) pframe(CHIP.x, CHIP.y, CHIP.w, CHIP.nH - 1, Q.ice, 2);
    if (st('trống')) pframe(CHIP.x, JUNC_Y + 1, CHIP.w, CHIP.pH - 1, Q.ice, 2);
    // labels + legends (inside the layers, top row of N / bottom row of P)
    viLabel('lớp N', 56, 119, Q.white, T.tLopN, null, { dur: 0.25 });
    viLabel('lớp P', 56, 251, Q.white, T.tLopP, null, { dur: 0.25 });
    if (t >= T.tN + 0.2) { electron(150, 126); viLabel('electron', 160, 120, Q.lime, T.tN + 0.2, null, { size: 13, dur: 0.25 }); }
    if (t >= T.tP + 0.2) { hole(140, 258); viLabel('lỗ trống', 150, 252, Q.white, T.tP + 0.2, null, { size: 13, dur: 0.25 }); }
    // particles
    for (let k = 0; k < 6; k++) { const p = cp_part(k, t, T, false); if (p) hole(p[0], p[1]); }
    for (let k = 0; k < 6; k++) { const p = cp_part(k, t, T, true); if (p) electron(p[0], p[1]); }
    for (const [x, y, big] of cp_flashes(t, T)) cp_flash(x, y, big);
    // push arrows in the left gutter: lime down (N), white up (P)
    if (t >= T.tPush + 0.9) {     // inside the layers, between two lanes, pointing at the junction
      const s = Math.floor(t / E8) % 2;
      cp_arrowV(136, 141 + s * 2, 180 + s * 2, Q.lime);
      cp_arrowV(136, 243 - s * 2, 204 - s * 2, Q.white);
    }
  }
  // labels under the chip
  viLabel('đúng chiều', 235, 292, Q.white, T.tDung, T.tCho, { align: 'right', dur: 0.25 });
  viLabel('chỗ tiếp giáp', 135, 292, Q.ice, T.tCho + 0.05, null, { align: 'center', dur: 0.25 });
  if (t < EE('push') - 0.5) viTag('bên trong chip', { at: ET('chip') + 0.2 });
  // the hero: looks at the tiny chip, 'wow' at "bé xíu", watches the layers, the battery, the push, the junction
  let look = [1, -1], mood, hop = 0;
  if (t >= VW('chip', 'bé') && t < VW('chip', 'bé') + 0.6) mood = 'wow';
  if (t >= T.tLopN && t < T.tP) look = [1, -1];
  if (t >= T.tP && t < T.tBat) look = [1, 1];
  if (t >= T.tBat && t < T.tPush) look = [1, 0];
  if (t >= T.tDay && t < T.tDay + 0.4) { mood = 'wow'; hop = Math.round(4 * Math.sin(Math.PI * seg(tq, T.tDay, T.tDay + 0.4))); }
  if (t >= T.tMeet) { look = [1, 0]; mood = t < T.tMeet + 0.6 ? 'wow' : 'happy'; }
  if (t >= T.tMeet + 0.6 && t >= EE('push') - 0.6) mood = undefined;
  // walks: over to the layers as they are named, home; out to the battery on "Cắm điện", home before the push
  const K = [[0, 30], [T.tN + 0.15, 30], [VW('chip', 'electron') + 0.25, 60], [T.tP + 0.4, 96], [T.tP + 0.9, 96],
    [ET('push') - 0.55, 30], [T.tDung + 0.45, 30], [T.tDung + 1.4, 110], [T.tCho - 1.1, 110], [T.tCho - 0.05, 30]];
  let hx = 30, dir = 0;
  for (let i = 0; i + 1 < K.length; i++) if (tq >= K[i][0] && tq < K[i + 1][0]) {
    hx = Math.round(cp_lerp(K[i][1], K[i + 1][1], seg(tq, K[i][0], K[i + 1][0]))); dir = Math.sign(K[i + 1][1] - K[i][1]);
  }
  if (dir) { look = [dir, 0]; if (!hop) hop = Math.floor(tq * 6) % 2; }
  heroAt(hx, HERO_PX[1], { look, mood, hop });
}
SCENES.chip = () => lowres(RES, cp_B);
SCENES.push = () => lowres(RES, cp_B);

// =====================================================================
//  SCREEN D — white LED package
// =====================================================================
const CP_D = { cx: 135, cy: 236, rx: 58, ry: 52, th: 5, chipY: 272 };
const CP_SPREAD = [-0.5, 0.18, -0.16, 0.46, -0.34, 0.04, 0.32, -0.06];
const CP_YEL = (k) => k % 8 === 1 || k % 8 === 3 || k % 8 === 4 || k % 8 === 6;   // which blue photons the phosphor turns yellow
const cp_ell = (x, y, rx, ry) => ((x - CP_D.cx) / rx) ** 2 + ((y - CP_D.cy) / ry) ** 2;
// angle along the dome: 0 at the left foot, 1 at the right foot
const cp_domeU = (x, y) => 1 - Math.atan2(-(y - CP_D.cy) / CP_D.ry, (x - CP_D.cx) / CP_D.rx) / Math.PI;

function cp_dome(fill, dashed) {
  const { cx, cy, rx, ry, th } = CP_D;
  for (let y = cy - ry; y <= cy; y++) for (let x = cx - rx; x <= cx + rx; x++) {
    const e = cp_ell(x, y, rx, ry); if (e > 1) continue;
    if (dashed > 0 && cp_ell(x, y, rx - 1, ry - 1) > 1 && cp_domeU(x, y) <= dashed && Math.floor(cp_domeU(x, y) * 40) % 2 === 0) pset(x, y, Q.grey);
    if (fill > 0 && cp_ell(x, y, rx - th, ry - th) > 1 && cp_domeU(x, y) <= fill) pset(x, y, Q.yellow);
  }
}
function cp_cup(dy) {
  const y0 = 236 + dy, y1 = 286 + dy;
  ppoly([[76, y0], [194, y0], [162, y1 + 2], [108, y1 + 2]], Q.grey);
  ppoly([[83, y0], [187, y0], [158, y1 - 2], [112, y1 - 2]], Q.ink);
  prect(76, y0, 118, 1, Q.white);                 // a metal glint on the rim
  prect(104, y1 + 2, 62, 4, Q.slate);             // base
}
// photon k: [x, y, col, dx, dy, len] or null
function cp_ph(k, t, tC, tPh, tMix) {
  const tk = tC + k * 0.13; if (t < tk) return null;
  const a = -Math.PI / 2 + CP_SPREAD[k % CP_SPREAD.length], v = 110, s = v * (t - tk);
  let dx = Math.cos(a), dy = Math.sin(a), x = CP_D.cx + dx * s, y = CP_D.chipY + dy * s, col = Q.sky, len = Math.min(18, s);
  // where it reaches the phosphor shell
  let sh = 0; while (sh < 200 && cp_ell(CP_D.cx + dx * sh, CP_D.chipY + dy * sh, CP_D.rx - CP_D.th, CP_D.ry - CP_D.th) < 1) sh++;
  const tHit = tk + sh / v, hx = CP_D.cx + dx * sh, hy = CP_D.chipY + dy * sh;
  if (s > sh && CP_YEL(k) && tHit >= tPh && cp_domeU(hx, hy) <= seg(cp_q(tHit), tPh, tPh + 0.6)) {
    // absorbed by the phosphor and sent on outward as YELLOW light (a little turned)
    const b = a + (k % 2 ? 0.22 : -0.22); dx = Math.cos(b); dy = Math.sin(b);
    const r = s - sh; x = hx + dx * r; y = hy + dy * r; col = Q.yellow; len = Math.min(18, r);
  }
  if (t >= tMix && y < 176) col = Q.white;         // above the dome blue + yellow mix to WHITE
  if (y < 112 || x < 20 || x > 250) return null;
  return [Math.round(x), Math.round(y), col, dx, dy, Math.max(2, Math.round(len))];
}

SCENES.white = () => lowres(RES, () => {
  const SIL = snap8(VL('white').t1);              // the silence act: from here only a blink
  const t = Math.min(TT, SIL), tq = cp_q(t);
  const tIn = ET('white') + 0.5, tC = VW('white', 'chip'), tX = VW('white', 'xanh'), tPh = VW('white', 'phủ'),
    tBot = VW('white', 'bột'), tMix = VW('white', 'xanh', 2), tTr = VW('white', 'trắng', 2);
  ledWorld();
  // the package rises into place
  const dy = Math.round(26 * (1 - EZ.o3(seg(tq, tIn, tIn + 0.6))));
  // white beam (behind): rays fan up out of the dome top
  if (t >= tMix) {
    const hB = Math.round(62 * EZ.o2(seg(tq, tMix, tMix + 0.5))), s = Math.floor(t / E8) % 2;
    for (let k = -2; k <= 2; k++) {
      const x0 = CP_D.cx + k * 9, x1 = CP_D.cx + k * 20, yb = 180 - hB - ((k + s) % 2 ? 0 : 4);
      if (hB > 2) { pline(x0, 180, x1, yb, Q.white); pline(x0 + 1, 180, x1 + 1, yb, Q.white); }
    }
  }
  cp_cup(dy);
  // the chip: dim until "chip", then blue (sky)
  const on = t >= tC && !(t < tC + 0.34 && Math.floor((t - tC) * 12) % 4 >= 2);   // blinks on
  prect(122, CP_D.chipY + dy - 1, 27, 11, Q.ink);
  prect(123, CP_D.chipY + dy, 25, 9, on ? Q.sky : Q.slate);
  if (on && Math.floor(t / E8) % 2) prect(126, CP_D.chipY + dy + 1, 19, 2, Q.ice);
  // the phosphor dome: dashed outline, then it fills yellow (sweeping left -> right) on "phủ bột"
  if (dy === 0) cp_dome(t >= tPh ? EZ.o2(seg(tq, tPh, tPh + 0.6)) : 0, seg(tq, tIn + 0.15, tC));
  // photons (sky from the chip; some leave the phosphor yellow; white above the dome after "xanh trộn")
  if (t >= tC) for (let k = 0; k < 80; k++) { const p = cp_ph(k, t, tC, tPh, tMix); if (p) photon(p[0], p[1], p[2], p[3], p[4], p[5]); }
  // labels
  viLabel('chip xanh dương', CP_D.cx, 296, Q.sky, tX, null, { align: 'center', dur: 0.25 });
  if (t >= tBot) viCaption('bột huỳnh quang vàng', { at: tBot, dur: 0.3, edge: Q.yellow, fg: Q.yellow });
  cp_multi([['xanh', Q.sky], [' + ', Q.white], ['vàng', Q.yellow], [' = trắng', Q.white]], CP_D.cx, 100, tMix + 0.1, 0.3);
  viTag('đèn LED trắng', { at: ET('white') + 0.2 });
  // the hero: watches the chip, then the beam; 'wow' on "trắng"; in the silence it only blinks
  let look = t < tPh ? [1, 0] : [1, -1], mood = t >= tTr ? 'wow' : t >= tMix ? 'happy' : undefined;
  const sil = TT >= SIL;
  const hop = t >= tC && t < tC + 0.4 ? Math.round(4 * Math.sin(Math.PI * seg(tq, tC, tC + 0.4))) : 0;
  // walks over to peek into the cup while it is built, home again soon after the chip lights
  const WK = [[0, 30], [tIn - 0.1, 30], [tIn + 0.75, 64], [tC + 0.3, 64], [tC + 1.0, 30], [tBot + 0.4, 30], [tBot + 1.1, 64], [tMix - 0.3, 64], [tMix + 0.4, 30]];
  let hx = 30;
  for (let i = 0; i + 1 < WK.length; i++) if (tq >= WK[i][0] && tq < WK[i + 1][0]) {
    hx = Math.round(cp_lerp(WK[i][1], WK[i + 1][1], seg(tq, WK[i][0], WK[i + 1][0])));
    const d = Math.sign(WK[i + 1][1] - WK[i][1]); if (d) { look = [d, 0]; }
  }
  const walking = hx !== 30 && hx !== 64;
  if (!walking && hx === 64 && t < tC) look = [1, -1];
  heroAt(hx, HERO_PX[1], { look, mood, hop: hop || (walking ? Math.floor(tq * 6) % 2 : 0), frame: sil ? Math.floor(SIL / BEAT + 1e-6) % 2 : undefined, blink: sil && TT >= SIL + 0.42 && TT < SIL + 0.6 });
});
