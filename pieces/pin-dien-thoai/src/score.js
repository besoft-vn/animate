  // SCORE BODY — pin điện thoại (inside buildScore(); see kit/score-head.js). Under a voice: sparse, low, out of the way.
  // phone: a light pad + a tiny "pour" sweep for the jug; cell: a gentle pulse that runs while ions travel (charge),
  // a soft rising sweep on "lên dốc", a warm shimmer on "năng lượng"; discharge: the pulse turns downward; detour: a
  // muted blip on "chặn" -> a faint bed + small swell in the pause (never dead silence) -> the payoff chord BLOOMS on
  // the SLAM (0.3 s attack, no click) + soft sub -> wear: slower, darker pad -> end: motif to close.
  const each = (t0, t1, step, fn) => { for (let k = 0; t0 + k * step < t1 - 1e-6; k++) fn(t0 + k * step, k); };
  const HERO = [['D4', 0], ['A4', E8]];
  const motif = (t, vel) => HERO.forEach(([n, dt], i) => pluck(t + dt, nz(n), vel, 0.1 - i * 0.1, 0.6, 2600, 0.35));
  const SIL = snap8(VL('detour').t1);

  // ================= MUSIC =================
  to = 'm';
  pad(0.0, ET('charge') + 0.1, ['D3', 'A3', 'F#4'], 0.024, { type: 'triangle', cut: 800, att: 0.3, rel: 0.3 });
  motif(0.6, 0.035);
  pad(ET('charge'), SIL, ['D3', 'A3', 'E4'], 0.022, { cut: 750, att: 0.4, rel: 0.05, send: 0.3 });
  each(ET('charge'), SIL, E8, (t, k) => {
    const st = t < ET('uphill') ? 0 : t < ET('discharge') ? 1 : 2;
    const up = ['D4', 'F#4', 'A4', 'D5', 'A4', 'F#4', 'E4', 'A4'], down = ['D5', 'A4', 'F#4', 'D4', 'E4', 'A4', 'F#4', 'D4'];
    const on = st === 1 ? k % 2 === 0 : true;
    if (on) pluck(t, nz((st === 2 ? down : up)[k % 8]), 0.03 + st * 0.003, Math.sin(k * 0.9) * 0.3, t >= SIL - E8 ? 0.15 : 0.3, 2200 + st * 200, 0.2);
    if (st === 2 && k % 4 === 0) bass(t, nz(Math.floor(k / 8) % 2 ? 'A1' : 'D2'), 0.08);
  });
  // SOFT payoff: a faint bed + small swell through the pause, then a blooming chord (no stab)
  pad(SIL - 0.6, SLAM + 0.4, ['D3', 'A3', 'E4'], 0.02, { type: 'triangle', cut: 600, att: 0.3, rel: 0.3 });
  riser(SIL - 0.1, SLAM, 0.012);
  ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5'].forEach((n, i) => pluck(SLAM + 0.05 + i * 0.06, nz(n), 0.065, (i - 2.5) * 0.15, 0.9, 2600, 0.45));
  pad(SLAM, SLAM + 2.3, ['D3', 'A3', 'D4', 'F#4', 'A4'], 0.04, { cut: 2000, att: 0.35, rel: 0.7, send: 0.45 });
  pad(SLAM + 2.0, ET('end'), ['B2', 'F#3', 'D4'], 0.016, { cut: 900, att: 0.3, rel: 0.4, send: 0.45 });
  pad(ET('end') - 0.2, DURATION, ['D3', 'A3', 'D4', 'F#4'], 0.015, { cut: 900, att: 0.4, rel: 0.4, send: 0.45 });
  each(ET('end'), DURATION - 1.5, BEAT, (t, k) => pluck(t, nz(['F#4', 'A4', 'E4', 'A4'][k % 4]), 0.028, Math.sin(k) * 0.3, 0.5, 2200, 0.35));
  motif(DURATION - 1.6, 0.06);

  // ================= SFX =================
  to = 's';
  sweep(VW('hook', 'nước') - 0.1, VW('hook', 'bình') + 0.5, 0.004, 400, 1200, -0.2);      // pour
  blip(VW('hook', 'bình') + 0.35, 500, 380, 0.08, 0.014, 0);                             // the ✕
  sweep(VW('inside', 'màng') - 0.1, VW('inside', 'tóc') + 0.4, 0.004, 1800, 2600, 0.2);   // the thin membrane
  sweep(VW('charge', 'len') - 0.1, VW('charge', 'âm') + 0.3, 0.005, 600, 1400, 0.3);       // ions crossing
  sweep(VW('charge', 'vòng') - 0.2, VW('charge', 'dây') + 0.6, 0.004, 900, 1600, -0.3);    // electrons on the wire
  blip(VW('park', 'đỗ'), 700, 600, 0.06, 0.014, 0.1);
  sweep(VW('uphill', 'đẩy') - 0.1, VW('uphill', 'dốc') + 0.4, 0.006, 300, 1100, 0);       // up the slope
  chime(VW('uphill', 'cất'), [nz('A5'), nz('D6')], 0.012, 0.2);
  sweep(VW('discharge', 'lăn') - 0.1, VW('discharge', 'dốc') + 0.6, 0.005, 1200, 400, -0.1); // down the slope
  blip(VW('detour', 'chặn'), 260, 200, 0.12, 0.018, 0);
  sweep(VW('detour', 'vòng') - 0.1, VW('detour', 'thoại') + 0.4, 0.004, 700, 1500, 0.2);
  for (const id of ['inside', 'wear', 'end']) sweep(ET(id) - 0.45, ET(id), 0.005, 600, 2200, 0);   // whoosh only on the morphs
  sub(SLAM, 0.06);
  chime(SLAM + 0.15, [nz('A5'), nz('D6')], 0.018, 0);
  sweep(VW('wear', 'kẹt') - 0.1, VW('wear', 'kẹt') + 0.8, 0.004, 900, 300, 0);
  chime(VW('end', 'dốc'), [nz('D6')], 0.014, 0);
