  // SCORE BODY — gps (inside buildScore(); see kit/score-head.js). Under a voice: sparse, clean, out of the way.
  // a cool night pad + the hero motif -> sats: slow orbit plucks -> clock: a soft tick on the beat (atomic clock) ->
  // diagram: a steady pulse; a "ping" when the signal lands; chimes as circles appear -> err: a slightly sour pad, a faint
  // bed + small swell in the pause (never dead silence) -> the payoff chord BLOOMS on the SLAM (0.3 s attack, no click) ->
  // a warm low pad -> the motif to close.
  const each = (t0, t1, step, fn) => { for (let k = 0; t0 + k * step < t1 - 1e-6; k++) fn(t0 + k * step, k); };
  const HERO = [['D4', 0], ['A4', E8], ['F#4', BEAT]];
  const motif = (t, vel) => HERO.forEach(([n, dt], i) => pluck(t + dt, nz(n), vel, 0.1 - i * 0.1, 0.6, 2400, 0.35));

  // ================= MUSIC =================
  to = 'm';
  pad(0.0, ET('clock') + 0.1, ['D3', 'A3', 'F#4'], 0.024, { type: 'triangle', cut: 800, att: 0.3, rel: 0.3 });
  motif(0.5, 0.11);
  each(ET('sats'), ET('clock'), BEAT, (t, k) => pluck(t, nz(['D5', 'A4', 'E5', 'A4'][k % 4]), 0.026, Math.sin(k) * 0.4, 0.5, 2200, 0.3));
  pad(ET('clock'), ET('err') + 0.1, ['B2', 'F#3', 'D4'], 0.022, { cut: 750, att: 0.4, rel: 0.1, send: 0.3 });
  each(ET('clock'), ET('travel'), BEAT, (t, k) => blip(t, 2200, 2100, 0.012, 0.012, k % 2 ? 0.2 : -0.2));       // tick
  each(ET('travel'), ET('err'), E8, (t, k) => {
    const st = t < ET('sphere') ? 0 : t < ET('three') ? 1 : 2;
    if (k % 2 === 0 || st > 0) pluck(t, nz([['D5', 'A4', 'D5', 'A4'], ['D5', 'A4', 'F#5', 'B4'], ['D5', 'B4', 'A5', 'F#5']][st][k % 4]), 0.028 + st * 0.003, Math.sin(k * 0.9) * 0.3, 0.3, 2200 + st * 300, 0.25);
    if (k % 4 === 0) bass(t, nz(st === 2 ? 'G2' : 'B2'), 0.08);
  });
  pad(ET('err'), SIL, ['G2', 'D3', 'C#4'], 0.022, { cut: 850, att: 0.3, rel: 0.1, send: 0.35 });   // a little sour
  // SOFT payoff: a faint bed + small swell through the pause, then a blooming chord (no stab)
  pad(SIL - 0.6, SLAM + 0.4, ['A2', 'E3', 'B3'], 0.010, { type: 'triangle', cut: 600, att: 0.3, rel: 0.3 });
  riser(SIL - 0.1, SLAM, 0.007);
  ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5'].forEach((n, i) => pluck(SLAM + 0.05 + i * 0.06, nz(n), 0.06, (i - 2.5) * 0.15, 0.9, 2600, 0.45));
  pad(SLAM, SLAM + 2.3, ['D3', 'A3', 'D4', 'F#4'], 0.048, { cut: 2000, att: 0.35, rel: 0.7, send: 0.45 });
  pad(SLAM + 2.0, DURATION, ['G2', 'D3', 'B3', 'F#4'], 0.016, { cut: 1000, att: 0.3, rel: 0.4, send: 0.45 });
  each(ET('end'), DURATION - 1.8, BEAT, (t, k) => pluck(t, nz(['F#4', 'A4', 'D5', 'A4'][k % 4]), 0.028, Math.sin(k) * 0.3, 0.5, 2200, 0.35));
  motif(DURATION - 1.7, 0.07);

  // ================= SFX =================
  to = 's';
  chime(VW('hook', 'lắng'), [nz('A5'), nz('D6')], 0.012, 0);                          // it listens
  chime(VW('clock', 'phát'), [nz('F#5'), nz('A5')], 0.012, 0);
  sweep(VW('travel', 'bay'), VW('travel', 'bay') + 1.0, 0.004, 500, 1600, 0);        // the signal flies
  chime(VW('travel', 'phần'), [nz('D6')], 0.012, 0.1);                              // it lands
  chime(VW('sphere', 'mặt'), [nz('A5'), nz('E6')], 0.012, 0);
  chime(VW('three', 'cắt'), [nz('F#5'), nz('B5')], 0.012, 0);
  blip(VW('err', 'sai'), 320, 220, 0.12, 0.016, -0.2);                             // the miss
  for (const id of ['sats', 'clock', 'travel', 'end']) sweep(ET(id) - 0.45, ET(id), 0.006, 600, 2200, 0);
  sub(SLAM, 0.07);
  chime(SLAM + 0.2, [nz('F#5'), nz('A5')], 0.018, 0);
  chime(VW('four', 'đứng'), [nz('D5'), nz('A5')], 0.014, 0.2);                     // the pin
  chime(VW('end', 'đâu'), [nz('D5'), nz('F#5')], 0.014, 0);
