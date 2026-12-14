// Shared clock for "Động cơ Harley V-twin" (picture + sound). Everything is a pure function of t (s), no randomness.
// Reference engine (research.md): Milwaukee-Eight 107, V-twin 45°, 100 × 111,1 mm, one common crankpin (fork-and-blade rods),
//   idle 850 v/ph = 5.100 °/s [V/C]. Firing: 315° then 405° (sum 720°) [V/C].
// One crank angle θ(t) (deg, monotone, continuous) drives every scene. θ = 0: cylinder A ("front" in the drawing) at firing TDC.
//   Pin angle on screen (from vertical, clockwise, bike facing right) = θ + 22,5°. Cylinder A axis +22,5°, cylinder B axis −22,5°.
//   Cylinder A fires at θ ≡ 0, cylinder B at θ ≡ 315 (mod 720). Phase φ: 0–180 NỔ · 180–360 XẢ · 360–540 NẠP · 540–720 NÉN.
//   Which cylinder fires first and the rotation direction are [E] (research §3): the drawing never names front/rear.
// Scenes (s): 1 cruiser idling 0–7 · 2 whole-engine cutaway, slow → real 7–15 · 3 one crankpin, fork + blade 15–23
//   4 crank-angle dial 315/405 23–32 · 5 "po-ta-to" pulse strip (real speed) 32–40 · 6 one camshaft, pushrods, 8 valves 40–48
//   7 counter-rotating balancer 48–56 · 8 back outside, rolls away, end card 56–67.
(function (G) {
  const S = [0, 7, 15, 23, 32, 40, 48, 56, 67];
  const DUR = S[8], NS = 8;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const mod = (a, m) => ((a % m) + m) % m;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  // ---------------- engine (mm) ----------------
  const BORE = 100, STROKE = 111.125, CR = STROKE / 2, ROD = 189;          // ROD [E] (drawing only, never on screen)
  const HV = 22.5;                                                          // half of the 45° V
  const BETA = [HV, -HV];                                                   // cylinder axis angles (A, B), from vertical, clockwise
  const FIRE = [0, 315];
  const pinA = (th) => th + HV;                                             // crankpin angle on screen
  const rel = (th, c) => pinA(th) - BETA[c];                                 // angle from that cylinder's TDC
  const pinDist = (a) => { const r = a * Math.PI / 180, s = Math.sin(r); return CR * Math.cos(r) + Math.sqrt(ROD * ROD - CR * CR * s * s); }; // crank centre → piston pin
  const phase = (th, c) => mod(th - FIRE[c], 720);
  const stroke = (ph) => (ph < 180 ? 0 : ph < 360 ? 1 : ph < 540 ? 2 : 3);   // 0 NỔ, 1 XẢ, 2 NẠP, 3 NÉN
  // valve lift (mm), illustrative timing [E] (research §4: not published): intake φ 350–570, exhaust φ 150–370
  const LMAX = 12, IVO = 350, IVC = 570, EVO = 150, EVC = 370;
  const liftI = (ph) => (ph > IVO && ph < IVC ? LMAX * Math.pow(Math.sin(Math.PI * (ph - IVO) / (IVC - IVO)), 2) : 0);
  const liftE = (ph) => (ph > EVO && ph < EVC ? LMAX * Math.pow(Math.sin(Math.PI * (ph - EVO) / (EVC - EVO)), 2) : 0);

  // ---------------- crank angle θ(t) ----------------
  const R1 = 850 * 6;                                                       // 5.100 °/s at 850 v/ph (real idle)
  const SLOW = [1, 20, 30, 20, 1, 30, 12, 1];
  const T = {
    hero1: 1.4, lab1: 2.4,
    ramp2: [11.2, 13.2], hero2: 8.2,
    lab3: [16.6, 17.4, 18.2], hero3: 19.0,
    th4: 23.9, eq4: 27.6, hero4: 24.4,
    strip5: 32.6, hero5: 33.6, lab5: 34.6,
    cam6: 40.4, push6: 41.9, rock6: 43.3, valve6: 44.6, hero6: 45.2,
    bal7: 51.0, hero7: 52.4,
    go8: [56.8, 59.4], drive8: [57.0, 57.6, 58.2, 58.8], hero8: 57.4, card8: 61.4,
  };
  const RPM8 = 2400;                                                        // riding off (illustrative)
  const baseRate = (t) => {
    const s = scene(t);
    if (s === 2) { const u = seg(t, T.ramp2[0], T.ramp2[1]); return R1 / 20 * Math.pow(20, sm(u)); }   // log-even ×20 → ×1
    if (s === 8) return R1 * Math.pow(RPM8 / 850, sm(seg(t, T.go8[0], T.go8[1])));
    return R1 / SLOW[s - 1];
  };
  const DT = 0.0005, NT = Math.ceil(DUR / DT) + 2, TH = new Float64Array(NT), RT = new Float64Array(NT);
  {
    let th = 0; const i4 = Math.round(T.th4 / DT);
    for (let i = 0; i < NT; i++) {
      const t = i * DT, r = baseRate(t);
      if (i === i4) { const want = 720 * Math.ceil(th / 720) + 720 - 80, o = want - th; for (let j = 0; j < i; j++) TH[j] += o; th += o; }  // θ(T.th4) ≡ −100: A fires ≈0,6 s later
      TH[i] = th; RT[i] = r; th += r * DT;
    }
  }
  const crank = (t) => { const x = clamp(t, 0, DUR) / DT, i = Math.min(NT - 2, Math.floor(x)); return TH[i] + (TH[i + 1] - TH[i]) * (x - i); };
  const rate = (t) => RT[Math.min(NT - 1, Math.max(0, Math.round(t / DT)))];
  const slow = (t) => R1 / rate(t);
  function speedLabel(t) {
    const s = scene(t), f = slow(t);
    if (s === 1 || s === 5 || s === 8 || f < 1.15) return 'tốc độ thật';
    if (s === 2 && t > T.ramp2[0]) return 'nhanh dần';                       // ×20 → ×1 (log-even), one readable word instead of a ticking ×N
    return 'chậm lại ×' + SLOW[s - 1];
  }

  // ---------------- bike (mm along the road, scene 8) ----------------
  const V8 = 30 / 3.6 * 1000;                                               // 30 km/h (illustrative)
  const XB = new Float64Array(NT);
  { let x = 0; for (let i = 0; i < NT; i++) { const t = i * DT; XB[i] = x; x += V8 * sm(seg(t, T.go8[0], T.go8[1] + 0.6)) * DT; } }
  const xBike = (t) => XB[Math.min(NT - 1, Math.max(0, Math.round(t / DT)))];

  // ---------------- sound / picture events ----------------
  // fire: every firing [t, 'fire', c, rate]; ivo/evo: valve opening (scene 6); tdc: crankpin passes a cylinder axis
  const EVENTS = [], FIRES = [];
  {
    const st = 0.0002;
    let a = crank(0);
    for (let i = 1; i * st <= DUR; i++) {
      const t = i * st, b = crank(t);
      for (let c = 0; c < 2; c++) {
        if (Math.floor((b - FIRE[c]) / 720) > Math.floor((a - FIRE[c]) / 720)) { EVENTS.push([t, 'fire', c, rate(t)]); FIRES.push([t, c]); }
        for (const [ev, ang] of [['ivo', IVO], ['evo', EVO]]) if (Math.floor((b - FIRE[c] - ang) / 720) > Math.floor((a - FIRE[c] - ang) / 720)) EVENTS.push([t, ev, c, rate(t)]);
        const off = BETA[c] - HV;                                            // pin on the axis of c: θ ≡ off (mod 360)
        if (Math.floor((b - off) / 360) > Math.floor((a - off) / 360)) EVENTS.push([t, 'tdc', c, rate(t)]);
      }
      a = b;
    }
  }
  // index of the last firing at or before t (binary search)
  const lastFire = (t) => { let lo = 0, hi = FIRES.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (FIRES[m][0] <= t) { r = m; lo = m + 1; } else hi = m - 1; } return r; };

  G.HV = { DUR, S, NS, T, scene, clamp, seg, sm, mod, BORE, STROKE, CR, ROD, HV, BETA, FIRE, pinA, rel, pinDist, phase, stroke,
    liftI, liftE, LMAX, IVO, IVC, EVO, EVC, R1, SLOW, crank, rate, slow, speedLabel, xBike, V8, RPM8, EVENTS, FIRES, lastFire };
})(typeof window !== 'undefined' ? window : globalThis);
