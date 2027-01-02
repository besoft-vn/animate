// Measures and mechanics of the walking tractor (DF-12 type, S195 engine). Plain script: window.MG (page) / globalThis.MG (Node tools). Metres, radians. Sources: research.md.
// Machine frame: x FORWARD, y up, z to the operator's RIGHT; origin on the ground under the wheel axle.
// Turning sense: every angle grows CLOCKWISE seen from the right (+z), so a part is drawn with rotation.z = -angle. At the top of a wheel that is forward.
(function (G) {
  const TAU = Math.PI * 2, DEG = Math.PI / 180, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u, sm = (u) => u * u * (3 - 2 * u), ss = (t, a, b) => sm(clamp((t - a) / (b - a)));
  // ---- engine (crank centre = origin of the engine frame; the cylinder head points to the rear, -x)
  const R = 0.0575, L = 0.210, BORE = 0.095, PC = 0.060, HEAD = -(R + L + PC) - 0.001;       // crank radius, rod, bore, pin → crown, face of the head
  const C0 = [0.865, 0.625, 0];                                                               // crank centre in the machine frame
  const pin = (a) => [-R * Math.cos(a), R * Math.sin(a)];                                     // angle 0 = piston nearest to the head; the pin leaves over the top
  const pistonX = (a) => -(R * Math.cos(a) + Math.sqrt(L * L - (R * Math.sin(a)) ** 2));      // piston pin
  const stroke = (a) => pistonX(a) + R + L;                                                   // way from the top dead centre
  const mod = (x, m) => ((x % m) + m) % m;
  // cycle angle in degrees: 0 = firing top dead centre, power 0–180, exhaust –360, intake –540, compression –720
  const EV = { io: 343, ic: 583, eo: 137, ec: 377 }, LMAX = 0.0095;
  const bumpL = (c, o, e) => (c <= o || c >= e ? 0 : Math.sin(Math.PI * (c - o) / (e - o)) ** 2);
  const liftI = (deg, dec = 0) => Math.max(LMAX * bumpL(mod(deg, 720), EV.io, EV.ic), 0.0028 * dec);      // decompression: pushed open a little (drawn ≈ 2.8 mm so that it can be seen)
  const liftE = (deg) => LMAX * bumpL(mod(deg, 720), EV.eo, EV.ec);
  const VC = 42.9e-6, AREA = Math.PI * BORE * BORE / 4, volume = (deg) => VC + AREA * stroke(deg * DEG), VMAX = VC + AREA * 2 * R;
  // share of full charge inside (0…1)
  function charge(deg, dec) { const c = mod(deg, 720), v = volume(c) / VMAX; if (dec > 0.5) return v; if (c < EV.eo) return 1; if (c < 372) return lerp(v, 1, 1 - ss(c, EV.eo, 200)); if (c < 560) return v; return 1; }
  const chamber = (deg) => 30e-6 / volume(deg);                                               // share of the gas that sits in the swirl chamber
  const gasT = (deg) => { const c = mod(deg, 720), v = volume(c); return c > 560 || c < 2 ? 300 * Math.pow(VMAX / v, 0.33) - 273 : 0; };        // °C, compression (heat loss included: about 540 °C at the top)
  const fire = (deg) => { const c = mod(deg + 6, 720); return c < 10 ? ss(c, 0, 10) : 1 - ss(c, 46, 128); };
  const spray = (deg) => { const c = mod(deg + 12, 720); return ss(c, 0, 1.5) * (1 - ss(c, 20, 26)); };
  // ---- start shaft
  const START = [0.107, 0.0084, 0.205], THROW = 0.190;
  // ---- drive train: belts → clutch → chain → four pairs of gears
  const RP1 = 0.0625, RP2 = 0.105, KL = [0.198, 0.560], ZB = [-0.198, -0.218, -0.238], Z = { s1: 15, s2: 21, a: 17, b: 36, b2: 17, c: 35, c2: 14, d: 43, d2: 15, e: 44 }, MO = { ab: 0.00275, cd: 0.00325, de: 0.004 };
  const SH = { A: [-0.0163, 0.5540], B: [-0.0848, 0.5291], C: [-0.1206, 0.4672], D: [-0.0404, 0.4209], E: [0, 0.31] };
  const RAT = { K: RP1 / RP2 }; RAT.A = RAT.K * Z.s1 / Z.s2; RAT.B = -RAT.A * Z.a / Z.b; RAT.C = -RAT.B * Z.b2 / Z.c; RAT.D = -RAT.C * Z.c2 / Z.d; RAT.E = -RAT.D * Z.d2 / Z.e;     // turns per crank turn (clutch engaged)
  const RW = 0.31, RC = 0.365, TRK = 0.40;
  // open loop around two circles (for belts, chain): points by arc length, direction of travel = clockwise from the right
  function loop(c1, r1, c2, r2, n = 120) { const dx = c2[0] - c1[0], dy = c2[1] - c1[1], d = Math.hypot(dx, dy), th = Math.atan2(dy, dx), be = Math.asin((r1 - r2) / d), s = Math.sqrt(d * d - (r1 - r2) ** 2);
    // c1 = front (engine) circle, c2 = rear one. Upper strand runs forward, lower strand back.
    const up = th - Math.PI / 2 + be, lo = th + Math.PI / 2 - be, P = (c, r, a) => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], A1 = mod(up - lo, TAU), A2 = TAU - A1, len = [s, r1 * A1, s, r2 * A2], tot = len.reduce((a, b) => a + b, 0);
    const at = (q) => { let u = mod(q, tot); if (u < len[0]) { const a = P(c2, r2, up), b = P(c1, r1, up), k = u / s; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), up]; } u -= len[0]; if (u < len[1]) { const a = up - u / r1; return [...P(c1, r1, a), a]; } u -= len[1]; if (u < len[2]) { const a = P(c1, r1, lo), b = P(c2, r2, lo), k = u / s; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lo]; } u -= len[2]; const a = lo - u / r2; return [...P(c2, r2, a), a]; };
    return { at, tot, pts: Array.from({ length: n }, (_, i) => at(i / n * tot)) }; }
  // ---- plough: a slice W wide, D deep, turned to the right. Ploughing direction +x; xr = x behind (−) / before (+) the point of the share
  const W = 0.23, D = 0.16, Z0 = 0.055, ZR = Z0 + W, LM = 0.56, TURN = 136 * DEG;
  // a: across the slice 0 (left, at the wall) … W (right); b: depth 0 … D. Returns [dx, y, z] of that bit of soil; dx = small forward drag
  function slice(xr, a, b, first = 0) { const u = clamp(-xr / LM), al = (TURN + first * 24 * DEG) * (0.10 * sm(clamp(u / 0.25)) + 0.90 * sm(clamp((u - 0.06) / 0.94))), y0 = 0.030 * sm(clamp(u / 0.22)) * (1 - sm(clamp((u - 0.45) / 0.55)));
    const p = [a - W, D - b], r1 = Math.min(al, Math.PI / 2), c = Math.cos(r1), s = Math.sin(r1); let z = ZR + p[0] * c + p[1] * s, y = -D + p[1] * c - p[0] * s;
    if (al > Math.PI / 2) { const r2 = al - Math.PI / 2, c2 = Math.cos(r2), s2 = Math.sin(r2), dz = z - (ZR + D), dy = y + D; z = ZR + D + dz * c2 + dy * s2; y = -D + dy * c2 - dz * s2; }
    return [0.05 * al / TURN, y + y0 + first * D * ss(al, 0.7, 2.0), z, al]; }
  // the same for a bit of soil at the place xm of the machine frame (the share is swept back: the right side is cut a little later)
  const SWEEP = 0.42, soil = (xm, a, b, first = 0) => slice(xm - XP + SWEEP * a, a, b, first);
  // ---- places shared by drawing, hands and checks (machine frame)
  const LEVP = [C0[0] - 0.455, C0[1] + 0.088, 0.052], LEVL = 0.085, knob = (d) => { const a = (-14 + 44 * d) * DEG; return [LEVP[0] + LEVL * Math.sin(a), LEVP[1] + LEVL * Math.cos(a), LEVP[2] + 0.012]; };      // decompression lever turns clockwise
  const SAX = [C0[0] + START[0], C0[1] + START[1], START[2]], GRZ = 0.125, hgrip = (H) => [SAX[0] - THROW * Math.cos(H.a * TAU), SAX[1] + THROW * Math.sin(H.a * TAU) + (H.lift || 0), SAX[2] + H.out + GRZ];
  const BAR = [[-0.16, 0.50, 0.075], [-0.45, 0.66, 0.16], [-0.78, 0.88, 0.285], [-1.02, 0.975, 0.315], [-1.22, 1.00, 0.32]], GRIP = [-1.15, 0.993, 0.3175], XP = -0.60, CLV = [-0.86, 0.90, -0.07], clKnob = (d) => { const a = (-16 - 24 * d) * DEG; return [CLV[0] + 0.24 * Math.sin(a), CLV[1] + 0.24 * Math.cos(a), CLV[2]]; }, EXH = [C0[0] - 0.365, C0[1] + 0.405, -0.150], EXD = [-0.35, 1, -0.25];
  G.MG = { SWEEP, soil, LEVP, LEVL, knob, SAX, GRZ, hgrip, BAR, GRIP, XP, CLV, clKnob, EXH, EXD, TAU, DEG, clamp, lerp, sm, ss, mod, R, L, BORE, PC, HEAD, C0, pin, pistonX, stroke, EV, LMAX, liftI, liftE, volume, VMAX, charge, chamber, gasT, fire, spray, START, THROW, RP1, RP2, KL, ZB, Z, MO, SH, RAT, RW, RC, TRK, loop, W, D, Z0, ZR, LM, TURN, slice };
})(typeof window !== 'undefined' ? window : globalThis);
