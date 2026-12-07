// Shared clock for the clutch video (picture + sound). Toyota Vios 1NZ-FE, 5MT: dry single-plate clutch, diaphragm spring,
// hydraulic release (master cylinder → slave cylinder → release fork → release bearing). Everything is a pure function of t (s).
//
// Geometry (side section, axial coordinate z in mm, z = 0 at the flywheel friction face, + toward the gearbox; radius r in mm):
//   disc Ø 212 × 140 mm [V], facing 3.4 mm [E]; diaphragm = rigid lever rotating about the fulcrum ring (rF = 76, zF = 37.24).
//   Real lift ≈ 1.9 mm total [C on E] → drawn ×5.4 ("phóng đại"): finger tips travel 24 mm on screen, plate 12.3 mm.
//   Lever arms drawn: tip 49.1 mm, rim 25.2 mm about the fulcrum (real ratio ≈ 4.5 [E], drawn ≈ 2 so the plate motion shows).
// Speeds: rpm values are the real ones. Slowed scenes (t < T.s4) turn parts on screen KS = 1/24 of real (700 rpm → 175°/s).
// Real-speed ending (t ≥ T.s4): real speeds, car speed v = n_shaft × 0.00743 km/h (1st gear 3.545 [V] × final drive 4.312 [E],
// tyre 185/60R15 ⌀ 603 mm [C]).
(function (G) {
  const DUR = 52;
  const T = { open: 5.0, tour: 6.2, ex0: 8.2, ex1: 9.0, face0: 10.9, face1: 12.7, asm0: 12.7, asm1: 13.7, s1: 14.0, s2: 21.0, pd0: 21.5, pd1: 22.5,
    s3: 30.0, thr0: 30.3, thr1: 31.0, up0: 30.5, bite: 31.5, lock: 35.4, up1: 36.0, s4: 38.0, stall: 38.3, launch: 40.6, ethr0: 40.9, ethr1: 41.3, eup0: 41.3, ebite: 41.6, elock: 42.9, eup1: 43.2,
    acc0: 43.3, acc1: 44.5, shift: 44.6, sp0: 44.65, sp1: 44.95, sy0: 45.05, sy1: 45.5, gsw: 45.3, sup0: 45.6, sbite: 45.9, slock: 46.7, sup1: 47.0,
    card: 48.0, end: 52 };
  const IDLE = 700, RUN = 1000, REV = 1150, KS = 1 / 24, KMH = 0.00743, ITOT = 3.545 * 4.312;
  // gear change 1 → 2 (i2 = 1.904 [V]): shift at 1 900 rpm in 1st (≈14 km/h); in 2nd the same road speed is 1 900·1.904/3.545 ≈ 1 020 rpm
  const NSH = 1900, KMH2 = KMH * 3.545 / 1.904, VSH = NSH * KMH, N2 = VSH / KMH2, NOFF = 1250, SCUT = 44.76;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  // diaphragm lever
  const RF = 76, ZF = 37.24, DT = 49.1, DR = 25.2, SIN0 = Math.sin(12 * Math.PI / 180), TIPMAX = 24, CUSH = 2.4, PB = 0.04;
  const PBITE = PB + (1 - PB) * (CUSH * DT / DR) / TIPMAX;            // pedal position where the plate starts to clamp (≈0.23)
  // pedal 0 = up (engaged), 1 = floor
  function pedal(t) {
    if (t < T.pd0) return 0;
    if (t < T.pd1) return sm(seg(t, T.pd0, T.pd1));
    if (t < T.up0) return 1;
    if (t < T.bite) return 1 + (PBITE - 1) * sm(seg(t, T.up0, T.bite));
    if (t < T.lock) return PBITE + (PB - PBITE) * (0.15 * sm(seg(t, T.bite, T.lock)) + 0.85 * seg(t, T.bite, T.lock));
    if (t < T.up1) return PB * (1 - sm(seg(t, T.lock, T.up1)));
    if (t < T.s4) return 0;
    if (t < T.eup0) return 1;                                          // ending starts in 1st gear, pedal on the floor
    if (t < T.ebite) return 1 + (PBITE - 1) * sm(seg(t, T.eup0, T.ebite));
    if (t < T.elock) return PBITE + (PB - PBITE) * seg(t, T.ebite, T.elock);
    if (t < T.eup1) return PB * (1 - sm(seg(t, T.elock, T.eup1)));
    if (t < T.sp0) return 0;
    if (t < T.sup0) return sm(seg(t, T.sp0, T.sp1));                 // gear change: pedal down
    if (t < T.sbite) return 1 + (PBITE - 1) * sm(seg(t, T.sup0, T.sbite));
    if (t < T.slock) return PBITE + (PB - PBITE) * seg(t, T.sbite, T.slock);
    if (t < T.sup1) return PB * (1 - sm(seg(t, T.slock, T.sup1)));
    return 0;
  }
  function geo(t) {
    const p = pedal(t), dtip = TIPMAX * clamp((p - PB) / (1 - PB));
    const sa = (DT * SIN0 - dtip) / DT, ca = Math.sqrt(1 - sa * sa);
    const rim = [ZF - DR * sa, RF + DR * ca], tip = [ZF + DT * sa, RF - DT * ca];
    const rimMove = rim[0] - (ZF - DR * SIN0);
    const c = 1 - sm(clamp(rimMove / CUSH));                           // clamp force fraction (cushion springs unload first)
    const gap = Math.max(0, rimMove - CUSH), th = 8 + Math.min(rimMove, CUSH), d0 = gap / 2;
    const zp = rim[0] - 24;                                            // pressure plate front face (block 14 + ridge 10)
    const bz = tip[0] + 0.3;                                           // release bearing front face
    const zc = bz + 26, PV = [76, 90], sphi = (PV[0] - zc) / (PV[1] - 36), cphi = Math.sqrt(1 - sphi * sphi);
    const fin = [zc, 36], fout = [PV[0] + 86 * sphi, PV[1] + 86 * cphi];
    return { p, dtip, sa, ca, rim, tip, rimMove, c, gap, th, d0, zp, bz, zc, PV, sphi, cphi, fin, fout, piston: fout[0] - 49.6 };
  }
  // engine and gearbox input shaft speeds (real rpm)
  function ne(t) {
    if (t < T.thr0) return IDLE;
    if (t < T.bite) return IDLE + (REV - IDLE) * sm(seg(t, T.thr0, T.thr1));
    if (t < T.s4) return REV + (RUN - REV) * sm(seg(t, T.bite, T.lock));
    if (t < T.ethr0) return IDLE;
    if (t < T.ebite) return IDLE + (REV - IDLE) * sm(seg(t, T.ethr0, T.ethr1));
    if (t < T.acc0) return REV + (RUN - REV) * sm(seg(t, T.ebite, T.elock));
    if (t < SCUT) return RUN + (NSH - RUN) * sm(seg(t, T.acc0, T.acc1));
    if (t < T.sbite) return NSH + (NOFF - NSH) * sm(seg(t, SCUT, T.sy1));   // foot off the throttle
    if (t < T.slock) return NOFF + (N2 - NOFF) * sm(seg(t, T.sbite, T.slock)); // clutch drags the engine down to the shaft
    return N2 + (REV - N2) * sm(seg(t, T.slock, DUR));
  }
  const CUT = 21.85;                                                   // plate lets go of the disc (clamp force → 0)
  function ni(t) {
    if (t < CUT) return ne(t);
    if (t < T.s3) return IDLE * (1 - sm(seg(t, CUT + 0.3, CUT + 5.6)));   // free disc + shaft coast down (gearbox in neutral, oil drag)
    if (t < T.bite) return 0;                                          // 1st gear selected: shaft held by the stationary car
    if (t < T.s4) return ne(t) * sm(seg(t, T.bite, T.lock));
    if (t < T.ebite) return 0;
    if (t < T.acc0) return ne(t) * sm(seg(t, T.ebite, T.elock));
    if (t < SCUT) return ne(t);
    if (t < T.sy0) return NSH - 40 * seg(t, SCUT, T.sy0);               // free, coasting
    if (t < T.slock) return (NSH - 40) + (N2 - NSH + 40) * sm(seg(t, T.sy0, T.sy1)); // synchro brings the shaft to 2nd-gear speed
    return ne(t);
  }
  const gear = (t) => (t < T.gsw ? 1 : 2);
  const locked = (t) => Math.abs(ne(t) - ni(t)) < 0.5 && geo(t).c > 0.5;
  const kdisp = (t) => (t < T.s4 ? KS : 1);
  const kmh = (t) => (t < T.s4 ? 0 : t < SCUT ? ni(t) * KMH : t < T.slock ? VSH : ni(t) * KMH2);
  // integrals on a fine grid: display angles (deg), heat (slip power, decays), car travel (m), wheel angle (deg)
  const DTS = 1 / 1200, N = Math.ceil((DUR + 1) / DTS);
  const AE = new Float64Array(N + 1), AI = new Float64Array(N + 1), HT = new Float64Array(N + 1), CX = new Float64Array(N + 1), AW = new Float64Array(N + 1);
  for (let i = 1; i <= N; i++) {
    const tm = (i - 0.5) * DTS, e = ne(tm), s = ni(tm), k = kdisp(tm), g = geo(tm);
    AE[i] = AE[i - 1] + e * 6 * k * DTS; AI[i] = AI[i - 1] + s * 6 * k * DTS;
    const P = g.c * Math.max(0, e - s) / 1150;                         // slip power (normalised)
    HT[i] = HT[i - 1] + (P * 1.2 - HT[i - 1] / 1.4) * DTS;
    CX[i] = CX[i - 1] + kmh(tm) / 3.6 * DTS; AW[i] = AW[i - 1] + kmh(tm) / (KMH * ITOT) * 6 * DTS;
  }
  const look = (arr) => (t) => { const x = Math.max(0, t) / DTS, i = Math.min(N - 1, Math.floor(x)), u = x - i; return arr[i] + (arr[i + 1] - arr[i]) * u; };
  const angE = look(AE), angI = look(AI), heatRaw = look(HT), carX = look(CX), angW = look(AW);
  const heat = (t) => clamp(heatRaw(t) / 0.45);
  G.LY = { DUR, T, IDLE, RUN, REV, KS, KMH, ITOT, RF, ZF, DT, DR, TIPMAX, CUSH, PB, PBITE, CUT, pedal, geo, ne, ni, locked, kdisp, kmh, gear, N2, VSH, angE, angI, heat, carX, angW };
})(typeof window !== 'undefined' ? window : globalThis);
