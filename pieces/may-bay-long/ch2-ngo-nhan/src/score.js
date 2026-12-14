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
  // chapter sfx on words
  blip(VW('m2', 'không'), 520, 300, 0.12, 0.011, -0.3);                       // the bubble pops
  chime(VW('m2', 'lực'), [nz('E5'), nz('B5')], 0.012, -0.2);                   // the green lift arrow
  chime(VW('m5', 'gặp'), [nz('G#5')], 0.01, 0.3);                              // the meeting ring
  blip(VW('m7', 'nhưng'), 700, 420, 0.1, 0.012, 0.3);                          // the red cross
  sweep(35.3, 36.4, 0.004, 1800, 900, 0.3);                                     // the eraser rub
  chime(VW('m9', 'sớm'), [nz('E5'), nz('G#5')], 0.012, -0.3);                  // top puff arrives first
  sweep(VW('m10', 'chiếc') + 0.4, VW('m10', 'chiếc') + 1.5, 0.005, 900, 2600, 0.4); // the paper plane swoops in
