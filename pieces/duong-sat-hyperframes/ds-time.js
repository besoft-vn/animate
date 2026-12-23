// Shared clock for "Băng qua đường sắt khi tàu tới" (picture + overlay + sound). Pure functions of t (s), no randomness.
// World (Three.js, metres): Y up. The road runs along Z (north = −Z), the single metre-gauge track runs along X (train moves +X,
//   i.e. it comes from the rider's LEFT when the rider rides north). Level crossing at the origin. Vietnam drives on the right:
//   a northbound rider uses the lane x ∈ [0; 3,5].
// Heights: grass y 0; road surface, crossing panels and rail tops all at ROADY = 0,19 m (research §5).
// Crossing (research §2, TT 25/2018 + QCVN 104:2025 draft): half barrier arm on the right of each approach, pivot 6,6 m from the
//   outermost rail edge (z ±7,1), arm 1,1 m high; stop line 3 m before the arm (z ±10,1); red lamps alternate 50 times/min;
//   arm moves in 8 s (≤ 12 s); arm fully down ≥ 40 s before the train.
// Train (research §3): D19E-like Co'Co' diesel locomotive 16,89 × 2,9 × 3,9 m + 3 coaches (≈ 20,3 m over couplers [E]),
//   ≈ 78 m. Speed 60 km/h [E, illustration] = 16,67 m/s in every scene. Emergency deceleration 0,6 m/s² [E] after 3 s [E].
(function (G) {
  const S = [0, 9, 18, 28, 38, 49, 62.5, 73, 79];
  const NS = 8, DUR = S[NS];
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  const ROADY = 0.19, V = 60 / 3.6, DEC = 0.6, REACT = 3.0;
  const X = {
    gauge: 1.0, railC: 0.53, railOut: 0.565,            // rail centre lines z = ±0,53; outer edge of rail foot ≈ ±0,565
    armZ: 7.1, armLen: 3.9, armH: 1.1, postX: 4.15,       // barrier pivot (z ±7,1 ↔ 6,5 m beyond the outer rail edge), arm 3,9 m
    stopZ: 10.1, sigX: 4.75, sigZ: 7.75, roadHW: 3.5,
    LOCO: 16.89, COACH: 20.3, NCOACH: 3,
  };
  X.TRAIN = X.LOCO + X.NCOACH * X.COACH;
  const RIDE_X = 1.9, STOP_Z = X.stopZ + 0.95;            // bike origin (between the wheels) so the front tyre sits on the stop line

  // ---------------- events ----------------
  const T = {
    title1: 0.3, arm1: [1.0, 9.0], stop1: 6.0, look1: [4.6, 7.0], train1: 6.5,
    bar2: 10.0, hero2: 11.4,
    hero3: 19.6, mk3: 18.6, sub3: 22.5,
    brake4: 29.0, hero4: 31.0, bike4: 30.2, stop4: 0,      // stop4 computed below
    go5: 39.0, stuck5: 41.5, horn5: 41.8, brake5: 43.0, hit5: 45.6, x5: 45.85, unx5: 48.4,
    pass6: 51.0, hero6: 50.0, rise6: [56.3, 61.3], go6: 61.5, ok6: 61.6,
    off7: 63.4, run7: [64.1, 66.6], hero7: 65.2, horn7: 66.8, brake7: 67.6, safe7: 67.0,
    card8: 73.0,
  };
  // braking-distance demo (scene 4): train at V, brake marker at x = BR4; 3 s reaction then DEC to a stop; shown ×4 after the marker
  const BR4 = 200, LAPSE4 = 4;
  const brakeDist = (tau) => { if (tau <= REACT) return V * tau; const u = Math.min(tau - REACT, V / DEC); return V * REACT + V * u - 0.5 * DEC * u * u; };
  const STOPD = brakeDist(REACT + V / DEC);                // ≈ 281 m [C]
  T.stop4 = T.brake4 + (REACT + V / DEC) / LAPSE4;
  // scene 5: train front reaches the stalled bike at hit5 (front at x = −1,6), braking from brake5
  const XHIT5 = -1.6;
  const d5 = (T.hit5 - T.brake5) * V - 0.5 * DEC * (T.hit5 - T.brake5) ** 2, X5B = XHIT5 - d5;
  // scene 7: train from −190 m; the driver sees the person on the track, horns and brakes at brake7 — still ≈ 13 m/s at the cut, it cannot stop before the bike
  const X7 = -190;

  // train state {x: front (coupler face) position, v, brake (0..1), dist (wheel roll), visible}
  function train(t) {
    const sc = scene(t);
    if (sc <= 2) { const x = -890 + V * t; return { x, v: V, brake: 0, dist: x }; }
    if (sc === 3) { const x = -180 + V * (t - S[2]); return { x, v: V, brake: 0, dist: x }; }
    if (sc === 4) {
      if (t < T.brake4) { const x = BR4 + V * (t - T.brake4); return { x, v: V, brake: 0, dist: x, lapse: 1 }; }
      const tau = (t - T.brake4) * LAPSE4, x = BR4 + brakeDist(tau), v = tau < REACT ? V : Math.max(0, V - DEC * (tau - REACT));
      return { x, v, brake: tau > REACT && v > 0.05 ? 1 : 0, dist: x, lapse: LAPSE4 };
    }
    if (sc === 5) {
      const tt = Math.min(t, T.hit5);
      if (tt < T.brake5) { const x = X5B - V * (T.brake5 - tt); return { x, v: V, brake: 0, dist: x }; }
      const u = tt - T.brake5, x = X5B + V * u - 0.5 * DEC * u * u; return { x, v: t < T.hit5 ? V - DEC * u : 0, brake: t < T.hit5 ? 1 : 0, dist: x, frozen: t >= T.hit5 };
    }
    if (sc === 6) { const x = V * (t - T.pass6); return { x, v: V, brake: 0, dist: x }; }
    if (sc === 7) {
      if (t < T.brake7) { const x = X7 + V * (t - S[6]); return { x, v: V, brake: 0, dist: x }; }
      const x0 = X7 + V * (T.brake7 - S[6]), u = t - T.brake7, x = x0 + V * u - 0.5 * DEC * u * u; return { x, v: V - DEC * u, brake: 1, dist: x };
    }
    return { x: -3000, v: 0, brake: 0, dist: 0, hidden: true };
  }

  // ---------------- crossing state: lamps + bell + arm angle (0 = down/closed, 1 = fully up) ----------------
  function crossing(t) {
    const sc = scene(t);
    let up = 0, on = true;
    if (sc === 1) up = 1 - sm(seg(t, T.arm1[0], T.arm1[1]));
    else if (sc === 4) { up = 1; on = false; }
    else if (sc === 6) { const tr = train(t); on = tr.x - X.TRAIN < X.roadHW + 1.0 || t < T.pass6; up = sm(seg(t, T.rise6[0], T.rise6[1])); }
    else if (sc === 8) { up = 1; on = false; }
    // two red lamps alternate 50 times per minute (each lamp 1,2 s period), arm lamps flash together with lamp A
    const ph = ((t * 50 / 60) % 1 + 1) % 1;
    return { up, on, lampA: on && ph < 0.5, lampB: on && ph >= 0.5 };
  }

  // ---------------- riders ----------------
  // {x, z, a (rotation.y), y, v, foot (0 ridden … 1 left foot down), dist (wheel roll), headYaw, jig (yaw wobble)}
  function catmull(P, u) {
    const n = P.length - 1, f = clamp(u) * n, i = Math.min(n - 1, Math.floor(f)), w = f - i;
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n, i + 2)];
    const c = (a, b, c2, d) => 0.5 * ((2 * b) + (-a + c2) * w + (2 * a - 5 * b + 4 * c2 - d) * w * w + (-a + 3 * b - 3 * c2 + d) * w * w * w);
    return [c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])];
  }
  const head = (fx, fz) => Math.atan2(-fx, -fz);
  // scene 5 path: around the barrier tip into the opposite lane, front wheel stuck between the rails
  const P5 = [[RIDE_X, 8.7], [1.5, 8.2], [0.2, 7.95], [-0.85, 7.1], [-1.15, 5.5], [-1.2, 3.2], [-1.2, 0.92]];
  const L5 = (() => { let L = 0, p = catmull(P5, 0); for (let i = 1; i <= 400; i++) { const q = catmull(P5, i / 400); L += Math.hypot(q[0] - p[0], q[1] - p[1]); p = q; } return L; })();
  const s5 = (t) => { const u = seg(t, T.go5, T.stuck5); return L5 * (u * u * (3 - 2 * u) * 0.35 + u * 0.65 * (1 - 0.0)) / (0.35 + 0.65); };
  function along5(s) { // arc length → point
    let L = 0, p = catmull(P5, 0);
    for (let i = 1; i <= 400; i++) { const q = catmull(P5, i / 400), d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L + d >= s) { const w = (s - L) / (d || 1); return { x: lerp(p[0], q[0], w), z: lerp(p[1], q[1], w), a: head(q[0] - p[0], q[1] - p[1]) }; } L += d; p = q; }
    const a = catmull(P5, 0.999), b = catmull(P5, 1); return { x: b[0], z: b[1], a: head(b[0] - a[0], b[1] - a[1]) };
  }
  const footAfter = (t, t0, d = 0.5) => sm(seg(t, t0, t0 + d));
  const footBefore = (t, t1, d = 0.5) => 1 - sm(seg(t, t1 - d, t1));
  function rider(t) {
    const sc = scene(t);
    if (sc === 1) {
      const u = clamp(t / T.stop1), z = STOP_Z + 34 * (1 - u) * (1 - u), v = 2 * 34 / T.stop1 * (1 - u);
      const yaw = 0.9 * sm(seg(t, T.look1[0] + 0.2, T.look1[1]));
      return { x: RIDE_X, z, a: 0, y: ROADY, v, foot: footAfter(t, T.stop1 - 0.35), dist: 34 - (z - STOP_Z), headYaw: yaw };
    }
    if (sc === 3) return { x: RIDE_X, z: STOP_Z, a: 0, y: ROADY, v: 0, foot: 1, dist: 0, headYaw: 1.1 };
    if (sc === 5) {
      if (t < T.go5) return { x: RIDE_X, z: 8.7, a: 0, y: ROADY, v: 0, foot: 1, dist: 0, headYaw: 0.9 * sm(seg(t, S[4] + 0.2, S[4] + 0.9)) * (1 - sm(seg(t, T.go5 - 0.5, T.go5))) };
      const s = s5(t), p = along5(s), stuck = t >= T.stuck5;
      const jig = stuck && t < T.hit5 ? 0.05 * Math.sin((t - T.stuck5) * 9.5) * sm(seg(t, T.stuck5, T.stuck5 + 0.4)) : 0;
      const yaw = stuck ? 1.15 * sm(seg(t, T.stuck5 + 0.1, T.horn5 + 0.4)) : 0;
      const tt = Math.min(t, T.stuck5), v = (s5(tt + 0.02) - s5(tt - 0.02)) / 0.04;
      return { x: p.x, z: p.z, a: p.a + jig, y: ROADY, v: stuck ? 0 : v, foot: footBefore(t, T.go5 + 0.35) + footAfter(t, T.stuck5 - 0.1, 0.35), dist: s, headYaw: yaw };
    }
    if (sc === 6) {
      const go = sm(seg(t, T.go6, S[6] + 0.8)), z = STOP_Z - 5 * go * go;
      return { x: RIDE_X, z, a: 0, y: ROADY, v: t > T.go6 ? 3 : 0, foot: footBefore(t, T.go6 + 0.3), dist: STOP_Z - z, headYaw: 0.5 * (1 - sm(seg(t, T.rise6[0], T.rise6[0] + 1.5))) };
    }
    if (sc === 7) { const k = sm(seg(t, T.off7 + 0.2, T.off7 + 0.8)); return { x: 1.7, z: 0.6, a: 0.05, y: ROADY, v: 0, foot: 1 - k, dist: 0, headYaw: 0.6, roll: -0.16 * k, stand: k > 0.01 }; }
    if (sc === 8) return { x: RIDE_X, z: -30, a: 0, y: ROADY, v: 0, foot: 0, dist: 0 };
    return { x: RIDE_X, z: STOP_Z, a: 0, y: ROADY, v: 0, foot: 1, dist: 0, headYaw: 0.2 };
  }
  // scene 7: the rider leaves the stalled bike and runs at 45° toward the side the train comes from, away from the track
  const RUN0 = [1.15, 0.75], RUN1 = [1.15 - 5.6, 0.75 + 5.6];
  function runner(t) {
    const st = sm(seg(t, T.off7, T.run7[0]));                       // dismount: stand up beside the bike
    // trapezoid speed profile: accelerate over the first 15 %, steady run, slow down over the last 15 %
    const u = seg(t, T.run7[0], T.run7[1]), A = 0.15, tr = (q) => (q < A ? q * q / (2 * A) : q < 1 - A ? A / 2 + (q - A) : 1 - A / 2 - (1 - q) ** 2 / (2 * A) + (1 - A) - (1 - A));
    const ease = tr(u) / (1 - A);
    const x = lerp(RUN0[0], RUN1[0], ease), z = lerp(RUN0[1], RUN1[1], ease);
    const running = t > T.run7[0] && t < T.run7[1];
    const a = t < T.run7[0] ? 0 : t < T.run7[1] + 0.2 ? head(RUN1[0] - RUN0[0], RUN1[1] - RUN0[1]) : lerp(head(RUN1[0] - RUN0[0], RUN1[1] - RUN0[1]), Math.PI / 2 + 0.25, sm(seg(t, T.run7[1] + 0.2, T.run7[1] + 1.2)));
    return { x, z, a, y: ROADY, stand: st, run: running ? Math.min(1, Math.min(t - T.run7[0], T.run7[1] - t) / 0.3) : 0, phase: (t - T.run7[0]) * 2.9 * Math.PI * 2 / 2, dist: ease * Math.hypot(5.6, 5.6) };
  }

  // bystanders (waiting riders): [x, z, a, jacket, helmet]
  const WAIT = [
    [0.8, STOP_Z + 0.1, 0, '#2f5f9e', '#f2f2f2'], [2.95, STOP_Z + 2.6, 0, '#3d7a4a', '#c62f2f'], [1.0, STOP_Z + 2.9, 0, '#e7e2d6', '#2a2c33'],
    [-1.9, -STOP_Z, Math.PI, '#7a3b8c', '#f4c430'], [-0.85, -STOP_Z - 2.3, Math.PI, '#b8b2a8', '#1f5fa8'],
  ];

  // ---------------- cameras ----------------
  const FULL = [0, 0, 1080, 1920];
  const V3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  function cams(t) {
    const sc = scene(t), r = rider(t);
    if (sc === 1) {
      const chaseP = [r.x + 0.5, ROADY + 3.0, r.z + 6.4], chaseT = [r.x - 0.6, ROADY - 1.4, r.z - 16];
      const b = sm(seg(t, 4.9, 6.4)), phi = (12 + 74 * sm(seg(t, T.look1[0], T.look1[1]))) * Math.PI / 180;
      const eyeP = [r.x + 0.06, ROADY + 1.68, r.z + 0.12], eyeT = [eyeP[0] - Math.sin(phi) * 40, eyeP[1] + 0.4 - 2.6 * (1 - sm(seg(t, T.look1[0], T.look1[1]))), eyeP[2] - Math.cos(phi) * 40];
      return { main: { pos: V3(chaseP, eyeP, b), tgt: V3(chaseT, eyeT, b), up: [0, 1, 0], fov: lerp(60, 54, b) - 9 * seg(t, T.look1[1] - 0.4, S[1]), vp: FULL }, eye: b > 0.55 };
    }
    if (sc === 2) { const u = seg(t, S[1], S[2]); return { main: { pos: [lerp(12.6, 11.4, u), lerp(3.5, 3.3, u), lerp(13.4, 12.6, u)], tgt: [-4, 2.2, 4], up: [0, 1, 0], fov: 50, vp: FULL } }; }
    if (sc === 3) {
      const u = sm(seg(t, S[2], S[3])), phi = lerp(86, 64, u) * Math.PI / 180, p = [RIDE_X + 0.06, ROADY + 1.55, STOP_Z + 0.12];
      return { main: { pos: p, tgt: [p[0] - Math.sin(phi) * 40, p[1] + 0.2, p[2] - Math.cos(phi) * 40], up: [0, 1, 0], fov: 56, vp: FULL }, eye: true };
    }
    if (sc === 4) { const u = seg(t, S[3], S[4]); return { main: { pos: [lerp(595, 560, u), lerp(31, 28, u), lerp(14, 21, u)], tgt: [lerp(318, 332, u), -6, -4], up: [0, 1, 0], fov: lerp(50, 47, u), vp: FULL } }; }
    if (sc === 5) {
      const w = sm(seg(t, 41.0, 43.2)), u = seg(t, S[4], 41.0), k = 0.16 * sm(seg(t, T.hit5, S[5])), q = [-1.2, 1.2, 0.92];
      const A = [lerp(12.4, 11.8, u), lerp(7.0, 6.8, u), lerp(20.4, 19.6, u)], B = [lerp(20.4, 19.6, seg(t, 43.2, S[5])), lerp(8.4, 8.1, seg(t, 43.2, S[5])), lerp(10.2, 9.8, seg(t, 43.2, S[5]))];
      const p = V3(A, B, w), tg = V3([-3.5, 0, 2.5], [-14, -1.2, 1.0], sm(seg(t, 41.2, 43.4)));
      return { main: { pos: [lerp(p[0], q[0], k), lerp(p[1], q[1], k), lerp(p[2], q[2], k)], tgt: tg, up: [0, 1, 0], fov: lerp(48, 58, w), vp: FULL } };
    }
    if (sc === 6) { const u = seg(t, S[5], S[6]); return { main: { pos: [lerp(5, 4.6, u), lerp(6, 5.7, u), lerp(22, 21, u)], tgt: [-1, 0, 0], up: [0, 1, 0], fov: 58, vp: FULL } }; }
    if (sc === 7) { const u = seg(t, S[6], S[7]); return { main: { pos: [lerp(18.6, 17.2, u), lerp(7.3, 6.8, u), lerp(5.2, 6.0, u)], tgt: [-30, -1, lerp(0.6, 1.0, u)], up: [0, 1, 0], fov: 56, vp: FULL } }; }
    const u = seg(t, S[7], DUR);
    return { main: { pos: [lerp(15, 11, u), lerp(25, 23, u), lerp(12, 14.5, u)], tgt: [-3, 0, lerp(-1, 1.5, u)], up: [0, 1, 0], fov: 56, vp: FULL } };
  }
  // world → screen through a camera {pos,tgt,up,fov,vp}; returns [x, y, depth] (depth ≤ 0 = behind)
  function project(c, p) {
    const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos);
    const xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360);
    return [c.vp[0] + c.vp[2] / 2 + xc / zc * k, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc];
  }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

  // axle positions behind the train front (for sound: rail-joint clicks, and the GL wheel placement)
  const AXLES = (() => {
    const a = [];
    for (const z of [2.4, 4.2, 6.0, 10.89, 12.69, 14.49]) a.push(z);
    for (let k = 0; k < X.NCOACH; k++) { const z0 = X.LOCO + k * X.COACH; for (const z of [2.0, 4.4, 15.9, 18.3]) a.push(z0 + z); }
    return a;
  })();

  G.DS = { DUR, S, NS, T, X, ROADY, V, DEC, REACT, BR4, LAPSE4, STOPD, XHIT5, scene, clamp, lerp, seg, sm, head, train, crossing, rider, runner, WAIT,
    RIDE_X, STOP_Z, cams, project, AXLES, RUN0, RUN1, brakeDist };
})(typeof window !== 'undefined' ? window : globalThis);
