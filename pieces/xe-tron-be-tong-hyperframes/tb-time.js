// Shared geometry + kinematics for "Xe trộn bê tông" (picture, text, tools/simcheck.mjs). Pure functions, no randomness.
// t = seconds of the film. Every cue is a line or word time of the narration: tb-lines.js, made from voice.json by tools/mklines.py.
// TRUCK frame = world: metres, y up, cab front toward −z, right side +x, drum mouth at the rear (+z). Origin on the ground under the first front axle.
// DRUM frame (D): origin on the drum axis at the closed front end, +z along the axis toward the mouth, +x right, +y up (tilted by DR.tilt).
//   Seen from the REAR (from the mouth, looking forward) +x is to the right and +y up, so a positive angle about +z is COUNTER-CLOCKWISE seen from the rear.
//   Mixing = counter-clockwise from the rear = positive [research.md source 1]. Discharging = clockwise from the rear = negative.
(function (G) {
  const TAU = Math.PI * 2, DEG = Math.PI / 180;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, u) => a + (b - a) * u, seg = (t, a, b) => clamp((t - a) / (b - a)), sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };
  const add = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = (a) => Math.hypot(...a), norm = (a) => { const l = len(a) || 1; return a.map((v) => v / l); }, V3 = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));
  const pw1 = (P, x) => { let i = 0; while (i < P.length - 2 && x > P[i + 1][0]) i++; const a = P[i], b = P[i + 1]; return lerp(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0]))); };

  // ================================================================= DRUM (≈ 9 m³ class: Ø 2,30 m, tilt 12°)
  const DR = { L: 6.0, tilt: 12 * DEG, o: [0, 2.08, 1.95], wall: 0.006, prof: [[0, 0.32], [0.07, 0.62], [0.2, 0.9], [1.5, 1.15], [2.95, 1.15], [3.95, 0.98], [5.86, 0.53], [6.0, 0.545]], ringS: 4.78, ringR: 0.87, ringW: 0.11, rolR: 0.14, rolA: 30 * DEG, nominal: 9 };
  const R = (s) => pw1(DR.prof, s);
  const ct = Math.cos(DR.tilt), st = Math.sin(DR.tilt);
  const dw = (p) => [DR.o[0] + p[0], DR.o[1] + p[1] * ct + p[2] * st, DR.o[2] - p[1] * st + p[2] * ct], ddir = (v) => [v[0], v[1] * ct + v[2] * st, -v[1] * st + v[2] * ct];
  const wd = (q) => { const y = q[1] - DR.o[1], z = q[2] - DR.o[2]; return [q[0] - DR.o[0], y * ct - z * st, y * st + z * ct]; };
  // two blades, 180° apart, RIGHT-HANDED screws: the angle grows with s. lead(s): advance per turn, constant 2,0 m, falling to 0,6 m at the mouth
  const LEAD = [[0, 2.0], [3.95, 2.0], [6.0, 0.6]], lead = (s) => pw1(LEAD, s);
  const NT = 1200, PH = [0]; for (let i = 1; i <= NT; i++) { const s = (i - 0.5) / NT * DR.L; PH.push(PH[i - 1] + TAU / lead(s) * DR.L / NT); }
  const phi = (s) => { const x = clamp(s / DR.L) * NT, i = Math.min(NT - 1, Math.floor(x)); return lerp(PH[i], PH[i + 1], x - i); }, PHL = PH[NT];
  const sOf = (p) => { p = clamp(p, 0, PHL); let a = 0, b = NT; while (b - a > 1) { const m = (a + b) >> 1; if (PH[m] <= p) a = m; else b = m; } return (a + (p - PH[a]) / (PH[b] - PH[a])) / NT * DR.L; };
  const BL = { s0: 0.22, s1: 5.93, h: [[0.22, 0.05], [0.7, 0.41], [1.5, 0.44], [3.95, 0.44], [4.7, 0.42], [5.7, 0.26], [5.93, 0.05]], th: 0.022 };         // blade height; thickness drawn ×3 (real ≈ 4–8 mm)
  const bladeH = (s) => pw1(BL.h, s), bladeAng = (i, s, A) => i * Math.PI + phi(s) + A;            // world angle of blade i at s when the drum stands at angle A
  // s-positions where blade i crosses the fixed direction `ang` (drum angle A)
  const crossings = (A, ang, s0 = BL.s0, s1 = BL.s1) => { const o = []; for (const i of [0, 1]) { const c = ang - i * Math.PI - A; let k = Math.ceil((phi(s0) - c) / TAU); for (; c + k * TAU <= phi(s1); k++) o.push({ i, k, s: sOf(c + k * TAU) }); } return o.sort((a, b) => a.s - b.s); };
  // speed along the axis of everything a blade pushes, per rad of drum rotation (right-handed: + rotation → toward the front, −)
  const push = (s, w) => -w / (TAU / lead(s));

  // ---------------- concrete: free surface = a chord y·cosδ − x·sinδ = h(s); h falls along s with slope k (level line would be tan tilt)
  const segA = (r, h) => (h <= -r ? 0 : h >= r ? Math.PI * r * r : r * r * (Math.PI - Math.acos(h / r)) + h * Math.sqrt(r * r - h * h));
  const vol = (c, k, s0 = 0, s1 = DR.L) => { let v = 0; const n = 240; for (let i = 0; i < n; i++) { const s = lerp(s0, s1, (i + 0.5) / n); v += segA(R(s), c - k * s) * (s1 - s0) / n; } return v; };
  const solveC = (V, k) => { let a = -4, b = 6; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (vol(m, k) > V) b = m; else a = m; } return (a + b) / 2; };
  const VGEO = vol(9, 0), tT = Math.tan(DR.tilt), lipC = -DR.prof[DR.prof.length - 2][1] + DR.prof[DR.prof.length - 2][0] * tT, VWATER = vol(lipC, tT);
  const CON = { mix: { V: 8.5, k: tT + 0.05, d: 13 * DEG, saw: 0.05 }, rest: { V: 8.5, k: tT, d: 0, saw: 0 }, out: { V: 6.2, k: 0.045, d: -9 * DEG, saw: 0.13 } };
  for (const n in CON) CON[n].c = solveC(CON[n].V, CON[n].k);
  const conc = (m) => { if (m >= 0) { const a = CON.rest, b = CON.mix; return { c: lerp(a.c, b.c, m), k: lerp(a.k, b.k, m), d: b.d * m, saw: b.saw * m }; } const a = CON.rest, b = CON.out, u = -m; return { c: lerp(a.c, b.c, u), k: lerp(a.k, b.k, u), d: b.d * u, saw: b.saw * u }; };       // m: 1 mixing, 0 rest, −1 discharging
  // level on the cut plane x = 0 with the wedge each blade piles up in front of itself (moves with the blades)
  const level = (s, A, m) => { const q = conc(m), h = q.c - q.k * s; const a = -Math.PI / 2 - A - phi(s), f = (((a / Math.PI) % 1) + 1) % 1, amp = q.saw * sm(seg(s, 3.4, 5)) + q.saw * 0.35, w = m >= 0 ? f - 0.5 : 0.5 - f; return h + amp * w * sm(Math.min(1, 6 * Math.min(f, 1 - f))) * 1.6; };
  // one stone of the cut face, label j. Mixing: the bottom layer rides forward with the blades, the upper layer flows back (closed loops driven by the drum angle).
  // Discharging: every stone travels toward the mouth, the bottom layer (in the blades) fastest. ds/dA is always ≤ the speed of the blades.
  const hash = (i, k = 0) => { let t = (i * 0x9e3779b1 + k * 0x85ebca6b + 0x6d2b79f5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, fr = (x) => x - Math.floor(x), sq = (x) => x * (1.4 - 0.4 * x * x);
  const LOOP = 0.09;
  const topS = (A, m) => { let s = DR.L; for (; s > 0.3; s -= 0.02) if (level(s, A, m) > -R(s) + 0.01) { let a = s, b = Math.min(DR.L, s + 0.02); for (let i = 0; i < 7; i++) { const q = (a + b) / 2; if (level(q, A, m) > -R(q) + 0.01) a = q; else b = q; } return a; } return 0.3; };
  const TOPM = {}, topMin = (m) => { const k = m.toFixed(3); if (TOPM[k] === undefined) { let v = 9; for (let i = 0; i < 24; i++) v = Math.min(v, topS(i * TAU / 24, m)); TOPM[k] = v; } return TOPM[k]; };      // steady upper end of the concrete: stones must not follow the 2 cm steps of topS()
  const stone = (j, A, m, dir = m >= 0 ? 1 : -1) => { const e = 0.045; let s, v; if (dir > 0) { const c = Math.sqrt(hash(j, 81)), f = TAU * hash(j, 82) + LOOP * A, s1 = topMin(m) - 0.15; s = lerp(0.16, s1, 0.5 + 0.5 * c * sq(Math.cos(f))); v = 0.5 - 0.5 * c * sq(Math.sin(f)); } else { v = hash(j, 81); const a = phi(0.16), b = PHL; s = sOf(a + fr(hash(j, 82) - (0.9 - 0.5 * v) * A / (b - a)) * (b - a)); }
    const r = R(s), h = level(s, A, m); return { s, v, y: lerp(-r + e, Math.max(-r + e, h - e * 0.6), v), deep: h + r }; };
  const topStone = (j, A, m, dir = m >= 0 ? 1 : -1) => { const s1 = topMin(m), q = dir > 0 ? fr(hash(j, 91) + 0.1 * A) : fr(hash(j, 91) - 0.05 * A); return { s: lerp(0.2, s1, q), w: hash(j, 92), f: dir > 0 ? Math.min(1, 8 * Math.min(q, 1 - q)) : Math.min(1, 8 * q, 60 * (1 - q)) }; };
  // while the drum changes direction every stone changes from one flow to the other at its own moment: it sinks into the paste (size → 0) and comes up again in the new flow
  const turnM = (j) => lerp(0.62, -0.62, hash(j, 95)), flowOf = (j, m) => { const q = turnM(j), d = m - q; return { dir: d >= 0 ? 1 : -1, k: Math.min(1, Math.abs(d) / 0.22) }; };

  // ================================================================= DRIVE LINE
  const DP = { ratio: 135.3 };          // catalogue value; ours is made of whole teeth, see GB
  const GB = { m: [0.0032, 0.0032], st: [{ zs: 12, zp: 60, zr: 132, s: -0.42, w: 0.07 }, { zs: 15, zp: 69, zr: 153, s: -0.2, w: 0.1 }], n: 3 };
  GB.st.forEach((g, i) => { g.i = 1 + g.zr / g.zs; g.m = GB.m[i]; g.cd = (g.zs + g.zp) * g.m / 2; }); GB.ratio = GB.st[0].i * GB.st[1].i;
  // stage pose from its carrier angle a: planet i sits at a + i·120°, returns {sun, planets:[{a, rot}]}. Ring fixed with a tooth at 0. Teeth mesh exactly.
  const stage = (g, a) => ({ sun: a + a * g.zr / g.zs + Math.PI * g.zp / g.zs, pl: [0, 1, 2].map((i) => { const q = a + i * TAU / 3; return { a: q, rot: q - q * g.zr / g.zp - Math.PI / g.zp }; }) });
  // everything on the truck follows from the drum angle A (turns together, reverses together) and the engine angle E (never reverses)
  const drive = (A) => { const c2 = A, s2 = stage(GB.st[1], c2), s2free = c2 * GB.st[1].i, c1 = s2free, s1 = stage(GB.st[0], c1), motor = c1 * GB.st[0].i; return { drum: A, c2, s2, c1, s1, motor, roller: -A * DR.ringR / DR.rolR, oil: motor * 0.045 / TAU }; };       // oil: metres the arrows in the hose move per motor turn (shown scale, minh hoạ)
  const HOSE = { r: 0.033 };
  // engine → PTO shaft → pump (behind the cab, left), motor on the front of the gearbox
  const EN = { z: -0.35, y: 1.02, pto: [-0.34, 1.36, 0.62], pump: [-0.34, 1.36, 1.22] }, MO = { s0: -0.62, s1: -0.98 };
  const pumpPort = (h) => [EN.pump[0] + (h ? 0.05 : -0.05), EN.pump[1] + 0.15, EN.pump[2] + 0.17], motPort = (h) => dw([-0.15, h ? 0.05 : -0.06, -0.86]);
  const hosePts = (h) => { const a = pumpPort(h), b = motPort(h), o = h ? 0 : -0.11; return [a, add(a, [-0.01, 0.12, 0.02]), [-0.62 + o, 1.86 + (h ? 0.06 : -0.03), 1.33 + (h ? 0.05 : 0)], add(b, [-0.2, 0.0, 0.03]), b]; };            // 0: hose A, 1: hose B; both run pump → motor in their own parameter
  const oilDir = (lever) => [Math.sign(lever), -Math.sign(lever)];    // +1: oil runs pump → motor. A carries pressure while mixing, B while discharging

  // ================================================================= SCREW comparison (own frame like the drum: +z = head = mouth side, right-handed)
  const SCR = { p: 0.34, r: 0.2, rc: 0.125, L: 2.3 };
  const screwTravel = (B) => ({ screw: B * SCR.p / TAU, block: -B * SCR.p / TAU });      // block fixed → the screw moves by .screw; screw held → the block moves by .block   (B > 0 counter-clockwise seen from the head)

  // ================================================================= DELIVERY: mouth → collector → chute → formwork
  const lip = dw([0, -0.5, 6.02]);
  const CH = { a: [0, 2.12, 8.18], b: [0, 1.22, 10.35], r: 0.21, floor: 0.12, form: [0, 0, 11.45], fx: 1.7, fz: 1.35 };
  CH.d = norm(sub(CH.b, CH.a)); CH.L = len(sub(CH.b, CH.a));
  // centre line of the stream from the lip to the formwork; s in metres of travel. v: speed (m/s) at s
  const STREAM = (() => { const P = [], v0 = [0, 0, 0.45]; let p = lip.slice(), v = v0.slice(), T = 0; const dt = 0.004; const pushP = (ph) => P.push({ p: p.slice(), v: len(v), t: T, ph });
    while (p[1] > CH.a[1] - 0.05 && T < 3) { pushP('drop'); v[1] -= 9.8 * dt; p = add(p, v, dt); T += dt; }
    const on = [0, CH.a[1] - 0.12, p[2]]; let q = Math.max(0.02, (on[2] - CH.a[2]) / CH.d[2]), sp = 1.0; while (q < CH.L) { p = add(add(CH.a, CH.d, q), [0, -0.12, 0]); v = CH.d.map((x) => x * sp); pushP('chute'); q += sp * dt; sp = Math.min(1.7, sp + 0.5 * dt); T += dt; }
    v = CH.d.map((x) => x * sp); while (p[1] > CH.floor - 0.05) { p = add(p, v, dt); v[1] -= 9.8 * dt; T += dt; pushP('fall'); } return P; })();
  const HEAP = [0, STREAM.find((q) => q.ph === 'fall' && q.p[1] < 0.24).p[2] + 0.03];        // the heap in the formwork grows where the stream lands; the stream ends inside it
  const STT = STREAM[STREAM.length - 1].t, stream = (t) => STREAM[clamp(Math.round(t / STT * (STREAM.length - 1)), 0, STREAM.length - 1)];

  // ================================================================= CLOCK: narration cues
  const LN = {}; for (const l of G.TBL) LN[l[0]] = l;
  const L0 = (id) => LN[id][1], L1 = (id) => LN[id][2], W = (id, w, n = 1) => { for (const [x, t] of LN[id][3]) if (x === w && --n === 0) return t; throw new Error(`word ${w} not in ${id}`); };
  const cut = (id) => L0(id) - 0.18, DUR = 118.6;
  const T = {
    rev2: [W('hook2', 'quay') - 0.05, W('hook2', 'lại') + 0.5], spill2: W('hook2', 'trào') - 0.15, why2: W('hook2', 'vì') - 0.05,
    still: W('why1', 'để') - 0.45, sink: [W('why1', 'chìm') - 0.35, W('why1', 'nổi') + 0.5], hard: [W('why1', 'rồi') + 0.05, W('why1', 'cứng') + 0.2],
    open: [W('cut1', 'cắt'), W('cut1', 'cắt') + 0.85], glow: W('cut1', 'hai') - 0.05,
    in3: [W('screw1', 'vặn') - 0.1, W('screw1', 'vào') + 0.25], out3: [W('screw1', 'vặn', 2) - 0.05, W('screw1', 'ra') + 0.35], pair: W('screw1', 'hai') - 0.09,
    push: W('mix1', 'đẩy'), back: W('mix1', 'trượt'), push2: W('mix1', 'đẩy', 2), lean: W('tilt1', 'nghiêng') - 0.1, high: W('tilt1', 'miệng') - 0.05, deep: W('tilt1', 'nằm') - 0.05,
    rev5: [W('out1', 'quay') - 0.1, W('out1', 'lại') + 0.6], lift: W('out1', 'nâng') - 0.1, lip5: W('out1', 'tới') - 0.12,
    cabG: [W('drive1', 'động') - 0.15, W('drive1', 'động') + 0.65], cab0: [L0('fly1') + 0.45, L0('fly1') + 1.35],
    eng: W('fly1', 'động') - 0.05, pump: W('fly1', 'máy') - 0.05, press: W('fly1', 'ép'), hose: W('fly1', 'ống') - 0.1, mot: W('fly1', 'mô') - 0.05,
    fast: [W('fly2', 'mô') - 0.1, W('fly2', 'mô') + 0.55], box: [W('fly2', 'hộp') - 0.05, W('fly2', 'hộp') + 0.8], slow: W('fly2', 'chậm') - 0.05, shut: [W('fly2', 'rất', 2) - 0.2, W('fly2', 'rất', 2) + 0.55], whole: W('fly2', 'xoay') - 0.1,
    rear: [L0('fly3') - 0.15, L0('fly3') + 0.65], rol: W('fly3', 'hai') - 0.05,
    lev: [W('rev1', 'gạt') - 0.05, W('rev1', 'gạt') + 0.6], oil: [W('rev1', 'chảy') - 0.45, W('rev1', 'ngược') + 0.05], drm: [W('rev1', 'chảy') - 0.1, W('rev1', 'chiếc') + 0.05],
    mixE: W('end', 'trộn') - 0.3, revE: [W('end', 'quay', 2) - 0.05, W('end', 'lại') + 0.4], spillE: W('end', 'đổ') - 0.1, seeE: [W('end', 'hai') - 0.2, W('end', 'hai') + 0.45], hideE: [L1('end') + 0.7, L1('end') + 1.5],
  };
  // SHOT: t0 = cut; set = what is built; w = drum speed (rad/s): start value and changes [from, to, new value]; 3,5 rpm on the road (sources: 2–4 rpm), slowed down where gears are seen
  const SHOT = [
    { id: 'hook1', t0: 0, set: 'road', w: 0.37 }, { id: 'hook2', t0: cut('hook2'), set: 'site', w: 0.37, dw: [[...T.rev2, -0.9]] }, { id: 'why1', t0: cut('why1'), set: 'jar', w: 0.5, dw: [[T.still, T.still + 0.9, 0]] }, { id: 'why2', t0: cut('why2'), set: 'jar', w: 0.42 },
    { id: 'cut1', t0: cut('cut1'), set: 'cut', w: 0.37 }, { id: 'screw1', t0: cut('screw1'), set: 'screw', w: 0 }, { id: 'screw1b', line: 'screw1', t0: T.pair, set: 'pair', w: -0.8 }, { id: 'mix1', t0: cut('mix1'), set: 'cut', w: 0.6 }, { id: 'tilt1', t0: cut('tilt1'), set: 'tilt', w: 0.37 },
    { id: 'out1', t0: cut('out1'), set: 'cut', w: 0.5, dw: [[...T.rev5, -0.8]] }, { id: 'out2', t0: cut('out2'), set: 'site', w: -0.9 },
    { id: 'fly', line: 'drive1 fly1 fly2 fly3', t0: cut('drive1'), set: 'drive', w: 0.5, dw: [[W('fly1', 'gắn'), T.fast[0], 0.12], [W('fly2', 'phải') - 0.25, W('fly2', 'hộp') - 0.1, 0.036], [T.shut[1] - 0.05, T.shut[1] + 1.0, 0.5]] },
    { id: 'rev1', t0: cut('rev1'), set: 'rev', w: 0.6 }, { id: 'rev1b', line: 'rev1', t0: W('rev1', 'dầu') - 0.12, set: 'drive', w: 0.6, dw: [[...T.drm, -0.7]] }, { id: 'end', t0: cut('end'), set: 'site', w: 0.6, dw: [[...T.revE, -0.9]] },
  ];
  const N = SHOT.length; SHOT.forEach((s, i) => { s.t1 = i < N - 1 ? SHOT[i + 1].t0 : DUR; });
  const shot = (t) => { let i = N - 1; while (i > 0 && t < SHOT[i].t0 - 1e-6) i--; return i; }, IDX = Object.fromEntries(SHOT.map((s, i) => [s.id, i]));
  const ramp = (v, L, t) => { for (const [a, b, q] of L || []) v = lerp(v, q, sm(seg(t, a, b))); return v; };
  const speed = (t) => { const S = SHOT[shot(t)]; return ramp(S.w, S.dw, t); };                       // drum, rad/s, + = mixing
  const OILD = [[...T.oil, -0.7]], oilSpeed = (t) => { const S = SHOT[shot(t)]; return S.id === 'rev1b' ? ramp(S.w, OILD, t) : speed(t); };      // the oil turns round a moment before motor, gears and drum (those three are one gear train and always turn together)
  const screwSpeed = (t) => ramp(-1.1, [[T.in3[0], T.in3[0] + 0.45, -8.2], [T.in3[1] - 0.45, T.in3[1], -0.35], [T.out3[0], T.out3[0] + 0.45, 8.2], [T.out3[1] - 0.45, T.out3[1], 0.5]], t);
  const integ = (f) => { const H = 1 / 240, n = Math.ceil(DUR / H) + 2, a = new Float64Array(n + 1); for (let i = 0; i < n; i++) a[i + 1] = a[i] + f((i + 0.5) * H) * H; return (t) => { const x = clamp(t, 0, DUR + H) / H, i = Math.floor(x); return lerp(a[i], a[i + 1], x - i); }; };
  const angA = integ(speed), angO = integ(oilSpeed), angB = integ((t) => (t > SHOT[IDX.screw1].t0 && t < T.pair ? screwSpeed(t) : 0));
  const lever = (t) => { const S = SHOT[shot(t)], q = { hook2: [[T.rev2[0] - 0.4, T.rev2[0] + 0.1, -1]], out1: [[T.rev5[0] - 0.4, T.rev5[0] + 0.1, -1]], rev1: [[...T.lev, -1]], end: [[T.revE[0] - 0.4, T.revE[0] + 0.1, -1]] }[S.id]; return S.id === 'out2' || S.id === 'screw1b' || S.id === 'rev1b' ? -1 : ramp(1, q, t); };
  // concrete: 1 mixing … −1 discharging. It follows the drum with a delay: the blades have to carry it up first
  const flowM = (t) => { const id = SHOT[shot(t)].id; return id === 'hook2' ? ramp(1, [[T.rev2[0] + 0.35, T.spill2 + 0.1, -1]], t) : id === 'out1' ? ramp(1, [[T.rev5[0] + 0.2, T.rev5[1] + 0.2, 0.1], [T.rev5[1], W('out1', 'nâng'), -0.34], [W('out1', 'từ') - 0.35, T.lip5 - 0.15, -1]], t) : id === 'end' ? ramp(1, [[T.revE[0] + 0.2, T.spillE + 0.1, -1]], t) : id === 'out2' || id === 'screw1b' ? -1 : 1; };
  const pourT = (t) => ({ hook2: t - T.spill2, out1: t - T.lip5, out2: 60, end: t - T.spillE }[SHOT[shot(t)].id] ?? -1);                // seconds since the first concrete went over the lip (< 0: none)
  const heap = (t) => { const id = SHOT[shot(t)].id; return id === 'out2' ? lerp(0.55, 0.78, seg(t, SHOT[IDX.out2].t0, SHOT[IDX.out2].t1)) : id === 'end' ? lerp(0.8, 1, seg(t, T.spillE + STT, DUR)) : 0; };
  const bump = (t, a, b, r = 0.3) => sm(seg(t, a, a + r)) * (1 - sm(seg(t, b, b + r)));
  // everything that fades or lights up
  const fx = (t) => { const id = SHOT[shot(t)].id, fl = id === 'fly', o = { cab: 1, rear: 1, box: 1, mot: 1, shell: 1, half: 0, blade: 0.12, pump: 0, eng: 0, oilG: 0, motG: 0, rol: 0, lev: 0, sep: 0, hard: 0 };
    if (fl) { o.cab = lerp(1, 0.16, sm(seg(t, ...T.cabG))) * (1 - sm(seg(t, ...T.cab0))); o.rear = 1 - sm(seg(t, ...T.rear)); o.box = 1 - sm(seg(t, ...T.box)) + sm(seg(t, ...T.shut)); o.mot = 1 - 0.75 * sm(seg(t, ...T.fast)) - 0.11 * sm(seg(t, ...T.box)) + 0.86 * sm(seg(t, ...T.shut)); o.eng = bump(t, T.cabG[0], T.cabG[1] + 0.6) + bump(t, T.eng, T.pump); o.pump = bump(t, T.pump, T.hose); o.oilG = bump(t, T.press, T.mot + 0.6); o.motG = bump(t, T.mot, T.fast[0] + 1); o.rol = bump(t, T.rol, L1('fly3') - 0.6); }
    if (id === 'rev1b') { o.cab = 0; o.oilG = bump(t, T.oil[0], T.oil[1] + 0.4); } if (id === 'rev1') o.lev = bump(t, W('rev1', 'cần') - 0.1, 200);
    if (id === 'cut1') { o.half = sm(seg(t, T.open[0], T.open[0] + 0.3)); o.shell = 1 - sm(seg(t, T.open[0] + 0.12, T.open[1])); o.blade = 0.1 + 0.75 * sm(seg(t, T.glow, T.glow + 0.35)) - 0.4 * sm(seg(t, T.glow + 1.5, T.glow + 2.6)); }
    if (['screw1b', 'mix1', 'tilt1', 'out1'].includes(id)) { o.half = 1; o.shell = 0; } if (id === 'out1') o.blade = 0.12 + 0.45 * bump(t, W('out1', 'hai') - 0.05, W('out1', 'ấy') + 0.5);
    if (id === 'end') { const u = sm(seg(t, ...T.seeE)) - sm(seg(t, ...T.hideE)); o.half = sm(clamp(u * 2.2)); o.shell = 1 - sm(clamp((u - 0.25) / 0.75)); o.blade = 0.12 + 0.6 * u; }
    if (id === 'why1') { o.sep = sm(seg(t, ...T.sink)); o.hard = sm(seg(t, ...T.hard)); } return o; };
  const state = (t) => { t = clamp(t, 0, DUR - 1e-4); const i = shot(t), S = SHOT[i], A = angA(t), dr = drive(A); dr.oil = drive(angO(t)).oil; return { t, i, S, id: S.id, x: t - S.t0, z: (t - S.t0) / (S.t1 - S.t0), lever: lever(t), flow: S.id === 'rev1b' ? clamp(oilSpeed(t) / 0.6, -1, 1) : lever(t), A, w: speed(t), wo: oilSpeed(t), B: angB(t) - (t >= T.pair ? 0.55 * (t - T.pair) * 3 : 0), m: flowM(t), pour: pourT(t), heap: heap(t), eng: 2.2 * t, dr, fx: fx(t) }; };

  // ================================================================= CAMERAS
  const project = (c, p) => { const f = norm(sub(c.tgt, c.pos)), r = norm(cross(f, c.up)), u = cross(r, f), d = sub(p, c.pos), xc = dot(d, r), yc = dot(d, u), zc = dot(d, f), k = (c.vp[3] / 2) / Math.tan(c.fov * Math.PI / 360); return [c.vp[0] + c.vp[2] / 2 + xc / zc * k, c.vp[1] + c.vp[3] / 2 - yc / zc * k, zc]; };
  // camera that looks along −dir and holds all points P inside the screen box [x0, x1, y0, y1]
  const fit = (P, dir, box, fov = 38) => { const d = norm(dir), mid = P.reduce((q, p) => add(q, p, 1 / P.length), [0, 0, 0]); let tgt = mid, D = 12; for (let i = 0; i < 90; i++) { const c = { pos: add(tgt, d, D), tgt, up: [0, 1, 0], fov, vp: [0, 0, 1080, 1920] }, q = P.map((p) => project(c, p)); if (q.some((v) => v[2] < 0.3)) { D *= 1.3; continue; } const x0 = Math.min(...q.map((v) => v[0])), x1 = Math.max(...q.map((v) => v[0])), y0 = Math.min(...q.map((v) => v[1])), y1 = Math.max(...q.map((v) => v[1])), k = Math.max((x1 - x0) / (box[1] - box[0]), (y1 - y0) / (box[3] - box[2])), f = d.map((v) => -v), r = norm(cross(f, [0, 1, 0])), u = cross(r, f), m = D * Math.tan(fov * DEG / 2) / 960; tgt = add(add(tgt, r, ((x0 + x1) / 2 - (box[0] + box[1]) / 2) * m * 0.8), u, -((y0 + y1) / 2 - (box[2] + box[3]) / 2) * m * 0.8); D *= Math.pow(k, 0.6); } return { p: add(tgt, d, D), t: tgt, f: fov }; };
  const boxP = (x0, x1, y0, y1, z0, z1) => [x0, x1].flatMap((x) => [y0, y1].flatMap((y) => [z0, z1].map((z) => [x, y, z]))), ringP = (s, r) => Array.from({ length: 12 }, (_, i) => dw([r * Math.cos(i * TAU / 12), r * Math.sin(i * TAU / 12), s]));
  const halfP = [0.07, 0.2, 1.5, 2.95, 3.95, 6].flatMap((s) => ringP(s, R(s)).filter((p) => p[0] > -0.01)), drumP = [0.07, 0.2, 1.5, 2.95, 3.95, 6].flatMap((s) => ringP(s, R(s)));
  const jarP = boxP(-0.95, 0.95, 0.15, 1.62, -0.55, 0.55), truckP = [...boxP(-1.25, 1.25, 0, 3.35, -1.6, 0.7), ...drumP, [0.7, 0.1, 7.1], [-0.7, 0.1, 7.1], [0, 4.0, 8.2]], SW = { th: -112 * DEG, z: 8.0 }, swing = (p) => { const c = Math.cos(SW.th), n = Math.sin(SW.th), z = p[2] - SW.z; return [p[0] * c + z * n, p[1], SW.z - p[0] * n + z * c]; }, formP = boxP(-CH.fx, CH.fx, 0, 0.36, CH.form[2] - CH.fz, CH.form[2] + CH.fz);
  const BOX = [70, 1000, 600, 1470], endP = [...truckP, ...formP.map(swing), ...[[2.5, 0, 11.05], [2.5, 1.75, 11.05], [-2.45, 0, 11.7], [-2.45, 1.8, 11.7]].map(swing)];      // end: the chute is swung to the left side of the truck (swing), so truck, formwork and workers fit one tall picture
  // the continuous take: whole truck → engine → pump → hoses + motor → opened gearbox → along the drum → rear rollers. KEY = camera poses, UT = when each is reached (pchip through both: no overshoot, slow start, ramp, soft stops)
  const KEY = [
    fit(truckP, [-0.62, 0.36, -0.8], [50, 955, 600, 1470]), fit([...boxP(-0.4, 0.4, 0.6, 1.5, -1.15, 0.5), EN.pump], [-0.75, 0.62, -0.42], [70, 960, 620, 1400]), fit([...boxP(-0.5, -0.1, 1.15, 1.55, 0.85, 1.55), motPort(0)], [-0.8, 0.52, -0.42], BOX),
    fit([...ringP(-0.1, 0.36), ...ringP(-1.0, 0.13), add(EN.pump, [0, -0.17, -0.15]), add(EN.pump, [0, -0.1, 0.3]), [-0.76, 1.8, 1.35]], [-0.85, 0.42, -0.42], [70, 1000, 620, 1470]), fit([...ringP(-0.5, 0.28), ...ringP(-0.12, 0.3)], [-0.62, 0.42, -0.72], [70, 980, 590, 1115]),
    fit([...ringP(-0.3, 0.35), ...ringP(1.5, 1.15)], [-0.86, 0.42, -0.25], BOX), fit(drumP, [-0.86, 0.36, 0.05], [30, 1000, 600, 1470]), fit([...ringP(4, 0.98), ...ringP(6, 0.55)], [-0.72, 0.16, 0.62], BOX), fit([...ringP(DR.ringS, 0.62), ...ringP(6, 0.57), dw([-0.75, -1.05, DR.ringS]), dw([0.75, -1.05, DR.ringS])], [-0.42, 0.06, 0.9], [60, 985, 580, 1440]),
  ];
  const UT = [[cut('drive1'), 0], [L1('drive1') - 0.6, 0.06], [T.eng + 0.05, 0.97], [T.eng + 0.4, 1.0], [T.pump + 0.55, 1.5], [T.pump + 1.5, 1.98], [T.hose, 2.05], [T.mot + 0.2, 2.96], [W('fly2', 'phải') - 0.1, 3.05], [W('fly2', 'bánh') + 0.05, 3.96], [T.shut[0] + 0.15, 4.04], [T.whole - 0.6, 4.38], [T.whole + 0.05, 5.0], [T.whole + 0.75, 5.75], [L0('fly3') + 0.1, 6.15], [T.rol - 0.75, 6.65], [T.rol + 0.5, 7.9], [cut('rev1'), 8]];
  const pch = (X, Y, x) => { const n = X.length; x = clamp(x, X[0], X[n - 1]); let i = 0; while (i < n - 2 && x > X[i + 1]) i++; const h = (k) => X[k + 1] - X[k], d = (k) => (Y[k + 1] - Y[k]) / h(k), m = (k) => { if (k === 0) return d(0) * 0.4; if (k === n - 1) return d(n - 2); const a = d(k - 1), b = d(k); if (a * b <= 0) return 0; const w1 = 2 * h(k) + h(k - 1), w2 = h(k) + 2 * h(k - 1); return (w1 + w2) / (w1 / a + w2 / b); }, H = h(i), u = (x - X[i]) / H, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * Y[i] + (u3 - 2 * u2 + u) * H * m(i) + (3 * u2 - 2 * u3) * Y[i + 1] + (u3 - u2) * H * m(i + 1); };
  const UX = UT.map((q) => q[0]), UY = UT.map((q) => q[1]), KX = KEY.map((_, i) => i), KD = KEY.map((k) => sub(k.p, k.t)), flyU = (t) => pch(UX, UY, t);
  // target and viewing direction run through the keys, the distance in log scale (a zoom that feels even)
  const fly = (u) => { const f = (g) => pch(KX, KEY.map(g), u), t = [0, 1, 2].map((j) => f((k) => k.t[j])), d = norm([0, 1, 2].map((j) => pch(KX, KD.map((k) => k[j] / len(k)), u))), D = Math.exp(pch(KX, KD.map((k) => Math.log(len(k))), u)); return { pos: add(t, d, D), tgt: t, fov: 38 }; };
  const HERO = [-0.54, -0.05, 0.84], heroF = 44, chuteP = [[0.2, 1.7, 9.0], [-0.2, 1.7, 9.0]];
  // [start, end] pose of every other shot; the move runs over the whole shot
  const near = (c, k) => ({ p: V3(c.p, c.t, k), t: c.t, f: c.f });
  const cut0 = fit(halfP, HERO, [45, 915, 625, 1430], heroF), out0 = fit([...halfP, ...ringP(6.2, 0.75), ...chuteP], HERO, [50, 940, 590, 1450], heroF);
  const revF = [[-2.05, 0.7, 7.0], [-1.7, 1.95, 7.0], [-0.55, 1.0, 7.0], [-0.9, 2.05, 6.6]], jar1 = fit(jarP, [-0.3, 0.42, 1], [85, 940, 610, 1410]);
  const CAMS = {
    hook1: [fit(truckP, [-0.62, 0.22, -0.8], [40, 990, 600, 1470]), fit(truckP, [-0.74, 0.2, -0.66], [40, 980, 600, 1470])],
    hook2: [fit([...ringP(6, 0.62), dw([0, -1.2, 6.4])], [-0.34, 0.1, 0.94], [150, 930, 600, 1420]), fit([...ringP(6, 0.6), dw([0, -1.1, 6.4])], [-0.44, 0.16, 0.9], [150, 930, 600, 1420])],
    why1: [jar1, near(jar1, 0.05)], why2: [fit(jarP, [0.45, 0.3, 1], [70, 960, 600, 1420]), fit(jarP, [0.35, 0.34, 1], [70, 960, 600, 1420])], cut1: [near(cut0, -0.05), cut0], screw1: [fit(boxP(-0.35, 0.72, 0.28, 1.72, -1.5, 1.75), [-0.8, 0.5, 0.62], [70, 960, 600, 1440]), fit(boxP(-0.35, 0.72, 0.28, 1.72, -1.5, 1.5), [-0.86, 0.46, 0.56], [70, 960, 600, 1440])],
    screw1b: [fit(halfP, HERO, [130, 860, 655, 1140], heroF)], mix1: [cut0, near(cut0, 0.04)], tilt1: [fit([...drumP, dw([0, 0, -1.0]), [0, 0, 5]], [-1, 0.06, -0.06], [30, 1040, 600, 1440]), fit([...drumP, dw([0, 0, -0.6]), [0, 0, 5]], [-1, 0.06, 0.06], [30, 1040, 600, 1440])], out1: [out0, near(out0, 0.03)],
    out2: [fit([[0, 2.9, 7.9], ...formP, [2.3, 1.7, 12.0]], [-0.78, 0.36, 0.62], [40, 955, 590, 1480]), fit([[0, 2.9, 7.9], ...formP, [2.3, 1.7, 12.0]], [-0.86, 0.33, 0.5], [40, 955, 590, 1480])],
    rev1: [fit(revF, [-0.2, 0.13, 1], [110, 960, 620, 1500]), fit(revF, [-0.3, 0.1, 1], [110, 960, 620, 1500])], rev1b: [KEY[3], KEY[5]],
    end: [fit(endP, [-0.80, 0.3, 0.5], [45, 985, 590, 1490], 50), fit(endP, [-0.74, 0.28, 0.58], [45, 1005, 590, 1490], 50)],
  };
  const mix2 = (a, b, u) => { const da = sub(a.p, a.t), db = sub(b.p, b.t), d = norm(V3(norm(da), norm(db), u)), D = Math.exp(lerp(Math.log(len(da)), Math.log(len(db)), u)), t = V3(a.t, b.t, u); return { pos: add(t, d, D), tgt: t, fov: lerp(a.f, b.f, u) }; };
  const cam = (t) => { const s = state(t), q = CAMS[s.id], c = s.id === 'fly' ? fly(flyU(s.t)) : q.length < 2 ? { pos: q[0].p, tgt: q[0].t, fov: q[0].f } : mix2(q[0], q[1], s.id === 'rev1b' ? sm(seg(s.t, T.oil[1] - 0.1, T.oil[1] + 1.3)) : lerp(s.z, sm(s.z), 0.5)); return { ...c, up: [0, 1, 0], vp: [0, 0, 1080, 1920] }; };
  // what must be seen in each shot (layoutcheck: above y 1500, and left of x 960 in the lower half)
  const FOCUS = { hook1: () => truckP, hook2: () => ringP(6, 0.55), why1: () => jarP, why2: () => jarP, cut1: () => halfP, screw1: (s) => [[0, 1, 1.55 + screwTravel(s.B).screw + 0.27], [0, 0.28, 0], [0.7, 0.3, 0]], screw1b: () => halfP, mix1: () => halfP, tilt1: () => halfP, out1: () => [...halfP, ...chuteP], out2: () => formP, rev1: () => [[-1.72, 0.8, 7.0], [-1.15, 1.6, 7.0], [-1.72, 1.8, 7.0]], rev1b: (s) => (s.t < T.oil[1] ? [...ringP(-0.5, 0.26), EN.pump] : ringP(-0.5, 0.26)), end: () => endP,
    fly: (s) => (s.t < L1('drive1') - 0.4 ? truckP : s.t > T.eng && s.t < T.pump - 0.12 ? [...boxP(-0.4, 0.4, 0.6, 1.5, -1.15, 0.5)] : s.t > T.pump + 1.3 && s.t < T.hose ? [EN.pump, add(EN.pump, [0, -0.2, 0.2])] : s.t > T.mot + 0.2 && s.t < T.fast[1] ? [...ringP(-1, 0.13), ...ringP(-0.5, 0.26), EN.pump] : s.t > T.box[0] + 0.2 && s.t < T.shut[0] ? [...ringP(-0.5, 0.26), ...ringP(-0.1, 0.33)] : s.t > T.rol + 0.45 ? [-1, 1].flatMap((d) => { const a = -Math.PI / 2 + d * DR.rolA, r = DR.ringR + DR.rolR; return [dw([r * Math.cos(a) + d * 0.15, r * Math.sin(a) - 0.15, DR.ringS])]; }) : []) };
  const focus = (t) => { const s = state(t); return (FOCUS[s.id] || (() => []))(s); };

  G.TB = { TAU, DEG, clamp, lerp, seg, sm, add, sub, dot, cross, len, norm, V3, pw1, DR, R, dw, ddir, wd, lead, phi, PHL, sOf, BL, bladeH, bladeAng, crossings, push, segA, vol, VGEO, VWATER, CON, conc, level, topS, hash, fr, stone, topStone, flowOf, STONE_LOOP: LOOP, DP, GB, stage, drive, HOSE, EN, MO, pumpPort, motPort, hosePts, oilDir, SCR, screwTravel, lip, CH, HEAP, STREAM, STT, stream, L0, L1, W, T, SHOT, IDX, N, DUR, shot, speed, oilSpeed, screwSpeed, state, fx, bump, KEY, UT, fly, flyU, CAMS, cam, project, fit, focus, SW, swing };
})(typeof window !== 'undefined' ? window : globalThis);
