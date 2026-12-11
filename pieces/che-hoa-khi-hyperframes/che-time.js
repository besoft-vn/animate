// Shared clock for "Bộ chế hoà khí" (picture + sound). Pure functions of t (s), no randomness.
// Reference bike: Honda Wave α 110 (research.md): idle 1.400 v/ph [V], same engine as the channel's 4-stroke video
//   (50 × 55,6 mm), "real speed" engine scene at 3.000 v/ph (25 firings/s) as in that video.
// Carb: Keihin PB-type piston-valve (slide) carb; numbers from the same-engine CRF110F (≈15 mm bore, float level ≈10,7 mm) → shown with "≈".
// Scenes (s): 1 outside: idle 1.400 v/ph, rider twists the throttle, push in to the carb 0–7
//   2 key part: the venturi throat, air speeds up ≈30 m/s 7–14,5 · 3 pressure drops ≈0,5 % → atmosphere pushes fuel up, mist 14,5–23
//   4 add the float bowl: float + needle valve keep the level 23–31 · 5 add slide + tapered needle: more air AND more fuel 31–39
//   6 three throttle bands, ≈4,6 s each (gíc lơ phụ / kim xăng / gíc lơ chính) 39–54,5 (¾–hết held ≈5 s) · 7 mixture into the cylinder, slowed → 3.000 v/ph 54,5–60,5
//   8 back outside: the bike rides off (4 s), end card held 64,5–69,5 (5 s) 60,5–69,5
(function (G) {
  const S = [0, 7, 14.5, 23, 31, 39, 54.5, 60.5, 69.5];
  const DUR = S[8], NS = 8;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  const T = {
    // 1 outside
    hero1: 1.0, twist1: 4.2, cable1: [4.4, 5.0], lb1: 5.1, blip1: 4.5,
    // 2 venturi
    lb2: 8.6, hero2: 10.2,
    // 3 pressure
    low3: 15.6, lb3a: 15.8, push3: 16.9, lb3b: 17.1, rise3: [17.6, 18.5], mist3: 18.5, hero3: 19.2,
    // 4 float bowl: two drain → open → refill → shut cycles (exaggerated level change, slowed)
    lb4a: 24.0, lb4b: 24.6, cyc4: [[24.8, 26.2, 26.9], [26.9, 28.2, 28.9]], hero4: 25.4,
    // 5 slide + needle
    lb5a: 32.0, lb5b: 32.8, lift5: [33.6, 37.4], hero5: 35.6,
    // 6 three bands: slide steps 0–¼ → ¼–¾ → ¾–hết, one label each
    pilot6: 39.3, band6: [[39.6, 40.2, 44.0], [44.2, 44.8, 48.6], [48.8, 49.4, 54.5]],
    // 7 into the cylinder: slowed, then up to the real 3.000 v/ph
    slow7: 54.5, ramp7: [57.6, 58.8], lb7: 55.6, hero7: 58.9,
    // 8 outside riding, end card
    go8: 60.5, hero8: 62.0, card8: 64.5,
  };
  const speedLabel = (t) => {
    const sc = scene(t);
    if (sc === 1 || sc === 8) return 'tốc độ thật';
    if (sc === 7) return wDraw(t) > 2400 ? 'tốc độ thật' : 'chậm lại';   // switches exactly when the crank blur starts
    return 'chậm lại';
  };

  // ---------------- throttle opening u (0 = idle, slide on the stop screw; 1 = wide open) ----------------
  const BAND_U = [0.13, 0.5, 0.95];
  function throttle(t) {
    const sc = scene(t);
    if (sc === 1) return lerp(0.04, 0.4, sm(seg(t, T.twist1, T.twist1 + 0.6)));
    if (sc === 5) return lerp(0.06, 1, sm(seg(t, T.lift5[0], T.lift5[1])));
    if (sc === 6) {
      let u = 0.02;
      for (let k = 0; k < 3; k++) u = lerp(u, BAND_U[k], sm(seg(t, T.band6[k][0], T.band6[k][1])));
      // while a band is held the rider rocks the grip a little inside that band, so the slide keeps moving
      const B = T.band6, k = band(u), s = seg(t, B[k][1], k < 2 ? B[k + 1][0] : S[6]);
      if (s > 0 && s < 1) u += k === 2 ? -0.17 * Math.sin(2 * Math.PI * s) ** 2 : (k === 0 ? 0.09 : 0.2) * Math.sin(2 * Math.PI * s);
      return u;
    }
    if (sc === 7) return 0.5;
    if (sc === 8) return 0.6;
    return 0.45;   // scenes 2–4: the slide is hidden, the throat is drawn as a fixed venturi
  }
  const band = (u) => (u < 0.25 ? 0 : u < 0.75 ? 1 : 2);

  // ---------------- engine: represented rpm (sound) and drawn angular speed (deg/s) ----------------
  function rpm(t) {
    const sc = scene(t);
    if (sc === 1) { const b = sm(seg(t, T.blip1, T.blip1 + 0.6)), d = sm(seg(t, T.blip1 + 0.8, T.blip1 + 1.8)); return 1400 + 1700 * b - 600 * d; }
    if (sc === 7) return 3000;
    if (sc === 8) return 3000 + 400 * sm(seg(t, T.go8, T.go8 + 2.5));
    return 1400;
  }
  function wDraw(t) {   // deg/s of the drawn crank
    const sc = scene(t);
    if (sc === 7) return lerp(260, 18000, sm(seg(t, T.ramp7[0], T.ramp7[1])) ** 2);
    return rpm(t) * 6;
  }
  // bike speed m/s (scene 8): ≈30 km/h in 3rd gear at ≈3.000 v/ph [E]
  const vBike = (t) => (scene(t) === 8 ? lerp(4.5, 8.5, sm(seg(t, T.go8, T.go8 + 2.5))) : 0);

  // ---------------- air flow (relative units; particle phase = its integral) ----------------
  function flow(t) {
    const sc = scene(t);
    if (sc === 2) return lerp(0.55, 1, sm(seg(t, S[1] + 0.8, S[1] + 2.4)));
    if (sc === 3 || sc === 4) return 1;
    if (sc === 5 || sc === 6) return 0.3 + 0.9 * throttle(t);
    if (sc === 7) return 1;
    return 0;
  }
  // fuel rising in the needle jet (0…1 of the column) and mist amount (0…1)
  function fuelRise(t) {
    const sc = scene(t);
    if (sc === 3) return sm(seg(t, T.rise3[0], T.rise3[1]));
    if (sc >= 4 && sc <= 7) return 1;
    return 0;
  }
  function mist(t) {
    const sc = scene(t);
    if (sc === 3) return sm(seg(t, T.mist3 - 0.1, T.mist3 + 0.6));
    if (sc === 4) return 0.8;
    if (sc === 5) return 0.25 + 0.75 * throttle(t);
    if (sc === 6) return 0.3 + 0.7 * throttle(t);
    return 0;
  }
  // scene 4: how far the fuel level is BELOW its normal (valve-shut) level, px in the drawing (0 … 22)
  function levelDrop(t) {
    if (scene(t) !== 4) return 0;
    for (const [a, b, c] of T.cyc4) {
      if (t >= a && t < b) return 22 * sm(seg(t, a, b));
      if (t >= b && t < c) return 22 * (1 - sm(seg(t, b, c)));
    }
    return 0;
  }
  const valveOpen = (t) => clamp(levelDrop(t) / 22);

  // ---------------- integrated tables (1/2400 s) ----------------
  const DT = 1 / 2400, NT = Math.ceil((DUR + 0.5) / DT) + 2;
  const tab = (A, t) => { const f = clamp(t / DT, 0, NT - 1.001), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
  const PH = new Float64Array(NT), AIR = new Float64Array(NT), ROAD = new Float64Array(NT);
  {
    let p = 0, a = 0, r = 0;
    for (let i = 1; i < NT; i++) {
      const tm = (i - 0.5) * DT;
      if (Math.abs(tm - S[6]) < DT) p = 720 * Math.ceil(p / 720) + 40;   // scene 7 starts early in the intake stroke
      p += wDraw(tm) * DT; a += flow(tm) * DT; r += vBike(tm) * DT;
      PH[i] = p; AIR[i] = a; ROAD[i] = r;
    }
  }
  const phi = (t) => tab(PH, t), airPhase = (t) => tab(AIR, t), roadX = (t) => tab(ROAD, t);
  const SPARK = 350;

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [];
  for (const t of [T.hero1, T.hero2, T.hero3, T.hero4, T.hero5, T.hero7, T.hero8]) EVENTS.push([t, 'hero', 0]);
  for (const t of [T.lb1, T.lb2, T.lb3a, T.lb3b, T.lb4a, T.lb4b, T.lb5a, T.lb5b, T.lb7]) EVENTS.push([t, 'label', 0]);
  EVENTS.push([T.twist1, 'twist', 0], [T.rise3[0], 'rise', 0], [T.mist3, 'mist', 0]);
  for (const [a, b, c] of T.cyc4) EVENTS.push([b - 0.05, 'open', 0], [c, 'tick', 0]);
  EVENTS.push([T.lift5[0], 'slide', 0]);
  T.band6.forEach(([a], k) => EVENTS.push([a, 'slide', 1], [a + 0.6, 'band', k]));
  EVENTS.push([T.go8, 'blip', 0], [T.card8, 'card', 0]);
  // firing instants (cycle angle crosses SPARK) in scenes 1, 7, 8 → the putter / engine thumps
  const FIRES = [];
  for (const [a, b] of [[0, S[1]], [S[6], DUR]]) {
    let prev = Math.floor((phi(a) - SPARK) / 720);
    for (let t = a; t < b; t += 1 / 4800) { const k = Math.floor((phi(t) - SPARK) / 720); if (k !== prev) { FIRES.push(t); prev = k; } }
  }

  G.CH = { DUR, S, NS, T, scene, speedLabel, throttle, band, BAND_U, rpm, wDraw, vBike, flow, fuelRise, mist, levelDrop, valveOpen,
    phi, airPhase, roadX, SPARK, EVENTS, FIRES, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);
