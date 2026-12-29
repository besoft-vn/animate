// Physics + clearance check of the whole film (pure geometry from xb-time.js). usage: node tools/simcheck.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const dir = new URL('..', import.meta.url); vm.runInThisContext(fs.readFileSync(new URL('xb-lines.js', dir), 'utf8') + '\n' + fs.readFileSync(new URL('xb-time.js', dir), 'utf8'));
const K = globalThis.XB, { PU, BM, S, FP } = K, dt = 1 / 240; let bad = 0;
const rep = (ok, name, info = '') => { if (!ok) bad++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (info ? ' — ' + info : '')); };
const cut = (a, b) => K.shot(a) !== K.shot(b);

// ---- 1–4: stroke logic, every 1/240 s
{ let anti = 0, seat = 0, still = 0, swingPush = 0, back = 0, wrong = 0, sw = 0, push = 0, vol = 0, minSw = 9, maxV = 0;
  for (let t = 0; t + dt < K.DUR; t += dt) { const u = t + dt; if (cut(t - 0.002, u + 0.002) && K.shot(u + 0.002) !== 5) continue; const p = K.pump(t), q = K.pump(u);
    anti = Math.max(anti, Math.abs(p.xA + p.xB - 1));
    const dA = q.xA - p.xA, dB = q.xB - p.xB, ds = q.sig - p.sig, moving = Math.abs(dA) > 1e-9;
    if (moving && p.pushing) { push++; const m = K.sPump(0, p.sig * PU.th), side = p.even ? -1 : 1; seat = Math.max(seat, Math.hypot(m[0] - side * PU.cx, m[1])); }
    if (p.pushing && q.pushing && p.k === q.k) { if (moving && Math.abs(ds) > 1e-9) swingPush++; const drv = p.even ? dA : dB, ret = p.even ? dB : dA; if (drv < -1e-9 || ret > 1e-9) wrong++;
      vol = Math.max(vol, Math.abs((q.Q - p.Q) - PU.A * PU.L * drv)); maxV = Math.max(maxV, (q.Q - p.Q) / dt / (Math.PI * K.RP ** 2)); }
    if (!p.pushing && !q.pushing) { sw++; if (moving) still++; }
    if (q.Q < p.Q - 1e-12) { back++;} }
  rep(anti < 1e-9, 'pistons in antiphase (xA + xB = 1)', `max error ${anti.toExponential(1)}`);
  rep(seat < 1e-6, 'S-tube mouth centred on the PUSHING cylinder in every push stroke', `${push} samples, max offset ${(seat * 1000).toFixed(4)} mm`);
  rep(swingPush === 0 && still === 0, 'S-tube moves only while both pistons stand still (changeover, and the slow demonstration of line s1)', `${sw} changeover samples`);
  rep(wrong === 0, 'pushing piston only goes toward the opening, sucking piston only away from it');
  rep(back === 0, 'concrete in the pipe never flows backwards'); rep(vol < 1e-9, 'volume swept by the piston = volume advanced in the pipe', `max pipe speed ${maxV.toFixed(2)} m/s`); }
// wear ring always covers / clears the ports: ring stays on the plate; the OTHER port is fully free when seated
{ const m = K.sPump(0, PU.th), gap = Math.hypot(m[0] + PU.cx, m[1]) - PU.r - PU.ringR; rep(gap > 0, 'sucking opening is completely free of the wear ring', `gap ${(gap * 1000).toFixed(0)} mm`); }

