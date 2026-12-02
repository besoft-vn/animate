// =====================================================================
//  PROPS — động cơ đốt trong (director's shared helpers; scene agents use them, never edit them)
//  THE ENGINE is one true-to-life machine driven by ONE number: the cycle angle phi (degrees, 0..720 per cycle,
//  0 = piston at top dead centre at the START of the intake stroke). Everything follows from it physically:
//   - slider-crank: crank angle theta = phi (clockwise on screen), piston crown y from the exact formula
//     y = CY - (r cos th + sqrt(l^2 - r^2 sin^2 th)) - pinOffset  (faster near TDC, slower near BDC — real asymmetry)
//   - single overhead camshaft at HALF crank speed (rho = phi / 2, same direction); the cam lobes' shapes are
//     DERIVED from the valve-lift curves, so the rocker always rides the lobe it is drawn on
//   - rocker arms: the lobe lifts the inner end, the outer end pushes the valve open (ratio ROCK_K)
//   - real valve timing (ENG.IVO..): intake opens 10° before TDC, closes 40° after BDC; exhaust opens 40° before BDC,
//     closes 10° after TDC (overlap); spark 15° before TDC; flame front grows from the plug over ~30° of crank
//   - the gas above the piston: FRESH mixture (blue) darkens as it is compressed (density = V0 / V), BURNING (yellow ->
//     orange), HOT EXPANDING gas (orange -> red-brown as it cools), EXHAUST (grey-brown) pushed out of the port.
//  Colour = one meaning: BLUE = fresh fuel-air mixture · YELLOW/ORANGE = flame / hot burning gas · GREY-BROWN = exhaust
//  · RED (forceArrow) = forces only · metal = greys (cut faces cross-hatched like a technical section drawing).
//  Layout (world px, 1080 wide): cylinder axis x = EX, intake on the LEFT, exhaust on the RIGHT.
// =====================================================================

const ENG = (() => {
  const S = 4.6;                                   // px per mm (Honda 110 cc class: bore 50, stroke 55.6 mm)
  const BORE = 50 * S, R = 55.6 * S / 2, L = R * 3.5;   // rod / crank-radius ratio 3.5 (MIT notes: 3–4)
  const EX = 540, DECK = 520;                      // cylinder axis; head-gasket plane (top of the bore)
  const CLR = 8, PIN = 92, PH = 190;               // crown below the deck at TDC; crown -> wrist pin; piston height
  const CY = DECK + CLR + PIN + L + R;             // crankshaft centre
  const ROOF = 52;                                 // pent-roof chamber height at the centre
  return {
    S, BORE, R, L, EX, DECK, CLR, PIN, PH, CY, ROOF,
    IVO: -10, IVC: 230, EVO: 495, EVC: 730, SPARK: 350, BURN: 35,
    CAM: [EX, DECK - 257], CAMR: 36, CAMH: 22,     // camshaft centre, base-circle radius, lobe lift (px)
    ROCK_K: 1.25,                                  // rocker ratio: valve lift = cam lift * ROCK_K
  };
})();
const COL = {
  alu: '#dcd8cf', aluD: '#b9b3a7', steel: '#c4c2bd', steelD: '#8e8a84', steelL: '#e4e2dd', dark: '#5d5852',
  fresh: [156, 200, 226], burn0: [250, 214, 96], burn1: [238, 140, 52], hot: [196, 82, 44], exh: [150, 140, 130],
  oil: '#b98a3c', fin: '#cfcac0', plug: '#efe9dc', plugC: '#a9774a',
};
const rgb = (c, a = 1) => `rgba(${c.map(Math.round).join(',')},${a})`;
const mixC = (a, b, u) => a.map((v, i) => lerp(v, b[i], clamp(u)));
const darkC = (c, k) => c.map((v) => v * k);

// ---- the motion law -------------------------------------------------
// cycle-relative helpers: ph = phi mod 720
const cyc = (phi) => mod(phi, 720);
// a smooth cam-like lift 0..1 between open and close angles (cyclic, degrees)
function liftU(ph, open, close) {
  const d = mod(close - open, 720), u = mod(ph - open, 720) / d;
  if (u <= 0 || u >= 1) return 0;
  const s = Math.sin(Math.PI * u); return s * s;
}
const camLiftI = (ph) => liftU(ph, ENG.IVO, ENG.IVC);
const camLiftE = (ph) => liftU(ph, ENG.EVO, ENG.EVC);
// piston kinematics: crown y and wrist-pin centre, crank-pin centre
function pistonAt(phi) {
  const th = phi * DEG, { R, L, CY, EX, PIN } = ENG;
  const sy = R * Math.cos(th) + Math.sqrt(L * L - R * R * Math.sin(th) ** 2);
  const pinY = CY - sy;
  return { crown: pinY - PIN, pin: [EX, pinY], cpin: [EX + R * Math.sin(th), CY - R * Math.cos(th)], th };
}
const CROWN_TDC = ENG.DECK + ENG.CLR, CROWN_BDC = CROWN_TDC + 2 * ENG.R;
// gas volume (2-D proxy: area above the crown incl. the roof) relative to BDC volume
function gasVol(phi) { const c = pistonAt(phi).crown; return (c - ENG.DECK) * ENG.BORE + ENG.BORE * ENG.ROOF * 0.5; }
const V_BDC = gasVol(180), V_TDC = gasVol(0);
// stroke name for a cycle angle
function strokeOf(phi) { const p = cyc(phi); return p < 180 ? 'intake' : p < 360 ? 'compress' : p < 540 ? 'power' : 'exhaust'; }

