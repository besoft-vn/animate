// Shared clock for "Sáu xi lanh đầu kéo" (picture + sound). Everything is a pure function of t (s), no randomness.
// Reference engine (research.md): Cummins ISX15/X15, inline 6, 137 × 169 mm, rod 261,5 mm [V IPD], firing order 1-5-3-6-2-4,
//   cruise 1.400 v/ph = 23,3 crank rev/s = 8.400 °/s = 70 firings/s [C].
// One crank angle θ(t) (deg, monotone, continuous) drives every scene. Cylinder c is at φ_c = θ − FIRE[c−1] (mod 720) of its own cycle:
//   φ 0–180 NỔ · 180–360 XẢ · 360–540 NẠP · 540–720 NÉN (φ = 0: firing TDC). research §2.
// Scenes (s): 1 truck running 0–7 · 2 one cylinder, 4 strokes 7–16 · 3 crankshaft, 120° 16–24 · 4 pairs 24–32
//   5 firing order + phase wheel (hold on "1 nổ — 6 đang nạp") 32–41 · 6 torque strip 41–50 · 7 camshaft + 24 valves 50–58
//   8 speed-up to real speed, back to the truck, end card 58–66.
(function (G) {
  const S = [0, 7, 16, 24, 32, 41, 50, 58, 66];
  const DUR = S[8], NS = 8;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const mod = (a, m) => ((a % m) + m) % m;
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };

  // ---------------- engine (mm) ----------------
  const BORE = 137, STROKE = 169, CR = STROKE / 2, ROD = 261.5, LAM = CR / ROD, CLR = 9;
  const pistonS = (phDeg) => { const a = phDeg * Math.PI / 180, s = Math.sin(a); return CR * (1 - Math.cos(a)) + ROD - Math.sqrt(ROD * ROD - CR * CR * s * s); }; // 0 at TDC, 169 at BDC
  // FIRE[c−1]: crank angle of cylinder c's firing TDC (1:0 · 5:120 · 3:240 · 6:360 · 2:480 · 4:600)
  const FIRE = [0, 480, 240, 600, 120, 360];
  const ORDER = [1, 5, 3, 6, 2, 4];
  const PAIRS = [[1, 6], [2, 5], [3, 4]];
  const phase = (th, c) => mod(th - FIRE[c - 1], 720);
  const stroke = (ph) => (ph < 180 ? 0 : ph < 360 ? 1 : ph < 540 ? 2 : 3);   // 0 NỔ, 1 XẢ, 2 NẠP, 3 NÉN
  // valve lift (mm, illustrative timing [E] research §5): intake IVO 15° BTDC → IVC 30° ABDC (φ 345–570), exhaust EVO 50° BBDC → EVC 15° ATDC (φ 130–375)
  const LMAX = 14;
  const IVO = 345, IVC = 570, EVO = 130, EVC = 375;
  const liftI = (ph) => (ph > IVO && ph < IVC ? LMAX * Math.pow(Math.sin(Math.PI * (ph - IVO) / (IVC - IVO)), 2) : 0);
  const liftE = (ph) => (ph > EVO && ph < EVC ? LMAX * Math.pow(Math.sin(Math.PI * (ph - EVO) / (EVC - EVO)), 2) : 0);

  // ---------------- crank angle θ(t) ----------------
  const R1 = 1400 * 6;                                    // °/s at 1.400 v/ph (real speed)
  const SLOW = [1, 100, 20, 20, 40, 40, 60, 60];          // slow-down factor per scene (scene 8 ramps 60 → 1)
  const T = {
    hero1: 1.6, hood1: [3.2, 4.6],
    th2: 7.25,                                            // cylinder 1 at the start of NẠP (φ = 360)
    lb2: 7.6, hero2: 8.2,
    hero3: 17.4, endv3: [17.0, 18.0],
    pist4: [24.0, 24.9], pair4: [25.3, 27.3, 29.3, 31.3], hero4: 25.0,
    h5: 34.0,                                             // after this the wheel slows near θ ≡ 0 (mod 720): hold on "1 nổ — 6 đang nạp"
    hero5: 32.6,
    cur6: 41.4, hero6: 44.0,
    hero7: 51.6, lb7: [52.2, 52.8, 53.4],
    ramp8: [58.4, 61.0], hero8: 59.8, back8: [61.2, 62.4], card8: 60.9,
  };
  // hold window (angle-based, like the brake slow-down in the sibling piece): ×40 → ×300 for θ ≡ −5…55 (mod 720)
  const GMIN = 40 / 300;
  const gHold = (th) => { let a = mod(th, 720); if (a > 360) a -= 720; if (a < -45 || a > 100) return 1; if (a < -5) return 1 - (1 - GMIN) * sm((a + 45) / 40); if (a <= 55) return GMIN; return GMIN + (1 - GMIN) * sm((a - 55) / 45); };
  const baseRate = (t) => {
    const s = scene(t);
    if (s < 8) return R1 / SLOW[s - 1];
    const u = seg(t, T.ramp8[0], T.ramp8[1]);
    return R1 / 60 * Math.pow(60, sm(u));                 // log-even ×60 → ×1
  };
  const DT = 0.0005, NT = Math.ceil(DUR / DT) + 2, TH = new Float64Array(NT), RT = new Float64Array(NT);
  let holdState = 0, tHoldA = 0, tHoldB = 0;              // 0 before, 1 inside, 2 done
  {
    let th = 0; const i2 = Math.round(T.th2 / DT);
    for (let i = 0; i < NT; i++) {
      const t = i * DT; let r = baseRate(t);
      if (i === i2) { const o = 360 - th; for (let j = 0; j < i; j++) TH[j] += o; th += o; }   // θ(T.th2) = 360: cylinder 1 starts its intake stroke
      if (scene(t) === 5 && t >= T.h5 && holdState < 2) {
        const g = gHold(th);
        if (holdState === 0 && g < 1) { holdState = 1; tHoldA = t; }
        if (holdState === 1 && g >= 1) { holdState = 2; tHoldB = t; }
        if (holdState === 1) r *= g;
      }
      TH[i] = th; RT[i] = r; th += r * DT;
    }
  }
  const crank = (t) => { const x = clamp(t, 0, DUR) / DT, i = Math.min(NT - 2, Math.floor(x)); return TH[i] + (TH[i + 1] - TH[i]) * (x - i); };
  const rate = (t) => RT[Math.min(NT - 1, Math.max(0, Math.round(t / DT)))];
  const slow = (t) => R1 / rate(t);
  T.hold = [tHoldA, tHoldB];
  // speed badge text
  const NICE = [60, 50, 40, 30, 20, 15, 10, 8, 6, 5, 4, 3, 2];
  function speedLabel(t) {
    const s = scene(t), f = slow(t);
    if (s === 1) return 'tốc độ thật';
    if (s === 8) {
      if (f < 1.15) return 'tốc độ thật';
      let best = NICE[0]; for (const n of NICE) if (Math.abs(Math.log(f / n)) < Math.abs(Math.log(f / best))) best = n;
      return 'chậm lại ×' + best;
    }
    const nom = SLOW[s - 1];
    if (s === 5 && f > nom * 1.08) return f > 280 ? 'chậm lại ×300' : t < (T.hold[0] + T.hold[1]) / 2 ? 'chậm dần' : 'nhanh dần';
    return 'chậm lại ×' + nom;
  }

  // ---------------- torque model (research §3b, simplified; shape only) ----------------
  // one cylinder: closed cycle IVC (φ 570) → EVO (φ 130), polytropic n 1,36 / 1,30, Wiebe heat release from 2° BTDC over 55°;
  // open cycle: exhaust 1,6 bar abs, intake 3,0 bar abs. T = (p − 1 bar)·A·dx/dθ.
  const A = Math.PI / 4 * 0.137 * 0.137, Vd = A * 0.169, Vc = Vd / (18.9 - 1);
  const V = (ph) => Vc + A * pistonS(ph) / 1000;
  const dxdth = (ph) => { const a = ph * Math.PI / 180, s = Math.sin(a); return CR / 1000 * (s + LAM * Math.sin(2 * a) / (2 * Math.sqrt(1 - LAM * LAM * s * s))); }; // m/rad
  function cylP(Q) {
    const P = new Float64Array(720);
    for (let ph = 0; ph < 720; ph++) P[ph] = ph >= 130 && ph < 360 ? 1.6e5 : 3.0e5;
    let p = 3.0e5, prevV = V(570), prevX = 0;
    const st = 0.05;
    for (let x = 570; x <= 850 + 1e-9; x += st) {          // 850 = 720 + 130
      const ph = x % 720, v = V(ph), u = (x - 718) / 55, xb = u > 0 ? 1 - Math.exp(-5 * Math.pow(u, 2.5)) : 0;
      const dQ = (xb - prevX) * Q, n = u > 0 ? 1.30 : 1.36;
      p += (-n * p * (v - prevV) + (n - 1) * dQ) / v;
      prevV = v; prevX = xb;
      const k = Math.round(ph); if (Math.abs(ph - k) < st / 2 && k < 720) P[k % 720] = p;
    }
    return P;
  }
  const TQ1 = new Float64Array(720);
  {
    const P = cylP(8800);
    for (let ph = 0; ph < 720; ph++) TQ1[ph] = (P[ph] - 1e5) * A * dxdth(ph);
  }
  const torque1 = (ph) => { const a = mod(ph, 720), i = Math.floor(a), u = a - i; return TQ1[i] * (1 - u) + TQ1[(i + 1) % 720] * u; };
  const torque6 = (th) => { let s = 0; for (let c = 1; c <= 6; c++) s += torque1(th - FIRE[c - 1]); return s; };
  let TMEAN = 0; for (let ph = 0; ph < 720; ph++) TMEAN += TQ1[ph] / 720;   // one cylinder's mean; six = 6×
  let TMAX = 0, TMIN = 0; for (let ph = 0; ph < 720; ph++) { TMAX = Math.max(TMAX, TQ1[ph]); TMIN = Math.min(TMIN, TQ1[ph]); }

  // ---------------- truck (mm along the road) ----------------
  const V80 = 80 / 3.6 * 1000;
  const xTruck = (t) => V80 * t;

  // ---------------- sound events ----------------
  // fire: every firing (cylinder, rate in firings/s); tdc: every 120° (a pair at TDC); valve: every valve opening (scene 7)
  const EVENTS = [];
  {
    const st = 0.0005;
    let a = crank(0);
    for (let i = 1; i * st <= DUR; i++) {
      const t = i * st, b = crank(t);
      for (let c = 1; c <= 6; c++) {
        const fa = Math.floor((a - FIRE[c - 1]) / 720), fb = Math.floor((b - FIRE[c - 1]) / 720);
        if (fb > fa) EVENTS.push([t, 'fire', c, rate(t) / 120]);
        for (const [ev, ang] of [['ivo', IVO], ['evo', EVO]]) {
          const ga = Math.floor((a - FIRE[c - 1] - ang) / 720), gb = Math.floor((b - FIRE[c - 1] - ang) / 720);
          if (gb > ga) EVENTS.push([t, ev, c, rate(t) / 120]);
        }
      }
      if (Math.floor(a / 120) < Math.floor(b / 120)) EVENTS.push([t, 'tdc', mod(Math.round(b / 120), 3), rate(t) / 120]);
      a = b;
    }
  }
  const rpm = (t) => rate(t) / 6;                          // shown-speed equivalent (v/ph ÷ slow factor)

  G.SX = { DUR, S, NS, T, scene, clamp, seg, sm, mod, BORE, STROKE, CR, ROD, CLR, pistonS, FIRE, ORDER, PAIRS, phase, stroke,
    liftI, liftE, LMAX, IVO, IVC, EVO, EVC, R1, SLOW, crank, rate, slow, speedLabel, torque1, torque6, TMEAN, TMAX, TMIN, xTruck, V80, EVENTS, rpm };
})(typeof window !== 'undefined' ? window : globalThis);
