// Shared clock for "Vì sao xe đầu kéo bị gập?" (picture + sound). Pure functions of t (s), no randomness.
// Rig (research.md §0): tractor 6×4 (steer 0 · drive −3,225 / −4,575 m · kingpin −3,90 m) + THACO 3-axle skeletal semitrailer
//   (kingpin → axles 7,62 / 8,93 / 10,24 m; front face +0,92, rear −11,49 m), empty. Tyre Ø ≈1,07 m (12R22.5).
// Scenes (s): 1 outside, downhill in the rain, 60 km/h, real speed 0–8 · 2 zoom to the drive axles + kingpin: ≈6 t vs 18 t 8–16
//   3 exhaust brake: braking force ≈ grip → the drive wheels lock (slow ×4) 16–25 · 4 top view: the trailer pushes the kingpin, ≈1 s 25–34
//   5 the tractor turns about the kingpin, ≈25° 34–43 · 6 90°: across both lanes, trailer still pushing 43–52
//   7 ✗ keep braking (90°) vs ✓ release (wheels roll, ≈0°), held 52–62 · 8 outside: brake off, 60 → 40 km/h, end card 62–74.
// Jackknife model (research.md §2c, [E] simple 2-body sim, illustration only): articulation φ(τ) through the sim's points
//   (5° at 1,3 s, 15° at 1,7 s, 30° at 2,0 s, 90° at 2,9 s after the drive axle locks); released at τ = 1,0 s → straightens.
(function (G) {
  const S = [0, 8, 16, 25, 34, 43, 52, 62, 74];
  const NS = 8, DUR = S[NS];
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const hash = (i) => { let x = Math.imul((i | 0) ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };

  // ---------------- geometry (m) ----------------
  const L1 = 3.90, L2 = 8.93, RW = 0.535;                         // steer → kingpin, kingpin → tridem centre, tyre radius
  const V60 = 60 / 3.6, V40 = 40 / 3.6;

  const T = {
    lab1: 2.6, hero1: 4.0,
    zoom2: [8.2, 10.2], lab2a: 10.4, lab2b: 11.0, hero2: 11.6, ghost2: 12.4,
    eb3: 16.8, bar3: [16.9, 18.6], hero3: 18.9, lock3: [20.0, 20.7], lab3: 20.9,
    lab4a: 25.8, push4: 26.6, lab4b: 27.4, hero4: 29.0,
    lab5: 34.6, hero5: 36.2,
    clank6: 45.4, hero6: 45.6, car6: [43.4, 47.6], lab6: 46.6,
    pA7: 52.3, pB7: 52.6, run7: [52.9, 57.4], hero7: 57.2,
    off8: 62.6, slow8: [63.6, 66.6], hero8: 64.2, lab8: 65.2, card8: 68.4,
  };

  // ---------------- side view (scenes 1–3, 8): play rate, speed, road distance, wheel roll ----------------
  const rate = (t) => { const s = scene(t); if (s === 1 || s >= 8) return 1; if (s === 2) return lerp(1, 0.25, sm(seg(t, T.zoom2[0], T.zoom2[1]))); return 0.25; };
  const vel = (t) => (scene(t) >= 8 ? lerp(V60, V40, sm(seg(t, T.slow8[0], T.slow8[1]))) : V60);
  const lockF = (t) => (scene(t) === 3 ? 1 - sm(seg(t, T.lock3[0], T.lock3[1])) : scene(t) >= 4 && scene(t) < 8 ? 0 : 1);
  const DT = 0.002, NT = Math.ceil(DUR / DT) + 2, DS = new Float64Array(NT), DR = new Float64Array(NT);
  { let d = 0, r = 0; for (let i = 0; i < NT; i++) { const t = i * DT, v = vel(t) * rate(t); DS[i] = d; DR[i] = r; d += v * DT; r += v * lockF(t) * DT; } }
  const at = (A, t) => { const x = clamp(t, 0, DUR) / DT, i = Math.min(NT - 2, Math.floor(x)); return A[i] + (A[i + 1] - A[i]) * (x - i); };
  const dist = (t) => at(DS, t);                                 // road distance shown (m)
  const driveRoll = (t) => at(DR, t);                            // drive-wheel roll distance (stops when locked)
  const omega = (t) => vel(t) * rate(t) / RW;                    // rolling wheels (rad/s on screen)

  // ---------------- jackknife (top view): τ = sim time (s) since the drive axle locked ----------------
  const PX = [0, 0.5, 1.0, 1.3, 1.7, 2.0, 2.5, 2.9], PY = [0, 0.6, 2.5, 5, 15, 30, 60, 90];
  const MS = (() => {                                            // Fritsch–Carlson monotone slopes
    const n = PX.length, d = [], m = new Array(n).fill(0);
    for (let i = 0; i < n - 1; i++) d.push((PY[i + 1] - PY[i]) / (PX[i + 1] - PX[i]));
    m[0] = d[0]; m[n - 1] = d[n - 2];
    for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
    for (let i = 0; i < n - 1; i++) { if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; } const a = m[i] / d[i], b = m[i + 1] / d[i], h = a * a + b * b; if (h > 9) { const k = 3 / Math.sqrt(h); m[i] = k * a * d[i]; m[i + 1] = k * b * d[i]; } }
    return m;
  })();
  function phi(tau) {
    if (tau <= 0) return 0; if (tau >= 2.9) return 90;
    let i = 0; while (tau > PX[i + 1]) i++;
    const h = PX[i + 1] - PX[i], u = (tau - PX[i]) / h, h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u, h11 = u ** 3 - u * u;
    return h00 * PY[i] + h10 * h * MS[i] + h01 * PY[i + 1] + h11 * h * MS[i + 1];
  }
  const TREL = 1.2;                                              // ✓ variant: brake released 1,2 s after the lock (≈4°, research §2c: still straightens)
  const phiR = (tau) => (tau <= TREL ? phi(tau) : phi(TREL) * Math.exp(-(tau - TREL) / 0.45));
  const V = (tau) => (tau < 0 ? V60 : tau < 2.9 ? V60 - 2.5 * tau : tau < 5.5 ? (V60 - 7.25) * Math.pow(1 - (tau - 2.9) / 2.6, 1.6) : 0);
  const VR = (tau) => (tau < 0 ? V60 : tau < TREL ? V60 - 2.5 * tau : Math.max(0, V60 - 2.5 * TREL - 0.8 * (tau - TREL)));
  // poses: T = tridem centre (rolls along the trailer heading ψ), K = kingpin, P = steer-axle centre; headings from +y, clockwise +
  const TA = -1, TB = 7, TSTEP = 0.005, NTAU = Math.round((TB - TA) / TSTEP) + 1;
  const POSE = { A: new Float64Array(NTAU * 2), B: new Float64Array(NTAU * 2) };
  for (const vk of ['A', 'B']) {
    let x = 0, y = 0; const ph = vk === 'A' ? phi : phiR, vv = vk === 'A' ? V : VR;
    for (let i = 0; i < NTAU; i++) {
      const tau = TA + i * TSTEP; POSE[vk][2 * i] = x; POSE[vk][2 * i + 1] = y;
      const sub = 10; for (let j = 0; j < sub; j++) { const tt = tau + j * TSTEP / sub, ps = 0.03 * ph(tt) * Math.PI / 180, v = vv(tt); x += v * Math.sin(ps) * TSTEP / sub; y += v * Math.cos(ps) * TSTEP / sub; }
    }
  }
  function pose(tau, vk = 'A') {
    const f = clamp((tau - TA) / TSTEP, 0, NTAU - 1.001), i = Math.floor(f), w = f - i, A = POSE[vk];
    const Tp = [A[2 * i] + (A[2 * i + 2] - A[2 * i]) * w, A[2 * i + 1] + (A[2 * i + 3] - A[2 * i + 1]) * w];
    const fdeg = vk === 'A' ? phi(tau) : phiR(tau), psi = 0.03 * fdeg * Math.PI / 180, th = psi - fdeg * Math.PI / 180;
    const v = [Math.sin(psi), Math.cos(psi)], u = [Math.sin(th), Math.cos(th)];
    const K = [Tp[0] + L2 * v[0], Tp[1] + L2 * v[1]], P = [K[0] + L1 * u[0], K[1] + L1 * u[1]];
    return { tau, phi: fdeg, psi, th, u, v, T: Tp, K, P, locked: vk === 'A' ? tau >= 0 : tau >= 0 && tau < TREL };
  }
  // τ(t) for the jackknife scenes 4–6 (one continuous run) and for the comparison (scene 7)
  function tau456(t) {
    const s = scene(t);
    if (s <= 4) return lerp(0, 1.3, seg(t, S[3], S[4]));
    if (s === 5) return lerp(1.3, 2.5, seg(t, S[4], S[5]));
    if (t < T.clank6) return lerp(2.5, 2.9, seg(t, S[5], T.clank6));
    return lerp(2.9, 5.6, seg(t, T.clank6, S[6]));
  }
  const tau7 = (t) => (t < T.run7[0] ? 0.3 : t < T.run7[1] ? lerp(0.3, 3.0, seg(t, T.run7[0], T.run7[1])) : lerp(3.0, 5.2, seg(t, T.run7[1], S[7])));
  const tOfTau7 = (tau) => lerp(T.run7[0], T.run7[1], (tau - 0.3) / 2.7);
  const REL7 = tOfTau7(TREL);
  const tOfTau456 = (tau) => { for (let t = S[3]; t < S[6]; t += 0.001) if (tau456(t) >= tau) return t; return S[6]; };
  const T25 = tOfTau456(1.87), T1S = tOfTau456(1.0);

  function speedLabel(t) {
    const s = scene(t);
    if (s === 1 || s >= 8) return 'tốc độ thật';
    if (s === 2) return t < T.zoom2[0] + 0.6 ? 'tốc độ thật' : 'chậm lại ×4';
    if (s === 3) return 'chậm lại ×4';
    if (s === 7) return 'minh hoạ';
    return 'chậm lại · minh hoạ';
  }
  // rain drops (screen space): one list for picture and sound
  const DROPS = []; for (let t = 0.07, i = 0; t < DUR; t += 0.09 + 0.12 * hash(i * 3 + 1), i++) DROPS.push([t, hash(i * 5 + 2)]);

  G.JK = { DUR, S, NS, T, scene, clamp, lerp, seg, sm, hash, L1, L2, RW, V60, V40, rate, vel, lockF, dist, driveRoll, omega,
    phi, phiR, TREL, V, VR, pose, tau456, tau7, REL7, T25, T1S, speedLabel, DROPS };
})(typeof window !== 'undefined' ? window : globalThis);