// the gas state as one object: { col: [r,g,b], dens 0..1, flameR (px from the plug tip, 0 = none), burnt 0..1 }
function gasState(phi) {
  const p = cyc(phi), V = gasVol(phi), comp = clamp((V_BDC / V - 1) / (V_BDC / V_TDC - 1));
  const sp = ENG.SPARK, b0 = sp + 2, b1 = sp + 2 + ENG.BURN;
  if (p >= 200 && p < b0) return { col: darkC(COL.fresh, 1 - 0.3 * comp), dens: comp, flame: 0, kind: 'fresh' };
  if (p >= b0 && p < b1) { const u = (p - b0) / (b1 - b0); return { col: darkC(COL.fresh, 0.7), dens: 1, flame: u, kind: 'burn' }; }
  if (p >= b1 && p < ENG.EVO) { const u = (p - b1) / (ENG.EVO - b1); return { col: mixC(COL.burn1, COL.hot, u), dens: 1 - 0.6 * u, flame: 1, kind: 'hot', cool: u }; }
  if (p >= ENG.EVO && p < 690) { const u = clamp((p - ENG.EVO) / 60); return { col: mixC(COL.hot, COL.exh, u), dens: 0.35 * (1 - u), flame: 0, kind: 'exhaust' }; }
  // overlap + intake: fresh charge replacing the last exhaust
  const u = p >= 690 ? (p - 690) / 30 : clamp(p / 60 + 0.5);
  return { col: mixC(COL.exh, COL.fresh, u), dens: 0, flame: 0, kind: 'intake' };
}

// ---- small drawing helpers ------------------------------------------
const secHatch = (a = 0.785, al = 0.32, gap = 9) => ({ k: 'hatch', a, gap, al, w: 1.3 });
function shade(x0, y0, w, h) { return (px, py) => clamp(((px - x0) / w) * 0.6 + ((py - y0) / h) * 0.6 - 0.1); }

// a FORCE arrow (red, ink-outlined) from (ax, ay) to the tip (bx, by). o: { w (14), head, frac, key, al }
function forceArrow(ax, ay, bx, by, o = {}) {
  const Lr = Math.hypot(bx - ax, by - ay); if (Lr < 2) return;
  const f = clamp(o.frac ?? 1), ux = (bx - ax) / Lr, uy = (by - ay) / Lr, w = o.w ?? 14, h = o.head ?? Math.max(30, w * 2.4);
  const tx = ax + (bx - ax) * f, ty = ay + (by - ay) * f, ang = Math.atan2(uy, ux), key = o.key || 'fa', al = o.al ?? 1;
  if (al <= 0 || f <= 0) return;
  const l = [tx - Math.cos(ang - 0.55) * h, ty - Math.sin(ang - 0.55) * h], r = [tx - Math.cos(ang + 0.55) * h, ty - Math.sin(ang + 0.55) * h];
  const base = [tx - ux * h * 0.6, ty - uy * h * 0.6];
  ink([[ax, ay], base], { w: w + 7, color: C.ink, key: key + 'o', alpha: al, amt: 1 });
  ink([[ax, ay], base], { w, color: C.red, key, alpha: al, amt: 1 });
  ctx.globalAlpha = al; paint([l, [tx, ty], r], { fill: C.red, key: key + 'h', w: 3.5, amt: 0.8 }); ctx.globalAlpha = 1;
}
// a hand-lettered label with a thin ink leader to (px, py). o: { size (50), color, frac, key, al, lx, ly }
function label(str, x, y, px, py, o = {}) {
  const sz = o.size ?? 50, key = o.key || 'lb' + str, al = o.al ?? 1;
  if (al <= 0) return;
  ctx.save(); ctx.globalAlpha = al;
  if (px != null) ink([[x + (o.lx ?? 0), y + (o.ly ?? 10)], [px, py]], { w: 2.6, color: 'rgba(58,36,23,0.8)', key: key + 'l', frac: o.frac, amt: 0.8, alpha: al });
  handText(str, x, y, sz, o.color || C.ink, { key, frac: o.frac, al });
  ctx.restore();
}
// a soft highlight ring/outline (yellow marker) around points P (closed). al 0..1
function hilite(P, al, key, w = 18) { if (al <= 0) return; ink(P, { closed: true, w, color: `rgba(240,197,90,${0.55 * al})`, key, amt: 1.2 }); }

