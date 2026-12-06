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
  // ch6 word sfx (small, under the voice)
  sweep(VW('r1', 'khoảng') - 0.05, VW('r1', 'khoảng') + 0.6, 0.004, 1800, 900, -0.2);              // the red cross
  chime(VE('r2', 'Đất'), [nz('E5'), nz('B5')], 0.008, -0.3);                                        // tick 1
  chime(VE('r2', 'xiên') + 0.05, [nz('G#5'), nz('E6')], 0.008, 0);                                   // tick 2
  chime(VE('r2', 'ngắn') + 0.05, [nz('B5'), nz('E6'), nz('G#6')], 0.008, 0.3);                       // tick 3
  sweep(ET('r4') + 0.05, ET('r4') + 1.2, 0.005, 500, 2400, 0.2);                                      // across the gutter
  blip(VW('r4', 'nhớ'), 1300, 1900, 0.08, 0.012, 0.1);                                                // sparkle
  sweep(VE('r4', 'nhất') + 0.02, VE('r4', 'nhất') + 0.7, 0.004, 2200, 1400, 0.4);                    // the eraser
  blip(VW('r5', 'hoà'), 900, 1400, 0.07, 0.012, -0.2);                                                // the "?"
