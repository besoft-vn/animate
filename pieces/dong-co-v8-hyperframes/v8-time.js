// Shared clock for "Động cơ V8" (picture + sound). Everything is a pure function of t (s), no randomness.
// Reference engine (research.md §0): 4,6 L V8, 90° V, 94,0 × 83,0 mm (r 41,5), bore pitch 105,5 mm, banks offset 21 mm along the crank,
//   cross-plane crank, idle ≈ 650 v/ph [E] = 3.900 °/s. Rod 141 mm (l/r ≈ 3,4) is [E] (drawing only, never on screen).
// Numbering (GM style, research §4): crankpin p carries cylinder 2p−1 (left bank, "A", odd) and 2p (right bank, "B", even).
//   Firing order used INTERNALLY (never printed): 1-8-4-3-6-5-7-2, one firing every 90°.
//   → crankpin TDC angles of bank A: pin 1 0°, pin 2 270°, pin 3 90°, pin 4 180° (cross-plane "+"), bank B reaches TDC 270° later.
//   → inside one bank the firings are 90 – 180 – 270 – 180° apart (research §4), the flat-plane comparison is 180° even.
// Front view on screen: bank A axis −45°, bank B axis +45° (angles from vertical, clockwise). The crank turns anticlockwise on screen
//   (pin angle α = −45° − (θ − FA_p)), so that bank B comes to TDC 270° after bank A on the same pin. Direction is [E].
// Phase φ = θ − FIRE[c] (mod 720): 0 = firing TDC; only the power stroke (φ 0–≈140) is coloured (the 4 strokes are not re-taught).
// Scenes (s): 1 SUV idling 0–7 · 2 inline 8 vs V8 (≈ ½ length), 90° V 7–15 · 3 whole block in sync ×20 → real 15–25
//   4 two rods, one pin 25–33 · 5 cross-plane crank (side → end view "+") 33–41 · 6 exhaust per bank, 180-90-180-270 41–52
//   7 flat-plane comparison 52–61 · 8 back outside, real speed, drive away, end card 61–71.
(function (G) {
  const S = [0, 7, 15, 25, 33, 41, 52, 61, 72];
  const DUR = S[8], NS = 8;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const mod = (a, m) => ((a % m) + m) % m;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  // ---------------- engine (mm) ----------------
  const BORE = 94, STROKE = 83, CR = STROKE / 2, ROD = 141, PITCH = 105.5, OFF = 21, LAM = CR / ROD;
  const ORDER = [1, 8, 4, 3, 6, 5, 7, 2];
  const FIRE = [0, 0, 0, 0, 0, 0, 0, 0]; ORDER.forEach((c, i) => { FIRE[c - 1] = 90 * i; });   // 1:0 8:90 4:180 3:270 6:360 5:450 7:540 2:630
  const bankOf = (c) => (c % 2 ? 0 : 1), pinOf = (c) => Math.ceil(c / 2);
  const FA = [0, 270, 90, 180];                                 // crank angle (mod 360) at which pin p is at bank-A TDC
  const BETA = [-45, 45];
  const pinAng = (th, p) => -45 - (th - FA[p - 1]);             // deg, from vertical, clockwise on screen
  const relA = (th, c) => pinAng(th, pinOf(c)) - BETA[bankOf(c)];
  const pistonD = (th, c) => { const a = relA(th, c) * Math.PI / 180, s = Math.sin(a); return CR * Math.cos(a) + Math.sqrt(ROD * ROD - CR * CR * s * s); }; // crank axis → piston pin
  const phase = (th, c) => mod(th - FIRE[c - 1], 720);
  const BANKF = [[0, 270, 450, 540], [90, 180, 360, 630]];      // cross-plane firing angles per bank (A, B) in one 720° cycle
  const FLATF = [[0, 180, 360, 540], [90, 270, 450, 630]];      // flat-plane: even 180° per bank, banks alternate
  const EVO = 130;                                              // exhaust valve opens ≈ 50° before BDC [E] (illustrative)
  // self-checks (the comments above must stay true)
  for (let c = 1; c <= 8; c++) { const tdc = FIRE[c - 1]; if (Math.abs(pistonD(tdc, c) - (CR + ROD)) > 1e-6) throw new Error('TDC mismatch ' + c); }
  for (let b = 0; b < 2; b++) { const a = [1, 3, 5, 7].map((x) => x + b).map((c) => FIRE[c - 1]).sort((p, q) => p - q); if (a.join() !== BANKF[b].join()) throw new Error('bank pattern'); }

  // ---------------- crank angle θ(t) ----------------
  const RPM0 = 650, R1 = RPM0 * 6;                              // °/s at idle (real speed)
  const T = {
    hero1: 1.7, hood1: [3.0, 4.6], lab1: 4.4,
    fold2: [8.2, 9.8], lab2: 7.6, ruler2: 10.0, hero2: 10.3, vee2: [12.3, 12.9],
    ramp3: [20.2, 23.4], hero3: 16.6, lab3: [17.4, 18.0],
    lab4: [26.6, 27.4], hero4: 28.2,
    turn5: [35.2, 37.8], hero5: 38.0, lab5: [34.2, 39.0],
    strip6: 41.1, lab6: 42.0, ramp6: [47.6, 49.6],
    cross7: [52.0, 55.4], flat7: [55.4, 61], ramp7: [57.6, 58.8], rev7: [58.8, 60.2], lab7: 52.6, hero7: 56.0,
    chain8: [61.4, 61.8, 62.2, 62.6], go8: [62.8, 64.8], shift8: [64.8, 65.4], hero8: 63.8, card8: 66.0,
  };
  const SLOW6 = 30, SLOW7 = 10;
  const logRamp = (t, a, b, f0) => R1 / f0 * Math.pow(f0, sm(seg(t, a, b)));   // ×f0 → ×1, even in log
  const rpm8 = (t) => {
    if (t < T.go8[0]) return RPM0;
    if (t < T.go8[1]) { const u = seg(t, T.go8[0], T.go8[1]); return RPM0 + (5500 - RPM0) * (1 - Math.pow(1 - u, 1.6)); }
    if (t < T.shift8[1]) return 5500 - (5500 - 2400) * sm(seg(t, T.shift8[0], T.shift8[1]));
    return 2400 - 200 * seg(t, T.shift8[1], DUR);
  };
  const baseRate = (t) => {
    const s = scene(t);
    if (s === 1) return R1;
    if (s === 3) return logRamp(t, T.ramp3[0], T.ramp3[1], 20);
    if (s === 2 || s === 4 || s === 5) return R1 / 20;
    if (s === 6) return logRamp(t, T.ramp6[0], T.ramp6[1], SLOW6);
    if (s === 7) return logRamp(t, T.ramp7[0], T.ramp7[1], SLOW7);
    return rpm8(t) * 6;
  };
  // flat-plane engine of scene 7: same angle as the cross-plane one until the ramp, then up to 3.000 v/ph (illustrative)
  const rateF = (t) => (t < T.rev7[0] ? baseRate(t) : R1 * Math.pow(3000 / RPM0, sm(seg(t, T.rev7[0], T.rev7[1]))));
  const DT = 0.0005, NT = Math.ceil(DUR / DT) + 2, TH = new Float64Array(NT), RT = new Float64Array(NT), THF = new Float64Array(NT), RTF = new Float64Array(NT);
  {
    let th = 0, thf = 0; const i6 = Math.round(S[5] / DT);
    for (let i = 0; i < NT; i++) {
      const t = i * DT, r = baseRate(t), rf = rateF(t);
      if (i === i6) { const o = 720 * Math.ceil(th / 720) + 720 - 60 - th; for (let j = 0; j < i; j++) TH[j] += o; th += o; }   // θ(41 s) ≡ −60: strip starts just before cylinder 1 fires
      if (t < S[6]) thf = th;
      TH[i] = th; RT[i] = r; THF[i] = thf; RTF[i] = rf; th += r * DT; thf += rf * DT;
    }
  }
  const interp = (A, t) => { const x = clamp(t, 0, DUR) / DT, i = Math.min(NT - 2, Math.floor(x)); return A[i] + (A[i + 1] - A[i]) * (x - i); };
  const crank = (t) => interp(TH, t), crankF = (t) => interp(THF, t);
  const rate = (t) => RT[Math.min(NT - 1, Math.max(0, Math.round(t / DT)))];
  const rateFl = (t) => RTF[Math.min(NT - 1, Math.max(0, Math.round(t / DT)))];
  const slow = (t) => R1 / rate(t);
  const rpm = (t) => rate(t) / 6;
  // scene 6 (×30): times at which bank A fires at 270°, 450° and 540° of the first cycle (θ(41 s) ≡ −60°)
  const tAt = (a) => { let lo = S[5], hi = S[6]; const a0 = crank(S[5]) + 60 + a; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (crank(m) < a0) lo = m; else hi = m; } return lo; };
  T.f6 = [0, 270, 450, 540, 720].map(tAt); T.hero6 = T.f6[3];
  // speed pill
  const NICE = [30, 20, 15, 10, 8, 6, 5, 4, 3, 2];
  function speedLabel(t) {
    const s = scene(t), f = slow(t);
    if (s === 1 || s === 8) return 'tốc độ thật';
    if (f < 1.15) return 'tốc độ thật';
    let best = NICE[0]; for (const n of NICE) if (Math.abs(Math.log(f / n)) < Math.abs(Math.log(f / best))) best = n;
    return 'chậm lại ×' + best;
  }

  // ---------------- sound / picture events ----------------
  // [t, kind, cylinder, rate °/s, engine]: 'fire' (cross-plane, every cylinder), 'evo' (exhaust valve opens), 'ffire' (flat-plane bank events, c = bank 1|2)
  const EVENTS = [];
  {
    const st = 0.0005; let a = crank(0), af = crankF(0);
    for (let i = 1; i * st <= DUR; i++) {
      const t = i * st, b = crank(t), bf = crankF(t);
      for (let c = 1; c <= 8; c++) {
        if (Math.floor((a - FIRE[c - 1]) / 720) < Math.floor((b - FIRE[c - 1]) / 720)) EVENTS.push([t, 'fire', c, rate(t)]);
        if (Math.floor((a - FIRE[c - 1] - EVO) / 720) < Math.floor((b - FIRE[c - 1] - EVO) / 720)) EVENTS.push([t, 'evo', c, rate(t)]);
      }
      if (t >= S[6] && t < S[7]) for (let bk = 0; bk < 2; bk++) for (const ang of FLATF[bk]) if (Math.floor((af - ang) / 720) < Math.floor((bf - ang) / 720)) EVENTS.push([t, 'ffire', bk + 1, rateFl(t)]);
      a = b; af = bf;
    }
  }

  // ---------------- SUV (scene 8 drive-away) ----------------
  // speed from rpm in a gear (illustrative): 1st gear at 5.500 v/ph ≈ 45 km/h, 2nd at 2.400 v/ph ≈ 36 km/h
  const vCar = (t) => { if (t < T.go8[0]) return 0; if (t < T.shift8[0]) return (rpm8(t) - RPM0) / (5500 - RPM0) * 12.5; return 12.5 - 2.5 * sm(seg(t, T.shift8[0], T.shift8[1])) + 0.6 * seg(t, T.shift8[1], DUR); };
  const XC = new Float64Array(NT); { let x = 0; for (let i = 0; i < NT; i++) { XC[i] = x; x += vCar(i * DT) * 1000 * DT; } }
  const xCar = (t) => interp(XC, t);

  G.V8 = { DUR, S, NS, T, scene, clamp, seg, sm, mod, BORE, STROKE, CR, ROD, PITCH, OFF, LAM, ORDER, FIRE, bankOf, pinOf, FA, BETA, pinAng, relA,
    pistonD, phase, BANKF, FLATF, EVO, RPM0, R1, SLOW6, SLOW7, crank, crankF, rate, rateFl, slow, rpm, speedLabel, EVENTS, vCar, xCar, rpm8 };
})(typeof window !== 'undefined' ? window : globalThis);
