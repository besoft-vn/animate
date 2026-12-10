// Tonal-only sound for "Phanh khí nén" (no noise layers, no narration). Deterministic, driven by pk-time.js.
//   bed: soft music in A major, 92 BPM, all the way through (no silence > 1 s).
//   outside (scenes 1, 6, 7): diesel tone = harmonic series on 50 Hz (6 cyl at 1.000 v/ph), louder with the rig speed.
//   brake air in: a soft rising glide (louder for a bigger application); shoes touching: low thump.
//   AIR RELEASE "PSSHHT" (house rule §4 exception, 11/12: the truck's own characteristic sound): seeded white noise, band-passed
//   2–8 kHz (2nd-order HP + LP), a little extra hiss above 6 kHz, ≤ 15 ms attack, exponential decay 0,4–0,9 s, plus a short low
//   thump on the big ones. Used ONLY at the moments air is exhausted on screen (pale streaks): service release (scenes 1, 2, 7),
//   relay release (scene 5), spring-chamber dump (scene 3, big), governor cut-out (scene 4, small), hose snap (scene 6, biggest),
//   bus door (applications scene).
//   scene 3: low-air buzzer (pitched beeps) while the hold-off pressure is under ≈ 5,5 bar, heavy low "clunk" when the spring lands.
//   scene 4: compressor = pulsed pitched tone at the pumping rate, the gauge hum rises with the pressure, cut-out chirp, water plinks.
//   scene 5: pedal clicks, fill glides, release chirps at the relay. scene 6: hose snap (thump + falling glide), trailer brakes.
//   scene 7: one pluck per axle as the brake wave reaches it (front → trailer), final chord. Hero chimes; pitched swish at cuts.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../pk-time.js', import.meta.url), 'utf8'));
const K = globalThis.PK, T = K.T, S = K.S, DUR = K.DUR;
// film clock (DUR, with the applications insert) vs story clock (DUR0): music + insert sounds are laid on the film clock,
// the original scenes' effects are made on the story clock and spliced (story t ≥ INS[0] moves INS[1] s later).
const DUR0 = K.DUR0, INS = K.INS;
const SR = 48000, NF = Math.ceil(DUR * SR), N0 = Math.ceil(DUR0 * SR), TAU = Math.PI * 2;
let N = NF, X = new Float32Array(N0);
const M = new Float32Array(NF);
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, trem = 0) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; const tr = trem ? 0.6 + 0.4 * Math.sin(TAU * trem * k / SR) : 1; add(X, i0 + k, (Math.sin(ph) + 0.25 * Math.sin(2 * ph)) * Math.sin(Math.PI * Math.min(1, u * 3) / 2) * (1 - u) ** 1.2 * tr * amp); } }
function swell(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(X, i0 + k, (Math.sin(ph) + 0.3 * Math.sin(2 * ph + 0.5)) * Math.sin(Math.PI * u) ** 1.3 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.08 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(t, f, amp, dec = 12) { const i0 = Math.round(t * SR), L = Math.round(0.6 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.3 * Math.min(1, u * 4)) / SR; add(X, i0 + k, Math.sin(ph) * Math.exp(-u * dec) * Math.min(1, u / 0.002) * amp); } }
// seeded noise + RBJ biquads (deterministic)
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function biquad(type, f, q = 0.707) { const w = TAU * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q); let b0, b1, b2; if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; } else { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
// truck air release: amp = peak level, dec = decay length (s), th = low thump level (0 = none)
let HISS_SEED = 1;
function hiss(t, amp, dec, th = 0) {
  const r = rng(977 * HISS_SEED++), h1 = biquad('hp', 2000), h2 = biquad('hp', 2000), l1 = biquad('lp', 8000), l2 = biquad('lp', 8000), sh = biquad('hp', 6000);
  const i0 = Math.round(t * SR), L = Math.round((dec * 1.6 + 0.05) * SR);
  for (let k = 0; k < L; k++) {
    const u = k / SR, w = r() * 2 - 1, bp = l2(l1(h2(h1(w)))), hs = sh(w);
    const e = Math.min(1, u / 0.012) * Math.exp(-u * 4.2 / dec) * (1 + 0.12 * Math.sin(TAU * 23 * u) * Math.exp(-u * 3));   // fast attack, exp decay, slight flutter
    add(X, i0 + k, (bp * 2.2 + hs * 0.35) * e * amp);
  }
  if (th > 0) thump(t, 62, th, 14);
}
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }

