// =====================================================================
//  PROPS — động đất (director's shared helpers; scene agents use them, never edit them)
//  Sketchbook pens: gline (ink), gpencil (graphite), scribbleFill (colour), handLetter (lettering, face 'hand' ONLY:
//  HAND = Pangolin, Vietnamese-safe).
//  Colour (one colour = one meaning): TERRACOTTA = the hero only · TAN (COL.plateA) / SAGE (COL.plateB) = the two
//  plates / the two fault blocks (left = tan, right = sage, everywhere) · RED-ORANGE (COL.hot) = the hot, soft mantle
//  only · YELLOW (COL.energy) = stored strain energy / the release only · BLUE (COL.p) = P wave only ·
//  PLUM (COL.s) = S wave only · GREEN (COL.surf) = surface wave only · graphite = arrows of motion, ticks, friction.
// =====================================================================
// ---- a short hand-lettered label (Vietnamese-safe), centred by default
const label = (str, x, y, size = 56, o = {}) => handLetter(str, x, y, size, { face: 'hand', align: o.align ?? 'center', col: o.col ?? SK.ink, reveal: o.reveal ?? 1, key: o.key ?? ('lb' + str) });
// ---- the scene tag (top-left, tape + red underline), written on at the era start
function viTagDraw(str, now) {
  const size = 66, w = letterW(str, size, 'hand'), x = 84, y = 340;
  tapeStrip(x + w / 2, y - size * 0.3, w + 70, -0.03, 'tagtape' + str, size * 1.15);
  const [x0, x1] = handLetter(str, x, y, size, { face: 'hand', align: 'left', reveal: now ? 1 : ev(E0 + 0.1, 0.3), key: 'tag' + str, jit: 0.7 });
  underline(x0, x1, y + 20, { col: SK.red, w: 5, key: 'tagu' + str, part: now ? 1 : ev(E0 + 0.4, 0.2) });
}
const viTag = (str) => { const f = () => viTagDraw(str, false); if (DEFER) DEFER.push(f); else f(); };
// a tag already written (for "payoff", which opens on the hard cut: complete on its first frame)
const viTagNow = (str) => { const f = () => viTagDraw(str, true); if (DEFER) DEFER.push(f); else f(); };
// captions: the kit's pageCaption(lines, [[i, 'word']], { at, size }) — hand face (Pangolin). Use size 62.
// ≤ ~22 characters per line, ≤ 2 lines, at y ≈ 1330–1440. pageCaption(..., { at: -10 }) = already written (payoff).
// a group drawn at alpha a (multiplies every pen inside)
function alphaDo(a, f) { if (a <= 0.005) return; ctx.save(); ctx.globalAlpha *= clamp(a); f(); ctx.restore(); }
// smooth a coarse polygon into a soft lumpy outline (chaikin ×2)
function loopify(P) {
  let Q = P;
  for (let k = 0; k < 2; k++) { const R = []; for (let i = 0; i < Q.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length]; R.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } Q = R; }
  return Q;
}

// ---- THE HERO (the channel's terracotta doodle). o: everything doodleHero takes (look, mood, arms, legs, step, rot,
// sx, sy, key). `shake` (0..1) jiggles it a few px (an earthquake under its feet) — deterministic on TT.
function hero(x, y, r = HR, o = {}) {
  const s = clamp(o.shake ?? 0), jx = s * 9 * Math.sin(TT * 47), jy = s * 5 * Math.sin(TT * 61 + 1);
  return doodleHero(x + jx, y + jy, r, { ...o, rot: (o.rot ?? 0) + s * 0.06 * Math.sin(TT * 39) });
}

