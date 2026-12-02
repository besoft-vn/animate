  // SCORE BODY — động đất (inside buildScore(); see kit/score-head.js). Under a voice: sparse, low, out of the way.
  // a calm low pad (the ground) -> plates: slow deep pulse; lock: a held tense note; bend/years: a creaking rise, the
  // pulse thickens -> a faint bed + small swell through the pause (never dead silence) -> the payoff chord BLOOMS on the
  // SLAM (0.3 s attack, no click) + soft sub rumble -> focus/waves: P = a quick high blip, S = a slower lower wobble,
  // surface = a soft rolling rumble -> the end: the calm pad + the hero motif.
  const each = (t0, t1, step, fn) => { for (let k = 0; t0 + k * step < t1 - 1e-6; k++) fn(t0 + k * step, k); };
  const HERO = [['D4', 0], ['A4', E8]];
  const motif = (t, vel) => HERO.forEach(([n, dt], i) => pluck(t + dt, nz(n), vel, 0.1 - i * 0.1, 0.6, 2600, 0.35));
  const SIL = snap8(VL('years').t1);

  // ================= MUSIC =================
  to = 'm';
  pad(0.0, ET('lock') + 0.1, ['D3', 'A3', 'F4'], 0.024, { type: 'triangle', cut: 800, att: 0.3, rel: 0.3 });
  motif(0.6, 0.035);
  pad(ET('lock'), SIL, ['D3', 'A3', 'E4'], 0.022, { cut: 750, att: 0.4, rel: 0.05, send: 0.3 });
  each(ET('plates'), SIL, E8, (t, k) => {
    const st = t < ET('bend') ? 0 : t < ET('years') ? 1 : 2;
    const on = [k % 4 === 0, k % 2 === 0, true][st];
    if (on) pluck(t, nz(['D4', 'A4', 'E4', 'A4', 'F4', 'A4', 'E4', 'C5'][k % 8]), 0.03 + st * 0.004, Math.sin(k * 0.9) * 0.3, t >= SIL - E8 ? 0.15 : 0.3, 2000 + st * 300, 0.2);
    if (st >= 1 && k % 2 === 0) bass(t, nz(Math.floor(k / 8) % 2 ? 'A1' : 'D2'), 0.08 + st * 0.01);
  });
  // SOFT payoff: a faint bed + small swell through the pause, then a blooming chord (no stab)
  pad(SIL - 0.6, SLAM + 0.4, ['D3', 'A3', 'E4'], 0.02, { type: 'triangle', cut: 600, att: 0.3, rel: 0.3 });
  riser(SIL - 0.1, SLAM, 0.012);
  ['D3', 'A3', 'D4', 'F4', 'A4', 'D5'].forEach((n, i) => pluck(SLAM + 0.05 + i * 0.06, nz(n), 0.065, (i - 2.5) * 0.15, 0.9, 2600, 0.45));
  pad(SLAM, SLAM + 2.3, ['D3', 'A3', 'D4', 'F4', 'A4'], 0.04, { cut: 2000, att: 0.35, rel: 0.7, send: 0.45 });
  pad(SLAM + 2.0, ET('end'), ['D3', 'A3', 'F4'], 0.016, { cut: 1000, att: 0.3, rel: 0.4, send: 0.45 });
  pad(ET('end') - 0.2, DURATION, ['D3', 'A3', 'D4', 'F4'], 0.015, { cut: 900, att: 0.4, rel: 0.4, send: 0.45 });
  each(ET('end'), DURATION - 1.5, BEAT, (t, k) => pluck(t, nz(['F4', 'A4', 'E4', 'A4'][k % 4]), 0.028, Math.sin(k) * 0.3, 0.5, 2200, 0.35));
  motif(DURATION - 1.6, 0.06);

  // ================= SFX =================
  to = 's';
  // hook: a slow low drift under the hero's feet
  sweep(VW('hook', 'trôi') - 0.1, VW('hook', 'trôi') + 1.4, 0.004, 200, 500, 0);
  // plates: the seams written on — small pencil ticks
  each(VW('plates', 'vỡ'), VW('plates', 'vỡ') + 0.9, E8, (t, k) => blip(t, 900 - k * 60, 700 - k * 50, 0.02, 0.012, -0.2 + k * 0.15));
  // lock: a dull "clunk" as the teeth lock
  blip(VW('lock', 'dính'), 260, 180, 0.12, 0.02, 0);
  // bend / years: soft creaks
  each(VW('bend', 'cong'), VW('bend', 'cong') + 1.5, BEAT, (t, k) => sweep(t, t + 0.35, 0.004, 300 + k * 40, 520 + k * 40, Math.sin(k) * 0.3));
  each(VW('years', 'năng'), SIL - 0.2, BEAT, (t, k) => sweep(t, t + 0.3, 0.004 + k * 0.0006, 340 + k * 50, 600 + k * 50, 0));
  // bridge whooshes (not on the slam)
  for (const id of ['plates', 'lock', 'focus', 'end']) sweep(ET(id) - 0.45, ET(id), 0.005, 600, 2200, 0);
  // the slam: a soft sub + a low rumble that dies away (no click)
  sub(SLAM, 0.07);
  sweep(SLAM + 0.05, SLAM + 1.6, 0.007, 120, 60, 0);
  chime(SLAM + 0.15, [nz('A5'), nz('D6')], 0.016, 0);
  // focus: a chime on "chấn tiêu", one on "chấn tâm"
  chime(VW('focus', 'tiêu'), [nz('A5')], 0.014, -0.1);
  chime(VW('focus', 'tâm'), [nz('D6')], 0.014, 0.1);
  // waves: P = quick high blips, S = slower lower wobbles
  each(VW('waves', 'Pê'), VW('waves', 'Pê') + 1.0, E8, (t, k) => blip(t, 1500, 1300, 0.03, 0.014, -0.2));
  each(VW('waves', 'Ét'), VW('waves', 'Ét') + 1.4, BEAT * 0.75, (t, k) => blip(t, 600, 450, 0.1, 0.016, 0.2));
  // surface: a soft rolling rumble
  sweep(VW('surface', 'lắc') - 0.2, VW('surface', 'lắc') + 1.6, 0.007, 90, 160, 0);
