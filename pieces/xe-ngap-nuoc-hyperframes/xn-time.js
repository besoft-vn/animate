// Shared clock for "Ô tô lội nước mùa lũ: vì sao chết máy?" (picture + sound). Pure functions of t (s), no randomness.
// Reference car (research.md §0): Toyota Vios XP150, 2NR-FE inline-4, 72,5 × 90,6 mm, 374 cm³ per cylinder, ε 11,5 : 1
//   → clearance V_c = 374 / 10,5 ≈ 35,6 ml ≈ 36 ml [E-calc]; as a flat gap over the 41,3 cm² piston = 8,6 mm (drawing).
//   Rod length 136 mm (= 3 × crank radius) is [E], drawing only. Idle 750 v/ph [E], sound/picture only, never on screen.
//   Firing order 1-3-4-2 (inline-4): pins 1,4 at 0°, pins 2,3 at 180°; cylinder c fires at θ ≡ FIRE[c] (mod 720).
// Scenes (s), in the real order as the water rises (one street, the depth gauge ticks up):
//   1 ≈10 cm: car wades in, tyres/brakes wet 0–7 · 2 ≈13 cm: water reaches the underbody (133 mm) → wet connector → spark, dash dark 7–14
//   3 ≈25 cm: tailpipe height — ✓ keep the throttle (bubbles push it out) vs ✕ stop → water runs back up to the engine 14–23
//   4 ≈30 cm (wheel centre): fast → bow wave over the bonnet vs slow ≈5 km/h 23–31 · 5 bow wave reaches the air intake → engine stalls 31–39
//   6 inside: 4-cyl sync → one cylinder compresses air 39–47 · 7 air vs water: water can't compress, piston locked 47–56
//   8 crank again (wrong → rod bends and snaps) 56–63 · 9 ✗ crank vs ✓ off + push + call, end card 63–75.
(function (G) {
  const S = [0, 7, 14, 23, 31, 39, 47, 56, 63, 75];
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
    rise1: [1.2, 5.6], lab1a: 3.0, hero1: 4.8,
    rise2: [7.4, 11.6], hero2: 7.9, lab2b: 9.2, spark2: 10.9, dark2: 11.3, lab2c: 11.5,
    rise3: [14.0, 15.5], lab3a: 14.6, lab3b: 15.3, hero3: 15.8, stop3: 18.4, x3: 18.55, back3: [18.8, 21.6], zoom3: [19.6, 20.4], lab3c: 20.1, eng3: 21.3,
    rise4: [23.0, 24.6], lab4a: 23.9, cmp4: 25.8, lab4b: 26.2, hero4: 26.8,
    lab5: 31.2, fast5: 32.6, wave5: [32.9, 34.1], lab5b: 33.5, suck5: [34.1, 35.5], sput5: [35.0, 35.7], stall5: 35.7,
    ramp6: [40.4, 42.0], cut6: 43.0, comp6: [43.9, 46.3], lab6a: 44.0, lab6b: 44.6, hero6: 45.4,
    lab7a: 47.7, lab7b: 48.1, rise7: [48.6, 50.8], hero7: 51.6, run7: 53.2,
    key8: 56.3, crank8: [56.8, 59.4], snap8: 59.45, lab8a: 56.9, lab8b: 57.5, lab8c: 59.7, hero8: 60.2,
    pA9: 63.3, pB9: 63.9, starts9: [[63.6, 65.0], [65.6, 66.4], [66.6, 67.1]], card9: 67.6,
  };
  // water depth on the street (mm): never drops between outdoor scenes
  const HW = (t) => {
    const s = scene(t), sm2 = (u) => u * u * (3 - 2 * u);
    if (s === 1) return 100 * sm2(seg(t, T.rise1[0], T.rise1[1])) + 3 * seg(t, T.rise1[1], S[1]);
    if (s === 2) return 103 + 57 * seg(t, T.rise2[0], T.rise2[1]) + 5 * seg(t, T.rise2[1], S[2]);
    if (s === 3) return 165 + 90 * sm2(seg(t, T.rise3[0], T.rise3[1])) + 7 * seg(t, T.rise3[1], S[3]);
    if (s === 4) return 262 + 38 * sm2(seg(t, T.rise4[0], T.rise4[1]));
    return 300 + 5 * seg(t, S[4], S[5]);
  };

  // ---------------- crank angle θ(t): idle 750 v/ph real; scene 2 ×20 → real ----------------
  const R1 = 750 * 6;                                                       // 4.500 °/s
  const baseRate = (t) => {
    const s = scene(t);
    if (s === 1 || s === 2 || s === 4) return R1;
    if (s === 3) return t < T.stop3 ? R1 : 0;
    if (s === 5) return t < T.sput5[0] ? R1 * (1 + 1.6 * sm(seg(t, T.fast5, T.fast5 + 0.6))) : t < T.stall5 ? R1 * (2.6 - 2.0 * seg(t, T.sput5[0], T.stall5)) : 0;
    if (s === 6) { if (t >= T.cut6 + 0.6) return 0; const u = seg(t, T.ramp6[0], T.ramp6[1]); return R1 / 20 * Math.pow(20, sm(u)); }
    return 0;
  };
  const DT = 0.0005, NT = Math.ceil(DUR / DT) + 2, TH = new Float64Array(NT), RT = new Float64Array(NT);
  { let th = 0; for (let i = 0; i < NT; i++) { const t = i * DT, r = baseRate(t); TH[i] = th; RT[i] = r; th += r * DT; if (i === Math.round(S[5] / DT)) th = 720 * Math.ceil(th / 720) + 600; } }
  const crank = (t) => { const x = clamp(t, 0, DUR) / DT, i = Math.min(NT - 2, Math.floor(x)); return TH[i] + (TH[i + 1] - TH[i]) * (x - i); };
  const rate = (t) => RT[Math.min(NT - 1, Math.max(0, Math.round(t / DT)))];
  function speedLabel(t) {
    const s = scene(t);
    if (s === 1 || s === 2) return 'tốc độ thật';
    if (s === 3) return t < T.stop3 ? 'tốc độ thật' : 'minh hoạ';
    if (s === 6) return t < T.ramp6[0] ? 'chậm lại ×20' : t < T.ramp6[1] ? 'nhanh dần' : t < T.cut6 ? 'tốc độ thật' : 'chậm lại';
    if (s === 7) return 'chậm lại';
    return 'minh hoạ';
  }

  // ---------------- events shared by picture and sound ----------------
  // fire: [t, cyl] for every firing while the engine turns (scenes 1, 2, 6). In the sputter some firings miss (deterministic).
  const FIRES = [];
  { const st = 0.0002; let a = crank(0); for (let i = 1; i * st <= DUR; i++) { const t = i * st, b = crank(t); for (let c = 0; c < 4; c++) if (Math.floor((b - FIRE[c]) / 720) > Math.floor((a - FIRE[c]) / 720)) { const miss = t > T.sput5[0] && t < T.stall5 && hash(i) < 0.45 * seg(t, T.sput5[0], T.stall5) + 0.2; if (!miss && Math.abs(t - S[5]) > 0.002) FIRES.push([t, c]); } a = b; } }
  const lastFire = (t) => { let lo = 0, hi = FIRES.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (FIRES[m][0] <= t) { r = m; lo = m + 1; } else hi = m - 1; } return r; };
  // exhaust bubbles (scenes 1 and 6 while the engine runs): one every ≈0,07 s, size + drift from hash
  const BUBS = [];
  for (const [a, b] of [[15.0, T.stop3]]) for (let t = a + 0.03, i = 0; t < b; t += 0.055 + 0.04 * hash(i + Math.round(a * 100)), i++) BUBS.push([t, hash(i * 7 + 3), hash(i * 13 + 5)]);
  // wading splashes (bow-wave droplets, scenes 1 and 5), sparks (scene 7), drips
  const SPARKS = [];
  for (let t = T.spark2, i = 0; t < S[2] - 0.3; i++) { SPARKS.push([t, hash(i + 77)]); t += 0.35 + 0.6 * hash(i + 91); }
  const DRIPS = [37.4, 38.3, 54.2, 55.1, 62.2, 71.2];

  // ---------------- car speed / position (mm) ----------------
  const V1 = 5 / 3.6 * 1000;                                                // ≈5 km/h wading
  const V5F = 30 / 3.6 * 1000;                                              // ≈30 km/h (illustrative, wrong)
  const v5 = (t) => (t < T.fast5 ? V1 : t < T.stall5 ? V1 + (V5F - V1) * sm(seg(t, T.fast5, T.fast5 + 0.6)) : V5F * Math.max(0, 1 - (t - T.stall5) / 0.7));
  const X5 = new Float64Array(NT);
  { let b = 0; for (let i = 0; i < NT; i++) { const t = i * DT; X5[i] = b; if (t >= S[4]) b += v5(t) * DT; } }
  const xCar5 = (t) => X5[Math.min(NT - 1, Math.max(0, Math.round(t / DT)))];

  // crank (scene 8): locked at ASTUCK (rod straight), the starter forces it towards TDC → the rod bows (constant length), snaps
  const crankStuck = (t) => {
    if (t > T.snap8) return 220 * (1 - Math.exp(-(t - T.snap8) / 0.5));
    return ASTUCK + (0 - ASTUCK) * sm(seg(t, T.crank8[0], T.crank8[1]));
  };
  const chordAt = (a) => { const r = a * Math.PI / 180; return Math.hypot(CR * Math.sin(r), STUCK - CR * Math.cos(r)); };
  const bulge = (a) => { const c = chordAt(a); return c >= ROD ? 0 : Math.sqrt(4 * c * (ROD - c)) / Math.PI; };

  G.XN = { DUR, S, NS, T, scene, clamp, seg, sm, mod, hash, BORE, STROKE, CR, ROD, PCH, GAP, WATER, TDCD, STUCK, ASTUCK, pinDist, FIRE, PINOFF,
    phase, stroke, R1, crank, rate, speedLabel, FIRES, lastFire, BUBS, SPARKS, DRIPS, V1, V5F, v5, HW, xCar5, crankStuck, bulge, chordAt };
})(typeof window !== 'undefined' ? window : globalThis);