// ---- a chunky hand-drawn arrow from (x0, y0) to (x1, y1): colour scribble inside an ink outline.
// o: { col (fill), w (shaft width, 40), head (head length, 1.6*w), part (grow 0..1 from the tail), key, a }
function bigArrow(x0, y0, x1, y1, o = {}) {
  const k = clamp(o.part ?? 1); if (k <= 0.01) return;
  const D = Math.hypot(x1 - x0, y1 - y0), L = D * k, ux = (x1 - x0) / D, uy = (y1 - y0) / D;
  const w = o.w ?? 40, hl = Math.min(o.head ?? w * 1.6, L * 0.6), nx = -uy, ny = ux, sl = L - hl;
  const pt = (s, n) => [x0 + ux * s + nx * n, y0 + uy * s + ny * n];
  const P = [pt(0, -w / 2), pt(sl, -w / 2), pt(sl, -w), pt(L, 0), pt(sl, w), pt(sl, w / 2), pt(0, w / 2), pt(0, -w / 2)];
  const key = o.key || 'ba';
  alphaDo(o.a ?? 1, () => {
    gfill(P, SK.sheet, { a: 1, key: key + 'p' });
    scribbleFill(P, o.col || SK.graphL, { key: key + 's', gap: 12, w: 4, base: 0.45, a: 0.9 });
    gline(P, { w: 4.5, key: key + 'o' });
  });
}

// =====================================================================
//  SCREEN A — THE LAND (hook, end): a side cutaway. Sky above GROUND_Y; under it the crust (tan, graphite strata)
//  down to MANTLE_Y; under that the hot soft mantle (red-orange scribble) to y 1250. The hero stands on the grass at
//  HERO_LAND; a small house at HOUSE_LAND.
// =====================================================================
// the cutaway block. o: { key, a, drift (px: the crust slides right by this much — strata ticks move, the block edge
// stays), mantle (0..1 shows the mantle), flow (0..1 slow mantle swirl arrows) }
function landBlock(o = {}) {
  const key = o.key || 'lb', a = o.a ?? 1, dr = o.drift ?? 0;
  const X0 = 40, X1 = 1040;
  alphaDo(a, () => {
    // grass line
    const G = []; for (let x = X0; x <= X1; x += 40) G.push([x, GROUND_Y + 3 * Math.sin(x * 0.05)]);
    // crust
    const C = [...G, [X1, MANTLE_Y], [X0, MANTLE_Y]];
    gfill(C, COL.plateAL, { key: key + 'cf' });
    for (let i = 0; i < 3; i++) {                                         // strata: dashes that slide with the crust
      const y = GROUND_Y + 60 + i * 55;
      for (let j = 0; j < 6; j++) {
        const x = X0 + 30 + (((j * 190 + dr + i * 70) % 1140) + 1140) % 1140 - 60;
        if (x < X0 + 10 || x > X1 - 110) continue;
        gpencil([[x, y], [x + 90, y + 4]], { w: 4, col: COL.plateA, key: key + 'st' + i + j, a: 0.8, amp: 0.5 });
      }
    }
    gline([[X0, MANTLE_Y], [X1, MANTLE_Y]], { w: 4.5, key: key + 'mo', second: false });
    const mk = clamp(o.mantle ?? 1);
    if (mk > 0.01) {
      const M = [[X0, MANTLE_Y], [X1, MANTLE_Y], [X1, 1250], [X0, 1250]];
      scribbleFill(M, COL.hotL, { key: key + 'mf', gap: 20, w: 7, base: 0.5, a: mk });
      const fk = clamp(o.flow ?? 0);
      for (let i = 0; i < 3 && fk > 0.01; i++) {                          // slow swirl ticks in the mantle
        const cx = 220 + i * 320, cy = (MANTLE_Y + 1250) / 2, ph = TT * 0.5 + i * 2.1;
        gpencil(arcPts(cx, cy, 60, ph, ph + 2.2, 10), { w: 5, col: COL.hot, key: key + 'sw' + i, a: 0.8 * fk * mk, amp: 0.6 });
      }
    }
    gline([[X0, GROUND_Y], [X0, 1250]], { w: 4, key: key + 'el', second: false, a: 0.7 });
    gline([[X1, GROUND_Y], [X1, 1250]], { w: 4, key: key + 'er', second: false, a: 0.7 });
    gline(G, { w: 6, col: SK.green, key: key + 'g' });
  });
}
// a small house standing on the ground at (x, yBase) (yBase = its floor line). o: { key, a, s (scale), shake (0..1),
// tilt (radians, a damaged lean) }
function house(x, yBase, o = {}) {
  const key = o.key || 'hs', a = o.a ?? 1, s = o.s ?? 1, k = clamp(o.shake ?? 0);
  const jx = k * 10 * Math.sin(TT * 43 + x), tilt = (o.tilt ?? 0) + k * 0.05 * Math.sin(TT * 37 + x);
  alphaDo(a, () => {
    ctx.save(); ctx.translate(x + jx, yBase); ctx.rotate(tilt); ctx.scale(s, s);
    const B = [[-70, 0], [70, 0], [70, -95], [-70, -95]], R = [[-88, -92], [0, -160], [88, -92]];
    gfill(B, SK.sheet, { key: key + 'bf' });
    gline(closeP(B), { w: 4.5, key: key + 'bo' });
    gfill([...R], '#c9b7a3', { key: key + 'rf' });
    gline(R, { w: 5, key: key + 'ro' });
    gline(closeP([[-20, 0], [20, 0], [20, -55], [-20, -55]]), { w: 3.5, key: key + 'd', second: false });
    gline(closeP([[35, -70], [58, -70], [58, -48], [35, -48]]), { w: 3, key: key + 'w', second: false });
    ctx.restore();
  });
}