// ---- 5: S-tube against hopper and agitator, all swing angles
{ const H = PU.hop, wall = (y) => (y < H.ym ? K.lerp(H.xb, H.xm, (y - H.yb) / (H.ym - H.yb)) : K.lerp(H.xm, H.xt, (y - H.ym) / (H.yt - H.ym))), nx = 1 / Math.hypot(1, (H.xm - H.xb) / (H.ym - H.yb)); let cb = 9, cw = 9, ca = 9, cr = 9;
  for (let i = 0; i <= 60; i++) { const a = K.lerp(-1, 1, i / 60) * PU.th; for (let j = 0; j <= 80; j++) { const z = j / 80 * PU.SL, c = K.sPump(z, a), R = z < 0.05 ? PU.ringR : K.sRad(z) + PU.wall;
    for (let k = 0; k < 36; k++) { const q = k / 36 * 2 * Math.PI, x = c[0] + R * Math.cos(q), y = c[1] + R * Math.sin(q); if (y > H.yb) cw = Math.min(cw, (wall(y) - Math.abs(x)) * nx); cb = Math.min(cb, y - H.yb);
      const ag = PU.ag, dx = Math.max(0, ag.x0 - 0.0 - Math.abs(x)), dr = Math.max(0, Math.hypot(y - ag.y, z - ag.z) - ag.r); ca = Math.min(ca, Math.hypot(dx, dr)); }
    if (z < 0.7) cr = Math.min(cr, H.z1b - z); } }
  rep(cb > 0.02 && cw > 0.02, 'S-tube clear of the hopper floor and side walls', `floor ${(cb * 1000).toFixed(0)} mm, walls ${(cw * 1000).toFixed(0)} mm`);
  rep(ca > 0.02, 'S-tube clear of both agitator stubs (full paddle circle)', `${(ca * 1000).toFixed(0)} mm`); }

// ---- 6: boom sections against each other, truck, building while unfolding (2-D side profiles in the boom plane + 3-D points)
{ const prof = (k) => { const L = BM.L[k], h = BM.hh[k], up = k ? 0 : 0.16; return [[-0.14, -h * 0.8], [L - 0.05, -h], [L - 0.05, h], [1.2, h + up], [-0.14, h * 0.8]]; };
  const sd = (p, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], u = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / (vx * vx + vy * vy))); return Math.hypot(p[0] - a[0] - u * vx, p[1] - a[1] - u * vy); };
  const ins = (p, P) => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], c = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); if (c < 0) s++; } return s === 0 || s === P.length; };
  let mSec = 9, wSec = '', mTr = 9, wT = '', mB = 9, wB = 0, mG = 9;
  for (let t = S[8]; t < S[9]; t += 0.02) { const q = K.boomQ(t), B = K.boom({ ...q, psi: 0 }), W = K.boom(q);
    const pts = B.F.map((f, k) => { const P = prof(k), o = [f.O[2], f.O[1]], e = [Math.cos(f.a), Math.sin(f.a)], n = [-e[1], e[0]]; return P.map((v) => [o[0] + e[0] * v[0] + n[0] * v[1], o[1] + e[1] * v[0] + n[1] * v[1]]); });
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const J = j === i + 1 ? [B.F[i].out[2], B.F[i].out[1]] : null;   // neighbours: skip 0,9 m around their common pin
      for (const [P, Q] of [[pts[i], pts[j]], [pts[j], pts[i]]]) for (let a = 0; a < P.length; a++) for (let s = 0; s < 40; s++) { const A = P[a], C = P[(a + 1) % P.length], p = [K.lerp(A[0], C[0], s / 40), K.lerp(A[1], C[1], s / 40)]; if (J && Math.hypot(p[0] - J[0], p[1] - J[1]) < 0.9) continue; let d = 9; for (let b = 0; b < Q.length; b++) d = Math.min(d, sd(p, Q[b], Q[(b + 1) % Q.length])); if (ins(p, Q)) d = -d; if (d < mSec) { mSec = d; wSec = `${i + 1}–${j + 1} at ${t.toFixed(2)} s`; } } }
    W.F.forEach((f, k) => { for (let s = 0; s <= 60; s++) for (const lat of [-0.57, 0, 0.57]) for (const h of [-BM.hh[k], BM.hh[k]]) { const p = K.add(K.add(K.add(f.O, f.e, s / 60 * BM.L[k]), f.n, h), W.W, lat); mG = Math.min(mG, p[1]);
      const bx = Math.max(p[0] - K.SITE.bx1 - 0.1, K.SITE.bx0 - p[0], p[2] - K.SITE.bz1 - 1.4, K.SITE.bz0 - p[2], p[1] - (K.SLAB + 1.15)); if (bx < mB) { mB = bx; wB = t; }
      if (Math.hypot(p[0], p[2] - BM.base[2]) > 0.8) { for (const [x0, x1, y1, z0, z1, n] of [[-1.25, 1.25, 3.42, -6, -3.4, 'cab'], [-1.25, 1.25, 1.95, -1.9, 3.7, 'deck'], [-1.15, -0.75, 2.25, -0.5, 0.5, 'water tank'], [-1.1, 1.1, 1.75, 4.2, 5.5, 'hopper']]) { const d = Math.max(x0 - p[0], p[0] - x1, p[1] - y1, z0 - p[2], p[2] - z1); if (d < mTr) { mTr = d; wT = `${n}, section ${k + 1}, ${t.toFixed(2)} s`; } } } } }); }
  rep(mSec > 0, 'boom sections do not touch each other while unfolding', `min ${(mSec * 1000).toFixed(0)} mm (${wSec})`);
  rep(mTr > 0.02, 'boom clear of cab, deck, tank and hopper', `min ${(mTr * 1000).toFixed(0)} mm (${wT})`); rep(mB > 0.1, 'boom clear of the building', `min ${mB.toFixed(2)} m at ${wB.toFixed(2)} s`);
  let mono = true, l = null; for (let t = S[8]; t < S[9] - 0.01; t += 0.02) { const q = K.boomQ(t); if (l && (q.a1 < l.a1 - 1e-9 || q.psi > l.psi + 1e-9 || q.b2 < l.b2 - 1e-9 || q.b3 > l.b3 + 1e-9 || q.b4 < l.b4 - 1e-9)) mono = false; l = q; } rep(mono && K.T.foot8[0] >= K.T.rig8[1] && K.T.boom8[0] >= K.T.foot8[1], 'unfolding is one-way; the boom starts only after the feet are down', `outriggers out ${K.T.rig8[1]} s, feet down ${K.T.foot8[1]} s, boom from ${K.T.boom8[0]} s`); }

