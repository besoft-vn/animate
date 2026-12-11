// Shared clock for "Máy dầu mùa lạnh" (picture + sound). Pure functions of t (s), no randomness.
// Sequel of pieces/dong-co-diesel-hyperframes: same reference cylinder drawing (ε 17,7, l/r 3,6, polytropic model, p1 = 1 bar).
//   warm intake 30 °C, n 1,35 → 556 °C at TDC [C] · cold intake −5 °C, n 1,35 → 460 °C [C] (research §1a)
//   cold cranking at −5 °C, heat lost to cold walls + blow-by modelled as n ≈ 1,20 → ≈203 °C [E, illustrative] (research §1a table)
//   diesel autoignition ≈210 °C (1 atm, long delay) [V] · glow plug tip > 1.000 °C in a few seconds [V] · −5 °C: pre-glow ≈5 s [V]
//   QCVN 01:2022 winter pour point ≤ +3 °C [V] · lead-acid battery cranking output ≈65 % at 0 °C [V] · min. cranking ≈150 v/ph [V]
// Scenes (s): 1 outside, won't start 0–8 · 2 two cylinders, 30 °C vs −5 °C 8–16,5 · 3 cold walls + slow cranking 16,5–26
//   4 + glow plug 26–35,5 · 5 + fuel filter, wax 35,5–46 · 6 + battery 46–52 · 7 outside, starts and drives off 52–62,5
(function (G) {
  const S = [0, 8, 16.5, 26, 35.5, 46, 52, 62.5];
  const DUR = S[7], NS = 7;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  // ---------------- cylinder model (same as the first diesel video) ----------------
  const EPS = 17.7, LR = 3.6;
  const xs = (ph) => { const th = ph * Math.PI / 180; return 1 - Math.cos(th) + LR - Math.sqrt(LR * LR - Math.sin(th) ** 2); };   // piston travel / r (0 at TDC)
  const vol = (ph) => 1 + (EPS - 1) * xs(ph) / 2;                                  // V / Vc
  const airT = (ph, T1, n) => (T1 + 273.15) * Math.pow(vol(180) / vol(ph), n - 1) - 273.15;   // °C during compression (ph 180…360)
  const T_WARM = airT(360, 30, 1.35), T_COLD = airT(360, -5, 1.35), T_CRANK = airT(360, -5, 1.2), T_IGN = 210;

  // ---------------- event times ----------------
  const T = {
    // 1 outside: frosty dawn, two attempts (grind → cough → white puff → dies)
    hero1: 0.9, grind1: [1.6, 2.9], cough1: 3.0, grind2: [4.1, 5.4], cough2: 5.5, zoom1: [7.0, 8.0],
    // 2 two cylinders compress together (slowed): BDC → TDC, then hold the comparison
    comp2: [8.7, 12.3], hero2: 12.4, hold2: [12.4, 16.5],
    // 3 the −5 °C cylinder alone: expansion, slow cranking compression, heat into walls, blow-by, spray stays unlit, white mist out
    exp3: [16.6, 17.8], comp3: [18.0, 21.6], lb3a: 18.4, lb3b: 19.4, hero3: 21.3, inj3: [21.9, 22.5], lb3c: 22.9,
    down3: [23.2, 24.4], exhOpen3: 24.3, up3: [24.4, 25.8],
    // 4 glow plug: slides in, dash light, ≈5 s heat-up, light out, crank, spray lights on the hot tip
    plugIn4: [26.2, 27.0], lb4: 27.0, glow4: [27.5, 32.5], hero4: 29.8, comp4: [32.7, 33.9], inj4: [33.9, 34.4], ign4: 34.12, down4: [34.5, 35.5],
    // 5 fuel filter (fast-forward): wax forms, clogs, flow stops; heater melts it, flow back; warning
    hero5: 36.3, wax5: [36.4, 39.6], lb5a: 37.4, heat5: 40.8, melt5: [41.3, 43.4], lb5b: 41.0, fix5: 42.2, warn5: 43.4,
    // 6 battery: 100 % → 65 % (0 °C), starter slows
    lb6: 46.6, drop6: [47.0, 49.0], hero6: 48.4,
    // 7 outside: glow light out, crank, catches, smoke clears, drives off
    light7: [52.3, 53.4], grind7: [53.5, 54.4], catch7: 54.4, go7: 56.6, end7: 56.0,
  };
  const SPEED = ['tốc độ thật', 'chậm lại', 'chậm lại', 'chậm lại', 'tua nhanh', 'chậm lại', 'tốc độ thật'];

  // crank angle of the explained cylinder (deg, 180 = BDC, 360 = TDC); scenes 2–4
  function phi(t) {
    if (t < S[1]) return 180;
    if (t < S[2]) return lerp(180, 360, sm(seg(t, T.comp2[0], T.comp2[1])));
    if (t < S[3]) {
      if (t < T.comp3[0]) return lerp(360, 540, sm(seg(t, T.exp3[0], T.exp3[1])));            // 360 → 540 (= BDC)
      if (t < T.down3[0]) return lerp(540, 720, sm(seg(t, T.comp3[0], T.comp3[1])));          // compression (cranking)
      if (t < T.up3[0]) return lerp(720, 900, sm(seg(t, T.down3[0], T.down3[1])));            // expansion, nothing burnt
      return lerp(900, 1080, sm(seg(t, T.up3[0], T.up3[1])));                                  // exhaust stroke
    }
    if (t < S[4]) {
      if (t < T.down4[0]) return lerp(180, 360, sm(seg(t, T.comp4[0], T.comp4[1])));
      return lerp(360, 470, sm(seg(t, T.down4[0], T.down4[1])));
    }
    return 180;
  }
  const mod = (a, n) => ((a % n) + n) % n;
  // air temperature shown on the gauges (°C)
  function tempOf(t, which) {
    const p = phi(t), c = mod(p, 360), rising = c >= 180 || c === 0;
    const pc = c === 0 ? 360 : c;
    if (which === 'warm') return t < T.comp2[0] ? 30 : airT(Math.max(180, pc), 30, 1.35);
    if (which === 'cold') return t < T.comp2[0] ? -5 : airT(Math.max(180, pc), -5, 1.35);
    // scene 3 cranking (illustrative): compression with n 1,20 → ≈203 °C, then it falls with the expansion
    if (t < T.comp3[0]) return -5;
    if (t < T.down3[0]) return airT(Math.max(180, mod(p, 360) || 360), -5, 1.2);
    return lerp(T_CRANK, 40, sm(seg(t, T.down3[0], T.down3[1] + 0.6)));
  }
  // glow-plug tip temperature (°C): ≈5 s pre-glow, >1.000 °C after ≈3 s, held
  const plugT = (t) => (t < T.glow4[0] ? 20 : 20 + 1080 * (1 - Math.exp(-(t - T.glow4[0]) / 1.15)));
  const plugLit = (t) => t >= T.glow4[0] && t < T.glow4[1];                                     // dash light on
  // fuel filter: wax layer 0…1, flow 0…1
  const wax5 = (t) => sm(seg(t, T.wax5[0], T.wax5[1])) * (1 - sm(seg(t, T.melt5[0], T.melt5[1])));
  const flow5 = (t) => clamp(1 - Math.pow(wax5(t), 0.8) * 1.05);
  const heat5 = (t) => sm(seg(t, T.heat5, T.heat5 + 0.8));
  // battery % and cranking speed (v/ph, drawn)
  const batt6 = (t) => lerp(100, 65, sm(seg(t, T.drop6[0], T.drop6[1])));
  const crank6 = (t) => lerp(200, 130, sm(seg(t, T.drop6[0], T.drop6[1] + 0.3)));

  // ---------------- engine state outside (scenes 1, 7) ----------------
  // cranking pulses: 4 cyl at ≈150 v/ph → 5 compressions/s; idle 750 v/ph → 25 firings/s; pulling away 1.300 v/ph
  const cranking = (t) => (t >= T.grind1[0] && t < T.grind1[1]) || (t >= T.grind2[0] && t < T.grind2[1]) || (t >= T.grind7[0] && t < T.grind7[1]);
  function rpm(t) {
    if (t < S[6]) return cranking(t) ? 150 : 0;
    if (t < T.catch7) return cranking(t) ? 160 : 0;
    const idle = 750 + 250 * Math.exp(-(t - T.catch7) / 0.5);                                   // flare then settle
    return idle + 550 * sm(seg(t, T.go7 - 0.2, T.go7 + 1.4)) - 150 * sm(seg(t, T.go7 + 2.4, T.go7 + 3.6));
  }
  const DT = 0.002, NT = Math.ceil(DUR / DT) + 2;
  const tab = (A, t) => { const f = clamp(t / DT, 0, NT - 1.001), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
  const ANG = new Float64Array(NT);          // crank revolutions outside
  { let a = 0; for (let i = 1; i < NT; i++) { a += rpm((i - 0.5) * DT) / 60 * DT; ANG[i] = a; } }
  const revs = (t) => tab(ANG, t);
  // truck speed (m/s) and distance (m) in scene 7
  const vTruck = (t) => (t < T.go7 ? 0 : 6.5 * sm(seg(t, T.go7, T.go7 + 4.5)));
  const XT = new Float64Array(NT);
  { let x = 0; for (let i = 1; i < NT; i++) { x += vTruck((i - 0.5) * DT) * DT; XT[i] = x; } }
  const xTruck = (t) => tab(XT, t);
  // smoke: white (unburnt) puffs at the coughs and at the catch, clearing after the start
  const smokeWhite = (t) => (t < S[6] ? 1 : 1 - sm(seg(t, T.catch7 + 0.6, T.catch7 + 2.8)));

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [];
  for (const t of [T.hero1, T.hero2, T.hero3, T.hero4, T.hero5, T.hero6]) EVENTS.push([t, 'hero', 0]);
  for (const t of [T.lb3a, T.lb3b, T.lb3c, T.lb4, T.lb5a, T.lb5b, T.lb6]) EVENTS.push([t, 'label', 0]);
  EVENTS.push([T.cough1, 'cough', 0.8], [T.cough2, 'cough', 1]);
  EVENTS.push([T.inj3[0], 'sprayDamp', 0], [T.exhOpen3, 'mist', 0], [T.inj4[0], 'spray', 0], [T.ign4, 'ignite', 0], [T.glow4[1], 'ding', 0]);
  EVENTS.push([T.glow4[0], 'keyOn', 0], [T.heat5, 'keyOn', 0], [T.warn5, 'no', 0], [T.light7[1], 'ding', 0], [T.catch7, 'catch', 0]);

  G.MD = { DUR, S, NS, T, SPEED, EPS, LR, xs, vol, airT, T_WARM, T_COLD, T_CRANK, T_IGN, phi, tempOf, plugT, plugLit, wax5, flow5, heat5, batt6, crank6,
    cranking, rpm, revs, vTruck, xTruck, smokeWhite, EVENTS, scene, clamp, seg, sm, lerp, mod };
})(typeof window !== 'undefined' ? window : globalThis);