// =====================================================================
//  SCREEN B — THE GLOBE (plates): Earth at GLOBE [x, y, r] with a cut-away wedge (thin crust over the red-orange
//  mantle) and the plates' seams on the face. Plate fills are the tan/sage pair.
// =====================================================================
// o: { key, a, seams (0..1 writes the seams on), wedge (0..1 opens the cutaway), spin (rad offset of the seams) }
function globe(o = {}) {
  const key = o.key || 'gl', a = o.a ?? 1, [gx, gy, gr] = GLOBE;
  alphaDo(a, () => {
    const D = loopPts(gx, gy, gr, gr, 0, 0, 64);
    gfill(D, COL.plateBL, { key: key + 'f' });
    const sp = o.spin ?? 0;
    // the seams: 3 jagged lines across the face (front hemisphere only)
    const sk = clamp(o.seams ?? 1);
    for (let i = 0; i < 3 && sk > 0.01; i++) {
      const P = []; const lon = -0.9 + i * 0.85 + sp;
      for (let j = 0; j <= 14; j++) {
        const lat = -1.25 + j * (2.5 / 14), jag = 0.07 * Math.sin(j * 2.3 + i * 5);
        const x = gx + gr * Math.sin(lon + jag) * Math.cos(lat), y = gy - gr * Math.sin(lat);
        if (Math.cos(lon + jag) > 0) P.push([x, y]);
      }
      if (P.length > 1) gline(writeOn(P, sk) || P, { w: 5, col: SK.ink, key: key + 'sm' + i, amp: 0.6 });
    }
    const wk = clamp(o.wedge ?? 0);
    if (wk > 0.01) {                                                     // the wedge, lower-right quarter
      const a0 = 0.05, a1 = 0.05 + 1.35 * EZ.o3(wk);
      const Wd = [[gx, gy], ...arcPts(gx, gy, gr, a0, a1, 20)];
      gfill(Wd, COL.hotL, { key: key + 'wf' });
      scribbleFill(Wd, COL.hot, { key: key + 'ws', gap: 22, w: 6, base: 0.35, a: 0.7 });
      const Cr = [...arcPts(gx, gy, gr, a0, a1, 20), ...arcPts(gx, gy, gr - 26, a1, a0, 20)];
      gfill(Cr, COL.plateAL, { key: key + 'cr' });
      gline(Cr, { w: 3.5, key: key + 'co', closed: true, second: false });
      gline(Wd, { w: 4.5, key: key + 'wo', closed: true });
    }
    gline(loopPts(gx, gy, gr, gr, 0.05), { w: 6, key: key + 'o' });
  });
}