// ---- 7: the continuous take: camera never inside / too near anything, smooth, target only moves forward along the pipe
{ const B = K.boom(K.WORK), sdist = (p, a, b) => { const v = K.sub(b, a), u = Math.max(0, Math.min(1, K.dot(K.sub(p, a), v) / K.dot(v, v))); return K.len(K.sub(p, K.add(a, v, u))); }; let mB = 9, wB = 0, mP = 9, wP = 0, mS = 9, wS = 0, a0 = null, v0 = null, ac = 0, wa = 0, vm = 0, back = 0, s0 = -1, off = 0, wo = 0;
  for (let i = 0, t = S[6]; t < S[7] - 1e-6; i++, t = S[6] + i / 30) { const c = K.takeCam(t), p = c.pos; B.F.forEach((f, k) => { const d = sdist(p, f.O, K.add(f.O, f.e, BM.L[k])) - Math.hypot(BM.hw[k], BM.hh[k]) - (k ? 0 : 0.16); if (d < mB) { mB = d; wB = t; } });
    for (const q of K.PATH) { const d = K.len(K.sub(q.p, p)); if (d < mP) { mP = d; wP = t; } }
    const E = K.SITE, d = Math.max(p[1] - K.SLAB, p[0] - E.bx1); if (d < mS) { mS = d; wS = t; } if (p[1] < 2.3 && Math.abs(p[0]) < 1.3 && p[2] < 3.7) mS = -1;
    if (a0) { const v = K.sub(p, a0).map((x) => x * 30); vm = Math.max(vm, K.len(v)); if (v0) { const a = K.len(K.sub(v, v0)) * 30; if (a > ac) { ac = a; wa = t; } } v0 = v; } a0 = p; if (t > K.TK.w[1]) { if (c.s < s0 - 1e-6) back++; s0 = c.s; }
    const sc = K.project(c, c.focus); const o = Math.abs(sc[0] - 540); if (o > off) { off = o; wo = t; } }
  rep(mB > 0.7, 'take: camera clear of every boom section', `min ${mB.toFixed(2)} m at ${wB.toFixed(1)} s`); rep(mP > 0.8, 'take: camera clear of the pipe', `min ${mP.toFixed(2)} m at ${wP.toFixed(1)} s`); rep(mS > 0.5, 'take: camera clear of building, slab and deck', `min ${mS.toFixed(2)} m at ${wS.toFixed(1)} s`);
  rep(ac < 14, 'take: camera path smooth', `max speed ${vm.toFixed(1)} m/s, max acceleration ${ac.toFixed(1)} m/s² at ${wa.toFixed(1)} s`); rep(back === 0, 'take: the look point only moves forward along the pipe'); }

