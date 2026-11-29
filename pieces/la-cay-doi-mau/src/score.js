  // SCORE BODY — lá cây đổi màu (inside buildScore(); see kit/score-head.js). Under a voice: sparse, warm, autumnal.
  // a gentle pad + the leaf motif -> green/hidden: soft plucks -> renew: a busy little "factory" pulse -> signal: it
  // slows and stops -> drain: slow falling steps, a faint bed + small swell in the pause (never dead silence) -> the
  // payoff chord BLOOMS on the SLAM (0.3 s attack, no click) -> a warm low pad -> the leaf falls: a soft descending
  // chime -> the motif to close.
  const each = (t0, t1, step, fn) => { for (let k = 0; t0 + k * step < t1 - 1e-6; k++) fn(t0 + k * step, k); };
  const HERO = [['A4', 0], ['E5', E8], ['C5', BEAT]];
  const motif = (t, vel) => HERO.forEach(([n, dt], i) => pluck(t + dt, nz(n), vel, 0.1 - i * 0.1, 0.6, 2400, 0.35));

  // ================= MUSIC =================
  to = 'm';
  pad(0.0, ET('green') + 0.1, ['A2', 'E3', 'C4'], 0.024, { type: 'triangle', cut: 800, att: 0.3, rel: 0.3 });
  motif(0.5, 0.11);
  pad(ET('green'), ET('signal') + 0.1, ['F2', 'C3', 'A3'], 0.022, { cut: 750, att: 0.4, rel: 0.1, send: 0.3 });
  each(ET('green'), ET('signal'), E8, (t, k) => {
    const st = t < ET('hidden') ? 0 : t < ET('renew') ? 1 : 2;
    const on = [k % 2 === 0, k % 2 === 0, true][st];
    if (on) pluck(t, nz([['A4', 'C5', 'E5', 'C5'], ['A4', 'D5', 'F5', 'D5'], ['G4', 'C5', 'E5', 'G5']][st][k % 4]), 0.03 + st * 0.003, Math.sin(k * 0.9) * 0.3, 0.3, 2200 + st * 300, 0.25);
    if (k % 4 === 0) bass(t, nz(st === 2 ? 'C2' : 'F2'), 0.08);
  });
  pad(ET('signal'), SIL, ['D3', 'A3', 'F4'], 0.022, { cut: 850, att: 0.4, rel: 0.1, send: 0.35 });
  // signal: the pulse slows (quarter notes, then halves) and stops on "ngừng"
  each(ET('signal'), VW('signal', 'ngừng'), BEAT, (t, k) => pluck(t, nz(['E5', 'D5', 'C5', 'B4', 'A4', 'G4'][k % 6]), 0.028 - k * 0.0015, Math.sin(k) * 0.4, 0.4, 2200, 0.3));
  // drain: slow falling steps
  each(ET('drain'), SIL, BEAT, (t, k) => pluck(t, nz(['E6', 'D6', 'C6', 'B5', 'A5', 'G5', 'F5', 'E5', 'D5', 'C5', 'B4', 'A4'][k % 12]), 0.03, Math.sin(k) * 0.3, 0.4, 2400, 0.3));
  // SOFT payoff: a faint bed + small swell through the pause, then a blooming chord (no stab)
  pad(SIL - 0.6, SLAM + 0.4, ['E3', 'B3', 'G4'], 0.009, { type: 'triangle', cut: 600, att: 0.3, rel: 0.3 });
  riser(SIL - 0.1, SLAM, 0.007);
  ['A3', 'E4', 'A4', 'C5', 'E5', 'A5'].forEach((n, i) => pluck(SLAM + 0.05 + i * 0.06, nz(n), 0.06, (i - 2.5) * 0.15, 0.9, 2600, 0.45));
  pad(SLAM, SLAM + 2.3, ['A3', 'E4', 'A4', 'C5'], 0.048, { cut: 2000, att: 0.35, rel: 0.7, send: 0.45 });
  pad(SLAM + 2.0, DURATION, ['F3', 'C4', 'A4', 'E5'], 0.016, { cut: 1000, att: 0.3, rel: 0.4, send: 0.45 });
  each(ET('weather'), DURATION - 1.8, BEAT, (t, k) => pluck(t, nz(['C5', 'E5', 'A5', 'E5'][k % 4]), 0.026, Math.sin(k) * 0.3, 0.5, 2200, 0.35));
  motif(DURATION - 1.7, 0.07);

  // ================= SFX =================
  to = 's';
  chime(VW('hook', 'nằm'), [nz('E5'), nz('A5')], 0.012, 0);                          // the peeled panel shows the yellow
  each(VW('renew', 'làm', 2), VE('renew', 'tục') + 0.2, E8, (t, k) => blip(t, 1100 + (k % 3) * 120, 900, 0.03, 0.014, Math.sin(k) * 0.4));   // new panels popping in
  for (let k = 0; k < 4; k++) blip(VW('drain', 'gửi') + k * 0.35, 520 - k * 30, 380 - k * 30, 0.08, 0.016, -0.2 + k * 0.1);   // parcels sliding down
  for (const id of ['green', 'hidden', 'renew', 'signal', 'drain', 'red', 'weather', 'end']) sweep(ET(id) - 0.45, ET(id), 0.006, 600, 2200, 0);
  sub(SLAM, 0.07);
  chime(SLAM + 0.2, [nz('C6'), nz('E6')], 0.018, 0);
  chime(VW('red', 'hóa'), [nz('A5'), nz('C6')], 0.014, 0);
  sweep(VW('end', 'rơi'), VW('end', 'rơi') + 1.4, 0.004, 1600, 500, 0.1);           // the leaf drifting down
  chime(VW('end', 'chồi') + 0.1, [nz('E5'), nz('A5')], 0.016, 0);
