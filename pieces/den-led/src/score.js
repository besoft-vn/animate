  // SCORE BODY — đèn LED (inside buildScore(); see kit/score-head.js). Under a voice: sparse, soft, out of the way.
  // A warm pad + a gentle 8th pluck -> a low hum for the old bulb's heat -> soft blips as electrons step to the junction
  // -> a falling blip + a bright "ping" for each photon -> lower/higher pings for red/blue -> a shimmer for white
  // -> a faint bed + small swell through the pause (never dead silence) -> the payoff chord BLOOMS on the SLAM
  // (0.3 s attack, no click) + soft sub -> end: a settled pad, pings again and the hero motif.
  const each = (t0, t1, step, fn) => { for (let k = 0; t0 + k * step < t1 - 1e-6; k++) fn(t0 + k * step, k); };
  const HERO = [['E5', 0], ['B5', E8]];
  const motif = (t, vel) => HERO.forEach(([n, dt], i) => pluck(t + dt, nz(n), vel, 0.1 - i * 0.1, 0.6, 2600, 0.35));
  const SIL = snap8(VL('white').t1);

  // ================= MUSIC =================
  to = 'm';
  pad(0.0, ET('chip') + 0.1, ['E2', 'B2', 'G#3'], 0.024, { type: 'triangle', cut: 800, att: 0.3, rel: 0.3 });
  motif(0.6, 0.035);
  pad(ET('chip'), SIL, ['C#3', 'G#3', 'E4'], 0.02, { cut: 750, att: 0.4, rel: 0.05, send: 0.3 });
  each(ET('chip'), SIL, E8, (t, k) => {
    const st = t < ET('drop') ? 0 : t < ET('white') ? 1 : 2;
    const on = st === 0 ? k % 2 === 0 : true;
    if (on) pluck(t, nz(['E5', 'G#5', 'B5', 'G#5', 'C#6', 'B5', 'G#5', 'E5'][k % 8]), 0.024 + st * 0.003, Math.sin(k * 0.9) * 0.3, t >= SIL - E8 ? 0.15 : 0.25, 2200 + st * 300, 0.22);
    if (st >= 1 && k % 2 === 0) bass(t, nz(Math.floor(k / 8) % 2 ? 'A2' : 'C#3'), 0.07);
  });
  // the old bulb's heat: a low warm hum while the filament glows
  pad(VW('old', 'nung'), ET('chip'), ['E2', 'B2'], 0.016, { type: 'sawtooth', cut: 380, att: 0.4, rel: 0.4 });
  // SOFT payoff: a faint bed + small swell through the pause, then a blooming chord (no stab)
  pad(SIL - 0.6, SLAM + 0.4, ['C#3', 'G#3', 'E4'], 0.02, { type: 'triangle', cut: 600, att: 0.3, rel: 0.3 });
  riser(SIL - 0.1, SLAM, 0.012);
  ['E2', 'B2', 'E3', 'G#3', 'B3', 'E4'].forEach((n, i) => pluck(SLAM + 0.05 + i * 0.06, nz(n), 0.06, (i - 2.5) * 0.15, 0.9, 2600, 0.45));
  pad(SLAM, SLAM + 2.3, ['E2', 'B2', 'E3', 'G#3', 'B3'], 0.04, { cut: 2000, att: 0.35, rel: 0.7, send: 0.45 });
  pad(SLAM + 2.0, ET('end'), ['E2', 'B2', 'G#3'], 0.016, { cut: 1000, att: 0.3, rel: 0.4, send: 0.45 });
  pad(ET('end') - 0.2, DURATION, ['E2', 'B2', 'E3', 'G#3'], 0.015, { cut: 900, att: 0.4, rel: 0.4, send: 0.45 });
  each(ET('end'), DURATION - 1.5, BEAT, (t, k) => pluck(t, nz(['G#5', 'B5', 'F#5', 'B5'][k % 4]), 0.026, Math.sin(k) * 0.3, 0.5, 2200, 0.35));
  motif(DURATION - 1.6, 0.06);

  // ================= SFX =================
  to = 's';
  // hook: a soft switch-on blip
  blip(0.5, 1200, 1500, 0.05, 0.012, 0);
  // push: small rising ticks as the particles step toward the junction
  each(VW('push', 'đẩy'), VW('push', 'đẩy') + 8 * E16, E16, (t, k) => blip(t, 700 + k * 70, 700 + k * 70, 0.035, 0.009, (k - 3.5) * 0.08));
  // drop: a falling blip on "rơi", a ping on "tụt"
  blip(VW('drop', 'rơi'), 1400, 500, 0.18, 0.012, 0);
  chime(VW('drop', 'bậc'), [nz('B5')], 0.012, 0.2);
  // photon: a bright ping as the photon flies out
  chime(VW('photon', 'bật'), [nz('E6'), nz('B6')], 0.014, 0.2);
  // color: a high ping on "xanh", a lower one on "đỏ"
  chime(VW('color', 'xanh'), [nz('E6')], 0.013, 0.2);
  chime(VW('color', 'đỏ'), [nz('E5')], 0.013, -0.2);
  // white: a shimmer on "trắng"
  chime(VW('white', 'trắng'), [nz('E5'), nz('B5'), nz('G#6')], 0.012, 0);
  // whooshes only on the three real screen changes (morphs)
  for (const id of ['chip', 'drop', 'white']) sweep(ET(id) - 0.45, ET(id), 0.004, 600, 2200, 0);
  sub(SLAM, 0.06);
  chime(SLAM + 0.15, [nz('E5'), nz('B5')], 0.016, 0);
  // end: a ping on "nhảy"
  chime(VW('end', 'nhảy'), [nz('B5'), nz('E6')], 0.014, 0);
