  // SCORE BODY — động cơ đốt trong (inside buildScore(); see kit/score-head.js). Under a voice: sparse, low.
  // The engine's own sounds follow PHI(t) (the same clock as the picture): a soft intake breath while the intake valve is
  // open, a rising squeeze in compression, a small tick on the spark, a muffled thump on every power stroke, an exhaust
  // hiss. Street: a low putter at the real firing rate (idle ~12.5 firings/s). Payoff = a soft bloom on the SLAM (5d).
  const each = (t0, t1, step, fn) => { for (let k = 0; t0 + k * step < t1 - 1e-6; k++) fn(t0 + k * step, k); };
  const HERO = [['E4', 0], ['B4', E8]];
  const motif = (t, vel) => HERO.forEach(([n, dt], i) => pluck(t + dt, nz(n), vel, 0.1 - i * 0.1, 0.6, 2600, 0.35));
  const SIL = snap8(VL('spark').t1);
  // times when the cycle angle crosses a given phase (mod 720) inside [t0, t1)
  const crossings = (ph0, t0, t1) => { const out = []; let prev = PHI(t0); for (let t = t0 + 1 / 240; t < t1; t += 1 / 240) { const p = PHI(t); if (Math.floor((p - ph0) / 720) > Math.floor((prev - ph0) / 720)) out.push(t); prev = p; } return out; };

  // ================= MUSIC =================
  to = 'm';
  pad(0.0, SIL, ['E3', 'B3', 'G#4'], 0.022, { type: 'triangle', cut: 800, att: 0.3, rel: 0.3 });
  motif(0.6, 0.035);
  each(ET('intake'), SIL, BEAT, (t, k) => pluck(t, nz(['E4', 'B4', 'F#4', 'B4'][k % 4]), 0.026, Math.sin(k) * 0.3, 0.3, 2000, 0.2));
  pad(SIL - 0.6, SLAM + 0.4, ['E3', 'B3', 'F#4'], 0.02, { type: 'triangle', cut: 600, att: 0.3, rel: 0.3 });
  riser(SIL - 0.1, SLAM, 0.012);
  ['E3', 'B3', 'E4', 'G#4', 'B4', 'E5'].forEach((n, i) => pluck(SLAM + 0.05 + i * 0.06, nz(n), 0.065, (i - 2.5) * 0.15, 0.9, 2600, 0.45));
  pad(SLAM, SLAM + 2.3, ['E3', 'B3', 'E4', 'G#4', 'B4'], 0.04, { cut: 2000, att: 0.35, rel: 0.7, send: 0.45 });
  pad(SLAM + 2.0, ET('end'), ['E3', 'B3', 'G#4'], 0.016, { cut: 1000, att: 0.3, rel: 0.4, send: 0.45 });
  each(ET('crank'), ET('end'), E8, (t, k) => { if (k % 2 === 0) pluck(t, nz(['E4', 'B4', 'G#4', 'B4'][(k / 2) % 4]), 0.024, Math.sin(k) * 0.3, 0.3, 2200, 0.2); });
  pad(ET('end') - 0.2, DURATION, ['E3', 'B3', 'E4', 'G#4'], 0.015, { cut: 900, att: 0.4, rel: 0.4, send: 0.45 });
  motif(DURATION - 1.6, 0.06);

  // ================= SFX (the engine) =================
  to = 's';
  // street putter: low muffled pulses at the firing rate (~12.5/s), a bit uneven like a real single
  const putter = (t0, t1, vel) => each(t0, t1, 0.08, (t, k) => noiseHit(t + 0.004 * Math.sin(k * 1.7), 0.07, 'lowpass', 160 + 30 * Math.sin(k), 1, vel * (0.8 + 0.2 * Math.sin(k * 2.3)), 0));
  putter(0.1, ET('parts') - 0.2, 0.05);
  putter(ET('end') + 0.2, DURATION - 0.3, 0.045);
  // the morphs (only two real screen changes)
  for (const id of ['parts', 'end']) sweep(ET(id) - 0.45, ET(id), 0.005, 600, 2200, 0);
  // intake: a soft breath while the intake valve is open in the explained cycle
  sweep(ET('intake') + 0.2, VW('compress', 'đóng'), 0.004, 500, 300, -0.3);
  // compression: a rising squeeze
  sweep(VW('compress', 'đi'), VE('compress', 'lần'), 0.004, 300, 900, 0);
  // the spark: a tiny dry tick exactly when PHI passes 350
  for (const t of crossings(ENG.SPARK, ET('spark'), SLAM)) { blip(t, 3200, 2600, 0.03, 0.03, 0.2); noiseHit(t, 0.03, 'highpass', 4000, 1, 0.02, 0.2); }
  // the payoff: a soft muffled thump + sub with the bloom (attack kept soft)
  sub(SLAM, 0.06);
  noiseHit(SLAM, 0.35, 'lowpass', 220, 1, 0.05, 0, 0.2, 90);
  chime(SLAM + 0.15, [nz('B5'), nz('E6')], 0.016, 0);
  // exhaust: a hiss out of the port
  sweep(VW('exhaust', 'xu'), VL('exhaust').t1, 0.005, 1800, 700, 0.3);
  // crank + cam: a muffled thump on every power stroke (follows the speeding-up engine)
  for (const t of crossings(ENG.SPARK + 12, ET('crank'), ET('end') - 0.2)) noiseHit(t, 0.12, 'lowpass', 200, 1, 0.04, 0);
  chime(VW('crank', 'bánh'), [nz('E6')], 0.012, 0);
