// Sound for "Ô tô lội nước mùa lũ: vì sao chết máy?" (no narration). Pitched tones only; every effect sits on an event of xn-time.js.
// Deterministic: driven by xn-time.js (same clock, same event lists as the picture) and a seeded PRNG (mulberry32, seed 20261216).
//   bed: soft music in D minor, 88 BPM, all the way through (no silence > 1 s).
//   engine: idle hum (harmonics of the firing rate) + a soft pulse on every firing of K.FIRES (scenes 1, 2, 6); the sputter is the
//     missing firings of the list; the stop is an abrupt metallic "cục" (low thump + inharmonic partials).
//   water: bubbles = short rising sine chirps (on the exhaust bubbles of K.BUBS and while wading), drips = single "tóc" chirps (K.DRIPS),
//     water flowing back up the exhaust = slow falling chirps ("glug").
//   outside (1–5): idle, wading splashes, spark ticks, bubbles, glugs, revs + stall. inside (6–7): compression glide, water-lock "cục".
//   scene 8/9: key click, starter whirr ("rừ rừ": tone chopped at 12 Hz), snap. ✗ = low minor buzz note, ✓ = major chime.
// usage: node tools/audio.mjs → audio-raw.wav; then normalise (README): ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../xn-time.js', import.meta.url), 'utf8'));
const K = globalThis.XN, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), X = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
let seed = 20261216;
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, shape = 1.5) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(X, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** shape * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
// bubble / drip: a short sine whose pitch rises (a bubble's resonance as it forms and pops)
function chirp(t, f0, amp, dur = 0.035, rise = 1.8) { const i0 = Math.round(t * SR), L = Math.round(dur * 2.5 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, f = f0 * Math.pow(rise, Math.min(1, u / dur)); ph += TAU * f / SR; add(X, i0 + k, Math.sin(ph) * Math.exp(-u / dur * 1.6) * Math.min(1, u / 0.002) * amp); } }
function glug(t, f0, amp) { chirp(t, f0, amp, 0.07, 0.55); }
// engine firing pulse (soft): low body + 2nd/3rd harmonics
function thump(t, amp, dec, f = 70) { const i0 = Math.round(t * SR), L = Math.round(Math.min(0.5, 6 / dec) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.2 * Math.min(1, u * dec)) / SR; const e = Math.exp(-u * dec) * Math.min(1, u / 0.002); add(X, i0 + k, (Math.sin(ph) + 0.55 * Math.sin(2 * ph + 0.4) + 0.3 * Math.sin(3 * ph + 0.9)) * e * amp); } }
// metallic "cục": low thump + inharmonic bell partials, abrupt attack
function clunk(t, amp, bright = 1) {
  thump(t, amp * 1.4, 14, 58);
  const P = [[523, 1], [1307, 0.6], [2188, 0.4 * bright], [3110, 0.25 * bright]], i0 = Math.round(t * SR), L = Math.round(0.6 * SR);
  for (let k = 0; k < L; k++) { const u = k / SR; let v = 0; for (const [f, a] of P) v += a * Math.sin(TAU * f * u) * Math.exp(-u * (6 + f / 400)); add(X, i0 + k, v * amp * 0.5 * Math.min(1, u / 0.001)); }
}
function tick(t, f, amp) { const i0 = Math.round(t * SR), L = Math.round(0.05 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) + 0.5 * Math.sin(TAU * f * 1.48 * u)) * Math.exp(-u * 260) * amp); } }
// starter whirr: a harmonic tone chopped at ≈12 Hz ("rừ rừ rừ"), pitch sagging under load
function starter(t0, t1, amp) { tone(t0, t1, (t) => 150 - 25 * seg(t, t0, t1), (t) => amp * Math.min(1, (t - t0) / 0.05) * Math.min(1, (t1 - t) / 0.05) * (0.55 + 0.45 * Math.sin(TAU * 12 * (t - t0))), [1, 0.7, 0.5, 0.35, 0.2]); }

