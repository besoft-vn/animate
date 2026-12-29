// Shared geometry + simulation for "Mở cửa ô tô" — pure maths, no three.js. Read by index.html, models.js (through window.MC) and tools/simcheck.mjs.
// STAGE 0: the SHOTS below are still pictures, one slot per script line. Slot lengths are PLACEHOLDERS, not the film's timing.
// World: metres, y up, traffic on the side we look at drives towards −z, right kerb at x = 0, pavement x > 0, road x < 0.
(function (G) {
  const DEG = Math.PI / 180, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (u) => u * u * (3 - 2 * u);
  const V = { add: (a, b) => a.map((v, i) => v + b[i]), sub: (a, b) => a.map((v, i) => v - b[i]), mul: (a, k) => a.map((v) => v * k), dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: (a) => Math.hypot(...a), nrm: (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); }, mix: (a, b, u) => a.map((v, i) => lerp(v, b[i], u)) };

  // ------------------------------------------------------------------ road + vehicles
  const ROAD = { park: -2.25, lane1: -5.45, lane2: -8.75, opp: -15.3 };          // edges: parking strip / lane 1 / lane 2 = centre line / far kerb
  const CAR = { x: -1.10, z: 0, HW: 0.875, L2: 2.22, R: 0.31, zf: -1.35, zr: 1.30 };   // parked car: right side 0.225 m from the kerb (rule: ≤ 0.25 m)
  const SIDE = CAR.x - CAR.HW;                                                   // world x of the car's left flank
  const DOOR = { hx: -0.855, hz: -0.795, L: 1.045, th: 0.105, max: 64 * DEG, open: 0.6, handle: [0.150, 0.80, 0.36] };   // hinge in car frame; handle in door frame (x inwards, z rearwards)
  const DOOR2 = { hx: -0.850, hz: 0.265, L: 0.83, th: 0.105, handle: [0.150, 0.82, 0.24] };
  const BIKE = { L2: 0.915, R: 0.30, zf: -0.615, bar: 0.35, x: -2.72 };           // zf: front hub; front tip = z − 0.915
  const V40 = 40 / 3.6, REACT = 1.0, BRAKE = 10.0, DEC = V40 * V40 / (2 * BRAKE), GAP = 8.0;

  // door frame → car frame: rotation that sends (0,0,1) to (−sin θ, 0, cos θ)
  const doorPt = (p, th, D = DOOR) => { const s = Math.sin(th), c = Math.cos(th); return [D.hx + p[0] * c - p[2] * s, p[1], D.hz + p[0] * s + p[2] * c]; };
  const doorDir = (d, th) => { const s = Math.sin(th), c = Math.cos(th); return [d[0] * c - d[2] * s, d[1], d[0] * s + d[2] * c]; };
  const carW = (p) => [CAR.x + p[0], p[1], CAR.z + p[2]];
  // how far the open door sticks out of the car's flank
  const doorOut = (th) => -(doorPt([0, 0, DOOR.L], th)[0]) - CAR.HW;
  // rearmost z (world) of the door slab over a world-x interval, i.e. the face a wheel coming from behind meets
  function doorFace(th, x0, x1) {
    let m = -1e9; const N = 600;
    for (let i = 0; i <= N; i++) for (const k of [0, DOOR.th]) { const p = carW(doorPt([k, 0, DOOR.L * i / N], th)); if (p[0] >= x0 - 1e-3 && p[0] <= x1 + 1e-3) m = Math.max(m, p[2]); }
    for (let i = 0; i <= 80; i++) { const p = carW(doorPt([DOOR.th * i / 80, 0, DOOR.L], th)); if (p[0] >= x0 && p[0] <= x1) m = Math.max(m, p[2]); }
    return m;
  }
  const wheelX = (x) => [x - 0.055, x + 0.055];
  const swing = (tau) => DOOR.max * sm(seg(tau, 0, DOOR.open));                   // a careless push: fully open in 0.6 s
  // ------------------------------------------------------------------ SIM "crash": τ = 0 when the latch opens; the bike's front tyre is then GAP = 8 m from the door
  const ZHIT = doorFace(DOOR.max, ...wheelX(BIKE.x));
  const THIT = GAP / V40;                                                          // 0.72 s < REACT, so the rider never brakes
  const PUSH = 0.28;                                                               // the tyre pushes the door ≈ 28 cm further while the bike stops (illustration)
  function crash(tau) {
    const s = tau - THIT;
    const zt = s <= 0 ? ZHIT - V40 * s : ZHIT - PUSH * (1 - Math.exp(-s * V40 / PUSH));   // z of the tyre's front
    let th = swing(Math.max(0, tau));
    if (s > 0) { let lo = DOOR.max, hi = 100 * DEG; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (doorFace(m, ...wheelX(BIKE.x)) > zt) lo = m; else hi = m; } th = lo; }
    const v = s <= 0 ? V40 : V40 * Math.exp(-s * V40 / PUSH);
    return { th, bike: { x: BIKE.x, z: zt + BIKE.L2, a: 0, v, dist: 60 - (zt - ZHIT), lunge: s <= 0 ? 0 : 1 - Math.exp(-s / 0.07), pitch: s <= 0 ? 0 : -0.10 * (1 - Math.exp(-s / 0.08)), headPitch: 0 } };
  }
  // ------------------------------------------------------------------ SIM "brake": the same rider with a clear road ahead; distance covered since the door opened
  const brakeDist = (tau) => tau <= REACT ? V40 * Math.max(0, tau) : V40 * REACT + (() => { const q = Math.min(tau - REACT, V40 / DEC); return V40 * q - DEC * q * q / 2; })();
  // ------------------------------------------------------------------ SIM "swerve": the door opens 21 m ahead, so there is just time to steer round it
  const SW = { gap: 21, t0: REACT, t1: REACT + 1.9, x1: -6.25, fall0: 2.25, fall1: 3.05 };
  function swerve(tau) {
    const th = swing(tau), slow = Math.max(0, tau - SW.fall0), z = ZHIT + SW.gap + BIKE.L2 - V40 * tau + (slow > 0 ? 2.2 * slow * slow : 0);
    const u = seg(tau, SW.t0, SW.t1), X = (q) => lerp(BIKE.x, SW.x1, sm(q)), x = X(u);
    const e = 0.02, vx = (X(clamp(u + e)) - X(clamp(u - e))) / (2 * e * (SW.t1 - SW.t0)), vz = V40 - 4.4 * slow, a = Math.atan2(-vx, vz);
    const acc = 6 * (SW.x1 - BIKE.x) * (1 - 2 * u) / ((SW.t1 - SW.t0) ** 2) * (u > 0 && u < 1 ? 1 : 0), lean = Math.atan(-acc / 9.81) * sm(seg(u, 0, 0.12)) * (1 - sm(seg(tau, SW.fall0 - 0.35, SW.fall0)));
    const fall = 58 * DEG * sm(seg(tau, SW.fall0 - 0.3, SW.fall1)) ** 1.3;
    const c2z = ZHIT + 21 - 0.35 + 9.0 - V40 * tau + Math.max(0, tau - 2.5) ** 2 * 3.2;
    return { th, bike: { x, z, a, v: vz, dist: 60 + V40 * tau, roll: -(Math.max(lean, 0) + fall) - Math.min(lean, 0), y: 0.16 * Math.sin(fall), steer: 0.12 * Math.sin(Math.PI * u), headYaw: 0 }, car2: { x: -7.05, z: c2z, v: V40 } };
  }
  // ------------------------------------------------------------------ left mirror: a real (slightly convex) mirror. Eye image: Ev = C + m·(reflect(E) − C), m = f/(d + f), f = R/2
  const EYE = [-0.37, 1.165, 0.0];                                                // driver's eye, car frame
  const MIR = { c: [-1.000, 0.985, -0.600], w: 0.188, h: 0.122, R: 1.4, yaw: 11.5 * DEG, pitch: -4.0 * DEG };
  function mirrorFrame(M = MIR, eye = EYE) {
    const t = V.nrm([-Math.sin(M.yaw), Math.tan(M.pitch), Math.cos(M.yaw)]), e = V.nrm(V.sub(eye, M.c));
    const n = V.nrm(V.add(t, e)), r = V.nrm(V.cross(n, [0, 1, 0])), u = V.cross(r, n);   // looking along n: r = right, u = up
    return { c: M.c, n, r, u };
  }
  const MF = mirrorFrame();
  function eyeImage(eye, F, R = MIR.R) { const q = V.sub(eye, F.c), d = V.dot(q, F.n), f = R / 2, m = f / (d + f); return V.add(F.c, V.mul(V.sub(q, V.mul(F.n, 2 * d)), m)); }
  // where a car-frame point shows in the mirror: [−1…1, −1…1] when visible, null behind the glass
  function inMirror(p, eye = EYE, F = MF) {
    const E = eyeImage(eye, F), d = V.sub(p, E), k = V.dot(V.sub(F.c, E), F.n) / V.dot(d, F.n); if (!(k > 0 && k < 1)) return null;
    const h = V.sub(V.add(E, V.mul(d, k)), F.c); return [V.dot(h, F.r) / (MIR.w / 2), V.dot(h, F.u) / (MIR.h / 2)];
  }
  const seesPt = (pw) => { const q = inMirror([pw[0] - CAR.x, pw[1], pw[2] - CAR.z]); return !!q && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1; };
  // does any part of a bike + rider at (x, z) show in the mirror?
  function bikeSeen(x, z) { let n = 0, N = 0; for (const [dx, y, dz] of [[0, 0.3, -0.9], [0, 0.95, -0.55], [-0.33, 1.07, -0.38], [0.33, 1.07, -0.38], [0, 1.55, 0], [0, 1.25, 0.05], [-0.19, 1.3, 0.05], [0.19, 1.3, 0.05], [0, 0.6, 0.3], [0, 0.6, 0.9], [0, 0.3, 0.6]]) { N++; if (seesPt([x + dx, y, z + dz])) n++; } return n / N; }
  // the bike's place on the ground where it leaves the mirror (z of its centre), riding along x
  function lostZ(x, share = 0.3) { for (let z = 14; z > -2; z -= 0.02) if (bikeSeen(x, z) < share) return z; return null; }
  // visible strip of road at height 0 for a given z (world): [x inner, x outer]
  function groundStrip(z) { let a = null, b = null; for (let x = SIDE; x > SIDE - 16; x -= 0.05) if (seesPt([x, 0.02, z])) { if (a === null) a = x; b = x; } return a === null ? null : [a, b]; }

  // ------------------------------------------------------------------ people in the car (car frame). k = 0: near hand, eyes ahead; k = 1: far hand, shoulders and head turned back
  const yawV = (x, z, a) => [x * Math.cos(a) + z * Math.sin(a), -x * Math.sin(a) + z * Math.cos(a)];    // rotation about y (positive = to the left, like three.js)
  const ARM = { up: 0.30, fore: 0.265 }, GRIP = 0.091;                             // wrist → middle of the hooked fingers
  // seat: hip point; door: DOOR or DOOR2; hands: 'near' | 'far' | 'none' blend k (0…1), reach r (0…1), lookBack h (0…1)
  function sitter(o) {
    const S = o.hip, D = o.door, th = o.th || 0, k = o.k, back = o.back ?? 0.20;
    const ty = lerp(0, 42 * DEG, k), hy = lerp(o.headFwd || 0, (o.headBack ?? 118) * DEG, o.look ?? k);
    const lean = [-0.055 * k, -0.02 * k, -0.075 * k];
    const pelvis = [S[0], S[1], S[2]], chest = V.add([S[0], S[1] + 0.40, S[2] + back * 0.55], lean), neck = V.add([S[0], S[1] + 0.52, S[2] + back * 0.60], V.mul(lean, 1.2));
    const shC = V.add([S[0], S[1] + 0.455, S[2] + back * 0.60], V.mul(lean, 1.1));
    const sh = [-1, 1].map((s) => { const q = yawV(s * 0.185, 0, ty); return [shC[0] + q[0], shC[1] - 0.012 * k * (s > 0 ? 1 : 0), shC[2] + q[1]]; });
    const hq = yawV(0, -0.030, hy * 0.6), head = [neck[0] + hq[0], neck[1] + 0.150, neck[2] + hq[1] - 0.012];
    const H = V.add(doorPt(D.handle, th, D), [0, 0, 0]);
    const rest = o.rest || [{ p: [S[0] - 0.15, S[1] + 0.10, S[2] - 0.38], f: [0.1, -0.25, -1], n: [0, -1, 0.25], pose: 'flat' }, { p: [S[0] + 0.15, S[1] + 0.10, S[2] - 0.38], f: [-0.1, -0.25, -1], n: [0, -1, 0.25], pose: 'flat' }];
    // hooked hand: f = direction of the fingers, n = palm normal. wrist = handle − GRIP·f − 0.028·n
    const nearF = V.nrm(doorDir([-0.22, -0.02, -1], th)), nearN = V.nrm(doorDir([-1, 0, 0.22], th));
    const farF = V.nrm(doorDir([-0.80, -0.16, -0.58], th)), farN = V.nrm(V.sub(doorDir([-0.58, 0, 0.80], th), V.mul(farF, V.dot(doorDir([-0.58, 0, 0.80], th), farF))));
    const hook = (f, n) => ({ p: V.sub(V.sub(H, V.mul(f, GRIP)), V.mul(n, 0.028)), f, n, pose: 'hook' });
    const mixH = (a, b, u) => ({ p: V.add(V.mix(a.p, b.p, sm(u)), [0.04 * Math.sin(Math.PI * u), 0.06 * Math.sin(Math.PI * u), 0]), f: V.nrm(V.mix(a.f, b.f, sm(u))), n: V.nrm(V.mix(a.n, b.n, sm(u))), pose: u > 0.6 ? 'hook' : a.pose });
    const lap = { p: [S[0] - 0.09, S[1] + 0.115, S[2] - 0.24], f: [0.25, -0.12, -1], n: [0, -1, 0.12], pose: 'flat' }; if (o.farHand > 0) rest[0] = o.farHand > 0.5 ? lap : rest[0];
    const hands = [mixH(rest[0], hook(nearF, nearN), o.nearHand || 0), mixH(rest[1], hook(farF, farN), o.farHand || 0)];
    return { pelvis, chest, neck, head, sh, hands, handle: H, torsoYaw: ty, headYaw: hy, headPitch: o.headPitch || 0,
      hip: [[S[0] - 0.095, S[1] - 0.01, S[2] - 0.03], [S[0] + 0.095, S[1] - 0.01, S[2] - 0.03]], foot: o.foot || [[S[0] - 0.12, 0.40, S[2] - 0.80], [S[0] + 0.10, 0.40, S[2] - 0.82]] };
  }
  const HIP = [-0.37, 0.54, 0.02], HIP2 = [-0.38, 0.56, 0.80];
  const WHEEL = { c: [-0.37, 0.875, -0.455], r: 0.185, tilt: -62 * DEG };          // steering wheel (car frame)
  const wheelPt = (a) => { const y = Math.sin(a) * WHEEL.r, x = Math.cos(a) * WHEEL.r, tl = Math.PI / 2 + WHEEL.tilt; return [WHEEL.c[0] + x, WHEEL.c[1] + y * Math.cos(tl), WHEEL.c[2] - y * Math.sin(tl) * -1 * -1]; };
  const onWheel = (a, s) => { const q = wheelPt(a), f = V.nrm([s * -0.35, 0.15, -1]), n = V.nrm(V.sub([s * -0.55, -0.6, -0.1], V.mul(f, V.dot([s * -0.55, -0.6, -0.1], f)))); return { p: V.sub(V.sub(q, V.mul(f, 0.085)), V.mul(n, 0.014)), f, n, pose: 'hook' }; };
  const driver = (o) => sitter({ hip: HIP, door: DOOR, rest: [onWheel(165 * DEG, -1), onWheel(15 * DEG, 1)], k: 0, ...o });
  const rear = (o) => sitter({ hip: HIP2, door: DOOR2, k: 0, foot: [[HIP2[0] - 0.10, 0.40, HIP2[2] - 0.50], [HIP2[0] + 0.10, 0.40, HIP2[2] - 0.50]], ...o });

  // ------------------------------------------------------------------ cameras
  function project(c, p) {
    const f = V.nrm(V.sub(c.tgt, c.pos)), r = V.nrm(V.cross(f, c.up || [0, 1, 0])), u = V.cross(r, f), d = V.sub(p, c.pos), z = V.dot(d, f), k = 960 / Math.tan(c.fov * DEG / 2);
    return [540 + V.dot(d, r) / z * k, 960 - V.dot(d, u) / z * k, z];
  }
  // Catmull-Rom through camera keys [u, pos, tgt, fov]
  function spline(keys, u) {
    let i = 0; while (i < keys.length - 2 && u > keys[i + 1][0]) i++;
    const k = [keys[Math.max(0, i - 1)], keys[i], keys[i + 1], keys[Math.min(keys.length - 1, i + 2)]], q = clamp((u - k[1][0]) / (k[2][0] - k[1][0])), h = k[2][0] - k[1][0];
    const her = (a, b, c, d) => { const m1 = k[2][0] > k[0][0] ? (c - a) / (k[2][0] - k[0][0]) * h : 0, m2 = k[3][0] > k[1][0] ? (d - b) / (k[3][0] - k[1][0]) * h : 0, q2 = q * q, q3 = q2 * q; return (2 * q3 - 3 * q2 + 1) * b + (q3 - 2 * q2 + q) * m1 + (-2 * q3 + 3 * q2) * c + (q3 - q2) * m2; };
    const vv = (n) => k[0][n].map((_, j) => her(k[0][n][j], k[1][n][j], k[2][n][j], k[3][n][j]));
    return { pos: vv(1), tgt: vv(2), fov: her(k[0][3], k[1][3], k[2][3], k[3][3]) };
  }
  // camera with a fixed viewing direction (az: 0 = looking along −z, 90 = looking towards +x; el: downwards) that puts the points inside a screen box [x0, y0, x1, y1]
  function fit(az, el, fov, pts, box) {
    const a = az * DEG, e = el * DEG, f = [Math.sin(a) * Math.cos(e), -Math.sin(e), -Math.cos(a) * Math.cos(e)], r = V.nrm(V.cross(f, [0, 1, 0])), up = V.cross(r, f), k = 960 / Math.tan(fov * DEG / 2);
    let c = pts.reduce((m, p) => V.add(m, V.mul(p, 1 / pts.length)), [0, 0, 0]), D = 12;
    for (let i = 0; i < 80; i++) { const cam = { pos: V.sub(c, V.mul(f, D)), tgt: c, fov }, q = pts.map((p) => project(cam, p)); const xs = q.map((p) => p[0]), ys = q.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const sc = Math.max((x1 - x0) / (box[2] - box[0]), (y1 - y0) / (box[3] - box[1])); D = clamp(D * lerp(1, sc, 0.7), 0.4, 80); const dx = (x0 + x1) / 2 - (box[0] + box[2]) / 2, dy = (y0 + y1) / 2 - (box[1] + box[3]) / 2; c = V.add(c, V.add(V.mul(r, dx * D / k * 0.8), V.mul(up, -dy * D / k * 0.8))); }
    return { pos: V.sub(c, V.mul(f, D)), tgt: c, fov };
  }
  const push = (c, u, k = 0.05) => ({ ...c, pos: V.mix(c.pos, c.tgt, k * u) });      // slow one-way move-in
  const boxPts = (x0, x1, y0, y1, z0, z1) => { const o = []; for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) o.push([x, y, z]); return o; };
  const bikePts = (b) => boxPts(b.x - 0.35, b.x + 0.35, 0, 1.65, b.z - 0.9, b.z + 0.95), carPts = boxPts(CAR.x - 0.87, CAR.x + 0.87, 0, 1.46, -2.2, 2.2);
  const drift = (a, b) => (u) => ({ pos: V.mix(a[0], b[0], u), tgt: V.mix(a[1], b[1], u), fov: lerp(a[2], b[2], u) });

  const ride = (zFront, o = {}) => ({ x: BIKE.x, z: zFront + BIKE.L2, a: 0, v: V40, dist: 200 - zFront, ...o });
  const eyeW = carW(EYE), handW = carW(doorPt(DOOR.handle, 0));
  const LOST = lostZ(BIKE.x);
  // ------------------------------------------------------------------ SHOTS: one still slot per script line (4 s placeholders). at(u) → state, u = 0…1 inside the slot
  const FULL = [150, 520, 930, 1420], B = (z, o) => ride(z - BIKE.L2, o);
  const cab = (u) => push(fit(204, 47, 36, [[-0.38, 1.37, 0.30], [-0.38, 1.37, 0.05], [-0.74, 0.80, -0.50], [-0.12, 0.90, 0.10], [-0.38, 0.62, -0.30]].map(carW), [140, 500, 930, 1400]), u);
  const SHOTS = [
    { id: 'hook1', title: 'Mở cửa ô tô', sub: 'Vừa đỗ sát lề, chuẩn bị bước xuống', at: (u) => ({ bike: null, drv: driver({}), cam: push(fit(127, 10, 34, [...boxPts(-1.97, -0.6, 0.05, 1.46, -2.2, 0.35)], [60, 600, 1010, 1430]), u) }) },
    { id: 'hook2', title: 'Phía sau có xe máy', sub: 'Chỉ còn khoảng một giây', at: (u) => { const b = B(lerp(9.6, 8.6, u)); return { bike: b, drv: driver({ nearHand: 1 }), cam: push(fit(7, 12, 38, [...bikePts(B(9.1)), ...boxPts(-1.97, -0.4, 0, 1.46, -1, 2.2)], [150, 560, 900, 1440]), u) }; } },
    { id: 'move', title: '', sub: '', dur: 6, at: (u) => { const zf = lerp(15.5, 8.6, u); return { slow: 1, bike: ride(zf), drv: driver({ nearHand: sm(seg(u, 0.5, 0.82)) }), cam: spline([
      [0, [-5.0, 1.0, 12.9], [-2.75, 1.0, 16.2], 40], [0.15, [-5.3, 1.45, 14.6], [-2.7, 1.05, 15.6], 41], [0.30, [-4.35, 2.1, 16.3], [-2.75, 1.1, 13.5], 45], [0.45, [-3.15, 2.35, 15.0], [-2.45, 1.0, 9.0], 48], [0.60, [-2.75, 1.85, 6.6], [-2.05, 0.95, 0.6], 46],
      [0.76, [-2.42, 1.42, 1.55], [-1.86, 0.96, -0.7], 48], [0.89, [-2.00, 1.22, 0.10], [-1.80, 0.86, -0.62], 54], [1, [-1.575, 1.18, -0.16], [-1.83, 0.80, -0.55], 60]], u) }; } },
    { id: 'hit1', title: 'Cửa bật ra', sub: 'Không kịp phanh, không kịp tránh', at: (u) => { const s = crash(THIT + lerp(0.02, 0.055, u)); return { ...s, drv: driver({ nearHand: 0.75 }), hit: 1, slow: 1, cam: push(fit(146, 9, 36, [...boxPts(-3.05, -2.35, 0.02, 1.62, crash(THIT + 0.03).bike.z - 0.9, crash(THIT + 0.03).bike.z + 0.75), [-1.95, 0.3, -0.8]], [130, 540, 930, 1440]), u) }; } },
    { id: 'hit2', title: 'Cửa bật ra', sub: 'Không kịp phanh, không kịp tránh', at: (u) => { const s = crash(THIT + lerp(0.02, 0.055, u)); return { ...s, drv: driver({ nearHand: 0.75 }), hit: 1, slow: 1, cam: push(fit(100, 12, 34, [...boxPts(-3.0, -2.4, 0.02, 1.62, crash(THIT + 0.03).bike.z - 0.95, crash(THIT + 0.03).bike.z + 0.9), [-1.95, 0.3, -0.85]], [60, 560, 1000, 1440]), u) }; } },
    { id: 'why1', title: 'Vì sao không kịp?', sub: 'Xem lại từ đầu, nhìn từ trên cao', at: (u) => { const b = B(lerp(15, 13, u)); return { bike: b, drv: driver({ nearHand: 1 }), cam: push(fit(20, 40, 38, [...bikePts(B(14)), ...carPts], [170, 620, 900, 1420]), u) }; } },
    { id: 'why2', title: '40 km/h', sub: 'Mỗi giây đi được khoảng 11 mét', at: (u) => { const z0 = ZHIT + 22, z1 = z0 - V40 * u; return { bike: ride(z1), drv: driver({ nearHand: 1 }), strips: [{ z0, z1, x: BIKE.x, col: 'Y' }], cam: push(fit(38, 34, 40, [[BIKE.x, 0, z0], [BIKE.x, 0, z0 - 11.1], ...bikePts(ride(z0 - 11.1))], [230, 640, 890, 1400]), u) }; } },
    { id: 'why3', title: 'Một giây phản xạ', sub: 'Chưa phanh, xe vẫn lao tới', at: (u) => { const z0 = ZHIT + GAP, tau = 0.62 * u; return { slow: 1, th: swing(tau), bike: ride(z0 - V40 * tau), drv: driver({ nearHand: 0.8 }), strips: [{ z0, z1: z0 - V40 * REACT, x: BIKE.x, col: 'Y' }], cam: push(fit(30, 42, 40, [[-3.4, 0, z0 + 1], [-3.4, 0, z0 - 11.1], [-0.3, 1.4, 0]], [200, 640, 860, 1420]), u) }; } },
    { id: 'why4', title: 'Cần hơn 20 mét', sub: 'Minh hoạ: cánh cửa chỉ cách 8 mét', at: (u) => { const z0 = ZHIT + GAP; return { slow: 1, th: DOOR.max, bike: ride(z0 - 0.4 * u), drv: driver({ nearHand: 0.6 }), strips: [{ z0, z1: z0 - V40 * REACT, x: BIKE.x, col: 'Y' }, { z0: z0 - V40 * REACT, z1: z0 - V40 * REACT - BRAKE, x: BIKE.x, col: 'R' }], cam: push(fit(26, 50, 40, [[-3.7, 0, z0 + 2], [-3.7, 0, z0 - 21.1], [-0.3, 1.4, 0]], [250, 600, 850, 1430]), u, 0.03) }; } },
    { id: 'swerve1', title: 'Đánh lái để tránh?', sub: 'Có thể ngã trước đầu xe khác', at: (u) => { const s = swerve(lerp(2.52, 2.74, u)), q = swerve(2.63); return { ...s, slow: 1, drv: driver({ nearHand: 0.6 }), cam: push(fit(158, 13, 36, [...boxPts(q.bike.x - 1.3, q.bike.x + 0.3, 0, 0.8, q.bike.z - 0.9, q.bike.z + 0.6), ...boxPts(q.car2.x - 0.85, q.car2.x + 0.85, 0, 1.45, q.car2.z - 2.2, q.car2.z)], [90, 680, 980, 1430]), u) }; } },
    { id: 'blind1', title: 'Mở bằng tay gần cửa', sub: 'Mặt vẫn hướng về phía trước', mark: 'x', glow: 1, at: (u) => ({ bike: null, drv: driver({ nearHand: 1 }), cut: 1, cam: cab(u) }) },
    { id: 'blind2', title: 'Gương không thấy hết', sub: 'Xe ở xa: còn thấy trong gương', eye: 1, at: (u) => ({ eye: 1, bike: B(lerp(13, 9, u)), drv: driver({ nearHand: 1 }), cam: { pos: eyeW, tgt: carW(V.add(MIR.c, [-0.005, 0.005, 0])), fov: lerp(31, 29.5, u) } }) },
    { id: 'blind2b', title: 'Vùng khuất', sub: 'Minh hoạ: tới sát bên là khuất gương', at: (u) => ({ bike: B(LOST - lerp(0, 0.15, u)), drv: driver({ nearHand: 1 }), field: 1, cam: push(fit(40, 46, 40, [...carPts, [-2.7, 0, 9.5], [-5.4, 0, 6]], [150, 600, 900, 1420]), u) }) },
    { id: 'reach1', title: 'Dùng tay xa cửa', sub: 'Ghế lái bên trái: dùng tay phải', mark: 'v', glow: 1, at: (u) => ({ bike: null, drv: driver({ farHand: 1, k: 0.75, look: 0.30 }), cut: 1, cam: cab(u) }) },
    { id: 'reach2', title: 'Vai và đầu xoay theo', sub: 'Nhìn gương, rồi ngoái ra sau', mark: 'v', at: (u) => ({ bike: null, drv: driver({ farHand: 1, k: 1 }), cam: push({ pos: [-3.25, 1.55, -0.62], tgt: [-1.52, 1.02, -0.10], fov: 36 }, u) }) },
    { id: 'reach3', title: 'Thấy rồi: chờ xe qua', sub: 'Giữ cửa đóng', mark: 'v', at: (u) => { const b = B(lerp(3.2, 2.7, u)); return { eye: 1, bike: b, drv: driver({ farHand: 1, k: 1 }), cam: { pos: carW([-0.50, 1.20, -0.02]), tgt: [-2.55, 0.92, 2.7], fov: lerp(56, 54, u) } }; } },
    { id: 'reach4', title: 'Mở hé, nhìn lại', sub: 'Đường trống rồi mới mở rộng', mark: 'v', at: (u) => { const th = lerp(11, 13, u) * DEG; return { bike: null, th, drv: driver({ farHand: 1, k: 1, th }), cam: push(fit(118, 15, 32, [...boxPts(-2.2, -1.2, 0.2, 1.42, -1.0, 0.45)], [90, 540, 990, 1430]), u) }; } },
    { id: 'pass1', title: 'Ghế sau cũng vậy', sub: 'Tay xa cửa, ngoái nhìn ra sau', mark: 'v', glow: 1, at: (u) => ({ cut: 1, bike: null, drv: null, pas: rear({ farHand: 1, k: 0.85, look: 0.55 }), rearWinDown: 1, cam: push(fit(216, 57, 36, [[-0.38, 1.34, 1.10], [-0.38, 1.34, 0.85], [-0.74, 0.80, 0.46], [-0.10, 0.85, 0.9], [-0.38, 0.62, 0.55]].map(carW), [140, 500, 930, 1400]), u) }) },
    { id: 'rider1', title: 'Cách cửa xe hơn 1 mét', sub: 'Đi chậm khi qua dãy xe đỗ', mark: 'v', at: (u) => { const x = SIDE - 1.15 - BIKE.bar, z = lerp(5.2, 4.4, u); return { bike: { x, z, a: 0, v: 25 / 3.6, dist: 200 - z }, gap: { x0: SIDE, x1: SIDE - 1.15 }, row: 1, drv: driver({}), cam: push({ pos: [-4.5, 3.3, 12.2], tgt: [-2.25, 0.5, 1.6], fov: 38 }, u) }; } },
    { id: 'end', title: 'Tay xa, ngoái nhìn', sub: 'Hai giây, giữ một mạng người', mark: 'v', at: (u) => { const b = B(lerp(-2.6, -3.3, u)); return { bike: b, drv: driver({ farHand: 1, k: 1 }), cam: push(fit(131, 12, 34, [...bikePts(B(-3.2)), ...boxPts(-1.97, -1.0, 0.1, 1.46, -1.6, 0.35)], [60, 560, 1000, 1430]), u) }; } },
  ];
  let acc = 0; for (const s of SHOTS) { s.t0 = acc; s.dur = s.dur || 4; acc += s.dur; }
  const DUR = acc;
  const shotAt = (t) => SHOTS.find((s) => t < s.t0 + s.dur) || SHOTS[SHOTS.length - 1];
  function state(t) { const s = shotAt(t), u = clamp((t - s.t0) / s.dur), st = s.at(u); return { shot: s, u, th: 0, ...st, cam: { up: [0, 1, 0], vp: [0, 0, 1080, 1920], ...st.cam } }; }

  G.MC = { DEG, clamp, lerp, seg, sm, V, ROAD, CAR, SIDE, DOOR, DOOR2, BIKE, V40, REACT, BRAKE, DEC, GAP, ZHIT, THIT, PUSH, SW, doorPt, doorDir, doorOut, doorFace, wheelX, carW, swing, crash, brakeDist, swerve,
    EYE, MIR, MF, mirrorFrame, eyeImage, inMirror, seesPt, bikeSeen, lostZ, LOST, groundStrip, ARM, GRIP, WHEEL, fit, sitter, driver, rear, project, SHOTS, DUR, shotAt, state, eyeW, handW, HIP, HIP2 };
})(typeof window !== 'undefined' ? window : globalThis);