// ---- geometry of the head (fixed) --------------------------------------
// pent roof: left half from the bore edge (EX - BORE/2, DECK) up to the apex (EX, DECK - ROOF)
const ROOF_A = Math.atan2(ENG.ROOF, ENG.BORE / 2);           // roof slope angle
// valve axes: unit vectors pointing OUT of the chamber (up and outward), perpendicular to their roof half
const VAX = { I: [-Math.sin(ROOF_A), -Math.cos(ROOF_A)], E: [Math.sin(ROOF_A), -Math.cos(ROOF_A)] };
const VSEAT = { I: [ENG.EX - ENG.BORE * 0.25, ENG.DECK - ENG.ROOF * 0.5], E: [ENG.EX + ENG.BORE * 0.25, ENG.DECK - ENG.ROOF * 0.5] };
const VDIA = { I: ENG.BORE * 0.44, E: ENG.BORE * 0.38 };     // intake valve bigger than exhaust
const VSTEM = 236;                                            // seat -> stem tip
// rocker arms: pivot, inner pad (on the cam), outer pad (on the valve tip)
const camFollowAng = { I: Math.atan2(-0.80, -0.60), E: Math.atan2(-0.80, 0.60) };   // screen angles of the lobe contact
function rockerGeom(k) {
  const tip = [VSEAT[k][0] + VAX[k][0] * VSTEM, VSEAT[k][1] + VAX[k][1] * VSTEM];
  const inner0 = [ENG.CAM[0] + Math.cos(camFollowAng[k]) * ENG.CAMR, ENG.CAM[1] + Math.sin(camFollowAng[k]) * ENG.CAMR];
  const piv = [lerp(inner0[0], tip[0], 0.45), Math.min(inner0[1], tip[1]) - 30];
  return { tip, inner0, piv };
}
const ROCK = { I: rockerGeom('I'), E: rockerGeom('E') };
// the plug sits in the CENTRE of the roof, between the valves, its axis leaning toward the viewer (drawn foreshortened)
const PLUG = { tip: [ENG.EX, ENG.DECK - ENG.ROOF + 8], ax: [Math.sin(20 * DEG), -Math.cos(20 * DEG)] };

// the gas region above the crown (closed polygon) for a crown y
function gasPoly(crown) {
  const { EX, BORE, DECK, ROOF } = ENG, x0 = EX - BORE / 2, x1 = EX + BORE / 2;
  return [[x0, crown], [x0, DECK], [EX, DECK - ROOF], [x1, DECK], [x1, crown]];
}

