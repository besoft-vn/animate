// Shared clock + exact low-speed tracking for "Xe tải nặng vào cua — vệt từng bánh xe" (picture + sound). Pure functions of t (s), no randomness.
// Rig (research.md §1): tractor 6×4 (steer 0 · drive −3,225 / −4,575 m, virtual axle = kingpin −3,90 m) + THACO 3-axle semitrailer
//   (kingpin → axles 7,62 / 8,93 / 10,24 m; front face +0,92, rear −11,49 m), width 2,50 m, steer track 2,08 m, dual pairs ±0,75 / ±1,09 m.
// Path (research.md §8): world metres, x → right (exit), y → forward (approach). The steer-axle centre P drives up x = 0,
//   turns right 90° on R 11,516 m about C = (11,516; 0) (outer front wheel on 12,5 m), then drives along y = 11,516.
// Tracking (research §8, exact low-speed kinematics): u = norm(P − Q), Q = P − L1·u; v = norm(K − T), T = K − L2·v (K = Q).
(function (G) {
  // ---------------- geometry (m) ----------------
  const RC = 11.516, CX = RC, CY = 0, ARC = RC * Math.PI / 2;     // turn radius of the steer-axle centre, centre C, arc length
  const L1 = 3.90, L2 = 8.93, L2B = 7.62 + 0.655;                // tractor wheelbase (to tandem centre = kingpin) · kingpin → tridem centre · lift axle 3 up → axles 1–2 centre
  const KERB = 6.30;                                             // inner kerb corner: arc about C (R 6,3 m) → kerb lines x = 5,216 and y = 6,3
  const LANE = 3.5;
  // axles: along = position from the steer axle (tractor) or from the kingpin (trailer); tw = lateral offset of the trail (outer tyre of a dual pair)
  const AXL = [
    { u: 'tr', a: 0, tw: 1.04, dual: false, g: 0 },      // steer
    { u: 'tr', a: -3.225, tw: 1.092, dual: true, g: 1 }, // drive 1
    { u: 'tr', a: -4.575, tw: 1.092, dual: true, g: 1 }, // drive 2
    { u: 'sm', a: -7.62, tw: 1.09, dual: true, g: 2 },   // trailer 1 (from the kingpin)
    { u: 'sm', a: -8.93, tw: 1.09, dual: true, g: 2 },   // trailer 2
    { u: 'sm', a: -10.24, tw: 1.09, dual: true, g: 2 },  // trailer 3
  ];
  const BODY_TR = [1.5, -5.2], BODY_SM = [0.92, -11.49], HW = 1.25;

  // ---------------- path of P ----------------
  const S0 = -40, S1 = 56, DS = 0.005, SAMP = 0.05;
  function Ppath(s) {
    if (s < 0) return [0, s, 0, 1];
    if (s <= ARC) { const f = s / RC; return [RC - RC * Math.cos(f), RC * Math.sin(f), Math.sin(f), Math.cos(f)]; }
    return [RC + (s - ARC), RC, 1, 0];
  }
  // ---------------- integrate ----------------
  const NS = Math.round((S1 - S0) / SAMP) + 1;
  const A = { Px: new Float64Array(NS), Py: new Float64Array(NS), tx: new Float64Array(NS), ty: new Float64Array(NS), Qx: new Float64Array(NS), Qy: new Float64Array(NS),
    Tx: new Float64Array(NS), Ty: new Float64Array(NS), Bx: new Float64Array(NS), By: new Float64Array(NS) };
  {
    let Q = [0, S0 - L1], T = [0, S0 - L1 - L2], B = [0, S0 - L1 - L2B];
    const per = Math.round(SAMP / DS);
    for (let i = 0; i < NS; i++) {
      for (let j = 0; j < (i ? per : 1); j++) {
        const s = S0 + (i ? (i - 1) * SAMP + (j + 1) * DS : 0), p = Ppath(s);
        let ux = p[0] - Q[0], uy = p[1] - Q[1], d = Math.hypot(ux, uy); ux /= d; uy /= d; Q = [p[0] - L1 * ux, p[1] - L1 * uy];
        let vx = Q[0] - T[0], vy = Q[1] - T[1]; d = Math.hypot(vx, vy); vx /= d; vy /= d; T = [Q[0] - L2 * vx, Q[1] - L2 * vy];
        let bx = Q[0] - B[0], by = Q[1] - B[1]; d = Math.hypot(bx, by); bx /= d; by /= d; B = [Q[0] - L2B * bx, Q[1] - L2B * by];
      }
      const p = Ppath(S0 + i * SAMP);
      A.Px[i] = p[0]; A.Py[i] = p[1]; A.tx[i] = p[2]; A.ty[i] = p[3]; A.Qx[i] = Q[0]; A.Qy[i] = Q[1]; A.Tx[i] = T[0]; A.Ty[i] = T[1]; A.Bx[i] = B[0]; A.By[i] = B[1];
    }
  }
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  // pose at arc length s (linear interpolation between samples); variant 'B' = lift axle up (trailer virtual axle between axles 1 and 2)
  function pose(s, vB) {
    const f = clamp((s - S0) / SAMP, 0, NS - 1.001), i = Math.floor(f), w = f - i;
    const L = (arr) => arr[i] + (arr[i + 1] - arr[i]) * w;
    const P = [L(A.Px), L(A.Py)], Q = [L(A.Qx), L(A.Qy)], T = vB ? [L(A.Bx), L(A.By)] : [L(A.Tx), L(A.Ty)], tau = [L(A.tx), L(A.ty)];
    let u = [P[0] - Q[0], P[1] - Q[1]], d = Math.hypot(u[0], u[1]); u = [u[0] / d, u[1] / d];
    let v = [Q[0] - T[0], Q[1] - T[1]]; d = Math.hypot(v[0], v[1]); v = [v[0] / d, v[1] / d];
    return { s, P, Q, T, K: Q, u, v, tau, vB: !!vB };
  }
  const rn = (h) => [h[1], -h[0]];                                // right-hand normal of a heading
  // world point of a body-frame point: unit 'tr' (origin P, heading u) or 'sm' (origin K, heading v); along +, side + = right
  function bodyPt(ps, unit, along, side) { const h = unit === 'tr' ? ps.u : ps.v, o = unit === 'tr' ? ps.P : ps.K, n = rn(h); return [o[0] + h[0] * along + n[0] * side, o[1] + h[1] * along + n[1] * side]; }
  const wheelPt = (ps, i, side) => bodyPt(ps, AXL[i].u, AXL[i].a, side * AXL[i].tw);
  // tractor instantaneous centre (on the drive-axle line through Q) and the steer angle of a front wheel (rad, + = to the right)
  function tractorIC(ps) {
    const n = rn(ps.u), den = n[0] * ps.tau[0] + n[1] * ps.tau[1];
    if (Math.abs(den) < 1e-6) return null;
    const rho = ((ps.P[0] - ps.Q[0]) * ps.tau[0] + (ps.P[1] - ps.Q[1]) * ps.tau[1]) / den;
    return [ps.Q[0] + n[0] * rho, ps.Q[1] + n[1] * rho];
  }
  function steerAngle(ps, side) {
    const ic = tractorIC(ps); if (!ic) return 0;
    const W = wheelPt(ps, 0, side), r = [W[0] - ic[0], W[1] - ic[1]];
    let h = [-r[1], r[0]]; if (h[0] * ps.u[0] + h[1] * ps.u[1] < 0) h = [-h[0], -h[1]];
    return Math.atan2(h[0] * ps.u[1] - h[1] * ps.u[0], h[0] * ps.u[0] + h[1] * ps.u[1]);
  }
  // trailer yaw curvature dθ/ds_T at s (for the slip angle of the tridem end axles: α = atan(d · κ))
  function trailerKappa(s, vB) {
    const a = pose(s - 0.25, vB), b = pose(s + 0.25, vB);
    const dth = Math.atan2(a.v[0] * b.v[1] - a.v[1] * b.v[0], a.v[0] * b.v[0] + a.v[1] * b.v[1]);
    const dsT = Math.hypot(b.T[0] - a.T[0], b.T[1] - a.T[1]);
    return dsT > 1e-6 ? dth / dsT : 0;
  }
  // slip angle (deg) of trailer axle i (3, 4, 5) at s; + = the axle is dragged toward the inside of the corner
  function slipDeg(s, i, vB) {
    if (vB && i === 5) return 0;
    const ctr = vB ? -(7.62 + 0.655) : -8.93, d = AXL[i].a - ctr;
    return Math.atan(d * -trailerKappa(s, vB)) * 180 / Math.PI;
  }
  const distC = (p) => Math.hypot(p[0] - CX, p[1] - CY);

  // ---------------- precomputed trails (every 0,1 m of P travel) ----------------
  const TS = 0.1, NT = Math.round((S1 - S0) / TS) + 1;
  const TR = { A: [], B: [] };                                   // TR.A[i*2 + (side>0)] = Float32Array of x,y per trail sample
  const SLIP = { A: [new Float32Array(NT), new Float32Array(NT), new Float32Array(NT)], B: [new Float32Array(NT), new Float32Array(NT), new Float32Array(NT)] };
  for (const vk of ['A', 'B']) {
    for (let k = 0; k < 12; k++) TR[vk].push(new Float32Array(NT * 2));
    for (let j = 0; j < NT; j++) {
      const s = S0 + j * TS, ps = pose(s, vk === 'B');
      for (let i = 0; i < 6; i++) for (const side of [-1, 1]) { const w = wheelPt(ps, i, side), arr = TR[vk][i * 2 + (side > 0 ? 1 : 0)]; arr[2 * j] = w[0]; arr[2 * j + 1] = w[1]; }
      for (let i = 3; i < 6; i++) SLIP[vk][i - 3][j] = j > 2 && j < NT - 3 ? slipDeg(s, i, vk === 'B') : 0;
    }
  }
  const trailIdx = (s) => clamp(Math.floor((s - S0) / TS), 0, NT - 1);
  // dual-pair centres (±0,92 m) of the trailer axles, for the scrub bands (both tyres of a pair scrub together)
  const PC = { A: [], B: [] };
  for (const vk of ['A', 'B']) for (let i = 3; i < 6; i++) for (const side of [-1, 1]) {
    const arr = new Float32Array(NT * 2);
    for (let j = 0; j < NT; j++) { const ps = pose(S0 + j * TS, vk === 'B'), w = bodyPt(ps, 'sm', AXL[i].a, side * 0.92); arr[2 * j] = w[0]; arr[2 * j + 1] = w[1]; }
    PC[vk].push(arr);                                            // PC[vk][(i - 3) * 2 + (side > 0)]
  }

  G.VC = { RC, CX, CY, ARC, L1, L2, L2B, KERB, LANE, AXL, BODY_TR, BODY_SM, HW, S0, S1, Ppath, pose, bodyPt, wheelPt, rn, tractorIC, steerAngle, trailerKappa, slipDeg, distC, TS, NT, TR, SLIP, PC, trailIdx, clamp };
})(typeof window !== 'undefined' ? window : globalThis);

