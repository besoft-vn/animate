// Shared clock for "Phanh khí nén" (picture + sound). Pure functions of t (s), no randomness.
// Rig (research.md §9): HOWO 6×4 cab-over tractor + 3-axle semi-trailer, 48 t, 6 axles, 12 brake chambers.
//   tractor axles 0 / −3.225 / −4.575 m, kingpin −3,90 m; trailer axles kingpin −7,62 / −8,93 / −10,24 m; tyres Ø 1.080 mm
// Brake (research §3, §10): drum Ø 420 inside; S-cam; slack adjuster 150 mm; Type 30/30 chamber Ø 206 mm (193,5 cm²)
//   6 bar × 193,5 cm² = 11,6 kN ≈ 1,2 tf on the push-rod [C]; working stroke ≈ 40 mm → camshaft turns 40/150 rad ≈ 15° [C]
// Spring brake (§4): held off by ≥ ≈ 4 bar; starts dragging ≈ 4,5 bar, fully on ≈ 2 bar [E draw values]
// Supply (§2.1): cut-out ≈ 8,5 bar, cut-in ≈ 7 bar, warning ≈ 5,5 bar [E draw values]
// Timing (§6): least favourable chamber ≥ 75 % within 0,6 s (R13) [V] → modelled as delay 0,1 s + lag τ 0,28 s
// Scenes (s): 1 outside 0–8 · 2 one wheel: chamber → rod → slack → S-cam → shoes 8–18 · 3 spring brake 18–28,5
//   4 + compressor & tank 28,5–37 · 5 + foot valve & relay valve 37–45,5 · 6 + trailer lines, hose breaks 45,5–54 · 7 outside, all 12 chambers 54–64
(function (G) {
  const S = [0, 8, 18, 28.5, 37, 45.5, 54, 64];
  const DUR0 = S[7], NS = 7;
  // story clock vs film clock: an extra scene "Khí nén để làm gì?" (applications) is spliced into the film at INS[0] for INS[1] s.
  // All scene functions below run on the story clock (0–64 s); tau(t) maps film time → story time (frozen inside the insert).
  const INS = [S[4], 7], DUR = DUR0 + INS[1];
  const inIns = (t) => t >= INS[0] && t < INS[0] + INS[1];
  const tau = (t) => (t < INS[0] ? t : t < INS[0] + INS[1] ? INS[0] : t - INS[1]);
  const film = (st) => (st < INS[0] ? st : st + INS[1]);   // story time → film time (for sounds)
  // applications scene (film time): consumers light up one by one
  const APP = { t0: INS[0], hero: INS[0] + 0.6, on: [0, 1, 2, 3, 4].map((i) => INS[0] + 0.9 + i * 1.12), door: INS[0] + 0.9 + 4 * 1.12 + 0.35 };
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  // ---------------- rig geometry (mm; x = 0 at the front axle, + forward; y up from the road) ----------------
  const RT = 540;                                  // tyre radius (Ø 1.080) [V]
  const AX = [0, -3225, -4575];                    // tractor axles
  const KP = -3900;                                // kingpin / fifth wheel
  const TAX = [KP - 7620, KP - 8930, KP - 10240];  // trailer axles
  const FRONT = 1450, TR0 = -2700, TR1 = -15100;   // bumper, trailer front, trailer rear [E cab-over overhang, 12,4 m trailer]

  // ---------------- event times ----------------
  const T = {
    // 1 outside, real speed: 30 km/h, brake, stop, release "psssh", pull away
    hero1: 1.0, brk1: 2.4, dec1: [2.6, 5.0], rel1: 5.8, go1: 6.3,
    // 2 one wheel (slowed down): zoom, chamber fills to 6 bar, rod → slack → S-cam → shoes, drum slows; release; drives on
    zoom2: [8.0, 9.8], lb2a: 10.2, air2: [10.8, 11.4], tag2: 11.6, hero2: 12.4, lb2b: 13.2, rel2: 15.6, go2: [16.2, 17.6],
    // 3 spring brake: rear section revealed (air holds spring), air drains → spring pushes the same rod → wheel locks; then before/after
    rev3: [18.2, 18.9], lb3a: 19.1, lb3b: 19.6, drain3: [20.6, 22.4], cmp3: [23.0, 23.7], tags3: 23.9,
    // 4 compressor fills the tank (fast-forward), governor cuts out at 8,5 bar, drain valve spits water
    comp4: 29.0, fill4: [29.2, 33.2], lb4a: 29.5, lb4b: 30.5, hero4: 33.4, drain4: [34.5, 35.9], lb4c: 34.6,
    // 5 foot valve + relay: half pedal ≈ half pressure, full pedal → 75 % in ≈ 0,6 s, release at the relay
    lb5a: 37.6, ped5: [[38.2, 0], [38.6, 0.5], [39.9, 0.5], [40.2, 0], [41.0, 0], [41.2, 1], [44.6, 1], [44.9, 0]], lb5b: 38.9, hero5: 41.9,
    // 6 trailer: red supply + yellow control line; brake tap; pull back; hoses break → trailer brakes itself
    lb6a: 46.1, lb6b: 46.9, tap6: [47.4, 48.1], snap6: 49.2, pull6: [50.5, 51.8], lb6c: 52.0, stop6: 53.4,
    // 7 outside, whole air network: drive, stop with all 12 chambers, hold
    hero7: 55.2, brk7: 56.5, stop7: 59.0, rel7: 59.6, go7: 59.95,
  };
  const SPEED = ['tốc độ thật', 'chậm lại', 'chậm lại', 'tua nhanh', 'chậm lại', 'tốc độ thật', 'tốc độ thật'];

  // ---------------- rig speed (m/s) and distance ----------------
  const V0 = 30 / 3.6;
  function vRig(t) {
    if (t < S[1] + 2) {                            // scene 1 (+ the start of the zoom)
      if (t < T.dec1[0]) return V0;
      if (t < T.dec1[1]) return V0 * (1 - sm(seg(t, T.dec1[0], T.dec1[1])));
      if (t < T.go1) return 0;
      return Math.min(1.5, 0.9 * (t - T.go1) * seg(t, T.go1, T.go1 + 0.6));
    }
    if (t >= S[5] && t < S[6]) return V0 * (1 - sm(seg(t, T.snap6 + 0.1, T.stop6)));
    if (t >= S[6]) return t < T.go7 ? V0 * (1 - sm(seg(t, T.brk7 + 0.2, T.stop7))) : 1.4 * (t - T.go7) * seg(t, T.go7, T.go7 + 0.5);
    return 0;
  }
  // tabulated distance (mm), integrated per scene from its start
  const DT = 0.005, NT = Math.ceil(DUR0 / DT) + 2;
  const XR = new Float64Array(NT);
  { let x = 0; for (let i = 1; i < NT; i++) { const t = i * DT; if ([S[5], S[6]].some((s) => Math.abs(t - s) < DT / 2)) x = 0; x += vRig(t - DT / 2) * DT * 1000; XR[i] = x; } }
  const tab = (A, t) => { const f = clamp(t / DT, 0, NT - 1.001), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
  const xRig = (t) => tab(XR, t);

  // ---------------- brake pressures (bar) ----------------
  // scene 1 (outside): light stop ≈ 4 bar
  const p1 = (t) => 4 * sm(seg(t, T.brk1, T.brk1 + 0.5)) * (1 - sm(seg(t, T.rel1, T.rel1 + 0.3)));
  // scene 2: 6 bar
  const p2 = (t) => 6 * sm(seg(t, T.air2[0], T.air2[1])) * (1 - sm(seg(t, T.rel2, T.rel2 + 0.3)));
  // push-rod stroke (mm): the stroke happens at low pressure (return spring), then the force builds
  const strokeOf = (p) => 40 * sm(clamp((p - 0.3) / 0.9));
  // scene 3: spring-chamber (hold-off) pressure and spring extension
  const ps3 = (t) => (t < S[2] ? 6 : 6 * (1 - sm(seg(t, T.drain3[0], T.drain3[1]))));
  const springOf = (ps) => sm(clamp((4.5 - ps) / 2.5));       // 0 caged (≥ 4,5 bar) … 1 fully applied (≤ 2 bar)
  // scene 5: pedal travel (0…1), signal = 6 bar × travel, chamber through the relay: delay 0,1 s + lag (fill τ 0,28 s, exhaust τ 0,12 s)
  function ped5(t) { const k = T.ped5; if (t <= k[0][0]) return 0; for (let i = 0; i < k.length - 1; i++) if (t < k[i + 1][0]) return lerp(k[i][1], k[i + 1][1], sm(seg(t, k[i][0], k[i + 1][0]))); return 0; }
  const PC5 = new Float64Array(NT);
  { let p = 0; for (let i = 1; i < NT; i++) { const t = i * DT; if (t < S[4] || t > S[5]) { p = 0; PC5[i] = 0; continue; } const tg = 6 * ped5(t - 0.1), tau = tg >= p ? 0.28 : 0.12; p += (tg - p) * (1 - Math.exp(-DT / tau)); PC5[i] = p; } }
  const pc5 = (t) => tab(PC5, t);
  // time from the full-pedal start to 75 % of 6 bar (checked in tools/audio.mjs log)
  let T75 = 0; for (let t = 41.0; t < 43; t += DT) if (pc5(t) >= 4.5) { T75 = t - 41.0; break; }
  // scene 4: tank pressure (fast-forward fill, governor cut-out at 8,5; drain blows a little off)
  const pg4 = (t) => { const u = seg(t, T.fill4[0], T.fill4[1]); return 8.5 * (1 - Math.pow(1 - u, 1.5)) - 0.25 * sm(seg(t, T.drain4[0], T.drain4[1])); };
  // scene 6: red-line pressure, yellow tap, trailer chambers after the break (emergency relay dumps the trailer tank)
  const pRed6 = (t) => 7.5 * (1 - sm(seg(t, T.snap6, T.snap6 + 0.4)));
  const pYel6 = (t) => 2 * sm(seg(t, T.tap6[0], T.tap6[0] + 0.3)) * (1 - sm(seg(t, T.tap6[1], T.tap6[1] + 0.25)));
  const pTr6 = (t) => Math.max(pYel6(t), 6 * sm(seg(t, T.snap6 + 0.12, T.snap6 + 0.55)));
  // scene 7 (released at rel7, the rig drives off at go7): per axle (front, drive ×2, trailer ×3): pressure wave after the pedal (research §6 draw timing)
  const LAG7 = [[0.1, 0.4], [0.15, 0.45], [0.18, 0.48], [0.3, 0.62], [0.33, 0.66], [0.36, 0.7]];
  const p7 = (t, i) => 4.5 * sm(seg(t, T.brk7 + LAG7[i][0], T.brk7 + LAG7[i][1])) * (1 - sm(seg(t, T.rel7, T.rel7 + 0.35)));

  // ---------------- drum angle (scenes 2–3, slowed down), rad ----------------
  const W_SLOW = 1.5;
  function wDrum(t) {
    if (t < S[1]) return vRig(t) / (RT / 1000);
    if (t < T.zoom2[1]) return lerp(vRig(t) / (RT / 1000), W_SLOW, sm(seg(t, S[1] + 0.6, T.zoom2[1])));
    if (t < S[2]) {
      const st = strokeOf(p2(t));
      if (t < T.rel2) return W_SLOW * (1 - sm(seg(t, 11.25, 14.8)));
      return W_SLOW * sm(seg(t, T.go2[0], T.go2[1]));
    }
    // scene 3: drives on until the spring applies (≈ 21,3 s), then stops
    return W_SLOW * (1 - sm(seg(t, 21.35, 22.7)));
  }
  const AD = new Float64Array(NT);
  { let a = 0; for (let i = 1; i < NT; i++) { const t = i * DT; a += wDrum(t - DT / 2) * DT; AD[i] = a; } }
  const aDrum = (t) => tab(AD, t);

  // ---------------- sound events [time, kind, value] ----------------
  const EVENTS = [];
  for (const t of [T.hero1, T.hero2, T.hero4, T.hero5, T.hero7]) EVENTS.push([t, 'hero', 0]);
  EVENTS.push([T.brk1, 'fill', 0.6], [T.rel1, 'psst', 0.8], [T.air2[0], 'fill', 1], [11.25, 'shoe', 1], [T.rel2, 'psst', 0.7]);
  EVENTS.push([21.4, 'shoe', 1.4], [T.cmp3[0] + 0.5, 'cmp', 0], [T.drain3[0], 'dump', 1], [T.fill4[1], 'cutout', 0], [T.drain4[0], 'drainOn', 0]);
  EVENTS.push([38.2, 'pedal', 0.5], [38.32, 'fill', 0.6], [40.0, 'psst', 0.45], [41.0, 'pedal', 1], [41.12, 'fill', 1], [44.6, 'psst', 1]);
  EVENTS.push([T.tap6[0], 'fill', 0.4], [T.tap6[1], 'tick', 0], [T.snap6, 'snap', 0], [T.snap6 + 0.12, 'fill', 1]);
  for (let i = 0; i < 6; i++) EVENTS.push([T.brk7 + LAG7[i][0], 'axle', i]);
  EVENTS.push([T.rel7, 'psst', 1]);
  for (const t of [T.lb2a, T.lb2b, T.lb3a, T.lb3b, T.lb4a, T.lb4b, T.lb4c, T.lb5a, T.lb5b, T.lb6a, T.lb6b, T.lb6c]) EVENTS.push([t, 'label', 0]);

  G.PK = { DUR, DUR0, INS, inIns, tau, film, APP, S, NS, T, SPEED, RT, AX, KP, TAX, FRONT, TR0, TR1, V0, vRig, xRig, p1, p2, strokeOf, ps3, springOf, ped5, pc5, T75, pg4, pRed6, pYel6, pTr6, LAG7, p7, aDrum, wDrum, W_SLOW, EVENTS, scene, clamp, seg, sm, lerp };
})(typeof window !== 'undefined' ? window : globalThis);
