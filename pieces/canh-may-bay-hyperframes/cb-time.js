// Shared clock and flight mechanics of "Cánh máy bay và cách lái". Plain script: window.CB (page) / globalThis.CB (Node tools). No drawing here.
// World: metres, y up; at the start of a shot group the aircraft flies to −x, +z is on its LEFT. Aircraft frame: cb-geo.js.
// Signs (all positive to the left / up): w wheel turned left · c column pulled to the pilot · r left pedal pressed · phi left wing down · th nose up ·
// psi heading turned left. Surfaces follow the controls directly: wheel left → left aileron up, right aileron down; pull → both elevators up; left pedal → rudder's
// trailing edge to the left. The aircraft's motion is integrated from the controls, so yoke, surfaces and attitude cannot disagree.
(function (G) {
  const DEG = Math.PI / 180, TAU = 2 * Math.PI, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u, seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (q) => { q = clamp(q); return q * q * (3 - 2 * q); }, ss = (t, a, b) => sm(seg(t, a, b)), WG = G.WG;
  const V = { add: (a, b) => a.map((v, i) => v + b[i]), sub: (a, b) => a.map((v, i) => v - b[i]), mul: (a, k) => a.map((v) => v * k), dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: (a) => Math.hypot(...a), nrm: (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, mix: (a, b, u) => a.map((v, i) => lerp(v, b[i], u)) };
  // ------------------------------------------------------------------ cues from the narration
  const L = {}; for (const [id, a, b, w] of G.CBL) L[id] = { t0: a, t1: b, w }; const L0 = (id) => L[id].t0, L1 = (id) => L[id].t1, DUR = G.CBD;
  // W(line, 'word' or 'several words', n-th): start time of the first of these words
  const W = (id, s, n = 1) => { const q = s.split(' '), w = L[id].w; let k = 0; for (let i = 0; i + q.length <= w.length; i++) if (q.every((z, j) => w[i + j][0] === z) && ++k === n) return w[i][1]; W.miss.push(id + ':' + s); return lerp(L0(id), L1(id), 0.5); }; W.miss = [];
  const f30 = (t) => Math.round(t * 30) / 30, cut = (id, s, n) => f30(W(id, s, n) - 0.12), start = (id) => f30(L0(id) - 0.17);
  const T = {
    push: W('hook1', 'lực'), ton: W('hook1', 'bảy'), liftA: W('hook1', 'nâng') + 0.1, q4: [W('hook2', 'lên'), W('hook2', 'xuống'), W('hook2', 'trái'), W('hook2', 'phải')],
    tilt: W('hand', 'nghiêng'), bend: W('hand', 'lùa'), lift: W('hand', 'đẩy'),
    slab: W('wing1', 'cũng'), curve: W('wing1', 'mặt'), nose: W('wing1', 'mép'), turn: W('wing1', 'bẻ'), down: W('wing1', 'đẩy'), upf: W('wing1', 'đẩy', 2),
    above: W('wing2', 'phía trên'), below: W('wing2', 'phía dưới'), sq: W('wing2', 'mỗi'), half: W('wing2', 'hơn nửa'),
    out: W('flap', 'duỗi'), droop: W('flap', 'cụp'), wide: W('flap', 'rộng'), bent: W('flap', 'cong'), strong: W('flap', 'nâng'),
    small: W('parts', 'những'), wingE: W('parts', 'cánh'), tailE: W('parts', 'đuôi'), bit: W('parts', 'lệch'), wind: W('parts', 'gió'),
    pull: W('up', 'kéo'), elev: W('up', 'vểnh'), press: W('up', 'ép'), nup: W('up', 'ngóc'), moreL: W('up', 'nâng'), thr: W('up', 'động'), climb: W('up', 'leo'),
    less: W('down', 'giảm'), gentle: W('down', 'nhẹ'), nose2: W('down', 'hạ'), sink: W('down', 'thấp'),
    yoke: W('roll', 'xoay'), ailL: W('roll', 'vểnh'), ailR: W('roll', 'cụp'), wl: W('roll', 'cánh trái bị'), wr: W('roll', 'cánh phải được'), all: W('roll', 'cả'),
    tl: W('turn', 'lực'), part: W('turn', 'một'), pullL: W('turn', 'kéo'), curveT: W('turn', 'làm'), right: W('turn', 'rẽ'),
    ask: W('rudder', 'tấm'), ped: W('rudder', 'đạp'), yaw0: W('rudder', 'xoay'), yawL: W('rudder', 'trái'), yawR: W('rudder', 'phải'), coord: W('rudder', 'giúp'), keep: W('rudder', 'giữ'), wx: W('rudder', 'gió'),
    fflap: W('fly', 'cánh'), frot: W('fly', 'mũi'), foff: W('fly', 'rời'), fleft: W('fly', 'nghiêng'), fcl: W('fly', 'những'), flev: W('fly', 'thăng'), fstr: W('fly', 'thẳng'),
    e1: W('end', 'động'), e2: W('end', 'đôi'), e3: W('end', 'vài'), e4: W('end', 'cả'), card: L1('end') - 0.27,
  };
  // ------------------------------------------------------------------ shots: id, start, group (one continuous flight per group), dissolve into this shot (s)
  const SHOT = [
    ['h1a', 0, 'h1', 0], ['h1b', cut('hook1', 'vậy'), 'h1b', 0.3], ['h2a', start('hook2'), 'h2', 0.3], ['h2b', cut('hook2', 'làm'), 'h2b', 0.3], ['hd', start('hand'), 'hd', 0.4],
    ['w1a', start('wing1'), 'w1', 0.4], ['w1', f30(T.slab + 0.55), 'w1', 0.6], ['f1', start('flap'), 'f1', 0.4], ['f2', cut('flap', 'cánh', 4), 'f2', 0.4],
    ['pa', start('parts'), 'pa', 0.4], ['u1', start('up'), 'up', 0.4], ['u2', cut('up', 'tấm'), 'up2', 0.3], ['u3', cut('up', 'thế'), 'up3', 0.3], ['d1', start('down'), 'dn', 0.4], ['d2', f30(T.gentle + 0.55), 'dn', 0.3],
    ['r1', start('roll'), 'ro', 0.4], ['r2', cut('roll', 'tấm'), 'rl', 0.3], ['r3', cut('roll', 'tấm', 2), 'rr', 0.3], ['r4', cut('roll', 'cánh trái bị'), 'ro4', 0.3], ['t1', start('turn'), 'tu', 0.4], ['t2', cut('turn', 'làm'), 'tu', 0.5], ['t3', cut('turn', 'rẽ'), 'tr', 0.4],
    ['y1', start('rudder'), 'yw', 0.4], ['y2', cut('rudder', 'phi'), 'yw', 0.3], ['y3', cut('rudder', 'xoay'), 'yw3', 0.3], ['y4', cut('rudder', 'giúp') + 0.3, 'yt', 0.3], ['y5', cut('rudder', 'và'), 'yr', 0.4], ['fly', start('fly'), 'fl', 0.4],
  ].map(([id, t0, sim, dis]) => ({ id, t0, sim, dis })); SHOT.forEach((s, i) => { s.t1 = i < SHOT.length - 1 ? SHOT[i + 1].t0 : DUR; });
  const IDX = Object.fromEntries(SHOT.map((s, i) => [s.id, i])), shotAt = (t) => { let i = SHOT.length - 1; while (i > 0 && t < SHOT[i].t0 - 1e-6) i--; return SHOT[i]; }, S0 = (id) => SHOT[IDX[id]].t0, S1 = (id) => SHOT[IDX[id]].t1;
  // ------------------------------------------------------------------ flight
  const CG = [18.4, 3.0, 0], GEAR = { xm: 19.4, zm: 2.86, Rm: 0.565, xn: 4.1, Rn: 0.343 }, GR = 9.81, ALPHA = 4.5 * DEG, HI = 1500;
  const LIM = { w: 45 * DEG, c: 9 * DEG, r: 0.06, ail: 21 * DEG, elU: 21 * DEG, elD: 10 * DEG, rud: 18 * DEG, spl: 9 * DEG };      // at full shown travel (research.md)
  const wheelY = (th) => GEAR.Rm + (GEAR.xm - CG[0]) * Math.sin(th) + (CG[1] - GEAR.Rm) * Math.cos(th);      // height of the centre of mass with the main wheels on the ground, nose up by th
  const bump = (t, a, b, e = 0.35) => ss(t, a, a + e) * (1 - ss(t, b - e, b));
  // per group: first state, real speed v (m/s), clock factor k(t) (1 = real time), controls, targets (the strength of the response is scaled so that they are met)
  const GROUP = {
    h1: { v: 60, acc: 2.2, flap: () => 1, ground: 1, thr: 1 },
    h1b: { v: 74, acc: 1.5, flap: () => 1, ground: 1, thr: 1, c: (t) => bump(t, S0('h1b') - 0.3, T.liftA + 1.9), thT: 13 * DEG, lift: T.liftA + 0.25 },
    h2: { v: 82, flap: () => 1, alt: 95, th: 11 * DEG, ga: 7 * DEG, thr: 1, gear: 1 }, h2b: { v: 110, alt: HI, thr: 0.7 }, hd: {},
    w1: { v: 90, alt: HI, th: 7 * DEG, ga: 0, thr: 0.7 },
    f1: { v: 9, ground: 1, thr: 0.35, flap: (t) => ss(t, T.out - 0.1, T.out + 1.5) }, f2: { v: 75, alt: HI, th: 7 * DEG, ga: 0, flap: (t) => ss(t, T.wide - 0.35, T.bent + 0.6) },
    // one panel, one direction: the elevators tilt up on "lệch đi", are held in the close view, and the nose comes up while the camera draws back
    pa: { v: 110, alt: HI, thr: 0.7, k: (t) => lerp(0.22, 1.5, ss(t, T.wind - 0.1, T.wind + 0.4)), c: (t) => 0.85 * ss(t, T.bit - 0.05, T.bit + 0.4) * (1 - ss(t, T.wind + 0.9, T.wind + 1.5)), thT: 13 * DEG },
    // pull: the same moment shown three times (deck, tail from close by, whole aircraft); each time from neutral, so column, elevators and nose agree in every shot
    up: { v: 100, alt: HI, thr: 0.6, k: () => 0.30, c: (t) => ss(t, T.pull - 0.05, T.pull + 1.0), gc: 5 * DEG }, up2: { v: 100, alt: HI, thr: 0.6, k: () => 0.16, c: (t) => ss(t, T.elev - 0.08, T.elev + 0.75), gc: 5 * DEG },
    up3: { v: 100, alt: HI, c: (t) => bump(t, S0('u3') + 0.25, T.moreL + 0.1, 0.5), thT: 14 * DEG, thr: (t) => lerp(0.6, 1, ss(t, T.thr - 0.1, T.thr + 0.8)) },
    dn: { v: 105, alt: HI, k: (t) => lerp(1, 1.8, ss(t, T.gentle + 0.2, T.gentle + 0.7)), c: (t) => -0.6 * bump(t, T.gentle - 0.1, T.nose2 + 0.75, 0.4), thT: -3.0 * DEG, thr: (t) => lerp(0.7, 0.12, ss(t, T.less - 0.05, T.less + 1.1)) },
    // wheel to the left: again the same moment from neutral in each shot (deck, left aileron, right aileron, whole aircraft)
    ro: { v: 105, alt: HI, thr: 0.7, k: () => 0.14, w: (t) => ss(t, T.yoke - 0.05, T.yoke + 0.75) }, rl: { v: 105, alt: HI, thr: 0.7, k: () => 0.10, w: (t) => ss(t, T.ailL - 0.45, T.ailL + 0.05) }, rr: { v: 105, alt: HI, thr: 0.7, k: () => 0.10, w: (t) => ss(t, T.ailR - 0.35, T.ailR + 0.15) },
    ro4: { v: 105, alt: HI, thr: 0.7, w: (t) => bump(t, S0('r4') + 0.05, T.all + 0.9, 0.5), phT: 27 * DEG },
    tu: { v: 105, alt: HI, ph: 27 * DEG, thr: 0.7, k: (t) => lerp(1, 4, ss(t, S0('t2') - 0.3, S0('t2') + 0.6)) },
    tr: { v: 105, alt: HI, thr: 0.7, k: () => 2, w: (t) => -bump(t, S0('t3') - 0.15, T.right + 1.15, 0.35), phT: -27 * DEG },
    yw: { v: 105, alt: HI, thr: 0.7, r: (t) => ss(t, T.ped - 0.05, T.ped + 0.45) },
    yw3: { v: 105, alt: HI, thr: 0.7, r: (t) => bump(t, T.yaw0 - 0.05, T.yawR - 0.52, 0.4) - bump(t, T.yawR - 0.58, S0('y4') + 0.7, 0.35) },
    yt: { v: 105, alt: HI, thr: 0.7, k: () => 1.6, w: (t) => 0.8 * bump(t, S0('y4') - 0.6, S0('y4') + 1.5, 0.3), phT: 24 * DEG },
    yr: { v: 52, acc: 1.6, flap: () => 1, ground: 1, thr: 1, xw: 1, k: () => 0.5, be: 3.5 * DEG, r: (t) => -0.75 * ss(t, T.keep - 0.1, T.keep + 0.7), w: (t) => 0.35 * ss(t, T.keep - 0.1, T.keep + 0.7) },
    fl: { v: 0, ground: 1, thr: (t) => lerp(0.35, 1, ss(t, T.fflap + 0.9, T.fflap + 1.5)) - 0.3 * ss(t, T.fleft - 0.6, T.fleft + 0.6), flap: (t) => ss(t, T.fflap - 0.15, T.fflap + 0.95) * (1 - ss(t, T.fleft - 0.7, T.fleft + 0.5)),
      vd: (t) => { const q = [[0, 7], [T.fflap + 0.7, 9], [T.frot + 0.25, 74], [T.fleft, 170], [T.fcl, 380], [T.flev + 0.3, 380], [T.e1 + 1.5, 140], [DUR, 120]]; return hermite(q, t); }, v0: 82,
      c: (t) => 1.0 * bump(t, T.frot - 0.15, T.foff + 0.75, 0.3) - 0.35 * bump(t, T.flev - 1.0, T.flev + 0.7, 0.5), thA: [[0, 0], [T.foff + 1.2, 15 * DEG], [T.flev + 0.8, 3.5 * DEG]], lift: T.foff + 0.02,
      w: (t) => bump(t, T.fleft - 0.1, T.fleft + 0.95, 0.3) - bump(t, T.flev - 0.35, T.flev + 0.75, 0.3), phA: [[T.fleft + 1.1, 27 * DEG], [T.flev + 0.9, 0]], gearUp: [T.foff + 0.35, T.fleft + 0.2] },
  };
  function hermite(K, t) { const n = K.length; if (t <= K[0][0]) return K[0][1]; if (t >= K[n - 1][0]) return K[n - 1][1]; let i = 0; while (t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], h = b[0] - a[0], u = (t - a[0]) / h, d = (b[1] - a[1]) / h, tan = (j) => { if (j <= 0 || j >= n - 1) return 0; const p = (K[j][1] - K[j - 1][1]) / (K[j][0] - K[j - 1][0]), q = (K[j + 1][1] - K[j][1]) / (K[j + 1][0] - K[j][0]); return p * q <= 0 ? 0 : 2 * p * q / (p + q); }; void d; const u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[1] + (u3 - 2 * u2 + u) * h * tan(i) + (3 * u2 - 2 * u3) * b[1] + (u3 - u2) * h * tan(i + 1); }
  const FANRATE = (thr) => 20 + 62 * thr;      // engine fan, rev/s, summed up in the flight state: it only ever turns forward, also when the thrust changes
  const HZ = 120, PAD = 1.0, val = (f, t, d = 0) => (f === undefined ? d : typeof f === 'function' ? f(t) : f);
  function simulate(id) {
    const g = GROUP[id], sh = SHOT.filter((s) => s.sim === id), a = sh[0].t0 - PAD, b = sh[sh.length - 1].t1 + PAD, n = Math.ceil((b - a) * HZ) + 1, ctl = (t) => ({ w: val(g.w, t), c: val(g.c, t), r: val(g.r, t), thr: val(g.thr, t, 0.6), flap: val(g.flap, t), k: val(g.k, t, 1) });
    const KEY = ['x', 'y', 'z', 'psi', 'th', 'phi', 'be', 'ga', 'v', 'dist', 'alt', 'wn', 'fan'], run = (gw, gc) => { const R = {}; for (const k of KEY) R[k] = new Float64Array(n); let thA0 = g.th ?? (g.ground ? 0 : ALPHA * 0.8), s = { x: 0, y: 0, z: 0, psi: 0, th: thA0, phi: g.ph || 0, be: g.be || 0, ga: g.ga ?? 0, v: g.v || 0, dist: 0, alt: g.alt || 0, wn: 0, fan: 0, p: 0, q: 0, yo: 0, air: !g.ground };
      for (let i = 0; i < n; i++) { const t = a + i / HZ, h = 1 / HZ, u = ctl(t), k = u.k, GW = typeof gw === 'function' ? gw(t) : gw, GC = typeof gc === 'function' ? gc(t) : gc; s.y = (g.alt === undefined ? wheelY(s.th) : g.alt) + (g.alt === undefined ? s.alt : s.alt - g.alt); for (const q of KEY) R[q][i] = s[q];
        if (g.lift && t >= g.lift) s.air = true;
        s.p = s.air ? s.p + (GW * u.w - s.p) * Math.min(1, k * h / 0.30) : 0; s.phi += s.p * k * h; s.q += (GC * u.c - s.q) * Math.min(1, k * h / 0.30); s.th = s.th + s.q * k * h;
        const hold = g.ground ? ALPHA * 0.8 : thA0 - (g.ga ?? 0); if (s.air) s.ga += ((s.th - hold) - s.ga) * (1 - Math.exp(-k * h / 1.1)); else s.ga = 0;
        const beT = g.xw ? 3.5 * DEG * (1 + u.r / 0.75) : 7 * DEG * u.r; s.be += (beT - s.be) * Math.min(1, k * h / 0.38);
        if (g.acc) s.v += g.acc * k * h; const vr = g.vd ? g.v0 : s.v, vd = g.vd ? g.vd(t) : s.v * k; if (g.vd) s.v = vd; const kk = vd / Math.max(1, vr);
        s.psi += s.air ? GR * Math.tan(s.phi) / Math.max(1, vr) * kk * h : 0; s.x -= Math.cos(s.psi) * Math.cos(s.ga) * vd * h; s.z += Math.sin(s.psi) * Math.cos(s.ga) * vd * h; if (s.air) s.alt = Math.max(0, s.alt + Math.sin(s.ga) * vd * h); s.dist += vd * h; s.fan += FANRATE(u.thr) * h; s.wn += (g.gear || g.ground ? (s.air ? 80 * Math.exp(-Math.max(0, t - (g.lift || a - 6)) / 7) : vd) : 0) * h; }
      return R; };
    const at = (R, k, t) => R[k][clamp(Math.round((t - a) * HZ), 0, n - 1)]; let gw = g.gw ?? 22 * DEG, gc = g.gc ?? 5 * DEG, R = run(gw, gc); const t1 = b - PAD;
    if (g.phT !== undefined) { const e = at(R, 'phi', t1) - (g.ph || 0); gw *= (g.phT - (g.ph || 0)) / e; } if (g.thT !== undefined) { const e = at(R, 'th', t1) - at(R, 'th', a); gc *= (g.thT - at(R, 'th', a)) / e; }
    if (g.phA) { const K = g.phA, A = [gw, gw]; for (let it = 0; it < 4; it++) { const f = (t) => A[t < K[0][0] ? 0 : 1]; R = run(f, gc); A[0] *= K[0][1] / at(R, 'phi', K[0][0] + 0.5); R = run(f, gc); const p0 = at(R, 'phi', K[0][0]), p1 = at(R, 'phi', t1); A[1] *= (K[1][1] - p0) / (p1 - p0); } gw = (t) => A[t < K[0][0] ? 0 : 1]; }
    if (g.thA) { const K = g.thA, A = [gc, gc]; for (let it = 0; it < 4; it++) { const f = (t) => A[t < K[1][0] ? 0 : 1]; R = run(gw, f); A[0] *= K[1][1] / at(R, 'th', K[1][0]); R = run(gw, f); const p0 = at(R, 'th', K[1][0]), p1 = at(R, 'th', t1); A[1] *= (K[2][1] - p0) / (p1 - p0); } gc = (t) => A[t < K[1][0] ? 0 : 1]; }
    R = run(gw, gc); return { a, n, R, ctl, g, KEY };
  }
  const SIM = {}; for (const k in GROUP) SIM[k] = simulate(k);
  // flight state of a group at time t. cShow: the column is also held slightly back in a turn (FAA handbook: back pressure keeps the height)
  function fly(id, t) { const s = SIM[id], f = clamp((t - s.a) * HZ, 0, s.n - 1.001), i = Math.floor(f), w = f - i, o = {}; for (const k of s.KEY) o[k] = s.R[k][i] * (1 - w) + s.R[k][i + 1] * w;
    const u = s.ctl(t), rate = (s.R.phi[i + 1] - s.R.phi[i]) * HZ / Math.max(0.05, u.k); o.w = u.w; o.c = clamp(u.c + 1.6 * (1 / Math.cos(o.phi) - 1), -1, 1); o.r = clamp(u.r + (s.g.ground ? 0 : 0.35 * clamp(rate / (22 * DEG), -1, 1)), -1, 1); o.thr = u.thr; o.flap = u.flap; o.k = u.k; o.pos = [o.x, o.y, o.z]; o.gearUp = s.g.gearUp ? ss(t, ...s.g.gearUp) : s.g.ground || s.g.gear ? 0 : 1; o.grd = !!s.g.ground;
    o.ailL = LIM.ail * o.w; o.ailR = -LIM.ail * o.w; o.elev = o.c > 0 ? LIM.elU * o.c : LIM.elD * o.c; o.rud = LIM.rud * o.r * (s.g.xw ? 0.9 : id === 'yw' || id === 'yw3' ? 1 : 0.45); o.spL = LIM.spl * clamp((o.w - 0.25) / 0.75); o.spR = LIM.spl * clamp((-o.w - 0.25) / 0.75); return o; }
  // aircraft frame → world (roll about its length, nose up, heading + sideways swing of the nose), about the centre of mass
  const rx = (p, a) => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a)], rz = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a), p[2]], ry = (p, a) => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)];
  const dirW = (F, d) => ry(rz(rx(d, F.phi), -F.th), F.psi + F.be), a2w = (F, p) => V.add(F.pos, dirW(F, V.sub(p, CG)));
  // camera frames: A fixed to the aircraft · H moves and turns with its path, horizon level · G like H, but heights are metres above the ground · S like H, but it follows only a third of the change of height (the aircraft is seen to sink) · R room
  const toW = (fr, F, p) => fr === 'A' ? a2w(F, p) : fr === 'R' ? p : V.add([F.pos[0], fr === 'G' ? 0 : F.pos[1] - CG[1], F.pos[2]], ry([p[0] - CG[0], p[1], p[2]], F.psi));
  // flight deck: pilot's frame (forward −z, left −x, y up from the floor) inside the nose
  const DECK = [2.95, 2.62, 0], h2a = (p) => [DECK[0] + p[2], DECK[1] + p[1], DECK[2] - p[0]];
  // ------------------------------------------------------------------ cameras: [u (share of the shot) or time if > 1, position, target, fov]
  const CK = {
    h1a: ['G', [0, [-13.5, 1.5, 4.5], [14, 5.6, 0.6], 79], [0.4, [-14.5, 1.6, 8.5], [11, 5.2, 0], 74], [1, [-20, 2.4, 26], [4.5, 3.4, 0], 58]],
    h1b: ['G', [0, [47, 2.0, 27], [20, 4.0, 0.5], 48], [1, [50, 2.8, 36], [15, 10.5, 0], 52]],
    h2a: ['H', [0, [12.5, -4.2, 15.5], [18.6, 1.3, 0.4], 46], [1, [26, -4.6, 15], [19.3, 1.5, 0.6], 46]],
    h2b: ['H', [0, [98, 21, 10], [18, 2.5, 0], 40], [1, [93, 16, 3], [18, 2.5, 0], 40]],
    hd: ['R', [0, [0.02, 1.27, -2.10], [0.06, 1.085, -0.50], 47], [0.4, [0.04, 1.22, -2.02], [0.05, 1.085, -0.50], 44], [1, [0.05, 1.20, -1.98], [0.04, 1.10, -0.50], 43]],
    w1a: ['H', [0, [4, 17, 32], [17, 2.4, 5.5], 42], [1, [14.5, 10.5, 27], [20.0, 2.7, 8.4], 34]],
    w1: ['H', [0, [14.5, 10.5, 27], [20.0, 2.7, 8.4], 34], [T.curve + 0.9, [18.0, 4.3, 27.5], [20.1, 2.6, 8.5], 29], [T.turn, [19.5, 3.5, 27.5], [20.2, 2.55, 8.5], 29], [T.below + 0.6, [19.4, 3.4, 27.2], [20.15, 2.55, 8.5], 29], [T.sq + 0.6, [17.2, 3.9, 25.4], [19.6, 1.90, 8.9], 27.5], [S0('f1') + 0.5, [16.6, 3.7, 25.0], [19.6, 1.90, 8.9], 27.5]],
    f1: ['A', [0, [36, 9.0, 20], [21.0, 2.5, 6.4], 37], [1, [32, 6.3, 17], [21.0, 2.3, 6.2], 37]],
    f2: ['H', [0, [19.4, 3.5, 27.5], [20.15, 2.55, 8.5], 29], [1, [19.6, 3.3, 27.5], [20.25, 2.5, 8.5], 29]],
    pa: ['H', [0, [84, 24, 30], [20, 2.5, 0], 40], [T.small + 0.3, [78, 20, 30], [23, 3, 1], 38], [T.wingE + 0.1, [45, 9.5, 25], [22.4, 2.9, 10.5], 34], [T.tailE - 0.1, [47, 9.5, 23], [24, 3.4, 9.0], 34], [T.tailE + 0.55, [60, 10.5, 15], [35.6, 6.6, 0], 34], [T.bit - 0.15, [42.5, 4.35, 11.0], [38.15, 4.4, 5.2], 38], [T.wind - 0.1, [42.3, 4.3, 10.8], [38.15, 4.4, 5.2], 38], [T.wind + 1.0, [59, 6, 80], [22.3, 4.0, 0], 47], [S1('pa') + 0.4, [57, 5, 84], [22.3, 4.0, 0], 47]],
    u1: ['D', [0, [0.74, 1.56, 0.44], [-0.50, 0.80, -0.55], 48], [1, [0.60, 1.50, 0.34], [-0.50, 0.78, -0.55], 46]],
    u2: ['A', [0, [42.2, 5.75, 10.8], [37.7, 5.0, 5.3], 37], [1, [41.9, 5.7, 10.5], [37.7, 5.0, 5.3], 36]],
    u3: ['H', [0, [35, 1, 92], [20.3, 4.0, 0], 49], [1, [43, -10, 102], [20, 3.0, 0], 47]],
    d1: ['D', [0, [0.95, 1.55, 0.44], [-0.14, 0.76, -0.52], 50], [1, [0.85, 1.50, 0.38], [-0.14, 0.76, -0.50], 47]],
    d2: ['S', [0, [20, 1, 96], [20.2, -4.0, 0], 45], [1, [22, 1, 99], [20.2, -4.0, 0], 46]],
    r1: ['D', [0, [0.40, 1.64, 0.52], [-0.42, 0.86, -0.55], 47], [1, [0.16, 1.60, 0.46], [-0.51, 0.84, -0.55], 45]],
    r2: ['A', [0, [25.2, 3.72, 15.2], [21.3, 3.03, 12.2], 42], [1, [24.9, 3.66, 15.2], [21.3, 3.03, 12.2], 41]],
    r3: ['A', [0, [25.2, 3.72, -15.2], [21.3, 3.03, -12.2], 42], [1, [24.9, 3.66, -15.2], [21.3, 3.03, -12.2], 41]],
    r4: ['H', [0, [88, 12, 3], [18, 3.5, 0], 41], [1, [93, 9, 2], [18, 3.5, 0], 41]],
    t1: ['H', [0, [98, 7, 2], [18, 6.5, 0], 41], [1, [94, 8, 4], [18, 6.5, 0.5], 41]],
    t2: ['H', [0, [110, 30, 6], [10, 3, 3], 41], [1, [132, 48, 10], [-30, -6, 12], 41]],
    t3: ['H', [0, [96, 9, -1], [18, 6, 0], 41], [1, [92, 10, -3], [18, 6, 0], 41]],
    y1: ['A', [0, [66, 15, 22], [35.2, 7.6, 0], 34], [1, [62, 13, 16], [35.4, 7.8, 0], 33]],
    y2: ['D', [0, [-0.04, 1.02, -0.42], [-0.53, 0.14, -0.94], 54], [1, [-0.08, 0.96, -0.46], [-0.53, 0.14, -0.95], 50]],
    y3: ['H', [0, [82, 27, 0], [22, 3.5, 0], 38], [1, [78, 25, 0], [22, 3.5, 0], 38]],
    y4: ['H', [0, [98, 32, 7], [14, 2, 0], 40], [1, [100, 36, 10], [6, 1, 3], 40]],
    y5: ['G', [0, [88, 15, 0], [18, 4.0, 0], 38], [1, [76, 13, 0], [20, 4.0, 0], 38]],
    fly: ['G*', [0, [39, 8.0, 22], [21, 2.4, 6.6], 38], [T.fflap + 0.6, [36, 5.6, 21], [20.8, 2.5, 6.2], 40], [T.frot + 0.5, [40, 4.4, 50], [18, 4.2, 1], 44], [T.foff + 0.3, [50, 4.8, 58], [17, 5.0, 0], 45], [T.fleft + 0.7, [96, 15, 18], [17, 3.5, 0], 42], [T.fcl + 0.3, [98, 19, 8], [14, 3.5, 1], 42], [T.flev + 0.5, [95, 17, 12], [17, 3.5, 0], 42], [T.e1 + 0.6, [60, 7.5, 32], [18, 2.6, 3], 38], [T.e2 + 0.7, [62, 24, 26], [20, 2.8, 1], 42], [T.e3 + 0.7, [76, 15, 17], [28.5, 4.8, 0], 37], [T.e4 + 0.3, [84, 14, 24], [24, 4.5, 0], 39], [T.card + 0.5, [14, 9, 98], [18.5, 15, 0], 42], [DUR + 2, [-4, 9, 104], [18, 15.5, 0], 42]],
  };
  function camOf(id, t, F) { const s = SHOT[IDX[id]], [fr, ...K] = CK[id], ks = K.map(([u, p, q, f]) => [u <= 1 ? lerp(s.t0, s.t1, u) : u, [...p, ...q, f]]), x = ks[0][1].map((_, j) => hermite(ks.map(([u, v]) => [u, v[j]]), t)), p = x.slice(0, 3), q = x.slice(3, 6);
    let M; if (fr === 'G*') { const k = ss(t, T.foff, T.fleft), g = F.pos[1] - CG[1]; M = (z) => { const w = toW('H', F, z); return [w[0], lerp(z[1] + 0.55 * Math.max(0, g), w[1], k), w[2]]; }; } else M = fr === 'D' ? (z) => a2w(F, h2a(z)) : fr === 'S' ? (z) => { const w = toW('H', F, z); return [w[0], z[1] + lerp(fly(s.sim, s.t0).pos[1], F.pos[1], 0.35) - CG[1], w[2]]; } : (z) => toW(fr, F, z);
    const pos = M(p), tgt = M(q), up = fr === 'A' || fr === 'D' ? dirW(F, [0, 1, 0]) : [0, 1, 0]; return { pos, tgt, up, fov: x[6], loc: p, fr }; }
  const YS = 130;      // the picture's centre lies this many px below the middle: the title band covers the top
  function project(c, p) { const f = V.nrm(V.sub(c.tgt, c.pos)), r = V.nrm(V.cross(f, c.up)), u = V.cross(r, f), d = V.sub(p, c.pos), z = V.dot(d, f), k = 960 / Math.tan(c.fov * DEG / 2) / Math.max(z, 1e-4); return [540 + V.dot(d, r) * k, 960 + YS - V.dot(d, u) * k, z]; }
  // ------------------------------------------------------------------ hand in front of the fan (room frame: the fan blows to −x; the hand is stretched out towards it, palm down)
  const HAND = { y: 1.10, z: -0.50, x: -0.04, w: -0.135, l: 0.095 };      // x middle of the hand, w wrist, l half its length; the fingers point to the fan (+x)
  const handAt = (t) => { const tilt = 20 * DEG * ss(t, T.tilt - 0.05, T.tilt + 0.9), up = 0.085 * ss(t, T.lift - 0.15, T.lift + 0.9) + 0.006 * Math.sin((t - T.tilt) * 9) * ss(t, T.lift, T.lift + 0.5) * 0.5; return { tilt, up, mid: [HAND.w + HAND.l * Math.cos(tilt), HAND.y + up + HAND.l * Math.sin(tilt), HAND.z] }; };
  // ------------------------------------------------------------------ picture controls: glows (0…1), studio darkness, arrows, air
  const pulse = (t, a, b, e = 0.25) => ss(t, a - 0.1, a - 0.1 + e) * (1 - ss(t, b, b + e + 0.1));
  function fx(id, t) { const g = {}, o = { g, dim: 0, slab: 0, deck: 0, room: 0, air: {}, arr: [] }, p = (a, b, e) => pulse(t, a, b, e);
    if (id === 'hd') o.room = 1; if (['u1', 'd1', 'r1', 'y2'].includes(id)) o.deck = 1;
    if (id === 'w1' || id === 'f2') { o.slab = 1; o.dim = 1; }
    if (id === 'w1') { g.top = p(T.curve, T.curve + 1.1); g.nose = p(T.nose, T.nose + 1.2); o.air.sec = ss(t, S0('w1') + 0.5, S0('w1') + 1.2) * (1 - ss(t, T.sq - 0.2, T.sq + 0.5)); o.press = [ss(t, T.above - 0.25, T.above + 0.2), ss(t, T.below - 0.25, T.below + 0.2)]; o.pOff = 1 - ss(t, T.sq + 1.0, T.sq + 1.6); g.patch = ss(t, T.sq - 0.1, T.sq + 0.3); o.load = ss(t, T.half - 0.75, T.half - 0.1); o.fDown = ss(t, T.down - 0.1, T.down + 0.35) * (1 - ss(t, start('wing2') - 0.1, start('wing2') + 0.3)); o.fUp = ss(t, T.upf - 0.1, T.upf + 0.35) * (1 - ss(t, T.above - 0.6, T.above - 0.2)); }
    if (id === 'f2') { o.air.sec = 1; o.fUp = 1; }
    if (id === 'f1') { g.flap = 0.85 * ss(t, T.out - 0.9, T.out - 0.4); }
    if (id === 'pa') { const all = ss(t, T.small - 0.1, T.small + 0.3);  g.ail = all * (1 - 0.0 * t); g.elev = g.rud = all; const hw = p(T.wingE, T.tailE - 0.15), ht = p(T.tailE, T.bit - 0.3); g.ail *= 1 - 0.75 * ht; g.elev *= 1 - 0.75 * hw; g.rud *= 1 - 0.75 * hw; const one = 1 - ss(t, T.bit - 0.45, T.bit - 0.05); g.ail *= one; g.rud *= one; }
    if (id === 'u2') { g.elev = ss(t, S0('u2'), S0('u2') + 0.3); o.air.tail = 1; o.tailF = ss(t, T.press - 0.1, T.press + 0.3); }
    if (id === 'u3') { g.elev = 1 - ss(t, T.moreL, T.moreL + 0.5); o.noseA = ss(t, T.nup - 0.5, T.nup - 0.1) * (1 - ss(t, T.moreL + 0.7, T.moreL + 1.1)); o.liftA = ss(t, T.moreL - 0.1, T.moreL + 0.3) * (1 - 0.0); o.thrA = ss(t, T.thr - 0.1, T.thr + 0.5); o.trail = 1; }
    if (id === 'd1') g.lever = p(T.less, T.nose2 - 0.3); if (id === 'd2') o.trail = 1;
    if (id === 'r2' || id === 'r3') { g[id === 'r2' ? 'ailL' : 'ailR'] = ss(t, S0(id) + 0.1, S0(id) + 0.5); o.air.ail = 1; }
    if (id === 'r4') { g.ailL = g.ailR = 1 - ss(t, T.wl + 1.2, T.wl + 1.7); o.tipL = ss(t, T.wl - 0.05, T.wl + 0.3); o.tipR = ss(t, T.wr - 0.05, T.wr + 0.3); }
    if (id === 't1') { o.bankL = 1; o.parts = ss(t, T.part - 0.1, T.part + 0.4); o.side = ss(t, T.pullL - 0.9, T.pullL - 0.4); } if (id === 't2') { o.trail = o.ahead = 1; o.side = 1; } if (id === 't3') { o.bankL = 1; o.parts = o.side = ss(t, T.right + 0.5, T.right + 0.9); }
    if (id === 'y1') g.rud = ss(t, T.ask - 0.1, T.ask + 0.3); if (id === 'y3') { g.rud = 1; o.air.rud = 1; } if (id === 'y4') { o.trail = 1; g.rud = 0.6; } if (id === 'y5') { o.air.cross = 1; g.rud = ss(t, T.keep - 0.1, T.keep + 0.3); o.line = 1; }
    if (id === 'fly') { g.flap = 0.7 * p(T.fflap, T.fflap + 1.2); g.eng = p(T.e1, T.e2 - 0.3); g.wing = p(T.e2, T.e3 - 0.3); g.ail = g.elev = g.rud = p(T.e3, T.e4 + 0.9); o.card = ss(t, T.card, T.card + 0.3); }
    return o; }
  function state(t, id = null) { const s = id ? SHOT[IDX[id]] : shotAt(t), F = fly(s.sim, t), q = { t, id: s.id, S: s, F, X: fx(s.id, t) }; q.cam = camOf(s.id, t, F); return q; }
  // share of the shot before in the picture (dissolve): [id of the shot before, weight of the new one]
  const mix = (t) => { const s = shotAt(t), i = IDX[s.id]; if (!i || !s.dis || t >= s.t0 + s.dis) return null; return [SHOT[i - 1].id, sm((t - s.t0 + 1 / 30) / (s.dis + 1 / 30))]; };
  const AIRV = { sec: 0.95, tail: 1.0, ail: 1.0, rud: 1.1, cross: 1 };      // shown air speed, chords per second (slow motion)
  // ------------------------------------------------------------------ titles [start, title, one line below, small note]
  const TITLES = [
    [0, 'Cái gì nâng máy bay?', 'Động cơ chỉ đẩy về phía trước', ''], [S0('h1b'), 'Cái gì nâng máy bay?', 'Nặng như vậy mà vẫn bay lên', ''], [S0('h2a'), 'Lái bằng gì trên trời?', 'Không còn mặt đường để bám', ''], [S0('h2b'), 'Lái bằng gì trên trời?', 'Lên, xuống, trái, phải', ''],
    [S0('hd'), 'Thử với bàn tay', 'Nghiêng mép trước lên một chút', 'chậm lại'], [T.bend - 0.1, 'Thử với bàn tay', 'Gió xuống dưới, tay lên trên', 'chậm lại'], [S0('w1a'), 'Cánh máy bay', 'Cũng bẻ gió xuống dưới', ''], [S0('w1'), 'Cánh máy bay', 'Cũng bẻ gió xuống dưới', 'chậm lại'], [start('wing2'), 'Áp suất', 'Trên ép yếu, dưới ép mạnh', 'minh hoạ'], [T.sq - 0.1, 'Khoẻ đến mức nào?', 'Trên mỗi mét vuông cánh', 'minh hoạ'],
    [S0('f1'), 'Cánh tà', 'Cho lúc bay chậm', ''], [S0('f2'), 'Cánh tà', 'Rộng hơn, cong hơn, nâng khoẻ hơn', 'chậm lại'], [S0('pa'), 'Các tấm điều khiển', 'Ở mép sau của cánh và đuôi', ''],
    [T.bit - 0.15, 'Các tấm điều khiển', 'Lệch một chút là đủ', 'chậm lại'], [T.wind + 0.1, 'Các tấm điều khiển', 'Lệch một chút là đủ', ''],
    [S0('u1'), 'Bay lên', 'Kéo cần lái về phía mình', ''], [S0('u2'), 'Bay lên', 'Gió ép đuôi xuống', 'chậm lại'], [S0('u3'), 'Bay lên', 'Mũi ngóc lên, cánh nâng mạnh hơn', ''], [S0('d1'), 'Bay xuống', 'Bớt sức đẩy, hạ nhẹ mũi', ''],
    [S0('r1'), 'Rẽ trái', 'Xoay cần lái sang trái', ''], [S0('r2'), 'Rẽ trái', 'Một bên vểnh lên, một bên cụp xuống', 'chậm lại'], [T.wl - 0.1, 'Rẽ trái', 'Cả máy bay nghiêng sang trái', ''], [S0('t1'), 'Nghiêng để rẽ', 'Lực nâng cũng nghiêng theo', ''], [S0('t2'), 'Nghiêng để rẽ', 'Bay theo một đường vòng rộng', 'tua nhanh'], [S0('t3'), 'Rẽ phải', 'Mọi thứ đảo lại', ''],
    [S0('y1'), 'Tấm đứng ở đuôi', 'Để làm gì?', ''], [S0('y2'), 'Tấm đứng ở đuôi', 'Lái bằng bàn đạp chân', ''], [S0('y3'), 'Tấm đứng ở đuôi', 'Xoay mũi sang trái, sang phải', ''], [S0('y4'), 'Tấm đứng ở đuôi', 'Giúp vòng rẽ được êm', ''], [S0('y5'), 'Gió thổi ngang', 'Giữ mũi thẳng theo đường băng', ''],
    [S0('fly'), 'Bay cùng nó', 'Từ đường băng lên trời', 'tua nhanh'], [T.fleft - 0.1, 'Bay cùng nó', 'Nghiêng trái, rồi bay thẳng', 'tua nhanh'], [T.e1 - 0.1, 'Lái bằng không khí', 'Động cơ đẩy, cánh nâng', ''], [T.e3 - 0.1, 'Lái bằng không khí', 'Vài tấm nhỏ dẫn đường', ''], [T.card, 'Lái bằng không khí', 'Tóm lại', ''],
  ].map(([t0, ti, su, note]) => ({ t0, ti, su, note }));
  const SOCKX = fly('yr', S0('y5')).pos[0] + CG[0] - 330;      // the windsock stands beside the runway ahead of the aircraft
  const FAN = { real: 86.25, rate: (F) => FANRATE(F.thr) };      // engine fan, rev/s (fast enough to be a blurred disc: no backward look)
  G.CB = { DEG, TAU, clamp, lerp, seg, sm, ss, V, L, L0, L1, W, DUR, T, SHOT, IDX, shotAt, S0, S1, CG, GEAR, LIM, GROUP, SIM, HI, fly, a2w, dirW, toW, rx, ry, rz, DECK, h2a, CK, YS, camOf, project, hermite, HAND, handAt, pulse, fx, state, mix, AIRV, TITLES, FAN, wheelY, SOCKX };
})(typeof window !== 'undefined' ? window : globalThis);
