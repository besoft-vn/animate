// Sound for "Động cơ Harley V-twin" (no narration). Pitched tones only + the engine's own firing pulses.
// Deterministic: driven by hv-time.js (the same crank angle as the picture) and a seeded PRNG (mulberry32, seed 20261214).
//   bed: soft music in E minor, 92 BPM, all the way through (no silence > 1 s).
//   firing pulse ("thump") on every firing that is on screen, at the real short–long timing of the clock (315° then 405°):
//     a low body (≈72 Hz, small pitch drop) + 2nd/3rd harmonics (audible on phone speakers) + a short pitched "pop" (≈300 Hz).
//     At real idle (850 v/ph) each pulse is ≈40 ms long, so the 62 / 79 ms gaps stay audible: the "po-ta-to" rhythm. Kept under the music.
//   scene 2: slow (×20) → real speed: the pulses close up into the rhythm. scene 4: a note on each firing (A high, B low) = short–long.
//   scene 3: soft pluck each time the pin passes a cylinder axis. scene 6: pitched tick on every valve opening.
//   scene 8: pulses + a hum on the mean firing frequency as the revs rise; softer under the end card.
//   cuts: pitched swish; hero numbers: soft plucks.
// usage: node tools/audio.mjs → audio-raw.wav; then normalise (README): ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../hv-time.js', import.meta.url), 'utf8'));
const K = globalThis.HV, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), X = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
let seed = 20261214;
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(X, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.08 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
// firing pulse: `dec` = decay rate (1/s): ≈ 26 at real idle (≈40 ms), ≈ 8 when slowed down
function thump(t, amp, dec) {
  const f0 = 72 * (1 + 0.05 * (rnd() - 0.5)), fp = 300 * (1 + 0.06 * (rnd() - 0.5));
  const i0 = Math.round(t * SR), L = Math.round(Math.min(0.6, 6 / dec) * SR); let ph = 0;
  for (let k = 0; k < L; k++) {
    const u = k / SR; ph += TAU * f0 * (1 - 0.25 * Math.min(1, u * dec)) / SR;
    const e = Math.exp(-u * dec) * Math.min(1, u / 0.002);
    let v = (Math.sin(ph) + 0.55 * Math.sin(2 * ph + 0.4) + 0.3 * Math.sin(3 * ph + 0.9)) * e;
    v += 0.35 * Math.sin(TAU * fp * u) * Math.exp(-u * dec * 3.5) * Math.min(1, u / 0.001);
    add(X, i0 + k, v * amp);
  }
}

// ================= MUSIC (92 BPM, E minor, soft) =================
const BEAT = 60 / 92, BAR = BEAT * 4;
const PROG = [['E3', 'G3', 'B3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3'], ['D3', 'F#3', 'A3']], ROOT = ['E2', 'C2', 'G1', 'D2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['E3', 'G3', 'B3', 'E4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.034);
  bass(M, t0, n(ROOT[b % 4]), 0.04, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.014, 0.45); }
}
pad(M, DUR - 3.0, DUR - 0.3, [n('D3'), n('F3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= ENGINE =================
const rpmF = (t) => K.rate(t) / 360;                        // mean firings per second (2 per 720°)
for (const [t, kind, c, r] of K.EVENTS) {
  const sc = K.scene(t), sp = r / K.R1;                     // 1 = real idle speed
  const dec = 8 + 18 * clamp(sp);
  if (kind === 'fire') {
    let a = 0;
    if (sc === 1) a = 0.04 * seg(t, 0, 0.4);
    if (sc === 2) a = 0.07 - 0.015 * clamp(sp);
    if (sc === 4) { a = 0.065; pluck(X, t + 0.004, n(c === 0 ? 'E5' : 'B4'), 0.035, 0.5); }
    if (sc === 5) a = 0.045;
    if (sc === 6) a = 0.03;
    if (sc === 7) a = 0.045;
    if (sc === 8) a = 0.04 * clamp(1.6 - sp / 2.2, 0.25, 1) * (1 - 0.5 * seg(t, T.card8, T.card8 + 1.5));
    if (a > 0) thump(t, a, sc === 8 ? Math.max(dec, 26 * sp) : dec);
  }
  if (kind === 'tdc' && sc === 3) pluck(X, t, n(c === 0 ? 'B4' : 'G4'), 0.02, 0.35);
  if ((kind === 'ivo' || kind === 'evo') && sc === 6 && t > T.cam6 + 0.5) click(t, kind === 'ivo' ? 2600 : 1900, 0.035, 0.9);
}
// scene 8: hum on the mean firing frequency as the revs rise (harmonic stack), softer under the end card
tone(S[7], DUR, rpmF, (t) => 0.02 * seg(rpmF(t), 16, 34) * (1 - 0.5 * seg(t, T.card8, T.card8 + 1.5)), [1, 0.7, 0.5, 0.3, 0.18, 0.1]);

// hero numbers + cuts + end card
const HERO = [T.hero1, T.hero2, T.hero3, T.hero4, T.hero5, T.hero6, T.hero7, T.hero8];
HERO.forEach((t, i) => { pluck(X, t, n(['E5', 'G5', 'B5', 'E5', 'G5', 'B5', 'E5', 'B5'][i]), 0.03, 0.7); pluck(X, t + 0.03, n('B4'), 0.018, 0.6); });
for (let k = 0; k < 3; k++) pluck(X, T.card8 + 0.6 + k * 0.3, n(['E5', 'G5', 'B5'][k]), 0.03, 0.8);
pluck(X, T.bal7 + 0.2, n('D5'), 0.025, 0.8);
for (const t of S.slice(1, 8)) glide(t - 0.3, t + 0.25, 440, 880, 0.02);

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