// ================= MUSIC (92 BPM, A major, soft) =================
const BEAT = 60 / 92, BAR = BEAT * 4;
const PROG = [['A2', 'C#3', 'E3'], ['F#2', 'A2', 'C#3'], ['D3', 'F#3', 'A3'], ['E2', 'G#2', 'B2']], ROOT = ['A1', 'F#1', 'D2', 'E1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['A2', 'C#3', 'E3', 'A3'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.032);
  bass(M, t0, n(ROOT[b % 4]), 0.045, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.013, 0.45); }
}
pad(M, DUR - 3.6, DUR - 0.3, [n('A2'), n('C#3'), n('E3'), n('A3')], 0.045, 0.5, 0.3);

// ================= MACHINE =================
// diesel idle/drive tone outside (scene 1 until the zoom, scenes 6, 7)
const outside = (t) => (t < S[1] + 1.2 ? 1 - seg(t, S[1] + 0.2, S[1] + 1.2) : t >= S[5] ? seg(t, S[5], S[5] + 0.4) * (1 - 0.5 * seg(t, DUR0 - 2.5, DUR0)) : 0);
N = N0;   // ---- story-clock effects from here
tone(0, DUR0, (t) => 50 + 10 * clamp(K.vRig(t) / K.V0), (t) => (0.012 + 0.012 * clamp(K.vRig(t) / K.V0)) * outside(t), [1, 0.6, 0.45, 0.3, 0.18, 0.1]);
// slowed scenes 2–3: soft low hum; the drum turning = slow pitched pulse at 10 studs/rev
tone(S[1], S[3], () => 70, (t) => 0.01 * seg(t, S[1] + 0.5, S[1] + 1.5) * (1 - seg(t, S[3] - 0.4, S[3])), [1, 0.5, 0.25]);
tone(S[1] + 1, S[3] - 5, () => 330, (t) => 0.006 * clamp(K.wDrum(t) / K.W_SLOW) * (0.5 + 0.5 * Math.sin(K.aDrum(t) * 10)), [1, 0.2]);
// scene 3: low-air buzzer while the hold-off pressure is low (pitched beeps, 4 per s)
tone(T.drain3[0], T.cmp3[0] + 0.3, () => 880, (t) => (K.ps3(t) < 5.5 ? 0.02 : 0) * (Math.sin(TAU * 4 * t) > 0 ? 1 : 0) * (1 - seg(t, T.cmp3[0], T.cmp3[0] + 0.3)), [1, 0.3]);
// scene 4: compressor: pumping pulses (2 cyl, 14 rad/s visual crank → 4,5 pulses/s), pitch rises a little with the load; gauge hum
const pumping = (t) => (t >= T.comp4 && t < T.fill4[1] ? seg(t, T.comp4, T.comp4 + 0.3) : 0);
tone(S[3], S[4], (t) => 98 + 30 * clamp(K.pg4(t) / 8.5), (t) => 0.03 * pumping(t) * (0.35 + 0.65 * Math.max(0, Math.sin(14 * 2 * (t - T.comp4)))), [1, 0.5, 0.25]);
tone(S[3], S[4], (t) => 220 + 220 * clamp(K.pg4(t) / 8.5), (t) => 0.008 * seg(t, T.fill4[0], T.fill4[0] + 0.3) * (1 - seg(t, S[4] - 0.4, S[4])), [1, 0.2]);
// water drops from the drain valve: high plinks
for (let i = 0; i < 26; i++) { const t0 = T.drain4[0] + 0.1 + i * 0.05; if (t0 < T.drain4[1] - 0.1 && i % 2 === 0) pluck(X, t0 + 0.4, 1600 + 900 * ((i * 7) % 5) / 5, 0.012, 0.15); }
// scene 6: trailer brakes holding after the snap (low steady tone fades with the stop)
tone(T.snap6, S[6], () => 110, (t) => 0.012 * seg(t, T.snap6 + 0.1, T.snap6 + 0.5) * (1 - seg(t, T.stop6, S[6])), [1, 0.4]);

