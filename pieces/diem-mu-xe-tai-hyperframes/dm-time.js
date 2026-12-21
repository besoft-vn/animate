// Shared clock for "Điểm mù xe tải" (picture + overlay + sound). Pure functions of t (s), no randomness.
// World (Three.js, metres): Y up, ground y = 0. North = −Z, east = +X. Vietnam drives on the right.
// Junction at the origin: N–S road X ∈ [−10,5; 10,5] and E–W road Z ∈ [−10,5; 10,5] (3 lanes × 3,5 m per direction),
//   kerb corners rounded R 6 m, sidewalks 0,15 m high. The truck waits northbound in the right lane (X 8,1), front axle at Z 14.
// Truck (research.md §0): 6×4 cab-over tractor + 3-axle 40 ft semitrailer, 16,89 × 2,5 m. Local frame of each body:
//   forward = −z, right (passenger side) = +x. Tractor origin = steer axle centre on the ground; front face z −1,5;
//   drive axles z 3,225 / 4,575; kingpin z 3,90. Trailer origin = kingpin; front face z −0,92; tridem 7,62 / 8,93 / 10,24; rear 11,49.
//   Driver eye (research §0, [E]): x −0,6, y 2,4, z −0,3. Right window sill 1,9 m, windscreen sill 2,0 m [E].
// Right turn (research §4, [C]/[E]): front axle on R 11,5 m (outer front wheel ≈ 12,5 m); tractrix kinematics for both bodies.
//   The sim gives trailer inner wheels cutting ≈ 3,66 m inside the front inner wheel and max articulation ≈ 37° (XTVC: 3,6 m, 36°).
(function (G) {
  const S = [0, 8, 17, 26, 34, 44, 53, 63, 73];
  const NS = 8, DUR = S[NS];
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  // ---------------- geometry ----------------
  const TR = {
    W: 2.5, front: 1.5, cabRear: 0.75, L1: 3.9, L2: 8.93, kpFront: 0.92, rear: 11.49, RW: 0.535,
    drive: [3.225, 4.575], tridem: [7.62, 8.93, 10.24], eye: [-0.6, 2.4, -0.3], sillR: 1.9, sillF: 2.0,
    // mirror heads (tractor local): main (II), wide-angle (IV), kerb (V, right), front (VI)
    mII: [1.66, 2.5, -1.18], mIV: [1.66, 2.0, -1.18], mV: [1.12, 3.32, -1.36], mVI: [0.85, 3.22, -1.86],
  };
  const JN = { W: 10.5, RC: 6, stopZ: 12.95, xT: 8.1, z0: 14, sideW: 5 };
  const RIDER_WRONG = [10.2, 13.6];          // waiting beside the passenger door
  const RIDER_RIGHT = [6.9, 30.5];           // behind the trailer, shifted left

  // ---------------- right-turn kinematics (front axle path s → poses) ----------------
  const R1 = 11.5, ZS = JN.z0;
  function pathP(s) {
    const arc = R1 * Math.PI / 2;
    if (s < 0) return [JN.xT, JN.z0 - s, 0];
    if (s < arc) { const th = s / R1; return [JN.xT + R1 - R1 * Math.cos(th), ZS - R1 * Math.sin(th), th]; }
    return [JN.xT + R1 + (s - arc), ZS - R1, Math.PI / 2];
  }
  const DS = 0.02, NSIM = Math.round(90 / DS) + 1;
  const SIM = new Float64Array(NSIM * 8);   // px pz kx kz tx tz rollTractor rollTrailer
  {
    let p0 = pathP(0), K = [JN.xT, JN.z0 + TR.L1], Tt = [JN.xT, JN.z0 + TR.L1 + TR.L2], rt = 0;
    for (let i = 0; i < NSIM; i++) {
      const s = i * DS, p = pathP(s);
      let ux = p[0] - K[0], uz = p[1] - K[1], l = Math.hypot(ux, uz); ux /= l; uz /= l;
      const m = (p[0] - p0[0]) * ux + (p[1] - p0[1]) * uz, K0 = [K[0], K[1]];
      K = [K[0] + m * ux, K[1] + m * uz];
      { const dx = K[0] - p[0], dz = K[1] - p[1], ll = Math.hypot(dx, dz); K = [p[0] + dx / ll * TR.L1, p[1] + dz / ll * TR.L1]; }
      let vx = K[0] - Tt[0], vz = K[1] - Tt[1]; l = Math.hypot(vx, vz); vx /= l; vz /= l;
      const m2 = (K[0] - K0[0]) * vx + (K[1] - K0[1]) * vz; Tt = [Tt[0] + m2 * vx, Tt[1] + m2 * vz];
      { const dx = Tt[0] - K[0], dz = Tt[1] - K[1], ll = Math.hypot(dx, dz); Tt = [K[0] + dx / ll * TR.L2, K[1] + dz / ll * TR.L2]; }
      rt += Math.max(0, m2);
      const o = i * 8; SIM[o] = p[0]; SIM[o + 1] = p[1]; SIM[o + 2] = K[0]; SIM[o + 3] = K[1]; SIM[o + 4] = Tt[0]; SIM[o + 5] = Tt[1]; SIM[o + 6] = s; SIM[o + 7] = rt;
      p0 = p;
    }
  }
  const head = (fx, fz) => Math.atan2(-fx, -fz);   // Three.js rotation.y for a forward vector
  // local → world for a body pose {x,z,a}
  const L2W = (b, l) => { const c = Math.cos(b.a), s = Math.sin(b.a); return [b.x + l[0] * c + l[2] * s, l[1], b.z - l[0] * s + l[2] * c]; };
  function turnPose(s) {
    const f = clamp(s / DS, 0, NSIM - 1.001), i = Math.floor(f), w = f - i, o = i * 8;
    const g = (k) => SIM[o + k] + (SIM[o + 8 + k] - SIM[o + k]) * w;
    const px = g(0), pz = g(1), kx = g(2), kz = g(3), tx = g(4), tz = g(5);
    const a1 = head(px - kx, pz - kz), a2 = head(kx - tx, kz - tz);
    // steer angle (front wheels): bicycle model on the current path curvature, eased in/out
    const arc = R1 * Math.PI / 2, on = sm(clamp(s / 1.5)) * (1 - sm(clamp((s - arc + 1.0) / 2.5)));
    return { tr: { x: px, z: pz, a: a1 }, tl: { x: kx, z: kz, a: a2 }, steer: -Math.atan(TR.L1 / R1) * on, roll1: g(6), roll2: g(7), art: (a1 - a2) * 180 / Math.PI };
  }
  // inner (right-hand) wheel tracks: front inner wheel and rear-most trailer inner wheel (for the crescent and the hero dimension)
  const innerFront = (s) => { const p = turnPose(s); return L2W(p.tr, [1.02, 0, 0]); };
  const innerTrail = (s, k = 2) => { const p = turnPose(s); return L2W(p.tl, [1.1, 0, TR.tridem[k]]); };

  // moment for the comparison: rear-most trailer inner wheel passes the waiting rider's spot (its Z), on the turn path
  let S_M = 0; for (let s = 0; s < 40; s += 0.01) { const w = innerTrail(s, 2); if (w[2] <= RIDER_WRONG[1]) { S_M = s; break; } }
  // first contact: any part of the truck within 0.35 m of the waiting rider (0,7 × 1,9 m) → the rider must climb the kerb before this
  function truckRects(p) {
    return [[p.tr, -1.25, 1.25, -1.5, 5.3], [p.tl, -1.25, 1.25, -0.92, 11.49]];
  }
  function gapToRider(p, rx, rz) {
    let g = 1e9;
    for (const [b, x0, x1, z0, z1] of truckRects(p)) {
      for (let u = 0; u <= 1.0001; u += 0.05) for (const [lx, lz] of [[x1, lerp(z0, z1, u)], [lerp(x0, x1, u), z1], [lerp(x0, x1, u), z0]]) {
        const q = L2W(b, [lx, 0, lz]); const dx = Math.max(Math.abs(q[0] - rx) - 0.35, 0), dz = Math.max(Math.abs(q[2] - rz) - 0.95, 0); g = Math.min(g, Math.hypot(dx, dz));
      }
    }
    return g;
  }
  let S_C = 0; for (let s = 0; s < 40; s += 0.05) { if (gapToRider(turnPose(s), RIDER_WRONG[0], RIDER_WRONG[1]) < 0.35) { S_C = s; break; } }

  // ---------------- events ----------------
  const T = {
    title1: 0.3, light1: 1.4, stop1: 5.0, you1: 5.4,
    drv2: 8.0, sill2: 9.0, you2: 9.9, sec2: 12.6, hero2: 13.4, ray2: 13.0,
    z3: [18.0, 19.5, 21.0, 22.5], hero3: 23.2,
    drv4: 26.0, ride4: [26.5, 29.0], out4: 29.6, hero4: 30.4, mir4: 31.0, leave4: [32.2, 33.8],
    hero5: 35.0, ride5: [35.4, 41.4], you5: 36.2,
    stop6: [44.0, 45.6], no6: 45.9, hero6: 46.6, shift6: [48.2, 50.0], yes6: 50.1,
    hiss7: 54.2, go7: 54.4, holdA7: 57.0, holdB7: 59.8, hero7: 56.6,
    pass8: 63.0, hero8: 64.4, mir8: [65.6, 68.4], merge8: [66.9, 68.3], card8: 68.8,
  };
  // scene 7: on-screen front-axle distance s(t) (×2 time-lapse): stand → roll → slow hold at the moment → continue
  function hermite(t, t0, t1, s0, s1, v0, v1) { const h = t1 - t0, u = clamp((t - t0) / h), h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u, h11 = u ** 3 - u * u; return h00 * s0 + h10 * h * v0 + h01 * s1 + h11 * h * v1; }
  const HOLD_V = 0.22, SA = S_M - HOLD_V * (T.holdB7 - T.holdA7) * 0.55;
  function s7(t) {
    if (t < T.go7) return 0;
    if (t < T.holdA7) return hermite(t, T.go7, T.holdA7, 0, SA, 0, HOLD_V);
    if (t < T.holdB7) return SA + HOLD_V * (t - T.holdA7);
    const sB = SA + HOLD_V * (T.holdB7 - T.holdA7);
    return hermite(t, T.holdB7, S[7], sB, 46, HOLD_V, 10);
  }
  // when does the waiting rider climb the kerb (before the truck reaches the rider)?
  const tOfS7 = (s) => { for (let t = T.go7; t < S[7]; t += 0.005) if (s7(t) >= s) return t; return S[7]; };
  const T_ESC = tOfS7(Math.max(0.3, S_C - 1.6));

  // ---------------- indicator (right, 1,5 Hz, on half the period) ----------------
  const blinkOn = (t) => scene(t) <= 7 && ((t * 1.5) % 1) < 0.5;

  // ---------------- truck pose per t ----------------
  const V8T = 25 / 3.6, V8R = 50 / 3.6, X8 = 40;     // scene 8: truck 25 km/h, rider 50 km/h (relative to the truck ≈ 25 km/h)
  function truck(t) {
    const sc = scene(t);
    if (sc === 7) { const s = s7(t), p = turnPose(s); return { ...p, s, blink: blinkOn(t) && s < 30 }; }
    if (sc === 8) {
      const x = X8 + V8T * (t - S[7]), z = 8.75, a = -Math.PI / 2;
      return { tr: { x, z, a }, tl: { x: x - TR.L1, z, a }, steer: 0, roll1: 46 + V8T * (t - S[7]), roll2: 40 + V8T * (t - S[7]), art: 0, blink: false };
    }
    const p = turnPose(0); return { ...p, s: 0, blink: blinkOn(t) };
  }

  // ---------------- rider pose per t (the orange rider = "you") ----------------
  // {x, z, a (rotation.y), y (kerb), v (m/s), foot (0 ridden … 1 left foot on the ground), dist (wheel roll, m)}
  const bez = (P, u) => { const v = 1 - u; return [v * v * v * P[0][0] + 3 * v * v * u * P[1][0] + 3 * v * u * u * P[2][0] + u * u * u * P[3][0], v * v * v * P[0][1] + 3 * v * v * u * P[1][1] + 3 * v * u * u * P[2][1] + u * u * u * P[3][1]]; };
  const bezD = (P, u) => { const v = 1 - u; return [3 * v * v * (P[1][0] - P[0][0]) + 6 * v * u * (P[2][0] - P[1][0]) + 3 * u * u * (P[3][0] - P[2][0]), 3 * v * v * (P[1][1] - P[0][1]) + 6 * v * u * (P[2][1] - P[1][1]) + 3 * u * u * (P[3][1] - P[2][1])]; };
  const P4 = [[10.2, 13.6], [10.2, 11.0], [9.9, 11.25], [8.7, 11.25]];
  const P4B = [[8.7, 11.25], [7.7, 11.25], [6.6, 11.1], [5.5, 10.9]];
  const P6 = [[8.1, 37.6], [8.1, 36.6], [6.6, 37.4], [6.6, 36.4]];
  const P7E = [[10.2, 13.6], [10.25, 13.0], [11.1, 13.2], [11.85, 13.25]];
  function ease(t, a, b) { return sm(seg(t, a, b)); }
  function along(P, u, v) { const p = bez(P, u), d = bezD(P, u); return { x: p[0], z: p[1], a: head(d[0], d[1]), v }; }
  const footAfter = (t, t0, d = 0.5) => sm(seg(t, t0, t0 + d));
  const footBefore = (t, t1, d = 0.5) => 1 - sm(seg(t, t1 - d, t1));
  function rider(t) {
    const sc = scene(t);
    if (sc === 1) {
      const u = clamp(t / T.stop1), z = RIDER_WRONG[1] + 14.4 * (1 - u) * (1 - u), v = 2 * 14.4 / T.stop1 * (1 - u);
      return { x: RIDER_WRONG[0], z, a: 0, y: 0, v, foot: footAfter(t, T.stop1 - 0.35), dist: 14.4 - (z - RIDER_WRONG[1]) };
    }
    if (sc === 2 || sc === 3) return { x: RIDER_WRONG[0], z: RIDER_WRONG[1], a: 0, y: 0, v: 0, foot: 1, dist: 14.4 };
    if (sc === 4) {
      if (t < T.leave4[0]) { const u = ease(t, T.ride4[0], T.ride4[1]); const r = along(P4, u, t > T.ride4[0] && t < T.ride4[1] ? 1.6 : 0); return { ...r, y: 0, foot: Math.min(footBefore(t, T.ride4[0] + 0.3), 1) * (t < T.ride4[1] - 0.3 ? 1 : 0) + footAfter(t, T.ride4[1] - 0.3), dist: 14.4 + 3.4 * u }; }
      const u = ease(t, T.leave4[0], T.leave4[1]), r = along(P4B, u, t < T.leave4[1] ? 2.6 : 0); return { ...r, y: 0, foot: footBefore(t, T.leave4[0] + 0.3) + footAfter(t, T.leave4[1] - 0.2), dist: 17.8 + 4.3 * u };
    }
    if (sc === 5) {
      const u = ease(t, T.ride5[0], T.ride5[1]); const z = lerp(31.0, 21.5, u);
      return { x: RIDER_WRONG[0], z, a: 0, y: 0, v: t > T.ride5[0] && t < T.ride5[1] ? 1.9 : 0, foot: footBefore(t, T.ride5[0] + 0.3) + footAfter(t, T.ride5[1] - 0.3), dist: 31 - z };
    }
    if (sc === 6) {
      if (t < T.shift6[0]) { const u = clamp((t - S[5]) / (T.stop6[1] - S[5])), z = 37.6 + 7 * (1 - u) * (1 - u); return { x: 8.1, z, a: 0, y: 0, v: 14 / 1.6 * (1 - u) * 0.5, foot: footAfter(t, T.stop6[1] - 0.3), dist: 7 - (z - 37.6) }; }
      const u = ease(t, T.shift6[0], T.shift6[1]); const r = along(P6, u, t < T.shift6[1] ? 1.2 : 0);
      return { ...r, a: lerp(r.a, 0, 0), y: 0, foot: footBefore(t, T.shift6[0] + 0.3) + footAfter(t, T.shift6[1] - 0.3), dist: 7 + 2 * u };
    }
    if (sc === 8) {
      const dt = t - S[7], x = X8 - TR.L1 - TR.rear - 2.5 + V8R * dt, u = ease(t, T.merge8[0], T.merge8[1]);
      return { x, z: lerp(4.6, 8.75, u), a: -Math.PI / 2 - 0.22 * Math.sin(Math.PI * u) * (u > 0 ? 1 : 0) * 0.6, y: 0, v: V8R, foot: 0, dist: V8R * dt };
    }
    return riderWrong(t);
  }
  // scene 7, ✗ panel: waits beside the passenger door, then is squeezed up onto the kerb before the truck sweeps the spot
  function riderWrong(t) {
    const u = ease(t, T_ESC, T_ESC + 1.1), r = along(P7E, u, u > 0 && u < 1 ? 1.4 : 0);
    const kerbX = 16.5 - Math.sqrt(Math.max(0, 36 - (r.z - 16.5) ** 2)), y = r.x > kerbX - 0.1 ? 0.15 * clamp((r.x - (kerbX - 0.1)) / 0.4) : 0;
    return { ...r, y, foot: footBefore(t, T_ESC + 0.25) * 1 + footAfter(t, T_ESC + 0.9), dist: 3 * u };
  }
  // scene 7, ✓ panel: waits behind the trailer, shifted left; sets off when the trailer has cleared the lane
  function riderRight(t) {
    const go = ease(t, 60.6, 63.0), z = RIDER_RIGHT[1] - 6 * go * go;
    return { x: RIDER_RIGHT[0], z, a: 0, y: 0, v: go > 0 && go < 1 ? 3 : 0, foot: footBefore(t, 60.9), dist: 6 * go * go };
  }

  // ---------------- cameras ----------------
  // {pos, tgt, up, fov (vertical, deg), vp: [x, y, w, h] (CSS px, top-left)}
  const FULL = [0, 0, 1080, 1920];
  const V3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const TR0 = { x: JN.xT, z: JN.z0, a: 0 };
  const EYE0 = L2W(TR0, TR.eye);
  const PANEL7 = [[0, 548, 1080, 470], [0, 1030, 1080, 470]];
  const STRIP5 = [90, 540, 900, 200], FRAME5 = [150, 900, 780, 570];
  const MIR8 = [600, 560, 280, 280];
  // mirror camera (wide-angle IV, right side) from the tractor pose
  function mirrorCam5() {
    const p = L2W(TR0, TR.mIV), d = [0.10, -0.26, 1];
    return { pos: p, tgt: add(p, d), up: [0, 1, 0], fov: 40, vp: FRAME5, flip: true };
  }
  function cams(t) {
    const sc = scene(t), r = rider(t);
    if (sc === 1) {
      const back = 1.6 * sm(seg(t, T.stop1, S[1])), lift = 0.9 * sm(seg(t, T.stop1 - 2.5, S[1]));
      return { main: { pos: [r.x + 1.1, 1.9 + lift, r.z + 7.2 + back], tgt: [9.4, 2.0 - 0.9 * sm(seg(t, T.stop1 - 2.5, S[1])), 9.5], up: [0, 1, 0], fov: 56, vp: FULL } };
    }
    if (sc === 2) {
      if (t < T.sec2) { const u = seg(t, S[1], T.sec2); return { main: { pos: EYE0, tgt: add(EYE0, [1, lerp(-0.42, -0.5, u), lerp(-0.05, 0.02, u)]), up: [0, 1, 0], fov: 70, vp: FULL }, drv: true }; }
      const u = seg(t, T.sec2, S[2]);
      return { main: { pos: [lerp(8.65, 8.55, u), 2.0, lerp(-13, -11.6, u)], tgt: [8.6, 1.55, 13.7], up: [0, 1, 0], fov: 17, vp: FULL }, section: true };
    }
    if (sc === 3) {
      const ph = lerp(-12, 10, seg(t, S[2], S[3])) * Math.PI / 180, c = [8.9, 0, 21.0], D = 14, H = 46;
      return { main: { pos: [c[0] + Math.sin(ph) * D, H, c[2] + Math.cos(ph) * D], tgt: [c[0], 0, c[2] - 1.5], up: [0, 1, 0], fov: 44, vp: FULL }, diagram: true };
    }
    if (sc === 4) {
      if (t < T.out4) { const u = seg(t, S[3], T.out4); return { main: { pos: EYE0, tgt: add(EYE0, [lerp(0.36, 0.42, u), -0.36, -1]), up: [0, 1, 0], fov: 70, vp: FULL }, drv: true }; }
      const u = sm(seg(t, T.out4, S[4]));
      return { main: { pos: V3([16.0, 6.8, 3.2], [15.2, 6.2, 4.2], u), tgt: [6.6, 0.4, 11.9], up: [0, 1, 0], fov: 50, vp: FULL }, diagram: true };
    }
    if (sc === 5) {
      const u = seg(t, S[4], S[5]);
      return { main: { pos: EYE0, tgt: add(EYE0, [1, lerp(-0.02, -0.08, u), lerp(-0.22, 0.2, u)]), up: [0, 1, 0], fov: 62, vp: FULL }, drv: true, dim: 0.35,
        strip: { pos: [9.9, 70, lerp(21.6, 21.2, u)], tgt: [9.9, 0, lerp(21.6, 21.2, u)], up: [-1, 0, 0], fov: 6.0, vp: STRIP5 }, mirror: mirrorCam5() };
    }
    if (sc === 6) {
      const e = [r.x - 0.02 * Math.sin(r.a), 1.46 + 0.0, r.z - 0.05 - 1.1 * sm(seg(t, T.shift6[1] + 0.2, S[6]))];  // slow creep toward the trailer after the mirror check
      return { main: { pos: e, tgt: [lerp(r.x, 7.4, 0.5), 2.3, r.z - 22], up: [0, 1, 0], fov: 52, vp: FULL } };
    }
    if (sc === 7) {
      const z = 1.15 + 0.07 * sm(seg(t, T.holdA7 - 0.6, T.holdB7 + 0.4)) + 0.09 * seg(t, T.holdB7 + 0.4, S[7]), c = [12.2, 0, 20.8], H = 42 / z;
      return { panels: PANEL7.map((vp) => ({ pos: [c[0], H, c[2]], tgt: [c[0], 0, c[2]], up: [1, 0, 0], fov: 22.5, vp })), diagram: true };
    }
    // scene 8: chase camera behind-left of the rider; then the card
    const cp = [r.x - 8.5, 3.4, r.z - 3.6], tg = [r.x + 9, 0.5, r.z + 3.4];
    const mp = L2W({ x: r.x, z: r.z, a: r.a }, [0.33, 1.27, -0.52]);
    return { main: { pos: cp, tgt: tg, up: [0, 1, 0], fov: 50, vp: FULL },
      mirror: { pos: mp, tgt: add(mp, [-1, -0.05, 0.16]), up: [0, 1, 0], fov: 30, vp: MIR8, flip: true, round: true } };
  }
  // world → screen through a camera {pos,tgt,up,fov,vp}; returns [x, y, depth] (depth ≤ 0 = behind)
  function project(c, p) {
    const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos);
    const xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360);
    const sx = (c.flip ? -1 : 1) * xc / zc * k;
    return [c.vp[0] + c.vp[2] / 2 + sx, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc];
  }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

  // ---------------- blind zones (tractor local, ground polygons [x, z]) — illustration (research §2b) ----------------
  const ZONES = [
    [[-1.25, -1.5], [-1.25, -3.4], [0.3, -3.55], [1.6, -4.1], [2.9, -3.6], [3.4, -2.4], [3.4, -1.5]],                 // 1 front (≈2 m, more on the right)
    [[1.3, -1.5], [3.4, -1.5], [4.3, -0.4], [4.4, 3.0], [4.2, 6.5], [3.0, 8.5], [1.3, 9.0]],                         // 2 right (passenger) — largest
    [[-1.25, 15.4], [1.25, 15.4], [0.95, 22], [0.5, 30], [0, 38], [-0.5, 30], [-0.95, 22]],                          // 3 behind (wedge)
    [[-1.3, 0.8], [-1.3, 7.0], [-2.4, 6.2], [-3.3, 3.2], [-3.1, 1.4]],                                               // 4 left, behind the driver's mirror
  ];
  const ZONE_LBL = [[0.9, -2.7], [2.9, 3.0], [0, 18.2], [-2.3, 3.4]];
  // front-mirror (class VI) field on the ground, R46: 2 m deep, from the left side to 2 m beyond the right side
  const MIRVI = [[-1.25, -1.5], [-1.25, -3.5], [1.25, -3.5], [2.4, -3.1], [3.1, -2.4], [3.25, -1.5]];

  G.DM = { DUR, S, NS, T, TR, JN, scene, clamp, lerp, seg, sm, hermite, L2W, head, turnPose, innerFront, innerTrail, S_M, S_C, T_ESC, s7, tOfS7,
    truck, rider, riderWrong, riderRight, blinkOn, cams, project, ZONES, ZONE_LBL, MIRVI, RIDER_WRONG, RIDER_RIGHT, EYE0, TR0,
    PANEL7, STRIP5, FRAME5, MIR8, V8T, V8R, X8 };
})(typeof window !== 'undefined' ? window : globalThis);
