// Shared clock for "Vì sao xe tải càng nặng càng phải có nhiều bánh xe?" (picture + sound). Pure functions of t (s), no randomness.
// Facts (research.md): rig = tractor 6×4 + THACO 3-axle semi-trailer → 6 axles, 22 tyres, ≤ 48 t [V]
//   single axle ≤ 10 t [V] · damage ∝ (axle load)^4: 20 t axle = 16× a 10 t axle, 2 × 10 t = 2 → 8× less [C]
//   truck tyre ≈ 3 t (2,9–3,55 t) [V/E rounding] · tridem, spacing 1,31 m (> 1,3 m) → ≤ 24 t [V] · 48 t ÷ 6 = 8 t/axle [C]
//   ladder (rigid trucks / combination): 2 axles 16 t · 3 axles 24 t · 4 axles 30 t · 6 axles 48 t [V]
// Scenes (s): 1 outside, real speed, 22 tyres counted 0–7,5 · 2 zoom onto ONE axle, ≤ 10 t 7,5–15 · 3 10 t vs 20 t: 1 vs 16 15–24
//   4 + a second axle: 16 vs 2 24–33 · 5 + dual tyres (end view): ≈3 t per tyre 33–42 · 6 + axle group (tridem, 1,31 m): 24 t 42–51
//   7 outside again, real speed: ladder 16 → 48 t, ≈8 t per axle 51–62,5
(function (G) {
  const S = [0, 7.5, 15, 24, 33, 42, 51, 62.5];
  const DUR = S[7], NS = 7;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const ism = (u) => u * u * u - u * u * u * u / 2;           // ∫0^u sm(s) ds → monotone positions for smooth speed changes
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  // ---------------- real-proportion rig (mm; x = 0 at the steer axle, + forward; y up from the road) ----------------
  const R = 540;                                             // tyre radius (11.00R20 / 12R22.5: Ø ≈ 1.080 mm) [V]
  const AXLES = [0, -3225, -4575, -11520, -12830, -14140];   // steer · drive tandem 1,35 m [E] · kingpin −3.900 → trailer 7.620 + 1.310 + 1.310 [V]
  const DUAL = [false, true, true, true, true, true];        // 2 + 4 × 5 = 22 tyres
  const XK = -3900;

  // ---------------- timeline ----------------
  const T = {
    // 1: count the tyres axle by axle (front → back), one tick per tyre
    // camera close (k 0,085: tyres ≈ 92 px): tractor axles first, then a pan back to the trailer group (the counter holds ≥ 0,85 s per step)
    at1: [1.0, 1.85, 2.7, 4.3, 5.15, 6.0], tick1: 0.12, pan1: [3.1, 4.2],
    // 2: zoom onto trailer axle 2, everything else dims; 10 blocks (1 block = 1 t) drop on it
    zoom2: [7.6, 9.6], spot2: [9.2, 9.9], lb2: 9.9, drop2: 10.0, hero2: 11.6,
    // 3: the axle moves left (10 t), a copy on the right gets 10 more blocks (20 t); damage squares 1 vs 16
    move3: [15.0, 15.9], lbA3: 15.9, drop3: 16.1, lbB3: 17.6, dmgA3: 17.9, dmgB3: 18.05, hero3: 19.4,
    // 4: the 20 t axle slides left; on the right the same 20 t on two axles (10 + 10); damage 16 vs 2
    move4: [24.0, 25.0], in4: [24.9, 25.6], drop4: 25.8, dmg4: 27.9, hero4: 28.5,
    // 5: end view: single tyre vs dual tyres per side; each tyre holds 3 blocks (≈3 t)
    flip5: [32.75, 33.25], lb5: 33.9, drop5: 34.4, over5: 36.6, hero5: 37.1,
    // 6: tridem side view; the equaliser group lights up; 24 blocks (8/8/8); then a bump passes under the wheels while the
    //    equalisers tilt and keep the three stacks equal; 1,31 m
    in6: [42.0, 42.8], spot6: [42.9, 43.5], drop6: 43.3, hero6: 44.9, bump6: 45.0, dim6: 45.6,
    // 7: outside again; 48 blocks drop as 6 columns of 8 over the 6 axles; hero
    drop7: 52.0, hero7: 55.4,
  };
  const SPEED = ['tốc độ thật', 'chậm lại', 'chậm lại', 'chậm lại', 'chậm lại', 'chậm lại', 'tốc độ thật'];
  // tyre ticks of scene 1: [time, axle index, tyre number 1…22]
  const TICKS = [];
  { let n = 0; AXLES.forEach((x, i) => { const m = DUAL[i] ? 4 : 2, t0 = T.at1[i]; for (let j = 0; j < m; j++) { n++; TICKS.push([t0 + j * T.tick1, i, n]); } }); }
  // counter shown on screen: the running total after each axle, updated when that axle lights up
  const count1 = (t) => { let n = 0; AXLES.forEach((x, i) => { if (t >= T.at1[i]) n = TICKS.filter((k) => k[1] <= i).length; }); return n; };
  const axleLit1 = (t, i) => { const ts = TICKS.filter((k) => k[1] === i); if (!ts.length || t < ts[0][0]) return 0; const tEnd = ts[ts.length - 1][0] + 0.35; return t < tEnd ? 1 : 1 - seg(t, tEnd, tEnd + 0.35) * 0.65; };

  // ---------------- distance driven (mm) ----------------
  const V = 60 / 3.6 * 1000;            // 60 km/h real speed (scenes 1, 7)
  const VS = 800;                       // slowed (scenes 2–6): 0,8 m/s on screen ("chậm lại")
  const D = T.zoom2[1] - S[1];
  function xRig(t) {
    if (t < S[1]) return V * t;
    const x1 = V * S[1];
    if (t < T.zoom2[1]) { const u = seg(t, S[1], T.zoom2[1]); return x1 + V * (t - S[1]) - (V - VS) * D * ism(u); }
    const x2 = x1 + V * D - (V - VS) * D / 2;
    if (t < S[6]) return x2 + VS * (t - T.zoom2[1]);
    return 2e6 + V * (t - S[6]);
  }
  const speed = (t) => (t < S[1] ? V : t < T.zoom2[1] ? V - (V - VS) * sm(seg(t, S[1], T.zoom2[1])) : t < S[6] ? VS : V);

  // ---------------- block drops (1 block = 1 t) ----------------
  const DROP = 0.28;                    // fall time of one block
  // block i of a sequence starting at t0 with spacing dt: 0 (not yet) … 1 (landed)
  const dropU = (t, t0, dt, i) => seg(t, t0 + i * dt, t0 + i * dt + DROP);
  const N5 = 5;                         // scene 5: 5 blocks per side (10 t axle), both tyre layouts at once
  const dt2 = 0.14, dt3 = 0.14, dt4 = 0.09, dt5 = 0.35, dt6 = 0.06, dt7 = 0.06, dtD = 0.075;

  // sound events [time, kind, value]
  const EVENTS = [];
  for (const [t, i, n] of TICKS) EVENTS.push([t, 'tick', n]);
  for (let i = 0; i < 10; i++) EVENTS.push([T.drop2 + i * dt2 + DROP, 'block', 10]);
  for (let i = 0; i < 10; i++) EVENTS.push([T.drop3 + i * dt3 + DROP, 'block', 20]);
  EVENTS.push([T.dmgA3, 'dmg', 0]);
  for (let i = 0; i < 16; i++) EVENTS.push([T.dmgB3 + i * dtD, 'dmg', i + 1]);
  for (let i = 0; i < 20; i++) EVENTS.push([T.drop4 + i * dt4 + DROP, 'block', 10]);
  EVENTS.push([T.dmg4, 'dmg', 0], [T.dmg4 + 0.2, 'dmg', 1]);
  for (let i = 0; i < N5; i++) EVENTS.push([T.drop5 + i * dt5 + DROP, 'block', i < 3 ? 10 : 30]);
  EVENTS.push([T.over5, 'warn', 0]);
  for (let i = 0; i < 24; i++) EVENTS.push([T.drop6 + i * dt6 + DROP, 'block', 8]);
  EVENTS.push([T.dim6, 'dim', 0]);
  for (let i = 0; i < 48; i++) EVENTS.push([T.drop7 + i * dt7 + DROP, 'tock', Math.floor(i / 8)]);
  EVENTS.push([T.bump6 + (1000 - 802) / (VS * 0.2), 'bump', 0]);   // bump (from screen x 1000, 160 px/s) reaches axle 3 at x 802, then every 1,31 m = 1,64 s
  for (const t of [T.hero2, T.hero3, T.hero4, T.hero5, T.hero6, T.hero7]) EVENTS.push([t, 'hero', 0]);

  G.XT = { DUR, S, NS, T, SPEED, R, AXLES, DUAL, XK, TICKS, count1, axleLit1, V, VS, xRig, speed, DROP, dropU, N5, dt2, dt3, dt4, dt5, dt6, dt7, dtD, EVENTS, scene, clamp, seg, sm };
})(typeof window !== 'undefined' ? window : globalThis);
