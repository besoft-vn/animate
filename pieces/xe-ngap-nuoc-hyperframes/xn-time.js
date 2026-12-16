// Shared clock for "Ô tô lội nước mùa lũ: vì sao chết máy?" (picture + sound). Pure functions of t (s), no randomness.
// Reference car (research.md §0): Toyota Vios XP150, 2NR-FE inline-4, 72,5 × 90,6 mm, 374 cm³ per cylinder, ε 11,5 : 1
//   → clearance V_c = 374 / 10,5 ≈ 35,6 ml ≈ 36 ml [E-calc]; as a flat gap over the 41,3 cm² piston = 8,6 mm (drawing).
//   Rod length 136 mm (= 3 × crank radius) is [E], drawing only. Idle 750 v/ph [E], sound/picture only, never on screen.
//   Firing order 1-3-4-2 (inline-4): pins 1,4 at 0°, pins 2,3 at 180°; cylinder c fires at θ ≡ FIRE[c] (mod 720).
// Scenes (s): 1 outside, wading, engine stops 0–8 · 2 inside: 4-cyl sync → one cylinder compresses air 8–16
//   3 air vs water (water can't compress) 16–25 · 4 the rod bends 25–32 · 5 intake: fast (wrong → water sucked in) vs slow 32–43
//   6 exhaust: A stop (wrong → water flows back up to the engine) · B 1st gear, keep the throttle (bubbles push it out) 43–51
//   7 electrics: water passes the 133 mm underbody, reaches a connector → spark, dash goes dark 51–57
//   8 crank again (wrong → rod bends more, snaps) 57–64 · 9 ✗ crank vs ✓ off + push, end card 64–75.
(function (G) {
  const S = [0, 8, 16, 25, 32, 43, 51, 57, 64, 75];
  const NS = 9, DUR = S[NS];
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const mod = (a, m) => ((a % m) + m) % m;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const hash = (i) => { let x = Math.imul((i | 0) ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };

  // ---------------- engine (mm) ----------------
  const BORE = 72.5, STROKE = 90.6, CR = STROKE / 2, ROD = 136, PCH = 28;   // ROD, PCH [E] drawing only
  const GAP = 8.6;                                                          // clearance as a flat gap (V_c / piston area)
  const WATER = 17.4;                                                       // water layer in scene 3 (≈72 ml = 2 × V_c, illustrative)
  const TDCD = CR + ROD;                                                    // crank axis → piston pin at TDC
  const pinDist = (a) => { const r = a * Math.PI / 180, s = Math.sin(r); return CR * Math.cos(r) + Math.sqrt(ROD * ROD - CR * CR * s * s); };
  const STUCK = TDCD - (WATER - GAP);                                       // pin distance when the water layer touches the head
  const ASTUCK = (() => { let lo = -90, hi = 0; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (pinDist(m) < STUCK) lo = m; else hi = m; } return (lo + hi) / 2; })();
  const FIRE = [0, 540, 180, 360];                                          // cylinders 1..4 (index 0..3): 1-3-4-2
  const PINOFF = [0, 180, 180, 0];
  const phase = (th, c) => mod(th - FIRE[c], 720);
  const stroke = (ph) => (ph < 180 ? 0 : ph < 360 ? 1 : ph < 540 ? 2 : 3);  // 0 NỔ, 1 XẢ, 2 NẠP, 3 NÉN

  const T = {
    rise1: [0.4, 5.0], lab1a: 2.4, lab1b: 3.6, hero1: 4.6, sput1: [5.8, 6.6], stall1: 6.6,
    ramp2: [9.4, 11.0], cut2: 12.0, comp2: [12.9, 15.3], lab2a: 13.0, lab2b: 13.6, hero2: 14.4,
    lab3a: 16.7, lab3b: 17.1, rise3: [17.6, 19.8], hero3: 20.6,
    rod4: 25.0, lock4: [25.3, 26.4], lab4a: 25.8, mom4: 26.4, lab4b: 27.0, bend4: [27.4, 31.2],
    path5: 32.3, lab5: 32.9, fast5: 34.4, wave5: [34.7, 35.9], suck5: [35.9, 37.3], stall5: 37.3, cmp5: 38.4, lab5b: 38.8, hero5: 39.4,
    lab6a: 43.4, lab6b: 43.8, stop6: 44.6, x6: 44.75, back6: [45.0, 47.8], zoom6: [45.8, 46.6], lab6c: 46.3, eng6: 47.5, cutB6: 48.1, run6: 48.2, hero6: 48.5,
    rise7: [51.3, 52.8, 55.6], hero7: 51.6, dark7: 55.3, spark7: 54.9, lab7b: 53.6, lab7c: 55.5,
    key8: 57.3, crank8: [57.8, 60.4], snap8: 60.45, lab8a: 57.9, lab8b: 58.5, lab8c: 60.7, hero8: 61.2,
    pA9: 64.3, pB9: 64.9, start9: [64.6, 66.0], starts9: [[64.6, 66.0], [66.6, 67.4], [67.6, 68.1]], card9: 68.6, run3: 22.2,
  };

  // ---------------- crank angle θ(t): idle 750 v/ph real; scene 2 ×20 → real ----------------
  const R1 = 750 * 6;                                                       // 4.500 °/s
  const baseRate = (t) => {
    const s = scene(t);
    if (s === 1) return t < T.sput1[0] ? R1 : t < T.stall1 ? R1 * (1 - 0.55 * seg(t, T.sput1[0], T.stall1)) : 0;
    if (s === 2) { if (t >= T.cut2 + 0.6) return 0; const u = seg(t, T.ramp2[0], T.ramp2[1]); return R1 / 20 * Math.pow(20, sm(u)); }
    if (s === 6) return t < T.stop6 || t >= T.run6 ? R1 : 0;
    return 0;
  };
  const DT = 0.0005, NT = Math.ceil(DUR / DT) + 2, TH = new Float64Array(NT), RT = new Float64Array(NT);
  { let th = 0; for (let i = 0; i < NT; i++) { const t = i * DT, r = baseRate(t); TH[i] = th; RT[i] = r; th += r * DT; if (i === Math.round(S[1] / DT)) th = 720 * Math.ceil(th / 720) + 600; } }
  const crank = (t) => { const x = clamp(t, 0, DUR) / DT, i = Math.min(NT - 2, Math.floor(x)); return TH[i] + (TH[i + 1] - TH[i]) * (x - i); };
  const rate = (t) => RT[Math.min(NT - 1, Math.max(0, Math.round(t / DT)))];
  function speedLabel(t) {
    const s = scene(t);
    if (s === 1 || s === 6) return 'tốc độ thật';
    if (s === 2) return t < T.ramp2[0] ? 'chậm lại ×20' : t < T.ramp2[1] ? 'nhanh dần' : t < T.cut2 ? 'tốc độ thật' : 'chậm lại';
    if (s === 3 || s === 4) return 'chậm lại';
    return 'minh hoạ';
  }

  // ---------------- events shared by picture and sound ----------------
  // fire: [t, cyl] for every firing while the engine turns (scenes 1, 2, 6). In the sputter some firings miss (deterministic).
  const FIRES = [];
  { const st = 0.0002; let a = crank(0); for (let i = 1; i * st <= DUR; i++) { const t = i * st, b = crank(t); for (let c = 0; c < 4; c++) if (Math.floor((b - FIRE[c]) / 720) > Math.floor((a - FIRE[c]) / 720)) { const miss = t > T.sput1[0] && t < T.stall1 && hash(i) < 0.45 * seg(t, T.sput1[0], T.stall1) + 0.2; if (!miss && Math.abs(t - S[1]) > 0.002) FIRES.push([t, c]); } a = b; } }
  const lastFire = (t) => { let lo = 0, hi = FIRES.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (FIRES[m][0] <= t) { r = m; lo = m + 1; } else hi = m - 1; } return r; };
  // exhaust bubbles (scenes 1 and 6 while the engine runs): one every ≈0,07 s, size + drift from hash
  const BUBS = [];
  for (const [a, b] of [[0, T.stall1], [S[5], T.stop6], [T.run6, S[6]]]) for (let t = a + 0.03, i = 0; t < b; t += 0.055 + 0.04 * hash(i + Math.round(a * 100)), i++) BUBS.push([t, hash(i * 7 + 3), hash(i * 13 + 5)]);
  // wading splashes (bow-wave droplets, scenes 1 and 5), sparks (scene 7), drips
  const SPARKS = [];
  for (let t = T.spark7, i = 0; t < S[7] - 0.3; i++) { SPARKS.push([t, hash(i + 77)]); t += 0.35 + 0.6 * hash(i + 91); }
  const DRIPS = [7.15, 7.75, 23.4, 24.3, 31.0, 47.9, 56.4, 63.3, 72.2];

  // ---------------- car speed / position (mm), scenes 1, 5 ----------------
  const V1 = 5 / 3.6 * 1000;                                                // ≈5 km/h wading
  const V5F = 30 / 3.6 * 1000;                                              // ≈30 km/h (illustrative, wrong)
  const H7 = (t) => (t < T.rise7[1] ? 100 + 50 * seg(t, T.rise7[0], T.rise7[1]) : 150 + 320 * seg(t, T.rise7[1], T.rise7[2]) + 20 * seg(t, T.rise7[2], S[7]));   // water depth scene 7 (mm)
  const v1 = (t) => V1 * (t < T.stall1 ? 1 : Math.max(0, 1 - (t - T.stall1) / 0.25));
  const v5 = (t) => (t < T.fast5 ? V1 : t < T.stall5 ? V1 + (V5F - V1) * sm(seg(t, T.fast5, T.fast5 + 0.6)) : V5F * Math.max(0, 1 - (t - T.stall5) / 0.7));
  const X1 = new Float64Array(NT), X5 = new Float64Array(NT);
  { let a = 0, b = 0; for (let i = 0; i < NT; i++) { const t = i * DT; X1[i] = a; X5[i] = b; a += v1(t) * DT; if (t >= S[4]) b += v5(t) * DT; } }
  const xCar1 = (t) => X1[Math.min(NT - 1, Math.max(0, Math.round(t / DT)))];
  const xCar5 = (t) => X5[Math.min(NT - 1, Math.max(0, Math.round(t / DT)))];

  // rod bend (scenes 4, 8): crank angle from ASTUCK (rod straight) towards TDC; snap at T.snap8
  const crankStuck = (t) => {
    if (t < T.lock4[1]) return -150 + (ASTUCK + 150) * Math.pow(seg(t, T.lock4[0], T.lock4[1]), 1.2);   // piston rises freely, then hits the water
    if (t < T.bend4[0]) return ASTUCK;
    if (t > T.snap8) return 220 * (1 - Math.exp(-(t - T.snap8) / 0.5));                             // rod broken: the crank turns free
    if (t < S[7]) return ASTUCK + (ASTUCK * -0.12) * seg(t, T.bend4[0], T.bend4[1]);
    const a4 = ASTUCK * 0.88; return a4 + (0 - a4) * sm(seg(t, T.crank8[0], T.crank8[1]));
  };
  const chordAt = (a) => { const r = a * Math.PI / 180; return Math.hypot(CR * Math.sin(r), STUCK - CR * Math.cos(r)); };
  const bulge = (a) => { const c = chordAt(a); return c >= ROD ? 0 : Math.sqrt(4 * c * (ROD - c)) / Math.PI; };

  G.XN = { DUR, S, NS, T, scene, clamp, seg, sm, mod, hash, BORE, STROKE, CR, ROD, PCH, GAP, WATER, TDCD, STUCK, ASTUCK, pinDist, FIRE, PINOFF,
    phase, stroke, R1, crank, rate, speedLabel, FIRES, lastFire, BUBS, SPARKS, DRIPS, V1, V5F, v1, v5, H7, xCar1, xCar5, crankStuck, bulge, chordAt };
})(typeof window !== 'undefined' ? window : globalThis);
