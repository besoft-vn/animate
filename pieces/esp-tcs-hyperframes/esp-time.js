// Shared clock for "Cân bằng điện tử ESP và kiểm soát lực kéo TCS" (picture + sound). Pure functions of t (s), no randomness.
// Reference car: Toyota Vios 1.5 (research.md). Tyre 185/60R15, rolling radius 0,3015 m, circumference 1,894 m [C].
//   TCS (research §2): mud μ ≈ 0,1, ramp 6 % [E] → mud wheel takes ≤ 104 N·m, open diff gives the grip wheel the same → 692 N < 830 N needed
//     → car stuck; spinning wheel 262 v/ph ≈ 30 km/h at the tyre, car 0 km/h [C on E].
//     TCS brakes the spinning wheel with pump pressure ≈22 bar (400 N·m) → each side 504 N·m → 2 020 N total ≈ 3× [C on E]; a ≈ 1,0 m/s².
//   ESP (research §3): 60 km/h, wet curve R 50 m → wanted yaw rate v/R ≈ 19 °/s; car (oversteer, illustrative) ≈ 28 °/s [E].
//     brake the outer front wheel 3 000 N × 0,74 m ≈ 2 200 N·m yaw moment [C on E]. Bosch: compares 25 times per second [V].
// Scenes (s): 1 catalogue 0–6 · 2 TCS outside: front-left spins on mud 6–13 · 3 front vs rear sensor 13–20
//   4 actuator: master-cut valve closes, suction valve opens, pump builds ≈22 bar 20–27,5 · 5 front axle: brake the spinning wheel,
//   open diff sends torque to the grip wheel ≈3×, car climbs 27,5–35 · 6 ESP outside: wet curve 60 km/h, tail steps out, hold 35–42
//   7 steering wants ≈19 °/s, yaw sensor ≈28 °/s 42–49,5 · 8 brake the outer front wheel, yaw moment pulls the tail back 49,5–57,5
//   9 result on the curve (slip light flashes) + end card back to the catalogue 57,5–66
(function (G) {
  const S = [0, 6.5, 13.5, 20.5, 28, 37, 43.5, 51, 59, 69];
  const DUR = S[9], NS = 9;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const TAU = Math.PI * 2;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  const RW = 0.3015, CIRC = 1.894, VSPIN = 30 / 3.6, V60 = 60 / 3.6, RL = 51.75;   // RL: outer (right) lane centre radius, m
  const T = {
    // 1 catalogue
    lbAct: 0.6, rowA: 1.0, rowB: 2.6, rowC: 4.2,
    // 2 TCS outside
    hero2: 7.7, lb2a: 8.7, lb2b: 9.6,
    // 3 detection
    lb3: 14.5, trace3: 14.9, hero3: 15.9, warn3: 17.7,
    // 4 actuator: van hút shown ĐÓNG ≈1 s before it opens
    lb4a: 21.3, cut4: 22.1, lb4b: 22.3, suck4: 23.6, pump4: 24.0, lb4c: 24.4, rise4: [24.2, 26.2], hero4: 26.4,
    // 5 front axle: labels clear at 32,6 s, camera pulls back, the car climbs off the mud 33,3–37 s (≥ 1 car length)
    brake5: 29.1, lb5a: 29.3, cut5: 29.6, lb5c: 29.8, grow5: [30.2, 31.2], lb5b: 30.5, hero5: 31.1, lbOut5: 32.6, pull5: [33.0, 34.2], go5: 33.3,
    // 6 ESP outside
    hero6: 37.6, slide6: [39.0, 40.6], freeze6: 40.6, lb6a: 41.0, lb6b: 41.4,
    // 7 sensors compare
    lb7a: 44.4, want7: 45.0, lb7b: 45.9, act7: 46.5, gap7: 47.3, hero7: 47.5,
    // 8 ESP acts: brake + moment fade out as the car lines up
    brake8: 52.1, lb8a: 52.3, mom8: 52.8, lb8b: 53.0, hero8: 53.4, fix8: [53.1, 55.9], off8: 55.5, yaw8: 55.6,
    // 9 result (5 s) + end card (5 s)
    light9: [59.4, 63.6], kick9: 60.0, card9: 64.0,
  };
  const speedLabel = (t) => {
    const sc = scene(t);
    if (sc === 1 || sc === 7) return null;
    if (sc === 5) return t < T.pull5[0] ? 'chậm lại' : 'tốc độ thật';
    if (sc === 6) return t < T.freeze6 ? 'tốc độ thật' : 'dừng hình';
    if (sc === 3 || sc === 4 || sc === 8) return 'chậm lại';
    return 'tốc độ thật';
  };

  // ---------------- TCS: pressure at the spinning wheel (bar) in scene 4, brake level 0…1 in scene 5 ----------------
  const p4 = (t) => 22 * sm(seg(t, T.rise4[0], T.rise4[1]));
  const brake5 = (t) => sm(seg(t, T.brake5, T.brake5 + 0.5));
  // car speed up the ramp (scene 5 only): a ≈ 1,0 m/s² once TCS has the wheel under control
  const vCar5 = (t) => (scene(t) === 5 && t > T.go5 ? 1.0 * (t - T.go5) : 0);
  const dCar5 = (t) => (scene(t) === 5 && t > T.go5 ? 0.5 * (t - T.go5) ** 2 : 0);
  // front-left (mud) tyre surface speed, m/s: 30 km/h while spinning; scene 5: braked down to the car speed
  function vFL(t) {
    const sc = scene(t);
    if (sc === 2 || sc === 3) return VSPIN * sm(seg(t, S[1] - 0.2, S[1] + 0.6));
    if (sc === 5) return lerp(VSPIN, vCar5(t), sm(seg(t, T.brake5 + 0.1, T.brake5 + 1.1)));
    return 0;
  }
  const vFR = (t) => (scene(t) === 5 ? vCar5(t) : 0);
  const slipFL = (t) => clamp((vFL(t) - vCar5(t)) / VSPIN);
  // engine speed (v/ph): 2 000 while the wheel spins (open diff, 1st gear); TCS: drops (spark retard / fuel cut) then follows the car
  function rpm(t) {
    const sc = scene(t);
    if (sc === 2 || sc === 3) return 900 + 1100 * sm(seg(t, S[1] - 0.3, S[1] + 0.8));
    if (sc === 4) return 2000;
    if (sc === 5) { const bog = sm(seg(t, T.cut5, T.cut5 + 0.7)); return Math.max(lerp(2000, 1150, bog), 15.29 * 60 * vCar5(t) / CIRC + 1000 * bog); }
    return 0;
  }
  // drawn wheel turning in the slowed sensor/actuator scenes (rad/s)
  const wFront = (t) => { const sc = scene(t); if (sc === 3) return 2.2; if (sc === 4) return 2.2 * (1 - 0.92 * p4(t) / 22); return 0; };

  // ---------------- ESP on the curve: lane arc length s (m), slip angle β (deg, nose into the turn), outward drift e (m) ----------------
  function vArc(t) {
    const sc = scene(t);
    if (sc === 6) return t < T.freeze6 ? V60 : 0;
    if (sc === 8) return 0.25 * V60;
    if (sc === 9) return V60;
    return 0;
  }
  function beta(t) {
    const sc = scene(t);
    if (sc === 6) return 28 * sm(seg(t, T.slide6[0], T.slide6[1]));
    if (sc === 8) return 28 * (1 - sm(seg(t, T.fix8[0], T.fix8[1])));
    if (sc === 9) return 6 * sm(seg(t, T.kick9, T.kick9 + 0.45)) * (1 - sm(seg(t, T.kick9 + 0.45, T.kick9 + 1.3)));
    return 0;
  }
  function drift(t) {
    const sc = scene(t);
    if (sc === 6) return 1.4 * sm(seg(t, T.slide6[0] + 0.2, T.slide6[1]));
    if (sc === 8) return lerp(1.4, 0.55, sm(seg(t, T.fix8[0] + 0.3, T.fix8[1] + 0.6)));
    if (sc === 9) return 0.25 * sm(seg(t, T.kick9 + 0.1, T.kick9 + 0.6)) * (1 - sm(seg(t, T.kick9 + 0.6, T.kick9 + 1.8)));
    return 0;
  }
  // yaw rates shown in scene 7 (°/s)
  const YAW_WANT = 19, YAW_ACT = 28;
  const espBrake = (t) => (scene(t) === 8 ? sm(seg(t, T.brake8, T.brake8 + 0.3)) * (1 - sm(seg(t, T.off8, T.off8 + 0.4))) : 0);
  const slipLight = (t) => (t >= T.light9[0] && t < T.light9[1] ? ((t - T.light9[0]) * 2.5) % 1 < 0.5 : false);

  // ---------------- integrated tables (1/2400 s): tyre roll distances (m), drawn wheel angle (rad), arc length (m) ----------------
  const DT = 1 / 2400, NT = Math.ceil((DUR + 0.5) / DT) + 2;
  const tab = (A, t) => { const f = clamp(t / DT, 0, NT - 1.001), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
  const RFL = new Float64Array(NT), RFR = new Float64Array(NT), AW = new Float64Array(NT), SA = new Float64Array(NT);
  {
    let a = 0, b = 0, w = 0, s = 0;
    for (let i = 1; i < NT; i++) {
      const tm = (i - 0.5) * DT;
      if ([S[5], S[8]].some((q) => Math.abs(tm - q) < DT)) s = 0;
      a += vFL(tm) * DT; b += vFR(tm) * DT; w += wFront(tm) * DT; s += vArc(tm) * DT;
      RFL[i] = a; RFR[i] = b; AW[i] = w; SA[i] = s;
    }
  }
  const rollFL = (t) => tab(RFL, t), rollFR = (t) => tab(RFR, t), angW = (t) => tab(AW, t);
  // scene 8 continues from where scene 6 froze
  const S6END = tab(SA, S[6] - 0.001);
  const arcS = (t) => { const sc = scene(t); return sc === 8 ? S6END + tab(SA, t) : tab(SA, t); };

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [];
  for (const t of [T.hero2, T.hero3, T.hero4, T.hero5, T.hero6, T.hero7, T.hero8, T.card9 + 0.6]) EVENTS.push([t, 'hero', 0]);
  for (const [t, v] of [[T.rowA, 0], [T.rowB, 1], [T.rowC, 2]]) EVENTS.push([t, 'row', v]);
  EVENTS.push([T.warn3, 'warn', 0], [T.cut4, 'click', 0], [T.suck4, 'click', 1], [T.pump4, 'pumpOn', 0]);
  EVENTS.push([T.brake5, 'click', 2], [T.cut5, 'bog', 0], [T.slide6[0], 'squeal', 0], [T.freeze6, 'freeze', 0]);
  EVENTS.push([T.want7, 'want', 0], [T.act7, 'act', 0], [T.gap7, 'warn', 1], [T.brake8, 'click', 2], [T.brake8 + 0.05, 'pumpOn', 1]);
  for (const t of [T.lbAct, T.lb2a, T.lb2b, T.lb3, T.lb4a, T.lb4b, T.lb4c, T.lb5a, T.lb5b, T.lb5c, T.lb6a, T.lb6b, T.lb7a, T.lb7b, T.lb8a, T.lb8b]) EVENTS.push([t, 'label', 0]);

  G.ET = { DUR, S, NS, T, speedLabel, RW, CIRC, VSPIN, V60, RL, p4, brake5, vCar5, dCar5, vFL, vFR, slipFL, rpm, wFront,
    vArc, beta, drift, YAW_WANT, YAW_ACT, espBrake, slipLight, rollFL, rollFR, angW, arcS, EVENTS, scene, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);
