// Shared clock for "Điều hoà chuyển nhiệt thế nào" (picture + sound). Pure functions of t (s), no randomness.
// Reference unit (research.md §0): Daikin FTKB25 / RKB25 class, 1 HP, R32 inverter. Indoor 770 × 285 × 242 mm, outdoor 695 × 418 × 244 mm.
// State points (research.md §2, CoolProp): evaporating 8 °C / 10,4 bar abs; compressor out ≈90 °C / 28,6 bar; condensing 46 °C;
//   condenser out 41 °C liquid; after the valve 8 °C, ≈21 % vapour. Flow ≈10 g/s, charge 420 g → one lap ≈41 s (shown "≈40 s").
// Scenes: 1 outside (room, real speed) · 2 the evaporator (gas boils at 8 °C) · 3 why: pressure sets the boiling point
//   · 4 + compressor (10 → 28,6 bar, ≈90 °C) · 5 + condenser (3,3 kW out) · 6 + expansion valve (28,6 → 10,4 bar, 8 °C)
//   · 7 the closed loop (≈40 s per lap) · 8 outside again: heat pumped out; a fridge does the same.
(function (G) {
  const S = [0, 8.5, 17, 24.5, 32, 39.5, 46, 53.5, 65];
  const DUR = S[8], NSC = 8;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = NSC - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  // ---- refrigerant flow (slowed for the eye): mass coordinate advances at FLOW "liquid mm" per second.
  //      Each pipe section has a spacing factor f = local speed / liquid speed (vapour moves ~6× faster than liquid, research §2: 0,55 vs 7 m/s; drawn 1 : 6).
  const FLOW = 34;
  const flowM = (t) => FLOW * t;

  // ---- rotating parts (angles in turns). Slowed: compressor 0,7 rev/s (real ≈40 rev/s, research §3), outdoor fan 0,5 rev/s (real 820 rpm = 13,7 rev/s),
  //      indoor cross-flow fan 0,8 rev/s (slowed) / 20 rev/s real. Real speed only in scenes 1 and 8.
  const DT = 1 / 600, NTAB = Math.ceil(DUR / DT) + 2;
  function integ(rate) { const a = new Float64Array(NTAB); for (let i = 1; i < NTAB; i++) a[i] = a[i - 1] + rate((i - 0.5) * DT) * DT; return (t) => { const f = clamp(t / DT, 0, NTAB - 1.001), i = Math.floor(f); return a[i] + (a[i + 1] - a[i]) * (f - i); }; }
  const realW = (t) => (t < S[1] ? 1 : t >= S[7] ? sm(seg(t, S[7], S[7] + 1.2)) : 0);
  const compRate = (t) => 0.7 + (40 - 0.7) * realW(t);
  const fanRate = (t) => 0.5 + (13.7 - 0.5) * realW(t);
  const compTurns = integ(compRate);
  const fanTurns = integ(fanRate);
  const inFanTurns = integ((t) => 0.8 + 19.2 * realW(t));

  const T = {
    remote1: 1.2, flap1: [1.6, 2.8], air1: 2.4, tint1: [2.8, 8.2], lab1: 3.4, hero1: 5.0,
    squash: 0.3,
    dim2: [8.9, 9.6], air2: 9.0, lab2: 9.9, boil2: 10.6, hero2: 11.6, drop2: 12.4, lab2b: 13.6,
    gauge3: 17.8, temp3: 18.4, press3: [19.3, 21.0], hero3: 21.1,
    trav4: [24.5, 27.0], cut4: [25.4, 26.5], lab4a: 27.4, lab4b: 28.4, hero4: 29.4,
    pan5: [32.0, 33.4], lab5: 34.0, hero5: 35.6, eq5: 36.4, lab5b: 37.4,
    pan6: [39.5, 40.9], lab6a: 41.2, lab6b: 42.2, hero6: 43.2,
    pull7: [46.0, 47.9], lab7a: 48.3, lab7b: 48.8, hero7: 50.0, cap7: 50.6,
    back8: [53.5, 54.8], lab8: 55.4, fridge8: 58.4, lab8b: 59.0,
  };
  const SPEED = ['tốc độ thật', 'chậm lại', null, 'chậm lại', 'chậm lại', 'chậm lại', 'chậm lại', 'tốc độ thật'];
  // flap opening 0..1 (scene 1 opens, stays open)
  const flap = (t) => sm(seg(t, T.flap1[0], T.flap1[1]));
  // scene 3: pressure in the right vessel (bar abs) and its boiling point (R32 saturation, research §1 table)
  const SAT = [[8.13, 0], [9.51, 5], [10.43, 8], [11.07, 10], [24.8, 40], [27.95, 45], [28.6, 46]];
  function satT(p) { if (p <= SAT[0][0]) return 0; for (let i = 1; i < SAT.length; i++) if (p <= SAT[i][0]) { const [p0, t0] = SAT[i - 1], [p1, t1] = SAT[i]; return t0 + (t1 - t0) * (p - p0) / (p1 - p0); } return 46; }
  const press3 = (t) => 10.4 + (28.6 - 10.4) * sm(seg(t, T.press3[0], T.press3[0] + 1.0));
  // liquid temperature lags the pressure (no boiling while it warms up), reaches 46 °C at the end of press3
  const temp3 = (t) => 8 + 38 * sm(seg(t, T.press3[0] + 0.2, T.press3[1]));
  const boil3R = (t) => (t < T.press3[0] ? 1 : t > T.press3[1] - 0.1 ? sm(seg(t, T.press3[1] - 0.1, T.press3[1] + 0.5)) : Math.max(0, 1 - (t - T.press3[0]) / 0.3));

  const EVENTS = [];
  EVENTS.push([T.remote1, 'beep', 0], [T.flap1[0], 'motor', T.flap1[1] - T.flap1[0]], [T.lab1, 'lab', 0]);
  EVENTS.push([T.lab2, 'lab', 0], [T.lab2b, 'lab', 1]);
  EVENTS.push([T.gauge3, 'lab', 0], [T.gauge3 + 0.3, 'lab', 1], [T.press3[0], 'rise', T.press3[1] - T.press3[0]]);
  EVENTS.push([T.lab4a, 'lab', 0], [T.lab4b, 'lab', 1], [T.lab5, 'lab', 0], [T.eq5, 'lab', 1], [T.lab5b, 'lab', 2]);
  EVENTS.push([T.lab6a, 'lab', 0], [T.lab6b, 'lab', 1], [T.lab7a, 'lab', 0], [T.lab7b, 'lab', 1], [T.cap7, 'lab', 2]);
  EVENTS.push([T.lab8, 'lab', 0], [T.fridge8, 'lab', 1], [T.lab8b, 'lab', 2]);
  for (const t of [T.hero1, T.hero2, T.hero3, T.hero4, T.hero5, T.hero6, T.hero7]) EVENTS.push([t, 'hero', 0]);
  // water drops in scene 2 (period 1,1 s, see index.html dropPhase) → a soft "plink" when each lands
  for (let t = T.drop2 + 0.95; t < S[2] - 0.2; t += 1.1) EVENTS.push([t, 'drip', 0]);
  // valve stepper ticks (scene 6: the needle settles)
  for (let k = 0; k < 4; k++) EVENTS.push([T.pan6[1] + 0.2 + k * 0.12, 'tick', k]);

  G.DH = { S, DUR, NSC, T, SPEED, FLOW, flowM, compTurns, fanTurns, inFanTurns, compRate, fanRate, realW, flap, satT, press3, temp3, boil3R, EVENTS, scene, clamp, seg, sm };
})(typeof window !== 'undefined' ? window : globalThis);
