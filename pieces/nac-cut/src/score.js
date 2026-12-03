  // SCORE BODY — nấc cụt (inside buildScore(); see kit/score-head.js). Under a voice: sparse, warm, a little comic.
  // a light dinner pad + the hero motif -> dome: slow breathing swells -> full: bubbly plucks -> up/down: a rising then a
  // falling run of soft plucks (the signal travelling) -> jolt: a quick upward gulp, a faint bed + small swell in the
  // pause (never dead silence) -> the payoff chord BLOOMS on the SLAM (0.3 s attack, no click) + a soft "hic" blip ->
  // rate: a gentle ticking loop -> baby: a lullaby-ish pad -> the motif to close.
  const each = (t0, t1, step, fn) => { for (let k = 0; t0 + k * step < t1 - 1e-6; k++) fn(t0 + k * step, k); };
  const HERO = [['C5', 0], ['E5', E8], ['G4', BEAT]];
  const motif = (t, vel) => HERO.forEach(([n, dt], i) => pluck(t + dt, nz(n), vel, 0.1 - i * 0.1, 0.6, 2400, 0.35));
  const SIL = snap8(VL('jolt').t1);
  const hic = (t, v = 0.03) => blip(t, 700, 1100, 0.08, v, 0.1);   // a soft rising "hic" blip (no noise click)

  // ================= MUSIC =================
  to = 'm';
  pad(0.0, ET('dome') + 0.1, ['C3', 'G3', 'E4'], 0.022, { type: 'triangle', cut: 800, att: 0.3, rel: 0.3 });
  motif(0.4, 0.1);
  pad(ET('dome'), ET('full') + 0.1, ['A2', 'E3', 'C4'], 0.02, { cut: 700, att: 0.6, rel: 0.2, send: 0.3 });
  each(ET('dome'), ET('full'), BEAT * 2, (t, k) => sweep(t, t + 0.9, 0.003, 300, 700, 0));       // slow breaths
  pad(ET('full'), ET('jolt') + 0.1, ['F2', 'C3', 'A3'], 0.02, { cut: 800, att: 0.4, rel: 0.1, send: 0.3 });
  each(ET('full'), ET('up'), E8, (t, k) => { if (k % 2 === 0) pluck(t, nz(['F5', 'A5', 'C6', 'A5'][(k / 2) % 4]), 0.026, Math.sin(k) * 0.4, 0.25, 2600, 0.25); });
  each(ET('up'), ET('down'), E8, (t, k) => pluck(t, nz(['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5'][k % 10]), 0.028, -0.3, 0.3, 2400, 0.3));
  each(ET('down'), ET('jolt'), E8, (t, k) => pluck(t, nz(['A5', 'G5', 'E5', 'D5', 'C5', 'A4', 'G4', 'E4', 'D4', 'C4'][k % 10]), 0.028, 0.3, 0.3, 2400, 0.3));
  each(ET('jolt'), SIL, BEAT, (t, k) => bass(t, nz(['F2', 'G2', 'A2', 'C3'][k % 4]), 0.07));
  // SOFT payoff: a faint bed + small swell through the pause, then a blooming chord (no stab)
  pad(SIL - 0.6, SLAM + 0.4, ['D3', 'A3', 'E4'], 0.016, { type: 'triangle', cut: 600, att: 0.3, rel: 0.3 });
  riser(SIL - 0.3, SLAM, 0.012);
  ['C3', 'G3', 'C4', 'E4', 'G4', 'C5'].forEach((n, i) => pluck(SLAM + 0.05 + i * 0.06, nz(n), 0.06, (i - 2.5) * 0.15, 0.9, 2600, 0.45));
  pad(SLAM, SLAM + 2.3, ['C3', 'G3', 'C4', 'E4'], 0.046, { cut: 2000, att: 0.35, rel: 0.7, send: 0.45 });
  pad(SLAM + 2.0, DURATION, ['F2', 'C3', 'A3', 'E4'], 0.016, { cut: 1000, att: 0.3, rel: 0.4, send: 0.45 });
  each(ET('rate'), ET('baby'), BEAT, (t, k) => pluck(t, nz(k % 2 ? 'G5' : 'C6'), 0.022, k % 2 ? 0.3 : -0.3, 0.2, 2600, 0.2));
  each(ET('baby'), ET('end'), BEAT, (t, k) => pluck(t, nz(['E5', 'G5', 'C5', 'G5'][k % 4]), 0.024, Math.sin(k) * 0.3, 0.6, 2000, 0.4));
  each(ET('end'), DURATION - 1.8, BEAT, (t, k) => pluck(t, nz(['C5', 'E5', 'G5', 'E5'][k % 4]), 0.026, Math.sin(k) * 0.3, 0.5, 2200, 0.35));
  motif(DURATION - 1.7, 0.07);

  // ================= SFX =================
  to = 's';
  hic(VW('hook', 'hức') - 0.05);
  hic(VW('jolt', 'giật') - 0.05, 0.026);
  sweep(VW('jolt', 'hút'), VW('jolt', 'hút') + 0.8, 0.005, 400, 1400, 0);          // air rushing in
  for (const id of ['dome', 'baby', 'end']) sweep(ET(id) - 0.45, ET(id), 0.006, 600, 2200, 0);   // whoosh only on the real screen changes
  sub(SLAM, 0.07);
  hic(SLAM + 0.02, 0.035);
  chime(SLAM + 0.25, [nz('E5'), nz('G5')], 0.016, 0);
  chime(VW('end', 'lệch') + 0.1, [nz('C6'), nz('E6')], 0.012, 0);
