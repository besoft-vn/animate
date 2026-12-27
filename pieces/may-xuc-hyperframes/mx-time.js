// Shared clock for "Máy xúc thuỷ lực" (picture + overlay + sound + checks). Pure functions of t (s), no randomness.
// Machine frame (metres): x forward (boom side), y up, z right; origin on the ground under the swing centre. World = machine frame at base x = 0.
// The front attachment is planar (x, y). Pin coordinates: measured on a manufacturer's scale side view (research.md §2) and cross-checked with a
// published 20 t stick (research.md §2.2). Everything that moves is driven by CYLINDER LENGTHS, so limits and oil direction can be proved (tools/simcheck.mjs).
(function (G) {
  const S = [0, 9.5, 19.5, 30, 40.5, 54, 71, 82.5, 90, 95.5];
  const NS = 9, DUR = S[NS], PI = Math.PI, TAU = 2 * PI, D2R = PI / 180;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u); }, sm5 = (u) => { u = clamp(u); return u * u * u * (u * (6 * u - 15) + 10); };
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]], dist2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  // ================================================================= GEOMETRY of the attachment (m)
  const g = {
    A: [0.10, 1.88],            // boom foot pin (machine frame)
    D: [0.54, 1.17],            // boom cylinder base pin (machine frame)
    boom: 5.7, stick: 2.928, tip: 1.487,
    C: [2.31, 0.948],           // boom cylinder rod pin (boom frame: origin A, x → stick pin)
    F: [3.154, 1.194],          // arm cylinder base pin (boom frame)
    H: [-0.815, 0.215],         // arm cylinder rod pin (stick frame: origin B, x → bucket pin)
    E: [0.332, 0.558],          // bucket cylinder base pin (stick frame)
    N: [2.516, 0.034],          // rocker pin (stick frame)
    LP: [-0.073, 0.453],        // connecting-rod pin on the bucket (bucket frame: origin Q, x → tooth tip)
    rocker: 0.636, link: 0.603,
    // cylinders: bore, rod, stroke (brochure), closed pin-to-pin length (derived from the drawing, ≈)
    cyl: { b: { bore: 0.120, rod: 0.085, stroke: 1.334, min: 1.90 }, a: { bore: 0.135, rod: 0.095, stroke: 1.490, min: 2.05 }, k: { bore: 0.115, rod: 0.080, stroke: 1.120, min: 1.70 } },
    // bucket side profile (bucket frame) — outer shell from the connecting-rod ear to the tooth tip, and the soil cavity
    shell: [[-0.073, 0.453], [0.09, 0.519], [0.214, 0.652], [0.372, 0.783], [0.526, 0.847], [0.742, 0.814], [0.917, 0.648], [1.161, 0.379], [1.33, 0.18]],
    cav: [[0.12, 0.09], [1.28, 0.17], [1.14, 0.355], [0.897, 0.622], [0.728, 0.782], [0.527, 0.812], [0.387, 0.752], [0.234, 0.625], [0.11, 0.49], [0.06, 0.3]],
    W: 1.08,                    // bucket width
  };
  // intersection of two circles, on the left of a → b
  function cc(a, ra, b, rb, side = 1) {
    const d = dist2(a, b), x = (d * d + ra * ra - rb * rb) / (2 * d), h2 = ra * ra - x * x; if (h2 < 0) return null;
    const h = Math.sqrt(h2) * side, ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d; return [a[0] + ux * x - uy * h, a[1] + uy * x + ux * h];
  }
  const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
  const lenB = (th) => dist2(add(g.A, rot(g.C, th)), g.D);
  const AC = Math.hypot(...g.C), aC = Math.atan2(g.C[1], g.C[0]), AD = dist2(g.A, g.D), aD = ang(g.A, g.D);
  const BF = dist2([g.boom, 0], g.F), BH = Math.hypot(...g.H);
  // forward kinematics: cylinder lengths → pins (machine frame, x–y)
  function fk(Lb, La, Lk) {
    const thb = aD + Math.acos(clamp((AC * AC + AD * AD - Lb * Lb) / (2 * AC * AD), -1, 1)) - aC;
    const B = add(g.A, rot([g.boom, 0], thb)), C = add(g.A, rot(g.C, thb)), F = add(g.A, rot(g.F, thb));
    // stick: angle at B between F and H
    const aF = ang(B, F), w = Math.acos(clamp((BF * BF + BH * BH - La * La) / (2 * BF * BH), -1, 1)), aH = aF - w;
    const ths = aH - Math.atan2(g.H[1], g.H[0]);
    const P0 = (p) => add(B, rot(p, ths)), H = P0(g.H), E = P0(g.E), N = P0(g.N), Q = P0([g.stick, 0]);
    const P = cc(E, Lk, N, g.rocker, 1), L = P && cc(P, g.link, Q, Math.hypot(...g.LP), 1);
    const phi = L ? ang(Q, L) - Math.atan2(g.LP[1], g.LP[0]) : NaN, T = add(Q, rot([g.tip, 0], phi));
    return { Lb, La, Lk, thb, ths, phi, A: g.A, D: g.D, B, C, F, H, E, N, Q, P, L, T };
  }
  // inverse: bucket pin Q + bucket angle phi (absolute) → lengths
  function ikQ(Q, phi) {
    const d = dist2(g.A, Q), be = Math.acos(clamp((g.boom ** 2 + d * d - g.stick ** 2) / (2 * g.boom * d), -1, 1)), thb = ang(g.A, Q) + be;
    const B = add(g.A, rot([g.boom, 0], thb)), ths = ang(B, Q), P0 = (p) => add(B, rot(p, ths));
    const L = add(Q, rot(g.LP, phi)), N = P0(g.N), P = cc(N, g.rocker, L, g.link, 1), F = add(g.A, rot(g.F, thb));
    return { Lb: lenB(thb), La: dist2(F, P0(g.H)), Lk: P ? dist2(P0(g.E), P) : NaN, ok: d <= g.boom + g.stick };
  }
  const tipQ = (T, phi) => [T[0] - g.tip * Math.cos(phi), T[1] - g.tip * Math.sin(phi)];

  // ================================================================= CYCLE dig → lift + swing → dump → return (real seconds)
  // digging: the teeth follow a circular arc (centre cx, cy, radius R); each pass is one layer (LAY m) deeper. The bucket keeps a fixed angle to
  // the cutting direction (DEL), so its back never presses on the fresh floor (checked in simcheck).
  const DIG = { cx: 6.35, cy: 1.55, LAY: 0.17, SWELL: 1.2, DEL: 62 * D2R, T: 4.4, YT: 0 };
  const PASS = { 1: 2.06, 6: 2.23, 8: 2.40 };        // arc radius of the pass seen in each scene
  const TRUCK = { x: 0, z: -6.55, top: 2.42, floor: 1.42, hw: 1.17, hl: 2.65 };
  const alpha0 = (R) => Math.acos(clamp(DIG.cy / R)) + 0.07;
  const arcEase = (u) => { const a = 0.18, v = 1 / (1 - a); u = clamp(u); return u < a ? v * u * u / (2 * a) : u > 1 - a ? 1 - v * (1 - u) * (1 - u) / (2 * a) : v * (u - a / 2); };
  function digPt(tau, R) {
    const a0 = alpha0(R), a1 = -a0 + 0.02, al = lerp(a0, a1, arcEase(tau / DIG.T)), T = [DIG.cx + R * Math.sin(al), DIG.cy - R * Math.cos(al)], phi = al - PI + DIG.DEL;
    return { Q: tipQ(T, phi), phi, T, al };
  }
  // keyframes after the dig: [tau, Q radius, Q height, phi°]; psi separately
  const KEYS = (R) => {
    const a = digPt(DIG.T, R), b = digPt(0, R);
    // scene 8: the arm already reaches out and the bucket curls while the boom lifts, the body swings and the tracks roll
    const tail = [[10.3, 6.8, 4.3, -80], [11.2, 6.7, 4.42, -66], [12.6, 6.95, 3.25, -62], [14.0, b.Q[0], b.Q[1] + 0.35, b.phi / D2R + 4], [14.8, b.Q[0], b.Q[1], b.phi / D2R]];
    if (R === PASS[8]) return [[DIG.T, a.Q[0], a.Q[1], a.phi / D2R], [5.7, 6.05, 1.8, -190], [6.6, 6.35, 3.12, -191], [7.6, 6.75, 4.2, -192], [8.3, 6.9, 4.32, -176], [9.2, 6.85, 4.36, -134], ...tail];
    return [[DIG.T, a.Q[0], a.Q[1], a.phi / D2R], [5.7, 6.1, 1.75, -190], [7.0, 6.15, 3.55, -192], [8.2, 6.6, 4.2, -186], [9.2, 6.75, 4.32, -138], [10.3, 6.8, 4.3, -80], [11.2, 6.7, 4.42, -66], [12.6, 6.95, 3.25, -62], [14.0, b.Q[0], b.Q[1] + 0.35, b.phi / D2R + 4], [14.8, b.Q[0], b.Q[1], b.phi / D2R]];
  };
  const TCYC = 14.8;
  function herm(K, t, i) {                              // Catmull-Rom (uneven), zero slope at the ends
    let k = 0; while (k < K.length - 2 && t >= K[k + 1][0]) k++;
    const m = (j) => (j <= 0 || j >= K.length - 1 ? 0 : (K[j + 1][i] - K[j - 1][i]) / (K[j + 1][0] - K[j - 1][0])), h = K[k + 1][0] - K[k][0], u = clamp((t - K[k][0]) / h);
    return (2 * u ** 3 - 3 * u * u + 1) * K[k][i] + (u ** 3 - 2 * u * u + u) * h * m(k) + (-2 * u ** 3 + 3 * u * u) * K[k + 1][i] + (u ** 3 - u * u) * h * m(k + 1);
  }
  const PSID = 90 * D2R, SWG = [5.0, 8.2, 10.5, 13.6];
  const psiC = (tau) => PSID * (sm(seg(tau, SWG[0], SWG[1])) - sm(seg(tau, SWG[2], SWG[3])));
  function cyc(tau, R) {
    let Q, phi;
    if (tau <= DIG.T) { const d = digPt(Math.max(0, tau), R); Q = d.Q; phi = d.phi; if (tau < 0) { const u = clamp(-tau / 1.9); Q = [Q[0], Q[1] + 0.5 * sm(u)]; phi += 16 * D2R * u * u; /* lowering on to the ground while the bucket cylinder is already pushing */ } }
    else { const K = KEYS(R); Q = [herm(K, tau, 1), herm(K, tau, 2)]; phi = herm(K, tau, 3) * D2R; }
    const l = ikQ(Q, phi); return { Lb: l.Lb, La: l.La, Lk: l.Lk, psi: psiC(tau), ok: l.ok };
  }

  // ================================================================= SOIL
  const polyArea = (P) => { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a / 2); };
  const clipHP = (P, n, c) => { const o = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], a = p[0] * n[0] + p[1] * n[1] - c, b = q[0] * n[0] + q[1] * n[1] - c; if (a <= 0) o.push(p); if (a * b < 0) { const u = a / (a - b); o.push([lerp(p[0], q[0], u), lerp(p[1], q[1], u)]); } } return o; };
  const CAVA = polyArea(g.cav), REPOSE = 38 * D2R;
  // free surface of the soil in the bucket: unit normal (bucket frame). Follows the opening while that is within the angle of repose, else 38° from level.
  function surfN(phi) {
    const up = PI / 2 - phi, open = -PI / 2 + 0.07; let d = ((up - open + PI) % TAU + TAU) % TAU - PI;      // angle opening-normal → up
    const a = Math.abs(d) <= REPOSE ? open : up - Math.sign(d) * REPOSE; return { n: [Math.cos(a), Math.sin(a)], tilt: d };
  }
  const EDGE = [g.cav[0], g.cav[1]];
  function capF(phi) { const { n } = surfN(phi), c = Math.min(...EDGE.map((e) => e[0] * n[0] + e[1] * n[1])); return polyArea(clipHP(g.cav, n, c + 1e-6)) / CAVA; }
  function soilPoly(f, phi) {                          // polygon of area f·CAVA below the free surface
    const { n } = surfN(phi); let lo = -3, hi = 3; const want = f * CAVA; if (f <= 0.002) return null;
    for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; if (polyArea(clipHP(g.cav, n, m)) < want) lo = m; else hi = m; }
    return { P: clipHP(g.cav, n, (lo + hi) / 2), n };
  }
  // ground profile: before the pass (radius R − LAY) and after it (R); h(x) ≤ 0
  const hArc = (x, R) => { const d = x - DIG.cx; return Math.abs(d) >= R ? 0 : Math.min(0, DIG.cy - Math.sqrt(R * R - d * d)); };
  function ground(x, tau, R) { const a = hArc(x, R - DIG.LAY), b = hArc(x, R); if (tau <= 0) return a; if (tau >= DIG.T) return b; const T = digPt(tau, R).T; return x >= T[0] ? b : a; }
  function cutArea(tau, R) { let s = 0; const n = 120, xt = tau >= DIG.T ? -1e9 : digPt(Math.max(0, tau), R).T[0]; for (let i = 0; i < n; i++) { const x = DIG.cx - 2.6 + 5.2 * (i + 0.5) / n; if (x >= xt) s += (hArc(x, R - DIG.LAY) - hArc(x, R)) * 5.2 / n; } return s; }
  // fill of the bucket over the cycle (100 Hz table per pass): digs FILL of the cut area, then can only hold what the tilt allows
  const FT = {}; const FHZ = 100;
  function fillTab(R) {
    if (FT[R]) return FT[R];
    const n = Math.ceil(TCYC * FHZ) + 2, F = new Float64Array(n); let f = 0;
    for (let i = 0; i < n; i++) { const tau = i / FHZ; if (tau <= DIG.T) f = Math.min(1, DIG.SWELL * cutArea(tau, R) / CAVA); else f = Math.min(f, capF(fkC(tau, R).phi)); F[i] = f < 0.012 && tau > 9.0 ? 0 : f; }
    return (FT[R] = F);
  }
  const fkC = (tau, R) => { const c = cyc(tau, R); return Object.assign(fk(c.Lb, c.La, c.Lk), { psi: c.psi }); };
  function fillAt(tau, R) { const F = fillTab(R), k = clamp(tau, 0, TCYC) * FHZ, i = Math.min(F.length - 2, Math.floor(k)), w = k - i; return F[i] * (1 - w) + F[i + 1] * w; }

  // ================================================================= WHAT EACH SCENE SHOWS
  const T = {
    title1: 0.9, title2: 9.8,
    ext2: [9.7, 14.5], ret2: [14.7, 19.4], hero2: 11.0, hero2x: 14.3,
    tilt3: [25.0, 27.2], hero3: 20.6, hero3b: 26.3,
    j4: [31.3, 32.0, 34.9, 36.0, 38.9, 39.6], hero4: 32.6,
    s5: [40.5, 45, 49.5, 54],
    s6: [54, 58.2, 61.8, 65.6, 71],
    s7: [71, 77.0, 82.5], lab7: 73.0,
    card: 90,
  };
  // scene 1 and 8 play the cycle at real speed; scene 6 has its own clock
  const C1 = 1.7, C8 = 3.0;                              // cycle time at the start of S1 / S8 (S9 continues S8)
  // ---- scene 6 clock: 1/70 of real speed at the engine and pump, then up to real speed on the way along the boom
  const RAMP = [61.2, 65.4], SLOW = 1 / 70;
  const rho = (t) => (t < S[5] || t >= S[6] ? 1 : SLOW * Math.pow(1 / SLOW, sm(seg(t, RAMP[0], RAMP[1]))));
  const HZ = 500, NT = Math.ceil(DUR * HZ) + 2, TAUT = new Float64Array(NT), ENG = new Float64Array(NT), PUMP3 = new Float64Array(NT), CYL4 = new Float64Array(NT), PQ = new Float64Array(NT);
  const RPM = 2000;                                     // rated engine speed (brochure)
  const pumpRate3 = 0.30;                               // rev/s shown in the studio shot
  const alpha3 = (t) => lerp(6, 16, sm(seg(t, T.tilt3[0], T.tilt3[1]))) * D2R;   // swashplate angle
  // joystick (−1…1) and spool in scene 4
  const joy = (t) => sm(seg(t, T.j4[0], T.j4[1])) - 2 * sm(seg(t, T.j4[2], T.j4[3])) + sm(seg(t, T.j4[4], T.j4[5]));
  const spool = (t) => { let s = 0; for (let k = 0; k < 8; k++) s += joy(t - 0.10 - 0.03 * k); return s / 8; };
  const valveOpen = (x) => Math.sign(x) * clamp((Math.abs(x) - 0.22) / 0.78);           // dead band = the lands overlap the ports
  for (let i = 1; i < NT; i++) {
    const t = (i - 0.5) / HZ;
    TAUT[i] = TAUT[i - 1] + (t >= S[5] && t < S[6] ? rho(t) : 0) / HZ;
    ENG[i] = ENG[i - 1] + TAU * RPM / 60 * (t >= S[5] && t < S[6] ? rho(t) : 0) / HZ;
    PUMP3[i] = PUMP3[i - 1] + TAU * pumpRate3 / HZ;
    PQ[i] = PQ[i - 1] + 0.22 * Math.tan(alpha3(t)) / Math.tan(16 * D2R) / HZ;      // delivered oil ∝ speed × tan(swash angle)
    CYL4[i] = CYL4[i - 1] + 0.042 * valveOpen(spool(t)) / HZ;
  }
  const tab = (A, t) => { const f = clamp(t, 0, DUR) * HZ, i = Math.min(NT - 2, Math.floor(f)), w = f - i; return A[i] * (1 - w) + A[i + 1] * w; };
  const wclock6 = (t) => tab(TAUT, t);
  const C6END = wclock6(S[6]), C6 = 5.15 - C6END;       // cycle time at the end of S6 = 5,15 s (bucket out of the ground, before the swing)
  const tau6 = (t) => C6 + wclock6(t);
  // slow part of scene 6: extra crawl of the oil dots (sign = sign of the rod speed, so the direction can never disagree with the cylinder)
  let F6 = null; const flow6 = (k, t) => { if (!F6) { F6 = { b: [0], a: [0], k: [0] }; const key = { b: 'Lb', a: 'La', k: 'Lk' }, dt = 0.02; let p = pose(S[5]); for (let i = 1; i <= (S[6] - S[5]) / dt; i++) { const t1 = S[5] + i * dt - 1e-6, q = pose(t1), rr = rho(t1); for (const c in key) { const v = (q[key[c]] - p[key[c]]) / dt / rr; F6[c].push(F6[c][i - 1] + clamp(v / 0.04, -1, 1) * 0.3 * (1 - rr) * dt); } p = q; } } const f = clamp((t - S[5]) / 0.02, 0, F6[k].length - 1.001), i = Math.floor(f); return lerp(F6[k][i], F6[k][i + 1], f - i); };
  // studio cylinder (scene 2): stroke position 0…1
  const cyl2 = (t) => arcEase(seg(t, T.ext2[0], T.ext2[1])) - arcEase(seg(t, T.ret2[0], T.ret2[1]));
  // scene 5: one cylinder at a time (lengths), only the extending stroke, so the caption, the oil colours and the motion always agree
  const P5 = { Lb: 2.30, La: 2.42, Lk: 1.95 };
  const go = (t, a, b, x, y) => (y - x) * sm5(seg(t, a, b));
  function pose5(t) {
    const [a, b, c, d] = T.s5;
    return { Lb: P5.Lb + go(t, a + 0.6, a + 4.0, 2.30, 2.93), La: P5.La + go(t, b + 0.5, b + 3.9, 2.42, 2.95), Lk: P5.Lk + go(t, c + 0.5, c + 3.7, 1.95, 2.72) };
  }
  // scene 7: carry pose; the upper body turns while the tracks drive straight ahead
  const P7 = { Lb: 2.95, La: 3.2, Lk: 2.6 }, VT = 0.25;         // travel speed shown (m/s), slowed: ring-gear teeth move < 0,2 pitch per frame (no wagon-wheel effect)
  const psi7 = (t) => -TAU * arcEase(seg(t, S[6] - 1.6, S[6] + 11.5));   // 360° to the right over the scene (pinion on the ring)
  const X7 = -26;
  // scene 8: while the full bucket is lifted and swung, the machine also backs away from the edge (BK8 m), and rolls forward again on the way back
  const BK8 = 0.75, bxC = (tau, R) => (R === PASS[8] ? -BK8 * (arcEase(seg(tau, 4.75, 7.9)) - arcEase(seg(tau, 10.7, 13.5))) : 0);
  const base = (t) => (scene(t) === 7 ? X7 + VT * (t - S[6]) : scene(t) >= 8 ? bxC(C8 + t - S[7], PASS[8]) : 0);
  function pose(t) {
    const sc = scene(t); let c, tau = 0, R = PASS[8], f = 0, load = 0;
    if (sc === 1) { tau = C1 + t; R = PASS[1]; c = cyc(tau, R); f = fillAt(tau, R); load = 1; }
    else if (sc === 6) { tau = tau6(t); R = PASS[6]; c = cyc(tau, R); f = fillAt(tau, R); load = 2; }
    else if (sc >= 8) { tau = C8 + t - S[7]; R = PASS[8]; c = cyc(tau, R); f = fillAt(tau, R); load = 3; }
    else if (sc === 5) { c = { ...pose5(t), psi: 0 }; tau = 99; R = PASS[1]; }
    else if (sc === 7) { c = { ...P7, psi: psi7(t) }; tau = 99; R = PASS[6]; }
    else { c = { ...P5, psi: 0 }; tau = 99; R = PASS[1]; }
    const k = fk(c.Lb, c.La, c.Lk);
    return Object.assign(k, { psi: c.psi, tau, R, f, bx: base(t), load, sc });
  }
  // rate of change of the three cylinder lengths (m/s of film time) → which chamber gets the pressure oil
  function rates(t) { const h = 0.004, sc = scene(t), a = pose(Math.max(S[sc - 1], t - h)), b = pose(Math.min(S[sc] - 1e-6, t + h)), dt = Math.min(S[sc] - 1e-6, t + h) - Math.max(S[sc - 1], t - h); return { b: (b.Lb - a.Lb) / dt, a: (b.La - a.La) / dt, k: (b.Lk - a.Lk) / dt }; }

  // ================================================================= TRACKS, SWING GEAR, FINAL DRIVE, PUMP
  const trk = { pitch: 0.19, n: 45, teeth: 21, gauge: 2.2, shoe: 0.6, yc: 0.437, grouser: 0.026 };
  trk.Rp = trk.pitch * trk.teeth / 2 / TAU;                        // sprocket pitch radius: 21 teeth, every 2nd tooth takes a bushing → 10,5 links per turn
  trk.cd = (trk.n * trk.pitch - TAU * trk.Rp) / 2;                // sprocket–idler distance from the chain length
  trk.xi = trk.cd / 2; trk.xs = -trk.cd / 2;                       // idler in front, sprocket at the rear
  trk.len = trk.n * trk.pitch;
  // point on the pitch line at arc length s; s grows in the direction the chain moves when driving forward:
  // bottom run (on the ground) rearwards relative to the machine, up round the rear sprocket, top run forwards, down round the idler.
  function chain(s) {
    s = ((s % trk.len) + trk.len) % trk.len; const a = trk.cd, b = PI * trk.Rp;
    if (s < a) return [trk.xi - s, trk.yc - trk.Rp, PI];
    if (s < a + b) { const w = (s - a) / trk.Rp; return [trk.xs - trk.Rp * Math.sin(w), trk.yc - trk.Rp * Math.cos(w), PI - w]; }
    if (s < 2 * a + b) return [trk.xs + (s - a - b), trk.yc + trk.Rp, 0];
    const w = (s - 2 * a - b) / trk.Rp; return [trk.xi + trk.Rp * Math.sin(w), trk.yc + trk.Rp * Math.cos(w), -w];
  }
  const travel = (t) => (scene(t) === 7 ? VT * (t - S[6]) : scene(t) >= 8 ? base(t) : 0);
  // sprocket turns so that its rim runs with the chain: clockwise seen from the right (+z): rotation.z = −travel / Rp
  const sprk = (t) => -travel(t) / trk.Rp;
  // link k's bushing sits at s = travel + k·pitch; the sprocket phase puts a tooth gap (every 2nd) on it where the chain meets the sprocket (s = cd)
  const swing = { zr: 96, zp: 15, m: 0.0115 }; swing.Rr = swing.zr * swing.m / 2; swing.Rp = swing.zp * swing.m / 2; swing.cd = swing.Rr - swing.Rp;
  swing.a = 140 * D2R;                                   // the pinion axis in the upper body: angle from +x towards +z
  // the ring is fixed to the undercarriage; the pinion centre is carried round by the upper body (psi) → pinion turns psi·(1 − zr/zp) in space
  const pinAng = (psi) => psi * (1 - swing.zr / swing.zp);
  const fd = { zs: 12, zp: 15, zr: 42, m: 0.0089 }; fd.cd = (fd.zs + fd.zp) * fd.m / 2;     // travel reduction (one stage drawn, carrier fixed)
  // gear phases (angle of a tooth centre), so that a tooth of one wheel sits in a gap of the other (checked in simcheck)
  const gap0 = (() => { const k0 = Math.ceil(trk.cd / trk.pitch), w = (k0 * trk.pitch - trk.cd) / trk.Rp; return -PI / 2 - w; })();   // a sprocket gap holds the first bushing on the wheel at travel 0
  const fdA0 = PI / 2, fdPhase = (() => { const r = 0, pi = [0, 1, 2].map((i) => { const b = fdA0 + i * TAU / 3; return b - TAU / fd.zp * (((b - r) * fd.zr / TAU - 0.5) % 1); }); const b = fdA0, f = (((b + PI - pi[0]) * fd.zp / TAU) % 1 + 1) % 1; return { r, p: pi, s: b - TAU / fd.zs * (0.5 - f) }; })();
  const pinPhase = (() => { const b = -swing.a; return b - TAU / swing.zp * (((b * swing.zr / TAU - 0.5) % 1 + 1) % 1); })();   // ring tooth 0 at angle 0 (seen from above, + towards −z)
  // DIRECTIONS (signed). Engine axis +z = from the fan (front, −z) to the flywheel (+z). Seen from the FRONT a truck / excavator diesel turns clockwise
  // = positive about +z. The pump is on the flywheel: its own +x axis lies on the engine's +z axis, so it turns positive about its +x.
  const eng = { dir: 1, fanZ: -0.62, radZ: -0.76, flyZ: 0.245, fanK: 1.1, fanPitch: -0.5, air: 1, R: 0.062, L: 0.2, th0: [0, PI, PI, 0], fire: [0, 3 * PI, PI, 2 * PI] };      // air +1: suction fan, air comes in through the radiator and goes towards the engine
  const pump = { n: 9, R: 0.052, x0: 0.0, dir: eng.dir, delZ: 1, mountRoll: PI };              // piston circle radius (studio scale factor in models.js); delZ: delivery kidney in the pump's half z > 0; mountRoll: the installed pump is rolled 180° about its shaft, delivery towards the valve
  // axial position of ball i on the swash plane x = −y·tan α; a = signed shaft angle about +x (dir · θ)
  const pistonX = (a, i, al) => -pump.R * Math.tan(al) * Math.cos(a + i * TAU / pump.n);
  const engAng = (th) => eng.dir * th, pumpAng = (th) => pump.dir * th, fanAng = (th) => eng.dir * eng.fanK * th;

  // ================================================================= CAMERAS: spline keys [t, pos, tgt, fov]; world frame, except where 'm' (follows base x)
  const CK = {
    1: [[0, [9.3, 1.15, 3.9], [6.75, 0.42, 0], 45], [0.8, [9.35, 1.25, 4.15], [6.65, 0.48, 0], 45], [2.7, [16.0, 5.0, 10.2], [3.3, 2.75, -0.6], 46], [4.8, [16.4, 5.9, 10.2], [3.05, 3.5, -1.0], 46.5], [9.5, [15.8, 7.0, 9.9], [2.35, 3.75, -1.6], 46.5]],
    2: [[9.5, [2.05, 1.0, 3.80], [0.392, 0.513, 0], 38.5], [19.5, [-0.65, 0.42, 3.36], [0.392, 0.513, 0], 38.5]],
    3: [[19.5, [0.46, 0.80, 1.70], [0.030, 0.060, 0], 22.6], [30, [-0.12, 0.80, 1.76], [0.030, 0.060, 0], 22.6]],
    4: [[30, [2.36, 1.17, 6.42], [0.058, -0.085, 0], 26], [40.5, [-1.39, -0.1, 5.96], [0.058, -0.085, 0], 26]],
    5: [[40.5, [9.6, 5.2, 11.6], [3.45, 3.0, 0], 47], [43, [10.4, 5.6, 12.0], [4.1, 3.7, 0], 47], [45.3, [12.4, 5.8, 12.6], [5.0, 4.15, 0], 47], [47.5, [12.6, 5.3, 11.9], [4.95, 4.05, 0], 47], [49.8, [12.4, 4.7, 11.0], [5.2, 3.72, 0], 47.5], [54, [11.8, 4.0, 11.0], [5.1, 3.74, 0], 47.5]],
    6: [[54, [-6.2, 4.2, 5.8], [-1.3, 1.9, 0.1], 42], [56.6, [-3.9, 3.0, 2.5], [-1.65, 1.68, 0.30], 38], [58.8, [-1.7, 3.3, 3.2], [-1.15, 1.62, 0.25], 40], [60.5, [0.2, 3.9, 3.3], [-0.45, 2.15, 0.1], 42], [61.6, [1.1, 4.5, 2.5], [0.40, 2.95, 0.08], 42], [62.6, [2.3, 5.25, 2.25], [1.55, 3.85, 0.1], 42], [63.6, [3.9, 5.5, 2.4], [3.3, 4.13, 0.15], 42], [64.5, [5.7, 5.3, 2.9], [4.95, 3.95, 0.2], 43], [65.3, [7.9, 4.6, 4.1], [6.4, 3.3, 0.1], 44], [66.3, [10.2, 3.4, 5.8], [7.0, 1.55, 0], 45], [68, [9.5, 1.9, 5.8], [6.4, 0.55, 0], 45], [71, [8.4, 2.1, 6.8], [5.5, 1.2, 0], 45]],
    7: [[71, [-8.4, 5.2, 9.6], [0.0, 2.5, 0], 44, 'm'], [73.6, [-2.9, 3.7, 4.4], [0, 1.42, 0], 37, 'm'], [76.4, [-3.3, 3.0, 2.7], [-0.4, 1.2, 0.1], 36, 'm'], [79, [-3.7, 1.35, 3.8], [-1.35, 0.75, 0.95], 34, 'm'], [82.5, [-3.0, 0.95, 4.2], [-1.35, 0.58, 1.1], 34, 'm']],
    8: [[82.5, [14.8, 3.6, 9.6], [3.7, 1.95, -0.5], 46], [86.3, [16.2, 5.2, 10.4], [2.7, 3.60, -1.2], 46.5], [90, [16.2, 6.4, 10.4], [2.1, 3.70, -1.5], 46.5], [95.5, [16.2, 7.9, 11.0], [2.0, 3.1, -1.6], 46.5]],
  }; CK[9] = CK[8];
  function camKey(K, t, i, c) {
    let k = 0; while (k < K.length - 2 && t >= K[k + 1][0]) k++; const val = (j) => (c === undefined ? K[j][i] : K[j][i][c]), n = K.length;
    const m = (j) => { const a = Math.max(0, j - 1), b = Math.min(n - 1, j + 1); return (val(b) - val(a)) / (K[b][0] - K[a][0]) * (n === 2 || (j > 0 && j < n - 1) ? 1 : 0.6); };
    const h = K[k + 1][0] - K[k][0], u = clamp((t - K[k][0]) / h);
    return (2 * u ** 3 - 3 * u * u + 1) * val(k) + (u ** 3 - 2 * u * u + u) * h * m(k) + (-2 * u ** 3 + 3 * u * u) * val(k + 1) + (u ** 3 - u * u) * h * m(k + 1);
  }
  function cam(t) {
    const K = CK[scene(t)], ox = K[0][4] === 'm' ? base(t) : 0, v = (i) => [0, 1, 2].map((c) => camKey(K, t, i, c)), p = v(1), q = v(2); p[0] += ox; q[0] += ox;
    return { pos: p, tgt: q, up: [0, 1, 0], fov: camKey(K, t, 3), vp: [0, 0, 1080, 1920] };
  }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }
  function project(c, p) { const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos), zc = dot(d, f), k = c.vp[3] / 2 / Math.tan(c.fov * PI / 360); return [c.vp[2] / 2 + dot(d, r) / zc * k, c.vp[3] / 2 - dot(d, u) / zc * k, zc]; }
  // machine upper body (x, y, z) → world, with swing psi about the y axis (psi > 0 turns the boom to the left, −z)
  const up2w = (P, p) => [P.bx + p[0] * Math.cos(P.psi) + p[2] * Math.sin(P.psi), p[1], -p[0] * Math.sin(P.psi) + p[2] * Math.cos(P.psi)];

  G.MX = { S, NS, DUR, T, PI, TAU, D2R, clamp, lerp, seg, sm, sm5, scene, rot, add, dist2, g, fk, ikQ, tipQ, cc, ang, DIG, PASS, TRUCK, digPt, cyc, psiC, SWG, TCYC, KEYS, C1, C8, C6, tau6, rho, RAMP, SLOW,
    polyArea, clipHP, CAVA, surfN, capF, soilPoly, hArc, ground, cutArea, fillAt, fkC, cyl2, alpha3, joy, spool, valveOpen, cyl4: (t) => tab(CYL4, t), pumpQ: (t) => tab(PQ, t), pump3: (t) => tab(PUMP3, t), eng6: (t) => tab(ENG, t), pumpRate3, RPM,
    pose, pose5, rates, flow6, base, psi7, bxC, BK8, travel, sprk, VT, trk, chain, swing, pinAng, fd, fdA0, fdPhase, gap0, pinPhase, pump, pistonX, eng, engAng, pumpAng, fanAng, cam, CK, project, up2w };
})(typeof window !== 'undefined' ? window : globalThis);