// ---- THE ENGINE ---------------------------------------------------------
// engine(phi, o): draws the whole cross-section at cycle angle phi.
// o: { gas 0..1 (gas colour strength; 0 = empty/neutral), key, chain 0..1 (timing chain + sprockets ghost),
//      fly 0..1 (flywheel ghost), hi: { piston, rod, crank, valveI, valveE, cam, plug, cyl } (0..1 highlight each),
//      sparkAl (override spark glow), dimHead 0..1 }
// returns the live geometry for labels/arrows: { crown, pin, cpin, tipI, tipE, plugTip, valveI, valveE, cam, gas }
function engine(phi, o = {}) {
  const key = o.key || 'eng', E = ENG, { EX, BORE, DECK, ROOF, CY, R } = E;
  const ph = cyc(phi), P = pistonAt(phi), gs = gasState(phi), gasAl = clamp(o.gas ?? 1), hi = o.hi || {};
  const x0 = EX - BORE / 2, x1 = EX + BORE / 2, wall = 34;
  const cylBot = CROWN_BDC + E.PH - 60;            // the liner's bottom edge (the skirt pokes out a little at BDC)
  const liI = camLiftI(ph), liE = camLiftE(ph);
  const vl = { I: liI * E.CAMH * E.ROCK_K, E: liE * E.CAMH * E.ROCK_K };   // valve lift (px)

  // --- 0. ghosts behind: flywheel, timing chain + sprockets
  const rho = phi / 2 * DEG;                        // camshaft angle (half speed)
  if ((o.fly ?? 0) > 0) {
    const a = o.fly;
    ctx.globalAlpha = 0.5 * a;
    ink(ellipsePts(EX, CY, R * 1.95, R * 1.95, 0, 64), { closed: true, w: 26, color: COL.steelD, key: key + 'fw' });
    ink(ellipsePts(EX, CY, R * 1.95, R * 1.95, 0, 64), { closed: true, w: 4, color: C.ink, key: key + 'fwo' });
    for (let i = 0; i < 6; i++) { const a2 = P.th + i * TAU / 6; ink([[EX + Math.cos(a2) * R * 1.5, CY + Math.sin(a2) * R * 1.5], [EX + Math.cos(a2) * R * 1.85, CY + Math.sin(a2) * R * 1.85]], { w: 5, color: C.ink, key: key + 'fwm' + i }); }
    ctx.globalAlpha = 1;
  }
  // --- 1. crankcase (cut) + oil
  const ccR = R * 1.62;
  paint([...arcPts(EX, CY, ccR + 40, -0.2, Math.PI + 0.2, 30), [x0 - wall - 30, cylBot], [x1 + wall + 30, cylBot]].reverse(), { fill: COL.alu, key: key + 'cc', w: 4, amt: 0.6, tex: [secHatch(0.785, 0.3)] });
  paint(arcPts(EX, CY, ccR, -0.35, Math.PI + 0.35, 30).concat([[x0, cylBot - 10], [x1, cylBot - 10]]), { fill: '#efe7d6', key: key + 'cci', w: 3, amt: 0.6 });
  paint([...arcPts(EX, CY, ccR - 4, 0.95, Math.PI - 0.95, 20)], { fill: COL.oil, key: key + 'oil', w: 2, amt: 0.5, line: 'rgba(58,36,23,0.5)', tex: [{ k: 'hatch', a: 0, gap: 7, al: 0.25 }] });

  // --- 2. crankshaft web (behind the rod): round web, heavy counterweight opposite the crank pin
  const web = R * 1.3;
  paint(ellipsePts(EX, CY, web, web, 0, 56), { fill: COL.steel, key: key + 'web', w: 4, amt: 0.6, tex: [{ k: 'hatch', a: -0.6, gap: 7, al: 0.25, dens: shade(EX - web, CY - web, 2 * web, 2 * web) }] });
  const cw = arcPts(EX, CY, web * 0.92, P.th + Math.PI / 2 - 1.05, P.th + Math.PI / 2 + 1.05, 22);   // opposite the pin (pin is at screen angle th - 90°)
  const cwP = [...cw, [EX + Math.sin(P.th + Math.PI) * R * 0.35 + Math.cos(P.th) * R * 0.0, CY - Math.cos(P.th + Math.PI) * R * 0.35]];
  paint(cw.concat([[EX - Math.cos(P.th) * R * 0.0, CY]]).map((p, i, A) => p), { fill: COL.steelD, key: key + 'cw', w: 3, amt: 0.6, tex: [{ k: 'cross', a: 0.5, gap: 6, al: 0.35 }] });
  void cwP;
  paint(ellipsePts(EX, CY, 30, 30, 0, 20), { fill: COL.steelL, key: key + 'main', w: 3.5, amt: 0.5 });
  hilite(ellipsePts(EX, CY, web + 10, web + 10, 0, 48), hi.crank ?? 0, key + 'hcr');

  // --- 3. cylinder block (cut) with cooling fins, liner walls
  const blkTop = DECK, blkBot = cylBot;
  for (const side of [-1, 1]) {
    const xi = side < 0 ? x0 : x1, xo = xi + side * wall;
    // the cut wall
    paint(box(Math.min(xi, xo), blkTop, wall, blkBot - blkTop), { fill: COL.alu, key: key + 'w' + side, w: 3.5, amt: 0.5, tex: [secHatch(0.785, 0.33)] });
    // fins: horizontal plates
    for (let k = 0; k < 9; k++) {
      const y = blkTop + 18 + k * 34, len = 88 - Math.abs(k - 4) * 4;
      const fx = side < 0 ? xo - len : xo;
      paint(box(fx, y, len, 14), { fill: COL.fin, key: key + 'f' + side + k, w: 2.6, amt: 0.4, tex: [secHatch(0.785, 0.28, 8)] });
    }
  }
  hilite([[x0 - 4, DECK], [x1 + 4, DECK], [x1 + 4, cylBot], [x0 - 4, cylBot]], hi.cyl ?? 0, key + 'hcy', 14);

  // --- 4. gas above the piston (+ the ports)
  const gpoly = gasPoly(P.crown);
  // intake port (left, always holds fresh mixture); exhaust port (right)
  const portI = [[VSEAT.I[0] - VDIA.I * 0.45, VSEAT.I[1] + 6], [x0 - wall - 70, DECK - 150], [x0 - wall - 120, DECK - 148], [x0 - wall - 120, DECK - 210], [x0 - wall - 60, DECK - 214], [VSEAT.I[0] + VDIA.I * 0.25, VSEAT.I[1] - 40]];
  const portE = [[VSEAT.E[0] + VDIA.E * 0.45, VSEAT.E[1] + 6], [x1 + wall + 70, DECK - 120], [x1 + wall + 130, DECK - 118], [x1 + wall + 130, DECK - 178], [x1 + wall + 60, DECK - 182], [VSEAT.E[0] - VDIA.E * 0.25, VSEAT.E[1] - 40]];
  const exhPortCol = (ph >= ENG.EVO || ph < ENG.EVC - 720 + 30) ? mixC(COL.exh, COL.hot, ph >= ENG.EVO && ph < ENG.EVO + 40 ? 1 - (ph - ENG.EVO) / 40 : 0) : COL.exh;
  // --- 5. cylinder head (cut) — drawn as a block with the chamber, ports and valve guides cut out
  const hTop = DECK - 355;
  const head = [[x0 - wall - 20, DECK], [x0 - wall - 20, hTop + 40], [EX - 150, hTop], [EX + 150, hTop], [x1 + wall + 20, hTop + 40], [x1 + wall + 20, DECK]];
  paint(head, { fill: COL.alu, key: key + 'hd', w: 4, amt: 0.5, tex: [secHatch(0.785, 0.33)] });
  // head fins (left/right)
  for (const side of [-1, 1]) for (let k = 0; k < 4; k++) {
    const y = hTop + 60 + k * 34, len = 64, xo = side < 0 ? x0 - wall - 20 - len : x1 + wall + 20;
    paint(box(xo, y, len, 14), { fill: COL.fin, key: key + 'hf' + side + k, w: 2.6, amt: 0.4, tex: [secHatch(0.785, 0.28, 8)] });
  }
  // the rocker chamber (hollow under the valve cover)
  paint([[EX - 175, hTop + 18], [EX + 175, hTop + 18], [EX + 150, DECK - 175], [EX - 150, DECK - 175]], { fill: '#efe7d6', key: key + 'rc', w: 3, amt: 0.5 });
  // ports (cut channels): fill with gas colours
  paint(portI, { fill: rgb(COL.fresh, 0.35 + 0.65 * gasAl), key: key + 'pi', w: 3.5, amt: 0.5, tex: [{ k: 'hatch', a: -0.4, gap: 9, al: 0.18 }] });
  paint(portE, { fill: rgb(exhPortCol, 0.3 + 0.6 * gasAl), key: key + 'pe', w: 3.5, amt: 0.5, tex: [{ k: 'hatch', a: 0.4, gap: 9, al: 0.18 }] });
  // the chamber + bore above the crown = the gas
  const gcol = gs.col, gfill = rgb(mixC([239, 231, 214], gcol, gasAl));
  paint(gpoly, { fill: gfill, key: key + 'gas', w: 3, amt: 0.4, line: 'rgba(58,36,23,0.55)',
    tex: gasAl > 0.05 && gs.dens > 0.05 ? [{ k: 'hatch', a: 0.0, gap: lerp(16, 6, gs.dens), al: 0.22 * gasAl, w: 1.2 }] : [] });
  // the flame front: a growing ball from the plug tip, clipped to the gas region
  if (gs.flame > 0 && gs.kind === 'burn' && gasAl > 0) {
    ctx.save(); trace(gpoly, true); ctx.clip();
    const fr = 20 + gs.flame * 330, [fx, fy] = PLUG.tip;
    paint(ellipsePts(fx, fy, fr, fr * 0.92, 0, 40), { fill: rgb(mixC(COL.burn0, COL.burn1, gs.flame * 0.6), gasAl), key: key + 'fl', w: 3, amt: 2.2, line: rgb([200, 90, 30], gasAl) });
    paint(ellipsePts(fx, fy, fr * 0.55, fr * 0.5, 0, 30), { fill: rgb([255, 236, 160], gasAl * 0.9), key: key + 'fl2', line: false, amt: 2 });
    ctx.restore();
  }
  // streaks in the ports while the gas flows (≤ 3 each): intake toward the valve, exhaust out of the port
  const flowI = liI > 0.15 && ph < 200, flowE = liE > 0.15;
  for (let i = 0; i < 3 && gasAl > 0; i++) {
    if (flowI) { const u = mod(TT * 1.2 + i / 3, 1), a = pointAt(portStreak('I'), u); ink([a, [a[0] + 26, a[1] + 22]], { w: 5, color: rgb(darkC(COL.fresh, 0.6), 0.8 * gasAl * Math.sin(u * Math.PI)), key: key + 'si' + i }); }
    if (flowE) { const u = mod(TT * 1.4 + i / 3, 1), a = pointAt(portStreak('E'), u); ink([a, [a[0] + 26, a[1] - 18]], { w: 5, color: rgb(darkC(COL.exh, 0.6), 0.8 * gasAl * Math.sin(u * Math.PI)), key: key + 'se' + i }); }
  }

  // --- 6. piston (cut): crown, 3 ring grooves (2 compression + 1 oil), skirt, wrist pin boss
  const pw = BORE - 6, px0 = EX - pw / 2, cr = P.crown;
  const pist = [[px0, cr], [px0 + pw, cr], [px0 + pw, cr + E.PH], [px0 + pw - 10, cr + E.PH + 4], [px0 + 10, cr + E.PH + 4], [px0, cr + E.PH]];
  paint(pist, { fill: COL.alu, key: key + 'pst', w: 4, amt: 0.4, tex: [secHatch(-0.785, 0.3), { k: 'hatch', a: 0.8, gap: 6, al: 0.18, dens: shade(px0, cr, pw, E.PH) }] });
  // the hollow under the crown (pistons are cups): inner cavity
  paint([[px0 + 22, cr + 34], [px0 + pw - 22, cr + 34], [px0 + pw - 22, cr + E.PH + 2], [px0 + 22, cr + E.PH + 2]], { fill: '#efe7d6', key: key + 'pcv', w: 3, amt: 0.4 });
  for (const [k, yy] of [[0, 14], [1, 27], [2, 42]]) {
    const th2 = k === 2 ? 7 : 5;
    for (const s of [0, 1]) {
      const xx = s ? px0 + pw - 13 : px0;
      paint(box(xx, cr + yy, 13, th2), { fill: k === 2 ? COL.steelD : COL.dark, key: key + 'rg' + k + s, w: 1.6, amt: 0.2 });
    }
  }
  // wrist-pin bosses + pin
  paint(ellipsePts(EX, P.pin[1], 30, 30, 0, 24), { fill: COL.aluD, key: key + 'boss', w: 3, amt: 0.4 });
  hilite(pist, hi.piston ?? 0, key + 'hps');

  // --- 7. connecting rod (in front of the web): small end on the wrist pin, big end on the crank pin
  const [ax, ay] = P.pin, [bx, by] = P.cpin, rl = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / rl, uy = (by - ay) / rl, nx = -uy, ny = ux;
  const w0 = 15, w1 = 22;
  const rod = [[ax + nx * w0, ay + ny * w0], [bx + nx * w1, by + ny * w1], [bx - nx * w1, by - ny * w1], [ax - nx * w0, ay - ny * w0]];
  paint(rod, { fill: COL.steel, key: key + 'rod', w: 3.5, amt: 0.4, tex: [{ k: 'hatch', a: Math.atan2(uy, ux) + 0.9, gap: 6, al: 0.3 }] });
  ink([[ax + ux * 30, ay + uy * 30], [bx - ux * 46, by - uy * 46]], { w: 3, color: 'rgba(58,36,23,0.6)', key: key + 'rodc', amt: 0.4 });   // I-beam web line
  paint(ellipsePts(bx, by, 46, 46, 0, 30), { fill: COL.steel, key: key + 'be', w: 3.5, amt: 0.4, tex: [{ k: 'hatch', a: 0.6, gap: 6, al: 0.3 }] });
  paint(ellipsePts(bx, by, 25, 25, 0, 20), { fill: COL.steelL, key: key + 'cp', w: 3, amt: 0.3 });
  paint(ellipsePts(ax, ay, 26, 26, 0, 22), { fill: COL.steel, key: key + 'se', w: 3, amt: 0.4 });
  paint(ellipsePts(ax, ay, 13, 13, 0, 16), { fill: COL.steelL, key: key + 'wp', w: 2.6, amt: 0.3 });
  hilite(rod, hi.rod ?? 0, key + 'hrd', 14);

  // --- 8. valves: head + stem along the axis, opened by `lift` INTO the chamber; guide; spring; retainer
  const valve = (k) => {
    const ax2 = VAX[k], d = VDIA[k], li = vl[k], s = VSEAT[k], nx2 = -ax2[1], ny2 = ax2[0];
    const c = [s[0] - ax2[0] * li, s[1] - ax2[1] * li];         // valve head centre (moves along -axis when opening)
    const tip = [c[0] + ax2[0] * VSTEM, c[1] + ax2[1] * VSTEM];
    const pt = (base, along, across) => [base[0] + ax2[0] * along + nx2 * across, base[1] + ax2[1] * along + ny2 * across];
    // stem
    paint([pt(c, 8, -6), pt(c, VSTEM, -6), pt(c, VSTEM, 6), pt(c, 8, 6)], { fill: COL.steel, key: key + 'vs' + k, w: 2.6, amt: 0.3 });
    // head (tulip, edge-on)
    paint([pt(c, -4, -d / 2), pt(c, -4, d / 2), pt(c, 6, d / 2 - 4), pt(c, 18, 8), pt(c, 18, -8), pt(c, 6, -d / 2 + 4)], { fill: COL.steelL, key: key + 'vh' + k, w: 3, amt: 0.3, tex: [{ k: 'hatch', a: 0.5, gap: 6, al: 0.28 }] });
    // guide (fixed, in the head)
    paint([pt(s, 70, -13), pt(s, 140, -13), pt(s, 140, 13), pt(s, 70, 13)], { fill: COL.aluD, key: key + 'vg' + k, w: 2.4, amt: 0.3, tex: [secHatch(-0.785, 0.3, 6)] });
    // spring: from the seat on the head (fixed, along 140) to the retainer (moves with the valve, at VSTEM - 26)
    const sa = 146, sb = VSTEM - 26 - li, coils = 7, sp = [];
    for (let i = 0; i <= coils * 2; i++) sp.push(pt(s, lerp(sa, sb, i / (coils * 2)), i % 2 ? 22 : -22));
    ink(sp, { w: 5, color: COL.dark, key: key + 'spr' + k, amt: 0.3 });
    paint([pt(c, VSTEM - 30, -28), pt(c, VSTEM - 30, 28), pt(c, VSTEM - 20, 20), pt(c, VSTEM - 20, -20)], { fill: COL.steelD, key: key + 'ret' + k, w: 2.4, amt: 0.3 });
    hilite([pt(c, -10, -d / 2 - 8), pt(c, -10, d / 2 + 8), pt(c, VSTEM + 8, 30), pt(c, VSTEM + 8, -30)], hi['valve' + k] ?? 0, key + 'hv' + k, 14);
    return { head: c, tip, open: li / (E.CAMH * E.ROCK_K) };
  };
  const VI = valve('I'), VE = valve('E');

  // --- 9. camshaft: two lobes (intake in front, exhaust behind), shapes derived from the lift curves; turns at rho
  const lobe = (k) => {
    const fa = camFollowAng[k], lift = k === 'I' ? camLiftI : camLiftE, pts = [];
    for (let i = 0; i < 72; i++) {
      const beta = i * TAU / 72;                                     // cam-frame angle
      const phAt = mod(2 * (fa - beta) / DEG, 720);                  // the cycle angle at which beta faces the follower
      const rr = E.CAMR + E.CAMH * lift(phAt);
      pts.push([E.CAM[0] + Math.cos(beta + rho) * rr, E.CAM[1] + Math.sin(beta + rho) * rr]);
    }
    return pts;
  };
  paint(lobe('E'), { fill: COL.steelD, key: key + 'lbE', w: 4, amt: 0.3, line: rgb(darkC(COL.exh, 0.6)), tex: [{ k: 'hatch', a: 0.7, gap: 6, al: 0.3 }] });   // exhaust lobe (behind): grey-brown edge
  paint(lobe('I'), { fill: COL.steelL, key: key + 'lbI', w: 4.5, amt: 0.3, line: '#2f6d93', tex: [{ k: 'hatch', a: -0.7, gap: 6, al: 0.3 }] });   // intake lobe (front): blue edge
  paint(ellipsePts(E.CAM[0], E.CAM[1], 16, 16, 0, 16), { fill: COL.steelL, key: key + 'camc', w: 2.6, amt: 0.3 });
  ink([[E.CAM[0], E.CAM[1]], [E.CAM[0] + Math.cos(rho - Math.PI / 2) * 14, E.CAM[1] + Math.sin(rho - Math.PI / 2) * 14]], { w: 3, color: C.ink, key: key + 'camk', amt: 0.2 });
  hilite(ellipsePts(E.CAM[0], E.CAM[1], E.CAMR + E.CAMH + 12, E.CAMR + E.CAMH + 12, 0, 36), hi.cam ?? 0, key + 'hcm');

  // --- 10. rocker arms: rotate about the pivot so the inner pad rides the lobe; the outer pad sits on the stem tip
  const rocker = (k, V) => {
    const g = ROCK[k], fa = camFollowAng[k], li = (k === 'I' ? liI : liE) * E.CAMH;
    const inner = [E.CAM[0] + Math.cos(fa) * (E.CAMR + li), E.CAM[1] + Math.sin(fa) * (E.CAMR + li)];
    const pv = g.piv, tip = V.tip;
    const pad = (p, toward, r) => ellipsePts(p[0], p[1], r, r, 0, 14);
    const ux3 = tip[0] - inner[0], uy3 = tip[1] - inner[1], l3 = Math.hypot(ux3, uy3), nx3 = -uy3 / l3, ny3 = ux3 / l3;
    const up = ny3 > 0 ? -1 : 1;                                     // offset the arm body to the upper side
    const arm = [[inner[0] + nx3 * up * 6, inner[1] + ny3 * up * 6], [pv[0] + nx3 * up * 22, pv[1] + ny3 * up * 22], [tip[0] + nx3 * up * 6, tip[1] + ny3 * up * 6],
      [tip[0] - nx3 * up * 10, tip[1] - ny3 * up * 10], [pv[0] - nx3 * up * 4, pv[1] - ny3 * up * 4], [inner[0] - nx3 * up * 10, inner[1] - ny3 * up * 10]];
    paint(arm, { fill: COL.steel, key: key + 'ra' + k, w: 3, amt: 0.3, tex: [{ k: 'hatch', a: 0.9, gap: 6, al: 0.28 }] });
    paint(pad(inner, 0, 9), { fill: COL.steelL, key: key + 'rp' + k, w: 2.4, amt: 0.2 });
    paint(ellipsePts(pv[0], pv[1], 15, 15, 0, 16), { fill: COL.steelL, key: key + 'rs' + k, w: 2.6, amt: 0.2 });
    ink(ellipsePts(pv[0], pv[1], 5, 5, 0, 8), { closed: true, w: 2.4, key: key + 'rsc' + k, amt: 0.1 });
  };
  rocker('I', VI); rocker('E', VE);
  // valve cover
  paint([[EX - 182, hTop + 30], [EX - 150, hTop - 34], [EX + 150, hTop - 34], [EX + 182, hTop + 30], [EX + 164, hTop + 30], [EX + 136, hTop - 16], [EX - 136, hTop - 16], [EX - 164, hTop + 30]],
    { fill: COL.alu, key: key + 'vc', w: 3.5, amt: 0.4, tex: [secHatch(0.785, 0.33)] });

  // --- 11. spark plug (in the front plane), tip in the roof; spark glow around the firing time
  const pa = PLUG.ax, pt0 = PLUG.tip, pp = (along, across) => [pt0[0] + pa[0] * along - pa[1] * across, pt0[1] + pa[1] * along + pa[0] * across];
  const ang = Math.atan2(pa[1], pa[0]) + Math.PI / 2, ell = (along, r, k2, fill, w = 2.4) => paint(ellipsePts(...pp(along, 0), r, r * 0.42, ang, 22), { fill, key: key + 'pe' + k2, w, amt: 0.2 });
  paint([pp(8, -11), pp(40, -11), pp(40, 11), pp(8, 11)], { fill: COL.steelD, key: key + 'pg1', w: 2.4, amt: 0.2, tex: [{ k: 'hatch', a: ang, gap: 5, al: 0.45 }] });   // threads (in the head)
  paint([pp(40, -22), pp(62, -22), pp(62, 22), pp(40, 22)], { fill: COL.steel, key: key + 'pg2', w: 2.6, amt: 0.2 });                                                   // hex
  ell(62, 22, 'h', COL.steelL);
  paint([pp(62, -13), pp(118, -10), pp(118, 10), pp(62, 13)], { fill: COL.plug, key: key + 'pg3', w: 2.6, amt: 0.2, tex: [{ k: 'hatch', a: ang + 1.57, gap: 12, al: 0.22 }] });   // ceramic
  ell(118, 10, 'c', COL.plug);
  paint([pp(118, -6), pp(134, -6), pp(134, 6), pp(118, 6)], { fill: COL.plugC, key: key + 'pg4', w: 2.2, amt: 0.2 });                                                 // terminal
  ell(134, 6, 't', COL.plugC, 2);
  ink([pp(8, 0), pp(-3, 0), pp(-6, 7)], { w: 4, color: COL.dark, key: key + 'pel', amt: 0.1 });                                                                         // electrodes
  hilite([pp(-10, -30), pp(142, -30), pp(142, 30), pp(-10, 30)], hi.plug ?? 0, key + 'hpl', 14);
  const sparkAl = o.sparkAl ?? clamp(1 - Math.abs(ph - ENG.SPARK) / 6) * gasAl;
  if (sparkAl > 0) {
    ink(ellipsePts(pt0[0] - 2, pt0[1] + 6, 30 * sparkAl + 10, 30 * sparkAl + 10, 0, 18), { closed: true, w: 12, color: `rgba(255,236,140,${0.8 * sparkAl})`, key: key + 'spg' });
    for (let i = 0; i < 4; i++) { const a = i * TAU / 4 + 0.4, r0 = 12, r1 = 18 + 28 * sparkAl; ink([[pt0[0] - 2 + Math.cos(a) * r0, pt0[1] + 6 + Math.sin(a) * r0], [pt0[0] - 2 + Math.cos(a) * r1, pt0[1] + 6 + Math.sin(a) * r1]], { w: 4, color: `rgba(240,170,40,${sparkAl})`, key: key + 'spk' + i }); }
  }

  if ((o.chain ?? 0) > 0) {
    const a = o.chain, cs = [EX - 0, E.CAM[1]], rc = 58, rk = 29;
        // the chain runs BEHIND the section plane (in a tunnel beside the cylinder): drawn over it as a dashed see-through ghost
    CH_dash([[EX - rc, cs[1]], [EX - rk, CY]], key + 'ch1', 0.6 * a);
    CH_dash([[EX + rc, cs[1]], [EX + rk, CY]], key + 'ch2', 0.6 * a);
    ink(ellipsePts(cs[0], cs[1], rc, rc, 0, 40), { closed: true, w: 5, color: C.ink, key: key + 'cs', alpha: 0.75 * a });
    ink(ellipsePts(EX, CY, rk, rk, 0, 24), { closed: true, w: 5, color: C.ink, key: key + 'ks', alpha: 0.75 * a });
    // index marks: the cam sprocket mark turns once per TWO crank turns
    ink([[cs[0], cs[1]], [cs[0] + Math.sin(rho) * rc, cs[1] - Math.cos(rho) * rc]], { w: 6, color: C.red, key: key + 'csm', alpha: 0.75 * a });
    ink([[EX, CY], [EX + Math.sin(P.th) * rk, CY - Math.cos(P.th) * rk]], { w: 6, color: C.red, key: key + 'ksm', alpha: 0.75 * a });
  }

  return { crown: P.crown, pin: P.pin, cpin: P.cpin, th: P.th, rho, tipI: VI.tip, tipE: VE.tip, valveI: VI.head, valveE: VE.head, openI: liI, openE: liE,
    plugTip: pt0, cam: E.CAM, gas: gs, stroke: strokeOf(phi), x0, x1, hTop, portI, portE };
}
// the timing chain (behind the section plane): a dashed ink run whose links travel with the crank
function CH_dash(P, key, al = 1) {
  const [a, b] = P, L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(L / 26), off = mod(PHI(TT) / 360 * TAU * 29 / 26, 1);
  for (let i = 0; i < n; i++) { const u0 = (i + off) / n, u1 = (i + off + 0.55) / n; if (u1 > 1) continue;
    ink([[lerp(a[0], b[0], u0), lerp(a[1], b[1], u0)], [lerp(a[0], b[0], u1), lerp(a[1], b[1], u1)]], { w: 6, color: C.ink, key: key + i, amt: 0.3, alpha: al }); }
}
// streak paths inside the ports (outside -> valve for intake, valve -> outside for exhaust)
function portStreak(k) {
  const { EX, BORE, DECK } = ENG, x0 = EX - BORE / 2, x1 = EX + BORE / 2;
  return k === 'I' ? [[x0 - 34 - 110, DECK - 180], [x0 - 34 - 40, DECK - 172], [VSEAT.I[0] - 10, VSEAT.I[1] - 16]]
    : [[VSEAT.E[0] + 10, VSEAT.E[1] - 16], [x1 + 34 + 40, DECK - 142], [x1 + 34 + 110, DECK - 148]];
}
// combustion pressure on the crown, 0..1: rises from the spark to a peak ~14° after TDC (research: 12–17°), then falls as
// the gas expands (polytropic, p ~ V^-1.3) until the exhaust valve opens
function pressureK(phi) {
  const p = cyc(phi), PK = 374;
  if (p < ENG.SPARK + 2 || p >= ENG.EVO + 10) return 0;
  if (p < PK) return smooth(ENG.SPARK + 2, PK, p);
  const k = Math.pow(gasVol(PK) / gasVol(phi), 1.3);
  return p > ENG.EVO ? k * (1 - (p - ENG.EVO) / 10) : k;
}