// ================= EVENTS =================
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'hero') { pluck(X, t, n('E5'), 0.03, 0.7); pluck(X, t + 0.04, n('A5'), 0.026, 0.8); }
  if (kind === 'fill') swell(t, t + 0.5 + 0.2 * v, 260, 260 + 300 * v, 0.03 + 0.03 * v);
  if (kind === 'psst') hiss(t, 0.035 + 0.05 * v, 0.3 + 0.45 * v, v >= 0.8 ? 0.05 : 0);
  if (kind === 'dump') hiss(t, 0.095, 0.85, 0.05);
  if (kind === 'tick') click(t, 1300, 0.03, 0.8);
  if (kind === 'shoe') thump(t, 90 / Math.sqrt(v), 0.08 * v, 10);
  if (kind === 'cmp') { pluck(X, t, n('C#5'), 0.02, 0.5); }
  if (kind === 'cutout') { click(t, 1400, 0.05); hiss(t + 0.03, 0.05, 0.5); }
  if (kind === 'drainOn') click(t, 1700, 0.05, 0.8);
  if (kind === 'pedal') { click(t, 1300, 0.05, 0.8); pluck(X, t, n(v < 1 ? 'A4' : 'E5'), 0.014, 0.3); }
  if (kind === 'snap') { thump(t, 75, 0.07, 9); click(t, 900, 0.04); hiss(t + 0.01, 0.105, 0.9, 0.035); }
  if (kind === 'axle') pluck(X, t, n(['A4', 'C#5', 'C#5', 'E5', 'E5', 'E5'][v]) * (v >= 3 ? [1, 1.122, 1.26][v - 3] : 1), 0.02, 0.5);
  if (kind === 'label') pluck(X, t, n('A5'), 0.008, 0.3);
}
// release at the end of scene 6 stop + scene 7 brake "fill" wave
swell(K.T.brk7, K.T.brk7 + 0.9, 240, 520, 0.05);

// ---- splice the story-clock effects onto the film clock, then the film-clock sounds
{ const Y = new Float32Array(NF), a = Math.round(INS[0] * SR), d = Math.round(INS[1] * SR); for (let i = 0; i < N0; i++) { if (i < a) Y[i] = X[i]; else if (i + d < NF) Y[i + d] = X[i]; } X = Y; N = NF; }
// applications insert: brake / seat / suspension fill, two-tone air horn (pitched), bus-door air release, label plinks, hero chime
{ const A = K.APP;
  pluck(X, A.hero, n('E5'), 0.03, 0.7); pluck(X, A.hero + 0.04, n('A5'), 0.026, 0.8);
  A.on.forEach((t, i) => { pluck(X, t, n(['A5', 'B5', 'C#6', 'E6', 'F#6'][i]), 0.012, 0.35); if (i === 0 || i === 2 || i === 3) swell(t, t + 0.6, 240, 420, 0.03); });
  tone(A.on[1] + 0.1, A.on[1] + 0.9, () => 311, (t) => 0.022 * seg(t, A.on[1] + 0.1, A.on[1] + 0.14) * (1 - seg(t, A.on[1] + 0.8, A.on[1] + 0.9)), [1, 0.5, 0.35, 0.2]);
  tone(A.on[1] + 0.1, A.on[1] + 0.9, () => 370, (t) => 0.018 * seg(t, A.on[1] + 0.1, A.on[1] + 0.14) * (1 - seg(t, A.on[1] + 0.8, A.on[1] + 0.9)), [1, 0.5, 0.35, 0.2]);
  hiss(A.door, 0.055, 0.45);
}
for (const t of [...S.slice(1, 5), INS[0] + INS[1], ...S.slice(5, 7).map(K.film)]) glide(t - 0.25, t + 0.3, 600, 1200, 0.016);   // pitched swish at every cut
for (let k = 0; k < 3; k++) pluck(X, DUR - 3.6 + k * 0.3, n(['A4', 'C#5', 'E5'][k]), 0.025, 0.8);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const t = i / SR, fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8), dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = (m * 0.9 + mr * 0.1 + X[i]) * fade; out[2 * i + 1] = (mr * 0.9 + m * 0.1 + X[i]) * fade; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3), '· full-pedal chamber to 75 % in', K.T75.toFixed(2), 's');