// ================= MUSIC (88 BPM, D minor, soft) =================
const BEAT = 60 / 88, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3']], ROOT = ['D2', 'Bb1', 'F1', 'C2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F3', 'A3', 'D4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.034);
  bass(M, t0, n(ROOT[b % 4]), 0.04, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.013, 0.45); }
}
pad(M, DUR - 3.0, DUR - 0.3, [n('D3'), n('F3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= ENGINE (outside: idle while wading, scenes 1–5) =================
const fireHz = (t) => K.rate(t) / 180;                       // 4 firings per 720°
const HARM = [0.4, 1, 0.8, 0.6, 0.4, 0.25, 0.15];
const ramp = (t, a, b, f = 0.2) => Math.min(1, (t - a) / f) * Math.min(1, (b - t) / f);
tone(0, T.stop3, (t) => 2 * fireHz(t) + 1, (t) => 0.018 * ramp(t, 0, T.stop3, 0.3), HARM);
tone(S[3], T.stall5, (t) => 2 * fireHz(t) + 1, (t) => 0.018 * ramp(t, S[3], T.stall5, 0.15) * (t > T.sput5[0] ? 0.6 + 0.4 * Math.sin(TAU * 7 * t) : 1), HARM);
for (const [t] of K.FIRES) {
  const sc = K.scene(t), sp = K.rate(t) / K.R1, dec = 10 + 20 * clamp(sp);
  if (sc === 1 || sc === 2 || sc === 3) thump(t, 0.012, dec);
  if (sc === 5 && t > T.sput5[0]) thump(t, 0.06, dec);
  if (sc === 6) thump(t, 0.065 - 0.02 * clamp(sp), dec);
}
// scene 1: wading (tyres through water: soft splashes once it is ankle-deep)
for (let t = 2.0; t < S[2] - 0.1; t += 0.13 + 0.15 * rnd()) chirp(t, 500 + 600 * rnd(), 0.012 + 0.01 * clamp((t - 2) / 3));
// scene 2: water reaches the connector → spark ticks, power-down glide when the dash goes dark
for (const [ts] of K.SPARKS) { tick(ts, 3200, 0.05); tick(ts + 0.03, 2600, 0.035); }
glide(T.dark2, T.dark2 + 0.9, 480, 70, 0.03, 0.5);
// scene 3: exhaust bubbles, the stop "cục", water back up the pipe, engine hit
for (const [tb, h1] of K.BUBS) if (h1 < 0.55) chirp(tb, 450 + 600 * h1, 0.03);
clunk(T.stop3, 0.08, 0.6);
for (let t = T.back3[0]; t < T.back3[1]; t += 0.18 + 0.1 * rnd()) glug(t, 300 + 100 * rnd() - 80 * seg(t, T.back3[0], T.back3[1]), 0.045);
clunk(T.eng3, 0.05, 0.5);
// scene 4: two lanes — fast splashing vs slow wading
for (let t = S[3] + 0.1; t < S[4] - 0.1; t += 0.09 + 0.12 * rnd()) { const fast = t > T.cmp4 && rnd() < 0.6; chirp(t, 500 + 700 * rnd(), fast ? 0.04 : 0.018); }
// scene 5: revs rise, splash into the intake, sputter, stall "cục"
for (let t = T.wave5[0]; t < T.stall5 + 0.4; t += 0.08 + 0.1 * rnd()) chirp(t, 600 + 700 * rnd(), 0.045);
for (let t = T.suck5[0]; t < T.suck5[1]; t += 0.12) glug(t, 380 + 120 * rnd(), 0.04);
clunk(T.stall5, 0.08);
// scene 6: air squeezed (rising glide while the piston rises)
glide(T.comp6[0], T.comp6[1] + 0.2, 160, 520, 0.03, 0.8);
// scene 7: left piston compresses, right piston hits the water → "cục"
const LOCK7 = T.rise7[0] + (K.ASTUCK + 180) / 180 * (T.rise7[1] - T.rise7[0]);
glide(T.rise7[0], T.rise7[1] + 0.2, 160, 520, 0.025, 0.8);
clunk(LOCK7, 0.08);
// scene 8: key click, starter whirr + rod groan, snap
tick(T.key8, 1800, 0.06); tick(T.key8 + 0.05, 2400, 0.04);
starter(T.crank8[0], T.snap8, 0.03);
tone(T.crank8[0] + 0.4, T.snap8, (t) => 72 - 18 * seg(t, T.crank8[0], T.snap8) + 3 * Math.sin(TAU * 5 * t), (t) => 0.025 * Math.sin(Math.PI * seg(t, T.crank8[0] + 0.4, T.snap8 + 0.3)), [1, 0.8, 0.6, 0.5, 0.3]);
for (let t = T.crank8[0] + 0.5; t < T.snap8; t += 0.35 + 0.2 * rnd()) tick(t, 900 + 300 * rnd(), 0.03);
clunk(T.snap8, 0.09, 1.4);
tick(T.snap8 + 0.02, 4200, 0.06);
glide(T.snap8 + 0.05, T.snap8 + 1.6, 260, 90, 0.02, 0.4);
// scene 9: ✗ panel starter whirr + clunk, ✓ chime
for (const [a, b] of T.starts9) { tick(a - 0.08, 1800, 0.05); starter(a, b, 0.022); }
clunk(T.starts9[0][1], 0.07, 0.8);
const buzz = (t) => { pluck(X, t, n('D3'), 0.04, 0.5); pluck(X, t + 0.02, n('Ab3'), 0.03, 0.5); };
const chime = (t) => { pluck(X, t, n('D5'), 0.035, 0.7); pluck(X, t + 0.08, n('F#5'), 0.03, 0.7); pluck(X, t + 0.16, n('A5'), 0.03, 0.8); };
buzz(T.lab2c); chime(T.hero3); buzz(T.x3); buzz(T.lab4b); chime(T.hero4); buzz(T.stall5 + 0.1); buzz(T.lab8c); buzz(T.pA9 + 0.2); chime(T.pB9 + 0.4);
for (let t = T.card9 + 0.6; t < DUR - 0.8; t += 0.15 + 0.2 * rnd()) chirp(t, 400 + 500 * rnd(), 0.012);
for (const t of K.DRIPS) chirp(t, 900, 0.04, 0.03, 2.2);

// hero numbers + cuts + end card
for (const [t, f] of [[T.hero1, 'A5'], [T.hero2, 'D5'], [T.hero6, 'D5'], [T.hero7, 'F5'], [T.hero8, 'F5']]) { pluck(X, t, n(f), 0.03, 0.7); pluck(X, t + 0.03, n('A4'), 0.018, 0.6); }
for (let k = 0; k < 3; k++) pluck(X, T.card9 + 0.6 + k * 0.3, n(['D5', 'F5', 'A5'][k]), 0.03, 0.8);
for (const t of S.slice(1, K.NS)) glide(t - 0.3, t + 0.25, 440, 880, 0.02);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const t = i / SR, fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8), dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = (m * 0.9 + mr * 0.1 + X[i]) * fade; out[2 * i + 1] = (mr * 0.9 + m * 0.1 + X[i]) * fade; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3));
