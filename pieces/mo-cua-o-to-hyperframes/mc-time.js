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
  // the rear part of the door leaf gives way: outward displacement (m) at height y, distance z behind the hinge; q 0…1 the tyre's dent, 1…2 the bike's nose pushes the top as well
  const dent = (y, z, q) => 0.075 * Math.max(0, q - 1) * sm(seg(y, 0.55, 0.8)) * sm(seg(z, 0.45, DOOR.L - 0.05)) + Math.min(1, q) * (0.075 * Math.exp(-(((z - 0.80) / 0.17) ** 2) - ((y - 0.36) / 0.24) ** 2) + 0.112 * sm(seg(z, 0.58, DOOR.L - 0.05)) * (1 - 0.35 * sm(seg(y, 0.95, 1.4))));
  function crash(tau) {
    const s = tau - THIT;
    const zt = s <= 0 ? ZHIT - V40 * s : ZHIT - PUSH * (1 - Math.exp(-s * V40 / PUSH));   // z of the tyre's front
    const B = s <= 0 ? 0 : 1 - Math.exp(-s * V40 / PUSH), dn = 0.9 * dent(BIKE.R, 0.79, B), rise = (T0, n) => s <= 0 ? 0 : 1 - Math.exp(-((s / T0) ** n));
    let th = swing(Math.max(0, tau));
    if (s > 0) { let lo = DOOR.max, hi = 100 * DEG; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (doorFace(m, ...wheelX(BIKE.x)) > zt + dn) lo = m; else hi = m; } th = lo; }
    const v = s <= 0 ? V40 : V40 * Math.exp(-s * V40 / PUSH);
    // front wheel stops at the door; fork folds, the rear lifts, the rider keeps going over the bars and tips to the open side
    return { th, bend: B + (s > 0.10 ? 0.98 * (1 - Math.exp(-(((s - 0.10) / 0.09) ** 1.5))) : 0), bike: { x: BIKE.x, z: zt + BIKE.L2, a: 0, v, dist: 60 - (zt - ZHIT), dip: rise(0.03, 1), fly: rise(0.17, 1.5), pitch: -0.44 * rise(0.17, 1.4), roll: -0.24 * rise(0.24, 2), headPitch: 0 } };
  }
  // ------------------------------------------------------------------ SIM "brake": the same rider with a clear road ahead; distance covered since the door opened
  const brakeDist = (tau) => tau <= REACT ? V40 * Math.max(0, tau) : V40 * REACT + (() => { const q = Math.min(tau - REACT, V40 / DEC); return V40 * q - DEC * q * q / 2; })();
  // ------------------------------------------------------------------ SIM "swerve": the door opens 21 m ahead, so there is just time to steer round it
  const SW = { gap: 21, t0: REACT, t1: REACT + 1.9, x1: -6.25, fall0: 2.25, fall1: 2.95, dec: 5.8, brake2: 2.52 };
  function swerve(tau) {
    const th = swing(tau), slow = clamp(tau - SW.fall0, 0, V40 / SW.dec), z = ZHIT + SW.gap + BIKE.L2 - V40 * (Math.min(tau, SW.fall0) + slow) + SW.dec / 2 * slow * slow;
    const u = seg(tau, SW.t0, SW.t1), X = (q) => lerp(BIKE.x, SW.x1, sm(q)), x = X(u);
    const e = 0.02, vx = (X(clamp(u + e)) - X(clamp(u - e))) / (2 * e * (SW.t1 - SW.t0)), vz = V40 - SW.dec * slow, a = Math.atan2(-vx, Math.max(vz, 3)) + 0.25 * sm(seg(tau, 2.6, 4.1));
    const acc = 6 * (SW.x1 - BIKE.x) * (1 - 2 * u) / ((SW.t1 - SW.t0) ** 2) * (u > 0 && u < 1 ? 1 : 0), lean = Math.atan(-acc / 9.81) * sm(seg(u, 0, 0.12)) * (1 - sm(seg(tau, SW.fall0 - 0.35, SW.fall0)));
    const fall = 78 * DEG * seg(tau, SW.fall0 - 0.3, SW.fall1) ** 2.2;
    const tb = SW.brake2, qb = clamp(tau - tb, 0, V40 / 8), c2z = ZHIT + 21 - 0.35 + 9.0 - V40 * (Math.min(tau, tb) + qb) + 4 * qb * qb, dip2 = sm(seg(tau, tb, tb + 0.17)) * (1 - sm(seg(tau, tb + V40 / 8 - 0.02, tb + V40 / 8 + 0.2)));   // the car behind: hard braking at 8 m/s², nose down, stops
    return { th, bike: { x, z, a, v: vz, dist: 60 + V40 * tau, roll: -(Math.max(lean, 0) + fall) - Math.min(lean, 0), down: sm(seg(tau, 2.55, 3.05)), sep: sm(seg(tau, 2.5, 3.9)), steer: 0.12 * Math.sin(Math.PI * u) + 0.30 * sm(seg(tau, 2.6, 3.1)), headYaw: 0 }, car2: { x: -7.05, z: c2z, v: V40, pitch: -0.06 * dip2 } };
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
    const ty = lerp(0, 42 * DEG, k), hy = o.yaw != null ? o.yaw * DEG : lerp(o.headFwd || 0, (o.headBack ?? 118) * DEG, o.look ?? k);
    const lean = [-0.055 * k, -0.02 * k, -0.075 * k];
    const pelvis = [S[0], S[1], S[2]], chest = V.add([S[0], S[1] + 0.40, S[2] + back * 0.55], lean), neck = V.add([S[0], S[1] + 0.52, S[2] + back * 0.60], V.mul(lean, 1.2));
    const shC = V.add([S[0], S[1] + 0.455, S[2] + back * 0.60], V.mul(lean, 1.1));
    const sh = [-1, 1].map((s) => { const q = yawV(s * 0.185, 0, ty); return [shC[0] + q[0], shC[1] - 0.012 * k * (s > 0 ? 1 : 0), shC[2] + q[1]]; });
    const hq = yawV(0, -0.030, hy * 0.6), head = [neck[0] + hq[0], neck[1] + 0.150, neck[2] + hq[1] - 0.012];
    const pa = 0.45 * (o.pull || 0), PL = [0.0469 * Math.cos(pa) + 0.045 * Math.sin(pa) - 0.0469, 0, -0.0469 * Math.sin(pa) + 0.045 * Math.cos(pa) - 0.045], H = doorPt(V.add(D.handle, PL), th, D);   // the grip follows the lever when it is pulled (car.js: lever)
    const rest = o.rest || [{ p: [S[0] - 0.15, S[1] + 0.10, S[2] - 0.38], f: [0.1, -0.25, -1], n: [0, -1, 0.25], pose: 0.7 }, { p: [S[0] + 0.15, S[1] + 0.10, S[2] - 0.38], f: [-0.1, -0.25, -1], n: [0, -1, 0.25], pose: 0.7 }];
    // hooked hand: f = direction of the fingers, n = palm normal. wrist = handle − GRIP·f − 0.028·n
    const nearF = V.nrm(doorDir([-0.22, -0.02, -1], th)), nearN = V.nrm(doorDir([-1, 0, 0.22], th));
    const farF = V.nrm(doorDir([-0.80, -0.16, -0.58], th)), farN = V.nrm(V.sub(doorDir([-0.58, 0, 0.80], th), V.mul(farF, V.dot(doorDir([-0.58, 0, 0.80], th), farF))));
    const hook = (f, n) => ({ p: V.sub(V.sub(H, V.mul(f, GRIP)), V.mul(n, 0.028)), f, n, pose: 'hook' });
    const PN = (p) => typeof p === 'number' ? p : p === 'hook' ? 1 : p === 'fist' ? 0.9 : 0;
    // hand path from a to b: lifted a little (far hand: also drawn back towards the chest, round the steering wheel); fingers open on the way
    // first off the rim (away from the palm side) with fingers opening, then across
    const mixH = (a, b, u, far) => { const w = sm(seg(u, 0.06, 1)), h = Math.sin(Math.PI * w), e = 0.085 * Math.sin(Math.PI * seg(u, 0, 0.62)) ** 1.2; return { p: V.add(V.add(V.mix(a.p, b.p, w), V.mul(a.n, -e)), far === 3 ? [0.01 * h, 0.075 * h, -0.10 * h] : far === 2 ? [-0.02 * h, 0.05 * h, 0.17 * h] : far ? [0.01 * h, 0.04 * h, 0.12 * h] : [0.02 * h, 0.05 * h, 0.04 * h]), f: V.nrm(V.mix(a.f, b.f, w)), n: V.nrm(V.mix(a.n, b.n, w)), pose: a.pose === 'fist' && u < 0.03 ? 'fist' : lerp(PN(a.pose) * (1 - sm(seg(u, 0, a.pose === 'fist' ? 0.07 : 0.16))), PN(b.pose), sm(seg(u, 0.80, 0.97))) }; };
    const lap = { p: [S[0] - 0.09, S[1] + 0.060, S[2] - 0.22], f: [0.25, -0.12, -1], n: [0, -1, 0.12], pose: 0 };
    // short leg room (rear seat): the hand lies on top of the raised thigh
    if (o.thighL || o.farHand) { const h0 = [S[0] - 0.095, S[1] - 0.01, S[2] - 0.03], ft = o.foot ? o.foot[0] : [S[0] - 0.12, 0.40, S[2] - 0.80], d = V.sub(ft, h0), L = V.len(d), dn = V.nrm(d), x = (0.43 * 0.43 - 0.42 * 0.42 + L * L) / (2 * L), hh = Math.sqrt(0.43 * 0.43 - x * x), pl = [-0.25, 1, -0.6], pp = V.nrm(V.sub(pl, V.mul(dn, V.dot(pl, dn)))), kn = V.add(V.add(h0, V.mul(dn, x)), V.mul(pp, hh)), al = V.nrm(V.sub(kn, h0)), up = V.nrm(V.sub([0, 1, 0], V.mul(al, al[1]))); Object.assign(lap, { p: V.add(V.mix(h0, kn, o.lapU ?? 0.42), V.mul(up, 0.100)), f: V.nrm(V.add(al, [0.10, 0, 0])), n: V.mul(up, -1), pose: 0.25 }); if (o.seatL) Object.assign(lap, { p: [S[0] + o.seatL[0], S[1] + o.seatL[1], S[2] + o.seatL[2]], f: V.nrm([-0.12, -0.10, -1]), n: V.nrm([0, -1, 0.10]), pose: 0.25 }); }   // palm on the seat beside the hip
    const r0 = o.restL ? mixH(rest[0], o.restL, o.restLk ?? 1) : mixH(rest[0], lap, clamp((o.farHand || 0) * 1.25), 2), r1 = o.restR ? mixH(rest[1], o.restR, o.restRk ?? 1) : rest[1];
    const hands = [mixH(o.thighL ? lap : r0, hook(nearF, nearN), o.nearHand || 0), mixH(o.thighL ? { ...lap, p: [2 * S[0] - lap.p[0], lap.p[1], lap.p[2]], f: [-lap.f[0], lap.f[1], lap.f[2]], n: [-lap.n[0], lap.n[1], lap.n[2]] } : r1, hook(farF, farN), o.farHand || 0, o.thighL ? 3 : 1)];
    return { pelvis, chest, neck, head, sh, hands, handle: H, torsoYaw: ty, headYaw: hy, headPitch: o.headPitch || 0,
      hip: [[S[0] - 0.095, S[1] - 0.01, S[2] - 0.03], [S[0] + 0.095, S[1] - 0.01, S[2] - 0.03]], eyeYaw: o.eyeYaw || 0, eyePitch: o.eyePitch || 0, foot: o.foot || [[S[0] - 0.12, 0.40, S[2] - 0.80], [S[0] + 0.10, 0.40, S[2] - 0.82]] };
  }
  const HIP = [-0.37, 0.54, 0.02], HIP2 = [-0.38, 0.56, 0.80];
  const WHEEL = { c: [-0.37, 0.875, -0.455], r: 0.185, tilt: -62 * DEG };          // steering wheel (car frame)
  const wheelPt = (a) => { const y = Math.sin(a) * WHEEL.r, x = Math.cos(a) * WHEEL.r, tl = Math.PI / 2 + WHEEL.tilt; return [WHEEL.c[0] + x, WHEEL.c[1] + y * Math.cos(tl), WHEEL.c[2] - y * Math.sin(tl) * -1 * -1]; };
  const WG = [0.074, 0.054, 0.65];                                                // grip on the thicker rim: wrist → rim along the fingers, palm offset, finger curl
  // closed hand round the rim: fingers over the far side, palm on the outside, thumb up along the rim
  const gripWheel = (a, s) => { const q = wheelPt(a), T0 = V.nrm(V.sub(wheelPt(a + 0.01), wheelPt(a - 0.01))), rad = V.nrm(V.sub(WHEEL.c, q)), Nw = V.nrm(V.cross(rad, T0)), ax = Nw[2] > 0 ? V.mul(Nw, -1) : Nw, f = V.nrm(V.add(V.mul(ax, 0.95), V.mul(rad, 0.20))), n = V.nrm(V.sub(rad, V.mul(f, V.dot(rad, f)))); return { p: V.sub(V.sub(q, V.mul(f, 0.075)), V.mul(n, 0.022)), f, n, pose: 'fist' }; };
  const onWheel = (a, s) => { const q = wheelPt(a), f = V.nrm([s * -0.35, 0.15, -1]), n = V.nrm(V.sub([s * -0.55, -0.6, -0.1], V.mul(f, V.dot([s * -0.55, -0.6, -0.1], f)))); return { p: V.sub(V.sub(q, V.mul(f, WG[0])), V.mul(n, WG[1])), f, n, pose: WG[2] }; };
  const driver = (o) => sitter({ hip: HIP, door: DOOR, rest: [gripWheel(165 * DEG, -1), gripWheel(9 * DEG, 1)], k: 0, ...o });
  const rear = (o) => sitter({ hip: HIP2, door: DOOR2, k: 0, thighL: 1, seatL: [-0.245, 0.075, -0.09], foot: [[HIP2[0] - 0.10, 0.40, HIP2[2] - 0.50], [HIP2[0] + 0.10, 0.40, HIP2[2] - 0.50]], ...o });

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
  // ------------------------------------------------------------------ FILM CLOCK: everything below is a function of film time t (s), cued on voice.json (mc-lines.js)
  const LN = Object.fromEntries(G.MCL.map(([id, t0, t1, w]) => [id, { t0, t1, w }]));
  // start time of the n-th word `w` in line `id`
  const W = (id, w, n = 0) => { const q = LN[id].w.filter((x) => x[0] === w)[n]; if (!q) throw new Error('word not found: ' + id + ' ' + w); return q[1]; };
  const DUR = 107.6, fade = (t, a, b, i = 0.35, o = 0.3) => sm(seg(t, a, a + i)) * (1 - sm(seg(t, b - o, b))), ss = (t, a, b) => sm(seg(t, a, b));
  // monotone curve through [t, value] keys: value never turns back between keys that rise (or fall) steadily
  function curve(keys) {
    const n = keys.length, h = [], d = [], m = []; for (let i = 0; i < n - 1; i++) { h.push(keys[i + 1][0] - keys[i][0]); d.push((keys[i + 1][1] - keys[i][1]) / h[i]); }
    for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (() => { const a = 2 * h[i] + h[i - 1], b = h[i] + 2 * h[i - 1]; return (a + b) / (a / d[i - 1] + b / d[i]); })());
    return (t) => { if (t <= keys[0][0]) return keys[0][1] + (t - keys[0][0]) * m[0]; if (t >= keys[n - 1][0]) return keys[n - 1][1] + (t - keys[n - 1][0]) * m[n - 1]; let i = 0; while (t > keys[i + 1][0]) i++; const s = (t - keys[i][0]) / h[i], s2 = s * s, s3 = s2 * s; return (2 * s3 - 3 * s2 + 1) * keys[i][1] + (s3 - 2 * s2 + s) * h[i] * m[i] + (-2 * s3 + 3 * s2) * keys[i + 1][1] + (s3 - s2) * h[i] * m[i + 1]; };
  }
  const cut = {}; for (const id of Object.keys(LN)) cut[id] = LN[id].t0 - 0.2;
  // ---- hook + crash: one approach. zf = tyre front of the bike; τ = 0 when the latch opens (interior view), contact at T.hit
  const T = { pull: 11.62, open: 12.0, hitCut: 12.36, hit: W('hit1', 'không') + 0.02, hit2: 14.62, whyCut: cut.why1 + 0.02 };
  const TAU1 = curve([[T.open, 0], [12.7, 0.30], [T.hit, THIT], [14.4, THIT + 0.13], [T.whyCut, THIT + 0.34]]);
  const ZF1 = curve([[0, 78], [4, 40], [6.3, 21.5], [7.7, 12.6], [9.6, 9.6], [T.open, ZHIT + GAP]]);
  const carIn = (t) => 1.6 * (1 - clamp(t / 2.1)) ** 2;                            // the car rolls forward into its place and stops
  const nearPush = { p: [-0.80, 0.90, -0.30], f: [-0.75, 0, -0.65], n: [-0.65, 0, 0.75], pose: 0.25 };
  const approach = (t) => t < T.open ? { bike: ride(ZF1(t)), th: 0 } : (() => { const s = crash(TAU1(t)); return { bike: { ...s.bike, dist: 200 - (s.bike.z - BIKE.L2) }, th: s.th, bend: s.bend }; })();
  const PULL = (t) => ss(t, T.pull, T.pull + 0.3) * (1 - ss(t, 12.5, 12.8));
  const drvOpen = (t, th) => { const out = ss(th / DEG, 10, 34); return driver({ nearHand: ss(t, 9.6, 11.0) * (1 - out), th, pull: PULL(t), restL: nearPush, restLk: out, yaw: 62 * ss(t, T.hit + 0.12, T.hit + 0.85), headPitch: -0.05 * ss(t, T.hit + 0.12, T.hit + 0.5), restR: { p: [-0.10, 0.84, -0.40], f: [0.25, 0.1, -1], n: [0, -1, 0.1], pose: 0.35 }, restRk: ss(t, 2.9, 3.4) * (1 - ss(t, 3.95, 4.6)) }); };
  // round the rider: heading of the view turns from 'towards him' to 'past his shoulder at the car' at an even rate, ≤ 100°/s
  const ARC = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const u = i / 7, t = lerp(6.95, 9.75, u), a = lerp(14, 171, lerp(u, sm(u), 0.35)) * DEG, d = lerp(10.2, 3.7, sm(Math.min(1, u / 0.5)) ** 0.8), tg = [lerp(-2.72, -2.35, sm(seg(u, 0.68, 1))), lerp(1.05, 1.0, u), ZF1(t) + 0.95 - 4.0 * sm(seg(u, 0.66, 1.12))]; return [t, [tg[0] - Math.sin(a) * d, lerp(1.35, 2.1, sm(seg(u, 0.3, 0.9))), tg[2] - Math.cos(a) * d], tg, lerp(41, 47, u)]; });
  const MOVE = [[0, [-4.55, 1.25, -5.0], [-1.45, 0.72, -0.1], 33], [2.2, [-4.25, 1.28, -4.55], [-1.45, 0.76, -0.2], 33], [4.6, [-3.95, 1.36, -3.3], [-1.75, 0.92, 0.3], 36], [6.3, [-4.35, 1.5, 0.6], [-2.55, 1.0, 10.0], 40], ...ARC,
     [10.15, [-2.95, 2.0, 8.0], [-2.15, 0.97, 1.4], 47], [10.65, [-2.62, 1.66, 3.8], [-1.95, 0.95, -0.2], 47], [11.15, [-2.38, 1.40, 1.35], [-1.86, 0.93, -0.65], 49], [11.6, [-1.97, 1.22, 0.03], [-1.80, 0.86, -0.62], 54], [12.15, [-1.575, 1.18, -0.16], [-1.83, 0.80, -0.55], 60], [12.6, [-1.56, 1.18, -0.16], [-1.90, 0.82, -0.52], 60]];
  const shake = (t, c) => { const q = t - T.hit, a = q < 0 ? 0 : 0.05 * Math.exp(-q * 7) * Math.min(1, q * 25), o = [a * Math.sin(q * 41), a * Math.sin(q * 53 + 1), 0]; return { ...c, pos: V.add(c.pos, o), tgt: V.add(c.tgt, V.mul(o, 0.4)) }; };
  const bk = (b, x = 0.36, zb = 0.95, za = 0.9, y0 = 0.02) => boxPts(b.x - x, b.x + x, y0, 1.62, b.z - za, b.z + zb), hitB = crash(THIT + 0.03).bike;
  const camHit1 = fit(146, 7, 36, [...bk(hitB, 0.34, 0.55), [-1.95, 0.25, -0.75]], [110, 500, 940, 1440]), camHit2 = fit(103, 9, 34, [...bk(hitB, 0.34, 0.85, 0.85), [-1.95, 0.3, -0.75]], [50, 540, 1010, 1440]);

  // ---- why: the same approach again, seen from above. The bike always drives on; the clock is slowed, never turned round
  const ZF2 = curve([[cut.why1, 34], [W('why1', 'nhìn'), 25], [cut.why2, 21.5]]);
  const S11 = W('why2', 'giây'), Z11 = ZHIT + GAP + 11.4;                           // one real second: 11,1 m in 1,0 s of film
  const ZF3 = (t) => t <= S11 + 1 ? Z11 - V40 * (t - S11) : Z11 - V40 - (() => { const q = t - S11 - 1; return V40 * 0.45 * (1 - Math.exp(-q / 0.45)) + 0.9 * q; })();
  const XT = -4.55, Z0 = ZHIT + GAP;                                              // test lane: same start line, same speed, nothing in the way
  const TAU4 = curve([[cut.why3, -0.16], [W('why3', 'thấy') + 0.12, 0], [W('why3', 'một'), 0.34], [W('why3', 'trong'), 0.60], [W('why3', 'mười') + 0.2, 1.0], [W('why4', 'còn'), 1.12], [W('why4', 'mười'), 1.85], [W('why4', 'hẳn'), 1 + V40 / DEC], [cut.swerve1, 2 + V40 / DEC]]);
  const dive = (tau) => 0.016 * ss(tau, 1.0, 1.12) * (1 - ss(tau, 2.72, 2.95)) - 0.004 * Math.sin(Math.PI * seg(tau, 2.8, 3.05));
  const testBike = (t) => { const tau = TAU4(t), d = brakeDist(tau); return { x: XT, z: Z0 + BIKE.L2 - d, a: 0, dist: 200 - Z0 + d, brake: ss(tau, 1.0, 1.04), pitch: -dive(tau), lunge: 25 * dive(tau) > 0 ? 25 * dive(tau) : 0, foot: ss(tau, 2.72, 3.1), headYaw: -0.75 * ss(t, W('why4', 'cánh') - 0.2, W('why4', 'cánh') + 0.6), tau, d }; };
  const camW1a = fit(16, 16, 38, [...bk({ x: BIKE.x, z: 32 }), ...carPts], [200, 700, 860, 1300]), camW1b = fit(20, 44, 38, [...bk({ x: BIKE.x, z: 21 }), ...carPts], [170, 620, 900, 1430]);
  const camW2 = fit(40, 32, 38, [[BIKE.x - 0.6, 0, Z11], [BIKE.x - 0.6, 0, Z11 - 11.1], ...bk({ x: BIKE.x, z: Z11 - 10.2 })], [250, 640, 860, 1400]);
  const camW3 = fit(26, 46, 38, [[XT - 0.9, 0, Z0 + 1.6], [XT - 0.9, 0, Z0 - 11.1], [-1.0, 1.4, 0], [XT, 1.6, Z0 + 1]], [190, 720, 880, 1420]), camW4 = fit(24, 50, 38, [[XT - 0.9, 0, Z0 + 1.4], [XT - 0.9, 0, Z0 - 21.4], [-1.0, 1.4, 0]], [240, 600, 850, 1430]);
  const mixCam = (a, b, u) => ({ pos: V.mix(a.pos, b.pos, u), tgt: V.mix(a.tgt, b.tgt, u), fov: lerp(a.fov, b.fov, u) });
  const shiftZ = (c, dz, dx = 0) => ({ ...c, pos: V.add(c.pos, [dx, 0, dz]), tgt: V.add(c.tgt, [dx, 0, dz]) });

  // ---- swerve: steering on "đánh lái", down on "ngã", second car on "một chiếc xe khác"
  const TAU5 = curve([[cut.swerve1, 0.70], [W('swerve1', 'đánh'), 1.0], [W('swerve1', 'người'), 1.75], [W('swerve1', 'ngã'), 2.5], [W('swerve1', 'giữa'), 2.84], [W('swerve1', 'ngay'), 3.2], [46.9, 4.1], [cut.blind1, 4.45]]);
  const sw0 = swerve(2.66), camS = fit(156, 12, 36, [...boxPts(sw0.bike.x - 1.2, sw0.bike.x + 0.3, 0, 0.8, sw0.bike.z - 0.9, sw0.bike.z + 0.6), ...boxPts(sw0.car2.x - 0.85, sw0.car2.x + 0.85, 0, 1.45, sw0.car2.z - 2.2, sw0.car2.z)], [30, 600, 1040, 1480]);

  const swPts = (s, r = 1) => [...boxPts(s.bike.x - 1.3, s.bike.x + 0.35, 0, 0.8 + 0.8 * (1 - r), s.bike.z - 0.9, s.bike.z + 0.9 + 1.7 * r), ...boxPts(s.car2.x - 0.85, s.car2.x + 0.85, 0, 1.45, s.car2.z - 2.2, s.car2.z + 1.2)], sw1 = swerve(4.4), camS1 = fit(166, 19, 36, swPts(sw1), [90, 640, 940, 1440]);
  // ---- cabin: one camera for the wrong hand (blind1) and the right hand (reach1), from the passenger's side, roof lifted off
  const camCab = fit(286, 40, 38, [[-0.38, 1.37, 0.28], [-0.38, 1.37, 0.0], [-0.76, 0.76, -0.50], [-0.37, 1.06, -0.52], [-0.38, 0.72, 0.0]].map(carW), [130, 560, 930, 1400]);
  const cab = (t, a, b) => push(camCab, ss(t, a, b), 0.07);
  const ZB1 = curve([[cut.blind2, 15.5], [57.6, 9.6], [W('blind2', 'xe') - 0.05, 8.4], [W('blind2', 'nằm'), 1.3], [cut.reach1, 0.35]]), CUTB = W('blind2', 'xe') - 0.08;
  const camB2 = fit(40, 44, 40, [...carPts, [-2.7, 0, 9.0], [-5.2, 0, 5.6]], [150, 600, 900, 1420]);

  // ---- far hand
  const farReach = (t) => ss(t, 63.45, 65.0), T2 = { to: 68.2, on: 70.45, turn: W('reach2', 'vai') - 0.15, mir: W('reach2', 'nhìn') - 0.35, back: W('reach2', 'nhìn', 1) + 0.05 };
  const drvR2 = (t) => { const k = lerp(0.28, 1, ss(t, T2.turn, T2.turn + 1.0)), m = ss(t, T2.turn + 0.1, T2.mir + 0.1), b = ss(t, T2.back, T2.back + 0.75); return driver({ farHand: ss(t, T2.to, T2.on), k: k * ss(t, T2.to, T2.turn + 0.2), yaw: lerp(lerp(0, 40, m), 116, b), headPitch: lerp(-0.17 * m, 0, b), eyeYaw: lerp(0.10 * m, 0.32, b), eyePitch: -0.05 * m * (1 - b) }); };
  const camR2 = { pos: [-3.25, 1.50, -2.15], tgt: [-1.72, 1.03, -0.22], fov: 34 };
  const ZB3 = curve([[cut.reach3, 16], [W('reach3', 'hiện'), 11.2], [W('reach3', 'mắt'), 7.4], [W('reach3', 'giữ'), 5.2], [W('reach3', 'chờ'), 2.2], [cut.reach4, -4.2]]);
  const lookAtBike = (z) => clamp(180 - Math.atan2(0.0 + CAR.x - 0.37 - BIKE.x, z - 0.05) / DEG, 60, 122);
  const T4 = { crack: W('reach4', 'mở') + 0.05, look: W('reach4', 'nhìn') - 0.1, wide: W('reach4', 'mở', 1) - 0.05, step: W('reach4', 'bước') - 0.15 };
  const TH4 = (t) => (12 * ss(t, T4.crack, T4.crack + 0.7) + 48 * ss(t, T4.wide, T4.wide + 1.0)) * DEG;
  const drvR4 = (t) => { const th = TH4(t), rel = ss(t, T4.wide - 0.02, T4.wide + 0.85), l2 = ss(t, T4.look, T4.look + 0.55), away = ss(t, 79.5, 80.3) * (1 - l2), st = ss(t, T4.step, T4.step + 0.75); return driver({ th, farHand: 1 - rel, k: 1 - 0.35 * rel, yaw: lerp(116, 84, away) - 30 * ss(t, T4.wide + 0.3, T4.wide + 1), eyeYaw: 0.3, foot: [V.add(V.mix([-0.49, 0.40, -0.78], [-1.06, 0.13, -0.40], st), [0, 0.06 * Math.sin(Math.PI * st), 0.05 * Math.sin(Math.PI * st)]), [-0.27, 0.40, -0.80]] }); };
  const TP = { on: W('pass1', 'làm') + 0.35 }, ZB6 = curve([[cut.pass1, 15], [W('pass1', 'vì'), 6.5], [cut.rider1, -2.5]]);
  const camP = fit(196, 42, 38, [[-0.38, 1.34, 1.05], [-0.38, 1.34, 0.82], [-0.74, 0.80, 0.46], [-0.12, 0.80, 0.9], [-0.38, 0.62, 0.50]].map(carW), [130, 510, 930, 1430]);
  const ZB7 = curve([[cut.rider1, 47], [W('rider1', 'giảm'), 25.5], [W('rider1', 'mét'), 14.6], [W('rider1', 'xe', 2), 8.6], [cut.end, 0.4]]), XB7 = (t) => SIDE - 1.15 - BIKE.bar - 0.38 * ss(t, W('rider1', 'cẩn') - 0.15, W('rider1', 'nữa') + 0.1);
  // end: close on the driver → back and forward along the car, so the rider is seen coming, passing > 1 m away and riding on → in again as the door opens
  const mixC = (a, b, u) => ({ ...a, pos: V.mix(a.pos, b.pos, u), tgt: V.mix(a.tgt, b.tgt, u), fov: lerp(a.fov, b.fov, u) });
  const endCam = (t) => mixC(mixC(push(camE, ss(t, cut.end, cut.end + 4), 0.05), { pos: [-4.75, 1.15, -4.0], tgt: [-2.55, 1.02, 0], fov: 57 }, ss(t, 99.9, 102.7)), { pos: [-4.15, 1.2, -3.0], tgt: [-2.0, 0.92, -0.2], fov: 45 }, ss(t, 104.1, DUR + 0.3));
  const ZB8 = curve([[cut.end, 31], [102.4, 4], [104.0, -4.6], [DUR, -24]]), XB8 = SIDE - 1.2 - BIKE.bar;
  const TE = { far: W('end', 'tay') - 0.1, on: W('end', 'để') + 0.35, look: W('end', 'ngoái') - 0.1, crack: 104.8, wide: 105.6 };
  const zb = (z, x = BIKE.x, o = {}) => ({ x, z, a: 0, dist: 200 - z, ...o });

  // ------------------------------------------------------------------ SHOTS (hard cuts). at(t) → state
  const SHOTS = [
    { id: 'move', t0: 0, at: (t) => { const s = approach(t), z = carIn(t); return { ...s, drv: drvOpen(t, s.th), pull: PULL(t), carZ: z, lamp: 1 - ss(t, 3.45, 3.75), carBrake: ss(t, 0.1, 0.3) * (1 - ss(t, 3.45, 3.75)), cam: (() => { const c = spline(MOVE.map(([a, ...r]) => [a / 12.6, ...r]), t / 12.6); return { ...c }; })() }; } },
    { id: 'hit1', t0: T.hitCut, at: (t) => { const s = approach(t); return { ...s, pull: PULL(t), drv: drvOpen(t, s.th), cam: shake(t, push(camHit1, seg(t, T.hitCut, T.hit2), 0.10)) }; } },
    { id: 'hit2', t0: T.hit2, at: (t) => { const s = approach(t); return { ...s, drv: drvOpen(t, s.th), cam: shake(t, push(camHit2, seg(t, T.hit2, T.whyCut), 0.07)) }; } },
    { id: 'why1', t0: T.whyCut, at: (t) => ({ noFar: 1, bike: ride(ZF2(t)), drv: driver({ nearHand: 0 }), cam: mixCam(camW1a, camW1b, ss(t, 16.1, 20.3)) }) },
    { id: 'why2', t0: cut.why2, at: (t) => { const zf = ZF3(t), q = (zf - Z11 + 5) / 2, off = 2 * Math.log(1 + Math.exp(q)); return { noFar: 1, bike: ride(zf), drv: driver({}), strips: [{ z0: Z11, z1: Z11 - clamp(t - S11, 0, 1) * V40, x: BIKE.x, col: 'Y', a: ss(t, S11, S11 + 0.12) }], cam: shiftZ(push(camW2, seg(t, cut.why2, cut.why3), 0.05), off) }; } },
    { id: 'why3', t0: cut.why3, at: (t) => { const b = testBike(t), u = ss(t, 32.2, 35.4); return { noFar: 1, bike: b, th: swing(b.tau), drv: driver({ nearHand: 0, restL: nearPush, restLk: ss(swing(b.tau) / DEG, 4, 25) }), doorLine: { x0: SIDE - 0.95, x1: XT - 0.7, a: ss(t, 25.6, 26.4) },
      strips: [{ z0: Z0, z1: Z0 - Math.min(Math.max(b.d, 0), V40), x: XT, col: 'Y', a: ss(b.tau, 0, 0.03) }, { z0: Z0 - V40, z1: Z0 - Math.max(b.d, V40), x: XT, col: 'R', a: ss(b.tau, 1.0, 1.03) }], cam: push(mixCam(push(camW3, seg(t, cut.why3, 32.2) + 0.5 * (1 - (1 - seg(t, 32.2, 35.4)) ** 2) * 0.44 - 1, 0.13), camW4, u), seg(t, 35, 41.4), 0.035) }; } },
    { id: 'swerve1', t0: cut.swerve1, at: (t) => { const s = swerve(TAU5(t)), dz = s.bike.z - sw0.bike.z; return { noFar: 1, ...s, bike: { ...s.bike, dist: 200 - s.bike.z }, car2: { ...s.car2, brake: 0, lamp: 0 }, drv: driver({ restL: nearPush, restLk: 1 }), cam: push(mixCam(shiftZ(camS, dz * 0.92, 0.72 * (s.bike.x - sw0.bike.x)), shiftZ(camS1, s.bike.z - sw1.bike.z, s.bike.x - sw1.bike.x), ss(t, 43.2, 46.2)), seg(t, 46, 48.3), 0.05) }; } },
    { id: 'blind1', t0: cut.blind1, at: (t) => ({ bike: null, cut: 1, gaze: 0.8 * fade(t, W('blind1', 'mặt') - 0.1, cut.blind2 + 0.2, 0.5, 0.2), glow: ss(t, 52.5, 52.9) * (1 - ss(t, 53.6, 54.0)), drv: driver({ nearHand: ss(t, 51.1, 52.6), yaw: 0, headPitch: 0.03 + 0.012 * Math.sin(t * 1.3) }), cam: cab(t, cut.blind1, cut.blind2) }) },
    { id: 'blind2', t0: cut.blind2, at: (t) => ({ eye: 1, bike: zb(ZB1(t)), drv: driver({}), cam: { pos: eyeW, tgt: carW(V.add(MIR.c, [-0.005, 0.005, 0])), fov: lerp(31, 27.5, seg(t, cut.blind2, CUTB)) } }) },
    { id: 'blind2b', t0: CUTB, at: (t) => ({ noFar: 1, bike: zb(ZB1(t)), drv: driver({ nearHand: 0 }), field: ss(t, CUTB + 0.05, CUTB + 0.5), blind: ss(t, W('blind2', 'nằm') - 0.3, W('blind2', 'nằm') + 0.3), cam: push(camB2, seg(t, CUTB, cut.reach1), 0.07) }) },
    { id: 'reach1', t0: cut.reach1, at: (t) => { const f = farReach(t); return { bike: null, cut: 1, glow: ss(t, 65.2, 65.6) * (1 - ss(t, 66.4, 66.8)) + ss(t, 67.2, 67.5) * (1 - ss(t, 68.3, 68.6)), drv: driver({ farHand: f, k: 0.72 * ss(t, 63.9, 65.4), yaw: 36 * ss(t, 64.1, 65.6) }), cam: cab(t, cut.reach1, cut.reach2) }; } },
    { id: 'reach2', t0: cut.reach2, at: (t) => ({ bike: null, drv: drvR2(t), cam: push(camR2, ss(t, 71.0, cut.reach3), 0.10) }) },
    { id: 'reach3', t0: cut.reach3, at: (t) => { const z = ZB3(t); return { bike: zb(z), drv: driver({ farHand: 1, k: 1, yaw: lerp(116, 64, ss(t, 77.95, 78.95)), eyeYaw: 0.3 }), cam: { pos: V.mix([-2.16, 1.62, -4.3], [-2.14, 1.56, -3.9], seg(t, cut.reach3, cut.reach4)), tgt: [-2.16, 0.98, 0.4], fov: 38 } }; } },
    { id: 'reach4', t0: cut.reach4, at: (t) => ({ bike: null, th: TH4(t), drv: drvR4(t), cam: push(fit4, ss(t, cut.reach4, cut.pass1), 0.06) }) },
    { id: 'pass1', t0: cut.pass1, at: (t) => { const f = ss(t, 85.35, TP.on); return { cut: 1, noFront: 1, glow2: ss(t, TP.on, TP.on + 0.3) * (1 - ss(t, 88.0, 88.4)), bike: zb(ZB6(t)), drv: null, pas: rear({ farHand: f, k: 0.85 * ss(t, 85.5, TP.on + 0.2), yaw: 78 * ss(t, 85.6, TP.on + 0.3) + 8 * ss(t, 87.4, 88.2), eyeYaw: 0.25 * f }), cam: push(camP, seg(t, cut.pass1, cut.rider1), 0.07) }; } },
    { id: 'rider1', t0: cut.rider1, at: (t) => { const z = ZB7(t), x = XB7(t), dx = (XB7(t + 0.02) - XB7(t - 0.02)), dz = ZB7(t - 0.02) - ZB7(t + 0.02), u = ss(t, 94.6, 97.2); return { bike: zb(z, x, { a: Math.atan2(-dx, dz), headYaw: -0.25 * ss(t, 95.4, 96) }), gap: { x0: SIDE, x1: SIDE - 1.15, z, a: ss(t, W('rider1', 'chạy') - 0.1, W('rider1', 'chạy') + 0.4) * (1 - ss(t, 95.3, 95.8)) }, drv: driver({}), cam: { pos: V.mix([-4.55, 2.9, z + 7.4], [-4.0, 2.15, z + 5.6], u), tgt: V.mix([-2.55, 0.55, z - 2.6], [-2.35, 0.85, z - 4.5], u), fov: 38 } }; } },
    // the same ride seen from in front of the car: the driver at the wheel in the ring, the rider coming up behind him and moving further out
    { id: 'rider2', t0: W('rider1', 'thấy') - 0.10, at: (t) => { const z = ZB7(t), x = XB7(t), dx = (XB7(t + 0.02) - XB7(t - 0.02)), dz = ZB7(t - 0.02) - ZB7(t + 0.02); return { bike: zb(z, x, { a: Math.atan2(-dx, dz), headYaw: -0.25 * ss(t, 95.4, 96) }), ringA: fade(t, W('rider1', 'có', 0) - 0.05, cut.end + 0.1, 0.2, 0.15), drv: driver({ yaw: -6 }), cam: push(camRd, seg(t, 95.3, cut.end), 0.06) }; } },
    { id: 'end', t0: cut.end, at: (t) => { const f = ss(t, TE.far, TE.on), l = ss(t, TE.look, TE.look + 0.8), z = ZB8(t), th = (12 * ss(t, TE.crack, TE.crack + 0.7) + 44 * ss(t, TE.wide, TE.wide + 1.2)) * DEG, rel = ss(t, TE.wide - 0.02, TE.wide + 0.95); return { bike: zb(z, XB8), th, drv: driver({ th, farHand: f * (1 - rel), k: Math.max(0.7 * f, l * f) * (1 - 0.35 * rel), yaw: lerp(30 * f, lerp(116, 66, ss(t, 102.7, 104.2)) + 40 * ss(t, 104.7, 105.4), l), eyeYaw: 0.3 * l }), cam: endCam(t) }; } },
  ];
  const camRd = { pos: [-2.6, 1.5, -6.0], tgt: [-2.4, 0.8, 0], fov: 48 };
  const fit4 = fit(80, 13, 32, [...boxPts(-2.1, -1.25, 0.15, 1.44, -0.95, 0.40)], [60, 510, 1010, 1440]), camE = fit(122, 5, 36, [...boxPts(-2.0, -1.25, 0.12, 1.46, -0.95, 0.40)], [60, 540, 1010, 1500]);
  SHOTS.forEach((s, i) => { s.t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t0 : DUR; s.dur = s.t1 - s.t0; });
  const CUTS = SHOTS.slice(1).map((s) => s.t0);
  // ------------------------------------------------------------------ TITLES: [from, to, title, sub, sub from, mark, note]. Texts fade, the shot below may cut
  const TITLES = [
    [0.5, W('hook1', 'chuẩn') - 0.1, 'Mở cửa ô tô', 'Vừa đỗ sát lề đường', W('hook1', 'đỗ') - 0.1],
    [W('hook2', 'phía') + 0.1, 11.3, 'Phía sau có xe máy', 'Chỉ còn một giây nữa', W('hook2', 'chỉ') - 0.3],
    [W('hit1', 'bật') + 0.05, T.whyCut - 0.05, 'Cửa bật ra', 'Không kịp phanh, không kịp tránh', W('hit1', 'không') - 0.1, 0, 'Minh hoạ'],
    [16.05, cut.why2 - 0.05, 'Vì sao không kịp?', 'Xem lại, nhìn từ trên cao', W('why1', 'quay') - 0.1],
    [W('why2', 'bốn') - 0.2, cut.why3 - 0.05, '40 km/h', 'Mỗi giây đi được ≈ 11 mét', W('why2', 'mỗi') - 0.1],
    [cut.why3 + 0.2, W('why4', 'sau') + 0.3, 'Một giây phản xạ', 'Minh hoạ trên làn trống bên cạnh', cut.why3 + 0.5, 0, 'Quay chậm'],
    [W('why4', 'còn') - 0.1, W('why4', 'cần') - 0.05, 'Rồi mới phanh', 'Thêm ≈ 10 mét nữa mới dừng', W('why4', 'thêm') - 0.1],
    [W('why4', 'cần') + 0.2, cut.swerve1 - 0.05, 'Cần hơn 20 mét', 'Cánh cửa chỉ cách 8 mét', W('why4', 'cánh')],
    [cut.swerve1 + 0.15, cut.blind1 - 0.05, 'Đánh lái để tránh?', 'Có thể ngã trước đầu xe khác', W('swerve1', 'ngã') - 0.1, 0, 'Minh hoạ'],
    [cut.blind1 + 0.15, W('blind1', 'khi') + 0.15, 'Vì sao không thấy?', '', 0],
    [W('blind1', 'mở') - 0.2, cut.blind2 - 0.05, 'Mở bằng tay gần cửa', 'Mặt vẫn hướng về phía trước', W('blind1', 'cửa', 1), 'x'],
    [cut.blind2 + 0.15, CUTB - 0.05, 'Gương không thấy hết', 'Chỉ một phần con đường phía sau', W('blind2', 'chỉ')],
    [CUTB + 0.2, cut.reach1 - 0.05, 'Vùng khuất của gương', 'Minh hoạ: xe máy đã sát bên cửa', W('blind2', 'sát')],
    [W('reach1', 'hãy') - 0.1, cut.reach2 - 0.05, 'Dùng tay xa cửa', 'Ngồi bên trái: dùng tay phải', W('reach1', 'người'), 'v'],
    [W('reach2', 'vai') - 0.1, cut.reach3 - 0.05, 'Vai và đầu xoay theo', 'Nhìn gương, rồi nhìn ra phía sau', W('reach2', 'nhìn') - 0.1, 'v'],
    [W('reach3', 'hiện') - 0.1, cut.reach4 - 0.05, 'Thấy xe: giữ cửa lại', 'Chờ xe đi qua', W('reach3', 'giữ'), 'v'],
    [W('reach4', 'mở') - 0.1, cut.pass1 - 0.05, 'Mở hé, nhìn lại', 'Đường trống rồi mới mở rộng', W('reach4', 'nữa'), 'v'],
    [cut.pass1 + 0.2, cut.rider1 - 0.05, 'Ghế sau cũng vậy', 'Tay xa cửa, nhìn ra phía sau', W('pass1', 'làm') - 0.1, 'v'],
    [W('rider1', 'xe') - 0.1, cut.end - 0.05, 'Đi xe máy qua ô tô đỗ', 'Giảm tốc, cách cửa hơn 1 mét', W('rider1', 'giảm') - 0.1, 'v'],
    [cut.end + 0.25, DUR + 1, 'Tay xa, ngoái nhìn', 'Chỉ mất hai giây', W('end', 'chỉ'), 'v'],
  ].map((q) => { const [a, b, , sub, t] = q, need = 0.8 + 0.3 * (sub ? sub.replace('≈ ', '').split(' ').length : 0), r = [...q]; if (sub && b - t < need) r[4] = Math.max(a + 0.3, t - 0.6, b - need); return r; });      // a short subtitle comes up to 0.6 s ahead of its word so that it can be read
  const shotAt = (t) => { let q = SHOTS[0]; for (const s of SHOTS) if (t >= s.t0 - 1e-6) q = s; return q; };
  const raw = (s, t) => ({ th: 0, ...s.at(t) });
  function state(t) {
    const s = shotAt(t), u = clamp((t - s.t0) / s.dur), st = raw(s, t), h = 0.01, a = raw(s, t - h), b = raw(s, t + h);
    if (st.bike) st.bike = { ...st.bike, v: Math.max(0, (b.bike.dist - a.bike.dist) / (2 * h)) }; if (st.car2) st.car2 = { ...st.car2, v: Math.max(0, (a.car2.z - b.car2.z) / (2 * h)) };      // speed as seen on film: decides spokes or blurred disc
    return { t, shot: s, u, ...st, hit: t < T.hit ? 0 : sm(seg(t, T.hit, T.hit + 0.07)) * (1 - sm(seg(t, T.hit + 0.12, T.hit + 0.85))), dip: Math.max(0, 1 - Math.abs(t - T.whyCut) / 0.2), cam: { up: [0, 1, 0], vp: [0, 0, 1080, 1920], ...st.cam } };
  }

  G.MC = { DEG, clamp, lerp, seg, sm, V, ROAD, CAR, SIDE, DOOR, DOOR2, BIKE, V40, REACT, BRAKE, DEC, GAP, ZHIT, THIT, PUSH, SW, doorPt, doorDir, doorOut, doorFace, wheelX, carW, swing, crash, brakeDist, swerve,
    WG, dent, EYE, MIR, MF, mirrorFrame, eyeImage, inMirror, seesPt, bikeSeen, lostZ, LOST, groundStrip, ARM, GRIP, WHEEL, fit, sitter, driver, rear, project, SHOTS, DUR, CUTS, TITLES, T, TE, T2, T4, LN, W, Z0, Z11, S11, XT, CUTB, cut, curve, fade, ss, testBike, shotAt, state, eyeW, handW, HIP, HIP2 };
})(typeof window !== 'undefined' ? window : globalThis);