// =====================================================================================================
// Timeline (s). Scenes: 1 outside, real speed (10 km/h), all 12 trails · 2 the crescent: inner front vs trailer inner trail, ≈3,6 m
//   3 one turning centre, Ackermann 21,7° / 18,2° (slow) · 4 tridem scrub, ≈6° (slow) · 5 lift axle 3: ≈6° → ≈3° (slow, side by side)
//   6 danger: the gap inside the crescent; the cab passes it, the trailer sweeps it ≈4,8 s later; a motorbike stops short (real speed) · 7 outside: swept corridor ≈6,5 m vs 2,5 m
(function (G) {
  const VC = G.VC;
  const S = [0, 10.5, 19.5, 27.5, 36, 44.5, 54.5, 64.5];
  const DUR = S[7], NSC = 7;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const ism = (u) => u * u * u - u * u * u * u / 2;              // ∫0^u sm → monotone position for a smooth speed change
  const scene = (t) => { for (let i = NSC - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const V = 10 / 3.6;                                            // real turning speed 10 km/h (research §6: trailer reaches the corner 4–5 s after the cab)
  const VS = 0.65;                                               // slowed (scenes 3–5)
  const VC2 = 0.5, DEC2 = 1.2;                                  // scene 2: the rig rolls to a crawl
  const s1 = (t) => -0.5 + V * t;
  const s2end = s1(S[1]);
  const S3A = 12.0;
  const S6A = -3.5;
  const FREEZE5 = 39.6;                                           // scene 5: the comparison stops in one pose (held ≈5 s; only the camera moves)
  // arc length of the steer-axle centre at time t (each "take" restarts the trails from the same history)
  function sAt(t) {
    const sc = scene(t);
    if (sc === 1) return s1(t);
    if (sc === 2) { const u = seg(t, S[1], S[1] + DEC2); return s2end + (t < S[1] + DEC2 ? V * (t - S[1]) - (V - VC2) * DEC2 * ism(u) : V * DEC2 - (V - VC2) * DEC2 / 2 + VC2 * (t - S[1] - DEC2)); }
    if (sc <= 4) return S3A + VS * (t - S[2]);
    if (sc === 5) return S3A + VS * (Math.min(t, FREEZE5) - S[2]);
    return S6A + V * (t - S[5]);
  }
  const speed = (t) => { const sc = scene(t); return sc === 1 || sc >= 6 ? V : sc === 2 ? V - (V - VC2) * sm(seg(t, S[1], S[1] + DEC2)) : sc === 5 && t > FREEZE5 ? 0 : VS; };
  // scene 6: B0 = the tempting gap inside the crescent (tangent to the corner, ghost box); the motorbike rolls up the right lane and
  //   stops short of it at B1 (behind the corner, ≥ 1,3 m from the rig all the time). sCab / sBody / sWheel: arc length when the cab
  //   front passes B0, when the trailer body reaches B0, when a trailer tyre rolls over it.
  const BIKE = { B0: [4.4, 3.0], H0: [0.39, 0.92], BS: [4.5, -7.5], B1: [4.5, -1.0], H1: [0, 1], sCab: 1.62, sBody: 14.88, sWheel: 16.28 };
  const tOfS6 = (s) => S[5] + (s - S6A) / V;
  const T = {
    leg1: 7.6,                                                   // legend labels (steer / drive / trailer)
    dim2: [10.6, 11.6], fill2: [11.8, 15.2], lab2: 11.9, hero2: 15.4,
    ic3: 20.3, rad3: [20.8, 22.0], hero3: 22.6, lab3: 23.4,
    zoom4: [27.5, 28.9], scrub4: 29.2, arrow4: 30.0, hero4: 31.6,
    pan5: [36.0, 37.0], hero5: 38.8,
    cab6: tOfS6(BIKE.sCab), roll6: [S[5], S[5] + 2.2], body6: tOfS6(BIKE.sBody), wheel6: tOfS6(BIKE.sWheel),
    pull7: [54.5, 56.0], corr7: [55.2, 57.0], hero7: 57.6, lab7: 58.4,
  };
  T.timer6 = T.body6 - T.cab6;                                    // ≈ 4,8 s
  const SPEED = ['tốc độ thật', null, 'chậm lại', 'chậm lại', 'chậm lại', 'tốc độ thật', 'tốc độ thật'];
  const EVENTS = [];
  for (let k = 0; k < 3; k++) EVENTS.push([T.leg1 + k * 0.35, 'leg', k]);
  EVENTS.push([T.lab2, 'lab', 0], [T.lab2 + 0.4, 'lab', 1], [T.ic3, 'lab', 2], [T.lab3, 'lab', 1]);
  for (let k = 0; k < 3; k++) EVENTS.push([T.rad3[0] + k * 0.4, 'click', k]);
  EVENTS.push([T.scrub4, 'lab', 0], [T.arrow4, 'click', 0], [T.arrow4 + 0.2, 'click', 1]);
  EVENTS.push([T.hero5 - 1.1, 'cmp', 0], [T.hero5 - 0.6, 'cmp', 1], [FREEZE5, 'click', 1]);
  EVENTS.push([T.cab6, 'lab', 0], [T.roll6[1] - 0.1, 'click', 2], [T.body6, 'warn', 0]);
  for (let k = 1; k <= 4; k++) EVENTS.push([T.cab6 + k, 'tick', k]);
  EVENTS.push([T.lab7, 'lab', 2]);
  for (const t of [T.hero2, T.hero3, T.hero4, T.hero5, T.hero7]) EVENTS.push([t, 'hero', 0]);
  G.XT = { FREEZE5, DUR, S, NSC, T, SPEED, V, VS, sAt, speed, BIKE, EVENTS, scene, clamp, seg, sm };
})(typeof window !== 'undefined' ? window : globalThis);
