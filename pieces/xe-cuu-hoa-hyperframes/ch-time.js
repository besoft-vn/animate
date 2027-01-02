// Shared clock and mechanics of "Có gì trong xe cứu hoả". Plain script: window.CH (page) / globalThis.CH (Node tools). No drawing here.
// Frame: metres, truck at the origin, forward = −z, left = −x, up = y, road at y = 0. Seen from behind (looking to −z) a positive turn about z is anticlockwise.
(function (G) {
  const DEG = Math.PI / 180, TAU = 2 * Math.PI, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u, seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (q) => { q = clamp(q); return q * q * (3 - 2 * q); }, ss = (t, a, b) => sm(seg(t, a, b));
  const V = { add: (a, b) => a.map((v, i) => v + b[i]), sub: (a, b) => a.map((v, i) => v - b[i]), mul: (a, k) => a.map((v) => v * k), dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: (a) => Math.hypot(...a), nrm: (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }, mix: (a, b, u) => a.map((v, i) => lerp(v, b[i], u)) };
  // ------------------------------------------------------------------ cues: lines and words of the narration
  const L = {}; for (const [id, a, b, w] of G.CHL) L[id] = { t0: a, t1: b, w }; const L0 = (id) => L[id].t0, L1 = (id) => L[id].t1;
  // W(line, word | [words to try], n-th, share of the line used when the word is no longer in the text)
  const W = (id, w, n = 1, fb = 0.5) => { for (const q of [].concat(w)) { const h = L[id].w.filter((z) => z[0] === q); if (h.length >= n) return h[n - 1][1]; } W.miss.push(id + ':' + w); return lerp(L0(id), L1(id), fb); }; W.miss = [];
  const DUR = Math.round((L1('ask') + 4.2) * 30) / 30;
  const CARS = 4;      // 5 t of water = this many small cars (claims.md, line tank1)

  // ------------------------------------------------------------------ truck geometry (research.md; ≈, no exact model)
  const TR = { R: 0.52, zf: -2.65, zr: 1.75, trF: 2.04, trR: 1.84, X: 1.25, cabF: -4.0, cabB: -1.15, bodyF: -1.05, bodyB: 3.95, top: 2.75, rail: 0.42 };
  const TANK = { x: 0.75, y0: 1.30, y1: 2.66, z0: -0.90, z1: 1.80, cross: [0.0, 0.9], full: 0.90, cap: 5000 };      // 1.5 × 1.36 × 2.7 m ≈ 5.5 m³, filled to 90 % ≈ 5,000 l
  const FOAM = { x0: -0.30, x1: 0.75, y0: 1.30, y1: 2.66, z0: 1.86, z1: 2.22 };      // ≈ 510 l
  const PUMP = { x: 0, y: 1.0, z: 2.80, r1: 0.055, r2: 0.150, vanes: 6, wrap: 1.15, dep: 0.085, a0: 148 * DEG, span: 328 * DEG, R0: 0.168, k: 0.0168 / DEG / 57.2958 * 1.0 };
  PUMP.k = 0.092 / PUMP.span; const volR = (a) => PUMP.R0 + PUMP.k * a;      // a = angle gone clockwise (from behind) since the tongue
  const PTO = { x: 0.30, y: 0.86, z: -1.28 }, STEP = { z0: 2.44, z1: 2.66, r1: 0.1985, r2: 0.1168, n1: 34, n2: 20, x: 0.28, y: 0.855 };      // step-up pair: 34 and 20 teeth, centre distance 0.3153 m
  { const d = Math.hypot(STEP.x - PUMP.x, STEP.y - PUMP.y); STEP.r1 = d * 34 / 54; STEP.r2 = d * 20 / 54; }
  // parts of the tour (research.md, version 2)
  const TIL = [0, 0.62, -0.42], DECK = 2.75, SEATS = [[-0.62, -2.86], [0.62, -2.86], [-0.84, -1.50], [-0.28, -1.50], [0.28, -1.50], [0.84, -1.50]];      // bar of the monitor's tiller; roof deck; 2 + 4 seats
  const REEL = { c: [-0.997, 1.90, 1.75], R: 0.155, w: 0.86, r: 0.018, roll: [-1.150, 1.32, 1.75] }, SMALLF = [-7.4, 0, 4.9];
  const LADS = { th: 75.5 * DEG, foot: [-3.2, 0.03, 26.71], heel: [-3.2, 0, 27.44], rope: [-3.2, 0, 26.02] };      // house ladder: stands at 75.5 degrees, rests on the sill at 4.2 m
  const TOWER = { x: -6, z: 16, w: 15, floors: 11, sec: 8.6, truck: [-8.325, 0, 7.2], yaw: 90 * DEG, el: 66.95 * DEG, len: 18.47, sill: 20.2 };
  const FAR = 35, HOUSEZ = 28, DLX = -1.9;      // monitor shot: the house stands this much further away: ≈ 60 m from the gun
  // pipes: polylines with rounded corners → even samples {p, s}
  function path(pts, r = 0.10, ds = 0.02) {
    const P = [pts[0]]; for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], u = V.nrm(V.sub(a, b)), w = V.nrm(V.sub(c, b)), q = Array.isArray(r) ? r[i - 1] : r, d = Math.min(q, V.len(V.sub(a, b)) * 0.49, V.len(V.sub(c, b)) * 0.49), A = V.add(b, V.mul(u, d)), C = V.add(b, V.mul(w, d)); for (let k = 0; k <= 10; k++) { const h = k / 10; P.push(V.add(V.add(V.mul(A, (1 - h) ** 2), V.mul(b, 2 * h * (1 - h))), V.mul(C, h * h))); } } P.push(pts[pts.length - 1]);
    return even(P, ds);
  }
  function even(P, ds) { const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + V.len(V.sub(P[i], P[i - 1]))); const len = S[S.length - 1], n = Math.max(2, Math.round(len / ds)), out = []; let k = 0; for (let i = 0; i <= n; i++) { const s = len * i / n; while (k < S.length - 2 && S[k + 1] < s) k++; out.push(V.mix(P[k], P[k + 1], S[k + 1] > S[k] ? (s - S[k]) / (S[k + 1] - S[k]) : 0)); } return { p: out, len, n, at: (s) => { const x = clamp(s / len) * n, i = Math.min(n - 1, Math.floor(x)); return V.mix(out[i], out[i + 1], x - i); }, tan: (s) => { const x = clamp(s / len) * n, i = Math.min(n - 1, Math.floor(x)); return V.nrm(V.sub(out[i + 1], out[i])); } }; }
  const spline = (pts, ds = 0.05) => { const P = []; for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)]; for (let k = 0; k < 24; k++) { const u = k / 24, u2 = u * u, u3 = u2 * u; P.push(b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u3))); } } P.push(pts[pts.length - 1]); return even(P, ds); };
  const exA = PUMP.span, exit = [-volR(exA) + 0.046, PUMP.y, PUMP.z];      // volute outlet: on the left, going up
  const MAN = { y: 1.66, z: 2.80, x: 0.86 }, OUT = [-0.72, 1.34, 3.86], OUT2 = [0.72, 1.34, 3.86];
  const PIPE = {
    suck: path([[-0.42, 1.34, 1.52], [-0.42, 1.17, 1.52], [-0.42, 1.17, 3.10], [-0.42, 1.0, 3.10], [0, 1.0, 3.10], [0, 1.0, PUMP.z + 0.03]], [0.10, 0.12, 0.10, 0.10, 0.12]),
    out: path([exit, [exit[0], MAN.y, MAN.z], [-0.72, MAN.y, MAN.z], [-0.72, MAN.y, 3.36], [-0.72, OUT[1], 3.50], OUT], [0.10, 0.11, 0.10, 0.09, 0.09]),
    out2: path([exit, [exit[0], MAN.y, MAN.z], [0.72, MAN.y, MAN.z], [0.72, MAN.y, 3.36], [0.72, OUT2[1], 3.50], OUT2], [0.10, 0.11, 0.10, 0.09, 0.09]),
    // the closed manifold: one neck up from the pump, one straight header with both outlet bends at its ends, the riser to the monitor on top of it
    neck: path([[exit[0], PUMP.y + 0.42, PUMP.z], [exit[0], MAN.y, MAN.z]], 0.1),
    left: path([[exit[0], MAN.y, MAN.z], [-0.72, MAN.y, MAN.z], [-0.72, MAN.y, 3.36], [-0.72, OUT[1], 3.50], OUT], [0.10, 0.10, 0.09, 0.09]),
    right: path([[exit[0], MAN.y, MAN.z], [0.72, MAN.y, MAN.z], [0.72, MAN.y, 3.36], [0.72, OUT2[1], 3.50], OUT2], [0.10, 0.10, 0.09, 0.09]),
    riser: path([[0.0, MAN.y, MAN.z], [0.0, 2.98, MAN.z]], 0.1),
    draft: path([[0, 1.0, 3.88], [0, 1.0, 3.10], [0, 1.0, PUMP.z + 0.03]], 0.05),
    fill: path([[-1.0, 0.92, 3.88], [-1.0, 0.92, 2.52], [-0.58, 1.95, 2.40], [-0.58, 2.35, 2.30], [-0.58, 2.35, 1.80]], [0.14, 0.16, 0.14, 0.12]),
    foam: path([[0.30, 1.30, 2.04], [0.30, 1.17, 2.04], [0.30, 1.17, 2.34], [-0.42, 1.17, 2.34]], [0.06, 0.06, 0.06]),
  };
  const VALVE = { suck: 0.95, out: 1.62 };      // butterfly valve on the tank pipe, outlet valve (arc length from the start of each pipe)
  const spiral = (() => { const P = []; for (let i = 0; i <= 60; i++) { const a = PUMP.span * (0.35 + 0.65 * i / 60), r = volR(a) - 0.035; P.push([PUMP.x + r * Math.cos(PUMP.a0 - a), PUMP.y + r * Math.sin(PUMP.a0 - a), PUMP.z]); } return even(P, 0.02); })();

  // ------------------------------------------------------------------ hose line A (left outlet) and the two people on it; they face +z, away from the truck
  const NZ = { x: -1.05, y: 1.10, z: 12.55, el: 20 * DEG }, MEN = [{ x: NZ.x + 0.24, z: 12.08 }, { x: NZ.x + 0.24, z: 10.75 }];
  const HOSE = { r: 0.040, A: spline([OUT, [-0.72, 1.30, 4.15], [-0.80, 0.85, 4.75], [-1.02, 0.22, 5.30], [-1.25, 0.045, 5.95], [-1.62, 0.040, 7.0], [-1.55, 0.040, 8.1], [-1.15, 0.040, 9.0], [-1.03, 0.16, 9.65], [-1.045, 0.62, 10.20], [-1.05, 0.985, 10.75], [-1.05, 1.03, 11.4], [-1.05, 1.06, 11.95], [-1.05, 1.085, 12.18]], 0.05) };
  for (const q of HOSE.A.p) q[1] = Math.max(q[1], HOSE.r + 0.001);      // never into the ground
  HOSE.B = { ...HOSE.A, p: HOSE.A.p.map((q) => [-q[0], q[1], q[2]]) };
  // whole way of the water: tank → pump → volute → outlet → hose
  const WAY = { a: PIPE.suck.len, b: PIPE.suck.len + 0.16, c: PIPE.suck.len + 0.16 + spiral.len, d: 0, e: 0 }; WAY.d = WAY.c + PIPE.out.len; WAY.e = WAY.d + HOSE.A.len;
  const wayAt = (s) => s < WAY.a ? PIPE.suck.at(s) : s < WAY.b ? V.mix(PIPE.suck.at(WAY.a), spiral.at(0), (s - WAY.a) / (WAY.b - WAY.a)) : s < WAY.c ? spiral.at(s - WAY.b) : s < WAY.d ? PIPE.out.at(s - WAY.c) : HOSE.A.at(s - WAY.d);

  // ------------------------------------------------------------------ cues and shots
  const T = {
    round: W('open1', 'vòng', 1, 0.45), openW: W('open1', 'mở', 1, 0.66), lampT: W('light', 'đèn', 1, 0.14), horn: W('light', 'còi', 1, 0.25), inCab: W('light', 'bên', 1, 0.55), rows: W('light', 'hai', 1, 0.68), crew: W('light', 'đội', 1, 0.86),
    gun: W('monitor', 'súng', 1, 0.2), turnG: W('monitor', 'xoay', 1, 0.35), sides: W('monitor', 'sang', 1, 0.4), shoot: W('monitor', 'bắn', 1, 0.52), sixty: W('monitor', 'khoảng', 1, 0.62), hot: W('monitor', 'dùng', 1, 0.76),
    ladW: W('ladder', 'thang', 1, 0.19), six: W('ladder', 'khoảng', 1, 0.26), reach: W('ladder', 'đủ', 1, 0.4), win: W('ladder', 'cửa', 1, 0.5), high: W('ladder', 'nhà', 1, 0.65), truckL: W('ladder', 'xe', 1, 0.93),
    roller: W('lockers', 'cửa', 1, 0.02), rollW: W('lockers', 'cuộn', 1, 0.27), scba: W('lockers', 'bình', 1, 0.35), cut: W('lockers', 'kìm', 1, 0.58), saw: W('lockers', 'cưa', 1, 0.82), axe: W('lockers', 'rìu', 1, 0.9), lamp: W('lockers', 'đèn', 1, 0.95),
    reelW: W('reel', 'cuộn', 1, 0.09), axle: W('reel', 'trục', 1, 0.37), pullR: W('reel', 'kéo', 1, 0.55), spray: W('reel', 'phun', 1, 0.7), smallW: W('reel', 'đám', 1, 0.88),
    open: W('tank1', 'mở', 1, 0.1), most: W('tank1', 'chiếm', 1, 0.24),
    tank: W('tank1', 'bồn', 1, 0.42), five: W('tank1', 'năm', 1, 0.5), ton: W('tank1', 'tấn', 1, 0.72), carsW: W('tank1', 'bằng', 1, 0.78),
    wall: W('tank2', 'vách', 1, 0.2), holes: W('tank2', 'khoét', 1, 0.28), than: W('tank2', 'nhờ', 1, 0.36), brake: W('tank2', 'phanh', 1, 0.52), turn: W('tank2', 'vào', 1, 0.5), orT: W('tank2', 'hay', 1, 0.46),
    pumpW: W('pump1', 'bơm', 1, 0.34), rearW: W('pump1', 'sau', 1, 0.44), useE: W('pump1', 'dùng', 1, 0.72), eng: W('pump1', 'động', 2, 0.8),
    neutral: W('pto', 'số', 1, 0.2), sw: W('pto', 'công', 1, 0.34), power: W('pto', 'sức', 1, 0.4), wheel: W('pto', 'bánh', 1, 0.58), split: W('pto', 'rẽ', 1, 0.7), shaft: W('pto', 'trục', 1, 0.8), spin: W('pto', 'quay', 1, 0.88),
    imp: W('pump2', 'cánh', 1, 0.24), eye: W('pump2', 'giữa', 1, 0.5), fling: W('pump2', 'văng', 1, 0.6), press: W('pump2', 'dồn', 1, 0.74), per: W('pump3', 'phút', 1, 0.2), sec: W('pump3', 'giây', 1, 0.75),
    fTank: W('flow', 'bồn', 1, 0.3), fPump: W('flow', 'bơm', 1, 0.46), fValve: W('flow', 'van', 1, 0.56), fHose: W('flow', ['cuộn', 'đường'], 1, 0.7), fFlat: W('flow', 'xẹp', 1, 0.86), fSwell: W('flow', 'căng', 1, 0.9),
    lance: W('nozzle1', 'lăng', 1, 0.3), jet: W('nozzle1', 'nước', 1, 0.36), push: W('nozzle1', 'đẩy', 1, 0.54), two: W('nozzle1', 'hai', 1, 0.86),
    twist: W('nozzle2', 'xoay', 1, 0.02), wide: W('nozzle2', 'xoè', 1, 0.3), drops: W('nozzle2', 'hạt', 1, 0.5), shield: W('nozzle2', 'che', 1, 0.78),
    fuel: W('foam1', 'xăng', 1, 0.12), hit: W('foam1', 'phun', 1, 0.3), floatW: W('foam1', 'nổi', 1, 0.58), spread: W('foam1', 'lan', 1, 0.9),
    foamT: W('foam2', 'bồn', 1, 0.2), mix: W('foam2', 'pha', 1, 0.34), layer: W('foam2', 'lớp', 1, 0.52), out: W('foam2', 'tắt', 1, 0.94),
    full: W('refill', 'phun', 1, 0.05), dry: W('refill', 'cạn', 1, 0.27), then: W('refill', 'khi', 1, 0.32), hyd: W('refill', 'trụ', 1, 0.55), pond: W('refill', 'hoặc', 1, 0.66), dropH: W('refill', 'thả', 1, 0.7), lift: W('refill', 'xuống', 1, 0.76), on: W('refill', 'tiếp', 1, 0.97),
    eTank: W('end', 'bồn', 1, 0.12), ePump: W('end', 'trạm', 1, 0.2), eBox: W('end', 'tủ', 1, 0.28), siren: W('end', 'khi', 1, 0.44), give: W('end', 'nhường', 1, 0.64), last: W('end', 'vì', 1, 0.75), jam: W('ask', 'kẹt', 1, 0.25), cta: W('ask', 'hãy', 1, 0.57),
  };
  T.pto = T.split - 0.35;
  const SHOT = [
    ['op', 0], ['lt1', L0('light') - 0.2], ['lt2', T.inCab - 0.15], ['mo1', L0('monitor') - 0.2], ['mo2', T.shoot - 0.2],
    ['ld0', L0('ladder') - 0.2], ['ld1', T.six - 0.12], ['ld2', T.reach - 0.02], ['ld3', T.high - 0.15], ['lka', L0('lockers') - 0.2], ['lkb', T.cut - 0.45], ['rl1', L0('reel') - 0.2], ['rl2', T.spray - 0.30],
    ['tk1', L0('tank1') - 0.2], ['tk1b', T.five - 0.15], ['tk2', L0('tank2') - 0.2], ['tk2b', T.than - 0.12], ['tk2c', T.orT - 0.06],
    ['pu1', L0('pump1') - 0.2], ['pt1', L0('pto') - 0.2], ['pt2', T.power - 0.15], ['p2', L0('pump2') - 0.2], ['p3', L0('pump3') - 0.2],
    ['fly', L0('flow') - 0.2], ['nz2', L0('nozzle2') - 0.2], ['fo1', L0('foam1') - 0.2], ['fo2a', L0('foam2') - 0.2], ['fo2b', T.layer - 0.15],
    ['rf0', L0('refill') - 0.2], ['rf1', T.then - 0.10], ['rf2', T.pond - 0.12], ['e1', L0('end') - 0.2], ['e2', T.siren - 0.15], ['e3', T.last - 0.10], ['aq', L0('ask') - 0.2],
  ].map(([id, t0], i, a) => ({ id, t0: Math.round(t0 * 30) / 30, t1: a[i + 1] ? Math.round(a[i + 1][1] * 30) / 30 : DUR }));
  const IDX = Object.fromEntries(SHOT.map((s, i) => [s.id, i])), shotAt = (t) => { let i = SHOT.length - 1; while (i > 0 && t < SHOT[i].t0 - 1e-6) i--; return SHOT[i]; }, S0 = (id) => SHOT[IDX[id]].t0, S1 = (id) => SHOT[IDX[id]].t1;

  // ------------------------------------------------------------------ monotone interpolation
  function herm(ts, vs, t) { const n = ts.length; if (n === 1 || t <= ts[0]) return vs[0]; if (t >= ts[n - 1]) return vs[n - 1]; let k = 0; while (t > ts[k + 1]) k++; const d = (j) => (vs[j + 1] - vs[j]) / (ts[j + 1] - ts[j]), m = (j) => { if (j === 0) return n > 2 ? d(0) * 0.9 : d(0); if (j === n - 1) return n > 2 ? d(n - 2) * 0.6 : d(n - 2); const a = d(j - 1), b = d(j); if (a * b <= 0) return 0; const h0 = ts[j] - ts[j - 1], h1 = ts[j + 1] - ts[j], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; return (w1 + w2) / (w1 / a + w2 / b); }; const h = ts[k + 1] - ts[k], u = (t - ts[k]) / h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * vs[k] + (u3 - 2 * u2 + u) * h * m(k) + (-2 * u3 + 3 * u2) * vs[k + 1] + (u3 - u2) * h * m(k + 1); }
  const curve = (keys) => { const ts = keys.map((q) => q[0]), vs = keys.map((q) => q[1]); return (t) => herm(ts, vs, t); };

  // ------------------------------------------------------------------ shafts: turns per second. Real: engine 25, cardan 29.5, impeller 50.2 (1,500 / 1,770 / 3,009 rpm); slowed shots divide all of them alike
  const REAL = { eng: 25, pto: 29.5, imp: 29.5 * 34 / 20 }, SLOWI = 0.42;      // slowed impeller, turns per second
  function impRate(t) { const id = shotAt(t).id; if (id === 'p2') return SLOWI * Math.pow(REAL.imp / SLOWI, 0.0); if (id === 'p3') return SLOWI * Math.pow(REAL.imp / SLOWI, ss(t, S0('p3') + 0.1, T.per + 1.3)); if (id === 'pt2') return 0.50 * ss(t, T.split + 0.15, T.split + 1.1); if (id === 'fly') return 0.45; if (id === 'e1' || id === 'rf1' || id === 'rf2' || id === 'rf0' || id === 'fo2a') return 0.45; return 0; }
  function engRate(t) { const id = shotAt(t).id; if (id === 'pt2') return 0.36; if (id === 'pu1') return 0.36; return impRate(t) * REAL.eng / REAL.imp; }
  // tables at 120 per second: turned angle of engine, cardan, impeller (signs applied at the end), road travelled, water phase
  const DT = 1 / 120, N = Math.ceil(DUR / DT) + 2, TB = { wat: new Float64Array(N + 1), imp: new Float64Array(N + 1), eng: new Float64Array(N + 1), road: new Float64Array(N + 1) };
  const VROAD = (t) => { const id = shotAt(t).id; return id === 'op' ? 11 * (1 - ss(t, T.round - 1.0, T.openW + 0.9)) : id === 'e2' ? 8.5 : id === 'e3' ? 9 : id === 'aq' ? creepV(t) : 0; };
  const creepV = (t) => 0.50 + 0.16 * Math.sin(t * 1.7);      // traffic jam: everybody rolls on slowly
  for (let i = 0; i < N; i++) { const t = i * DT; TB.imp[i + 1] = TB.imp[i] + impRate(t) * DT; TB.wat[i + 1] = TB.wat[i] + 2.3 * Math.tanh(impRate(t) / 2.3) * DT; /* drawn water: faster with the pump, but never past what 30 fps can show */ TB.eng[i + 1] = TB.eng[i] + engRate(t) * DT; TB.road[i + 1] = TB.road[i] + VROAD(t) * DT; }
  const integ = (f, t) => { const x = clamp(t / DT, 0, N - 0.001), k = Math.floor(x); return lerp(TB[f][k], TB[f][k + 1], x - k); };
  // engine +, gearbox countershaft −, take-off and cardan +, impeller − (two gear meshes, then one) : rotation.z seen from behind
  const sharp = (rate, n) => 1 - sm((Math.abs(rate) / 30 * n - 0.30) / 0.10);      // a part with n equal marks stays drawn while it moves less than 0.3 of their distance per frame
  function shafts(t) { const ri = impRate(t), re = engRate(t), ai = integ('imp', t) * TAU, ae = integ('eng', t) * TAU; return { eng: ae, cnt: -ae * 0.8, pto: ai * 20 / 34, imp: -ai, ri, re, rp: ri * 20 / 34, vane: 1 - sm((Math.abs(ri) / 30 * PUMP.vanes - 0.11) / 0.27) }; }

  // ------------------------------------------------------------------ slosh: surface tilt of a closed cell, driven by braking (oscillator at the first sloshing frequency)
  const GA = 9.81, LV = (TANK.y1 - TANK.y0) * 0.74, BR = { t0: T.than + 0.16, t1: T.brake + 2.1, a: 4.2 };
  const decel = (t) => BR.a * ss(t, BR.t0, BR.t0 + 0.35) * (1 - ss(t, BR.t1, BR.t1 + 0.35));
  // the bend: to the left, the water leans to the right; road ring turns under the trolleys
  const BEND = { R: 14, a: 3.0 }, lat = (t) => BEND.a * ss(t, S0('tk2c') - 0.1, S0('tk2c') + 0.75), bendAng = (t) => Math.sqrt(BEND.a / BEND.R) * (t - S0('tk2c'));
  function osc(len, zeta, id, acc) { const w = Math.sqrt(Math.PI * GA / len * Math.tanh(Math.PI * LV / len)), n = Math.ceil((S1(id) - S0(id) + 0.2) / DT), o = new Float64Array(n + 1); let x = 0, v = 0; for (let i = 0; i <= n; i++) { o[i] = x; const t = S0(id) + i * DT, f = acc(t) / GA; v += (w * w * (f - x) - 2 * zeta * w * v) * DT; x += v * DT; } return (t) => { const q = clamp((t - S0(id)) / DT, 0, n - 0.001), i = Math.floor(q); return lerp(o[i], o[i + 1], q - i); }; }
  const SL = { whole: osc(2.7, 0.045, 'tk2b', decel), cell: osc(0.9, 0.22, 'tk2b', decel), turnW: osc(1.5, 0.20, 'tk2c', lat), turnC: osc(0.75, 0.24, 'tk2c', lat) };
  const brakeDist = (() => { const o = [0]; let v = 12; for (let t = S0('tk2b'); t < S1('tk2b') + 0.1; t += DT) { v = Math.max(0, v - decel(t) * 1.15 * DT); o.push(o[o.length - 1] + v * DT); } return (t) => { const q = clamp((t - S0('tk2b')) / DT, 0, o.length - 1.001), i = Math.floor(q); return lerp(o[i], o[i + 1], q - i); }; })();

  // ------------------------------------------------------------------ the water front in the one move (metres along WAY)
  const front0 = curve([[S0('fly') + 0.1, -0.05], [T.fTank + 0.10, 0.10], [T.fPump - 0.15, WAY.a * 0.80], [T.fPump + 0.30, WAY.b], [T.fValve - 0.45, WAY.c], [T.fValve + 0.35, WAY.c + VALVE.out], [T.fHose + 0.15, WAY.d], [T.fFlat - 0.2, WAY.d + 2.4], [L1('flow') + 0.1, WAY.d + 5.6], [L0('nozzle1') + 0.45, WAY.e - 0.25], [L0('nozzle1') + 0.75, WAY.e + 1], [T.lance + 0.5, WAY.e + 2]]);      // the camera follows this one
  const front = (t) => front0(t) + 3.2 * sm((t - L0('nozzle1') + 0.77) / 0.80);      // the water itself runs ahead at the end: the hose is full when the second man comes into the picture
  const JET0 = T.jet - 0.30;      // the hose is full, then the nozzle is opened
  // pond: the tank feeds the pump until the water in the suction hose has reached it; then the tank valve closes (take 0…1) and the water in the tank pipe comes to rest
  const TAKE = T.lift + 0.56, take = (t) => ss(t, TAKE, TAKE + 0.5), flowT = (t) => { const x = clamp((t - TAKE) / 0.5, 0, 1); return Math.min(t, TAKE) - S0('rf2') + 0.5 * (x - x * x * x + x * x * x * x / 2); };      // flowT: seconds of full flow out of the tank
  // tank level 0…1 of the filling
  function level(t) { const id = shotAt(t).id; if (id === 'rf0') return lerp(1, 0.02, herm([T.full - 0.1, T.dry - 0.05, S1('rf0')], [0, 1, 1], t)); if (id === 'fly') return lerp(1, 0.9, seg(t, S0('fly'), S1('fly'))); if (id === 'rf1') return lerp(0.045, 0.56, ss(t, S0('rf1') + 0.5, S1('rf1') + 0.7)); if (id === 'rf2') return level(S0('rf2') - 1e-3) - 0.035 * clamp(flowT(t) / (TAKE + 0.25 - S0('rf2')), 0, 1); if (id === 'e1') return 0.95; return 1; }

  // ------------------------------------------------------------------ stream of water: a thrown body, v0 in the picture (slower than the real ≈ 37 m/s, same shape of arc)
  const traj = (p, el, v, az = 0) => { const d = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)]; return { p, v: V.mul(d, v), at: (s) => [p[0] + d[0] * v * s, p[1] + d[1] * v * s - 0.5 * GA * s * s, p[2] + d[2] * v * s], vel: (s) => [d[0] * v, d[1] * v - GA * s, d[2] * v] }; };
  // the long jet of the roof gun: air slows it, more and more as it breaks up, so it falls steeper than it rose. dragAim finds the drag that lands it on q
  const flyT = (p, el, az, v, k, x1) => { const d = [Math.sin(az), 0, Math.cos(az)], h = 1 / 240, P = [[0, 0]], W2 = [[v * Math.cos(el), v * Math.sin(el)]]; let x = 0, y = 0, a = W2[0][0], b = W2[0][1]; while (x < x1 && P.length < 3000) { const f = k * (0.3 + 1.7 * x / x1) * Math.hypot(a, b); a -= f * a * h; b -= (f * b + GA) * h; x += a * h; y += b * h; P.push([x, y]); W2.push([a, b]); } const look = (A, s) => { const u = clamp(s / h, 0, A.length - 1.001), i = Math.floor(u), w = u - i; return [lerp(A[i][0], A[i + 1][0], w), lerp(A[i][1], A[i + 1][1], w)]; }; return { y, T: (P.length - 1) * h, at: (s) => { const q = look(P, s); return [p[0] + d[0] * q[0], p[1] + q[1], p[2] + d[2] * q[0]]; }, vel: (s) => { const q = look(W2, s); return [d[0] * q[0], q[1], d[2] * q[0]]; } }; };
  const dragAim = (mp, q, el, v, arm) => { const az = Math.atan2(q[0] - mp[0], q[2] - mp[2]), p = [mp[0] + Math.sin(az) * Math.cos(el) * arm, mp[1] + Math.sin(el) * arm, mp[2] + Math.cos(az) * Math.cos(el) * arm], x = Math.hypot(q[0] - p[0], q[2] - p[2]); let a = 0, b = 0.2; for (let i = 0; i < 50; i++) { const k = (a + b) / 2; if (p[1] + flyT(p, el, az, v, k, x).y > q[1]) a = k; else b = k; } const f = flyT(p, el, az, v, a, x); return { el, az, v, T: f.T, k: a, x, tr: { p, v: f.vel(0), at: f.at, vel: f.vel } }; };
  const damp = (t) => ss(t, W('nozzle2', 'hút', 1) - 0.35, W('nozzle2', 'che', 1) + 0.45);      // the fog takes the heat: the wood fire sinks to half its height while that is said
  const TW = T.wide - 0.46, FOG = { a: curve([[TW + 0.12, 0], [TW + 0.85, 0.24], [T.wide + 1.30, 1]]) };      // the jet stays straight until "xa" has been said
  const TURN = (t) => ss(t, TW, TW + 0.85);      // the nozzle head turns first, the spray opens from it
  // low throw that hits a point: aim(p, q, speed) → angle, side angle, flight time; aimV: given angle → speed
  const aim = (p, q, v) => { const dx = q[0] - p[0], dz = q[2] - p[2], x = Math.hypot(dx, dz), y = q[1] - p[1], el = Math.atan((v * v - Math.sqrt(Math.max(0, v ** 4 - GA * (GA * x * x + 2 * y * v * v)))) / (GA * x)); return { el, az: Math.atan2(dx, dz), v, T: x / (v * Math.cos(el)) }; };
  const aimV = (p, q, el) => { const dx = q[0] - p[0], dz = q[2] - p[2], x = Math.hypot(dx, dz), y = q[1] - p[1], v = Math.sqrt(GA * x * x / (2 * Math.cos(el) ** 2 * (x * Math.tan(el) - y))); return { el, az: Math.atan2(dx, dz), v, T: x / (v * Math.cos(el)) }; };
  const jetOn = (t) => { const id = shotAt(t).id; return id === 'fly' ? ss(t, JET0, JET0 + 0.5) : id === 'nz2' || id === 'rf0' || id === 'fo2b' ? 1 : id === 'fo1' ? ss(t, T.hit - 0.1, T.hit + 0.2) : id === 'rf1' || id === 'rf2' ? 1 : 0; };
  const supply = (t) => { const id = shotAt(t).id; return id === 'rf0' ? 1 - ss(t, T.dry - 0.95, T.dry - 0.15) : id === 'rf1' ? ss(t, S0('rf1') + 0.85, S0('rf1') + 1.95) : 1; }, supS = (() => { const o = [0], a = S0('rf0'), n = Math.ceil((S1('rf1') - a) / DT) + 2; for (let i = 0; i < n; i++) o.push(o[i] + (0.12 + 0.88 * supply(a + i * DT)) * DT); return (t) => { const q = clamp((t - a) / DT, 0, n - 0.001), i = Math.floor(q); return lerp(o[i], o[i + 1], q - i); }; })();      // what the pump gets: nothing once the tank is empty, then the hydrant; supS = seconds of full flow
  const sagTraj = (p, el, v, az, t) => { const u = (x) => v * (0.10 + 0.90 * supply(x)), d = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], w = (s) => Math.max(u(t), shotAt(t - s).id === shotAt(t).id ? u(t - s) : 0), at = (s) => [p[0] + d[0] * w(s) * s, p[1] + d[1] * w(s) * s - 0.5 * GA * s * s, p[2] + d[2] * w(s) * s]; return { p, v: V.mul(d, v), at, vel: (s) => [d[0] * w(s), d[1] * w(s) - GA * s, d[2] * w(s)], end: (T1) => { let s = 0; while (s < T1 && at(s)[1] > 0.02) s += 0.01; return at(Math.min(s, T1)); } }; };      // jet of the roof gun while the pressure goes: water already on its way flies on, what follows falls short
  const GUN0 = T.shoot - 0.05, GUNA = { t: [S0('mo1'), T.turnG - 0.05, T.sides + 0.15, T.sides + 0.95, S1('mo1') + 0.3], y: [0, 0, 0.62, -0.50, -0.42], e: [0.0, 0.0, 0.12, 0.40, 0.44] }, gunPose = (t) => ({ yaw: herm(GUNA.t, GUNA.y, t), el: herm(GUNA.t, GUNA.e, t) });      // the gun turns to both sides and tilts
  // ladder: drawn out (metres), rungs climbed; reel: way the man walks with the hose
  const liftR = (t) => { const a = clamp((t - T.inCab + 0.12) / 0.75, 0, 1), b = clamp((t - S0('mo1') + 0.05) / 0.60, 0, 1); return (0.35 * a + 0.65 * a * a) * (1 - (1 - (1 - b) * (1 - b))); };      // the cab roof comes off in one piece and is put back
  const ladE = (t) => lerp(0.10, 7 * 0.28, ss(t, S0('ld1') - 0.1, T.reach - 0.10)), ladH = (t) => 6.6 + 2.55 * (t - S0('ld2')), ladUp = (t) => ss(t, T.ladW - 0.15, S1('ld0') + 0.15), pullS = (t) => 1.45 * ss(t, T.pullR - 0.35, S1('rl1') + 0.35);

  // ------------------------------------------------------------------ fuel tray of foam1 / foam2 (own place: centre z, near glass wall towards −x)
  const TRAY = { x: -1.0, z: 19.2, hx: 1.05, hz: 1.65, h: 0.62 };
  const tray = (t) => { const id = shotAt(t).id, W0 = 0.10; if (id === 'fo1') { const u = seg(t, T.hit + 0.55, T.spread + 0.5), w = lerp(W0, 0.49, u); return { water: w, fuel: Math.min(0.14, TRAY.h - w + 0.012), spill: ss(t, T.spread - 1.15, S1('fo1') + 0.6), foam: 0, fire: 1 }; } const f = seg(t, S0('fo2b') + 0.35, T.out - 0.15); return { water: W0 + 0.02 * f, fuel: 0.14, spill: 0, foam: id === 'fo2b' ? f : 0, fire: id === 'fo2b' ? 1 - ss(t, T.out - 0.9, T.out + 1.0) : 1 }; };

  // ------------------------------------------------------------------ cameras: orbit(target, azimuth: 0 = from the left side, 90 = from the front, −90 = from behind, elevation, distance, fov)
  const orb = (t, az, el, d, f = 28) => ({ t, az: az * DEG, el: el * DEG, d, f });
  const at = (p, t, f) => { const q = V.sub(p, t), d = V.len(q); return { t, az: Math.atan2(-q[2], -q[0]), el: Math.asin(q[1] / d), d, f }; };      // the same, given by place and target
  const TK = [0, 2.3, 0.45], PC = [-0.02, 1.03, PUMP.z];
  const CAM = {
    // ONE move round the closed truck: street, over the tail, along the right side, beacons, cab from above, monitor. op, lt1, lt2, mo1 share it
    op: [[0, orb([0, 2.05, -1.6], 66, 4, 11.5, 34)], [T.round - 1.5, orb([0, 1.95, -0.9], 48, 6, 14.5, 34)], [T.round + 0.1, orb([0, 1.8, 0.1], 8, 11, 24, 34)], [T.openW - 0.3, orb([0, 1.9, 0.4], -62, 27, 18, 34)], [L1('open1') - 0.1, orb([0, 2.3, -0.8], -148, 32, 13, 32)],
      [T.lampT - 0.1, orb([0.25, 3.12, -3.25], -232, 13, 6.4, 30)], [T.horn + 0.7, orb([0.0, 3.12, -3.25], -262, 11, 6.0, 30)], [T.inCab - 0.15, orb([0, 2.75, -2.9], -272, 24, 5.8, 31)], [T.rows - 0.1, orb([0, 2.52, -2.65], -288, 27, 7.2, 31)], [L1('light') - 0.1, orb([0, 2.52, -2.6], -302, 28, 7.0, 31)],
      [T.gun - 0.1, orb([0, 4.0, 2.35], -366, 17, 8.2, 31)], [T.sides, orb([0, 4.0, 2.45], -384, 12, 8.0, 31)], [S1('mo1') + 0.2, orb([0, 4.05, 2.5], -408, 9, 7.8, 31)]],
    mo2: [[S0('mo2'), at([-5.6, 5.0, -5.4], [1.1, 3.9, 6], 40)], [T.sixty - 0.45, at([-4.9, 6.4, -8.5], [1.3, 4.0, 10], 40)], [T.sixty + 0.55, at([-3.6, 9.0, -14], [1.0, 2.5, 30], 40)], [T.sixty + 1.45, at([-3.6, 9.0, -13.3], [0.9, 2.6, 31], 40)], [S1('mo2'), at([-4.2, 8.2, 8], [0.3, 4.1, 55], 36)]],
    ld0: [[S0('ld0'), orb([0.55, 3.75, 1.5], -112, 26, 11.5, 34)], [S1('ld0'), orb([0.55, 3.9, 1.5], -126, 19, 11.5, 34)]],
    ld1: [[S0('ld1'), orb([-3.2, 3.5, 27.0], 128, 3, 12.2, 34)], [S1('ld1'), orb([-3.2, 3.9, 27.0], 120, 2, 12.6, 34)]],
    ld2: [[S0('ld2'), orb([-3.2, 3.9, 27.2], 62, 4, 10.6, 34)], [S1('ld2'), orb([-3.2, 4.3, 27.3], 52, 8, 10.0, 34)]],
    ld3: [[S0('ld3'), orb([-3.6, 10.2, 9], 66, 2, 40, 44)], [S1('ld3'), orb([-4.2, 13.4, 11], 58, 1, 47, 46)]],
    lka: [[S0('lka'), orb([-1.0, 1.75, 0.9], 42, 8, 21, 30)], [T.rollW - 1.2, orb([-1.0, 1.75, 0.55], 14, 6, 12, 30)], [T.rollW + 0.05, orb([-1.0, 1.66, 0.42], 8, 5, 6.4, 30)], [T.scba + 0.1, orb([-1.0, 1.68, -0.10], 4, 5, 6.2, 30)], [S1('lka'), orb([-1.0, 1.68, -0.42], -6, 5, 5.4, 30)]],
    lkb: [[S0('lkb'), orb([1.0, 2.05, 0.66], 168, 5, 6.4, 30)], [T.cut + 0.5, orb([1.0, 2.18, 0.60], 174, 5, 4.6, 30)], [T.saw - 0.35, orb([1.0, 2.12, 0.58], 180, 5, 4.4, 30)], [T.saw + 0.3, orb([1.0, 1.90, 0.62], 183, 6, 4.5, 30)], [T.axe + 0.25, orb([1.0, 2.18, 1.72], 186, 5, 4.9, 30)], [S1('lkb'), orb([1.0, 2.15, 1.80], 192, 5, 4.7, 30)]],
    rl1: [[S0('rl1'), orb([-1.05, 2.05, 1.75], 26, 7, 4.1, 30)], [T.axle, orb([-1.10, 2.0, 1.80], 18, 6, 3.9, 30)], [T.pullR - 0.1, orb([-1.6, 1.75, 2.35], 2, 7, 8.2, 32)], [S1('rl1'), orb([-1.9, 1.75, 2.75], -8, 8, 9.2, 32)]],
    rl2: [[S0('rl2'), orb([-5.3, 1.5, 4.9], 24, 15, 12.0, 34)], [S1('rl2'), orb([-5.5, 1.5, 5.0], 12, 13, 11.2, 34)]],
    tk1: [[S0('tk1'), orb([0, 2.05, 0.2], 34, 13, 17, 30)], [S1('tk1'), orb([0, 2.15, 0.35], 40, 17, 11.5, 30)]],
    tk1b: [[S0('tk1b'), orb([0.55, 2.6, 0], -74, 9, 29, 30)], [S1('tk1b'), orb([0.55, 2.55, 0], -88, 6, 28, 30)]],
    tk2: [[S0('tk2'), orb(TK, 34, 24, 12.5, 30)], [S1('tk2'), orb([0, 2.25, 0.45], 20, 17, 10.0, 30)]],
    tk2b: [[S0('tk2b'), orb([0, 2.30, 0.45], 9, 5, 13.2, 30)], [S1('tk2b'), orb([0, 2.30, 0.45], -5, 5, 12.7, 30)]],
    tk2c: [[S0('tk2c'), orb([0, 2.72, -0.3], -84, 3, 14.6, 30)], [S1('tk2c'), orb([0, 2.72, -0.3], -95, 4, 14.0, 30)]],
    pu1: [[S0('pu1'), orb([0, 1.9, 1.0], -46, 14, 15.5, 30)], [T.rearW + 0.2, orb([-0.05, 1.35, 2.8], -66, 12, 6.0, 30)], [T.useE - 0.35, orb([0, 1.2, 1.6], -28, 15, 11.5, 30)], [T.eng + 0.3, orb([0, 1.4, -2.45], 20, 16, 8.6, 30)], [S1('pu1'), orb([0, 1.35, -2.55], 32, 15, 7.8, 30)]],
    pt1: [[S0('pt1'), orb([-0.25, 1.92, -3.50], -134, 34, 1.25, 30)], [S1('pt1'), orb([-0.23, 1.92, -3.50], -126, 34, 0.98, 30)]],
    pt2: [[S0('pt2'), orb([0.1, 1.25, -1.2], 58, 30, 11.5, 30)], [T.wheel + 0.25, orb([0.05, 1.25, 0.1], 50, 32, 13.5, 30)], [T.split + 0.1, orb([0.15, 0.95, -1.5], 10, 40, 7.0, 30)], [T.spin + 0.1, orb([0.05, 1.35, 1.7], -54, 27, 10.0, 30)], [S1('pt2'), orb([0.05, 1.35, 1.9], -58, 26, 9.2, 30)]],
    p2: [[S0('p2'), orb([-0.02, 1.17, PUMP.z], -68, 10, 3.3, 24)], [T.eye - 0.1, orb([-0.02, 1.17, PUMP.z], -62, 12, 2.9, 24)], [S1('p2'), orb([-0.03, 1.17, PUMP.z], -82, 7, 3.0, 24)]],
    p3: [[S0('p3'), orb([-0.03, 1.17, PUMP.z], -82, 7, 3.0, 24)], [S1('p3'), orb([-0.03, 1.17, PUMP.z + 0.02], -66, 10, 3.1, 24)]],
    // ONE move with the water: tank → pump → valves → hose → nozzle, then round the two people
    fly: (() => { const at = (t, az, el, d, up = 0, back = 0.25) => { const p = wayAt(Math.min(front0(t) - back, WAY.e)); return [t, orb([p[0], p[1] + up, p[2]], az, el, d, 30)]; }, h0 = T.fHose + 0.20, h1 = L0('nozzle1') + 0.30, H = [0, 0.25, 0.5, 0.75, 1].map((u) => lerp(h0, h1, u)); return [[S0('fly'), orb([0, 1.90, 0.45], 16, 13, 11.5, 30)], [T.fTank + 0.05, orb([-0.1, 1.55, 1.25], -4, 9, 7.0, 30)], [T.fPump + 0.05, orb([-0.1, 1.20, 2.75], -46, 12, 4.6, 30)], [T.fValve - 0.35, orb([-0.2, 1.32, 2.95], -56, 14, 4.3, 30)], [T.fValve + 0.45, orb([-0.62, 1.50, 3.25], -44, 15, 3.9, 30)],
      at(H[0], -46, 16, 3.3, 0.10), at(H[1], -36, 15, 2.6, 0.16), at(H[2], -24, 14, 2.3, 0.22), at(H[3], -14, 12, 2.7, 0.24), at(H[4], -4, 9, 3.9, 0.18), [T.lance - 0.10, orb([-0.95, 1.20, 12.25], 20, 8, 3.7, 30)], [T.jet + 0.2, orb([-0.95, 1.24, 12.45], 14, 7, 3.9, 30)], [T.push + 0.2, orb([-0.9, 1.5, 11.8], 2, 6, 8.2, 32)], [T.two, orb([-0.9, 1.6, 11.6], 12, 7, 8.4, 32)], [S1('fly'), orb([-0.9, 1.6, 11.7], 22, 8, 8.4, 32)]]; })(),
    nz2: [[S0('nz2'), orb([-1.05, 1.13, 12.42], 20, 9, 1.9, 28)], [TW + 0.90, orb([-1.05, 1.13, 12.45], 28, 8, 1.85, 28)], [T.wide + 1.60, orb([-0.95, 2.1, 13.95], 42, 9, 14.6, 32)], [S1('nz2'), orb([-0.95, 2.1, 13.95], 50, 9, 13.6, 32)]],
    fo1: [[S0('fo1'), orb([TRAY.x, 1.55, TRAY.z], 30, 13, 14.5, 31)], [T.floatW - 0.3, orb([TRAY.x, 1.40, TRAY.z], 10, 9, 12.0, 31)], [S1('fo1'), orb([TRAY.x - 0.2, 1.40, TRAY.z], 2, 12, 12.9, 31)]],
    fo2a: [[S0('fo2a'), orb([0.1, 2.15, 1.2], -18, 18, 11.5, 30)], [T.mix - 0.1, orb([0.0, 1.55, 1.95], -26, 20, 7.8, 30)], [S1('fo2a'), orb([-0.12, 1.28, 2.4], -34, 26, 4.6, 30)]],
    fo2b: [[S0('fo2b'), orb([TRAY.x, 1.55, TRAY.z], 26, 22, 13.6, 31)], [S1('fo2b'), orb([TRAY.x, 1.35, TRAY.z], 4, 18, 12.0, 31)]],
    rf0: [[S0('rf0'), orb([-0.3, 2.5, 1.6], -50, 15, 18, 32)], [S1('rf0'), orb([-0.2, 2.35, 2.75], -36, 13, 14.6, 32)]],
    rf1: [[S0('rf1'), orb([-1.2, 1.35, 3.3], -62, 13, 16.0, 31)], [S1('rf1'), orb([-1.45, 0.72, 3.3], -54, 14, 13.4, 31)]],
    rf2: [[S0('rf2'), orb([-0.3, 0.9, 3.2], -72, 10, 22.5, 31)], [S1('rf2'), orb([-0.3, 0.95, 3.5], -64, 11, 20.5, 31)]],
    e1: [[S0('e1'), orb([0, 2.9, 0.0], 32, 12, 27.5, 32)], [T.eTank + 0.1, orb([0, 2.5, 0.6], 2, 13, 21, 32)], [T.ePump + 0.15, orb([0, 1.75, 2.2], -46, 13, 13.0, 32)], [T.ePump + 0.5, orb([0, 1.8, 2.1], -48, 13, 13.2, 32)], [S1('e1'), orb([0, 2.9, 0.1], -32, 12, 27, 32)]],
    e2: [[S0('e2'), orb([0.6, 1.3, -7.0], 74, 24, 36, 32)], [S1('e2'), orb([0.6, 1.3, -6.5], 64, 20, 31, 32)]],
    e3: [[S0('e3'), orb([0, 2.3, 0], -50, 6, 22, 32)], [S1('e3') + 1.5, orb([0, 2.5, 0], -66, 8, 28, 32)]],
    aq: [[S0('aq'), orb([-0.1, 1.9, -5.5], 72, 11, 15.5, 38)], [T.cta - 0.2, orb([-0.3, 1.1, -8.0], 78, 15, 20, 38)], [DUR, orb([-0.5, 0.9, -9.5], 84, 20, 23, 38)]],
  };
  CAM.lt1 = CAM.lt2 = CAM.mo1 = CAM.op;
  const CK = Object.fromEntries(Object.entries(CAM).map(([k, a]) => [k, { ts: a.map((q) => q[0]), v: a.map(([, q]) => [...q.t, q.az, q.el, Math.log(q.d), q.f]) }]));
  function cam(t, id = shotAt(t).id) { const q = CK[id], x = q.v[0].map((_, j) => herm(q.ts, q.v.map((z) => z[j]), t)), D = Math.exp(x[5]), tg = x.slice(0, 3); return { tgt: tg, pos: [tg[0] - D * Math.cos(x[4]) * Math.cos(x[3]), tg[1] + D * Math.sin(x[4]), tg[2] - D * Math.cos(x[4]) * Math.sin(x[3])], fov: x[6], up: [0, 1, 0] }; }
  function project(c, p) { const f = V.nrm(V.sub(c.tgt, c.pos)), r = V.nrm(V.cross(f, c.up)), u = V.cross(r, f), d = V.sub(p, c.pos), z = V.dot(d, f), k = 960 / Math.tan(c.fov * DEG / 2) / Math.max(z, 1e-4); return [540 + V.dot(d, r) * k, 960 - V.dot(d, u) * k, z]; }

  // ------------------------------------------------------------------ what is shown, lit, opened
  const pulse = (t, a, b, r = 0.22, f = 0.35) => Math.min(ss(t, a - r, a + 0.05), 1 - ss(t, b, b + f));
  function fx(t) {
    const id = shotAt(t).id, p = pulse, g = {}, F = { id, set: 'studio', dim: 1, shell: 0, g, shut: 0, truck: 1, men: 0, hose: 0 };
    const yard = (d = 0) => { F.set = 'yard'; F.dim = d; };
    if (id === 'e2' || id === 'e3') { F.set = 'street'; F.dim = 0; F.shell = 1; }
    const tour = () => { F.set = 'street'; F.dim = 1; F.shell = 1; F.tour = 1; };      // closed truck in a dark hall, lit like the street it came from
    if (id === 'op') { tour(); F.dim = ss(t, T.round - 0.5, T.openW + 0.3); F.crew = 1; }
    if (id === 'lt1') { tour(); F.crew = 1; g.siren = p(t, T.horn - 0.05, T.horn + 0.9); }
    if (id === 'lt2') { tour(); F.crew = 1; F.up = liftR(t); }
    if (id === 'mo1') { tour(); F.up = liftR(t); F.crew = 1; F.gunner = 1; g.gun = 0.8 * p(t, T.gun, T.turnG - 0.2); }
    if (id === 'mo2') { yard(0); F.shell = 1; F.gunner = 1; F.far = 1; }
    if (id === 'ld0') { tour(); F.carry = 1; g.ladder = 0.9 * p(t, T.ladW - 0.75, 999); }
    if (id === 'ld1' || id === 'ld2') { yard(0); F.shell = 1; F.truck = 0; F.lad = id === 'ld1' ? 'draw' : 'climb'; }
    if (id === 'ld3') { F.set = 'tower'; F.dim = 0; F.shell = 1; }
    if (id === 'lka') { tour(); F.shut = ss(t, T.roller - 0.05, T.roller + 1.35); g.roll = p(t, T.rollW, T.scba - 0.1); g.scba = p(t, T.scba, 999); }
    if (id === 'lkb') { tour(); F.shut = 1; F.shutR = ss(t, S0(id) - 0.75, T.cut + 0.05); g.cut = p(t, T.cut, T.saw - 0.1); g.saw = p(t, T.saw, T.axe - 0.05); g.axe = p(t, T.axe, T.lamp - 0.05); g.lampT = p(t, T.lamp, 999); }
    if (id === 'rl1') { tour(); F.shut = 1; F.reel = 1; g.reel = 0.9 * p(t, T.reelW, T.axle + 0.2); }
    if (id === 'rl2') { yard(0); F.shell = 1; F.shut = 1; F.reel = 2; }
    if (id === 'aq') { F.set = 'jam'; F.dim = 0.62 * ss(t, T.cta - 0.5, T.cta + 0.15); F.shell = 1; F.crew = 1; }
    if (id === 'rf0') { yard(0); F.shell = 0.14; F.men = 2; F.hose = 2; F.monitor = 1; }
    if (id === 'tk1') { tour(); F.shell = 1 - 0.90 * ss(t, T.open - 0.1, T.open + 1.15); g.tank = 0.8 * p(t, T.tank - 0.05, 999); }
    if (id === 'tk1b') { F.truck = 0; F.balance = 1; }
    if (id === 'tk2') { F.shell = 0; F.rest = 1; g.baffle = p(t, T.wall, 999); }
    if (id === 'tk2b') { F.truck = 0; F.two = 1; }
    if (id === 'tk2c') { F.truck = 0; F.bend = 1; }
    if (id === 'pu1') { F.shell = 0.10; g.pump = 0.9 * p(t, T.pumpW, T.useE - 0.2); g.engine = 0.9 * p(t, T.eng - 0.15, 999); F.ghost = 0.88 * p(t, T.pumpW - 0.55, T.useE - 0.1, 0.5, 0.6); }
    if (id === 'pt1') { F.cabin = 1; g.lamp = ss(t, T.sw + 0.25, T.sw + 0.35); }
    if (id === 'pt2') { F.shell = 0; F.noTank = 1; g.engine = 0.5 * p(t, T.power, 999); g.axle = 1;      /* no power: grey */ g.pto = 0.9 * p(t, T.split, T.shaft + 0.5); g.card = 0.9 * p(t, T.shaft, 999); g.pump = 0.7 * p(t, T.spin + 0.2, 999); F.engage = ss(t, T.split - 0.25, T.split + 0.15); }
    if (id === 'p2' || id === 'p3') { F.pumpOnly = 1; g.vane = 0.8 * p(t, T.imp, T.eye - 0.5); g.eye = p(t, T.eye, T.fling - 0.1); F.part = 1; }
    if (id === 'fly') { const o = ss(t, T.fHose - 0.25, T.fHose + 1.0); F.set = 'yard'; F.dim = 1 - o; F.shell = 0; F.men = 1; F.hose = 1; F.front = front(t); g.valve = 0.9 * p(t, T.fValve - 0.1, T.fHose - 0.3); g.pump = 0.25 * p(t, T.fPump, T.fValve - 0.4); g.nozzle = 0.8 * p(t, T.lance, T.jet + 0.1); F.shell = ss(t, T.fFlat - 0.4, T.fFlat + 0.4); }
    if (id === 'nz2') { yard(0); F.shell = 1; F.men = 1; F.hose = 1; F.near = 1; g.nozzle = 0.5 * p(t, T.twist, TW + 0.9); }
    if (id === 'fo1') { yard(0.0); F.shell = 1; F.tray = 1; g.fuel = 0.5 * p(t, T.floatW - 0.1, T.floatW + 1.2); }
    if (id === 'fo2a') { F.shell = 0.05; F.ghost = 1; g.foam = 0.9 * p(t, T.foamT, T.mix); F.mix = ss(t, T.mix - 0.1, T.mix + 0.5); g.foamPipe = 0.8 * p(t, T.mix, 999); }
    if (id === 'fo2b') { yard(0.0); F.shell = 1; F.tray = 1; F.foamJet = 1; }
    if (id === 'rf1') { yard(0.0); F.shell = 0.14; F.hydrant = 1; F.monitor = 1; g.hyd = 0.5 * p(t, T.hyd, T.hyd + 0.9); }
    if (id === 'rf2') { F.pond = 1; F.shell = 0.14; F.monitor = 1; g.strain = 0.6 * p(t, T.dropH + 0.2, T.lift - 0.3); F.lift = ss(t, T.lift - 0.5, T.lift + 0.6); F.drop = ss(t, T.dropH - 0.1, T.dropH + 1.1); }
    if (id === 'e1') { F.shell = 0.12 + 0.88 * ss(t, T.eBox - 0.45, T.eBox - 0.05); F.shut = F.shutR = 1; g.tank = 0.8 * p(t, T.eTank, T.ePump - 0.1); g.pump = 0.9 * p(t, T.ePump, T.eBox - 0.3); g.valve = 0.5 * g.pump; g.lock = 0.5 * p(t, T.eBox, 999); F.ghost = 0.9 * p(t, T.ePump - 0.3, T.eBox - 0.6, 0.35, 0.25); }
    return F;
  }
  function state(t) { t = clamp(t, 0, DUR - 1e-4); const s = shotAt(t); return { t, id: s.id, S: s, F: fx(t), sh: shafts(t), cam: cam(t), lev: level(t), road: integ('road', t) - integ('road', s.t0) }; }

  // ------------------------------------------------------------------ cars that give way (e2): each slows, moves to the right kerb and stops before the truck is next to it. Same lane direction (−z). d = distance ahead of the truck's place at the cut
  const ROAD = { park: -2.25, lane1: -5.45, lane2: -8.75, opp: -15.3 }, LANE = -3.95;
  const GIVE = [{ x0: 0, x1: 2.98, z: -25.5, v: 6.0, d0: 0.43, side: 1.85, col: '#3f6ea5' }, { x0: 0, x1: 2.8, z: -31.5, v: 6.0, d0: 0.8, col: '#d8dadd' }, { x0: 0.1, x1: 2.8, z: -44, v: 6.0, d0: 1.2, col: '#8e2b2b' }];
  function giver(c, t) { const t0 = S0('e2') + 0.3 + c.d0, ts = 2.6, q = (x) => { const u = clamp(x / ts); return c.v * (x < 0 ? x : Math.min(x, ts) - ts * (u * u * u - u * u * u * u / 2) ); }, x = t - t0, adv = q(x), LT = c.side || 2.3, u = sm(x / LT); const dx = lerp(c.x0, c.x1, u), v = c.v * (x < 0 ? 1 : 1 - sm(x / ts)), e = 0.02, da = (sm((x + e) / LT) - sm((x - e) / LT)) / (2 * e) * (c.x1 - c.x0), yaw = v > 0.05 ? -Math.atan2(da, Math.max(v, 1.6)) : -Math.atan2(da, 1.6); return { x: dx, z: c.z - adv + (integ('road', t) - integ('road', S0('e2'))), a: yaw, v, dist: adv, brake: x > 0 ? 1 : 0, sig: x > -1.0 && x < 3.2, t0: t0 - 1.0 }; }
  const blink = (t, t0) => ((t - t0) * 1.5 % 1 + 1) % 1 < 0.5;      // indicator: 90 per minute, lit first

  const BALC = [0, 1, 2, 3].map((i) => T.carsW - 0.75 + i * 0.44);      // the four cars start to come down onto the scales
  const SLO = 'chậm lại', MINH = 'minh hoạ';
  const TITLES = [
    [0, 'Trong xe cứu hoả có gì?', 'Đi một vòng quanh xe'], [T.openW - 0.1, 'Trong xe cứu hoả có gì?', 'Rồi mở ra xem từng bộ phận'], [S0('lt1'), 'Đèn xoay, còi hụ', 'Báo cho mọi người từ xa'], [S0('lt2'), 'Cabin', 'Hai hàng ghế cho cả đội'],
    [S0('mo1'), 'Súng phun nước', 'Trên nóc, phía sau xe'], [T.turnG - 0.25, 'Súng phun nước', 'Xoay ngang, ngẩng lên được'], [S0('mo2'), 'Tia nước vươn xa', 'Khi lửa quá nóng để lại gần', MINH], [S0('ld0'), 'Thang', 'Nằm dọc trên nóc xe'], [S0('ld1'), 'Thang', 'Kéo ra dài ≈ 6 mét'], [S0('ld2'), 'Leo tới tầng hai', 'Một người luôn giữ chân thang'], [S0('ld3'), 'Xe thang', 'Cho những ngôi nhà cao hơn'],
    [S0('lka'), 'Ngăn đồ nghề', 'Cửa cuốn ở hai bên hông'], [T.rollW - 0.25, 'Cuộn vòi', 'Cuộn tròn, xếp sẵn'], [T.scba - 0.1, 'Bình khí thở', 'Để vào nơi đầy khói'], [S0('lkb'), 'Kìm thuỷ lực', 'Cắt cửa ô tô bị nạn'], [T.saw - 0.15, 'Cưa máy', 'Cắt kim loại'], [T.axe - 0.12, 'Rìu', 'Phá cửa, mở lối'], [T.lamp - 0.12, 'Đèn pin', 'Soi đường trong khói'],
    [S0('rl1'), 'Cuộn vòi nhỏ', 'Quấn sẵn trên trục'], [S0('rl2'), 'Phun được ngay', 'Dập đám cháy nhỏ', MINH],
    [S0('tk1'), 'Mở vỏ xe ra', 'Xem bên trong có gì'], [T.most - 0.1, 'Bồn nước', 'Chiếm nhiều chỗ nhất'], [S0('tk1b'), 'Nặng 5 tấn', '5.000 lít nước', MINH], [BALC[0] - 0.1, 'Nặng 5 tấn', '≈ ' + CARS + ' chiếc ô tô con', MINH], [S0('tk2'), 'Vách khoét lỗ', 'Chia bồn thành nhiều ngăn'], [S0('tk2b'), 'Khi phanh gấp', 'Vách giữ nước khỏi ập tới', MINH], [S0('tk2c'), 'Khi vào cua', 'Vách giữ nước khỏi dồn một bên', MINH],
    [S0('pu1'), 'Máy bơm', 'Nằm ở phía sau xe'], [T.useE - 0.2, 'Một động cơ', 'Vừa chạy xe, vừa quay bơm'], [S0('pt1'), 'Về số không', 'Khi xe đã dừng hẳn'], [T.sw - 0.45, 'Bật công tắc', 'Khi xe đã dừng hẳn'], [S0('pt2'), 'Đổi đường truyền', 'Bánh xe đứng yên', SLO], [T.split - 0.1, 'Trục quay bơm', 'Chạy dọc gầm xe', SLO],
    [S0('p2'), 'Bánh cánh', 'Hút ở giữa, văng ra mép', SLO], [S0('p3'), 'Chạy hết sức', '≈ 3.000 lít mỗi phút', SLO], [T.per + 0.8, 'Chạy hết sức', '≈ 3.000 lít mỗi phút', 'tốc độ thật'],
    [S0('fly'), 'Theo dòng nước', 'Bắt đầu từ bồn', SLO], [T.fPump - 0.3, 'Theo dòng nước', 'Vào máy bơm', SLO], [T.fValve - 0.3, 'Theo dòng nước', 'Qua van chia nước', SLO], [T.fHose - 0.1, 'Vòi căng phồng', 'Nước chạy tới đâu, căng tới đó', SLO], [L0('nozzle1') + 0.1, 'Lăng', 'Đầu phun ở cuối vòi'], [T.push - 0.4, 'Nước đẩy ngược', 'Hai người cùng giữ'],
    [S0('nz2'), 'Xoay đầu lăng', 'Tia thẳng thành màn sương'], [T.drops - 0.2, 'Màn sương', 'Hạt nhỏ hút nhiệt rất nhanh'],
    [S0('fo1'), 'Xăng dầu cháy', 'Phun nước thì sao?', MINH], [T.floatW - 0.5, 'Xăng nổi lên', 'Vẫn cháy và lan rộng', MINH], [S0('fo2a'), 'Bồn chất tạo bọt', 'Pha vài phần trăm vào nước'], [S0('fo2b'), 'Lớp bọt', 'Phủ kín, ngăn không khí', MINH],
    [S0('rf0'), 'Phun hết sức', 'Chưa đầy 2 phút là cạn', 'tua nhanh'], [S0('rf1'), 'Nối trụ nước', 'Nước chảy vào xe'], [S0('rf2'), 'Hút nước ao', 'Ống hút có giỏ lọc rác', MINH],
    [S0('e1'), 'Ba trong một', 'Bồn nước, trạm bơm, tủ đồ'], [S0('e2'), 'Nghe còi hụ', 'Nép sang phải, nhường đường'], [S0('e3'), 'Nhường đường', 'Mỗi giây đều quý'], [S0('aq'), 'Xe cứu hoả, mà kẹt xe?', 'Bạn sẽ nhường đường thế nào?'], [T.cta - 0.30, '', ''],
  ].map((q, i, a) => { const n = a[i + 1]; return { t0: q[0], t1: n ? n[0] : DUR + 9, ti: q[1], su: q[2], note: q[3] }; });
  // the jam: narrow street of two lanes, the truck in the right one; look = [from, head turn, back]
  const JAM = { cx: -1.5, hw: 3.35, vo: 0.9, opp: [{ x: -3.50, z: -7.3, col: '#c9a23a' }, { x: -3.52, z: -15.6, col: '#e6e8ea' }, { x: -3.48, z: -23.4, col: '#4a5560' }, { x: -3.5, z: -31.0, col: '#a8322c' }, { x: -3.5, z: 0.4, col: '#31588a' }], cars: [{ x: 0.10, z: -8.6, col: '#dfe2e5' }, { x: 0.06, z: -16.8, col: '#8e2b2b' }, { x: 0.10, z: -25.0, col: '#3f6ea5' }],
    bikes: [{ x: 1.47, z: -6.6, body: '#b3302a', top: '#4f7f52', hat: '#e9edf0', look: [0.5, -1.15, 3.0] }, { x: -1.27, z: -7.4, body: '#2f4c74', top: '#d8923a', hat: '#2f6aa8', look: [0.15, 1.2, 3.4] }, { x: 0.45, z: -12.45, body: '#dfe3e6', top: '#c4566b', hat: '#f2c6cf', look: [0.9, 1.1, 2.8] }, { x: 1.47, z: -11.9, body: '#23262b', top: '#e6e2d8', hat: '#c9281f', look: [1.3, -1.0, 4.2] }, { x: -1.28, z: -13.4, body: '#8a2f2c', top: '#5a6fa8', hat: '#f1f2f4', look: [1.0, 1.15, 4.0] }, { x: 1.47, z: -17.6, body: '#2d5a46', top: '#a23f35', hat: '#2b2d31' }, { x: -1.30, z: -19.4, body: '#d7dadd', top: '#3c4a5e', hat: '#e0b21c', look: [1.7, 1.1, 5.0] },
      { x: -2.05, z: -10.5, opp: 1, body: '#b3302a', top: '#7a5a9a', hat: '#e9edf0' }, { x: -2.05, z: -17.0, opp: 1, body: '#2f4c74', top: '#d0c04a', hat: '#2b2d31' }, { x: -3.45, z: -11.45, opp: 1, body: '#dfe3e6', top: '#4a8a8a', hat: '#c9281f' }, { x: -2.10, z: -25.5, opp: 1, body: '#8a2f2c', top: '#e6e2d8', hat: '#2f6aa8' }] };
  G.CH = { damp, supply, supS, sagTraj, TIL, DECK, SEATS, REEL, SMALLF, LADS, TOWER, FAR, HOUSEZ, DLX, BEND, lat, bendAng, creepV, gunPose, GUN0, dragAim, liftR, ladE, ladH, ladUp, pullS, JAM, take, TAKE, flowT, JN: PIPE.suck.len - (3.10 - PUMP.z - 0.03), DEG, TAU, clamp, lerp, seg, sm, ss, V, L, L0, L1, W, DUR, CARS, TR, TANK, FOAM, PUMP, volR, PTO, STEP, path, even, spline, PIPE, VALVE, MAN, OUT, OUT2, exit, spiral, NZ, MEN, HOSE, WAY, wayAt, T, SHOT, IDX, shotAt, S0, S1, herm, curve, REAL, impRate, engRate, integ, sharp, shafts, SL, decel, BR, LV, brakeDist, front, JET0, level, GA, traj, aim, aimV, FOG, jetOn, TRAY, tray, cam, project, pulse, fx, state, ROAD, LANE, GIVE, giver, blink, BALC, TURN, TW, TITLES };
  G.CHC = { clamp, lerp, sm, CAR: { HW: 0.875, L2: 2.22, R: 0.31, zf: -1.35, zr: 1.30 }, DOOR: { hx: -0.855, hz: -0.795, L: 1.045, th: 0.105, handle: [0.150, 0.80, 0.36] }, DOOR2: { hx: -0.850, hz: 0.265, L: 0.83, th: 0.105, handle: [0.150, 0.82, 0.24] }, MIR: { w: 0.17, h: 0.115 }, MF: { r: [-1, 0, 0], u: [0, 1, 0], n: [0, 0, 1], c: [0, 0, 0] }, WHEEL: { r: 0.18, c: [-0.37, 0.93, -0.35], tilt: 0.4 }, dent: () => 0 };
})(typeof window !== 'undefined' ? window : globalThis);