// =====================================================================
//  SCREEN C — THE FAULT FROM ABOVE (lock, bend, years, payoff): an aerial field split by the fault (a vertical line
//  at FAULT_X, y 420..1220). LEFT block = tan (moves UP the page), RIGHT block = sage (moves DOWN). A fence of posts
//  runs across at FENCE_Y. bend (0..1) = the elastic bend of the fence near the fault (S-curve); slip (px) = the
//  offset after the rupture (left side up by slip/2, right side down by slip/2), and the fence is then straight but
//  broken at the fault.
// =====================================================================
// the fence's y at x for a given bend and slip (the scene agents use it to place the posts).
// ELASTIC REBOUND (Reid): far from the fault the blocks keep moving (left part of the fence carried UP, right part
// DOWN), but AT the fault friction holds the fence together -> an S-curve that is continuous at the fault (bend 0..1).
// After the rupture (slip = SLIP) the near-fault part has caught up: each half is straight again, left half SLIP/2
// higher, right half SLIP/2 lower -> an offset AT the fault. Use bend = 1 with slip = 0 just before the snap, and
// bend = 0 with slip = SLIP after it.
function fenceY(x, bend = 0, slip = 0) {
  const d = x - FAULT_X, side = Math.sign(d) || 1, far = (1 - Math.exp(-Math.abs(d) / 150));
  return FENCE_Y + side * (SLIP / 2) * far * bend + side * (slip / 2);      // screen y grows DOWN: left (side -1) goes UP
}
// the field from above. o: { key, a, bend, slip, locked (0..1 shows the friction teeth on the fault), push (0..1 the
// two big plate arrows), posts (0..1 writes the fence on) }
function faultField(o = {}) {
  const key = o.key || 'ff', a = o.a ?? 1, bend = o.bend ?? 0, slip = o.slip ?? 0;
  alphaDo(a, () => {
    const L = [[70, 420], [FAULT_X, 420], [FAULT_X, 1220], [70, 1220]], R = [[FAULT_X, 420], [1010, 420], [1010, 1220], [FAULT_X, 1220]];
    gfill(L, COL.plateAL, { key: key + 'lf' });
    gfill(R, COL.plateBL, { key: key + 'rf' });
    gline(closeP(L), { w: 4, key: key + 'lo', second: false, a: 0.7 });
    gline(closeP(R), { w: 4, key: key + 'ro', second: false, a: 0.7 });
    // the fault line (jagged)
    const F = []; for (let y = 420; y <= 1220; y += 40) F.push([FAULT_X + 7 * Math.sin(y * 0.09), y]);
    gline(F, { w: 7, key: key + 'fl' });
    const lk = clamp(o.locked ?? 0);
    for (let i = 0; i < 6 && lk > 0.01; i++) {                           // friction teeth: little interlocking zigzags
      const y = 500 + i * 130;
      gpencil([[FAULT_X - 22, y - 16], [FAULT_X + 18, y], [FAULT_X - 22, y + 16]], { w: 5, col: SK.graph, key: key + 'tz' + i, a: lk, amp: 0.5 });
    }
    // the fence: a rail + posts every 70 px, written on from the left
    const pk = clamp(o.posts ?? 1);
    if (pk > 0.01) {
      const xs = []; for (let x = 100; x <= 980; x += 10) xs.push(x);
      const xEnd = 100 + 880 * pk;
      const railL = xs.filter((x) => x < FAULT_X - 4 && x <= xEnd).map((x) => [x, fenceY(x, bend, slip)]);
      const railR = xs.filter((x) => x > FAULT_X + 4 && x <= xEnd).map((x) => [x, fenceY(x, bend, slip)]);
      if (railL.length > 1) gline(railL, { w: 6, col: '#8a5a33', key: key + 'rl', amp: 0.4 });
      if (railR.length > 1) gline(railR, { w: 6, col: '#8a5a33', key: key + 'rr', amp: 0.4 });
      for (let x = 100; x <= xEnd; x += 70) {
        if (Math.abs(x - FAULT_X) < 20) continue;
        const y = fenceY(x, bend, slip);
        gfill(loopPts(x, y, 11, 11, 0, 0, 12), '#8a5a33', { key: key + 'p' + x });
        gline(loopPts(x, y, 11, 11, 0.05), { w: 3.5, key: key + 'po' + x, second: false });
      }
    }
    const ak = clamp(o.push ?? 0);
    if (ak > 0.01) {
      bigArrow(260, 1130, 260, 930, { col: COL.plateA, w: 44, part: ak, key: key + 'aL' });
      bigArrow(820, 510, 820, 710, { col: COL.plateB, w: 44, part: ak, key: key + 'aR' });
    }
  });
}

