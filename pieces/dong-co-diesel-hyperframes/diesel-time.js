// Shared clock + engine data for the diesel video (picture + sound).
// Engine: Yanmar TF120 class (research.md): horizontal single cylinder, 4-stroke DI diesel, 92 x 96 mm, eps 17.7,
// 2400 rpm, injection 17° BTDC, nozzle opens at 200 kgf/cm². PHI(t) = crank angle in degrees (monotone);
// mod 720: 0 = TDC at the start of intake, 360 = firing TDC.
(function (G) {
  const DUR = 48;
  const C0 = 72000;                                   // explained cycle base (≡ 0 mod 720)
  const RPM = 2400, REAL = RPM * 6;                   // 14,400 °/s
  const E = {
    eps: 17.7, n: 1.35, T1: 303.15,                   // compression ratio [V], polytropic index, intake air 30 °C [E]
    IVO: -15, IVC: 225, EVO: 495, EVC: 735,           // valve timing, typical [E]
    INJ: 343, INJ_END: 363,                           // injection 17° BTDC [V] → ~20° long [E]
    SOC: 357,                                         // start of combustion after ~1 ms = 14° delay [E/C]
    PK: 368,                                          // pressure peak ~8° ATDC [E]
  };
  const T = { out: 0, cut: 4.6, parts: 6.6, intake: 9.3, comp: 13.5, inj: 20.2, power: 25.5, exh: 29.5, pump: 33.0, back: 40.4, wrap: 44.6, end: 48 };
  const K = [
    [0.0, C0 - 30 - 36000 - REAL * 3.0, REAL],
    [3.0, C0 - 30 - 36000, REAL],
    [8.5, C0 - 30, 40],                               // slowed for the look inside
    [9.5, C0 + 10, 40],                               // intake begins
    [13.5, C0 + 180, 45],                             // BDC
    [19.5, C0 + 335, 20],                             // compression
    [20.5, C0 + 343, 5],                              // injection starts (17° BTDC)
    [23.5, C0 + 357, 5],                              // ignition delay ~14° (≈1 ms at speed)
    [25.5, C0 + 375, 15],
    [29.5, C0 + 540, 55],                             // power stroke ends (BDC)
    [33.0, C0 + 720, 50],                             // exhaust ends
    [36.5, C0 + 720 + 330, 55],                       // pump close-up: next cycle
    [38.5, C0 + 720 + 370, 15],                       // pump delivery 343→363 in slow motion
    [40.2, C0 + 1440, 300],                           // back in the section, speeding up
    [42.0, C0 + 1440 + 10800, REAL],                  // real speed (section), then the casing goes back on
    [DUR, C0 + 1440 + 10800 + REAL * 6, REAL],
  ];
  function PHI(t) {
    if (t <= K[0][0]) return K[0][1] + K[0][2] * (t - K[0][0]);
    if (t >= K[K.length - 1][0]) { const k = K[K.length - 1]; return k[1] + k[2] * (t - k[0]); }
    let i = 0; while (t > K[i + 1][0]) i++;
    const [t0, p0, m0] = K[i], [t1, p1, m1] = K[i + 1], h = t1 - t0, s = (t - t0) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
  }
  const SPEED = (t) => (PHI(t + 0.0005) - PHI(t - 0.0005)) / 0.001;     // deg/s
  const mod = (a, n) => ((a % n) + n) % n;
  // geometry-independent cylinder volume ratio V/Vc (crank-slider, l/r 3.6)
  const LR = 3.6;
  const xs = (ph) => { const th = ph * Math.PI / 180; return 1 - Math.cos(th) + LR - Math.sqrt(LR * LR - Math.sin(th) ** 2); };   // piston travel / r
  const vol = (ph) => 1 + (E.eps - 1) * xs(ph) / 2;                       // V / Vc
  // air state during compression (polytropic)
  const airT = (ph) => E.T1 * Math.pow(vol(180) / vol(ph), E.n - 1) - 273.15;   // °C
  const airP = (ph) => Math.pow(vol(180) / vol(ph), E.n);                       // bar (p1 = 1 bar)
  G.DIESEL = { DUR, C0, REAL, RPM, E, T, K, PHI, SPEED, mod, LR, xs, vol, airT, airP };
})(typeof window !== 'undefined' ? window : globalThis);
