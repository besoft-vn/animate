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
  chime(VW('h1', 'xanh'), [nz('E5'), nz('B5')], 0.009, -0.2);                        // the sky turns blue
  sweep(VW('h2', 'vẫn'), VW('h2', 'vẫn') + 1.6, 0.004, 1400, 500, 0.3);                // the Sun sinks
  sweep(VW('h3', 'còn'), VW('h3', 'còn') + 0.6, 0.006, 700, 2600, -0.2);              // the page swipe to the Moon
  blip(VW('h4', 'đâu'), 900, 1300, 0.07, 0.010, -0.2);                                // "?" 1
  blip(VW('h4', 'đổi'), 1000, 1450, 0.07, 0.010, 0.2);                                // "?" 2
  chime(VW('h5', 'ý'), [nz('G#5'), nz('E6')], 0.010, 0);                               // one idea
  blip(VW('h6', 'hoàng') - 0.1, 700, 1100, 0.08, 0.008, 0.3);                          // the lid opens
  chime(VW('h6', 'xanh'), [nz('B5'), nz('E6')], 0.008, 0.3);                           // the blue halo
  blip(VW('h6', 'để') + 0.5, 600, 420, 0.08, 0.009, 0.3);                              // the lid closes
