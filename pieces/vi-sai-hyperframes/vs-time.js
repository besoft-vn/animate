// Shared clock for the final-drive & differential video (picture + sound). Toyota Vios 1.5 MT (1NZ-FE), FWD transaxle.
// Everything is a pure function of t (s). Numbers from research.md:
//   final drive i0 = 4.312 [V Yaris NCP91 / E Vios] · tooth counts 16/69 [E, drawing only] · spider 10 / side gear 14 [E, drawing only]
//   tyre 1.894 m per turn [C] · track 1.47 m [V/E] · corner R = 10 m at 20 km/h [E chosen]
//   100 km/h: wheels/case 880 rpm [C], output-shaft pinion 3 794 rpm [C], engine in 5th 3 092 rpm [C]
//   20 km/h straight: case = both wheels = 176 rpm [C]; corner: inner 163.0, outer 188.9, case 176.0 [C]; spiders 18 rpm [C]
//   ice: engine 2 000 rpm in 1st → case 131 rpm, dry wheel 0, ice wheel 262 rpm [C]
// Sign convention for display angles: + = "forward" (the direction the wheels turn when the car drives forward).
// Display speed factor kd(t): real speed (1) everywhere except the final drive (1/90). The differential section is
// drawn in the frame of the rotating case, so only the relative motion (side gears ±Δ, spiders 1,4·Δ) shows there.
(function (G) {
  const DUR = 57;
  const T = {
    s2: 6.4, s3: 14.4, xo: 14.1, asm0: 14.8, asm1: 17.3, s4: 22.0, s5: 28.5, s5b: 35.5, s6: 40.0, s7: 46.3, card: 51.8, end: 57,
    arc0: 1.6, arc1: 1.6 + Math.PI / 2 / (20 / 3.6 / 10),        // hook: 90° corner takes 2.83 s at 20 km/h, R 10 m [C]
  };
  const I0 = 4.312, ZF = [16, 69], ZS = 10, ZG = 14, TYRE = 1.894, TRACK = 1.47, RC = 10, WB = 2.55;
  const N20 = 176.0, NIN = 163.0, NOUT = 188.9, N100 = 880, NICE = 131;
  const KS = 1 / 8, KS2 = 1 / 90, KS3 = 30 / 1056;          // opening: case creeps at 30°/s on screen
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const lerp = (a, b, u) => a + (b - a) * u;
  // display factor
  function kd(t) {
    if (t < T.s2) return 1;
    if (t < T.s3) return KS2;
    return 1;                                                // differential: real speed (drawn in the case's frame)
  }
  // corner amount 0..1 (inner wheel slows, outer speeds up)
  function corner(t) {
    if (t < T.s5) return 0;
    if (t < T.s5b) return sm(seg(t, T.s5 + 0.3, T.s5 + 1.3));
    if (t < T.s6) return 1;                                  // the car still corners; the solid axle forces equal speeds (solid())
    if (t < T.s7) return 0;
    return 1;
  }
  const solid = (t) => (t >= T.s5b && t < T.s6 ? 1 : 0);                        // solid axle: equal speeds from the cut
  // real rpm of the differential case
  function nCase(t) {
    if (t < T.s2) return N20;
    if (t < T.s3) return N100;
    if (t < T.s6) return N20;
    if (t < T.s7) return NICE;                                 // ice: values set at the cut
    return N20;
  }
  function nL(t) {                                            // left wheel = inner wheel when turning left
    if (t >= T.s6 && t < T.s7) return 0;                      // dry wheel stands still
    const c = corner(t) * (1 - solid(t));
    return lerp(nCase(t), NIN * nCase(t) / N20, c);
  }
  function nR(t) {                                            // right wheel = outer wheel; on ice in scene 6
    if (t >= T.s6 && t < T.s7) return 2 * nCase(t);
    const c = corner(t) * (1 - solid(t));
    return lerp(nCase(t), NOUT * nCase(t) / N20, c);
  }
  const nSp = (t) => (nR(t) - nCase(t)) * ZG / ZS;            // spider spin on its pin, relative to the case (+ = right-hand about its outward axis)
  const nPin = (t) => nCase(t) * I0;                           // final-drive pinion (output shaft)
  // engine rpm (sound only)
  function ne(t) {
    if (t < T.s2) return 1445;                                 // 20 km/h in 2nd [C]
    if (t < T.s3) return 3092;                                 // 100 km/h in 5th [C]
    if (t < T.s6) return 1445;
    if (t < T.s7) return lerp(900, 2000, sm(seg(t, T.s6 + 0.25, T.s6 + 0.95)));
    if (t < T.card) return 1445;
    return lerp(1445, 900, sm(seg(t, T.card, T.card + 1.5)));
  }
  // car speed for the pictograms (m/s, real) and yaw rate (deg/s, real)
  const vCar = (t) => (t >= T.s6 && t < T.s7 ? 0 : 20 / 3.6);
  const yawRate = (t) => (corner(t) > 0 ? vCar(t) / RC * 180 / Math.PI * (t < T.s5 ? 0 : 1) : 0);
  // integrated display angles (deg) and distances
  const DTS = 1 / 1200, N = Math.ceil((DUR + 1) / DTS);
  const AC = new Float64Array(N + 1), AL = new Float64Array(N + 1), AR = new Float64Array(N + 1), AS = new Float64Array(N + 1), AP = new Float64Array(N + 1);
  const DI = new Float64Array(N + 1), YW = new Float64Array(N + 1), AE = new Float64Array(N + 1);
  for (let i = 1; i <= N; i++) {
    const tm = (i - 0.5) * DTS, k = kd(tm);
    AC[i] = AC[i - 1] + nCase(tm) * 6 * k * DTS; AL[i] = AL[i - 1] + nL(tm) * 6 * k * DTS; AR[i] = AR[i - 1] + nR(tm) * 6 * k * DTS;
    AS[i] = AS[i - 1] + nSp(tm) * 6 * k * DTS; AP[i] = AP[i - 1] + nPin(tm) * 6 * k * DTS;
    DI[i] = DI[i - 1] + vCar(tm) * k * DTS; YW[i] = YW[i - 1] + yawRate(tm) * k * DTS; AE[i] = AE[i - 1] + ne(tm) * 6 * DTS;
  }
  const look = (arr) => (t) => { const x = clamp(t, 0, DUR) / DTS, i = Math.min(N - 1, Math.floor(x)), u = x - i; return arr[i] + (arr[i + 1] - arr[i]) * u; };
  G.VS = { DUR, T, I0, ZF, ZS, ZG, TYRE, TRACK, RC, WB, N20, NIN, NOUT, N100, NICE, KS, KS2, KS3, kd, corner, solid, nCase, nL, nR, nSp, nPin, ne, vCar, yawRate,
    angC: look(AC), angL: look(AL), angR: look(AR), angS: look(AS), angP: look(AP), dist: look(DI), yaw: look(YW), angE: look(AE) };
})(typeof window !== 'undefined' ? window : globalThis);