{ let mn = 9, wl = 0, rel = 0, wr = 0; for (let t = S[6] + 0.01; t + 1 / 30 < S[7]; t += 1 / 240) { const d = (K.lineQ(t + 1 / 240) - K.lineQ(t)) * 240 / PU.Vs; if (d < mn) { mn = d; wl = t; } if (t > 91.6 && t < 96.7) { const v = (K.lineQ(t + 1 / 30) - K.lineQ(t)) * 30 / (Math.PI * K.RP ** 2), c = (K.takeS(t + 1 / 30) - K.takeS(t)) * 30; if (c - v > rel) { rel = c - v; wr = t; } } }
  rep(mn > -1e-9, 'take: concrete shown in the pipe never runs back', `min ${mn.toFixed(3)} strokes/s at ${wl.toFixed(2)} s`); rep(rel < 0.4, 'take: concrete keeps pace with the look point on the boom', `lag ≤ ${rel.toFixed(2)} m/s (${wr.toFixed(1)} s)`); }
// ---- 8: turning parts at 30 fps: angle per frame far below half the pattern pitch (no wagon-wheel effect), sign constant
// engine side: signed direction and blade pitch (forward = −z; seen from the front, clockwise means the top of a wheel moves to −x)
{ const w = (K.engine(80.1) - K.engine(80)) / 0.1, top = [-w, 0, 0], src = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8'), mod = fs.readFileSync(new URL('../models.js', import.meta.url), 'utf8');
  const drawn = /truck\.shaft\.rotation\.z = K\.engine\(t\); truck\.fan\.rotation\.z = K\.engine\(t\) \* K\.ENG\.fan;/.test(src) && /b\.rotation\.set\(0, K\.ENG\.pitch, 0\)/.test(mod);
  rep(drawn && top[0] < 0 && K.ENG.fan > 0, 'engine shaft, PTO shaft and fan turn clockwise seen from the front', `shaft ${(w / 2 / Math.PI).toFixed(2)} rev/s, fan ${(w * K.ENG.fan / 2 / Math.PI).toFixed(2)} rev/s on screen`);
  const n = [Math.sin(K.ENG.pitch), 0, Math.cos(K.ENG.pitch)], push = (top[0] * n[0]) * n[2]; rep(push > 0, 'fan blade pitch pushes air rearward over the engine', `axial push ${push.toFixed(2)} (> 0 = rearward)`); }
{ const F = [['mixer drum (2 bands, 180°)', K.drum, 180, -1], ['agitator (paddles, 90°)', K.agit, 90, 1], ['engine shaft (1 mark, 360°)', K.engine, 360, 1], ['fan (6 blades, 60°)', (t) => K.ENG.fan * K.engine(t), 60, 1]];
  for (const [n, f, p, sg] of F) { let mx = 0, ok = true; for (let i = 0; i + 1 < K.DUR * 30; i++) { const a = i / 30, b = a + 1 / 30; if (cut(a, b)) continue; const d = (f(b) - f(a)) * 180 / Math.PI; mx = Math.max(mx, Math.abs(d)); if (d * sg < -1e-9) ok = false; } rep(ok && mx < p / 4, `${n}: one direction, no aliasing`, `max ${mx.toFixed(2)}°/frame`); }
  // painted bands (same hand as the inner blades, models.js buildMixer): angle a on the drum = 2π(z/pitch + c); turning by phi, the band seen at a fixed
  // place is at z = pitch·((a − phi)/2π − c). Discharge = clockwise seen from the rear (phi falling) and the bands must walk to the rear (+z, the mouth).
  const z = (t) => 2.4 * (1 - K.drum(t)) / (2 * Math.PI), dz = z(1.5) - z(1.0); rep(dz > 0, 'mixer drum discharges: bands walk toward the mouth', `+${dz.toFixed(2)} m per 0,5 s`); }
