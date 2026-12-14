  // SCORE BODY — máy giặt (inside buildScore(); see kit/score-head.js). Under a voice: light, homely, clean.
  // soft pad + a 3-note motif -> section: a low motor drone that rises in pitch with the ramp, gentle plucks
  // -> close-up: slower, thinner -> a faint bed + small swell in the pause (never dead silence) -> the payoff chord
  // BLOOMS on the SLAM (0.3 s attack, no click) -> warm low pad -> the motif to close.
  const each = (t0, t1, step, fn) => { for (let k = 0; t0 + k * step < t1 - 1e-6; k++) fn(t0 + k * step, k); };
  const HERO = [['G5', 0], ['E5', E8], ['C5', BEAT]];
  const motif = (t, vel) => HERO.forEach(([n, dt], i) => pluck(t + dt, nz(n), vel, 0.1 - i * 0.1, 0.6, 2400, 0.35));

  // ================= MUSIC =================
  to = 'm';
  pad(0.0, ET('drain') + 0.1, ['C3', 'G3', 'E4'], 0.024, { type: 'triangle', cut: 800, att: 0.3, rel: 0.3 });
  motif(0.5, 0.11);
  pad(ET('drain'), ET('myth') + 0.1, ['F2', 'C3', 'A3'], 0.02, { cut: 750, att: 0.4, rel: 0.1, send: 0.3 });
  each(ET('drain'), ET('myth'), E8, (t, k) => {
    const st = t < ET('spread') ? 0 : t < ET('ramp') ? 1 : t < ET('wall') ? 2 : 3;
    const on = st <= 1 ? k % 2 === 0 : true;
    if (on) pluck(t, nz([['C5', 'E5', 'G5', 'E5'], ['D5', 'F5', 'A5', 'F5'], ['E5', 'G5', 'C6', 'G5'], ['F5', 'A5', 'C6', 'A5']][st][k % 4]), 0.025 + st * 0.002, Math.sin(k * 0.9) * 0.3, 0.3, 2200 + st * 300, 0.25);
    if (k % 4 === 0) bass(t, nz(st === 3 ? 'F2' : 'C2'), 0.07);
  });
  // the motor: a low hum that rises with the ramp, holds through the spin, fades at the close-up
  drone(ET('spread'), ET('ramp') + 0.2, 55, 0.012, { att: 0.6, rel: 0.2 });
  each(ET('ramp'), EE('ramp'), E8, (t, k, n = Math.round((EE('ramp') - ET('ramp')) / E8)) => drone(t, t + E8 + 0.05, 55 * Math.pow(2, 1.2 * k / n), 0.012, { att: 0.04, rel: 0.04 }));
  drone(ET('wall'), ET('myth') + 0.2, 55 * Math.pow(2, 1.2), 0.012, { att: 0.05, rel: 0.3 });
  pad(ET('myth'), SIL, ['A2', 'E3', 'C4'], 0.02, { cut: 700, att: 0.4, rel: 0.1, send: 0.35 });
  each(ET('myth'), SIL, BEAT, (t, k) => pluck(t, nz(['A4', 'C5', 'E5', 'C5'][k % 4]), 0.024, Math.sin(k) * 0.4, 0.5, 1800, 0.3));
  // SOFT payoff: a faint bed + small swell through the pause, then a blooming chord (no stab)
  pad(SIL - 0.6, SLAM + 0.4, ['E3', 'B3', 'G4'], 0.009, { type: 'triangle', cut: 600, att: 0.3, rel: 0.3 });
  riser(SIL - 0.1, SLAM, 0.007);
  ['C4', 'G4', 'C5', 'E5', 'G5', 'C6'].forEach((n, i) => pluck(SLAM + 0.05 + i * 0.06, nz(n), 0.06, (i - 2.5) * 0.15, 0.9, 2600, 0.45));
  pad(SLAM, SLAM + 2.3, ['C4', 'G4', 'C5', 'E5'], 0.045, { cut: 2000, att: 0.35, rel: 0.7, send: 0.45 });
  pad(SLAM + 2.0, DURATION, ['F3', 'C4', 'A4', 'E5'], 0.016, { cut: 1000, att: 0.3, rel: 0.4, send: 0.45 });
  each(ET('end'), DURATION - 1.8, BEAT, (t, k) => pluck(t, nz(['C5', 'E5', 'G5', 'E5'][k % 4]), 0.026, Math.sin(k) * 0.3, 0.5, 2200, 0.35));
  motif(DURATION - 1.7, 0.07);

  // ================= SFX =================
  to = 's';
  for (const id of ['drain', 'myth', 'end']) sweep(ET(id) - 0.45, ET(id), 0.006, 600, 2200, 0);   // whoosh only on screen changes
  for (let k = 0; k < 4; k++) blip(VW('drain', 'hút') + k * 0.25, 300 - k * 20, 220 - k * 20, 0.12, 0.012, 0.2);   // gurgle
  chime(VW('ramp', 'vòng'), [nz('G5'), nz('D6')], 0.012, 0.1);
  chime(VW('force', 'bốn'), [nz('E5'), nz('B5')], 0.012, -0.1);
  sub(SLAM, 0.06);
  chime(SLAM + 0.2, [nz('C6'), nz('E6')], 0.016, 0);
  for (let k = 0; k < 3; k++) blip(VW('reveal', 'xuyên') + k * 0.2, 1200 - k * 120, 700, 0.08, 0.01, -0.3 + k * 0.3);   // drops through the holes
  chime(VW('end', 'ẩm') + 0.1, [nz('E5'), nz('G5')], 0.013, 0);
