// Shared clock for the windscreen-wiper video (picture + sound). Everything is a pure function of t (s).
// Reference car: Toyota Vios (2013+), blades 24" + 14", tandem [V, search-reported]. Mechanism numbers are typical [E]:
// worm ratio ≈ 60 : 1, sweep ≈ 90°, LO ≈ 40 cycles/min (1.5 s per cycle), HI ≈ 60 cycles/min (1.0 s per cycle).
//
// Crank-rocker four-bar (S2 world px = seen from OUTSIDE the car): crank a = 55 on the worm-wheel shaft O, coupler (drive rod)
// c = 247, rocker b = 80 on the DRIVER pivot P2 (image right), ground |O P2| = 240 → Grashof (55 + 247 ≤ 80 + 240), swing 90.1°.
// O sits below-LEFT of P2; the crank turns counter-clockwise on screen and the rockers/arms sweep up clockwise on screen
// (= counter-clockwise seen from inside, LHD tandem). P1 = passenger pivot, near the middle of the glass. A second rod joins the rocker pins
// of P2 and P1 as a parallelogram, so both arms turn by the same angle (tandem). One crank revolution = one wipe out and back.
// The rest position is one dead point of the linkage (crank and drive rod in line).
//
// Motor model (scenes at real speed): the switch sets a target crank speed; while the switch is off the PARK CAM keeps power on
// (at LO speed) until the crank reaches the rest angle, then the motor is shorted (dynamic brake) and stops there.
(function (G) {
  const DUR = 57;
  const T = { s2: 5.0, s3: 14.0, s4: 24.0, s4b: 28.0, s4c: 31.8, s5: 34.0, wipe5: 37.8, s6: 42.0, m1: 43.2, m2: 45.8, m3: 48.3, m4: 50.8, card: 53.0, end: 57 };
  const LO = 40 / 60, HI = 60 / 60, RATIO = 60;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const DEG = Math.PI / 180;

  // ---------------- four-bar geometry (S2 world coordinates, y down) ----------------
  const P1 = [260, 1120], P2 = [660, 1120], O = [660 - 0.6 * 240, 1120 + 0.8 * 240], LA = 55, LB = 80, LC = 247;
  const OM = [2 * P2[0] - O[0], O[1]];                   // solved in the mirror frame (O right of P2), then mirrored about x = P2
  const mx = (q) => [2 * P2[0] - q[0], q[1]];
  function solve(th) {                                   // th = crank angle in the mirror frame (rad)
    const A = [OM[0] + LA * Math.cos(th), OM[1] + LA * Math.sin(th)];
    const dx = A[0] - P2[0], dy = A[1] - P2[1], d = Math.hypot(dx, dy);
    const x = (LB * LB - LC * LC + d * d) / (2 * d), h = Math.sqrt(Math.max(0, LB * LB - x * x)), ux = dx / d, uy = dy / d;
    const B = [P2[0] + ux * x - uy * h, P2[1] + uy * x + ux * h];
    return { A, B, psi: Math.atan2(B[1] - P2[1], B[0] - P2[0]) };
  }
  // find the rest dead point (rocker at max screen angle)
  let PSIMAX = -1e9, THREST = 0;
  for (let i = 0; i < 36000; i++) { const th = i / 36000 * 2 * Math.PI; let p = solve(th).psi; if (p < 0) p += 2 * Math.PI; if (p > PSIMAX) { PSIMAX = p; THREST = th; } }
  const crankM = (rev) => THREST + 2 * Math.PI * rev;
  const crankAng = (rev) => Math.PI - crankM(rev);      // screen angle: crank turns counter-clockwise on screen
  function link(rev) {
    const s = solve(crankM(rev)); let p = s.psi; if (p < 0) p += 2 * Math.PI;
    return { A: mx(s.A), B: mx(s.B), psi: Math.PI - p, phi: (PSIMAX - p) / DEG };
  }
  const NPH = 7200, PHT = new Float64Array(NPH + 1);
  for (let i = 0; i <= NPH; i++) PHT[i] = Math.max(0, link(i / NPH).phi);
  let SWEEP = 0; for (let i = 0; i <= NPH; i++) SWEEP = Math.max(SWEEP, PHT[i]);
  const phiOf = (rev) => { const f = rev - Math.floor(rev), x = f * NPH, i = Math.min(NPH - 1, Math.floor(x)), u = x - i; return PHT[i] + (PHT[i + 1] - PHT[i]) * u; };

  // ---------------- motor simulation ----------------
  const DT = 1 / 1200;
  // sw(t) → { w: target rev/s from the switch (0 = off), pulse: relay pulse active }
  function simulate(t0, t1, sw) {
    const n = Math.ceil((t1 - t0) / DT) + 1, th = new Float64Array(n), om = new Float64Array(n), pw = new Uint8Array(n), cam = new Uint8Array(n);
    let x = 0, w = 0;
    for (let i = 1; i < n; i++) {
      const t = t0 + (i - 0.5) * DT, s = sw(t), fr = x - Math.floor(x), camClosed = fr > 0.004 && fr < 0.996;
      const target = s.w > 0 ? s.w : s.pulse || camClosed ? LO : 0;
      w += (target - w) * Math.min(1, DT / 0.06);
      if (target === 0 && !camClosed) { w = 0; x = Math.round(x); }
      const xn = x + w * DT;
      // park: switch off and the crank reaches the rest angle → brake, stop exactly there
      if (s.w === 0 && !s.pulse && Math.floor(xn) > Math.floor(x)) { x = Math.floor(xn); w = 0; }
      else x = xn;
      th[i] = x; om[i] = w; pw[i] = (s.w > 0 || s.pulse || camClosed) && w > 0 ? 1 : 0; cam[i] = camClosed ? 1 : 0;
    }
    return { t0, n, th, om, pw, cam };
  }
  const look = (S, arr, t) => { const x = (t - S.t0) / DT; if (x <= 0) return arr[0]; if (x >= S.n - 1) return arr[S.n - 1]; const i = Math.floor(x), u = x - i; return arr[i] + (arr[i + 1] - arr[i]) * u; };
  const lookI = (S, arr, t) => arr[clamp(Math.round((t - S.t0) / DT), 0, S.n - 1)];

  // S1: one pulse → one wipe at LO, the park cam finishes the cycle
  const SA = simulate(0, 6.5, (t) => ({ w: 0, pulse: t >= 1.3 && t < 1.6 }));
  // S3: switch sequence. OFF · LO · HI · OFF (mid-sweep → park) · INT pulses
  // Sim times (real speed). The return-to-park after OFF is shown slowed (video 19.3–21.1 ↔ sim 19.3–20.1), then the
  // video runs 1.0 s behind the sim. SW3 / INT3 exported below are in VIDEO time.
  const SW3S = [[14.8, 'LO'], [17.6, 'HI'], [19.3, 'OFF'], [20.4, 'INT']];
  const INT3S = [20.6];
  const PK0 = 19.3, PK1 = 21.1, PKS = 20.1, PKK = (PKS - PK0) / (PK1 - PK0);
  const warpC = (t) => (t < PK0 ? t : t < PK1 ? PK0 + (t - PK0) * PKK : t - (PK1 - PKS));
  const unwarpC = (s) => (s < PK0 ? s : s < PKS ? PK0 + (s - PK0) / PKK : s + (PK1 - PKS));
  const rateC = (t) => (t >= PK0 && t < PK1 ? PKK : 1);
  function mode3s(t) { let m = 'OFF'; for (const [a, k] of SW3S) if (t >= a) m = k; return m; }
  const mode3 = (t) => mode3s(warpC(t));
  const SW3 = SW3S.map(([a, k]) => [unwarpC(a), k]);
  const INT3 = INT3S.map(unwarpC);
  const SC = simulate(13.0, 25.5, (t) => { const m = mode3s(t); return { w: m === 'LO' ? LO : m === 'HI' ? HI : 0, pulse: m === 'INT' && INT3S.some((p) => t >= p && t < p + 0.3) }; });
  // S5: heavy rain, wipers off, then HI
  const SE = simulate(33.0, 43.5, (t) => ({ w: t >= T.wipe5 && t < 41.7 ? HI : 0, pulse: false }));   // off on the last stroke: parks clear of the pedestrian
  // S2: slowed. smooth speed profile scaled so the crank makes exactly 2 turns from 5.0 to 13.8 (starts and ends at rest)
  const B0 = 5.0, B1 = 13.8, NB = Math.ceil((B1 - B0) / DT);
  const wB = (t) => 0.06 * sm(seg(t, B0, B0 + 0.6)) + 0.30 * sm(seg(t, 8.9, 10.0)) - 0.36 * sm(seg(t, 13.0, B1));
  const BA = new Float64Array(NB + 1); for (let i = 1; i <= NB; i++) BA[i] = BA[i - 1] + Math.max(0, wB(B0 + (i - 0.5) * DT)) * DT;
  const BK = 2 / BA[NB];
  const thB = (t) => { const x = (t - B0) / DT; if (x <= 0) return 0; if (x >= NB) return 2; const i = Math.floor(x), u = x - i; return (BA[i] + (BA[i + 1] - BA[i]) * u) * BK; };
  const omB = (t) => Math.max(0, wB(t)) * BK;
  // S4: slowed ×5 of HI, continuous
  const KS4 = 0.2;
  const thD = (t) => 0.25 + KS4 * (t - T.s4b);
  // S6–S7: LO, continuous
  const thF = (t) => LO * (t - T.s6) + 0.1;

  // track access: which crank drives which scene
  const TR = {
    A: { th: (t) => look(SA, SA.th, t), om: (t) => look(SA, SA.om, t), pw: (t) => lookI(SA, SA.pw, t), cam: (t) => lookI(SA, SA.cam, t), real: true },
    B: { th: thB, om: omB, pw: (t) => (omB(t) > 0.001 ? 1 : 0), cam: () => 1, real: false },
    C: { th: (t) => look(SC, SC.th, warpC(t)), om: (t) => look(SC, SC.om, warpC(t)) * rateC(t), pw: (t) => lookI(SC, SC.pw, warpC(t)), cam: (t) => lookI(SC, SC.cam, warpC(t)), real: true },
    D: { th: thD, om: () => KS4, pw: () => 1, cam: () => 1, real: false },
    E: { th: (t) => look(SE, SE.th, t), om: (t) => look(SE, SE.om, t), pw: (t) => lookI(SE, SE.pw, t), cam: (t) => lookI(SE, SE.cam, t), real: true },
    F: { th: thF, om: () => LO, pw: () => 1, cam: () => 1, real: true },
  };
  const trackAt = (t) => (t < T.s2 ? 'A' : t < T.s3 ? 'B' : t < T.s4 ? 'C' : t < T.s5 ? 'D' : t < T.s6 ? 'E' : 'F');
  const phi = (tr, t) => phiOf(TR[tr].th(t));
  // arm angular speed (deg/s), signed (+ = out-stroke)
  const dphi = (tr, t, h = 1 / 240) => (phi(tr, t + h) - phi(tr, t - h)) / (2 * h);

  G.GM = { DUR, T, LO, HI, RATIO, P1, P2, O, LA, LB, LC, link, phiOf, SWEEP, crankAng, TR, trackAt, phi, dphi, mode3, INT3, SW3, PARK: [PK0, PK1], KS4, clamp, seg, sm };
})(typeof window !== 'undefined' ? window : globalThis);