// ---- 9: picture against the spoken words (voice.json through K.W)
{ const W = K.W, T = K.T, fl = (t) => (K.pump(t + 0.01).Q - K.pump(t - 0.01).Q) / 0.02 / PU.Vs, A = (t) => K.pump(t).xA, side = (t) => K.pump(t).sig;
  const rows = [['one1 lùi/hút: piston goes back', A(W('one1', 'hút') + 0.2) < A(W('one1', 'hút') - 0.2)], ['one1 tiến/đẩy: piston goes forward', A(W('one1', 'đẩy') + 0.2) > A(W('one1', 'đẩy') - 0.2)],
    ['one2 "không có gì đẩy": the single cylinder does not push', !K.pump(W('one2', 'không')).even], ['one2 "chạy" flows, "dừng" stops', K.pump(W('one2', 'chạy')).even && fl(W('one2', 'chạy')) > 0.1 && fl(W('one2', 'dừng') + 0.05) === 0],
    ['two "bên này đẩy": left pushes, right sucks', K.pump(W('two', 'đẩy') + 0.2).even && fl(W('two', 'đẩy') + 0.2) > 0], ['gap "rơi": right cylinder pushes', !K.pump(W('gap', 'rơi')).even && fl(W('gap', 'rơi')) > 0],
    ['s1 "lắc": free end moves, pistons wait', Math.abs(side(W('s1', 'lắc') + 0.4) - side(W('s1', 'lắc') + 0.2)) > 0.05 && fl(W('s1', 'lắc') + 0.3) === 0], ['s2 "áp sát": S-tube on the pushing cylinder', side(W('s2', 'áp')) === -1 && K.pump(W('s2', 'áp')).even && fl(W('s2', 'áp')) > 0],
    ['s2 "hút đầy": other cylinder is filling', K.pump(W('s2', 'hút')).xB < 0.4 && fl(W('s2', 'hút')) > 0], ['s3 "lắc": S-tube changes sides', side(W('s3', 'lắc') - 0.1) === -1 && side(W('s3', 'lắc') + 0.55) === 1], ['s3 "gần như không ngừng": no pause until the line ends', [0, .2, .4, .6, .8, 1, 1.2].every((d) => fl(T.flow4 + d) > 0.02)],
    ['flow1 "hút vào xi lanh": right cylinder sucks', K.pump(W('flow1', 'hút')).even && fl(W('flow1', 'hút')) > 0], ['flow1 "đẩy qua": right cylinder pushes', !K.pump(W('flow1', 'đẩy') + 0.1).even && fl(W('flow1', 'đẩy') + 0.1) > 0], ['flow2 "cánh tay": the look point is on the boom', K.takeS(W('flow2', 'cánh')) > K.MARK.A - 1], ['flow3 "năm mươi mét": line length', K.PL > 48 && K.PL < 52, `${K.PL.toFixed(1)} m`], ['flow3 "chảy ra": the look point is at the hose', K.takeS(W('flow3', 'chảy')) > K.PL - 2],
    ['legs: far view asks first, arms out on "dang rộng", feet down by "đất", boom afterwards', K.scene(W('legs', 'vươn')) === 9 && K.rig(W('legs', 'rộng')).arm > 0.2 && K.rig(W('legs', 'đất')).foot === 1 && T.boom8[0] >= T.foot8[1]],
    ['end "lắc": S-tube changes sides', side(W('end', 'lắc') - 0.3) === -1 && side(W('end', 'lắc') + 0.3) === 1], ['end card at least 4 s, after the last word', K.DUR - T.card9 - 0.6 >= 3.99 - 0.1, `${(K.DUR - T.card9 - 0.1).toFixed(2)} s`]];
  for (const [n, ok, i] of rows) rep(ok, 'voice: ' + n, i); }
console.log(bad ? `simcheck: FAIL (${bad})` : 'simcheck: OK'); process.exit(bad ? 1 : 0);
