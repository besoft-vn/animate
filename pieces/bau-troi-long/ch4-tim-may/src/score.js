  // SCORE BODY — chapter (GENERATED from shared/score.js). One musical world for all 6 chapters: E major, soft,
  // under the voice. Every chapter: a pad fading in over 0.6 s at 0 and out over the last 0.8 s (so chapters join
  // without a click), a sparse pluck motif, and a paper swish at the very start (page turn). Add only small sfx on
  // words (chime / blip / sweep at VW(id, 'word')). Never a loud hit under speech.
  const each = (t0, t1, step, fn) => { for (let k = 0; t0 + k * step < t1 - 1e-6; k++) fn(t0 + k * step, k); };
  const PROG = [['E3', 'B3', 'G#4'], ['C#3', 'G#3', 'E4'], ['A2', 'E3', 'C#4'], ['B2', 'F#3', 'D#4']];
  to = 'm';
  const BAR = BEAT * 4 * 2, NB = Math.ceil(DURATION / BAR);
  for (let i = 0; i < NB; i++) { const t0 = i * BAR, t1 = Math.min(DURATION, t0 + BAR + 0.3);
    pad(t0, t1, PROG[(i + CH_NUM) % 4], 0.02 * (i === 0 ? 1 : 1), { type: 'triangle', cut: 850, att: i === 0 ? 0.6 : 0.4, rel: t1 >= DURATION ? 0.8 : 0.4, send: 0.35 }); }
  each(1.0, DURATION - 2.0, BEAT * 2, (t, k) => pluck(t, nz(['E4', 'B4', 'G#4', 'C#5', 'B4', 'F#4', 'G#4', 'E4'][(k + CH_NUM * 3) % 8]), 0.018, Math.sin(k * 0.7) * 0.3, 0.5, 2200, 0.3));
  to = 's';
  sweep(0.0, 0.45, 0.006, 700, 2600, 0);   // page turn into the chapter
  chime(VW('n1', 'ít'), [nz('G#5')], 0.008, -0.3);                                   // "ít tím"
  blip(VW('n2', 'mắt'), 1200, 1500, 0.06, 0.008, -0.1);                              // the eye opens
  chime(VW('n3', 'xanh'), [nz('E5'), nz('B5')], 0.010, 0.0);                         // "xanh da trời"
  sweep(VW('n4', 'giọt') - 0.1, VW('n4', 'giọt') + 0.6, 0.004, 900, 2400, 0.3);      // the magnifier
  chime(VW('n5', 'mọi'), [nz('C#5'), nz('E5'), nz('G#5')], 0.008, 0.3);             // six colours out
  sweep(VW('n6', 'mặt') - 0.2, VW('n6', 'mặt') + 0.6, 0.004, 2200, 700, 0.2);        // down to the Moon
  blip(VW('n7', 'lệch'), 1500, 1000, 0.07, 0.009, -0.3);                             // the bent ray
  chime(VW('n7', 'hoàng'), [nz('B4')], 0.008, 0.4);                                  // the sunset teaser
