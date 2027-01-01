// Shared clock and mechanics of "Xe tay ga tự sang số". Plain script: window.TG (page) / globalThis.TG (Node tools). No drawing here.
// Frame: metres, forward = −z, left = −x, up = y, road at y = 0, vehicle standing at the origin (the road moves). Drive parts are built in mm along
// u = −x (outward to the LEFT, where the belt cover is). Every shaft turns about x; θ > 0 = forward roll = rotation.x of −θ.
(function (G) {
  const DEG = Math.PI / 180, TAU = 2 * Math.PI, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u, seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (q) => { q = clamp(q); return q * q * (3 - 2 * q); }, ss = (t, a, b) => sm(seg(t, a, b));
  const V = { add: (a, b) => a.map((v, i) => v + b[i]), sub: (a, b) => a.map((v, i) => v - b[i]), mul: (a, k) => a.map((v) => v * k), dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: (a) => Math.hypot(...a), nrm: (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, mix: (a, b, u) => a.map((v, i) => lerp(v, b[i], u)) };
  // ------------------------------------------------------------------ cues: lines and words of the narration
  const L = {}; for (const [id, a, b, w] of G.TGL) L[id] = { t0: a, t1: b, w }; const L0 = (id) => L[id].t0, L1 = (id) => L[id].t1;
  // W(line, word | [words to try], n-th, share of the line used when the word is no longer in the text)
  const W = (id, w, n = 1, fb = 0.5) => { for (const q of [].concat(w)) { const h = L[id].w.filter((z) => z[0] === q); if (h.length >= n) return h[n - 1][1]; } W.miss.push(id + ':' + w); return lerp(L0(id), L1(id), fb); }; W.miss = [];
  const DUR = Math.round((L1('end') + 4.0) * 30) / 30;
  // ------------------------------------------------------------------ CVT geometry (mm), see research.md
  const T15 = Math.tan(15 * DEG), BELT = { L: 835 - TAU * 4, w: 20, h: 9, up: 4, teeth: 60, notch: 3.6 }, HW = BELT.w / 2 - BELT.up * T15;   // half width on the pitch line
  const iLo = 2.700, iHi = 0.825, r1Lo = 24, r2Lo = r1Lo * iLo;
  const beltLen = (a, b, C) => { const s = Math.asin((b - a) / C); return 2 * C * Math.cos(s) + Math.PI * (a + b) + 2 * s * (b - a); };
  const bis = (f, a, b) => { for (let k = 0; k < 60; k++) { const m = (a + b) / 2; f(m) < 0 ? a = m : b = m; } return (a + b) / 2; };
  const CD = bis((c) => beltLen(r1Lo, r2Lo, c) - BELT.L, 200, 320);
  const radii = (i) => { const r1 = bis((r) => beltLen(r, r * i, CD) - BELT.L, 15, 70); return [r1, r1 * i]; };
  const r1Hi = radii(iHi)[0], r2Hi = r1Hi * iHi, TRV1 = 2 * (r1Hi - r1Lo) * T15, TRV2 = 2 * (r2Lo - r2Hi) * T15;
  const UF0 = 98.0, UR0 = 98.2;                                                    // belt centre line at the lowest ratio, front and rear
  // rollers: Ø 18 × 14 mm cylinders, centre ρ 24 → 44 mm; ramp plate (fixed) climbs 25°, cam in the movable half does the rest
  const ROL = { n: 6, r: 9, w: 14, a: 24, b: 44, u0: 70, k: Math.tan(25 * DEG) };
  const rolS = (q) => TRV1 * q * (1.32 - 0.32 * q), rolQ = (s) => { const c = clamp(s / TRV1); return (1.32 - Math.sqrt(1.32 * 1.32 - 4 * 0.32 * c)) / 0.64; };
  const rolU = (rho) => ROL.u0 + ROL.k * (rho - ROL.a);
  function cvt(i) {
    const [r1, r2] = radii(i), s1 = 2 * (r1 - r1Lo) * T15, s2 = 2 * (r2Lo - r2) * T15, q = rolQ(s1), rho = lerp(ROL.a, ROL.b, q);
    // u of the four cone faces at radius r: front fixed (outside), front movable (engine side), rear fixed (engine side), rear movable (outside)
    const uf = UF0 + s1 / 2, ur = UR0 + s2 / 2;
    return { i, r1, r2, s1, s2, uf, ur, q, rho, ru: rolU(rho), F1: (r) => UF0 + TRV1 / 2 + HW + (r - r1Hi) * T15, M1: (r) => UF0 - HW - (r - r1Lo) * T15 + s1, F2: (r) => UR0 - HW - (r - r2Lo) * T15, M2: (r) => UR0 + HW + (r - r2Lo) * T15 + s2, slot: s2 / 22 };
  }
  // F1 is fixed: at any ratio the belt's outer flank must lie on it (checked in simcheck)
  // centre line of the belt in (z', y') of the pulley plane: front centre (0,0), rear (CD,0). s = 0 at the top of the front wrap start; runs forward direction (θ > 0)
  function beltPath(c) {
    const { r1, r2 } = c, sn = (r2 - r1) / CD, g = Math.asin(sn), cs = Math.cos(g), st = CD * cs, w1 = Math.PI - 2 * g, w2 = Math.PI + 2 * g, a1 = r1 * w1, a2 = r2 * w2, Lt = a1 + a2 + 2 * st;
    // the top run is touched at angle 90° + g (front) measured from +z' (rearward) to +y'. θ > 0: top moves forward (−z'), over the front, back below
    return { L: Lt, w1, w2, st, at(s) { s = ((s % Lt) + Lt) % Lt;
      if (s < a1) { const a = Math.PI / 2 + g + s / r1; return { p: [r1 * Math.cos(a), r1 * Math.sin(a)], n: [Math.cos(a), Math.sin(a)], u: c.uf, on: 1 }; } s -= a1;
      if (s < st) { const a = Math.PI / 2 + g + w1, n = [Math.cos(a), Math.sin(a)], k = s / st; return { p: [lerp(r1 * n[0], CD + r2 * n[0], k), lerp(r1 * n[1], r2 * n[1], k)], n, u: lerp(c.uf, c.ur, k), on: 0 }; } s -= st;
      if (s < a2) { const a = -Math.PI / 2 - g + s / r2; return { p: [CD + r2 * Math.cos(a), r2 * Math.sin(a)], n: [Math.cos(a), Math.sin(a)], u: c.ur, on: 2 }; } s -= a2;
      const a = Math.PI / 2 + g, n = [Math.cos(a), Math.sin(a)], k = s / st; return { p: [lerp(CD + r2 * n[0], r1 * n[0], k), lerp(r2 * n[1], r1 * n[1], k)], n, u: lerp(c.ur, c.uf, k), on: 0 }; } };
  }
  // ------------------------------------------------------------------ shafts (vehicle frame, y z in m), gears 49/17 × 45/14
  const GEAR = { z1: 17, z2: 49, z3: 14, z4: 45, m1: 1.5, m2: 2.0 }, REDUCE = (GEAR.z2 / GEAR.z1) * (GEAR.z4 / GEAR.z3), a12 = GEAR.m1 * (GEAR.z1 + GEAR.z2) / 2, a34 = GEAR.m2 * (GEAR.z3 + GEAR.z4) / 2;
  const RW = 0.25, AX = { y: RW, z: 0.622 }, SH = { y: 0.262, z: 0.547 }, CR = { y: 0.272, z: SH.z - Math.sqrt((CD / 1000) ** 2 - 0.01 ** 2) }, TILT = Math.atan2(SH.y - CR.y, SH.z - CR.z);
  const CT = (() => { const d = Math.hypot(AX.z - SH.z, AX.y - SH.y) * 1000, a = (a12 * a12 - a34 * a34 + d * d) / (2 * d), h = Math.sqrt(a12 * a12 - a * a), ez = (AX.z - SH.z) * 1000 / d, ey = (AX.y - SH.y) * 1000 / d; return { z: SH.z + (a * ez - h * ey) / 1000, y: SH.y + (a * ey + h * ez) / 1000 }; })();   // counter shaft above
  const ENG = { bore: 53.5, stroke: 55.2, r: 27.6, rod: 100, up: 10 * DEG }, piston = (th) => ENG.r * Math.cos(th) + Math.sqrt(ENG.rod ** 2 - (ENG.r * Math.sin(th)) ** 2);
  const CL = { n: 3, bellIn: 62.5, bellOut: 65.5, pivot: 42, rest: 0.085, lin: 3.8 };   // clutch: shoes turn 0.085 rad about their pins from rest to contact
  // where the pinions must stand at θ = 0 so that a tooth meets a gap: angle of the line of centres, from +z' to +y'
  const angOf = (A, B) => Math.atan2(B.y - A.y, B.z - A.z);
  // tooth 0 of a gear lies at angle ph + θ (θ > 0 turns from +y to −z, that is, growing angle in (z', y')?  z' = rearward: forward roll takes the top to −z' = growing angle: yes)
  const mesh2 = (zA, phA, dirAB, zB) => { const pA = TAU / zA, pB = TAU / zB, off = ((dirAB - phA) / pA) % 1; return dirAB + Math.PI + (off - 0.5) * pB; };   // tooth of B in the gap of A on the line of centres
  const PH = { g1: 0 }; PH.g2 = mesh2(GEAR.z1, PH.g1, angOf(SH, CT), GEAR.z2); PH.g3 = 0; PH.g4 = mesh2(GEAR.z3, PH.g3, angOf(CT, AX), GEAR.z4);
  // ------------------------------------------------------------------ shots
  const c = (id, w, n, fb) => W(id, w, n, fb);
  const S = [['h1a', 0], ['h1b', c('hook1', 'còn', 1, 0.42) - 0.1], ['h1c', c('hook1', 'và', 1, 0.7) - 0.1], ['h2', L0('hook2') - 0.15], ['open1', L0('open1') - 0.2], ['idea1', L0('idea1') - 0.2], ['idea2', L0('idea2') - 0.2], ['front1', L0('front1') - 0.2], ['front2', L0('front2') - 0.2], ['front3', L0('front3') - 0.2], ['rear1', L0('rear1') - 0.2], ['rear2', L0('rear2') - 0.2], ['hill1a', L0('hill1') - 0.2], ['hill1r', c('hill1', 'lại', 1, 0.16) - 0.06], ['hill1b', c('hill1', 'lò', 1, 0.36) - 0.15], ['hill1c', c('hill1', 'và', 2, 0.85) - 0.10], ['idle1', L0('idle1') - 0.2], ['idle1b', c('idle1', 'dây', 1, 0.3) - 0.1], ['clutch1', L0('clutch1') - 0.2], ['clutch2', L0('clutch2') - 0.2], ['fly', L0('fly1') - 0.2], ['end', L0('end') - 0.05], ['end2', c('end', 'đó', 1, 0.58) - 0.1]];
  const SHOT = S.map(([id, t], i) => ({ id, i, t0: Math.round(t * 30) / 30, t1: i < S.length - 1 ? Math.round(S[i + 1][1] * 30) / 30 : DUR })), IDX = Object.fromEntries(SHOT.map((s) => [s.id, s.i])), shotAt = (t) => { let k = SHOT.length - 1; while (k > 0 && t < SHOT[k].t0 - 1e-6) k--; return SHOT[k]; }, S0 = (id) => SHOT[IDX[id]].t0, S1 = (id) => SHOT[IDX[id]].t1;
  // ------------------------------------------------------------------ word times used by picture, titles and sound
  const T = {
    lever: c('hook1', 'đạp', 1, 0.2), throttle: c('hook1', 'vặn', 1, 0.6), cover: c('hook2', 'nắp', 1, 0.8), off: c('open1', 'nắp', 1, 0.1), two: c('open1', 'hai', 1, 0.6), beltW: c('open1', ['sợi', 'dây'], 1, 0.85),
    bikeA: c('idea1', 'đĩa', 1, 0.36), bikeB: c('idea1', 'đĩa', 2, 0.7), chg: c('idea2', 'tự', 1, 0.62), ring: c('idea2', 'chính', 1, 0.5),
    half: c('front1', 'nửa', 1, 0.15), close: [c('front1', 'ép', 1, 0.42), c('front1', 'khi', 2, 0.68) - 0.35], open: [c('front1', 'tách', 1, 0.75), L1('front1') - 0.1],
    rollers: c('front2', ['con', 'viên'], 1, 0.55), ramps: c('front2', 'rãnh', 1, 0.8), fling: c('front3', 'văng', 1, 0.42), slide: c('front3', 'trượt', 1, 0.62), push: c('front3', 'đẩy', 1, 0.75),
    r1out: c('rear1', 'chạy', 1, 0.33), r1pull: c('rear1', 'kéo', 1, 0.62), r1in: c('rear1', 'tụt', 1, 0.83), r2up: c('rear2', 'puly', 1, 0.1), r2end: c('rear2', 'mà', 1, 0.72),
    spring: c('hill1', 'lò', 1, 0.36), shut: c('hill1', 'ép', 1, 0.5), slot: c('hill1', 'rãnh', 1, 0.45), nick: c('front2', 'bi', 1, 0.66), cone: c('front1', 'mặt', 1, 0.18), vee: c('front1', 'khe', 1, 0.33), big: c('hill1', 'vòng', 1, 0.7), red: c('idle1', 'đèn', 1, 0.12), spin: c('idle1', 'dây', 1, 0.3), clutch: c('idle1', 'ly', 1, 0.78),
    shoes: c('clutch1', 'má', 1, 0.2), sprg: c('clutch1', 'lò', 1, 0.3), still: c('clutch1', 'nằm', 1, 0.52), bell: c('clutch1', 'chuông', 1, 0.8), gas: c('clutch2', 'vặn', 1, 0.08), out: c('clutch2', 'văng', 1, 0.4), grip: c('clutch2', 'bám', 1, 0.55), drag: c('clutch2', 'kéo', 1, 0.75),
    piston: c('fly1', ['pít', 'pittông'], 1, 0.45), crank: c('fly1', 'trục', 1, 0.55), pul1: c('fly1', 'puly', 1, 0.75), beltF: c('fly1', 'dây', 1, 0.83), pul2: c('fly1', 'puly', 2, 0.95), clF: c('fly2', 'ly', 1, 0), bellF: c('fly2', 'chuông', 1, 0.2), gearF: c('fly2', 'bánh', 1, 0.45), wheelF: c('fly2', 'bánh', 2, 0.75), road: c('fly2', 'lăn', 1, 0.85),
    eRol: c('end', 'viên', 1, 0.05), eBelt: c('end', 'sợi', 1, 0.16), ePul: c('end', 'hai', 1, 0.3), eMan: c('end', 'đó', 1, 0.58),
  };
  // ------------------------------------------------------------------ the one clock: engine speed n (turns per second of FILM), ratio i, shoe travel o, grip g; road shots give v (m/s) instead
  // workshop shots run about 120 times slower than real: idle 1,600 rpm = 0.222, clutch bites at 3,200 = 0.444, 4,300 = 0.6 turns per second
  const SLOW = 120, rps = (rpm) => rpm / 60 / SLOW, IDLE = rps(1600), BITE = rps(3200), RUN = rps(4300);
  const K1 = (t, k) => { if (t <= k[0][0]) return k[0][1]; for (let j = 1; j < k.length; j++) if (t < k[j][0]) return lerp(k[j - 1][1], k[j][1], sm((t - k[j - 1][0]) / (k[j][0] - k[j - 1][0]))); return k[k.length - 1][1]; };
  const KX = (t, k) => Math.exp(K1(t, k.map(([a, b]) => [a, Math.log(b)])));
  const vOf = (n, i) => n / (i * REDUCE) * TAU * RW, fT = [S0('fly'), S1('fly')];
  const P = {
    h1a: { v: [[0, 7]], i: [[0, 1]] }, h1b: { v: [[S0('h1b'), 3], [S1('h1b'), 5]], i: [[0, 1.6]] }, h1c: { v: [[S0('h1c'), 4], [S1('h1c'), 9.5]], i: [[S0('h1c'), 1.7], [S1('h1c'), 0.9]] }, h2: { v: [[S0('h2'), 8]], i: [[0, 1]] },
    open1: { n: [[0, IDLE]], i: [[0, iLo]] }, idea1: { n: [[0, IDLE]], i: [[0, iLo]] },
    idea2: { n: [[0, RUN * 0.9]], i: [[T.chg - 0.3, iLo], [L1('idea2') + 0.1, iHi]] },
    front1: { n: [[0, rps(3000)]], i: [[T.close[0] - 0.1, 1.75], [T.close[1], iHi], [T.open[0] - 0.05, iHi], [T.open[1], iLo]] },
    front2: { n: [[0, IDLE]], i: [[0, iLo]] },
    front3: { n: [[S0('front3') + 0.3, IDLE], [T.push, RUN], [S1('front3'), RUN]], i: [[T.fling - 0.1, iLo], [L1('front3') + 0.05, iHi]] },
    rear1: { n: [[0, RUN * 0.85]], i: [[T.r1out - 0.1, iLo], [L1('rear1') + 0.05, iHi]] },
    rear2: { n: [[0, RUN * 0.85]], i: [[T.r2up - 0.2, iLo], [T.r2end + 0.9, iHi]] },
    hill1a: { v: [[S0('hill1a'), 9], [S1('hill1a'), 5.5]], i: [[S0('hill1a'), 1]] }, hill1r: { n: [[S0('hill1r'), RUN], [S1('hill1r'), rps(3400)]], i: [[S0('hill1r') + 0.15, iHi], [S1('hill1r') + 0.1, 1.25]] }, hill1c: { v: [[S0('hill1c'), 5], [S1('hill1c'), 7.5]], i: [[0, 1.9]] },
    hill1b: { n: [[S0('hill1b'), rps(1900)], [S1('hill1b'), rps(2500)]], i: [[T.shut - 0.15, 1.25], [S1('hill1b') - 0.15, iLo]] },
    idle1: { n: [[0, IDLE]], i: [[0, iLo]] }, idle1b: { n: [[0, IDLE]], i: [[0, iLo]] }, clutch1: { n: [[0, IDLE]], i: [[0, iLo]] },
    clutch2: { n: [[T.gas - 0.1, IDLE], [T.grip - 0.1, BITE], [T.drag + 0.8, RUN * 0.95]], i: [[0, iLo]], o: [[T.out - 0.25, 0], [T.grip - 0.05, 1]], g: [[T.grip, 0], [T.drag + 0.45, 1]] },
    fly: { n: [[fT[0], 0.34], [T.crank, 0.42], [T.pul2, 0.6], [T.gearF + 0.3, 0.62], [T.wheelF - 0.25, 0.66], [T.road + 0.3, 13], [fT[1], 19]], exp: 1, i: [[fT[0], 1.7], [T.pul2, 1.7], [fT[1], 1.2]], drive: 1 },
    end: { n: [[S0('end'), 0.5], [S1('end'), 0.58]], i: [[S0('end'), 1.5], [T.eMan, 0.9]], drive: 1 }, end2: { v: [[S0('end2'), 6], [DUR, 9]], i: [[0, 0.9]] },
  };
  const inst = (t) => { const s = shotAt(t), p = P[s.id], i = K1(t, p.i); let n, o, g; if (p.v) { n = K1(t, p.v) / vOf(1, i); o = g = 1; } else { n = (p.exp ? KX : K1)(t, p.n); o = p.o ? K1(t, p.o) : p.drive ? 1 : 0; g = p.g ? K1(t, p.g) : p.drive ? 1 : 0; } const r = n / i, b = r * g; return { n, i, o, g, r, b, cnt: -b * GEAR.z1 / GEAR.z2, wh: b / REDUCE, v: vOf(1, 1) * b, bs: TAU * n * radii(i)[0] }; };
  // integrated once with a fixed step, so that every angle is a function of film time only
  const DT = 1 / 120, N = Math.ceil(DUR / DT) + 2, TB = ['n', 'r', 'b', 'cnt', 'wh', 'bs'].reduce((o, k) => (o[k] = new Float64Array(N), o), {});
  { let p = inst(0); for (let k = 1; k < N; k++) { const q = inst(Math.min(k * DT, DUR - 1e-6)); for (const f in TB) TB[f][k] = TB[f][k - 1] + (p[f] + q[f]) / 2 * DT; p = q; } }
  const integ = (f, t) => { const x = clamp(t / DT, 0, N - 1.001), k = Math.floor(x); return lerp(TB[f][k], TB[f][k + 1], x - k); };
  function motion(t) {
    const a = inst(t), k = cvt(a.i), th = {}; for (const f of ['n', 'r', 'b', 'cnt', 'wh']) th[f] = TAU * integ(f, t);
    // belt: both pulleys share the pitch speed; slack tooth phase follows the front pulley
    return { ...a, k, th, belt: integ('bs', t), dist: th.wh * RW, step: { n: a.n * 360 / 30, r: a.r * 360 / 30, b: a.b * 360 / 30, cnt: Math.abs(a.cnt) * 360 / 30, wh: a.wh * 360 / 30, belt: a.bs / 30 } };
  }
  // crank phase: top dead centre with the charge lit falls on the word "pít tông", so the power stroke runs while the line says it pushes the crank
  T.fire = -TAU * integ('n', T.piston + 0.05);
  // detail that repeats every `pitch` stays sharp while it moves less than 0.42 of the pitch per frame, then melts into a blur (no wagon-wheel effect)
  const sharp = (step, pitch) => 1 - sm((Math.abs(step) / pitch - 0.34) / 0.10);

  // ------------------------------------------------------------------ cameras: orbit(target, azimuth from the left side towards the front, elevation, distance)
  const orb = (t, az, el, d, f = 28, ro = 0) => ({ ro, t, p: [t[0] - d * Math.cos(el * DEG) * Math.cos(az * DEG), t[1] + d * Math.sin(el * DEG), t[2] - d * Math.cos(el * DEG) * Math.sin(az * DEG)], f });
  const mm = (u, y, z) => [-u / 1000, y, z], fC = mm(98, CR.y, CR.z), rC = mm(104, SH.y, SH.z), mid = mm(100, 0.29, (CR.z + SH.z) / 2 - 0.004);
  // key cameras per shot [time, cam]; between keys: monotone cubic on orbit positions
  const CAM = {
    h1a: [[0, orb([-0.10, 0.44, 0.02], 30, 8, 2.3, 30)], [S1('h1a'), orb([-0.12, 0.385, -0.04], 20, 6, 1.38, 30)]],
    h1b: [[S0('h1b'), { p: [0.92, 1.315, 0.34], t: [0.22, 1.025, -0.20], f: 32 }], [S1('h1b'), { p: [0.84, 1.275, 0.22], t: [0.24, 1.025, -0.20], f: 30 }]],
    h1c: [[S0('h1c'), orb([-0.05, 0.99, 0.0], 48, 7, 4.6, 32)], [S1('h1c'), orb([-0.05, 1.05, 0.05], 33, 6, 5.2, 32)]],
    h2: [[S0('h2'), orb([-0.10, 0.40, 0.26], 24, 7, 2.55, 30)], [T.cover - 0.1, orb([-0.13, 0.33, 0.40], 14, 8, 1.85, 30)], [S1('h2'), orb([-0.15, 0.31, 0.43], 10, 8, 1.60, 30)]],
    open1: [[S0('open1'), orb([-0.15, 0.31, 0.43], 10, 8, 1.72, 30)], [T.off + 1.6, orb([-0.12, 0.295, 0.425], 17, 10, 1.72, 28)], [S1('open1'), orb([-0.10, 0.285, 0.418], 24, 12, 1.56, 28)]],
    idea1: [[S0('idea1'), orb([0, 0.315, 0.03], 180 - 34, 7, 3.0, 30)], [T.bikeB - 1.15, orb([0, 0.315, 0.03], 180 - 30, 7, 2.85, 30)], [T.bikeB - 0.05, orb([0, 0.07, 0.035], 180 - 17, 7, 4.05, 30)], [S1('idea1'), orb([0, 0.07, 0.035], 180 - 12, 6, 3.95, 30)]],
    idea2: [[S0('idea2'), orb(mid, 32, 16, 1.46, 26, 46)], [S1('idea2'), orb(mid, 22, 13, 1.40, 26, 46)]],
    front1: [[S0('front1'), orb([-0.098, CR.y + 0.027, CR.z + 0.018], 57, 14, 0.88, 22)], [S1('front1'), orb([-0.098, CR.y + 0.026, CR.z + 0.018], 64, 12, 0.83, 22)]],
    front2: [[S0('front2'), orb([-0.085, CR.y + 0.008, CR.z], 120, 12, 0.98, 22)], [T.rollers + 0.2, orb([-0.080, CR.y + 0.006, CR.z], 137, 12, 0.90, 22)], [S1('front2'), orb([-0.080, CR.y + 0.004, CR.z], 145, 10, 0.80, 22)]],
    front3: [[S0('front3'), orb([-0.095, CR.y + 0.025, CR.z + 0.012], 80, 10, 0.80, 22)], [S1('front3'), orb([-0.095, CR.y + 0.025, CR.z + 0.012], 72, 12, 0.77, 22)]],
    rear1: [[S0('rear1') - 1.5, orb(mid, 16, 12, 1.64, 26, 46)], [S1('rear1'), orb(mid, 40, 16, 1.34, 26, 46)]],
    rear2: [[S0('rear2'), orb(mid, 16, 12, 1.46, 26, 46)], [S1('rear2'), orb(mid, 6, 9, 1.42, 26, 46)]],
    hill1a: [[S0('hill1a'), orb([0, 1.00, 0], 14, 4, 7.0, 32)], [S1('hill1a'), orb([0, 0.98, 0], 8, 3.5, 6.9, 32)]],
    hill1r: [[S0('hill1r'), orb([-0.095, CR.y + 0.024, CR.z + 0.012], 74, 11, 0.74, 22)], [S1('hill1r'), orb([-0.095, CR.y + 0.024, CR.z + 0.012], 80, 10, 0.71, 22)]],
    hill1c: [[S0('hill1c'), orb([0, 0.98, 0], 8, 3.5, 6.9, 32)], [S1('hill1c'), orb([0, 0.98, 0], 1, 3, 6.7, 32)]],
    hill1b: [[S0('hill1b'), orb([-0.112, SH.y + 0.014, SH.z], 58, 16, 0.88, 22)], [T.slot, orb([-0.118, SH.y + 0.012, SH.z], 57, 17, 0.72, 22)], [S1('hill1b'), orb([-0.116, SH.y + 0.012, SH.z], 53, 17, 0.70, 22)]],
    idle1: [[S0('idle1'), orb([0, 1.32, -0.42], -30, 5, 7.2, 32)], [S1('idle1'), orb([0, 1.28, -0.38], -24, 5, 6.7, 32)]],
    idle1b: [[S0('idle1b'), orb([-0.10, 0.33, 0.42], 15, 8, 2.05, 28)], [T.clutch - 0.1, orb([-0.12, 0.31, 0.43], 13, 9, 1.85, 27)], [S1('idle1b'), orb([-0.15, 0.285, 0.50], 20, 10, 1.45, 26)]],
    clutch1: [[S0('clutch1'), orb([-0.160, SH.y + 0.021, SH.z], 24, 12, 0.85, 22)], [S1('clutch1'), orb([-0.160, SH.y + 0.019, SH.z], 14, 9, 0.77, 22)]],
    clutch2: [[S0('clutch2'), orb([-0.160, SH.y + 0.019, SH.z], 14, 9, 0.77, 22)], [S1('clutch2'), orb([-0.160, SH.y + 0.020, SH.z], 26, 12, 0.82, 22)]],
    // ONE move along the power: piston → crank → front pulley → belt → rear pulley and clutch → round behind, gears → wheel on the road
    fly: [[S0('fly'), orb([0.0, 0.300, 0.150], 22, 9, 0.98, 26)], [T.piston + 0.3, orb([0.0, 0.300, 0.165], 14, 9, 0.68, 26)], [T.crank + 0.35, orb([-0.03, 0.282, 0.235], 30, 11, 0.86, 26)], [T.pul1 + 0.05, orb([-0.085, 0.276, 0.290], 42, 13, 0.92, 26)], [T.pul2 - 0.1, orb([-0.10, 0.272, 0.430], 22, 13, 1.15, 26)], [T.bellF - 0.15, orb([-0.140, 0.266, 0.535], 0, 12, 0.92, 26)], [T.bellF + 0.75, orb([-0.115, 0.268, 0.565], -18, 15, 0.86, 26)], [T.gearF + 0.55, orb([-0.066, 0.266, 0.592], -30, 15, 0.66, 26)], [T.wheelF - 0.1, orb([-0.045, 0.262, 0.600], -50, 22, 1.25, 27)], [T.road + 0.1, orb([-0.02, 0.325, 0.585], -46, 11, 1.95, 29)], [S1('fly'), orb([-0.02, 0.33, 0.57], -42, 8, 2.15, 29)]],
    end: [[S0('end'), orb([-0.10, 0.29, 0.40], 22, 10, 1.45, 28)], [S1('end'), orb([-0.10, 0.295, 0.40], 27, 9, 1.55, 29)]],
    end2: [[S0('end2'), orb([0, 0.95, 0.0], 32, 6, 5.7, 32)], [DUR, orb([0, 0.97, 0.0], 48, 6, 6.2, 32)]],
  };
  function hermite(ts, vs, t) { const n = ts.length; if (n === 1 || t <= ts[0]) return vs[0]; if (t >= ts[n - 1]) return vs[n - 1]; let k = 0; while (t > ts[k + 1]) k++; const d = (j) => (vs[j + 1] - vs[j]) / (ts[j + 1] - ts[j]), m = (j) => { if (j === 0) return n > 2 ? d(0) * 0.9 : d(0); if (j === n - 1) return n > 2 ? d(n - 2) * 0.6 : d(n - 2); const a = d(j - 1), b = d(j); if (a * b <= 0) return 0; const h0 = ts[j] - ts[j - 1], h1 = ts[j + 1] - ts[j], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; return (w1 + w2) / (w1 / a + w2 / b); }; const h = ts[k + 1] - ts[k], u = (t - ts[k]) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * vs[k] + (u3 - 2 * u2 + u) * h * m(k) + (-2 * u3 + 3 * u2) * vs[k + 1] + (u3 - u2) * h * m(k + 1); }
  // interpolate target, distance, azimuth, elevation, fov (an orbit never cuts through its subject)
  const sph = (q) => { const d = V.sub(q.p, q.t), D = V.len(d); return [...q.t, Math.atan2(-d[2], -d[0]), Math.asin(d[1] / D), Math.log(D), q.f, q.ro || 0]; };
  const CK = Object.fromEntries(Object.entries(CAM).map(([k, a]) => { const v = a.map(([, q]) => sph(q)); for (let j = 1; j < v.length; j++) { while (v[j][3] - v[j - 1][3] > Math.PI) v[j][3] -= TAU; while (v[j][3] - v[j - 1][3] < -Math.PI) v[j][3] += TAU; } return [k, { ts: a.map((q) => q[0]), v }]; }));
  function cam(t, id = shotAt(t).id) { const q = CK[id], x = q.v[0].map((_, j) => hermite(q.ts, q.v.map((z) => z[j]), t)), D = Math.exp(x[5]), tg = x.slice(0, 3); return { tgt: tg, pos: [tg[0] - D * Math.cos(x[4]) * Math.cos(x[3]), tg[1] + D * Math.sin(x[4]), tg[2] - D * Math.cos(x[4]) * Math.sin(x[3])], fov: x[6], up: rolled([tg[0] - D * Math.cos(x[4]) * Math.cos(x[3]), tg[1] + D * Math.sin(x[4]), tg[2] - D * Math.cos(x[4]) * Math.sin(x[3])], tg, x[7]) }; }
  // camera rolled about its view line (studio shots only): the two pulleys then lie on the diagonal and fill the tall picture
  function rolled(pos, tg, ro) { if (!ro) return [0, 1, 0]; const f = V.nrm(V.sub(tg, pos)), r = V.nrm(V.cross(f, [0, 1, 0])), u = V.cross(r, f), a = ro * DEG; return u.map((q, i) => q * Math.cos(a) + r[i] * Math.sin(a)); }
  function project(c, p) { const f = V.nrm(V.sub(c.tgt, c.pos)), r = V.nrm(V.cross(f, c.up)), u = V.cross(r, f), d = V.sub(p, c.pos), z = V.dot(d, f), k = 960 / Math.tan(c.fov * DEG / 2) / Math.max(z, 1e-4); return [540 + V.dot(d, r) * k, 960 - V.dot(d, u) * k, z]; }

  // ------------------------------------------------------------------ what is lit, faded, opened: fx(t)
  const pulse = (t, a, b, r = 0.22, f = 0.35) => Math.min(ss(t, a - r, a + 0.05), 1 - ss(t, b, b + f));
  const s1of = (id) => SHOT.find((s) => s.id === id).t1;
  function fx(t) {
    const id = shotAt(t).id, p = pulse, F = { dim: 1, street: 0, body: 0, rider: 0, cover: 0, coverOff: 0, caseA: 0, eng: 0, pul: 0, front: 0, rear: 0, clutch: 0, bell: 0, bellA: 1, gears: 0, gbox: 0, wheel: 0, near: 1, plate: 1, half: 0, g: {}, ring: 0 }, g = F.g;
    if (id === 'h1a' || id === 'h1b' || id === 'h1c' || id === 'h2') { Object.assign(F, { dim: 0, street: 1, body: 1, rider: 1, cover: 1, caseA: 1, wheel: 1 }); if (id === 'h2') { g.cover = 0.55 * p(t, T.cover, 999); F.dim = 0.45 * ss(t, T.cover - 0.6, T.cover + 0.4); } if (id === 'h1a') g.lever = p(t, T.lever, T.lever + 1.2); if (id === 'h1b') g.grip = p(t, T.throttle, 999); }
    if (id === 'open1') { Object.assign(F, { dim: 1, body: 1, cover: 1, coverOff: ss(t, T.off - 0.1, T.off + 1.5), caseA: 1, front: 1, rear: 1, clutch: 1, bell: 1, wheel: 1 }); F.bellA = 1 - 0.93 * ss(t, T.two - 0.7, T.two); F.clutchA = 1 - ss(t, T.two - 0.7, T.two); F.near = 1 - 0.72 * ss(t, T.two - 0.4, T.two + 0.3); F.ring = ss(t, T.two, T.two + 0.4) * 0; g.front = g.rear = 0.6 * p(t, T.two, T.beltW - 0.3); g.belt = p(t, T.beltW, 999); F.body = 1 - 0.75 * ss(t, T.two - 0.8, T.two); }
    const duo = { front: 1, rear: 1, near: 0.30 };
    if (id === 'idea2') { Object.assign(F, duo); g.front = 0.5 * p(t, W('idea2', 'hai', 1, 0.5), T.chg); F.ring = ss(t, T.ring + 0.3, T.ring + 0.8); g.rear = g.front; }
    if (id === 'front1') { Object.assign(F, { front: 1, rear: 1, rearDim: 0.5 }); g.front = 0.55 * Math.max(p(t, T.half, T.half + 0.55), p(t, T.cone, T.vee - 0.2)); F.vee = p(t, T.vee, T.close[0] - 0.7); g.mov1 = 0.55 * Math.max(p(t, T.close[0], T.close[1] - 0.4), p(t, T.open[0], T.open[1] - 0.4)); }
    if (id === 'front2') { Object.assign(F, { front: 1, rear: 1, rearDim: 0.5 }); F.plate = 1 - 0.86 * ss(t, T.rollers - 0.75, T.rollers - 0.05); g.rol = p(t, T.rollers, T.rollers + 1.6); g.ramp = p(t, T.ramps, 999); F.pick = PICK; F.pop = ss(t, T.rollers + 0.2, T.rollers + 1.0) * (1 - ss(t, T.ramps + 0.55, T.ramps + 1.35)); }
    if (id === 'front3') { Object.assign(F, { front: 1, half: 1, rear: 1, rearDim: 0.5 }); g.rol = 0.8 * p(t, T.fling - 0.2, T.push); g.plate = 0.5 * p(t, W('front3', 'rãnh', 1, 0.7), T.push); g.mov1 = 0.6 * p(t, T.push, 999); }
    if (id === 'rear1') { Object.assign(F, duo); F.near = 0.45; F.ring = 1; g.belt = 0.5 * p(t, L0('rear1'), T.r1out - 0.4); g.front = 0.3 * p(t, T.r1out, T.r1pull - 0.3); g.mov2 = 0.7 * p(t, T.r1pull, T.r1in + 0.2); }
    if (id === 'rear2') { Object.assign(F, duo); F.near = 0.22; F.ring = 1; g.rear = 0.45 * p(t, T.r2up, T.r2up + 1.8); }
    if (id === 'hill1a' || id === 'hill1c') Object.assign(F, { dim: 0, street: 2, body: 1, rider: 1, cover: 1, caseA: 1, wheel: 1 });
    if (id === 'hill1r') { Object.assign(F, { front: 1, half: 1, rear: 1, rearDim: 0.5 }); g.rol = 0.8 * p(t, W('hill1', 'viên', 1, 0.28) - 0.1, 999); }
    if (id === 'hill1b') { Object.assign(F, { rear: 1, spring: 1 }); F.springA = 1 - ss(t, T.slot - 0.45, T.slot + 0.05); F.marks = ss(t, T.slot - 0.3, T.slot + 0.2); g.spring = p(t, T.spring, T.slot - 0.35); g.slot = p(t, T.slot, 999); g.mov2 = 0.25 * p(t, T.shut, T.shut + 0.9); }
    if (id === 'idle1' || id === 'idle1b') { const o = id === 'idle1b' ? 1 : 0, k = ss(t, T.clutch - 0.9, T.clutch); Object.assign(F, { street: 1, dim: 0.9 * o, body: 1 - 0.80 * o, rider: 1 - o, cover: 1 - o, caseA: 1, front: 1, rear: 1, clutch: 1, bell: 1, wheel: 1, near: 0.35 }); F.bellA = 1 - 0.80 * k; g.belt = 0.8 * p(t, T.spin + 0.1, T.spin + 1.4); g.shoe = 0.8 * p(t, T.clutch + 0.1, 999); g.wheel = 0.35 * p(t, W('idle1', 'sao', 1, 0.45), W('idle1', 'chạy', 1, 0.6) + 0.6); }
    if (id === 'clutch1' || id === 'clutch2') { Object.assign(F, { rear: 1, clutch: 1, bell: 1, bellA: 0.10 }); if (id === 'clutch1') { g.shoe = 0.8 * p(t, T.shoes, T.sprg - 0.1); g.cspr = p(t, T.sprg, T.still - 0.3); { const e = s1of(id); g.bell = 0.6 * p(t, T.bell, e - 0.42); F.gap = ss(t, T.bell - 1.2, T.bell - 0.7) * (1 - ss(t, e - 0.38, e - 0.06)); } } else { g.shoe = 0.8 * p(t, T.out, T.grip); g.lin = p(t, T.grip, T.drag); g.bell = 0.6 * p(t, T.drag, 999); } }
    if (id === 'fly') { const w = ss(t, T.wheelF - 0.15, T.road + 0.25); Object.assign(F, { eng: 1, front: 1, rear: 1, clutch: 1, bell: 1, gears: 1, gbox: 0.10, wheel: 1, near: 0.55, street: 1, dim: 1 - w, bellA: 1 - 0.85 * Math.min(ss(t, T.clF - 0.5, T.clF + 0.1), 1) + 0 , caseA: 0 }); F.body = w; F.rider = ss(t, T.wheelF - 0.1, T.road - 0.2); F.cover = ss(t, T.wheelF - 0.1, T.road); F.caseA = ss(t, T.wheelF - 0.2, T.road - 0.2); F.gbox = 0.10 + 0.90 * ss(t, T.wheelF - 0.2, T.road - 0.2); F.engA = 1 - ss(t, T.wheelF - 0.3, T.road);
      g.piston = p(t, T.piston, T.crank - 0.1); g.crank = p(t, T.crank, T.pul1 - 0.2); g.front = 0.6 * p(t, T.pul1, T.beltF); g.belt = p(t, T.beltF, T.pul2 + 0.1); g.rear = 0.6 * p(t, T.pul2, T.clF); g.shoe = 0.8 * p(t, T.clF, T.bellF); g.bell = 0.7 * p(t, T.bellF, T.gearF - 0.2); g.pin = p(t, T.gearF, T.wheelF - 0.3); { const k = ss(t, T.gearF - 0.55, T.gearF + 0.05); F.rearA = 1 - k; F.g2A = 1 - 0.36 * k; F.tread = 1 - ss(t, T.wheelF, T.wheelF + 0.36); /* tread blocks melt away over 11 frames, before they turn too fast to draw */ } g.wheel = 0.35 * p(t, T.wheelF, T.wheelF + 0.4); }
    if (id === 'end2') Object.assign(F, { dim: 0, street: 1, body: 1, rider: 1, cover: 1, caseA: 1, wheel: 1 });
    if (id === 'end') { const cl = 0; Object.assign(F, { street: 1, dim: 0.55 * (1 - cl), body: 1, rider: 1, cover: cl, caseA: 1, front: 1, rear: 1, wheel: 1, near: 0.22, clutch: 0, bell: 0 }); F.bodyLow = cl; g.rol = p(t, T.eRol, T.eBelt - 0.2); g.belt = p(t, T.eBelt, T.ePul - 0.2); g.front = g.rear = 0.6 * p(t, T.ePul, T.ePul + 1.6); F.movA = 0.30; F.plate = 1; }
    return F;
  }
  // the roller that comes out for a closer look: the one that stands up and forward at that moment
  const PICK = (() => { const a = motion(T.nick + 0.45).th.n; let b = 0, e = 9; for (let i = 0; i < 6; i++) { const d = Math.abs(Math.atan2(Math.sin(a + i * TAU / 6 - 1.7), Math.cos(a + i * TAU / 6 - 1.7))); if (d < e) { e = d; b = i; } } return b; })();
  function state(t) { t = clamp(t, 0, DUR - 1e-4); const s = shotAt(t); return { t, id: s.id, S: s, m: motion(t), F: fx(t), cam: cam(t) }; }
  // ------------------------------------------------------------------ bicycle of idea1: teeth front / rear, same pedalling
  const CYC = { A: [24, 34], B: [44, 14], pitch: 12.7, R: 0.255, cad: 0.22, CS: 430 };
  const ROAD = { park: -2.25, lane1: -5.45, lane2: -8.75, opp: -15.3 }, LANE = -3.95;
  // ------------------------------------------------------------------ titles [from, title, sub, note]
  const SLO = 'quay chậm', TITLES = [
    [0, 'Xe số: đạp cần', 'Muốn sang số phải đạp'], [S0('h1b'), 'Xe tay ga: vặn ga', 'Không có cần sang số'], [S0('h1c'), 'Xe cứ nhanh dần', 'Không phải sang số'], [S0('h2'), 'Ai đang sang số?', 'Câu trả lời nằm bên hông xe'],
    [S0('open1'), 'Mở tấm nắp ra', 'Không có bộ bánh răng sang số'], [T.two - 0.1, 'Hai puly, một dây đai', 'Nằm sau tấm nắp bên trái xe', SLO], [S0('idea1'), 'Giống chiếc xe đạp', 'Cùng một nhịp đạp', 'minh hoạ'], [T.bikeA - 0.1, 'Trước nhỏ, sau to', 'Đạp nhẹ, đi chậm', 'minh hoạ'], [T.bikeB - 0.1, 'Trước to, sau nhỏ', 'Cùng nhịp đạp, đi nhanh', 'minh hoạ'],
    [S0('idea2'), 'Không cần đổi đĩa', 'Vẫn hai puly và một dây đai', SLO], [T.ring, 'Vòng dây tự đổi cỡ', 'Vòng trước to dần, vòng sau nhỏ dần', SLO],
    [S0('front1'), 'Hai nửa hình nón', 'Ở giữa là một khe chữ V', SLO], [T.close[0] - 0.15, 'Ép lại gần', 'Dây bị đẩy ra vòng lớn', SLO], [T.open[0] - 0.15, 'Tách ra xa', 'Dây tụt vào vòng nhỏ', SLO],
    [S0('front2'), 'Cái gì ép lại?', 'Nhìn từ phía sau puly trước', SLO], [T.rollers - 0.1, 'Con lăn hình trụ', 'Thợ sửa xe gọi là bi nồi', SLO], [S0('front3'), 'Máy quay nhanh', 'Bi văng ra ngoài', SLO], [T.push - 0.1, 'Bi đẩy nửa puly', 'Hai nửa ép sát vào nhau', SLO],
    [S0('rear1'), 'Dây không dài thêm', 'Trước to ra thì sau phải nhỏ lại', SLO], [T.r1pull - 0.1, 'Puly sau tách ra', 'Dây tụt vào vòng nhỏ', SLO], [S0('rear2'), 'Puly sau nhanh dần', 'Puly trước vẫn quay đều', SLO], [W('rear2', 'vô', 1, 0.6) - 0.1, 'Vô số cấp số', 'Không có lần sang số nào', SLO],
    [S0('hill1a'), 'Lên dốc', 'Máy chậm lại, bi nồi thu vào', 'minh hoạ'], [S0('hill1b'), 'Lò xo và rãnh chéo', 'Nằm ở puly sau', SLO], [T.shut - 0.1, 'Hai nửa khép lại', 'Nửa ngoài vừa xoay vừa ép vào', SLO], [S0('hill1c'), 'Xe lại khoẻ', 'Quay chậm hơn, kéo mạnh hơn', 'minh hoạ'],
    [S0('idle1'), 'Dừng đèn đỏ', 'Máy vẫn nổ'], [S0('idle1b'), 'Dây đai vẫn quay', 'Vậy sao bánh xe đứng yên?', SLO], [T.clutch - 0.15, 'Nhờ bộ ly hợp', 'Nằm ngay cạnh puly sau', SLO],
    [S0('clutch1'), 'Ba chiếc má', 'Lò xo giữ má lại', SLO], [T.still - 0.1, 'Máy quay chậm', 'Má không chạm vào chuông', SLO], [S0('clutch2'), 'Vặn ga', 'Má văng ra ngoài', SLO], [T.grip - 0.1, 'Má bám vào chuông', 'Chuông quay theo', SLO],
    [S0('fly'), 'Đi theo sức mạnh', 'Từ động cơ tới bánh xe', SLO], [T.piston - 0.1, 'Pít tông', 'Đẩy trục khuỷu quay', SLO], [T.pul1 - 0.35, 'Puly trước', 'Dây đai kéo puly sau', SLO], [T.gearF - 2.55, 'Ly hợp', 'Bám vào chuông', SLO], [T.gearF - 0.45, 'Bánh răng giảm tốc', 'Quay chậm lại, khoẻ hơn', SLO], [T.wheelF - 0.35, 'Bánh sau', 'Lăn trên mặt đường'],
    [S0('end'), 'Tự sang số', 'Bi nồi, dây đai và hai puly', SLO], [S0('end2'), 'Người sang số thầm lặng', 'Nằm ngay trong xe tay ga'],
  ].map((q, i, a) => { const n = a[i + 1]; return { t0: q[0], t1: n ? n[0] : DUR + 9, ti: q[1], su: q[2], note: q[3] }; });
  G.TG = { DEG, TAU, clamp, lerp, seg, sm, ss, V, L, L0, L1, W, DUR, T15, BELT, HW, iLo, iHi, r1Lo, r2Lo, r1Hi, r2Hi, TRV1, TRV2, CD, UF0, UR0, ROL, rolS, rolQ, rolU, beltLen, radii, cvt, beltPath, GEAR, REDUCE, a12, a34, RW, AX, SH, CR, CT, TILT, ENG, piston, CL, PH, angOf, SHOT, IDX, shotAt, S0, S1, T, SLOW, IDLE, BITE, RUN, inst, motion, sharp, cam, project, fx, state, CYC, ROAD, LANE, TITLES, pulse };
})(typeof window !== 'undefined' ? window : globalThis);