// =====================================================================
//  SCREEN D — THE SECTION (focus, waves, surface): a side cross-section. Surface at SURF_Y (houses + the hero on it),
//  rock below (tan) to y 1250; the hypocenter FOCUS (a yellow burst star) deep under the epicenter EPI (on the surface).
// =====================================================================
// o: { key, a, fault (0..1 draws the dipping fault line through FOCUS) }
function section(o = {}) {
  const key = o.key || 'sc', a = o.a ?? 1;
  alphaDo(a, () => {
    const G = []; for (let x = 40; x <= 1040; x += 40) G.push([x, SURF_Y + 3 * Math.sin(x * 0.05)]);
    const C = [...G, [1040, 1250], [40, 1250]];
    gfill(C, COL.plateAL, { key: key + 'cf' });
    for (let i = 0; i < 4; i++) gpencil([[60, SURF_Y + 120 + i * 140], [1020, SURF_Y + 132 + i * 140]], { w: 3, col: COL.plateA, key: key + 'st' + i, a: 0.35, amp: 1 });
    const fk = clamp(o.fault ?? 1);
    if (fk > 0.01) gline(writeOn([[FOCUS[0] - 0.35 * (FOCUS[1] - SURF_Y - 10), SURF_Y + 10], [FOCUS[0] + 0.35 * (1240 - FOCUS[1]), 1240]], fk) || [[0, 0], [0, 0]], { w: 5, col: SK.graph, key: key + 'fl', a: 0.8 });
    gline(G, { w: 6, col: SK.green, key: key + 'g' });
  });
}
// the focus burst (yellow = the released energy): a 6-point star. k (0..1) pops it, pulse adds a breath.
function burst(x, y, r, k = 1, key = 'bu') {
  if (k <= 0.01) return;
  const P = []; for (let i = 0; i < 12; i++) { const an = i / 12 * TAU + 0.2, rr = (i % 2 ? 0.45 : 1) * r * EZ.back(clamp(k)) * (1 + 0.06 * Math.sin(TT * 5)); P.push([x + Math.cos(an) * rr, y + Math.sin(an) * rr]); }
  gfill(P, COL.energy, { key: key + 'f' });
  gline(closeP(P), { w: 4.5, col: COL.energyD, key: key + 'o' });
}
// a wave front: an arc ring of radius R around (x, y), clipped to y >= yTop (inside the ground), drawn in col.
// o: { key, a, w, dash (true = dashed, for "P" compression ticks) , wob (0..1 sinusoidal wiggle along the ring, "S") }
function waveRing(x, y, R, col, o = {}) {
  if (R < 4) return;
  const key = o.key || 'wr', a = o.a ?? 1, yTop = o.yTop ?? SURF_Y + 8, wob = o.wob ?? 0;
  const P = [];
  for (let i = 0; i <= 72; i++) {
    const an = i / 72 * TAU, rr = R + wob * 12 * Math.sin(an * Math.max(6, R / 22) + TT * 10);
    const px = x + Math.cos(an) * rr, py = y + Math.sin(an) * rr;
    P.push(py >= yTop ? [px, py] : null);
  }
  let run = [];
  const flush = (n) => { if (run.length > 1) gline(run, { w: o.w ?? 6, col, key: key + n, a, second: false, amp: 0.4 }); run = []; };
  P.forEach((p, i) => { if (p) run.push(p); else flush(i); }); flush('e');
}
