  // SCORE BODY — kem đánh răng (inside buildScore(); see kit/score-head.js). Under a voice: light, clean, bathroom-
  // bright. a soft pad + the tube motif -> factory: a gentle machine pulse (plucks on 8ths) that rises with the nozzle
  // -> the crimp: a soft thud -> lab: slower, a "thick" low pad -> plug: slow pushing steps, a faint bed + small swell
  // in the pause (never dead silence) -> the payoff chord BLOOMS on the SLAM (0.3 s attack, no click) -> warm low pad
  // -> the motif to close.
  const each = (t0, t1, step, fn) => { for (let k = 0; t0 + k * step < t1 - 1e-6; k++) fn(t0 + k * step, k); };
  const HERO = [['E5', 0], ['G5', E8], ['C5', BEAT]];
  const motif = (t, vel) => HERO.forEach(([n, dt], i) => pluck(t + dt, nz(n), vel, 0.1 - i * 0.1, 0.6, 2400, 0.35));

  // ================= MUSIC =================
  to = 'm';
  pad(0.0, ET('fill') + 0.1, ['C3', 'G3', 'E4'], 0.024, { type: 'triangle', cut: 800, att: 0.3, rel: 0.3 });
  motif(0.5, 0.11);
  pad(ET('fill'), ET('myth') + 0.1, ['F2', 'C3', 'A3'], 0.022, { cut: 750, att: 0.4, rel: 0.1, send: 0.3 });
  // the filling machine: a light pulse on 8ths, rising in pitch as the nozzle rises
  each(ET('fill'), ET('myth'), E8, (t, k) => {
    const st = t < ET('nozzle') ? 0 : t < ET('slices') ? 1 : t < ET('seal') ? 2 : 3;
    const on = st === 0 ? k % 2 === 0 : true;
    if (on) pluck(t, nz([['C5', 'E5', 'G5', 'E5'], ['D5', 'F5', 'A5', 'F5'], ['E5', 'G5', 'C6', 'G5'], ['C5', 'F5', 'A5', 'F5']][st][k % 4]), 0.027 + st * 0.002, Math.sin(k * 0.9) * 0.3, 0.3, 2200 + st * 300, 0.25);
    if (k % 4 === 0) bass(t, nz(st === 3 ? 'F2' : 'C2'), 0.08);
  });
  pad(ET('myth'), SIL, ['A2', 'E3', 'C4'], 0.022, { cut: 700, att: 0.4, rel: 0.1, send: 0.35 });
  each(ET('myth'), ET('plug'), BEAT, (t, k) => pluck(t, nz(['A4', 'C5', 'E5', 'C5'][k % 4]), 0.024, Math.sin(k) * 0.4, 0.5, 1800, 0.3));
  // plug: slow pushing steps upward
  each(ET('plug'), SIL, BEAT, (t, k) => pluck(t, nz(['A4', 'B4', 'C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6'][k % 10]), 0.028, Math.sin(k) * 0.3, 0.4, 2400, 0.3));
  // SOFT payoff: a faint bed + small swell through the pause, then a blooming chord (no stab)
  pad(SIL - 0.6, SLAM + 0.4, ['E3', 'B3', 'G4'], 0.009, { type: 'triangle', cut: 600, att: 0.3, rel: 0.3 });
  riser(SIL - 0.1, SLAM, 0.007);
  ['C4', 'G4', 'C5', 'E5', 'G5', 'C6'].forEach((n, i) => pluck(SLAM + 0.05 + i * 0.06, nz(n), 0.06, (i - 2.5) * 0.15, 0.9, 2600, 0.45));
  pad(SLAM, SLAM + 2.3, ['C4', 'G4', 'C5', 'E5'], 0.048, { cut: 2000, att: 0.35, rel: 0.7, send: 0.45 });
  pad(SLAM + 2.0, DURATION, ['F3', 'C4', 'A4', 'E5'], 0.016, { cut: 1000, att: 0.3, rel: 0.4, send: 0.45 });
  each(ET('end'), DURATION - 1.8, BEAT, (t, k) => pluck(t, nz(['C5', 'E5', 'G5', 'E5'][k % 4]), 0.026, Math.sin(k) * 0.3, 0.5, 2200, 0.35));
  motif(DURATION - 1.7, 0.07);

  // ================= SFX =================
  to = 's';
  chime(VW('hook', 'vách'), [nz('E5'), nz('B5')], 0.012, 0);                          // the x-ray: no divider
  for (const id of ['fill', 'myth']) sweep(ET(id) - 0.45, ET(id), 0.006, 600, 2200, 0);   // whoosh only on the real screen changes (morphs)
  sub(VW('seal', 'ép') + 0.1, 0.05);                                                   // the crimp press
  blip(VW('seal', 'kín'), 900, 600, 0.06, 0.016, 0);
  chime(VW('slices', 'pizza'), [nz('G5'), nz('C6')], 0.012, 0.2);
  for (let k = 0; k < 3; k++) blip(VW('plug', 'trượt') + k * 0.4, 420 + k * 40, 360 + k * 40, 0.1, 0.014, -0.2 + k * 0.2);   // the plug sliding
  sub(SLAM, 0.07);
  chime(SLAM + 0.2, [nz('C6'), nz('E6')], 0.018, 0);
  chime(VW('end', 'sọc') + 0.1, [nz('E5'), nz('G5')], 0.014, 0);
