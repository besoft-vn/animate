// Physics and geometry checks on mc-time.js (no browser). usage: node tools/simcheck.mjs      The mesh checks are in tools/simcheck3d.cjs
import fs from 'node:fs'; import vm from 'node:vm';
for (const f of ['mc-lines.js', 'mc-time.js']) vm.runInThisContext(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8')); const K = MC, V = K.V; let bad = 0;
const ok = (n, c, s = '') => { if (!c) bad++; console.log((c ? 'ok   ' : 'FAIL ') + n + (s !== '' ? ': ' + s : '')); }, near = (a, b, e) => Math.abs(a - b) <= e, f = (x, d = 2) => (+x).toFixed(d);
// 1. numbers of the narration
ok('40 km/h = about 11 m per second', near(K.V40, 11.1, 0.05), f(K.V40));
ok('distance in the 1 s reaction', near(K.brakeDist(K.REACT), 11.1, 0.1), f(K.brakeDist(1)) + ' m');
const tot = K.brakeDist(20); ok('braking about 10 m, total more than 20 m', near(tot - K.V40, 10, 0.05) && tot > 20, f(tot - K.V40) + ' + ' + f(K.V40) + ' = ' + f(tot) + ' m at ' + f(K.DEC) + ' m/s²');
ok('brake curve never goes back', (() => { let p = -1; for (let t = 0; t < 6; t += 0.01) { const d = K.brakeDist(t); if (d < p - 1e-9) return false; p = d; } return true; })());
ok('door 8 m ahead is reached before the reaction ends', K.THIT < K.REACT && near(K.THIT, 0.72, 0.005), f(K.THIT) + ' s ("chỉ một giây nữa")');
ok('door is fully open at contact', K.swing(K.THIT) === K.DOOR.max, f(K.DOOR.max / K.DEG, 0) + '°, sticks out ' + f(K.doorOut(K.DOOR.max)) + ' m (source 0.90–1.05)');
ok('the bike\'s line runs into the open door', K.BIKE.x > K.SIDE - K.doorOut(K.DOOR.max), 'tyre is ' + f(K.SIDE - K.BIKE.x) + ' m from the car');
// 2. crash: positions against time and speed
{ let gapMin = 9, gapAfter = 0, back = 0, thBack = 0, dv = 0, p = null; const h = 0.001;
  for (let t = -0.5; t < 1.6; t += h) { const s = K.crash(t), tip = s.bike.z - K.BIKE.L2, g = tip - K.doorFace(s.th, ...K.wheelX(K.BIKE.x)) + 0.9 * K.dent(K.BIKE.R, 0.79, s.bend || 0); gapMin = Math.min(gapMin, g); if (t > K.THIT) gapAfter = Math.max(gapAfter, Math.abs(g));
    if (p) { if (s.bike.z > p.bike.z + 1e-9) back++; if (s.th < p.th - 1e-9) thBack++; dv = Math.max(dv, Math.abs((p.bike.z - s.bike.z) / h - (p.bike.v + s.bike.v) / 2)); } p = s; }
  ok('bike moves at the stated speed (crash)', dv < 0.6, 'largest difference ' + f(dv, 3) + ' m/s'); ok('bike never moves backwards, door never swings back', !back && !thBack);
  ok('tyre never enters the door', gapMin > -0.004, 'smallest gap ' + f(gapMin * 1000, 1) + ' mm'); ok('tyre stays on the bent door after contact', gapAfter < 0.012, 'largest gap ' + f(gapAfter * 1000, 1) + ' mm; door pushed to ' + f(p.th / K.DEG, 0) + '°, bike ' + f(K.ZHIT + K.BIKE.L2 - p.bike.z) + ' m further'); }
// 3. swerve
{ let clr = 9, back = 0, dv = 0, p = null, carGap = 9; const h = 0.002;
  for (let t = 0; t < 3.95; t += h) { const s = K.swerve(t), b = s.bike, D = K.doorPt([0, 0, K.DOOR.L], s.th), tip = K.CAR.x + D[0]; if (Math.abs(b.z - D[2]) < 1.0) clr = Math.min(clr, tip - (b.x + K.BIKE.bar + 0.05)); carGap = Math.min(carGap, s.car2.z - 2.2 - (b.z + 0.95));
    if (p) { if (b.z > p.bike.z + 1e-9 || s.car2.z > p.car2.z + 1e-9) back++; dv = Math.max(dv, Math.abs((p.bike.z - b.z) / h - (b.v + p.bike.v) / 2)); } p = s; }
  ok('swerve: bike passes beside the door', clr > 0, f(clr) + ' m clearance'); ok('swerve: speed matches, nothing goes back', dv < 0.05 && !back, f(dv, 3)); ok('swerve: second car does not touch the rider in the shown part', carGap > 1, 'smallest gap ' + f(carGap) + ' m');
  const s = K.swerve(2.63); ok('swerve: rider lies in the path of the second car', s.bike.x < K.ROAD.park && Math.abs(s.bike.x - s.car2.x) < 1.8, 'x ' + f(s.bike.x) + ' / car ' + f(s.car2.x)); }
// 4. the whole film, every 1/60 s: everything on the road drives to −z only, wheels turn with the distance, door/hand/camera are continuous inside a shot
{ let p = null, head = 9, headAt = 0; const N = Object.fromEntries('back wheel hand door headTurn camJump camTurn house'.split(' ').map((k) => [k, []])), mx = { hand: 0, turn: 0 }; const h = 1 / 60;
  for (let i = 0; i * h < K.DUR; i++) { const t = i * h, s = K.state(t), same = p && p.shot === s.shot, at = f(t) + ' ' + s.shot.id;
    if (same) { for (const k of ['bike', 'car2']) if (s[k] && p[k]) { if (s[k].z > p[k].z + 1e-9) N.back.push(k + ' ' + at); }
      if (s.carZ > p.carZ + 1e-9) N.back.push('car ' + at);
      if (s.bike && p.bike) { const step = Math.hypot(s.bike.x - p.bike.x, s.bike.z - p.bike.z), roll = s.bike.dist - p.bike.dist; if (roll < -1e-9 || Math.abs(roll - (p.bike.z - s.bike.z)) > 0.02 && s.shot.id !== 'swerve1') N.wheel.push(at); }
      if (Math.abs(s.th - p.th) / K.DEG > 7) N.door.push(at);
      for (const w of ['drv', 'pas']) if (s[w] && p[w]) { for (const q of [0, 1]) { const d = V.len(V.sub(s[w].hands[q].p, p[w].hands[q].p)) / h; mx.hand = Math.max(mx.hand, d); if (d > 3.2) N.hand.push(at); } const y = Math.abs(s[w].headYaw - p[w].headYaw) / K.DEG / h; mx.turn = Math.max(mx.turn, y); if (y > 260) N.headTurn.push(at); }
      const a = V.nrm(V.sub(s.cam.tgt, s.cam.pos)), b = V.nrm(V.sub(p.cam.tgt, p.cam.pos)), dv = V.len(V.sub(s.cam.pos, p.cam.pos)) / h, rel = s.bike && p.bike ? V.len(V.sub(V.sub(s.cam.pos, p.cam.pos), [s.bike.x - p.bike.x, 0, s.bike.z - p.bike.z])) / h : dv; if (Math.min(dv, rel) > 14) N.camJump.push(at + ' ' + f(dv)); const ang = Math.acos(Math.min(1, V.dot(a, b))) / K.DEG / h; if (ang > 100) N.camTurn.push(at + ' ' + f(ang, 0)); }
    if (s.cam.pos[0] < K.ROAD.opp + 1.8 && !s.noFar || s.cam.pos[0] > 2.4) N.house.push(at);
    if (s.drv && !s.eye) { const d = V.len(V.sub(s.cam.pos, K.carW(s.drv.head))); if (d < head) { head = d; headAt = t; } } p = s; }
  const L = { back: 'no vehicle ever moves backwards', wheel: 'wheel turn = distance driven', hand: 'hands move without jumps (≤ 3.2 m/s)', door: 'door swing without jumps', headTurn: 'head turns ≤ 260°/s', camJump: 'camera speed ≤ 14 m/s', house: 'camera never inside or behind a row of houses that is shown', camTurn: 'camera turn ≤ 100°/s' };
  for (const k in L) ok('film: ' + L[k], !N[k].length, N[k].slice(0, 4).join(' | ')); console.log(`info fastest hand ${f(mx.hand, 1)} m/s, head ${f(mx.turn, 0)}°/s`); ok('camera ≥ 0.24 m from the driver\'s head', head >= 0.24, f(head) + ' m at ' + f(headAt) + ' s'); }
{ let m = 0, a = 0, p = null, q = null, tm = 0, ta = 0; for (let t = 0; t < K.T.hitCut; t += 1 / 30) { const c = K.state(t).cam, d = V.nrm(V.sub(c.tgt, c.pos)); if (p) { const x = V.len(V.sub(c.pos, p)) * 30, y = Math.acos(Math.min(1, V.dot(d, q))) / K.DEG * 30; if (x > m) { m = x; tm = t; } if (y > a) { a = y; ta = t; } } p = c.pos; q = d; } console.log(`info single move: up to ${f(m, 1)} m/s at ${f(tm)} s and ${f(a, 0)}°/s at ${f(ta)} s`); }
// 4b. film clock against the voice
{ const W = K.W, st = K.state, cue = (n, at, w) => ok('cue: ' + n, Math.abs(at - w) <= 0.32, `picture ${f(at)} s, word ${f(w)} s`), first = (fn, a, b) => { for (let t = a; t < b; t += 0.01) if (fn(st(t))) return t; return 1e9; };
  cue('engine and lights off on "tắt"', first((s) => s.lamp < 0.9, 2, 6), W('hook1', 'tắt')); cue('bike whole in view on "một người đi xe máy"', first((s) => { const q = K.project(s.cam, [s.bike.x, 1, s.bike.z]); return q[0] > 100 && q[0] < 980 && q[1] > 300; }, 5, 9), W('hook2', 'phía'));
  cue('door swings on "bật ra"', first((s) => s.th > 0.03, 11, 14), W('hit1', 'bật')); cue('contact on "không kịp phanh"', K.T.hit, W('hit1', 'không')); ok('bike tip 8.0 m from the door plane when the latch opens', near(st(K.T.open).bike.z - K.BIKE.L2 - K.ZHIT, K.GAP, 0.05), f(st(K.T.open).bike.z - K.BIKE.L2 - K.ZHIT));
  { const a = st(K.S11).bike.z - st(K.S11 + 1).bike.z; ok('why2: real speed, 11.1 m in one second of film', near(a, K.V40, 0.02), f(a) + ' m'); } cue('≈ 11 m complete', K.S11 + 1, W('why2', 'mười'));
  const tau = (v) => first((s) => s.shot.id === 'why3' && s.bike.tau >= v, 24.98, 41); cue('door opens on "thấy cửa mở"', tau(0), W('why3', 'thấy')); cue('one second used up on "mười một mét"', tau(1), W('why3', 'mười')); cue('stands still on "dừng hẳn"', tau(1 + K.V40 / K.DEC), W('why4', 'hẳn')); { const s = st(37); ok('why3/4: stops after 21.1 m, wheels stopped', near(K.Z0 - (s.bike.z - K.BIKE.L2), 21.1, 0.06) && s.bike.v === 0, f(K.Z0 - (s.bike.z - K.BIKE.L2)) + ' m'); } ok('why3/4: test bike passes beside the open door', K.XT + K.BIKE.bar < K.SIDE - K.doorOut(K.DOOR.max) - 0.3, f(K.SIDE - K.doorOut(K.DOOR.max) - K.XT - K.BIKE.bar) + ' m clear');
  cue('steers on "đánh lái"', first((s) => s.shot.id === 'swerve1' && s.bike.x < K.BIKE.x - 0.05, 41.4, 48), W('swerve1', 'lái')); cue('falling on "ngã"', first((s) => s.shot.id === 'swerve1' && Math.abs(s.bike.roll) > 0.6, 43, 48), W('swerve1', 'ngã'));
  const far = (s) => s.drv.hands[1].p, near1 = (s) => s.drv.hands[0].p; const mv = (g, t0, a, b) => first((s) => V.len(V.sub(g(s), g(st(t0)))) > 0.04, a, b);
  cue('near hand leaves on "mở cửa"', mv(near1, 50.5, 50.5, 53), W('blind1', 'mở')); cue('far hand leaves on "mở"', mv(far, 63.4, 63.4, 66), W('reach1', 'mở')); cue('far hand leaves on "với tay sang"', mv(far, 68.3, 68.3, 70), W('reach2', 'với')); cue('shoulders turn on "vai và đầu"', first((s) => s.drv.torsoYaw > st(69.6).drv.torsoYaw + 0.03, 69.6, 72), W('reach2', 'vai')); cue('looks back on "nhìn thẳng ra phía sau"', first((s) => s.drv.headYaw > 50 * K.DEG, 72.9, 74.6), W('reach2', 'nhìn', 1));
  cue('door ajar on "mở hé"', first((s) => s.th > 0.03, 79.2, 84), W('reach4', 'mở')); cue('wide on "mở rộng"', first((s) => s.th > 14 * K.DEG, 82, 84.6), W('reach4', 'mở', 1)); cue('foot out on "bước"', first((s) => s.drv.foot[0][0] < -0.55, 83, 84.6), W('reach4', 'bước')); cue('end: head turns on "ngoái"', first((s) => s.drv.headYaw > 38 * K.DEG, 99.6, 102), W('end', 'ngoái')); }
// 5. arms reach
for (const [n, P] of [['driver near', K.driver({ nearHand: 1 })], ['driver far', K.driver({ farHand: 1, k: 1 })], ['driver far, k 0.75', K.driver({ farHand: 1, k: 0.75, look: 0.3 })], ['driver far, door ajar 13°', K.driver({ farHand: 1, k: 1, th: 13 * K.DEG })], ['rear passenger far', K.rear({ farHand: 1, k: 0.85, look: 0.55 })]]) {
  const r = [0, 1].map((i) => V.len(V.sub(P.hands[i].p, P.sh[i]))), mx = K.ARM.up + K.ARM.fore; ok('arm length: ' + n, r.every((x) => x < mx - 0.004), r.map((x) => f(x, 3)).join(' / ') + ' of ' + f(mx, 3)); }
{ const a = K.driver({ nearHand: 1 }), b = K.driver({ farHand: 1, k: 1 }); ok('near hand: head and shoulders forward; far hand: both turn back to the left', a.headYaw === 0 && a.torsoYaw === 0 && b.headYaw > 90 * K.DEG && b.torsoYaw > 30 * K.DEG, `head ${f(b.headYaw / K.DEG, 0)}°, shoulders ${f(b.torsoYaw / K.DEG, 0)}°`); }
// 6. mirror
{ const a = K.groundStrip(4.01), b = K.groundStrip(20.01); ok('mirror adjusted as UN R46 asks: ≥ 1 m of road at 4 m, ≥ 4 m at 20 m', K.SIDE - a[1] >= 1 && K.SIDE - b[1] >= 4 && a[0] > K.SIDE - 0.1, f(K.SIDE - a[1]) + ' and ' + f(K.SIDE - b[1]) + ' m'); }
ok('bike 8–13 m back shows whole in the mirror (blind2)', [8.5, 9, 11, 13].every((z) => K.bikeSeen(K.BIKE.x, z) === 1)); { const s = K.state(61.4).bike; ok('bike beside the car in the blind-area picture is mostly out of the mirror', K.bikeSeen(s.x, s.z) <= 0.3, `${f(K.bikeSeen(s.x, s.z) * 100, 0)} % seen, centre ${f(s.z)} m behind the middle of the car`); }
// 7. rider's distance
{ const s = K.state(94.5).bike, d = K.SIDE - s.x - K.BIKE.bar; ok('rider keeps more than 1 m, beyond a fully open door', d > 1 && d > K.doorOut(K.DOOR.max), f(d) + ' m from handlebar end to car'); }
console.log(bad ? bad + ' FAILED' : 'simcheck: PASS'); process.exit(bad ? 1 : 0);
