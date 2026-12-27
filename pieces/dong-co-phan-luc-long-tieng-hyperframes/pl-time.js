// Shared clock for "Động cơ phản lực máy bay" (picture + overlay + sound + simcheck). Pure functions of t (s), no randomness.
// World (metres): y up; the aircraft flies toward −x (screen left when seen from its left side, +z). Aircraft frame: x rearward from the nose,
// y up from the ground, z to the left wing. Engine frame = aircraft frame shifted to the left engine's fan (pl-geo.js).
// Every cut and event is a word time of the narration (pl-lines.js ← voice.json). SEG: list of shots, each with the kind of picture it shows:
// 1 runway (three shots: early roll with the free wheels, lift-off, take-off from behind) · 2 balloon · 13 closed engine doing the same · 3 suck ·
// 4 squeeze · 5 burn · 6 blow · 7 hot gas → HP turbine → compressor · 8 LP turbine → shaft → fan · 9 six parts in, five go round · 10 one continuous
// flight through the engine · 14 the four steps lit in turn · 15 climbing aircraft + end card.
(function (G) {
  const GEO = G.GEO;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), lerp = (a, b, u) => a + (b - a) * u, seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (u) => u * u * (3 - 2 * u), D2R = Math.PI / 180;
  const smoother = (u) => u * u * u * (u * (u * 6 - 15) + 10);
  // start time of the n-th occurrence of a word in a line
  const w = (id, word, n = 1) => { const l = G.PLL.find((q) => q[0] === id); let k = 0; for (const [s, t] of l[3]) if (s === word && ++k === n) return t; throw new Error(`no word ${word} #${n} in ${id}`); };
  const f30 = (t) => Math.round(t * 30) / 30, at = (id, word, n = 1) => f30(w(id, word, n) - 0.09);
  const SEG = [[0, 1], [at('hook2', 'vậy'), 1], [at('balloon', 'hãy'), 2], [at('balloon', 'động'), 13], [at('suck', 'việc'), 3], [at('press', 'việc'), 4], [at('burn', 'việc'), 5], [at('jet', 'việc'), 6], [at('turb1', 'nhưng'), 7],
    [at('turb2', 'phía'), 8], [at('bypass1', 'điều'), 9], [at('bypass2', 'vậy'), 1], [at('fly1', 'bây'), 10], [at('end', 'hút'), 14], [at('end', 'để'), 15]];
  const DUR = f30(111.2), S = [...SEG.map((q) => q[0]), DUR], NS = SEG.length;
  const shot = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i] - 1e-6) return i; return 0; };
  const scene = (t) => SEG[shot(t)][1], S0 = (k) => SEG.find((q) => q[1] === k)[0], S1 = (k) => S[SEG.findIndex((q) => q[1] === k) + 1];
  const STUDIO = (sc) => (sc >= 3 && sc <= 9) || sc === 13 || sc === 14;
  const TAKE = [S0(10), S1(10)];
  const inTake = (t) => { const s = scene(t); return s === 10 || s === 15; };              // outside in cruising flight (15 = the climb after the recap)
  // ---------------- events, all on words
  const T = {
    title1: 0.25, hero1: w('hook1', 'bảy') - 0.1, wheel: w('hook1', 'bánh'), lab1: w('hook1', 'chỉ') - 0.1,
    release: w('balloon', 'phụt') - 0.2, arrowA: w('balloon', 'phụt'), arrowB: w('balloon', 'đẩy') - 0.1,
    same13: w('balloon', 'đúng') - 0.1, big13: w('balloon', 'mạnh') - 0.1,
    open3: [w('suck', 'hút') - 0.1, w('suck', 'quạt')], flow3: w('suck', 'hút'), glow3: w('suck', 'quạt') - 0.1, wide3: w('suck', 'rộng') + 0.2, n3: w('suck', 'hai') - 0.15, in3: w('suck', 'hút', 2) - 0.1,
    in4: [w('press', 'việc') + 0.3, w('press', 'hàng')], spin4: w('press', 'quay') - 0.1, flow4: w('press', 'ép') - 0.4, gap4: w('press', 'khoảng') - 0.05, hero4: w('press', 'ba') - 0.15, lab4: w('press', 'cánh') - 0.1,
    in5: [w('burn', 'việc') + 0.25, w('burn', 'đốt') + 0.2], fuel5: w('burn', 'nhiên') - 0.05, spray5: w('burn', 'phun') - 0.05, ign5: w('burn', 'cháy') - 0.1, hero5: w('burn', 'một') - 0.15,
    in6: [w('jet', 'việc') + 0.15, w('jet', 'phụt') + 0.1], flow6: w('jet', 'nở') - 0.7, fast6: w('jet', 'lao') - 0.1, lab6: w('jet', 'phụt') + 0.3,
    ask7: w('turb1', 'hàng') - 0.15, gas7: w('turb1', 'luồng') - 0.15, in7: [w('turb1', 'trên') - 0.1, w('turb1', 'nó') - 0.1], glow7: w('turb1', 'cánh', 2) - 0.1, shaft7: w('turb1', 'tuabin', 3) + 0.1, comp7: w('turb1', 'máy') - 0.05,
    in8: [w('turb2', 'sau') - 0.1, w('turb2', 'thêm') + 0.3], lp8: w('turb2', 'hàng') - 0.1, ghost8: w('turb2', 'chúng') - 0.1, fan8: w('turb2', 'quạt') - 0.15, shaft8: w('turb2', 'trục') - 0.1, end8: w('turb2', 'giữa'),
    close9: [w('bypass1', 'không', 2) - 0.2, w('bypass1', 'cứ')], six9: w('bypass1', 'sáu') - 0.15, go9: w('bypass1', 'được') - 0.1, five9: w('bypass1', 'năm') - 0.1,
    hero9: w('bypass2', 'tám') - 0.15, ring9: w('bypass2', 'luồng') - 0.1,
    rotor10: w('fly1', 'quay') - 0.3, stator10: w('fly1', 'đứng') - 0.35, fire10: w('fly2', 'lửa'), hollow10: w('fly2', 'rỗng') - 0.35, cool10: w('fly2', 'khí') - 0.15,
    four: [w('end', 'hút'), w('end', 'nén'), w('end', 'đốt'), w('end', 'phụt')].map((q) => q - 0.05), all14: w('end', 'cùng') - 0.1,
    card12: f30(w('end', 'bầu') + 0.1),
  };
  // the three runway shots: start, ground speed at the start (m/s), rotation, lift-off
  const RUN = [{ a: S[0], v: 1.5, rot: [900, 906], lift: 900 }, { a: S[1], v: 69, rot: [5.9, 11.9], lift: 8.5 }, { a: S[11], v: 70, rot: [72.9, 78.9], lift: 75.5 }];
  const run = (t) => RUN[t < S[1] ? 0 : t < S[11] ? 1 : 2];
  // ---------------- fan speed shown (rev/s). Real 100 % N1 = 86,25 rev/s. HP spool = LP × 2,794 always.
  const NREAL = GEO.N1 / 60, SLOW = 0.043, TAKE0 = 0.045, RAMP = [95.9, 98.9];
  function rps(t) {
    const s = scene(t);
    if (s === 1) return 0.97 * NREAL;
    if (s === 2) return 0;
    if (s === 13) return 0.35;
    if (s === 3) return 0.22;
    if (s <= 7) return SLOW;
    if (s === 8 || s === 14) return 0.05;
    if (s === 9) return 0.16;
    const look = sm(seg(t, 90.6, 91.8)) * (1 - sm(seg(t, 94.5, 95.5)));           // time almost stops while the camera looks into the hollow blades
    return TAKE0 * Math.pow(0.2, look) * Math.pow(0.94 * NREAL / TAKE0, sm(seg(t, RAMP[0], RAMP[1])));
  }
  const rho = (t) => (inTake(t) ? rps(t) / (0.94 * NREAL) : 1);         // world clock rate in the take (1 = real time)
  // air particle rate (display units: ≈ m/s at the fan)
  function flow(t) {
    const s = scene(t);
    if (s === 1 || s === 2) return 0;
    if (s === 6) return lerp(0.75, 1.7, sm(seg(t, T.fast6, T.fast6 + 0.5)));
    if (s === 7) return lerp(0.5, 0.85, sm(seg(t, T.gas7, T.gas7 + 0.5)));
    if (s === 13) return lerp(0.9, 2.2, sm(seg(t, T.big13, T.big13 + 0.7)));
    if (s <= 9 || s === 14) return { 3: 0.6, 4: 0.34, 5: 0.36, 8: 0.65, 9: 0.85, 14: 0.8 }[s];
    if (s === 15) return 7;
    const i = clamp((t - TAKE[0]) * 20, 0, FLT.length - 1.001), j = Math.floor(i); return lerp(FLT[j], FLT[j + 1], i - j);
  }
  // ---------------- ground roll, rotation, lift-off (scene 1): real speeds; 737-800 class numbers (≈)
  const GEAR = { xm: 19.4, Rm: 0.565, xn: 4.1, Rn: 0.343 };
  const ACC = 2.2, VFLY = 128;
  const speed = (t) => (scene(t) === 1 ? run(t).v + ACC * (t - run(t).a) : inTake(t) ? VFLY * rho(t) : 0);
  const pitchG = (t) => 13 * smoother(seg(t, ...run(t).rot)) * D2R;
  const vz = (t) => { const u = t - run(t).lift; if (u <= 0) return 0; return u < 1.2 ? 3.4 * u * u / 2.4 : 3.4 * (u - 0.6); };
  const alt = (t) => { if (scene(t) !== 1) return 0; const u = t - run(t).lift; return u <= 0 ? 0 : u < 1.2 ? 3.4 * u ** 3 / 7.2 : 0.816 + 1.7 * ((u - 0.6) ** 2 - 0.36); };
  // ---------------- aircraft pose: pivot (main axle) in the world + pitch
  const HI = 1500;
  function plane(t) {
    const s = scene(t);
    if (s === 1) return { piv: [-dist(t) + GEAR.xm, GEAR.Rm + alt(t), 0], pitch: pitchG(t), up: false };
    if (inTake(t)) { if (scene(t) === 10) return { piv: [-dist(t) + GEAR.xm, HI, 0], pitch: 2.5 * D2R, up: true }; const u = t - S0(15); return { piv: [-dist(t) + GEAR.xm, HI + 26 * u, 0], pitch: 14.5 * D2R, up: true }; }
    return { piv: [GEAR.xm, HI, 0], pitch: 0, up: true };
  }
  const EO = [13.85, 1.62, 5.3];
  // aircraft frame → world: nose up = rotation about z by −pitch
  function a2w(P, p) { const x = p[0] - GEAR.xm, y = p[1] - GEAR.Rm, c = Math.cos(P.pitch), s = Math.sin(P.pitch); return [P.piv[0] + x * c + y * s, P.piv[1] - x * s + y * c, P.piv[2] + p[2]]; }
  const e2w = (P, p) => a2w(P, [p[0] + EO[0], p[1] + EO[1], p[2] + EO[2]]);

  // ---------------- cameras
  const FULL = [0, 0, 1080, 1920];
  const V3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
  // Catmull–Rom / Hermite through keyframes [t, …values] (non-uniform, C1); flat at both ends
  function spline(K, t) {
    const n = K.length, m = K[0].length - 1; if (t <= K[0][0]) return K[0].slice(1); if (t >= K[n - 1][0]) return K[n - 1].slice(1);
    let i = 0; while (t > K[i + 1][0]) i++;
    const a = K[i], b = K[i + 1], h = b[0] - a[0], u = (t - a[0]) / h, h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = 1 - h00, h11 = u ** 3 - u * u, o = [];
    const tan = (j, c) => { if (j <= 0 || j >= n - 1) return 0; const p = K[j - 1], k = K[j], q = K[j + 1], d0 = (k[c] - p[c]) / (k[0] - p[0]), d1 = (q[c] - k[c]) / (q[0] - k[0]); if (d0 * d1 <= 0) return 0; const w0 = k[0] - p[0], w1 = q[0] - k[0]; return 3 * (w0 + w1) / ((2 * w1 + w0) / d0 + (w1 + 2 * w0) / d1); };   // monotone (no overshoot)
    for (let c = 1; c <= m; c++) o.push(h00 * a[c] + h10 * h * tan(i, c) + h01 * b[c] + h11 * h * tan(i + 1, c));
    return o;
  }
  // THE TAKE, engine frame: [t, x, y, z, yaw°, pitch°, fov, near]; yaw 0 looks rearward (+x), + turns toward the viewer's side (+z); pitch + up
  const TK = [
    [78.7, -3.9, 0.95, 1.55, -22.0, -10.0, 42, 0.1],
    [79.75, -2.0, 0.55, 0.45, -10.0, -8.0, 47, 0.05],
    [80.5, -0.62, 0.43, 0.0, 6.0, -2.0, 60, 0.012],
    [81.2, -0.16, 0.43, 0.0, 40.0, 0.0, 66, 0.012],
    [82.9, 0.176, 0.432, 0.0, 16.0, 5.0, 68, 0.012],
    [83.6, 0.36, 0.528, 0.0, 0.0, -10.0, 68, 0.012],
    [84.2, 0.56, 0.494, 0.0, 0.0, -18.0, 68, 0.012],
    [84.8, 0.78, 0.462, 0.0, 0.0, -25.0, 68, 0.012],
    [85.7, 1.05, 0.400, 0.0, 0.0, -29.0, 68, 0.010],
    [87.1, 1.40, 0.345, 0.0, 0.0, -15.0, 68, 0.010],
    [89.0, 1.515, 0.336, 0.0, 0.0, -5.0, 70, 0.010],
    [90.1, 1.635, 0.350, 0.0, 0.0, -9.0, 70, 0.010],
    [90.9, 1.705, 0.425, 0.0, 0.0, -26.0, 66, 0.010],
    [91.9, 1.735, 0.472, 0.0, 0.0, -42.0, 58, 0.010],
    [94.5, 1.765, 0.478, 0.0, 0.0, -45.0, 52, 0.010],
    [95.4, 1.98, 0.510, 0.0, 0.0, -24.0, 62, 0.010],
    [96.0, 2.275, 0.549, 0.0, 0.0, -21.0, 65, 0.010],
    [96.35, 2.44, 0.490, 0.0, 0.0, -14.0, 64, 0.012],
    [96.80, 3.05, 0.300, 0.02, -2.0, -4.0, 62, 0.02],
    [97.25, 5.0, -0.25, 0.9, -8.0, -2.0, 62, 0.04],
    [97.75, 8.1, -1.30, 3.7, -32.0, 1.0, 60, 0.08],
    [98.25, 11.6, -2.10, 7.6, -80.0, 5.0, 56, 0.1],
    [98.75, 14.6, -2.10, 10.4, -117.0, 6.0, 52, 0.1],
    [99.35, 17.4, -1.60, 12.2, -136.0, 6.0, 48, 0.1],
    [100.6, 21.5, -0.6, 13.6, -141.0, 5.0, 46, 0.1],
  ];
  // particle rate along the flight: slow with the machine, but on the way in and out always a little faster than the camera, so the air is
  // seen going in and never seems to come at the lens
  const FLT = (() => {
    const n = Math.ceil((TAKE[1] - TAKE[0]) * 20) + 2, base = [], need = [], X = (t) => spline(TK, t)[0], v = (q, x) => { const a = q.tau(x); return (q.x(a + 0.01) - q.x(a)) / 0.01; };
    for (let i = 0; i < n; i++) { const t = TAKE[0] + i / 20, x = X(t), vc = (X(t + 0.02) - X(t - 0.02)) / 0.04, look = sm(seg(t, 90.6, 91.8)) * (1 - sm(seg(t, 94.5, 95.5)));
      base.push(lerp(lerp(0.16, 0.42, sm(seg(t, 82.4, 83.8))), 0.16, look) * Math.pow(7 / 0.42, sm(seg(t, 95.7, 98.4)))); need.push(x < 0.2 || (x > 2.3 && x < 8) ? (1.18 * Math.max(0, vc) + 0.03) / Math.min(v(GEO.TRB, Math.min(x, 7.5)), v(GEO.TRC, Math.min(x, 7.5))) : 0); }
    const m = base.map((q, i) => Math.max(q, need[i])), env = m.map((q, i) => Math.max(...m.slice(Math.max(0, i - 3), i + 4)));
    return env.map((q, i) => { let a = 0, b = 0; for (let j = -3; j <= 3; j++) { const e = env[clamp(i + j, 0, n - 1)]; a += Math.log(e); b++; } return Math.exp(a / b); });
  })();
  const HZ = 500, NT = Math.ceil(DUR * HZ) + 2, A = { dist: 0, th: 0, tau: 0, wh: 0, strk: 0, wn: 0 }, TB = {}; for (const k in A) TB[k] = new Float64Array(NT);
  const wheelW = (t, lift, R) => (t < lift ? speed(t) / R : speed(lift) / R * Math.exp(-(t - lift) / 7));
  for (let i = 1; i < NT; i++) { const t = (i - 0.5) / HZ, h = 1 / HZ, s1 = scene(t) === 1;
    A.dist += speed(t) * h; A.th += 2 * Math.PI * rps(t) * h; A.tau += flow(t) * h; if (s1) { A.wh += wheelW(t, run(t).lift, GEAR.Rm) * h; A.wn += wheelW(t, run(t).rot[0] + 0.5, GEAR.Rn) * h; }
    A.strk += 2 * Math.PI * Math.min(rps(t), 0.45) * h; for (const k in A) TB[k][i] = A[k]; }
  const look = (k, t) => { const f = clamp(t, 0, DUR) * HZ, i = Math.min(NT - 2, Math.floor(f)), w = f - i; return TB[k][i] * (1 - w) + TB[k][i + 1] * w; };
  const FANPH = 0.0600;                                                 // blade phase: the camera passes midway between two fan blades (tools/simcheck.mjs)
  const dist = (t) => look('dist', t), th1 = (t) => look('th', t) + FANPH, th2 = (t) => look('th', t) * GEO.RATIO, tau = (t) => look('tau', t), wheelAng = (t) => look('wh', t), noseAng = (t) => look('wn', t), streak = (t) => look('strk', t);
  function takeCam(t) {
    if (scene(t) === 15) return climbCam(t); const [x, y, z, yaw, pit, fov, near] = spline(TK, t), P = plane(t), a = yaw * D2R, b = pit * D2R;
    const d = [Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)];
    return { pos: e2w(P, [x, y, z]), tgt: e2w(P, [x + d[0], y + d[1], z + d[2]]), up: [0, 1, 0], fov, near, vp: FULL, loc: [x, y, z] };
  }
  // the climb: camera beside and behind, moving with the aircraft but climbing less, so the aircraft rises in the picture; world axes (no tilt)
  const CC = [[0, 34, -6, 80, 1.6, 21.5, 0, 44], [1.9, 37, -8, 82, 1.9, 18.0, 0, 44], [11.0, 72, -20, 142, 9, 28.0, 0, 44]];   // the last key lies after the end of the film: the aircraft is still flying away on the last frame
  function climbCam(t) { const p = plane(t).piv, c = spline(CC, t - S0(15)); return { pos: [p[0] + c[0], p[1] + c[1], p[2] + c[2]], tgt: [p[0] + c[3], p[1] + c[4], p[2] + c[5]], up: [0, 1, 0], fov: c[6], near: 0.3, vp: FULL, loc: [60, 0, 0] }; }
  const studio = (p, q, fov, near = 0.05) => { const P = plane(20); return { pos: e2w(P, p), tgt: e2w(P, q), up: [0, 1, 0], fov, near, vp: FULL, loc: p }; };
  // studio shots: [pos0, pos1, tgt0, tgt1, fov]
  const SHOT = {   // framed so that the focus stays in x 70–945, y 650–1470. Rows: [t, pos, tgt, fov]
    13: [[0, [0.9, 0.9, 13.4], [1.45, -0.15, 0], 42], [1, [0.7, 0.8, 12.4], [1.45, -0.15, 0], 42]],
    3: [[0, [-4, 1.2, 3.6], [0.116, 0.215, 0.06], 40.4], [1, [-3.5, 1, 3.3], [0.111, 0.193, 0.062], 40.4]],
    4: [[0, [-0.55, 1.05, 2.6], [1.229, 0.102, -0.001], 34.2], [1, [-0.1, 0.85, 2.3], [1.229, 0.090, 0.001], 34.2]],
    5: [[0, [1.05, 0.95, 2], [1.653, 0.351, 0.05], 26], [1, [1.3, 0.78, 1.7], [1.653, 0.342, 0.049], 26]],
    6: [[0, [5.6, 1.25, 3.6], [2.871, 0.229, -0.036], 35.7], [1, [6, 1.1, 3.4], [2.874, 0.231, -0.026], 35.7]],
    // whole engine core at the question, close to the turbine while the gas hits it, back again when the shaft and the compressor follow
    7: [[S0(7), [-0.35, 1.02, 2.75], [1.28, 0.08, 0], 35], [T.gas7, [-0.1, 0.96, 2.6], [1.33, 0.09, 0], 35], [T.glow7 - 0.8, [1.0, 0.85, 2.25], [1.74, 0.17, 0.05], 30], [T.shaft7 - 0.7, [1.05, 0.8, 2.15], [1.74, 0.16, 0.05], 30], [T.comp7 + 0.1, [-0.05, 0.92, 2.8], [1.508, 0.13, 0.001], 41.2], [S1(7), [0, 0.88, 2.7], [1.507, 0.129, 0.003], 41.2]],
    // rear turbine close, then the whole engine: rear turbine, shaft and fan stay in view
    8: [[S0(8), [1.15, 0.95, 2.7], [2.15, 0.20, 0.05], 38], [T.ghost8 - 0.5, [1.0, 0.92, 2.6], [2.15, 0.19, 0.05], 38], [T.fan8 - 0.3, [-0.6, 1.7, 4.6], [1.261, 0.18, -0.005], 58.6], [S1(8), [-1, 1.5, 4.3], [1.219, 0.152, 0.006], 58.6]],
    9: [[0, [-3.9, 1.7, 3.9], [1.131, 0.151, -0.025], 51.2], [1, [-3.6, 1.55, 3.7], [1.119, 0.126, -0.028], 51.2]],
    14: [[0, [-0.75, 1.65, 4.55], [1.30, 0.16, 0], 60], [1, [-0.35, 1.5, 4.25], [1.32, 0.14, 0], 60]],
  };
  const SK = {}; for (const k in SHOT) SK[k] = SHOT[k].map(([t, p, q, f]) => [SHOT[k].length === 2 ? lerp(S0(+k), S1(+k), t) : t, ...p, ...q, f]);
  // scene 1: chase the engine low beside the runway, then fall back ahead of the nose while the aircraft rotates and lifts off
  const C1 = [[   // early roll: behind the wing, the free wheels and the pushing engine in one picture; closer to the wheels on "bánh xe"
    [0, 12.5, 2.6, 25.5, 14.6, 3.6, 0, 44], [2.0, 14.5, 2.3, 22.5, 15.2, 3.2, 0.6, 44], [3.9, 21.9, 0.95, 11.6, 18.65, 1.35, 3.6, 45], [6.7, 21.9, 0.85, 10.6, 18.6, 1.25, 3.6, 45]], [
    [0, 4.0, 1.4, 14.6, 13.0, 2.6, 2.0, 40], [1.8, -9.0, 1.7, 16.0, 13.0, 3.2, 1.0, 40], [3.8, -20.0, 2.1, 17.0, 11.0, 5.2, 0.0, 40]], [
    [0, 28.0, 2.6, 13.5, 15.5, 1.9, 4.6, 40], [5.3, 25.0, 2.9, 12.0, 15.8, 2.4, 4.8, 42]]];
  function cams(t) {
    const s = scene(t);
    if (inTake(t)) return { main: takeCam(t) };
    if (s === 1) { const r = run(t), k = RUN.indexOf(r), c = spline(C1[k], t - r.a), X = -dist(t), h = alt(t); return { main: { pos: [X + c[0], c[1] + (k === 2 ? 0.8 * h : 0), c[2]], tgt: [X + c[3], c[4] + 0.9 * h, c[5]], up: [0, 1, 0], fov: c[6], near: 0.2, vp: FULL } }; }
    if (s === 2) { const b = balloon(t); return { main: { pos: [(b.x - 0.12) * 0.3 + 0.05, 0.30, lerp(4.05, 3.45, seg(t, S0(2), S1(2)))], tgt: [(b.x - 0.12) * 0.3 + 0.05, 0.05, 0], up: [0, 1, 0], fov: 38, near: 0.05, vp: FULL } }; }
    const q = spline(SK[s], t); return { main: studio(q.slice(0, 3), q.slice(3, 6), q[6]) };
  }
  // ---------------- balloon: volume falls after the release; it is pushed left while the air leaves to the right
  function balloon(t) {
    const u = Math.max(0, t - T.release), k = clamp(u / 4.6), R = Math.cbrt(lerp(0.27 ** 3, 0.085 ** 3, k ** 0.9)), v = u > 0 ? 1 : 0;
    const x = 0.12 - (0.10 * u * u / (1 + 0.35 * u)) * 0.95, y = 0.012 * Math.sin(u * 4.2) * Math.min(1, u) - 0.02, rot = 0.05 * Math.sin(u * 4.2 + 1.2) * Math.min(1, u);
    return { R, x, y, rot, on: v * (1 - 0.35 * k) * (u < 4.6 ? 1 : 0), u };
  }
  // ---------------- which parts are shown in each scene; off = axial slide-in (m)
  function looks(t) {
    const s = scene(t), L = {}, H = { vis: false }, ids = ['nac', 'lid', 'fan', 'cowl', 'ogv', 'boost', 'boostR', 'frame', 'hpc', 'hpcR', 'discs', 'shaftL', 'shaftH', 'ccase', 'comb', 'fuel', 'hpt', 'hptR', 'lpt', 'lptR', 'tcase', 'trf', 'noz'];
    for (const k of ids) L[k] = H; const off = {}, tag = {};
    const show = (o) => { for (const k in o) L[k] = typeof o[k] === 'number' ? { a: o[k] } : o[k]; };
    if (!STUDIO(s)) {
      if (s === 2) return { L, off, tag, def: '.full' };
      show({ nac: 1, fan: 1, cowl: 1, ogv: 1, noz: 1 });
      if (inTake(t)) {
        const ins = s === 10 && t > 79.8; const all = { nac: 1, fan: 1, cowl: 1, ogv: 1, noz: 1 };
        if (ins) { for (const k of ids) if (!['lid', 'nac', 'discs'].includes(k)) all[k] = 1; const h = sm(seg(t, 83.2, 87.1)); const hot = (k, g) => ({ a: 1, tint: '#7a3d14', k: k * h, glow: g * h, col: '#ff6a08' }); all.hptR = hot(0.9, 0.26); all.hpt = hot(0.9, 0.2); all.lptR = hot(0.9, 0.08); all.trf = hot(0.4, 0.001); all.comb = { a: 1, tint: '#4a2a18', k: 0.85 * sm(seg(t, 84.9, 86.6)) }; { const d = 1 - 0.55 * sm(seg(t, 85.4, 86.8)) * (1 - sm(seg(t, 89.0, 90.4))); all.hpt.glow *= d; all.hptR.glow *= d; }
          const gr = sm(seg(t, T.rotor10, T.rotor10 + 0.25)) * (1 - sm(seg(t, T.stator10 - 0.35, T.stator10))), gs = sm(seg(t, T.stator10, T.stator10 + 0.25)) * (1 - sm(seg(t, T.stator10 + 1.2, T.stator10 + 1.8)));   // rows named on their words
          if (gr > 0) all.hpcR = { a: 1, glow: 0.30 * gr, col: '#ff9a3c' }; if (gs > 0) all.hpc = { a: 1, glow: 0.55 * gs, col: '#4aa8ff' }; show(all); }
        return { L, off, tag: {}, def: ins && t < 97.55 ? '.B' : '.full' };
      }
      return { L, off, tag, def: '.full' };
    }
    const D = { a: 1, dim: 0.42 };                                      // already known parts, darkened
    const up = (a, d = 0.35) => sm(seg(t, a, a + d)), puls = (a, b) => up(a) * (1 - sm(seg(t, b, b + 0.5))), BL = '#4aa8ff', OR = '#ff9a3c';
    if (s === 13) { show({ nac: 1, fan: 1, cowl: 1, ogv: 1, noz: 1 }); return { L, off, tag, def: '.full' }; }
    if (s === 3) { const k = sm(seg(t, ...T.open3)); show({ nac: 1, fan: { a: 1, glow: 0.10 * puls(T.glow3, T.wide3 + 0.6) + 0.10 * puls(T.n3, T.in3), col: BL }, ogv: 1, lid: k < 0.995 ? { a: 1 - k } : H }); off.lidR = 0.9 * k; }
    if (s === 4) { const k = 1 - sm(seg(t, ...T.in4)), g = 0.30 * puls(T.spin4, T.flow4 + 0.3); show({ nac: D, fan: D, ogv: D, boost: 1, boostR: { a: 1, glow: g, col: BL }, frame: 1, hpc: 1, hpcR: { a: 1, glow: g, col: OR } }); for (const q of ['boost', 'boostR', 'frame', 'hpc', 'hpcR']) off[q] = 1.5 * k; }
    if (s === 5) { const k = 1 - sm(seg(t, ...T.in5)); show({ nac: D, fan: D, ogv: D, boost: D, boostR: D, frame: D, hpc: { a: 1, dim: 0.6 }, hpcR: { a: 1, dim: 0.6 }, ccase: 1, comb: 1, fuel: { a: 1, glow: 0.55 * puls(T.fuel5, T.ign5 + 0.5), col: '#ffd25c' } }); for (const q of ['ccase', 'comb', 'fuel']) off[q] = 0.55 * k; }
    if (s === 6) { const k = 1 - sm(seg(t, ...T.in6)); show({ nac: D, fan: D, ogv: D, boost: D, boostR: D, frame: D, hpc: D, hpcR: D, ccase: D, comb: { a: 1, dim: 0.7 }, fuel: D, tcase: 1, trf: 1, noz: 1 }); for (const q of ['tcase', 'trf', 'noz']) off[q] = 1.4 * k; }
    if (s === 7) { const a = sm(seg(t, ...T.in7)), q = puls(T.ask7, T.gas7), gt = up(T.glow7), gs = up(T.shaft7), gc = up(T.comp7);
      show({ nac: D, fan: D, ogv: D, boost: D, boostR: D, frame: D, hpc: D, hpcR: { a: 1, dim: 0.9, glow: 0.30 * q + 0.42 * gc, col: OR }, ccase: D, comb: { a: 1, dim: 0.7 }, fuel: D, tcase: D, trf: D, noz: D, hpt: { a, dw: true, dim: 0.8 }, hptR: { a, dw: true, dim: 0.75, glow: 0.45 * gt, col: OR }, shaftH: { a, dw: true, dim: 0.6 + 0.4 * gs, glow: 0.45 * gs, col: OR } }); }
    if (s === 8) { const a = sm(seg(t, ...T.in8)), gl = up(T.lp8), gf = up(T.fan8), gs = up(T.shaft8, 0.6), ge = up(T.end8); const gh = { a: 1 - 0.90 * sm(seg(t, T.ghost8, T.ghost8 + 0.9)), dim: 0.5 };
      show({ nac: D, ogv: D, fan: { a: 1, dim: 0.75 + 0.25 * gf, glow: 0.12 * gf + 0.08 * ge, col: BL }, boost: D, boostR: { a: 1, dim: 0.7 + 0.3 * gf, glow: 0.10 * gs, col: BL }, frame: gh, hpc: gh, hpcR: gh, ccase: gh, comb: gh, fuel: gh, hpt: gh, hptR: gh, shaftH: gh, tcase: D, trf: D, noz: D, lpt: { a, dw: true, dim: 0.8 }, lptR: { a, dw: true, dim: 0.75 + 0.25 * gl, glow: 0.24 * gl, col: BL }, shaftL: { a, dw: true, dim: 0.7 + 0.3 * gs, glow: 0.75 * gs, col: BL } }); }
    if (s === 9) { const k = sm(seg(t, ...T.close9)); show({ nac: 1, fan: 1, ogv: 1, noz: { a: 1, dim: 0.9 }, cowl: { a: 1, door: 2.0 * (1 - k) } }); /* the near half of the core cowl swings shut on its top hinge */ show({ boost: D, boostR: D, frame: D, hpc: D, hpcR: D, ccase: D, comb: D, fuel: D, hpt: D, hptR: D, tcase: D, trf: D, lpt: D, lptR: D }); tag.cowl = '.D'; tag.noz = '.full'; }
    if (s === 14) { const g = T.four.map((q) => up(q, 0.2)), on = (k, gl, col) => ({ a: 1, dim: 0.42 + 0.58 * g[k], glow: gl * g[k], col });          // the four sections, each on its word, then all together
      show({ nac: D, ogv: D, fan: on(0, 0.20, BL), boost: D, boostR: on(1, 0.22, BL), frame: D, hpc: D, hpcR: on(1, 0.30, OR), ccase: D, comb: on(2, 0.35, '#ff7a20'), fuel: on(2, 0.2, '#ffd25c'), shaftH: D, shaftL: D, hpt: D, hptR: D, lpt: D, lptR: D, tcase: D, trf: D, noz: on(3, 0.30, '#ff9a3c') }); }
    return { L, off, tag, def: '.A' };
  }
  // air shown in each scene: core / bypass strength and how far it has got (x)
  function air(t) {
    const s = scene(t);
    if (s === 13) return { core: 1, by: 1, rc: 9, rb: 9, f: 0 };
    if (s === 3) { const r = lerp(-1.5, 1.9, sm(seg(t, T.flow3, T.in3 + 0.4))); return { core: 1, by: 1, rc: Math.min(r, 0.6), rb: Math.min(r, 2.25), f: 0 }; }
    if (s === 4) return { core: 1, by: 0.12, rc: lerp(0.2, 1.47, sm(seg(t, T.flow4, T.flow4 + 2.0))), rb: 2.25, f: 0 };
    if (s === 5) return { core: 1, by: 0.06, rc: lerp(1.47, 1.77, sm(seg(t, T.ign5, T.ign5 + 0.8))), rb: 2.25, f: sm(seg(t, T.ign5, T.ign5 + 0.6)), spray: sm(seg(t, T.spray5, T.spray5 + 0.3)) * (1 - 0.6 * sm(seg(t, T.ign5, T.ign5 + 0.6))) };
    if (s === 6) return { core: 1, by: 0.05, rc: lerp(1.77, 6.5, seg(t, T.flow6 - 0.2, T.fast6 + 0.7)), rb: 2.25, f: 1 };
    if (s === 7) return { core: 0.55 + 0.45 * sm(seg(t, T.gas7, T.gas7 + 0.4)), by: 0.04, rc: 7, rb: 2.25, f: 1 };
    if (s === 8) { const g = sm(seg(t, T.ghost8, T.ghost8 + 0.9)); return { core: 1 - 0.7 * g, by: 0.06, rc: 7, rb: 7, f: 1 - 0.75 * g }; }
    if (s === 9) { const p = sm(seg(t, T.six9 - 0.3, T.six9)); return { core: 1 - 0.75 * p, by: sm(seg(t, T.close9[0] - 0.6, T.close9[1])) * (1 - 0.62 * p), rc: 7, rb: 7, f: 1 }; }
    if (s === 14) { const g = T.four.map((q) => sm(seg(t, q, q + 0.35))); return { core: 1, by: 0.12 * g[0], rc: g[3] > 0 ? lerp(1.8, 7, sm(seg(t, T.four[3], T.four[3] + 0.7))) : g[2] > 0 ? lerp(1.47, 1.8, g[2]) : lerp(-0.2, 1.47, sm(seg(t, T.four[1] - 0.1, T.four[1] + 0.5))) - 1.2 * (1 - g[0]), rb: 7, f: g[2] }; }
    if (inTake(t)) return { core: 1, by: lerp(0.8, 0.5, sm(seg(t, 96.95, 97.95))), rc: 8, rb: 8, f: 1 };
    return { core: 0, by: 0, rc: 0, rb: 0, f: 0 };
  }
  // stretch of the engine that the shown particles run through (only density of the picture; motion is the same)
  const dom = (t) => { const s = scene(t); return s === 4 ? [-0.6, 1.9] : s === 5 ? [0.6, 2.2] : s === 6 ? [0.8, 7.5] : s === 7 ? [0.4, 4.0] : inTake(t) ? (t < 98.5 ? [-3.2, 5.5] : [-1.6, 8.9]) : [-2.6, 8.9]; };
  // world → screen through a camera; returns [x, y, depth]
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); }
  function project(c, p) { const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos), xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360); return [c.vp[0] + c.vp[2] / 2 + xc / zc * k, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc]; }

  // scene 9: six equal parcels of air (radius shares of the real split 5 : 1): five round the core, one into it
  function parcels(t) {
    if (scene(t) !== 9) return null; const a = sm(seg(t, T.six9 - 0.1, T.six9 + 0.25)); if (a <= 0) return null;
    return Array.from({ length: 6 }, (_, i) => { const core = i === 5, d = i * 0.05, u = Math.max(0, t - T.go9 - d), tr = core ? GEO.TRC : GEO.TRB, x = tr.x(tr.tau(-0.78) + 0.24 * Math.max(0, t - T.six9) + 1.12 * (u < 0.6 ? u * u / 1.2 : u - 0.3)), ph = core ? 1.2 : 0.02 + i * 0.58, r = (core ? GEO.rCore : GEO.rBy)(x, 0.5); return { core, x, p: [x, r * Math.cos(ph), r * Math.sin(ph)], a: a * clamp((6.4 - x) / 2) }; });
  }
  G.PL = { SEG, shot, S0, S1, w, RUN, run, parcels, S, NS, DUR, T, TAKE, RAMP, NREAL, clamp, lerp, seg, sm, scene, STUDIO, inTake, rps, rho, flow, speed, vz, pitchG, dist, th1, th2, tau, alt, wheelAng, noseAng, streak, plane, a2w, e2w, EO, GEAR, VFLY, cams, takeCam, TK, spline, balloon, looks, air, dom, project };
})(typeof window !== 'undefined' ? window : globalThis);
