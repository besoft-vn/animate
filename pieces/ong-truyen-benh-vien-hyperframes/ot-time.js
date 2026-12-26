// Shared clock of the narrated film about the hospital pneumatic tube system (picture + overlay + sound + checks read this file).
// Pure functions of t (s). Every event sits on a word of the approved voice (ot-lines.js → OTL).
// World (metres): x right, y up, z toward the viewer. Two cutaway buildings, cut plane z = 0, back wall z = −3.3.
//   block A x −8 … −0.9: ward (floor 3), operating room (floor 2), emergency (floor 1); block B x 1 … 8: ICU, pharmacy, laboratory.
//   technical floor y ≥ 10,8 with blowers and diverters, pipe bridge between the blocks.
// Tube 160 × 3,2 mm, bends R 0,8 m (research.md D). A carrier's place is ONLY pathPos(path, s): one path function per station.
(function (G) {
  const LT = G.OTL, clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), lerp = (a, b, u) => a + (b - a) * u;
  const seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (u) => u * u * (3 - 2 * u), ss = (t, a, b) => sm(seg(t, a, b));
  const IDS = LT.map((l) => l[0]), IX = {}; IDS.forEach((id, i) => (IX[id] = i));
  function W(id, word, n = 1) { const l = LT[IX[id]]; let c = 0; for (const [w, t] of l[3]) if (w === word && ++c === n) return t; throw new Error('word ' + id + ' ' + word + ' ' + n); }
  const L0 = (id) => LT[IX[id]][1], L1 = (id) => LT[IX[id]][2];
  const DUR = 121.8;
  // scene i (= narration line) starts 0,25 s before its line
  const S = LT.map((l, i) => (i ? +(Math.max(l[1] - 0.25, LT[i - 1][2] + 0.02)).toFixed(3) : 0)); S.push(DUR);
  const scene = (t) => { for (let i = LT.length - 1; i >= 0; i--) if (t >= S[i]) return i; return 0; };
  const sid = (t) => IDS[scene(t)], st = (id) => S[IX[id]], en = (id) => S[IX[id] + 1];

  // ================= vectors, paths =================
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a) => Math.hypot(a[0], a[1], a[2]), nrm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const mix = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  const TUBE = { ro: 0.08, ri: 0.0768, R: 0.8 };
  const CAR = { r: 0.061, len: 0.4, ring: 0.0767, a: 0.155 };          // shell radius, overall length, ring radius, ring centre offset
  // polyline with every corner rounded by a circular arc of radius R → exact line/arc segments
  function mkPath(P, R = TUBE.R) {
    const segs = []; let cur = P[0], s = 0;
    const line = (b) => { const l = len(sub(b, cur)); if (l > 1e-9) { segs.push({ k: 'l', s, L: l, a: cur, d: nrm(sub(b, cur)) }); s += l; } cur = b; };
    for (let i = 1; i < P.length - 1; i++) {
      const u = nrm(sub(P[i], P[i - 1])), v = nrm(sub(P[i + 1], P[i])), c = clamp(dot(u, v), -1, 1), th = Math.acos(c);
      if (th < 1e-6) { continue; }
      const tl = R * Math.tan(th / 2), a = add(P[i], u, -tl), n = nrm(add(v, u, -c));
      if (dot(sub(a, cur), u) < -1e-6) throw new Error('bend does not fit at corner ' + i + ' ' + P[i]);
      line(a); segs.push({ k: 'a', s, L: R * th, c: add(a, n, R), n, u, R }); s += R * th; cur = add(P[i], v, tl);
    }
    line(P[P.length - 1]); return { P, segs, L: s };
  }
  function pathAt(p, s) {
    const S_ = p.segs; let g = S_[0]; for (const q of S_) { if (s >= q.s) g = q; else break; }
    const e = s - g.s;
    if (g.k === 'l') return { p: add(g.a, g.d, e), d: g.d };
    const f = clamp(e / g.R, 0, g.L / g.R), c = Math.cos(f), q = Math.sin(f);
    return { p: [0, 1, 2].map((i) => g.c[i] - g.R * c * g.n[i] + g.R * q * g.u[i]), d: [0, 1, 2].map((i) => q * g.n[i] + c * g.u[i]) };
  }
  // the carrier: both ring centres on the tube axis → centre + axis
  function pose(p, s) { const a = pathAt(p, clamp(s - CAR.a, -0.3, p.L + 0.3)).p, b = pathAt(p, clamp(s + CAR.a, -0.3, p.L + 0.3)).p; return { p: mix(a, b, 0.5), d: nrm(sub(b, a)) }; }

  // ================= network =================
  const H = 3.6, YT = 3 * H, ZC = -2.85, OF = 0.2, TH = Math.acos(1 - OF / (2 * TUBE.R)), SLEN = 2 * TUBE.R * Math.sin(TH), q4 = OF * Math.SQRT1_2;   // S-tube: offset 200 mm, length 774,6 mm
  const PORT = { ub: [q4, -q4], uf: [q4, q4], lb: [-q4, -q4], lf: [-q4, q4] };                                                                       // [dy, dz] seen in the world frame
  const PANG = Object.fromEntries(Object.entries(PORT).map(([k, [dy, dz]]) => [k, Math.atan2(dz, dy)]));                                              // angle of the S-tube about the trunk axis
  // e = direction of the ports along x (+1: ports on the right of the trunk)
  const LINES = {
    1: { e: 1, x: -4.9, y: 12.733, park: 0.95, tee: 0.4, end: 1.3, vx: 2.05, floor: YT, vy: 11.75, col: '#38b6ff' },
    2: { e: -1, x: 4.375, y: 12.45, park: 0.95, tee: 0.4, end: 1.3, vx: 2.05, floor: YT, vy: 11.75, col: '#b48bff' },
    3: { e: 1, x: 4.0, y: 15.1, park: 0.95, tee: 0.4, end: 1.3, vx: 2.05, floor: 13.42, vy: 14.37, col: '#4fe08c' },
  };
  const BAY = 1.17;                                       // carrier centre above the floor when it stands in the station bay
  const zp = (k) => ZC + PORT[k][1], yp = (l, k) => LINES[l].y + PORT[k][0];
  // stations: x, floor index, z of the tube, line, port, riser x, ceiling run height
  const ST = {
    ward: { x: -7.0, f: 2, line: 1, port: 'lf', rx: -2.4 }, er: { x: -5.2, f: 0, line: 1, port: 'uf', rx: -1.9 },
    lab: { x: 4.05, f: 0, line: 1, port: 'ub', rx: 1.5, z: ZC + 0.424 },
    or: { x: -5.2, f: 1, line: 2, port: 'lb', rx: -1.35 }, lab2: { x: 5.6, f: 0, line: 2, port: 'lf', rx: 2.35 },
    pharm: { x: 4.7, f: 1, line: 3, port: 'uf', rx: 7.65 }, icu: { x: 4.7, f: 2, line: 3, port: 'lf', rx: 7.3 },
  };
  const CEIL = 3.04;
  for (const k in ST) { const s = ST[k]; s.y0 = s.f * H; if (s.z === undefined) s.z = zp(s.port); }
  const FP = {}, SEGOF = {};
  function build(k, head, line, port) {                   // head: corner points from the far end up to (not including) the port
    const l = LINES[line], zq = zp(port), yq = yp(line, port), xp = l.x + l.e * SLEN, d = TUBE.R * Math.tan(TH / 2);
    const tail = [[xp - l.e * d, yq, zq], [l.x + l.e * d, l.y, ZC], [l.x - l.e * l.end, l.y, ZC]];
    const p = mkPath([...head, ...tail]), sTrunk = p.L - l.end;
    p.sPark = p.L - l.end + l.park; p.sIn = sTrunk - SLENARC; p.sOut = sTrunk; p.line = line; p.port = port; FP[k] = p; return p;
  }
  const SLENARC = 2 * TUBE.R * TH;
  for (const k in ST) {
    const s = ST[k], yq = yp(s.line, s.port), zq = zp(s.port), yc = s.y0 + CEIL, h = [[s.x, s.y0 + BAY - 0.24, s.z], [s.x, yc, s.z], [s.rx, yc, s.z]];
    if (k === 'lab') h.push([s.rx, yq, s.z], [0.2, yq, s.z], [-0.9, yq, zq]); else h.push([s.rx, yq, zq]);
    build(k, h, s.line, s.port); FP[k].s0 = 0.24;
  }
  // link between lines 1 and 2: one straight tube through the bridge; waiting place in the middle ("transfer")
  // (both paths start 0,3 m beyond the waiting place, so s0 = 0,3 is the same point XW for both lines)
  const XW = 0.05;
  build('link1', [[XW + 0.3, yp(1, 'lb'), zp('lb')]], 1, 'lb'); FP.link1.s0 = 0.3;
  build('link2', [[XW - 0.3, yp(2, 'ub'), zp('ub')]], 2, 'ub'); FP.link2.s0 = 0.3;

  // ================= schedule: every trip = [from → park → to] on ONE line; legs with an exact velocity profile =================
  const T = {
    tube1: W('hook1', 'ống'), other1: W('hook1', 'toà'), floors1: W('hook1', 'mấy'),
    vial2: W('hook2', 'đặt'), inbox2: W('hook2', 'hộp', 1), press2: W('hook2', 'bấm'), fly2: W('hook2', 'bay'),
    hard: W('carrier', 'cứng'), foam: W('carrier', 'mút'), hold: W('carrier', 'giữ'), med: W('carrier', 'thuốc'), paper: W('carrier', 'giấy'),
    ring: W('seal', 'vòng'), hug: W('seal', 'ôm'), leak: W('seal', 'khó'),
    norope: W('why', 'dây'), nomotor: W('why', 'động'), air: W('why', 'nhờ'),
    fan: W('push', 'quạt'), blow: W('push', 'thổi', 1), back: W('push', 'phía', 2), front: W('push', 'phía', 3), go: W('push', 'đẩy'), straw: W('push', 'giống'), pellet: W('push', 'viên'),
    valve: W('suck', 'van'), turnv: W('suck', 'đổi'), sucks: W('suck', 'hút'), thin: W('suck', 'loãng'), pull: W('suck', 'kéo'),
    leave: W('launch', 'rời'), up: W('launch', 'leo'), ceil: W('launch', 'dọc'), v6: W('launch', 'khoảng'), wide: W('bend', 'cong'), slip: W('bend', 'lướt'),
    curved: W('divert', 'cong'), swing: W('divert', 'xoay'), straight: W('divert', 'nối'), near: W('brake', 'gần'), weak: W('brake', 'yếu'), squeeze: W('brake', 'dồn'), cushion: W('brake', 'đệm'), slow: W('brake', 'chậm'), land: W('brake', 'đáp'),
    er: W('many', 'cấp'), ph: W('many', 'nhà'), or: W('many', 'phòng', 2), all: W('many', 'cùng'),
    lines: W('zones', 'chia'), fans: W('zones', 'quạt'), par: W('zones', 'các'),
    two: W('queue', 'hai'), first: W('queue', 'một', 2), wait: W('queue', 'chờ'), urgent: W('queue', 'gấp'),
    toT: W('transfer', 'chạy'), hub: W('transfer', 'trạm'), over: W('transfer', 'chuyển', 2),
    sens: W('track', 'cảm'), report: W('track', 'báo'), right: W('track', 'đúng'), noHit: W('track', 'không'), end: L0('end'), card: 117.0,
  };
  // velocity keys [[t, v], …], smoothstep between keys, exact integral
  function prof(keys) { const c = [0]; for (let i = 1; i < keys.length; i++) c.push(c[i - 1] + (keys[i][0] - keys[i - 1][0]) * (keys[i][1] + keys[i - 1][1]) / 2);
    const f = (t) => { if (t <= keys[0][0]) return 0; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, v0] = keys[i - 1], [b, v1] = keys[i], u = (t - a) / (b - a); return c[i - 1] + (b - a) * (v0 * u + (v1 - v0) * (u * u * u - u * u * u * u / 2)); } return c[c.length - 1]; };
    f.v = (t) => { if (t <= keys[0][0] || t >= keys[keys.length - 1][0]) return 0; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [a, v0] = keys[i - 1], [b, v1] = keys[i]; return lerp(v0, v1, sm((t - a) / (b - a))); } return 0; };
    f.L = c[c.length - 1]; return f; }
  // trapezoid-like leg of length D from t0 at cruise speed V: accelerate 0,45 s, brake 0,6 s, slow last part
  function leg(t0, D, V, soft = 0.8) { const a = 0.45, b = 0.6, vs = 0.9, c = soft; let v = V, T1 = (D - v * a / 2 - (v + vs) / 2 * b - vs * c / 2) / v; if (T1 < 0.02) { T1 = 0.02; v = (D - vs * c / 2 - vs * b / 2) / (a / 2 + T1 + b / 2); }
    const k = [[t0, 0], [t0 + a, v], [t0 + a + T1, v], [t0 + a + T1 + b, vs], [t0 + a + T1 + b + c, 0]], f = prof(k), r = D / f.L, g = (t) => f(t) * r; g.t0 = t0; g.t1 = k[4][0]; g.v = (t) => f.v(t) * r; return g; }
  const SW = 0.55;                                        // diverter swing + valve reversal between the two legs
  const TRIPS = [];
  function trip(o) { const A = FP[o.from], B = FP[o.to], V = o.v || 9; if (A.line !== B.line) throw new Error('trip crosses lines');
    const la = leg(o.t0, A.sPark - A.s0, V, 0.35), tb = Math.max(la.t1 + SW, o.t2 || 0), lb = leg(tb, B.sPark - B.s0, V, 0.8);
    const r = { ...o, line: A.line, A, B, la, lb, t1: la.t1, t2: tb, t3: lb.t1, at: (t) => (t < tb ? { path: A, s: A.s0 + la(t), v: la.v(t), dir: 1 } : { path: B, s: B.sPark - lb(t), v: -lb.v(t), dir: -1 }) };
    TRIPS.push(r); return r; }
  // the hero's trip: hand-shaped profiles, all key moments on words
  const HA = FP.ward, HB = FP.lab;
  // solved below: [cruise on the ceiling, speed in the bends] so that the two free areas close exactly
  function solveHero() {
    const D = HA.sPark - HA.s0, t = T, e1 = L1('launch') + 0.3;
    // distance table along HA: ceiling run ends where the first bend up begins
    const mk = (v1, v2) => prof([[t.leave, 0], [t.up, 0.5], [t.up + 0.8, 0.8], [t.ceil, 0.8], [t.v6, v1], [e1, v1], [e1 + 0.6, v2], [t.slip + 1.0, v2], [59.3, 0.3], [59.9, 0]]);
    let v1 = 1.25; const v2f = (v1) => { let a = 0, b = 6; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (mk(v1, m).L < D) a = m; else b = m; } return (a + b) / 2; };
    const v2 = v2f(v1); const f = mk(v1, v2); f.v1 = v1; f.v2 = v2; return f;
  }
  const hA = solveHero();
  const tPush = 63.75;                                    // the valve has reversed, the air pushes the carrier out ("nối thẳng")
  const hB = (() => { const D = HB.sPark - HB.s0, mk = (v) => prof([[tPush, 0], [tPush + 0.9, v], [66.45, v], [67.35, 0.62], [T.cushion, 0.42], [T.slow, 0.22], [T.land, 0.1], [T.land + 0.55, 0]]); let a = 0, b = 40; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (mk(m).L < D) a = m; else b = m; } const f = mk((a + b) / 2); f.vc = (a + b) / 2; return f; })();
  const hero = { id: 'hero', from: 'ward', to: 'lab', line: 1, A: HA, B: HB, t0: T.leave, t1: 59.9, t2: tPush, t3: T.land + 0.55, col: '#ffc629',
    at: (t) => (t < tPush ? { path: HA, s: HA.s0 + hA(t), v: hA.v(t), dir: 1 } : { path: HB, s: HB.sPark - hB(t), v: -hB.v(t), dir: -1 }) };
  TRIPS.push(hero);
  // hook: the same carrier shoots off once (scene 2), film cuts before it arrives
  const flyA = leg(T.fly2 - 0.35, HA.sPark - HA.s0, 6, 0.4);
  TRIPS.push({ id: 'hook', from: 'ward', to: 'ward', line: 1, A: HA, B: HA, t0: T.fly2 - 0.35, t1: 99, t2: 99, t3: S[2], cut: true, at: (t) => ({ path: HA, s: HA.s0 + flyA(t), v: flyA.v(t), dir: 1 }) });
  // ---- the multi-carrier part. Every trip keeps ONE colour from sender to receiver; red = urgent only. load: what is inside.
  // three senders at once, each on its own line: sucked up (82,1 …), wait at the diverter while the blowers are shown, pushed down together
  const GO = T.all + 0.55, PUSH = 86.75;
  trip({ id: 'z1', from: 'er', to: 'lab', t0: GO, t2: PUSH, v: 9, col: '#ffc629', load: 'blood', hold: 77.0, put: T.er + 0.95 });
  trip({ id: 'z2', from: 'or', to: 'lab2', t0: GO + 0.05, t2: PUSH + 0.05, v: 8.5, col: '#ff8426', load: 'jar', hold: 77.0, put: T.or + 0.86 });
  trip({ id: 'z3', from: 'pharm', to: 'icu', t0: GO + 0.1, t2: PUSH + 0.1, v: 8.6, col: '#ff5fb0', load: 'med', hold: 77.0, put: T.ph + 0.92 });
  // one shared line: the urgent one goes first, the other waits at its station until the line is free, then travels to the transfer point
  const qU = trip({ id: 'qU', from: 'ward', to: 'lab', t0: 92.6, v: 12.5, urgent: true, col: '#ff3b2e', load: 'blood', since: S[IX.queue] - 0.5 });
  const qW = trip({ id: 'qW', from: 'er', to: 'link1', t0: qU.t3 + 0.2, v: 13, col: '#c9f23a', load: 'blood', since: S[IX.queue] - 0.5 });
  const qT = trip({ id: 'qT', from: 'link2', to: 'or', t0: Math.max(T.over + 0.3, qW.t3 + 0.2), v: 8.6, cont: 'qW', col: '#c9f23a', load: 'blood' });
  const tr = trip({ id: 'tr', from: 'lab', to: 'ward', t0: 103.84, v: 8.6, col: '#19d3c5', load: 'blood' });
  const k3 = trip({ id: 'k3', from: 'pharm', to: 'icu', t0: 101.95, v: 6.2, col: '#ff5fb0', load: 'med' });
  trip({ id: 'e1', from: 'er', to: 'lab', t0: 113.2, v: 6, since: 111.5, col: '#ffc629', load: 'blood' }); trip({ id: 'e2', from: 'or', to: 'lab2', t0: 113.7, v: 6, col: '#ff8426', load: 'jar' }); trip({ id: 'e3', from: 'pharm', to: 'icu', t0: 114.3, v: 6, col: '#ff5fb0', load: 'med' });
  qW.stay = qT.t0; qT.since = qT.t0;
  // hands: a carrier is carried by a person before it goes into the station and after it has landed
  const HOLD = [0.27, BAY + 0.02, 0.42];                  // place in front of the body, station frame
  const stp = (k, o) => [ST[k].x + o[0], ST[k].y0 + o[1], ST[k].z + o[2]];
  function handAt(r, t) {
    if (r.id === 'hook') return null;
    if (r.put && t < r.put) return mix(mix(stp(r.from, HOLD), stp(r.from, [0.02, BAY + 0.03, 0.3]), ss(t, r.put - 0.62, r.put - 0.24)), stp(r.from, [0, BAY, 0]), ss(t, r.put - 0.28, r.put));
    const k = r.id === 'hero' ? [0.85, 1.6] : TAKE; if (ST[r.to] && t > r.t3 + k[0]) return mix(mix(stp(r.to, [0, BAY, 0]), stp(r.to, [0.02, BAY + 0.03, 0.3]), ss(t, r.t3 + k[0], r.t3 + k[0] + (k[1] - k[0]) * 0.55)), stp(r.to, HOLD), ss(t, r.t3 + k[0] + (k[1] - k[0]) * 0.4, r.t3 + k[1]));
    return null;
  }
  const TAKE = [0.34, 0.85], GONE = 2.0;

  // where each carrier is at time t: running, or standing in a station / at the waiting place
  function carriers(t) {
    const out = [];
    for (const r of TRIPS) {
      const since = r.since ?? r.t0 - (r.cont ? 0 : 2.6);
      if (r.id === 'hook') { if (t >= S[1] && t < S[2]) { const q = r.at(t); out.push({ id: r.id, line: 1, moving: t >= r.t0, ...q, ...pose(q.path, q.s), trip: r }); } continue; }
      if (r.id === 'hero') { if (t < S[IX.launch] || t > 77.5) continue; }
      else if (t < 75.9 || t < (r.hold ?? since) || t > (r.stay || r.t3 + GONE) || (r.stay && t >= r.stay)) continue;
      const moving = t >= r.t0 && t <= r.t3, q = r.at(clamp(t, r.t0, r.t3)), po = pose(q.path, q.s), h = handAt(r, t), s0 = r.hold ?? since;
      out.push({ id: r.id, line: r.line, moving, urgent: !!r.urgent, col: r.col, load: r.load || 'blood', show: r.id === 'hero' ? 1 : Math.min(s0 === r.t0 ? 1 : ss(t, s0, s0 + 0.35), r.stay ? 1 : 1 - ss(t, r.t3 + GONE - 0.35, r.t3 + GONE)), ...q, ...po, ...(h ? { p: h, d: [0, 1, 0], hand: true } : {}), trip: r });
    }
    return out;
  }
  // station light: red while the line belongs to another trip that goes first, green when the own trip may start
  function signal(k, t) { for (const r of TRIPS) if (r.from === k && r.id !== 'hook' && r.id !== 'hero' && t >= (r.hold ?? r.since ?? r.t0 - 2.6) && t < r.t0 + 0.9) { if (r.put && t < r.put) return 0; return TRIPS.some((q) => q !== r && q.line === r.line && !q.cut && q.t0 < r.t0 && t < q.t3 && t > 80) ? -1 : 1; } return 0; }

  // diverter angle of a line: turns only while the line is idle or the carrier is parked
  const DEV = {}; for (const l of [1, 2, 3]) { const ev = []; for (const r of TRIPS.filter((q) => q.line === l).sort((a, b) => a.t0 - b.t0)) { ev.push([r.t0 - 0.7, r.t0 - 0.1, r.A.port]); if (!r.cut) ev.push(r.id === 'hero' ? [T.swing - 0.1, 63.65, r.B.port] : [r.t1 + 0.02, Math.min(r.t1 + 0.6, r.t2 - 0.03), r.B.port]); } DEV[l] = ev; }
  const nearA = (a, b) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a));
  function divAngle(l, t) { let a = PANG[LINES[l] && DEV[l][0][2]]; for (const [t0, t1, p] of DEV[l]) { if (t <= t0) break; const b = nearA(a, PANG[p]); a = lerp(a, b, ss(t, t0, t1)); } return a; }
  // valve + pressure of a line: −1 suction, +1 pressure, 0 idle
  function mode(l, t) { for (const r of TRIPS) if (r.line === l && !(r.id === 'hook' && t > r.t3)) { if (t >= r.t0 - 0.45 && t < r.t1 + 0.05) return -ss(t, r.t0 - 0.45, r.t0); if (!r.cut && t >= r.t1 + 0.05 && t <= r.t3) return r.id === 'hero' ? lerp(0, 1, ss(t, 63.0, 63.6)) * (1 - 0.8 * ss(t, T.near + 0.6, T.weak + 0.6)) : ss(t, Math.max(r.t1 + 0.05, r.t2 - 0.6), r.t2); } return 0; }
  function valveAng(l, t) { let a = 0; for (const r of TRIPS) if (r.line === l && t >= r.t0 - 0.6) { a = 1 - ss(t, r.t0 - 0.6, r.t0 - 0.15); if (t >= r.t1) a = r.cut ? 0 : r.id === 'hero' ? ss(t, 62.95, 63.55) : ss(t, Math.max(r.t1 + 0.05, r.t2 - 0.6), r.t2 - 0.02); } return a; }   // 0 = suction position, 1 = pressure position

  // ================= STUDIO (carrier, seal, why, push, suck): own group at the origin, tube axis y = 0,5 along x =================
  const SY = 0.5, SX = { mouth: 0.55, valve: 8.75 };
  const studio = (t) => t >= S[IX.carrier] && t < S[IX.launch];
  const sIn = [T.ring - 0.1, T.hug + 0.35];              // the closed carrier tips over and slides into the tube
  const sMove = (() => { const P = [[T.hug + 0.35, 0], [T.hug + 0.9, 0.22], [T.leak + 1.2, 0.22], [st('why') + 0.2, 0.3], [T.fan - 0.5, 0.3], [T.blow - 0.5, 0]]; return prof(P); })();
  const X1 = 7.7;                                        // carrier place when the blower scene starts
  const X0 = X1 - sMove.L;
  const PUSH0 = 35.4, sPush = prof([[PUSH0, 0], [PUSH0 + 0.35, 0.4], [37.6, 0.4], [38.5, 0]]), sSuck = prof([[T.thin - 0.25, 0], [T.thin + 0.25, 0.4], [L1('suck') + 0.4, 0.4], [48, 0.3]]);
  const carX = (t) => X0 + sMove(t) - sPush(t) + sSuck(t);
  SX.mouth = +(X0 - 0.55).toFixed(3); SX.tab = +(X0 - 1.25).toFixed(3); SX.tabY = 0.1;   // table with the open carrier, tube mouth
  // pressures left / right of the carrier: 1 = room air. "why": blower not shown yet, higher behind (left)
  function press(t) {
    const why = ss(t, st('why') + 0.1, st('why') + 1.0) * (1 - ss(t, T.fan - 0.4, T.fan + 0.2)), pu = ss(t, T.blow, T.back + 0.2) * (1 - ss(t, T.valve - 0.3, T.valve + 0.2)), su = ss(t, T.sucks, T.thin + 0.5);
    return { L: 1 + 0.5 * why, R: 1 + 0.75 * pu - 0.72 * su, pu, su, why };
  }
  const fPush = prof([[T.blow - 0.6, 0], [T.blow + 0.2, 1], [T.valve + 0.1, 1], [T.turnv + 0.3, 0]]), fSuck = prof([[T.turnv + 0.3, 0], [T.sucks, 1], [60, 1]]);   // seconds of air flow (blower → tube, tube → blower)
  const studioValve = (t) => 1 - ss(t, T.turnv - 0.1, T.turnv + 0.8);   // 1 pressure → 0 suction

  // ================= CAMERA: keys of points that may ride on a carrier; Hermite over time (velocity continuous) =================
  const hc = (t) => { const r = t < S[2] ? TRIPS.find((q) => q.id === 'hook') : hero, q = r.at(clamp(t, r.t0, r.t3)); return pose(q.path, q.s).p; };
  const smoothC = (t) => { let p = [0, 0, 0], w = 0; for (let i = -6; i <= 6; i++) { const k = Math.exp(-i * i / 14); p = add(p, hc(t + i * 0.055), k); w += k; } return [p[0] / w, p[1] / w, p[2] / w]; };
  const C = (t0, off, look, fov) => ({ t: t0, c: 1, off, look, fov }), F = (t0, pos, tgt, fov) => ({ t: t0, pos, tgt, fov });
  const rideAt = (id, t) => { const r = TRIPS.find((q) => q.id === id), P = (x) => { const c = clamp(x, r.t0, r.t3), q = r.at(c); return pose(q.path, q.s).p; }; let p = [0, 0, 0], w = 0; for (let i = -6; i <= 6; i++) { const k = Math.exp(-i * i / 14); p = add(p, P(t + i * 0.05), k); w += k; } return [p[0] / w, p[1] / w, p[2] / w]; };
  const RD = (t0, id, off, look, fov) => ({ t: t0, ride: id, off, look, fov });
  const AT_ = (t0, k, pos, tgt, fov) => F(t0, stp(k, pos), stp(k, tgt), fov);              // camera in the frame of a station
  const WS = ST.ward, wb = [WS.x, WS.y0 + BAY, WS.z];
  const WIDE = (t0, k = 1, y = 7.7) => F(t0, [0.0, y, 59 * k], [0.0, y, 0], 32);
  const MANY = [77.5, T.ph - 0.16, T.or - 0.2, T.all - 0.02], QEND = qW.t0 + 0.75, DELIV = [T.right - 1.24, T.right - 0.2, T.right + 0.82];   // cut times
  const SPX = 2.0, SPY_ = 0.5, STRAW = [T.straw - 0.12, S[IX.suck]];   // real drinking straw: place in the studio, own close shot
  const TAKES = [
    { t0: 0, t1: S[2], keys: [
      F(0, [-7.15, 8.72, -0.85], [-6.4, 8.72, -2.3], 32), F(1.9, [-7.2, 8.76, -0.65], [-6.42, 8.7, -2.3], 33), F(3.2, [-3.5, 9.4, 14], [-2.6, 9.0, -2], 32), WIDE(5.2, 1.0), WIDE(6.3, 0.98), F(8.2, [-7.5, 8.9, 0.9], [-6.65, 8.4, -2.3], 32), F(9.2, [-7.45, 8.95, -0.05], [-6.66, 8.38, -2.25], 32), F(9.9, [-7.4, 8.9, -0.1], [-6.7, 8.44, -2.35], 32), F(10.8, [-7.35, 8.86, -0.1], [-6.72, 8.75, -2.5], 32), F(11.5, [-7.3, 8.84, 0.1], [-6.76, 8.74, -2.5], 33), F(12.0, [-7.2, 8.7, 0.6], [-6.8, 8.75, -2.6], 34), F(13.6, [-6.2, 8.9, 2.6], [-6.0, 9.6, -2.8], 36)] },
    { t0: S[2], t1: STRAW[0], studio: 1, keys: [
      F(S[2], [SX.tab + 0.75, 0.85, 1.35], [SX.tab, 0.33, 0], 30), F(T.foam, [SX.tab + 0.5, 1.0, 1.3], [SX.tab, 0.42, 0], 31), F(T.paper, [SX.tab + 0.4, 0.95, 1.3], [SX.tab, 0.42, 0], 31),
      F(T.ring + 0.05, [SX.mouth - 0.25, 0.85, 3.7], [SX.mouth - 0.22, 0.42, 0], 34), { t: T.hug + 0.5, sx: 1, off: [0.38, 0.12, 0.7], look: [0.1, -0.02, 0], fov: 30 }, { t: T.leak + 0.4, sx: 1, off: [0.62, 0.12, 0.95], look: [0.18, -0.03, 0], fov: 30 },
      { t: T.norope, sx: 1, off: [-0.25, 0.25, 2.5], look: [0.05, -0.1, 0], fov: 34 }, { t: T.air, sx: 1, off: [0.15, 0.2, 3.0], look: [0.1, -0.12, 0], fov: 34 },
      F(T.blow - 0.2, [8.0, 0.75, 4.9], [8.3, 0.02, 0], 35), F(T.back, [7.8, 0.66, 5.0], [8.1, 0.04, 0], 35), F(PUSH0 - 0.35, [7.56, 0.6, 5.2], [7.74, 0.05, 0], 35), F(STRAW[0] + 0.5, [7.56, 0.6, 5.2], [7.74, 0.05, 0], 35)] },
    { t0: STRAW[0], t1: STRAW[1], studio: 1, straw: 1, keys: [F(STRAW[0], [SPX - 0.085, SPY_ - 0.035, 0.74], [SPX - 0.058, SPY_ - 0.055, 0], 27), F(STRAW[1], [SPX - 0.1, SPY_ - 0.038, 0.72], [SPX - 0.064, SPY_ - 0.054, 0], 27)] },
    { t0: STRAW[1], t1: S[IX.launch], studio: 1, keys: [F(STRAW[1], [8.4, 0.62, 2.7], [8.6, 0.25, 0], 33), F(T.valve + 0.1, [8.6, 0.62, 2.3], [8.7, 0.3, 0], 33), F(T.turnv + 1.2, [8.55, 0.62, 2.35], [8.68, 0.28, 0], 33), F(T.thin - 0.3, [7.2, 0.62, 5.2], [7.37, 0.1, 0], 35), F(S[IX.launch], [7.2, 0.62, 5.2], [7.37, 0.1, 0], 35)] },
    { t0: S[IX.launch], t1: MANY[0], keys: [
      F(S[IX.launch], [-5.5, 8.9, 0.9], [-6.8, 8.55, -2.5], 34), C(T.leave, [0.75, 0.25, 2.1], [0.1, 0.12, 0], 34), C(T.up + 0.5, [0.55, -0.75, 2.0], [0.05, 0.12, 0], 38), C(T.ceil + 0.2, [-0.7, -0.75, 2.5], [0.35, 0.05, 0], 40), C(T.v6 + 0.6, [-0.95, -0.35, 2.7], [0.4, 0.0, 0], 42),
      C(T.wide - 0.6, [0.2, -0.3, 3.7], [0.15, 0.2, 0], 38), C(T.wide + 0.4, [0.5, -0.15, 3.7], [0.0, 0.22, 0], 38), C(T.slip, [0.5, 0.0, 3.3], [-0.2, 0.15, 0], 42), F(60.1, [-5.95, 13.15, 1.85], [-5.08, 12.66, -2.82], 43), F(T.swing - 0.3, [-5.85, 13.12, 1.7], [-5.06, 12.68, -2.82], 43), F(63.7, [-5.8, 13.1, 1.7], [-5.04, 12.68, -2.82], 43),
      C(64.6, [0.25, 0.25, 3.7], [0.12, 0, 0], 38), C(65.4, [0.2, 0.3, 4.1], [0.12, -0.15, 0], 34), C(66.2, [0.4, 0.3, 4.1], [0.1, -0.25, 0], 33), C(67.3, [0.6, 0.0, 3.5], [0.15, -0.18, 0], 34), C(T.squeeze, [0.62, 0.1, 2.0], [0.04, -0.2, 0], 34), C(T.slow, [0.62, 0.05, 2.0], [0.06, -0.14, 0], 34), C(T.land + 0.4, [-0.3, 0.3, 2.2], [0.14, 0.02, 0], 36),
      F(75.0, [3.6, 1.72, 0.75], [4.5, 1.27, -2.3], 38), F(77.3, [4.3, 5.3, 23.5], [4.5, 4.9, 0], 32), F(78, [4.3, 5.3, 24], [4.5, 4.9, 0], 32)] },
    // 76–111 s: close work at the stations, then three pictures side by side (rows), two rows for the shared line, one ride past the sensors
    { t0: MANY[0], t1: MANY[1], keys: [AT_(MANY[0], 'er', [-0.3, 1.5, 2.85], [0.4, 1.27, 0.2], 36), AT_(MANY[1], 'er', [-0.22, 1.48, 2.6], [0.4, 1.28, 0.2], 36)] },
    { t0: MANY[1], t1: MANY[2], keys: [AT_(MANY[1], 'pharm', [-0.3, 1.5, 2.85], [0.4, 1.27, 0.2], 36), AT_(MANY[2], 'pharm', [-0.22, 1.48, 2.6], [0.4, 1.28, 0.2], 36)] },
    { t0: MANY[2], t1: MANY[3], keys: [AT_(MANY[2], 'or', [-0.3, 1.5, 2.85], [0.4, 1.27, 0.2], 36), AT_(MANY[3], 'or', [-0.22, 1.48, 2.6], [0.4, 1.28, 0.2], 36)] },
    { t0: MANY[3], t1: S[IX.queue], rows: ['z1', 'z3', 'z2'].map((id) => { const r = TRIPS.find((q) => q.id === id), L = LINES[r.line], bl = [L.x - L.e * 1.5, 0, ZC], bf = 29; bl[0] = L.x - L.e * (L.vx + 0.096); bl[1] = L.vy - 0.66; return { id, line: r.line, keys: [
      AT_(MANY[3], r.from, [-0.25, 1.5, 3.0], [0.3, 1.45, 0.1], 22), AT_(GO - 0.05, r.from, [-0.2, 1.5, 2.9], [0.28, 1.45, 0.1], 22), RD(GO + 0.75, id, [-0.2, 0.15, 4.2], [0, 0.05, 0], 20), RD(r.t1 - 0.5, id, [0.1, 0.3, 4.2], [0, 0.05, 0], 20), F(T.fans - 0.5, [bl[0] + 0.2 * L.e, bl[1] + 1.05, ZC + 1.9], [bl[0] + 0.2 * L.e, bl[1] + 0.35, ZC], 29), F(T.fans - 0.12, [bl[0] + 0.12, bl[1] + 0.16, ZC + 1.62], bl, bf), F(r.t2 - 0.15, [bl[0] - 0.06, bl[1] + 0.14, ZC + 1.5], bl, bf), F(r.t2 + 0.22, [bl[0] + 0.2 * L.e, bl[1] + 1.05, ZC + 1.9], [bl[0] + 0.3 * L.e, bl[1] + 0.5, ZC], 28), RD(r.t2 + 0.75, id, [0.1, 0.2, 4.2], [0, 0.03, 0], 20), RD(r.t3 - 1.4, id, [0.1, 0.2, 4.0], [0, 0.03, 0], 20), AT_(r.t3 - 0.1, r.to, [-0.25, 1.5, 3.0], [0.3, 1.38, 0.1], 22), AT_(S[IX.queue] + 0.5, r.to, [-0.2, 1.5, 2.9], [0.3, 1.38, 0.1], 22)] }; }) },
    { t0: S[IX.queue], t1: QEND, rows: [{ id: 'qU', line: 1, keys: [AT_(S[IX.queue], 'ward', [-0.35, 1.5, 2.6], [0.3, 1.5, 0.1], 34), AT_(qU.t0 - 0.05, 'ward', [-0.3, 1.5, 2.45], [0.28, 1.5, 0.1], 34), RD(qU.t0 + 0.7, 'qU', [-0.2, 0.2, 4.0], [0, 0.05, 0], 34), RD(qU.t3 - 1.3, 'qU', [0.1, 0.2, 3.8], [0, 0.05, 0], 34), AT_(qU.t3 - 0.05, 'lab', [-0.3, 1.5, 2.6], [0.3, 1.37, 0.1], 34), AT_(QEND + 0.5, 'lab', [-0.3, 1.5, 2.5], [0.3, 1.37, 0.1], 34)] },
      { id: 'qW', line: 1, keys: [AT_(S[IX.queue], 'er', [-0.35, 1.5, 2.6], [0.3, 1.5, 0.1], 34), AT_(T.wait, 'er', [-0.25, 1.48, 2.1], [0.26, 1.54, 0.08], 34), AT_(QEND + 0.3, 'er', [-0.25, 1.5, 2.2], [0.22, 1.6, 0.08], 34)] }] },
    { t0: QEND, t1: S[IX.track], keys: [RD(QEND, 'qW', [0.2, 0.0, 4.6], [0.2, 0.25, 0], 38), RD(qW.t1 - 0.35, 'qW', [0.6, 0.4, 4.6], [0.3, 0.0, 0], 38), RD(qW.t2 + 0.05, 'qW', [0.2, 0.4, 5.0], [0.55, 0.0, 0], 38), RD(qW.t2 + 0.5, 'qW', [0.5, 0.4, 5.0], [0.52, 0.0, 0], 38), RD(qW.t2 + 0.95, 'qW', [0.1, 0.4, 4.5], [0.25, 0.0, 0], 38), F(qW.t3, [0.35, 12.9, 0.6], [0.08, 12.52, -2.9], 38), F(qT.t0 - 0.02, [0.36, 12.9, 0.6], [0.1, 12.52, -2.9], 38), RD(qT.t0 + 0.55, 'qT', [-0.3, 0.3, 4.4], [0.1, 0.0, 0], 38), RD(S[IX.track] + 0.4, 'qT', [-0.3, 0.3, 4.4], [0.1, 0.0, 0], 38)] },
    { t0: S[IX.track], t1: DELIV[0], track: 1, keys: [AT_(S[IX.track], 'lab', [0.25, 1.3, 4.6], [0.0, 1.05, 0.0], 38), RD(tr.t0 + 0.8, 'tr', [0.2, -0.2, 4.7], [0, -0.42, 0], 38), RD(106.4, 'tr', [0.5, 0.25, 4.7], [-0.1, -0.42, 0], 38), RD(DELIV[0], 'tr', [0.7, 0.25, 4.7], [-0.1, -0.42, 0], 38)] },
    { t0: DELIV[0], t1: DELIV[1], keys: [AT_(DELIV[0], 'or', [-0.3, 1.5, 2.85], [0.4, 1.27, 0.2], 36), AT_(DELIV[1], 'or', [-0.22, 1.48, 2.6], [0.4, 1.28, 0.2], 36)] },
    { t0: DELIV[1], t1: DELIV[2], keys: [AT_(DELIV[1], 'icu', [-0.3, 1.5, 2.85], [0.4, 1.27, 0.2], 36), AT_(DELIV[2], 'icu', [-0.22, 1.48, 2.6], [0.4, 1.28, 0.2], 36)] },
    { t0: DELIV[2], t1: S[IX.end], keys: [AT_(DELIV[2], 'ward', [-0.3, 1.5, 2.85], [0.4, 1.27, 0.2], 36), AT_(S[IX.end], 'ward', [-0.22, 1.48, 2.6], [0.4, 1.28, 0.2], 36)] },
    { t0: S[IX.end], t1: DUR + 0.1, keys: [F(S[IX.end], [0, 8.3, 50], [0, 7.5, 0], 34), F(114.5, [5, 9.2, 57], [0, 7.6, -1], 33), F(118.5, [11, 10.6, 60], [0, 8.6, -1], 33), F(DUR + 0.1, [13, 11, 61], [0, 8.6, -1], 33)] },
  ];
  const kp = (k, t) => { if (k.ride) { const b = rideAt(k.ride, t); return [add(b, k.off), add(b, k.look), k.fov]; } if (k.c) { const b = smoothC(t); return [add(b, k.off), add(b, k.look), k.fov]; } if (k.sx) { const b = [stuX(t), SY, 0]; return [add(b, k.off), add(b, k.look), k.fov]; } return [k.pos, k.tgt, k.fov]; };
  const stuX = (t) => { let p = 0, w = 0; for (let i = -5; i <= 5; i++) { p += carX(t + i * 0.08); w++; } return p / w; };
  const take = (t) => { for (const q of TAKES) if (t < q.t1) return q; return TAKES[TAKES.length - 1]; };
  // pictures on screen: one full frame, or 2–3 rows below the title. rect = [x, y, w, h], hv = height that the fov refers to (the last row runs on to the bottom edge)
  const ROW0 = 575, ROWG = 6;
  function views(t) { const tk = take(t); if (!tk.rows) return [{ ...cam(t), rect: [0, 0, 1080, 1920], hv: 1920, vy: VY }]; const n = tk.rows.length, hv = n === 3 ? 300 : 455;
    return tk.rows.map((r, i) => { const y = ROW0 + i * (hv + ROWG); return { ...camK(r.keys, t), id: r.id, line: r.line, rect: [0, y, 1080, i === n - 1 ? 1920 - y : hv], hv, vy: 0 }; }); }
  function cam(t) { const tk = take(t); return { ...camK(tk.rows ? tk.rows[0].keys : tk.keys, t), studio: !!tk.studio, straw: !!tk.straw, track: !!tk.track, rows: tk.rows ? tk.rows.length : 0 }; }
  function camK(Kx, t) {
    const n = Kx.length; let i = 0; while (i < n - 2 && t >= Kx[i + 1].t) i++;
    const a = Kx[i], b = Kx[i + 1], h = b.t - a.t, u = clamp((t - a.t) / h), P = (j) => kp(Kx[clamp(j, 0, n - 1)], t), p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const ta = i > 0 ? Kx[i - 1].t : a.t - h, tb = i + 2 < n ? Kx[i + 2].t : b.t + h;
    // monotone (Fritsch–Butland) tangents per component: the camera never overshoots or swings back
    const f = (v0, v1, v2, v3) => { const d0 = (v1 - v0) / (a.t - ta), d1 = (v2 - v1) / h, d2 = (v3 - v2) / (tb - b.t), hm = (x, y, hx, hy) => (x * y <= 0 ? 0 : (3 * (hx + hy)) / ((2 * hy + hx) / x + (hy + 2 * hx) / y)), m1 = i > 0 ? hm(d0, d1, a.t - ta, h) : 0, m2 = i + 2 < n ? hm(d1, d2, h, tb - b.t) : 0, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * v1 + (u3 - 2 * u2 + u) * h * m1 + (-2 * u3 + 3 * u2) * v2 + (u3 - u2) * h * m2; };
    const pos = [0, 1, 2].map((j) => f(p0[0][j], p1[0][j], p2[0][j], p3[0][j])), tgt = [0, 1, 2].map((j) => f(p0[1][j], p1[1][j], p2[1][j], p3[1][j]));
    // vp: vertical shift of the picture (px): the subject sits lower than the middle, under the title
    return { pos, tgt, fov: f(p0[2], p1[2], p2[2], p3[2]), up: [0, 1, 0] };
  }
  const VY = 130;                                        // the whole picture sits 130 px lower: room for the title
  function project(c, p) {
    const f = nrm(sub(c.tgt, c.pos)), r = nrm([-f[2], 0, f[0]]), u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]], d = sub(p, c.pos), z = dot(d, f), hv = c.hv || 1920, k = hv / 2 / Math.tan(c.fov * Math.PI / 360);
    return [540 + k * dot(d, r) / z, (c.rect ? c.rect[1] : 0) + hv / 2 + (c.hv && c.hv < 1920 ? 0 : VY) - k * dot(d, u) / z, z];
  }
  // hook: the nurse's vial and carrier (world points) — hand poses and props follow these
  const NURSE = { x: -6.22, y: 2 * H, z: -2.32, ry: -1.32 }, CARTP = [-6.8, 2 * H + 0.9, -1.93];      // trolley top centre
  const pth = (t, keys) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) return mix(keys[i - 1][1], keys[i][1], sm(seg(t, keys[i - 1][0], keys[i][0]))); return keys[keys.length - 1][1]; };
  const top = add(CARTP, [0, 0.2, 0]), hole = add(top, [0, 0.055, 0]);
  const vialAt = (t) => pth(t, [[0, [-6.6, 8.6, -2.05]], [2.6, [-6.62, 8.61, -2.03]], [8.2, [-6.6, 8.6, -2.05]], [T.vial2 - 0.05, add(hole, [0, 0.26, 0])], [T.vial2 + 0.4, hole]]);
  const boxAt = (t) => pth(t, [[9.96, top], [10.18, add(top, [0.02, 0.16, -0.05])], [10.4, [ST.ward.x + 0.02, 7.2 + BAY + 0.03, ST.ward.z + 0.3]], [10.62, [ST.ward.x, 7.2 + BAY, ST.ward.z]]]);
  const TH2 = { lid: [T.vial2 + 0.42, T.vial2 + 0.68], grab: 9.93, in: 10.62, door: [10.66, 10.86], press: [T.press2, T.press2 + 0.42], key2: T.press2 + 0.262 };
  // studio: the foam insert lifts out of the open shell and goes back in
  const lift = (t) => 0.2 * ss(t, T.foam - 0.5, T.foam + 0.15) * (1 - ss(t, T.paper + 0.05, T.paper + 0.6));
  // ================= sensors (ring readers on the tubes) =================
  const SENS = []; for (const k of Object.keys(FP)) { const p = FP[k]; const ss_ = k.startsWith('link') ? [1.2] : Array.from({ length: Math.round((p.sIn - 1.7) / 1.9) + 1 }, (_, i, n = Math.round((p.sIn - 1.7) / 1.9)) => 1.35 + (p.sIn - 1.7) * i / n); for (const s of ss_) SENS.push({ path: k, line: p.line, s, ...pathAt(p, s) }); }
  const cutsAt = TAKES.slice(1).map((q) => q.t0);
  G.OT = { DUR, S, IX, IDS, scene, sid, st, en, W, L0, L1, T, clamp, lerp, seg, sm, ss, add, sub, dot, len, nrm, mix, TUBE, CAR, mkPath, pathAt, pose, H, YT, ZC, OF, TH, SLEN, SLENARC, PORT, PANG, LINES, ST, BAY, CEIL, FP, XW, TRIPS, hero, hA, hB, tPush, carriers, divAngle, mode, valveAng, SY, SX, studio, sIn, carX, X0, press, studioValve, fPush, fSuck, cam, project, smoothC, SENS, cutsAt, VY, prof, NURSE, CARTP, vialAt, boxAt, TH2, lift, pth, views, signal, handAt, stp, HOLD, TAKE, MANY, QEND, DELIV, SPX, SPY_, STRAW, tr, qU, qW, qT, k3 };
})(typeof window !== 'undefined' ? window : globalThis);
