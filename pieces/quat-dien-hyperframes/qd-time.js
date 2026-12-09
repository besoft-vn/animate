// Shared clock for the stand-fan video (picture + sound). Reference: 40 cm stand fan ≈50 W (e.g. Panasonic F-409K).
// Everything is a pure function of t (s). Numbers from research.md:
//   764–1 172 vòng/phút for speeds 1 → 3 [V retailer]; speed 2 ≈960 [E, in between] · 3 blades → blade pass 58,6 Hz [C]
//   4-pole PSC motor: synchronous 1 500 vòng/phút [C] → slip at speed 3 = 22 % [C]
//   oscillation: worm 44:1 × spur 40:12 ≈ 147:1 [V, one teardown] → shown as ≈150:1 → 7,7 s (≈8 s) per cycle at 1 172 rpm [C]; swing ≈90° [V]
//   four-bar linkage (top view, mm): pivot P0 = (0,0), crank centre C = (0,50) on the head, crank r = 18,
//   link L = 50 to the fixed neck lug A = (25,5) → swing −45,2° … +46,6° (≈90°) [C, geometry chosen to give the real swing]
// Scene map (s): 1 hook 0–5,5 · 2 parts 5,5–11 · 3 one winding 11–16,5 · 4 rotating field 16,5–23,5 · 5 rotor/slip 23,5–28,5
//   6 dead capacitor (one motor, 2 tries) 28,5–34 · 7 speeds 34–39 · 8 tuốc năng 39–46,5 · 9 outside 46,5–51 · card 51–56,5
(function (G) {
  const DUR = 56.5;
  const T = {
    s2: 5.5, s3: 11.0, s4: 16.5, s5: 23.5, s6: 28.5, s7: 34.0, s8: 39.0, s9: 46.5, card: 51.0, end: 56.5,
    f1a: 0.6, f1b: 1.3, p1: 1.6, f1c: 2.0,          // hook: finger arrives, presses key 3 (motor on at p1), leaves
    ex0: 6.0, ex1: 7.2, ex2: 9.9, ex3: 10.8,         // parts: explode / put back
    cap: 17.0,                                       // rotating field: capacitor connected (aux current starts)
    pushL: 29.7, off1: 31.0, try2: 31.9, pushR: 32.6, // dead capacitor, ONE motor: try 1 push forward (CCW) … unplug 31,0–31,9 (no current, coasts to a stop) … try 2 push backward
    k1: 34.4, k2: 35.9, k3: 37.4,                    // speeds: key 1, key 2, key 3
    cl0: 43.0, cl1: 44.1,                            // tuốc năng: knob pulled up (swing stops) … pushed down again
  };
  const RPM = [0, 764, 960, 1172], SYNC = 1500, RATIO = 150, SLOW = 125;   // SLOW: electrical scenes drawn ×125 slower (50 Hz → 0,4 Hz)
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  // ---- real blade speed (rpm)
  const keyAt = (t) => (t < T.s7 ? 3 : t < T.k1 ? 3 : t < T.k2 ? 1 : t < T.k3 ? 2 : 3);
  const TAUK = 0.55;
  function rpm(t) {
    if (t < T.p1) return 0;
    if (t < T.s2) return 1172 * (1 - Math.exp(-(t - T.p1) / 1.1));
    if (t < T.k1) return 1172;
    let r = 1172;
    const ks = [[T.k1, 1], [T.k2, 2], [T.k3, 3]];
    for (let i = 0; i < ks.length; i++) {
      const [tk, key] = ks[i], tn = i + 1 < ks.length ? ks[i + 1][0] : 1e9;
      const target = RPM[key], te = Math.min(t, tn);
      if (t < tk) break;
      r = target + (r - target) * Math.exp(-(te - tk) / TAUK);
      if (t < tn) return r;
    }
    return r;
  }
  const clutch = (t) => !(t >= T.cl0 && t < T.cl1);
  // integrated tables (deterministic): blade revolutions and crank revolutions
  const DT = 1 / 1000, NT = Math.ceil((DUR + 1) / DT) + 2, BR = new Float64Array(NT), CR = new Float64Array(NT);
  for (let i = 1; i < NT; i++) { const tm = (i - 0.5) * DT, r = rpm(tm) / 60; BR[i] = BR[i - 1] + r * DT; CR[i] = CR[i - 1] + (clutch(tm) ? r / RATIO : 0) * DT; }
  const look = (A, t) => { const x = clamp(t, 0, DUR + 0.9) / DT, i = Math.floor(x), u = x - i; return A[i] + (A[i + 1] - A[i]) * u; };
  const bladeRev = (t) => look(BR, t);
  const crankRev = (t) => look(CR, t);
  // ---- four-bar: head angle (rad, + = head turned to its left / screen right in the front view) for crank angle phi
  const FB = { C: [0, 50], r: 18, A: [25, 5], L: 50 };
  function headAngle(phi) {
    const qx = FB.r * Math.cos(phi), qy = FB.C[1] + FB.r * Math.sin(phi);
    const rho = Math.hypot(qx, qy), al = Math.atan2(qy, qx), d = Math.hypot(FB.A[0], FB.A[1]), be = Math.atan2(FB.A[1], FB.A[0]);
    return be - al + Math.acos(clamp((rho * rho + d * d - FB.L * FB.L) / (2 * rho * d), -1, 1));
  }
  const PHI0 = 5.6;                                   // crank angle at t = 0 (head near the middle, swinging out)
  const crankAngle = (t) => PHI0 + 2 * Math.PI * crankRev(t);
  const MID = (headAngle(0) + headAngle(Math.PI)) / 2;
  const theta = (t) => headAngle(crankAngle(t)) - 0.0122;   // centred: −45,9° … +45,9°
  // ---- electrical scenes (drawn ×125 slower: 50 Hz → 0,4 Hz)
  const FE = 50 / SLOW;
  const elec = (t) => 2 * Math.PI * FE * (t - T.s3);                 // electrical angle
  const capOn = (t) => t >= T.cap && t < T.s6;                        // aux current flows (scenes 4–5)
  const capA = (t) => (t < T.s4 || t >= T.s6 ? 0 : sm(seg(t, T.cap, T.cap + 0.6)));
  const iMain = (t) => Math.cos(elec(t));
  const iAux = (t) => capA(t) * Math.cos(elec(t) + Math.PI / 2);     // leads the main current by 90°
  // rotor angle in the cross-section (screen radians, CCW = negative, same sense as the field)
  const SLIPR = 1172 / SYNC;                                          // rotor / field speed
  function rotorAng(t) {
    if (t < T.s5) return 0.035 * Math.sin(2 * elec(t)) * (t < T.s4 ? 1 : 0);   // one winding: only shudders at 2 × mains frequency
    return -Math.PI / 2 - SLIPR * (elec(t) - elec(T.s5));   // starts aligned with the field, then lags (slip)
  }
  // dead capacitor (one motor, two tries): screen rotor speed (rev/s, illustrative), + = forward = CCW on screen (same as scenes 4–5)
  const W6 = 0.25;
  function w6(t) {
    const up = (u) => 1 - Math.exp(-Math.max(0, u) / 0.45);
    if (t < T.pushL) return 0;
    if (t < T.off1) return W6 * up(t - T.pushL);
    if (t < T.pushR) return W6 * up(T.off1 - T.pushL) * Math.exp(-(t - T.off1) / 0.22);     // unplugged: coasts to a stop
    return -W6 * up(t - T.pushR);
  }
  const R6 = new Float64Array(NT);
  for (let i = 1; i < NT; i++) { const tm = (i - 0.5) * DT; R6[i] = R6[i - 1] + w6(tm) * DT; }
  const stalled6 = (t) => t < T.pushL || (t >= T.try2 && t < T.pushR);
  // rotor angle (screen rad; CCW = negative). Shudders at 2 × mains frequency while stalled.
  const rot6 = (t) => -2 * Math.PI * look(R6, t) + (stalled6(t) ? 0.035 * Math.sin(2 * elec(t)) : 0);
  const try6 = (t) => (t < T.try2 ? 1 : 2);
  const unplug6 = (t) => t >= T.off1 && t < T.try2;                  // no current at all
  G.QD = { DUR, T, RPM, SYNC, RATIO, SLOW, FE, FB, MID, SLIPR, W6,
    keyAt, rpm, clutch, bladeRev, crankRev, crankAngle, headAngle, theta, elec, capOn, capA, iMain, iAux, rotorAng, rot6, w6, stalled6, try6, unplug6 };
})(typeof window !== 'undefined' ? window : globalThis);
