// Shared clock for "Hộp số tự động ô tô" (picture + overlay + sound + checks). Pure functions of t (s), no randomness.
// Gearbox frame G (metres): axis = +x (engine side x < 0 → output x ≈ 0,70), y up, z toward the viewer. A point's polar angle
// θ = atan2(z, y); rotation.x = α adds α to θ. Layout: 6-speed Lepelletier (one simple planetary + one Ravigneaux set,
// 3 clutches A B E + 2 brakes C D), tooth counts of the ZF 6HP26 (research.md §2).
// Story (HYPERFRAMES.md §1b): outside → lever → into the gearbox → torque converter (3 scenes) → planetary → clutch →
// Ravigneaux → ONE continuous take along the power path → gear by gear → valve body → outside, shifting 1→6 → end card.
(function (G) {
  const S = [0, 4.5, 8.5, 13, 18, 23, 28, 34, 39.5, 45, 61, 77.5, 82.5, 93.2, 97.6];
  const NS = S.length - 1, DUR = S[NS];
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const STUDIO = (sc) => sc >= 4 && sc <= 12;

  // ---------------- events
  const T = {
    title1: 0.1, hero1: 0.8, shift1: 2.4,
    gas2: [4.8, 5.7], crane2: [5.8, 7.0], lever2: [7.1, 7.45, 7.75, 8.05], lab2: 7.0,
    ghost3: [9.0, 10.6], lab3: 10.8, hero3: 11.3,
    release4: 15.6, hero4: 14.4, lab4: 13.8,
    hero5: 20.0, lab5: 19.2, free5: 21.6,
    lock6: [24.3, 25.3], hero6: 25.8,
    hero7: 30.6, lab7: 29.2,
    oil8: 35.0, piston8: [35.4, 36.6], sync8: [35.95, 37.0], lab8: 34.5,
    hero9: 41.6, lab9: 40.6,
    ramp10: [47.5, 49.6, 51.4, 52.8], stB: 49.4, stC: 52.2, stBrk: 55.0, stD: 57.0,
    gear11: 61.2, gstep: 2.3,
    pump12: 78.0, clicks12: [79.0, 79.5, 80.0], flow12: [80.2, 81.4], lab12: 78.4, hero12: 81.6,
    go13: 82.8,
    card14: 93.2,
  };

  // ---------------- gear set (ZF 6HP26 tooth counts, Wikipedia "Lepelletier gear mechanism") and module (minh hoạ)
  const Z = { S1: 37, R1: 71, P1: 17, S2: 31, S3: 38, R: 85, L: 23, SH: 19 };
  const KF = Z.R1 / (Z.R1 + Z.S1);                 // front carrier speed / input speed (sun S1 held): 71/108
  const AW = Z.R / Z.S2, BW = Z.R / Z.S3;          // Willis: S2 − C = AW (R − C); S3 − C = −BW (R − C)
  // modules: Ravigneaux m = 2,1 mm (minh hoạ scale), front set m1 = 1,7 mm so the set fits inside the A drum (TECHSPEC A2)
  const m = 0.0021, m1 = 0.0017;
  // axial layout after the real 6HP (TECHSPEC A0): converter → pump (+ fixed S1 sleeve) → turret: front set inside the A drum, A pack,
  // E pack → B with brake C radially outside it → centre support → brake D → Ravigneaux → output. Pack lengths from plate counts.
  const dSh = Math.acos((30.75 ** 2 + 25 ** 2 - 21.25 ** 2) / (2 * 30.75 * 25));        // short-pinion offset from the long pinion ≈ 43,3°
  const GB = {
    m, m1,
    ps1: { x: 0.180, w: 0.022, N: 4, m: m1, rS: Z.S1 * m1 / 2, rR: Z.R1 * m1 / 2, rP: Z.P1 * m1 / 2, rc: (Z.S1 + Z.P1) * m1 / 2, xref: 0.191 },
    rav: { x0: 0.426, xS3: [0.426, 0.448], xL: [0.426, 0.484], xSH: [0.456, 0.484], xS2: [0.456, 0.484], xR: [0.454, 0.486], xref: 0.455, N: 3,
      rS3: Z.S3 * m / 2, rS2: Z.S2 * m / 2, rR: Z.R * m / 2, rL: Z.L * m / 2, xsL: 0.25, rSh: Z.SH * m / 2,
      rcL: 30.75 * m, rcSh: 25 * m, dLS: 21.25 * m, dSh },
    conv: { x0: 0.0, x1: 0.11, R: 0.15 },
    cv: { xc: 0.066, rc: 0.100, ax: 0.036, ar: 0.046, axc: 0.0137, arc: 0.0175 },
    flex: { x: -0.014, R: 0.172 },
    pump: { x0: 0.12, x1: 0.16 },
    clA: { x0: 0.212, x1: 0.250, r0: 0.0645, r1: 0.0855, nf: 5, side: 0 },
    clE: { x0: 0.259, x1: 0.307, r0: 0.0645, r1: 0.0855, nf: 7, side: 0 },
    clB: { x0: 0.316, x1: 0.354, r0: 0.060, r1: 0.0795, nf: 5, side: 1 },
    brC: { x0: 0.316, x1: 0.354, r0: 0.1035, r1: 0.1275, nf: 5, side: 1 },
    brD: { x0: 0.375, x1: 0.418, r0: 0.1035, r1: 0.1275, nf: 6, side: 0 },
    cs: { x0: 0.3585, x1: 0.373 },
    out: { x0: 0.49, x1: 0.73 },
  };

  // ---------------- kinematics. Members: E (engine/impeller), T (turbine = input = ring R1), ST (stator), PO (pump outer gear),
  // C1 (front carrier), S2 (small sun), S3 (large sun), CR (Ravigneaux carrier), R (ring = output). S1 is held.
  // speeds per unit input for each gear, solved from the two applied elements (ZF letters): A: S2 = C1 · B: S3 = C1 · E: CR = input ·
  // C: S3 = 0 · D: CR = 0.
  const GEARS = { 1: 'AD', 2: 'AC', 3: 'AB', 4: 'AE', 5: 'BE', 6: 'CE', R: 'BD' };
  function solveGear(code) {
    // unknowns C (= CR), R; S2 = C + AW (R − C); S3 = C − BW (R − C). Each element → a·C + b·R = c
    const rows = [];
    for (const e of code) {
      if (e === 'A') rows.push([1 - AW, AW, KF]);          // S2 = KF
      if (e === 'B') rows.push([1 + BW, -BW, KF]);         // S3 = KF
      if (e === 'C') rows.push([1 + BW, -BW, 0]);          // S3 = 0
      if (e === 'D') rows.push([1, 0, 0]);                 // C = 0
      if (e === 'E') rows.push([1, 0, 1]);                 // C = 1
    }
    const [a1, b1, c1] = rows[0], [a2, b2, c2] = rows[1], det = a1 * b2 - a2 * b1;
    const C = (c1 * b2 - c2 * b1) / det, R = (a1 * c2 - a2 * c1) / det;
    return { T: 1, C1: KF, S2: C + AW * (R - C), S3: C - BW * (R - C), CR: C, R };
  }
  const GS = {}; for (const g in GEARS) GS[g] = solveGear(GEARS[g]);
  const RATIO = {}; for (const g in GS) RATIO[g] = 1 / GS[g].R;      // 4.171 2.340 1.521 1.143 0.867 0.691 −3.403
  const MEM = ['T', 'C1', 'S2', 'S3', 'CR', 'R'];
  const mixGear = (g1, g2, w) => { const o = {}; for (const k of MEM) o[k] = lerp(GS[g1][k], GS[g2][k], w); return o; };
  // apply level 0..1 of each element in a gear blend
  const applyOf = (g1, g2, w) => { const o = {}; for (const e of 'ABCDE') o[e] = (GEARS[g1].includes(e) ? 1 - w : 0) + (GEARS[g2].includes(e) ? w : 0); return o; };

  // ---------------- S13 drive away: v(t) (m/s), gear, engine rpm. Final drive ≈ 3,15, tyre radius ≈ 0,33 m (minh hoạ)
  const FD = 3.15, RT = 0.33, ACC = 2.8, UP = 1800;
  const vShift = [1, 2, 3, 4, 5].map((g) => UP / (60 * RATIO[g] * FD) * 2 * Math.PI * RT);
  const tShift = vShift.map((v) => T.go13 + v / ACC);                // ≈ 104,3 105,8 107,7 109,5 111,8 s
  const SHD = 0.4;                                                   // shift duration (s)
  function drive(t) {
    const u = Math.max(0, t - T.go13), v = ACC * u * sm(clamp(u / 0.5)) + (u > 0.5 ? 0 : 0);
    let g = 1, w = 0; for (let i = 0; i < 5; i++) { if (t >= tShift[i] + SHD) g = i + 2; else if (t >= tShift[i]) { g = i + 1; w = sm((t - tShift[i]) / SHD); break; } }
    const wheelRpm = v / (2 * Math.PI * RT) * 60, rat = w > 0 ? lerp(RATIO[g], RATIO[g + 1], w) : RATIO[g];
    let rpm = wheelRpm * FD * rat; const launch = 750 + 650 * sm(clamp(u / 0.8)); if (g === 1) rpm = Math.max(rpm, launch * (1 - sm(seg(rpm, 1100, 1500))) + rpm * sm(seg(rpm, 1100, 1500)));
    if (t < T.go13) rpm = 750;
    return { v, g: w > 0.5 ? g + 1 : g, gBlend: g + w, rpm, kmh: v * 3.6 };
  }
  // S1 car: approaching and passing at moderate speed with one upshift (2→3) at T.shift1
  const v1 = (t) => 9 + 1.3 * t;

  // ---------------- member speeds (rev/s, picture clock) for any t
  // studio scenes are slowed (pill "chậm lại"); the take ramps to real time: crawling in traffic in 1st gear, ≈ 8 km/h (minh hoạ):
  //   output ≈ 3,4 vòng/s, turbine = 4,171 × output ≈ 14,1 vòng/s (845 vòng/phút), engine ≈ 1.400 vòng/phút (ν ≈ 0,6: converting, stator held).
  const TAKE = [S[9], S[10]], SLOWMO = 1 / 40;
  const inTake = (t) => t >= TAKE[0] && t < TAKE[1];
  function rho(t) { if (!inTake(t)) return 1; const up = sm(seg(t, T.ramp10[0], T.ramp10[1])), dn = sm(seg(t, T.ramp10[2], T.ramp10[3])); return SLOWMO * Math.pow(1 / SLOWMO, up * (1 - dn)); }
  const EREAL = 1400 / 60, TREAL = 845 / 60;        // creeping in 1st: engine ≈ 1.400, turbine 845 vòng/phút → ν ≈ 0,6, converter still multiplying (stator held)
  function state(t) {
    const sc = scene(t);
    let E = 0, Tn = 0, ST = 0, gear = ['1', '1', 0], lock = 0, oil = 0, hold = 0;
    if (sc === 4) { E = 0.3; Tn = 0.16 * sm(seg(t, T.release4, T.release4 + 1.6)); ST = 0; oil = 1; }
    else if (sc === 5) { E = 0.3; Tn = lerp(0.16, 0.282, sm(seg(t, S[4] + 1.2, T.free5 + 0.9))); oil = 1; }
    else if (sc === 6) { const k = sm(seg(t, T.lock6[0] + 0.3, T.lock6[1])); E = 0.3; Tn = lerp(0.282, 0.3, k); lock = sm(seg(t, T.lock6[0], T.lock6[1])); oil = 1 - 0.9 * k; }
    else if (sc === 7) { Tn = 0.2; E = 0.2; }
    else if (sc === 8) { Tn = 0.2; E = 0.2; }
    else if (sc === 9) { Tn = 0.12; E = 0.12; gear = ['2', '2', 0]; }
    else if (inTake(t)) { const r = rho(t); E = EREAL * r; Tn = TREAL * r; oil = 1; }
    else if (sc === 11) { const k = Math.max(0, (t - T.gear11) / T.gstep), i = Math.min(6, Math.floor(k)), f = k - i, L = ['1', '2', '3', '4', '5', '6', 'R'];
      const w = i < 6 ? sm(seg(f, 0.82, 1)) : 0; gear = [L[i], L[Math.min(6, i + 1)], w]; Tn = 0.16; E = 0.16; lock = 0; }
    else if (sc === 12) { E = 0.25; Tn = 0.22; gear = ['3', '3', 0]; }
    else if (sc === 3) { E = 0.25; Tn = 0.2; }
    else { E = 2; Tn = 1.6; }
    if (lock > 0) Tn = lerp(Tn, E, lock);
    // stator one-way clutch (TECHSPEC B5): held while converting (ν < 0,85), overruns at the coupling point
    const nu = E > 1e-6 ? Tn / E : 0, free = sm(clamp((nu - 0.85) / 0.08));
    if (sc >= 4 && sc <= 6 || inTake(t)) ST = Tn * free;
    const g = mixGear(gear[0], gear[1], gear[2]), out = {};
    for (const k of MEM) out[k] = g[k] * Tn;
    // scene 7 (simple set alone): ring driven, sun held → carrier; scene 8 (clutch A alone): drum = C1, hub S2 catches up when applied
    let ap = applyOf(gear[0], gear[1], gear[2]);
    if (sc === 8) { const k = sm(seg(t, T.sync8[0], T.sync8[1])); out.S2 = KF * Tn * k; ap = { A: seg(t, T.piston8[0], T.piston8[1]), B: 0, C: 0, D: 0, E: 0 }; }
    if (sc === 4 || sc === 5 || sc === 6) for (const k of MEM) out[k] = 0, out.T = Tn;   // only the converter is shown
    if (sc === 4 || sc === 5 || sc === 6) out.T = Tn;
    return { E, T: out.T, ST, PO: E * 11 / 13, C1: out.C1, S2: out.S2, S3: out.S3, CR: out.CR, R: out.R, gear, ap, lock, oil, rho: rho(t), nu, held: 1 - free, FL: 1.5 * Math.max(0, E - Tn) * oil };
  }
  // integrated angles (rad) per member at 1 kHz (monotone by construction)
  const HZ = 1000, NT = Math.ceil(DUR * HZ) + 2, KEYS = ['E', 'T', 'ST', 'PO', 'C1', 'S2', 'S3', 'CR', 'R', 'FL'], ANG = {};
  for (const k of KEYS) ANG[k] = new Float64Array(NT);
  const TAUA = new Float64Array(NT), DIST1 = new Float64Array(NT), DIST13 = new Float64Array(NT);
  for (let i = 1; i < NT; i++) { const t = (i - 0.5) / HZ, s = state(t); for (const k of KEYS) ANG[k][i] = ANG[k][i - 1] + 2 * Math.PI * s[k] / HZ; TAUA[i] = TAUA[i - 1] + s.rho / HZ; DIST1[i] = DIST1[i - 1] + v1(t) / HZ; DIST13[i] = DIST13[i - 1] + drive(t).v / HZ; }
  const look = (A, t) => { const f = clamp(t, 0, DUR) * HZ, i = Math.floor(f), w = f - i; return A[Math.min(i, NT - 1)] * (1 - w) + A[Math.min(i + 1, NT - 1)] * w; };
  const ang = (k, t) => look(ANG[k], t), tau = (t) => look(TAUA, t), dist1 = (t) => look(DIST1, t), dist13 = (t) => look(DIST13, t);
  // tooth phase: gear with Z teeth turned α: phase at direction φ (0 = tooth centre); meshing partners derived from it so teeth always mesh
  const TP = 2 * Math.PI;
  const fr = (x) => x - Math.floor(x);
  const phase = (alpha, Zn, phi) => fr((phi - alpha) * Zn / TP);
  function gearAngles(t) {
    const a = {}; for (const k of KEYS) a[k] = ang(k, t);
    const o = { E: a.E, T: a.T, ST: a.ST, PO: a.PO, C1: a.C1, CR: a.CR };
    // front set: ring = input (T), carrier C1; sun S1 fixed (angle 0). pinion k at φ = C1 + k·π/2 meshes with S1 (external)
    o.S1 = 0; o.P1 = [];
    for (let k = 0; k < 4; k++) { const phi = a.C1 + k * TP / 4, fS = phase(0, Z.S1, phi); o.P1.push(phi + Math.PI - (0.5 - fS) * TP / Z.P1); }
    // ring/sun derived from the mesh are only defined modulo one tooth pitch: keep the integrated angle, corrected by < ½ pitch
    const snap = (geo, integ, Zn) => { const p = TP / Zn; let d = (geo - integ) / p; d -= Math.round(d); return integ + d * p; };
    { const phi = a.C1, fP = phase(o.P1[0], Z.P1, phi); o.R1 = snap(phi - (fP + 0.5) * TP / Z.R1, a.T, Z.R1); }
    // Ravigneaux: large sun S3 integrated; long pinions mesh S3; ring from long pinion 0; short pinions from long; small sun from short 0
    o.S3 = a.S3; o.L = []; o.SH = [];
    const rv = GB.rav;
    for (let k = 0; k < 3; k++) {
      const phi = a.CR + k * TP / 3, fS = phase(o.S3, Z.S3, phi), aL = phi + Math.PI - (0.5 - fS) * TP / Z.L; o.L.push(aL);
      // short pinion centre: at radius rcSh, angle phi + dSh; direction from long-pinion centre to short-pinion centre
      const cl = [rv.rcL * Math.cos(phi), rv.rcL * Math.sin(phi)], cs = [rv.rcSh * Math.cos(phi + rv.dSh), rv.rcSh * Math.sin(phi + rv.dSh)];
      const dLS = Math.atan2(cs[1] - cl[1], cs[0] - cl[0]), fL = phase(aL, Z.L, dLS); o.SH.push(dLS + Math.PI - (0.5 - fL) * TP / Z.SH);
    }
    { const phi = a.CR, fP = phase(o.L[0], Z.L, phi); o.R = snap(phi - (fP + 0.5) * TP / Z.R, a.R, Z.R); }
    { const ps = a.CR + rv.dSh, fSh = phase(o.SH[0], Z.SH, ps + Math.PI); o.S2 = snap(ps - (0.5 - fSh) * TP / Z.S2, a.S2, Z.S2); }
    return o;
  }

  // ---------------- cameras. {pos, tgt, up, fov}. Studio scenes in the gearbox frame G (= world). Car scenes on the road (world).
  const FULL = [0, 0, 1080, 1920];
  const V3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  const C = (pos, tgt, fov = 40, up = [0, 1, 0]) => ({ pos, tgt, up, fov, vp: FULL });
  // the car runs along world +X on the right lane (z = 1,75); car local −z → world +X. Car position (rear-axle independent: body centre)
  const carX1 = (t) => -17 + dist1(t), carX13 = (t) => 0 + dist13(t);
  const ROADZ = 1.75;
  // the take: keyframes [t, pos, tgt, fov, up] joined by a Hermite spline (Catmull-Rom tangents, zero velocity at the ends)
  const TK = [
    [45.0, [-0.440, 0.340, 0.560], [0.04, 0.012, 0.0], 38, [0.15, 1, 0]],     // A: converter + flexplate, slow motion
    [47.5, [-0.340, 0.350, 0.570], [0.05, 0.012, 0.0], 38, [0.15, 1, 0]],
    [49.6, [-0.180, 0.360, 0.560], [0.07, 0.012, 0.0], 38, [0.2, 1, 0]],      //    real speed reached: impeller (orange) vs turbine (blue)
    [51.6, [-0.037, 0.402, 0.605], [0.12, 0.012, 0.0], 38, [0.25, 1, 0]],     // B: turbine → input shaft → pump
    [53.0, [0.089, 0.375, 0.550], [0.191, 0.0, 0.0], 38, [0.3, 1, 0]],        // C: hold on the front planetary set
    [54.8, [0.110, 0.375, 0.537], [0.200, 0.0, 0.0], 38, [0.3, 1, 0]],
    [55.9, [0.302, 0.388, 0.562], [0.396, 0.0, 0.0], 38, [0.3, 1, 0]],        //    brake D (red)
    [56.9, [0.322, 0.388, 0.562], [0.41, 0.0, 0.0], 38, [0.3, 1, 0]],
    [58.0, [0.385, 0.388, 0.562], [0.450, 0.0, 0.0], 38, [0.3, 1, 0]],        // D: hold on the Ravigneaux set (ring green)
    [59.6, [0.406, 0.388, 0.562], [0.462, 0.0, 0.0], 38, [0.3, 1, 0]],
    [61.0, [0.660, 0.360, 0.600], [0.58, 0.0, 0.0], 38, [0.25, 1, 0]],        //    pull back to the output shaft
  ];
  function hermite(t, k) {
    let i = 0; while (i < TK.length - 2 && t >= TK[i + 1][0]) i++;
    const tt = clamp(t, TK[0][0], TK[TK.length - 1][0]), P = (j) => TK[Math.max(0, Math.min(TK.length - 1, j))], a = P(i), b = P(i + 1), h = b[0] - a[0], u = (tt - a[0]) / h;
    const isN = typeof a[k] === 'number';
    const mm = (j) => { if (j <= 0 || j >= TK.length - 1) return isN ? 0 : [0, 0, 0]; const p = P(j - 1), q = P(j + 1), dt = q[0] - p[0]; return isN ? (q[k] - p[k]) / dt : q[k].map((v, c) => (v - p[k][c]) / dt); };
    const h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u, h11 = u ** 3 - u * u, ma = mm(i), mb = mm(i + 1);
    if (isN) return h00 * a[k] + h10 * h * ma + h01 * b[k] + h11 * h * mb;
    return a[k].map((v, c) => h00 * v + h10 * h * ma[c] + h01 * b[k][c] + h11 * h * mb[c]);
  }
  const takeCam = (t) => C(hermite(t, 1), hermite(t, 2), hermite(t, 3), hermite(t, 4));
  // orbit camera around a gearbox-frame point: phi = angle from the +x axis, th = polar angle round the axis (θ = atan2(z, y));
  // lift raises the aim point so the part sits lower on screen (titles live in the top third)
  const orb = (o, d0, phi, th, fov = 38, lift0 = 0) => { const p = phi * Math.PI / 180, q = th * Math.PI / 180, d = d0 * 1.13, lift = lift0 - 0.04 * d0;
    return C([o[0] + d * Math.cos(p), o[1] + d * Math.sin(p) * Math.cos(q), o[2] + d * Math.sin(p) * Math.sin(q)], [o[0], o[1] + lift, o[2]], fov); };
  function cams(t) {
    const sc = scene(t), u = seg(t, S[sc - 1], S[sc]), e = sm(u);
    if (inTake(t)) return takeCam(t);
    switch (sc) {
      case 1: { const cx = carX1(t); return C([lerp(2, 4, u), 1.0, ROADZ + 9.6], [cx + 1.3, 1.45, ROADZ + 0.2], 34); }
      case 2: { const a = sm(seg(t, T.crane2[0], T.crane2[1])), d = seg(t, S[1], S[2]);
        const p0 = [-0.31, 1.28 - 0.03 * d, 0.42 - 0.06 * d], p1 = [-0.18, 1.22, 0.16 - 0.03 * d], mid = [-0.24, 1.2, 0.12];   // behind the driver's head: wheel + dash on top, brake (left) and gas (right) below
        const pos = [0, 1, 2].map((i) => (1 - a) ** 2 * p0[i] + 2 * a * (1 - a) * mid[i] + a * a * p1[i]);
        return C(pos, V3([-0.31, 0.5, -0.72], [0.0, 0.76, -0.30], a), lerp(46, 40, a)); }
      case 3: { const cx = carX1(S[2]), k = sm(seg(t, S[2] + 2.4, S[3])); return C([cx + lerp(-3.2, -1.2, e) + 0.2 * k, lerp(2.6, 1.55, e) - 0.1 * k, ROADZ + lerp(5.0, 2.4, e) - 0.42 * k], [cx + lerp(0.6, 0.55, e) + 0.1 * k, lerp(0.75, 0.42, e), ROADZ], 36); }
      case 4: return orb([0.05, 0, 0], lerp(1.0, 0.92, u), 104, 48, 38, 0.06);
      case 5: return orb([0.06, 0, 0], lerp(0.95, 0.88, u), 62, 50, 38, 0.06);
      case 6: return orb([0.04, 0, 0], lerp(0.95, 0.88, u), 110, 56, 38, 0.06);
      case 7: return orb([0.191, 0.03, 0.04], lerp(0.52, 0.47, u), 118, 54, 38, 0.035);
      case 8: {   // REVIEW4 M1: whole A pack in half-section (upper profile: drum, piston, springs, stack, hub), viewed square to the cut plane
        const q = 148 * Math.PI / 180, cq = 58 * Math.PI / 180, rT = 0.062, d = lerp(0.41, 0.385, e), sw = lerp(-0.06, 0.06, e);
        const tg = [0.219, rT * Math.cos(q), rT * Math.sin(q)];
        return C([tg[0] + d * Math.sin(sw), tg[1] + d * Math.cos(sw) * Math.cos(cq), tg[2] + d * Math.cos(sw) * Math.sin(cq)], tg, 34, [0, Math.cos(q), Math.sin(q)]); }
      case 9: return orb([0.455, 0, 0], lerp(0.69, 0.665, u), lerp(38, 33, u), 62, 38, 0.065);
      // scene 11, last 2,7 s (reverse gear): swing round the axis + small pan so the hold is not a still
      case 11: { const k = sm(seg(t, S[11] - 2.7, S[11])), a = lerp(-0.22, 0.22, u) - 0.16 * k, d = lerp(6.15, 5.65, u), cx = 0.30 - 0.02 * k; return C([cx, -0.13 + d * Math.sin(a), d * Math.cos(a)], [cx, -0.13, 0.0], 12.5, [-1, 0.0, 0]); }   // fov 12.5: packs larger (REVIEW4 S2)
      case 12: return orb([0.35, -0.12, 0.0], lerp(1.4, 1.3, u), 104, 118, 38, 0.06);
      case 13: { const cx = carX13(t); return C([cx + lerp(10.5, 8.5, e), 1.8, ROADZ + lerp(10.6, 12.3, e)], [cx + 0.28, 2.15, ROADZ], 34); }
      default: { const cx = carX13(t); const k = sm(seg(t, S[13], S[13] + 1.6)), mx = (a, b) => a.map((v, i) => lerp(v, b[i], k));   // glide from the scene-13 framing, no jump
        return C(mx([cx + 8.5, 1.8, ROADZ + 12.3], [cx + 11.2 - 1.5 * u, 2.2 + 0.3 * u, ROADZ + 16.0 + 1.0 * u]), mx([cx + 0.28, 2.15, ROADZ], [cx + 0.2, 2.8 + 0.1 * u, ROADZ]), 34); }
    }
  }
  function project(c, p) {
    const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos);
    const xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360);
    return [c.vp[0] + c.vp[2] / 2 + xc / zc * k, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc];
  }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

  // ---------------- what is shown. Parts: conv (torque converter + flexplate), pump, ps1, clA, clB, brC, brD, rav, clE, out, housing, valve,
  // shafts. a = opacity. Introduced one at a time: converter (4–6) → front planetary (7) → clutch (8) → Ravigneaux (9) → all (10–12).
  const ALL = ['conv', 'pump', 'ps1', 'clA', 'clB', 'brC', 'brD', 'rav', 'clE', 'out', 'housing', 'valve', 'shaft'];
  function looks(t) {
    const sc = scene(t), L = {}; for (const k of ALL) L[k] = 0;
    if (sc === 3) { for (const k of ALL) L[k] = 1; L.housing = 0.35; L.valve = 1; }
    else if (sc >= 4 && sc <= 6) { L.conv = 1; L.shaft = 1; L.housing = 0; }
    else if (sc === 7) { L.ps1 = 1; L.shaft = 1; }
    else if (sc === 8) { L.clA = 1; L.shaft = 1; }
    else if (sc === 9) { L.rav = 1; L.shaft = 1; }
    else if (sc === 10 || sc === 11) { for (const k of ALL) L[k] = 1; L.housing = 0.16; L.valve = 0; }
    else if (sc === 12) { for (const k of ALL) L[k] = 0.35; L.pump = 1; L.valve = 1; L.housing = 0.16; L.clE = 1; }
    return L;
  }
  // cut-away wedge (removed part of every outer shell): centre angle c (θ = atan2(z, y)), opening β
  function cut(t) {
    const sc = scene(t);
    if (sc === 11) return { c: Math.PI / 2, b: Math.PI };            // half section facing the camera (+z)
    if (sc === 12) return { c: Math.PI * 0.75, b: Math.PI * 0.75 };   // front-lower quadrant
    if (sc === 3) return { c: Math.PI / 4, b: Math.PI * 0.5 };
    if (sc === 9) return { c: -Math.PI * 0.25, b: Math.PI * 0.4 };
    if (sc === 7) return { c: Math.PI * 0.3, b: Math.PI * 0.4 };
    if (sc === 8) return { c: 58 * Math.PI / 180, b: Math.PI };       // half section square to the camera; the lower half is faded out in the overlay       // half section facing the camera: the plate stack in profile     // narrow wedge at the back-top: the 85-tooth ring stays ≥ 3/4 round
    if (sc >= 4 && sc <= 6) return { c: Math.PI * 0.3, b: Math.PI * 0.8 };   // converter scenes: wider cut so the vanes read (REVIEW4 S3)
    return { c: Math.PI * 0.3, b: Math.PI * 0.62 };                  // top-front wedge
  }

  G.AT = { S, NS, DUR, T, Z, KF, GB, GEARS, GS, RATIO, scene, STUDIO, clamp, lerp, seg, sm, state, ang, tau, gearAngles, phase, cams, project, looks, cut,
    TAKE, inTake, rho, EREAL, TREAL, drive, tShift, SHD, FD, RT, v1, dist1, dist13, carX1, carX13, ROADZ, TK, ALL, mixGear, applyOf };
})(typeof window !== 'undefined' ? window : globalThis);
