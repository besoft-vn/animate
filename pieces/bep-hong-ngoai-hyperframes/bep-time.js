// Shared clock for "Bếp hồng ngoại" (picture + sound). Pure functions of t (s), no randomness.
// Reference hob: Sunhouse SHD6014, 2000 W, 220 V (research.md §1). I = 2000/220 ≈ 9,1 A [C]; coil ≈ 1000 °C [V, generic radiant hob];
//   protection E3: inside > 750 °C → cut (manual) [V]; hot light off < 50 °C (manual) [V]; 1 L boil ≈ 4–5 min [C on E].
// Scenes (s): 1 outside: pot set down, tap ON, ring glows 0–8 · 2 key part: the coil under the glass, current flows 8–16
//   3 coil heats dark → red → orange 16–23,5 · 4 infrared through the glass into the pot bottom, pot swap 23,5–35
//   5 low setting: relay switches the coil on 1/4 of the time (fast-forward) 35–43 · 6 sensor at the centre, cut at 750 °C 43–50,5
//   7 back outside: rolling boil (real speed) 50,5–55,5 · 8 switch off, hot light stays on, end card 55,5–64
(function (G) {
  const S = [0, 8, 16, 23.5, 35, 43, 50.5, 55.5, 64];
  const DUR = S[8], NS = 8;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  const T = {
    // 1 outside
    pot1: [0.25, 1.35], thud1: 1.35, fin1: [2.1, 4.3], tap1: 3.2, disp1: 3.35, on1: 3.6, hero1: 4.6, lb1: 5.6,
    // 2 coil under the glass
    lift2: [8.1, 9.3], glass2: [8.9, 10.1], cur2: 10.0, lb2a: 10.6, lb2b: 11.6, hero2: 12.6,
    // 3 heating
    zoom3: [16.0, 17.2], lb3: 17.6, heat3: [17.4, 21.4], hero3: 21.2,
    // 4 infrared + pot swap
    ir4: 24.0, lb4a: 24.4, lb4b: 25.2, warm4: [25.4, 27.0], lb4c: 26.0, bub4: 26.6, lbOut4: 28.4,
    tag4: 28.6, swap4: [29.9, 31.6], chip4: 30.6,
    // 5 cycling (fast-forward: real ≈20 s cycle → 3,2 s on screen)
    lb5: 35.6, c5: 35.8, per5: 3.2, on5: 0.8, hero5: 37.4,
    // 6 protection
    sens6: 43.6, lb6: 44.2, gauge6: 44.6, climb6: [44.8, 47.8], hero6: 45.4, fall6: [47.3, 50.3],
    // 7 boil
    boil7: 50.85, hero7: 51.5,
    // 8 off + end card
    fin8: [55.6, 57.0], tap8: 56.2, off8: 56.3, lb8: 56.9, hero8: 57.5, card8: 59.3,
  };
  const TS0 = 560, TS1 = 790, TCUT = 750;
  // sensor (under the centre of the glass) temperature in scene 6, °C
  const tSensRaw = (t) => TS0 + (TS1 - TS0) * sm(seg(t, T.climb6[0], T.climb6[1]));
  let cut6 = T.climb6[0]; while (tSensRaw(cut6) < TCUT && cut6 < T.climb6[1]) cut6 += 0.001;
  T.cut6 = +cut6.toFixed(3);
  const tSens = (t) => (t < T.fall6[0] ? tSensRaw(t) : tSensRaw(T.fall6[0]) - 150 * sm(seg(t, T.fall6[0], T.fall6[1])));

  // relay / power state (1 = coil powered)
  function power(t) {
    const sc = scene(t);
    if (sc === 1) return t >= T.on1 ? 1 : 0;
    if (sc === 5) { if (t < T.c5) return 0; const u = (t - T.c5) % T.per5; return u < T.on5 ? 1 : 0; }
    if (sc === 6) return t < T.cut6 ? 1 : 0;
    if (sc === 8) return t < T.off8 ? 1 : 0;
    return 1;
  }
  // scene-5 coil temperature: first-order lag (heat τ 0,3 s, cool τ 0,45 s on the fast-forwarded clock), tabulated
  const DT = 1 / 600, N5 = Math.ceil((S[5] - S[4]) / DT) + 2, W5 = new Float64Array(N5);
  { let w = 250; W5[0] = w; for (let i = 1; i < N5; i++) { const tm = S[4] + (i - 0.5) * DT, p = power(tm); const tau = p ? 0.3 : 0.45; w += ((p ? 1000 : 25) - w) * DT / tau; W5[i] = w; } }
  // coil (wire) temperature, °C
  function wire(t) {
    const sc = scene(t);
    if (sc === 1) return t < T.on1 ? 25 : 25 + 975 * (1 - Math.exp(-(t - T.on1) / 0.8));
    if (sc === 2) return 25;
    if (sc === 3) return 150 + 850 * sm(seg(t, T.heat3[0], T.heat3[1]));
    if (sc === 5) { const f = clamp((t - S[4]) / DT, 0, N5 - 1.001), i = Math.floor(f); return lerp(W5[i], W5[i + 1], f - i); }
    if (sc === 6) return t < T.cut6 ? 1000 : 25 + 975 * Math.exp(-(t - T.cut6) / 0.7);
    if (sc === 8) return t < T.off8 ? 1000 : 25 + 975 * Math.exp(-(t - T.off8) / 0.9);
    return 1000;
  }
  // relay switch moments (sound + picture)
  const SW = [[T.on1, 1]];
  for (let k = 0; k < 3; k++) { const a = T.c5 + k * T.per5; if (a < S[5]) SW.push([a, 1]); if (a + T.on5 < S[5]) SW.push([a + T.on5, 0]); }
  SW.push([T.cut6, 0], [T.off8, 0]);
  // current (dots) speed along the coil, cm/s on screen; slowed in scenes 2–3
  const curOn = (t) => { const sc = scene(t); if (sc === 2) return sm(seg(t, T.cur2, T.cur2 + 0.4)); if (sc === 3) return 1; if (sc === 5) return power(t); return 0; };
  const boil = (t) => { const sc = scene(t); if (sc === 7) return 1; if (sc === 8) return 1 - 0.8 * sm(seg(t, T.off8 + 0.3, T.off8 + 2.6)); return 0; };
  const speedLabel = (t) => {
    const sc = scene(t);
    if (sc === 1) return 'tốc độ thật';
    if (sc === 7) return 'tua nhanh';
    if (sc === 8) return t < T.card8 - 0.4 ? 'tốc độ thật' : null;
    if (sc === 5 || sc === 6) return 'tua nhanh';
    return 'chậm lại';
  };

  // sound events [time, kind, value]
  const EVENTS = [];
  for (const t of [T.hero1, T.hero2, T.hero3, T.hero5, T.hero6, T.hero7, T.hero8, T.card8 + 0.5]) EVENTS.push([t, 'hero', 0]);
  for (const t of [T.lb1, T.lb2a, T.lb2b, T.lb3, T.lb4a, T.lb4b, T.lb4c, T.lb5, T.lb6, T.lb8]) EVENTS.push([t, 'label', 0]);
  EVENTS.push([T.thud1, 'thud', 0], [T.tap1, 'beep', 0], [T.tap8, 'beep', 1]);
  for (const [t, v] of SW) EVENTS.push([t, 'relay', v]);
  EVENTS.push([T.tag4, 'tick', 0], [T.swap4[0] + 0.4, 'tick', 1], [T.swap4[1] + 0.4, 'tick', 2], [T.swap4[0], 'swap', 0], [T.swap4[1], 'swap', 1]);
  EVENTS.push([T.cut6, 'warn', 0], [T.boil7, 'boil', 0]);

  G.BT = { DUR, S, NS, T, TCUT, scene, power, wire, tSens, curOn, boil, SW, speedLabel, EVENTS, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);
