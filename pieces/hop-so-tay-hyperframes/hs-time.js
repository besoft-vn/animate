// Shared clock for the manual-gearbox video (picture + sound). Toyota Vios 1.5 (1NZ-FE), 5-speed 2-shaft FWD transaxle.
// Everything is a pure function of t (s). Ratios [V]: 3.545 · 1.904 · 1.310 · 0.969 · 0.815 · R 3.250. Final drive 4.312 [E].
// Tooth counts (drawing aids only, [E]): 11/39 · 21/40 · 29/38 · 32/31 · 27/22 · R 12→idler→39 · final 16/69.
//
// Signed angles, all seen from the rear (right) end of the shafts: input shaft turns +. The output shaft in a forward gear
// turns − (one mesh = one reversal); in reverse it turns + (idler adds a second reversal).
// Slowed scenes (t < T.s6): parts turn on screen at KS = 1/90 of the real speed (3 000 rpm → 200°/s). Readouts show real rpm.
// Real-speed ending (t ≥ T.s6): real speeds, motion blur.
(function (G) {
  const DUR = 55;
  const T = {
    open: 5.0, s3: 14.0, s4: 20.0,
    cut1: 20.3, sel1a: 20.75, sel1b: 21.05, lev1a: 21.1, lev1b: 21.55, sy1a: 22.4, sy1b: 24.4, sl1a: 24.55, sl1b: 25.1,
    eng1a: 26.0, eng1b: 27.2, acc1a: 27.3, acc1b: 29.6,
    s5: 30.0, cut2: 30.2, out1a: 30.6, out1b: 31.1, lev2a: 31.2, lev2b: 31.6, sy2a: 31.8, sy2b: 33.4, sl2a: 36.2, sl2b: 36.7,
    eng2a: 37.4, eng2b: 38.0,
    clash0: 33.7, clashHit: 34.75, clash1: 36.0,
    s6: 39.0, g2: 41.2, g3: 42.3, g4: 43.4, g5: 44.5, stop: 46.9, brake: 2.3, rev: 49.3, revGo: 49.7, card: 51.3, end: 55,
  };
  const I = [0, 3.545, 1.904, 1.310, 0.969, 0.815], IR = 3.25, I0 = 4.312;
  const Z = [null, [11, 39], [21, 40], [29, 38], [32, 31], [27, 22]], ZR = [12, 18, 39], ZF = [16, 69];
  const KS = 1 / 90, N1 = 3000, NOUT = N1 / I[1], N2 = NOUT * I[2];          // 846.3 rpm, 1 611.3 rpm [C]
  const TYRE = 1.894;                                                          // m per wheel turn [C]
  const kmhAt = (n, i) => n * TYRE * 60 / 1000 / (i * I0);
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  // ---------- sleeve 1-2 axial offset (world px; − = toward 1st). contact ±3 (chamfers touch the blocker), locked ±18.
  const SC = 3, SL = 18;
  function s12(t) {
    if (t < T.lev1a) return 0;
    if (t < T.lev1b) return -SC * sm(seg(t, T.lev1a, T.lev1b));
    if (t < T.sl1a) return -SC - 0.6 * sm(seg(t, T.lev1b, T.sy1a));           // blocker squeezed onto the cone
    if (t < T.sl1b) return lerp(-SC - 0.6, -SL, sm(seg(t, T.sl1a, T.sl1b)));
    if (t < T.out1a) return -SL;
    if (t < T.out1b) return -SL * (1 - sm(seg(t, T.out1a, T.out1b)));
    if (t < T.lev2a) return 0;
    if (t < T.lev2b) return SC * sm(seg(t, T.lev2a, T.lev2b));
    if (t < T.sl2a) return SC + 0.6 * sm(seg(t, T.lev2b, T.sy2a));
    if (t < T.sl2b) return lerp(SC + 0.6, SL, sm(seg(t, T.sl2a, T.sl2b)));
    return SL;
  }
  // which gear is locked by the 1-2 sleeve (dog teeth overlap)
  const locked = (t) => (t >= T.s6 ? 0 : s12(t) <= -10 ? 1 : s12(t) >= 10 ? 2 : 0);
  // clutch engagement 0..1
  function clutch(t) {
    if (t < T.cut1) return 1;
    if (t < T.eng1a) return 1 - sm(seg(t, T.cut1, T.cut1 + 0.3));
    if (t < T.cut2) return sm(seg(t, T.eng1a, T.eng1b));
    if (t < T.eng2a) return 1 - sm(seg(t, T.cut2, T.cut2 + 0.25));
    return sm(seg(t, T.eng2a, T.eng2b));
  }
  // input shaft rpm (real)
  function nIn(t) {
    if (t < T.cut1) return 1000;
    if (t < T.sy1a) return 1000 - 40 * seg(t, T.cut1, T.sy1a);                // free, coasting (oil drag)
    if (t < T.sy1b) return 960 * (1 - sm(seg(t, T.sy1a, T.sy1b)));            // synchro stops 1st gear → input to 0 (car stands)
    if (t < T.eng1a) return 0;
    if (t < T.acc1a) return 1000 * sm(seg(t, T.eng1a, T.eng1b));             // clutch takes up, car moves off in 1st
    if (t < T.sy2a) return 1000 + (N1 - 1000) * sm(seg(t, T.acc1a, T.acc1b));
    if (t < T.s6) return N1 + (N2 - N1) * sm(seg(t, T.sy2a, T.sy2b));         // synchro brakes input 3 000 → 1 611
    if (t < T.stop) return N1;                                                // ending: engine rpm
    if (t < T.rev) return lerp(N1, 800, sm(seg(t, T.stop, T.stop + 0.6)));   // clutch down, braking: engine to idle
    return lerp(800, 1500, sm(seg(t, T.rev, T.rev + 0.3)));                  // reverse selected, 1 500 rpm
  }
  // gearbox input shaft rpm (= engine while the clutch is engaged)
  function nG(t) {
    if (t < T.s6) return nIn(t);
    if (t < T.stop) return N1;
    if (t < T.rev) return N1 * (1 - seg(t, T.stop, T.stop + T.brake));      // car brakes to a stop (≈1,2 g, constant), still in 5th
    return 1500 * revGo(t);                                                   // clutch takes up in reverse
  }
  // output shaft rpm, signed (forward = −)
  function nOut(t) {
    if (t < T.eng1a) return 0;
    if (t < T.cut2) return -nIn(t) / I[1];
    if (t < T.s6) return -NOUT;                                               // car coasting while the clutch is out
    const g = gearEnd(t);
    return g === 'R' ? nG(t) / IR : -nG(t) / I[g];
  }
  // engine rpm (sound only)
  function ne(t) {
    if (t < T.eng1a) return 1000;
    if (t < T.eng1b) return lerp(1150, nIn(t), sm(seg(t, T.eng1a, T.eng1b)));
    if (t < T.cut2) return nIn(t);
    if (t < T.eng2a) return N1 + (1150 - N1) * sm(seg(t, T.cut2, T.cut2 + 1.6));
    if (t < T.s6) return lerp(1150, N2, sm(seg(t, T.eng2a, T.eng2b)));
    return nIn(t);
  }
  // ---------- ending: gear shown, car speed (km/h, signed), wheel torque
  function gearEnd(t) { return t < T.g2 ? 1 : t < T.g3 ? 2 : t < T.g4 ? 3 : t < T.g5 ? 4 : t < T.rev ? 5 : 'R'; }
  function revGo(t) { return sm(seg(t, T.revGo, T.revGo + 0.8)); }
  const VT = [0, 22, 42, 60, 82, 97], TQ = [0, 2050, 1100, 760, 560, 470];   // [C] at 3 000 rpm, i0 4.312 [E] → shown with ≈
  function vEnd(t) {                                                          // smoothed so the road does not jump
    if (t < T.s6) return 0;
    let v = kmhAt(N1, I[1]) * sm(seg(t, T.s6, T.s6 + 0.5));
    for (const [tg, g] of [[T.g2, 2], [T.g3, 3], [T.g4, 4], [T.g5, 5]]) v = lerp(v, kmhAt(N1, I[g]), sm(seg(t, tg - 0.1, tg + 0.35)));
    v = lerp(v, 0, seg(t, T.stop, T.stop + T.brake));
    return lerp(v, -kmhAt(1500, IR), revGo(t));
  }
  const kdisp = (t) => (t < T.s6 ? KS : 1);
  // ---------- integrated display angles (deg) on a fine grid
  const DTS = 1 / 1200, N = Math.ceil((DUR + 1) / DTS);
  const AI = new Float64Array(N + 1), AG = new Float64Array(N + 1), AO = new Float64Array(N + 1), CX = new Float64Array(N + 1);
  for (let i = 1; i <= N; i++) {
    const tm = (i - 0.5) * DTS, k = kdisp(tm);
    AI[i] = AI[i - 1] + nIn(tm) * 6 * k * DTS; AG[i] = AG[i - 1] + nG(tm) * 6 * k * DTS; AO[i] = AO[i - 1] + nOut(tm) * 6 * k * DTS;
    CX[i] = CX[i - 1] + vEnd(tm) / 3.6 * DTS;
  }
  const look = (arr) => (t) => { const x = clamp(t, 0, DUR) / DTS, i = Math.min(N - 1, Math.floor(x)), u = x - i; return arr[i] + (arr[i + 1] - arr[i]) * u; };
  const angIn = look(AI), angG = look(AG), angOut = look(AO), carX = look(CX);
  // speed of the gear being synchronised and of the sleeve (= output shaft), real rpm, unsigned
  function syncPair(t) {
    if (t < T.s5) return { gear: nIn(t) / I[1], sleeve: Math.abs(nOut(t)), g: 1 };
    return { gear: nIn(t) / I[2], sleeve: Math.abs(nOut(t)), g: 2 };
  }
  G.HS = { DUR, T, I, IR, I0, Z, ZR, ZF, KS, N1, N2, NOUT, VT, TQ, SC, SL, s12, locked, clutch, nIn, nG, nOut, ne, gearEnd, revGo, vEnd, kmhAt, kdisp, angIn, angG, angOut, carX, syncPair };
})(typeof window !== 'undefined' ? window : globalThis);
