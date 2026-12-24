// Shared clock for "Vượt xe ở chỗ khuất" (picture + overlay + sound + layout check). Pure functions of t (s), no randomness.
// World (Three.js, metres): Y up. Vietnam drives on the right. Models face −z (forward), +x = right.
//
// ROAD A (hilly provincial road, 2 lanes × 3,5 m, research §4): centreline arc length s.
//   s < 0      straight 1, heading −Z along x = 0 (s = −z)
//   0…LC       LEFT curve, radius R = 60 m (centre C = (−60, 0)), 90° → LC = 94,25 m. Inside of the curve (left) = a cut hillside
//              with trees: its foot is the circle r = HILL_R0 around C, so it hides the oncoming lane round the bend.
//   s > LC     straight 2, heading −X.
//   lateral offset d: + = right of the centreline (own lane centre d = +1,75), − = oncoming lane (d = −1,75).
//   centre line: dashed yellow (vạch 1.1) on the straights, solid yellow (vạch 1.2) from s = −150 to s = 150 (curve + 55 m after),
//   sign P.125 (cấm vượt) + W.201a (chỗ ngoặt vòng trái) at s = −30 (right side); DP.133 (hết cấm vượt) at s = 150.
// ROAD B (river bridge with a hump, research §5): straight along −Z at x = XB, coordinate u = −z (u grows forward, crest at u = 0).
//   profile: grades ±6 %, crest vertical curve Rv = 300 m (L = 36 m), crest height 5,0 m above the plain; deck over the river |u| < 26.
(function (G) {
  const S = [0, 7, 18, 27.5, 42, 50, 70, 76];
  const NS = 7, DUR = S[NS];
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const KMH = 1 / 3.6;

  // ---------------- vehicles (research §6): small cab-over truck ≈ 5,9 × 1,9 × 2,9 m (tarp), sedan 4,43 × 1,73 × 1,475 m, underbone bike 1,92 m
  const VEH = { truckL: 5.9, truckW: 1.95, truckH: 2.9, carL: 4.43, carW: 1.73, bikeL: 1.92, eye: 1.52 };

  // ---------------- ROAD A geometry ----------------
  const RA = { R: 60, LC: 60 * Math.PI / 2, C: [-60, 0], HILL_R0: 53.0, solid: [-150, 150], signA: -30, signEnd: 150 };
  function PA(s) {
    if (s < 0) return { x: 0, z: -s, fx: 0, fz: -1 };
    if (s <= RA.LC) { const f = s / RA.R; return { x: -RA.R + RA.R * Math.cos(f), z: -RA.R * Math.sin(f), fx: -Math.sin(f), fz: -Math.cos(f) }; }
    return { x: -RA.R - (s - RA.LC), z: -RA.R, fx: -1, fz: 0 };
  }
  // world point at (s, d), heading a (rotation.y of a model whose forward is −z)
  function WA(s, d) { const p = PA(s); return { x: p.x - p.fz * d, z: p.z + p.fx * d, a: Math.atan2(-p.fx, -p.fz), fx: p.fx, fz: p.fz }; }

  // ---------------- ROAD B geometry ----------------
  const RB = { XB: 1500, g: 0.06, Rv: 300, H: 5.0, deck: 26 };
  RB.Lh = RB.g * RB.Rv / 1;          // half-length of the vertical curve: 18 m
  RB.u0 = RB.Lh + (RB.H - RB.Lh * RB.Lh / (2 * RB.Rv)) / RB.g;   // foot of the ramps ≈ 92,3 m
  function yB(u) {
    const a = Math.abs(u);
    if (a <= RB.Lh) return RB.H - a * a / (2 * RB.Rv);
    if (a <= RB.u0) return RB.H - RB.Lh * RB.Lh / (2 * RB.Rv) - RB.g * (a - RB.Lh);
    return 0;
  }
  function WB(u, d) { return { x: RB.XB + d, z: -u, y: yB(u), a: 0 }; }

  // ---------------- piecewise motion helpers ----------------
  // motion profile: list of phases [t0, accel]; starting position p0 and speed v0 at time T0; speed clamped to [vmin, vmax]
  function prof(T0, p0, v0, phases, vmax = 99, vmin = 0) {
    // tabulated integration (dt 2 ms) of piecewise-constant acceleration, speed clamped to [vmin, vmax]
    const dt = 0.002, N = 30000, P = new Float64Array(N + 1), V = new Float64Array(N + 1); let p = p0, v = v0;
    const acc = (t) => { let a = 0; for (const [ta, ac] of phases) if (t >= ta) a = ac; return a; };
    P[0] = p; V[0] = v;
    for (let i = 1; i <= N; i++) { const t = T0 + (i - 0.5) * dt, a = acc(t); let v1 = Math.min(vmax, Math.max(vmin, v + a * dt)); p += 0.5 * (v + v1) * dt; v = v1; P[i] = p; V[i] = v; }
    return (q) => {
      if (q <= T0) return { p: p0 + v0 * (q - T0), v: v0 };
      const f = (q - T0) / dt; if (f >= N) return { p: P[N] + V[N] * (q - T0 - N * dt), v: V[N] };
      const i = Math.floor(f), w = f - i; return { p: P[i] + (P[i + 1] - P[i]) * w, v: V[i] + (V[i + 1] - V[i]) * w };
    };
  }
  const smoothD = (w, w0, dur, d0, d1) => lerp(d0, d1, sm(seg(w, w0, w0 + dur)));
  const dSlope = (w, w0, dur, d0, d1) => { const u = seg(w, w0, w0 + dur); return u <= 0 || u >= 1 ? 0 : (d1 - d0) * 6 * u * (1 - u) / dur; };

  // =====================================================================================================================
  //  RUN 1 (scenes 1–3, road A): one continuous world clock w(t). Real time, then slowed to ×0,05 while the camera cranes up
  //  (scene 2), back to real time for the overtake; frozen at the moment of contact.
  // =====================================================================================================================
  const R1 = { slowA: [7.0, 8.2], slowB: [16.6, 18.0], lo: 0.05 };
  function w1raw(t) {
    // ∫ rate dt with smoothstep ramps (∫ sm = u³ − u⁴/2)
    const I = (u) => u * u * u - u * u * u * u / 2;
    const [a0, a1] = R1.slowA, [b0, b1] = R1.slowB, lo = R1.lo;
    if (t <= a0) return t;
    let w = a0;
    if (t <= a1) { const D = a1 - a0, u = (t - a0) / D; return w + D * (u + (lo - 1) * I(u)); }
    w += (a1 - a0) * (1 + (lo - 1) * 0.5);
    if (t <= b0) return w + lo * (t - a1);
    w += lo * (b0 - a1);
    if (t <= b1) { const D = b1 - b0, u = (t - b0) / D; return w + D * (lo * u + (1 - lo) * I(u)); }
    w += (b1 - b0) * (lo + (1 - lo) * 0.5);
    return w + (t - b1);
  }
  const rate1 = (t) => { const e = 1e-3; return (w1raw(t + e) - w1raw(t - e)) / (2 * e); };
  // world events (w)
  const E1 = { blink: 7.4, po: 9.0, poDur: 1.7, bAcc: 1.55, carBrake: 0, bikeBrake: 0, hit: 0, honk: 5.2 };
  const vT1 = 40 * KMH, vC1 = 50 * KMH, vB1max = 50 * KMH;
  const sT0 = -86;                                   // truck centre at w = 0
  const GAP1 = VEH.truckL / 2 + 6.0 + VEH.bikeL / 2;  // bike centre behind truck centre while following (6 m bumper gap — too close)
  const truck1 = (w) => ({ s: sT0 + vT1 * w, v: vT1, d: 1.75 });
  // bike: follows at vT1, accelerates from po at bAcc to 50 km/h, then brakes hard 6,5 m/s² from bikeBrake (set below)
  let bikeP1 = null;
  function mkBike1() { bikeP1 = prof(0, sT0 - GAP1, vT1, [[E1.po, E1.bAcc], [E1.bikeBrake, -6.5]], vB1max, 0); }
  const dBike1 = (w) => smoothD(w, E1.po, E1.poDur, 1.55, -1.15) + 0.25 * sm(seg(w, 3.0, 4.2)) * (1 - sm(seg(w, 5.0, 6.0)));   // peeks left at 3–6 s
  // car: lane −1,75 at 50 km/h toward −s, brakes 7 m/s² from carBrake and edges right (toward d −2,05)
  let carP1 = null, sCarHit = 0;
  const dCar1 = (w) => smoothD(w, E1.carBrake, 0.9, -1.75, -1.95);
  // solve the contact time so the car's front meets the bike's front, the car first visible ≈ 1,8 s before
  function setup1() {
    E1.hit = 12.2; E1.carBrake = E1.hit - 1.05; E1.bikeBrake = E1.hit - 0.75; mkBike1();
    const bHit = bikeP1(E1.hit).p + VEH.bikeL / 2;   // bike front at contact
    sCarHit = bHit + VEH.carL / 2;                    // car centre at contact (car front faces −s)
    // car runs toward −s: position at w = sCarHit + distance it still covers until hit
    const cp = prof(0, 0, vC1, [[E1.carBrake, -7.0]], vC1, 0), dHit = cp(E1.hit).p;
    carP1 = (w) => { const q = cp(Math.min(w, E1.hit)); return { s: sCarHit + (dHit - q.p), v: w < E1.hit ? q.v : 0 }; };
  }
  setup1();
  const W1 = (t) => Math.min(w1raw(t), E1.hit);
  function run1(t) {
    const w = W1(t), frozen = w1raw(t) >= E1.hit;
    const tr = truck1(w), bp = bikeP1(w), cp = carP1(w);
    const db = dBike1(w), ds = (bp.v > 0.1 ? dSlope(w, E1.po, E1.poDur, 1.55, -1.15) / bp.v : 0);
    const pb = WA(bp.p, db), pt = WA(tr.s, tr.d), pc = WA(cp.s, dCar1(w));
    const braking = w > E1.bikeBrake, imp = sm(seg(w, E1.hit - 0.22, E1.hit));   // impact pose: steer away, lean, thrown forward
    return {
      w, frozen,
      truck: { x: pt.x, z: pt.z, y: 0, a: pt.a, v: frozen ? 0 : vT1, dist: tr.s, s: tr.s, d: tr.d },
      bike: { x: pb.x, z: pb.z, y: 0, a: pb.a - Math.atan(ds), v: frozen ? 0 : bp.v, dist: bp.p, s: bp.p, d: db, roll: 0.55 * ds * bp.v * 0.25 + 0.14 * imp, steer: -0.17 * imp, lunge: imp,
        blinkL: w > E1.blink && w < E1.po + E1.poDur + 0.4, brake: braking, headYaw: 0.25 * sm(seg(w, 3.0, 4.2)) * (1 - sm(seg(w, 5.0, 6.0))) + (w > E1.hit - 1.8 ? -0.15 * (1 - imp) : 0), pitch: braking ? -0.025 - 0.01 * imp : 0 },
      car: { x: pc.x, z: pc.z, y: 0, a: pc.a + Math.PI, v: frozen ? 0 : cp.v, dist: -cp.s, s: cp.s, d: dCar1(w), brake: w > E1.carBrake, pitch: w > E1.carBrake ? -0.026 : 0 },
    };
  }

  // ---------------- visibility (top view, 2D): eye → point blocked by the hillside (circle r < HILL_R0 around C) or the truck box
  function segCircle(ax, az, bx, bz, cx, cz, r) {
    const dx = bx - ax, dz = bz - az, fx = ax - cx, fz = az - cz, A = dx * dx + dz * dz, B = 2 * (fx * dx + fz * dz), Cc = fx * fx + fz * fz - r * r;
    const D = B * B - 4 * A * Cc; if (D < 0) return false; const q = Math.sqrt(D), t1 = (-B - q) / (2 * A), t2 = (-B + q) / (2 * A);
    return (t1 > 0 && t1 < 1) || (t2 > 0 && t2 < 1) || (t1 < 0 && t2 > 1);
  }
  function segBox(ax, az, bx, bz, cx, cz, a, hw, hl) {
    // box centred (cx,cz), yaw a, half width hw (local x), half length hl (local z); Liang–Barsky in local frame
    const ca = Math.cos(a), sa = Math.sin(a), toL = (x, z) => { const X = x - cx, Z = z - cz; return [X * ca - Z * sa, X * sa + Z * ca]; };
    const [x0, z0] = toL(ax, az), [x1, z1] = toL(bx, bz); let t0 = 0, t1 = 1; const dx = x1 - x0, dz = z1 - z0;
    const clip = (p, q) => { if (Math.abs(p) < 1e-12) return q >= 0; const r = q / p; if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } return true; };
    return clip(-dx, x0 + hw) && clip(dx, hw - x0) && clip(-dz, z0 + hl) && clip(dz, hl - z0) && t0 <= t1;
  }
  const eyeOf = (b) => { const ca = Math.cos(b.a), sa = Math.sin(b.a); return [b.x - sa * 0.05, b.z - ca * 0.05]; };
  function visibleA(eye, px, pz, truck) {
    if (segCircle(eye[0], eye[1], px, pz, RA.C[0], RA.C[1], RA.HILL_R0)) return false;
    if (truck && segBox(eye[0], eye[1], px, pz, truck.x, truck.z, truck.a, VEH.truckW / 2, VEH.truckL / 2)) return false;
    return true;
  }
  // how far along the oncoming lane (d = −1,75) the rider sees, measured from the point abreast of the eye
  function sightAlongA(r) {
    const e = eyeOf(r.bike); let last = 0;
    for (let k = 1; k <= 400; k++) { const s = r.bike.s + k * 0.5, p = WA(s, -1.75); if (!visibleA(e, p.x, p.z, r.truck)) break; last = k * 0.5; }
    return last;
  }
  function carVisibleA(r) {
    const e = eyeOf(r.bike), c = r.car, ca = Math.cos(c.a), sa = Math.sin(c.a);
    for (const [lx, lz] of [[0, 0], [-0.86, -2.2], [0.86, -2.2], [-0.86, 2.2], [0.86, 2.2]]) { const x = c.x + lx * ca + lz * sa, z = c.z - lx * sa + lz * ca; if (visibleA(e, x, z, r.truck)) return true; }
    return false;
  }
  // first moment (w) the car becomes visible to the rider, and the distance then
  const VIS1 = (() => { let tv = null; for (let t = S[2]; t < S[3]; t += 0.005) { const r = run1(t); if (r.frozen) break; if (carVisibleA(r)) { tv = t; break; } } const r = run1(tv); return { t: tv, w: r.w, gap: (r.car.s - VEH.carL / 2) - (r.bike.s + VEH.bikeL / 2), left: E1.hit - r.w }; })();
  const SIGHT2 = (() => { const r = run1(12.0); return { s: sightAlongA(r), bs: r.bike.s }; })();

  // =====================================================================================================================
  //  RUN 2 (scene 4, road B): world clock w = t − S[3]. Truck climbs at 30 km/h; rider 7 m behind pulls out near the crest; a car
  //  comes over the crest at 50 km/h; rider brakes and ducks back behind the truck; car brakes, swerves right, horn: a near miss.
  // =====================================================================================================================
  const E2 = { po: 5.6, poDur: 1.5, vis: 0, back: 0, backDur: 1.5, carBrake: 0, horn: 0 };
  const vT2 = 30 * KMH, vC2 = 50 * KMH;
  const uT0 = -86.5;
  const truck2 = (w) => ({ u: uT0 + vT2 * w, v: vT2 });
  const GAP2 = VEH.truckL / 2 + 6.5 + VEH.bikeL / 2;
  let bikeP2 = null, carP2 = null, uCar0 = 0, cpB = null;
  const dBike2 = (w) => smoothD(w, E2.po, E2.poDur, 1.55, -1.05) + smoothD(w, E2.back, E2.backDur, 0, 1.55 + 1.05);
  const dCar2 = (w) => smoothD(w, E2.carBrake - 0.1, 0.9, -1.75, -2.3);
  // vehicle on road B with two contact points (wheelbase) → y and pitch from the profile; dir +1 = forward (−Z), −1 = oncoming
  function onB(u, d, dir, wb) { const uf = u + dir * wb / 2, ur = u - dir * wb / 2, yf = yB(uf), yr = yB(ur); return { x: RB.XB + d, z: -u, y: (yf + yr) / 2, pitch: Math.atan2(yf - yr, wb) }; }
  function run2(t) {
    const w = clamp(t - S[3], 0, 99), tr = truck2(w), bp = bikeP2(w), cp = carP2(w);
    const db = dBike2(w), dd = (dBike2(w + 0.01) - dBike2(w - 0.01)) / 0.02, ds = bp.v > 0.1 ? dd / bp.v : 0;
    const T = onB(tr.u, 1.75, 1, 3.36), B = onB(bp.p, db, 1, 1.23), C = onB(cp.u, dCar2(w), -1, 2.55);
    const brk = w > E2.back - 0.1 && w < E2.back + 0.9;
    return {
      w,
      truck: { ...T, a: 0, v: vT2, dist: tr.u, u: tr.u, d: 1.75 },
      bike: { ...B, a: -Math.atan(ds), v: bp.v, dist: bp.p, u: bp.p, d: db, roll: 0.14 * ds * bp.v, blinkL: w > E2.po - 1.4 && w < E2.po + E2.poDur, brake: brk, headYaw: 0, pitch: B.pitch + (brk ? -0.03 : 0) },
      car: { x: C.x, y: C.y, z: C.z, a: Math.PI, pitch: C.pitch + (w > E2.carBrake && w < E2.carBrake + 1.1 ? -0.03 : 0), v: cp.v, dist: -cp.u, u: cp.u, d: dCar2(w), brake: w > E2.carBrake && w < E2.carBrake + 1.6 },
    };
  }
  function setup2(uc0) {
    uCar0 = uc0;
    bikeP2 = prof(0, uT0 - GAP2, vT2, [[E2.po, 1.0], [E2.back - 0.1, -6.5], [E2.back + 0.9, 0.0]], 45 * KMH, vT2 - 3.2);
    cpB = prof(0, 0, vC2, [[E2.carBrake, -6.0], [E2.carBrake + 0.9, 0]], vC2, 8);
    carP2 = (w) => { const q = cpB(w); return { u: uCar0 - q.p, v: q.v }; };
  }
  // sight over the crest: line from the rider's eye (1,5 m) to a point 1,3 m above the road (car roof) must stay above the road
  function seesB(ue, de, ut, ht = 1.3, he = VEH.eye) {
    const ye = yB(ue) + he, yt = yB(ut) + ht;
    for (let k = 1; k < 60; k++) { const u = lerp(ue, ut, k / 60); if (lerp(ye, yt, k / 60) < yB(u) + 0.05) return false; }
    return true;
  }
  function sightB(ue) { let last = 0; for (let k = 1; k < 400; k++) { const u = ue + k * 0.5; if (!seesB(ue, 0, u)) break; last = k * 0.5; } return last; }
  const SIGHTB_MIN = (() => { let m = 1e9, um = 0; for (let u = -60; u <= 0; u += 0.5) { const s = sightB(u); if (s < m) { m = s; um = u; } } return { s: m, u: um }; })();
  const visB = (r) => { const e = [r.bike.x, r.bike.z]; if (!seesB(r.bike.u, 0, r.car.u, 1.3)) return false;
    for (const lx of [-0.86, 0.86]) { const x = r.car.x + lx, z = r.car.z; if (!segBox(e[0], e[1], x, z, r.truck.x, r.truck.z, 0, VEH.truckW / 2, VEH.truckL / 2)) return true; } return false; };
  const firstVisB = () => { for (let t = S[3] + 4; t < S[4]; t += 0.005) { const r = run2(t); if (visB(r)) return { t, w: t - S[3], gap: r.car.u - r.bike.u }; } return { t: null, w: 99, gap: 0 }; };
  // place the car so the rider first sees it over the crest at w = 7,9 (after he has pulled out); he reacts 0,8 s later
  E2.back = 99; E2.carBrake = 99; setup2(0);
  { let lo = 40, hi = 300; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; setup2(m); if (firstVisB().w < 7.9) lo = m; else hi = m; } setup2((lo + hi) / 2); }
  const VIS2 = firstVisB();
  E2.horn = VIS2.w + 0.4; E2.carBrake = VIS2.w + 0.95; E2.back = VIS2.w + 1.05; setup2(uCar0);
  const SIGHTB = (() => { const r = run2(S[3] + 7.0); return { s: sightB(r.bike.u), u: r.bike.u }; })();   // from the rider when the side view explains it


  // =====================================================================================================================
  //  RUN 3 (scenes 5–6, road A after the curve): the right way. w = t − S[4] + W3OFF. Truck 40 km/h; rider keeps ≈ 20 m;
  //  waits through the solid line; an oncoming car passes; road clear; indicator + mirror; pull out; overtake at ≤ 60 km/h; return.
  // =====================================================================================================================
  const E3 = { blinkOn: 0, mirror: 0, po: 0, poDur: 1.6, back: 0, backDur: 1.6, blinkR: 0 };
  const vT3 = 40 * KMH, vB3max = 58 * KMH;
  const sT30 = 52;                                     // truck centre at t = S[4]
  const GAP3 = VEH.truckL / 2 + 20 + VEH.bikeL / 2;    // ≈ 20 m between truck tail and bike front
  const truck3 = (t) => ({ s: sT30 + vT3 * (t - S[4]), v: vT3 });
  let bikeP3 = null;
  // oncoming car (scenes 5–6, 55 km/h): passes the rider at ≈ t 59, then the road is clear
  const car3 = (t) => ({ s: 400 - 15.3 * (t - S[4]), v: 15.3 });
  function setup3() {
    E3.close = S[4] + 13.2;                                   // closes the gap to ≈ 10 m after the oncoming car has passed, as the line turns dashed
    E3.blinkOn = S[4] + 15.4; E3.mirror = S[4] + 15.8; E3.po = S[4] + 16.7; E3.back = 0; E3.blinkR = 0;
    // closes from 20 m to ≈ 9 m behind: +0,9 m/s² for 1,8 s, −0,9 for 1,8 s; then accelerate 1,5 m/s² from po to 58 km/h
    bikeP3 = prof(S[4], sT30 - GAP3, vT3, [[E3.close, 0.9], [E3.close + 1.8, -0.9], [E3.close + 3.6, 0], [E3.po, 1.5]], vB3max, vT3);
    // return when the bike's rear is ≥ 9 m ahead of the truck's front
    for (let t = E3.po; t < S[6]; t += 0.01) { if (bikeP3(t).p - VEH.bikeL / 2 > truck3(t).s + VEH.truckL / 2 + 8.0) { E3.back = t; break; } }
    E3.blinkR = E3.back - 0.9;
  }
  setup3();
  const dBike3 = (t) => smoothD(t, E3.po, E3.poDur, 1.55, -1.6) + smoothD(t, E3.back, E3.backDur, 0, 1.55 + 1.6);
  function run3(t) {
    const tr = truck3(t), bp = bikeP3(t), c = car3(t), db = dBike3(t), dd = (dBike3(t + 0.01) - dBike3(t - 0.01)) / 0.02, ds = bp.v > 0.1 ? dd / bp.v : 0;
    const pt = WA(tr.s, 1.75), pb = WA(bp.p, db), pc = WA(c.s, -1.75);
    return {
      truck: { x: pt.x, z: pt.z, y: 0, a: pt.a, v: vT3, dist: tr.s, s: tr.s, d: 1.75 },
      bike: { x: pb.x, z: pb.z, y: 0, a: pb.a - Math.atan(ds), v: bp.v, dist: bp.p, s: bp.p, d: db, roll: 0.14 * ds * bp.v,
        blinkL: t > E3.blinkOn && t < E3.po + E3.poDur, blinkR: t > E3.blinkR && t < E3.back + E3.backDur, brake: false,
        headYaw: 0.55 * sm(seg(t, E3.mirror, E3.mirror + 0.3)) * (1 - sm(seg(t, E3.mirror + 0.6, E3.mirror + 0.9))) - 0.5 * sm(seg(t, E3.back - 0.6, E3.back - 0.3)) * (1 - sm(seg(t, E3.back, E3.back + 0.3))), pitch: 0 },
      car: { x: pc.x, z: pc.z, y: 0, a: pc.a + Math.PI, v: c.v, dist: -c.s, s: c.s, d: -1.75, brake: false, pitch: 0 },
    };
  }
  // overtaking-sight demonstration: how much clear road the rider needs (research §3: TCVN 4054:2005 passing sight ≈ 350 m at 60 km/h)
  const PASS = { need: 350 };

  // ---------------- one state per t ----------------
  function state(t) {
    const sc = scene(t);
    if (sc <= 3) return { road: 'A', ...run1(t) };
    if (sc === 4) return { road: 'B', ...run2(t) };
    return { road: 'A', ...run3(t) };
  }

  // =====================================================================================================================
  //  CAMERA: keyframes [t, pos, tgt, fov] in the BIKE FRAME (origin on the road under the bike, axes from the ROAD heading at the
  //  bike, so lane changes don't swing the camera), joined by a cubic Hermite spline in time (Catmull-Rom tangents, zero velocity
  //  at both ends of each take). Takes: scenes 1–3 (one continuous move), 4, 5–7.
  // =====================================================================================================================
  const TAKES = [
    { t0: S[0], t1: S[3], K: [
      [0.0, [-1.6, 0.8, -3.0], [0.1, 1.0, 0.2], 48],              // low, front-left of the rider, looking back at him
      [2.2, [-3.0, 1.0, 0.0], [2.16, 1.6, -0.15], 50],            // side-on from his left
      [3.8, [0.22, 1.86, 3.97], [-0.24, 1.18, -6.23], 52],        // up behind him: rider + truck tail + the road to the bend
      [5.0, [0.3, 1.8, 1.7], [-0.4, 1.45, -22], 54],              // over the shoulder
      [6.6, [-0.02, 1.7, 0.35], [-1.9, -4.8, -20], 70],         // rider's eye, peeking past the truck
      [7.8, [-0.39, 2.89, 3.81], [-0.46, 0.61, -7.68], 60],       // (slow motion) out of his eye, up and back …
      [9.0, [0.38, 4.58, 9.2], [-1.27, -3.13, -30.46], 54],        // … crane up and back …
      [12.6, [28.05, 33.09, 38.78], [-30.18, -3.96, -31.04], 54],  // … to a high three-quarter view of the bend: sight fan, hidden car
      [16.4, [26.67, 28.86, 36.07], [-30.08, -4.07, -31.59], 54],
      [19.8, [2.3, 3.69, 8.19], [-5.23, 0.25, -17.29], 54],        // (real time) swoop down behind the rider as he pulls out
      [21.0, [-0.2, 1.79, 4.18], [-0.64, -0.54, -36.56], 54],      // low chase: the car comes round the bend
      [21.42, [0.11, 1.97, 4.25], [-0.55, 0.91, -4.1], 50],        // contact
      [22.3, [1.6, 2.2, 4.5], [-0.75, 1.0, -1.8], 51],
      [23.2, [3.6, 2.6, 3.6], [-0.6, 1.15, -1.3], 52],             // frozen: orbit out to his right and up …
      [25.2, [6.6, 4.6, 3.3], [-0.8, 1.55, -1.3], 50],            // … three-quarter view from the outside of the bend: front wheel on the car's front corner
      [27.5, [6.75, 4.5, 3.0], [-0.8, 1.55, -1.35], 49],
    ] },
    { t0: S[3], t1: S[4], K: [
      [27.5, [1.05, 7.51, 19.25], [-2.13, -5.81, -65.48], 46],      // behind, up the ramp: rider, truck, the crest
      [31.0, [4.08, 5.63, 22.76], [-4.06, 2.16, -44.09], 40],      // three-quarter rear, telephoto: the crest hides what comes up the other side
      [34.2, [7.08, 12.15, 34.72], [-4.46, -1.36, -46.76], 40],    // rises: sight line over the crest, he pulls out
      [36.4, [-0.19, 2.58, 6.91], [0.66, -2.41, -59.47], 52],      // drops in behind him: the car pops over the crest
      [38.6, [2.01, 1.86, 3.34], [-5.36, 0.68, -7.44], 54],        // low on his right: the car goes by as he ducks back
      [42.0, [-0.02, 2.34, 6.71], [-0.18, 0.02, -23.2], 50],
    ] },
    { t0: S[4], t1: S[7], K: [
      [42, [4.38, 12.01, 25.24], [-4.8, 0.01, -23.27], 48],      // high behind: truck, the kept gap, the rider, solid line
      [46.5, [3.25, 6.77, 17.14], [-4.15, 0.18, -22.28], 48],
      [50, [0.21, 3.61, 11.12], [-0.73, 0.69, -21.22], 50],      // the line turns dashed, end-of-no-overtaking sign
      [54.8, [1.6, 3.0, 7.5], [-0.8, 1.2, -45], 50],               // behind: an oncoming car goes past, then the road is clear
      [57.6, [0.4, 2.1, 1.9], [-2.5, 0.85, -48.22], 52],         // over the shoulder, far down the road; mirror check
      [60.2, [-0.5, 1.25, 4.01], [1.21, 1.82, -15.1], 50],         // low chase on his left as he passes the truck
      [62, [-3.7, 1.5, 2.6], [2.6, 0.95, -2.2], 52],
      [63.2, [-5.6, 1.8, -0.2], [4.6, 0.85, 0.3], 52],
      [64.5, [-7.51, 2.34, -4.02], [9.59, 0.21, 3.95], 50],        // swings out to his left, ahead: rider clear of the truck
      [70, [-1.11, 3.46, -12.39], [0.34, 1.0, 6.81], 50],        // in front: back in his lane, truck behind
      [76, [-1.04, 3.2, -16.67], [0.42, 0.53, 11.62], 50],
    ] },
  ];
  function herm(K, t, k) {
    let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
    const tt = clamp(t, K[0][0], K[K.length - 1][0]), a = K[i], b = K[i + 1], h = b[0] - a[0], u = (tt - a[0]) / h;
    const m = (j) => { if (j <= 0 || j >= K.length - 1) return k === 3 ? 0 : [0, 0, 0]; const p = K[j - 1], q = K[j + 1], dt = q[0] - p[0]; return k === 3 ? (q[3] - p[3]) / dt : q[k].map((v, c) => (v - p[k][c]) / dt); };
    const h00 = 2 * u ** 3 - 3 * u * u + 1, h10 = u ** 3 - 2 * u * u + u, h01 = -2 * u ** 3 + 3 * u * u, h11 = u ** 3 - u * u, ma = m(i), mb = m(i + 1);
    if (k === 3) return h00 * a[3] + h10 * h * ma + h01 * b[3] + h11 * h * mb;
    return a[k].map((v, c) => h00 * v + h10 * h * ma[c] + h01 * b[k][c] + h11 * h * mb[c]);
  }
  // bike frame: origin (x, y, z) on the road, heading a (road heading, not the lane-change yaw)
  function bikeFrame(t, st) {
    const b = st.bike;
    if (st.road === 'B') return { x: b.x, y: b.y, z: b.z, a: 0 };
    const p = WA(b.s, b.d); return { x: p.x, y: 0, z: p.z, a: p.a };
  }
  const toWorld = (F, p) => { const ca = Math.cos(F.a), sa = Math.sin(F.a); return [F.x + p[0] * ca + p[2] * sa, F.y + p[1], F.z - p[0] * sa + p[2] * ca]; };
  // the frame itself is smoothed over ± 0,25 s (box filter of 5 samples) so braking doesn't jerk the camera
  function smoothFrame(t, tk) {
    let x = 0, y = 0, z = 0, sa = 0, ca = 0, n = 0;
    for (const dt of [-0.24, -0.12, 0, 0.12, 0.24]) { const q = clamp(t + dt, tk.t0, tk.t1 - 1e-4), F = bikeFrame(q, state(q)); x += F.x; y += F.y; z += F.z; sa += Math.sin(F.a); ca += Math.cos(F.a); n++; }
    return { x: x / n, y: y / n, z: z / n, a: Math.atan2(sa, ca) };
  }
  const FULL = [0, 0, 1080, 1920];
  function cams(t) {
    const tk = TAKES.find((k) => t >= k.t0 && t < k.t1) || TAKES[TAKES.length - 1];
    const F = smoothFrame(t, tk);
    const pos = toWorld(F, herm(tk.K, t, 1)), tgt = toWorld(F, herm(tk.K, t, 2)), fov = herm(tk.K, t, 3);
    const lp = herm(tk.K, t, 1), eyeD = Math.hypot(lp[0], lp[1] - 1.55, lp[2]), eye = eyeD < 0.95;
    // the rider's head + torso fade out as the camera closes on his eye (1,3 → 0,95 m), gloved hands stay on the grips
    return { main: { pos, tgt, up: [0, 1, 0], fov, vp: FULL }, eye, eyeFade: sm(seg(1.3 - eyeD, 0, 0.35)) };
  }
  // ZOOM INSET (scenes 2 and 4): the hidden car is ≥ 60 m from the rider, so in any shot that also shows the rider it is only
  // ≈ 50–70 px long. A square inset (screen rect [x, y, w, h], CSS px) shows it close up through a second camera set ahead-left
  // of the car (on the road side, away from the hillside), and the ghost pass draws it there as a red silhouette.
  const INSET = { 2: { r: [548, 560, 340, 340], a: () => [T.car2, S[2] - 0.25] }, 4: { r: [636, 996, 290, 290], cap: 'above', a: () => [T.ghost4, T.vis4 - 0.05] } };
  function inset(t) {
    const sc = scene(t), I = INSET[sc]; if (!I) return null;
    const [a0, a1] = I.a(), k = sm(seg(t, a0, a0 + 0.35)) * (1 - sm(seg(t, a1 - 0.3, a1)));
    if (k < 0.04) return null;
    const st = state(t), c = st.car, ca = Math.cos(c.a), sa = Math.sin(c.a), L = (lx, ly, lz) => [c.x + lx * ca + lz * sa, (c.y || 0) + ly, c.z - lx * sa + lz * ca];
    const [x, y, w, h] = I.r, cx = x + w / 2, cy = y + h / 2, rect = [cx - w * k / 2, cy - h * k / 2, w * k, h * k];
    return { k, rect, full: I.r, cap: I.cap || 'below', cam: { pos: L(-5.2, 3.4, -8.6), tgt: L(0.1, 0.45, 0.4), up: [0, 1, 0], fov: 34, vp: rect } };
  }
  function project(c, p) {
    const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos);
    const xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360);
    return [c.vp[0] + c.vp[2] / 2 + xc / zc * k, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc];
  }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

  // ---------------- text timing (scene-relative events in t) ----------------
  const tOfW1 = (w) => { let lo = 0, hi = S[3]; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (w1raw(m) < w) lo = m; else hi = m; } return (lo + hi) / 2; };
  const T = {
    title1: 0.3, hook1: 1.4,
    title2: 7.2, fan2: 9.6, hero2: 12.0, car2: 13.2,
    title3: 18.3, vis3: VIS1.t, sum3: VIS1.t + 0.15, hit3: tOfW1(E1.hit), x3: tOfW1(E1.hit) + 0.2, hold3: tOfW1(E1.hit) + 1.2,
    horn3: tOfW1(E1.carBrake - 0.3), skid3: tOfW1(E1.carBrake + 0.05), poT1: tOfW1(E1.po), honk1: tOfW1(E1.honk), blink1: tOfW1(E1.blink),
    title4: 27.8, line4: 29.6, hero4: 31.2, ghost4: 30.4, po4: S[3] + E2.po, vis4: VIS2.t, horn4: S[3] + E2.horn, brk4: S[3] + E2.back - 0.15, skid4: S[3] + E2.carBrake, x4: S[3] + E2.back + 1.6,
    title5: S[4] + 0.3, gap5: S[4] + 1.6, line5: S[4] + 4.0,
    title6: S[5] + 0.3, car6: S[5] + 3.0, see6: S[5] + 6.6, hero6: S[5] + 6.9, blink6: E3.blinkOn, mirror6: E3.mirror, po6: E3.po, back6: E3.back, ok6: E3.back + 1.4,
    card7: S[6],
  };
  for (let t = S[4]; t < S[6]; t += 0.02) if (bikeP3(t).p >= RA.solid[1]) { T.dash6 = t; break; }

  G.VX = { DUR, S, NS, T, VEH, RA, RB, E1, E2, E3, VIS1, VIS2, SIGHT2, SIGHTB, SIGHTB_MIN, PASS, KMH, clamp, lerp, seg, sm, scene, PA, WA, WB, yB, state, run1, run2, run3,
    w1raw, W1, rate1, sightAlongA, visibleA, eyeOf, carVisibleA, seesB, sightB, cams, project, inset, TAKES, smoothFrame, toWorld, herm, GAP3 };
})(typeof window !== 'undefined' ? window : globalThis);
