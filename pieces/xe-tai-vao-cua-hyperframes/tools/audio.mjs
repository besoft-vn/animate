// Tonal-only sound for "Xe tải nặng vào cua — vệt từng bánh xe" (no noise layers, no narration). Deterministic, driven by xt-time.js.
//   bed: soft music in F major, 100 BPM, all the way through (no silence > 1 s).
//   real speed (scenes 1, 6, 7: 10 km/h): diesel tone = harmonic series on 62 Hz (low-gear turn) + a tyre hum whose pitch follows the wheel rate.
//   slowed scenes (3–5): soft low roll tone 55 Hz. scene 2: a rising glide while the crescent fills.
//   scene 4–5: a soft pitched "scrub" tone (820 Hz, slow vibrato) whose loudness follows (slip angle / 6,3°)² of the tridem end axles.
//   events: one pluck per legend label, clicks for the radius lines, two-note compare (low → high) in scene 5, a two-tone horn when the
//   motorbike backs off, one tick per second of the timer, a tense interval when the trailer sweeps the spot, chime on each hero number,
//   pitched swish at every cut, final chord.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../xt-time.js', import.meta.url), 'utf8'));
const K = globalThis.XT, VC = globalThis.VC, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), X = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(X, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.08 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(t, f, amp, dec = 12) { const i0 = Math.round(t * SR), L = Math.round(0.6 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.3 * Math.min(1, u * 4)) / SR; add(X, i0 + k, Math.sin(ph) * Math.exp(-u * dec) * Math.min(1, u / 0.002) * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }

// ================= MUSIC (100 BPM, F major, soft) =================
const BEAT = 60 / 100, BAR = BEAT * 4;
const PROG = [['F3', 'A3', 'C4'], ['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['C3', 'E3', 'G3']], ROOT = ['F2', 'D2', 'Bb1', 'C2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['F3', 'A3', 'C4', 'F4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.032);
  bass(M, t0, n(ROOT[b % 4]), 0.045, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.015, 0.45); }
}
pad(M, DUR - 3.2, DUR - 0.3, [n('F3'), n('A3'), n('C4'), n('F4')], 0.045, 0.5, 0.3);

// ================= ENGINE + TYRE HUM =================
const ENG = [1, 0.7, 0.45, 0.3, 0.18, 0.1];
const real = (t) => { const sc = K.scene(t); if (sc === 1) return Math.min(1, t / 0.4) * (1 - seg(t, S[1] - 0.2, S[1] + 1.2)); if (sc === 2) return 1 - seg(t, S[1] - 0.2, S[1] + 1.2); if (sc >= 6) return seg(t, S[5], S[5] + 0.4) * (1 - 0.6 * seg(t, DUR - 3, DUR)); return 0; };
tone(0, DUR, () => 62, (t) => 0.026 * real(t), ENG);
const wheelHz = (t) => K.speed(t) / (TAU * 0.54) * 24;
tone(0, DUR, (t) => Math.max(40, wheelHz(t)), (t) => 0.009 * real(t), [1, 0.3]);
tone(S[2], S[5], () => 55, (t) => 0.013 * seg(t, S[2], S[2] + 0.6) * (1 - seg(t, S[5] - 0.3, S[5])), [1, 0.5, 0.25]);
// crescent fill: rising glide
{ const i0 = Math.round(T.fill2[0] * SR), L = Math.round((T.fill2[1] - T.fill2[0]) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = 220 * Math.pow(2, u); ph += TAU * f / SR; add(X, i0 + k, Math.sin(ph) * Math.sin(Math.PI * Math.min(1, u * 1.1)) ** 1.2 * 0.02); } }
// scrub tone (scenes 4–5): loudness ∝ (slip / 6,3°)²
tone(T.scrub4, S[5] - 0.2, (t) => 820 + 6 * Math.sin(TAU * 5 * t), (t) => { const sl = Math.abs(VC.slipDeg(K.sAt(t), 3, false)) / 6.3; return 0.012 * sl * sl * seg(t, T.scrub4, T.scrub4 + 0.6) * (1 - seg(t, S[5] - 0.6, S[5] - 0.2)) * (K.scene(t) === 5 ? 0.6 : 1); }, [1, 0.25]);

// ================= EVENTS =================
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'leg') pluck(X, t, n(['C5', 'E5', 'G5'][v]), 0.026, 0.4);
  if (kind === 'lab') pluck(X, t, n(['A4', 'C5', 'F5'][v]), 0.022, 0.4);
  if (kind === 'click') click(t, 1800 + 300 * v, 0.04, 0.8);
  if (kind === 'cmp') pluck(X, t, n(v ? 'C5' : 'F4'), 0.03, 0.6);
  if (kind === 'horn') for (let k = 0; k < 2; k++) { tone(t + k * 0.28, t + k * 0.28 + 0.18, () => 420, (tt) => 0.02 * Math.min(1, (tt - t - k * 0.28) / 0.01), [1, 0.4, 0.2]); tone(t + k * 0.28, t + k * 0.28 + 0.18, () => 525, (tt) => 0.016 * Math.min(1, (tt - t - k * 0.28) / 0.01), [1, 0.3]); }
  if (kind === 'tick') { click(t, 2600, 0.035, 0.6); pluck(X, t, n('A5'), 0.012, 0.2); }
  if (kind === 'warn') { pluck(X, t, n('E4'), 0.035, 0.7); pluck(X, t + 0.02, n('F4'), 0.03, 0.7); thump(t, 90, 0.08, 9); pluck(X, t + 0.45, n('E4'), 0.025, 0.6); pluck(X, t + 0.47, n('F4'), 0.02, 0.6); }
  if (kind === 'hero') { pluck(X, t, n('C5'), 0.03, 0.7); pluck(X, t + 0.04, n('F5'), 0.026, 0.8); }
}
for (const t of S.slice(1, 7)) glide(t - 0.3, t + 0.25, 440, 880, 0.018);
for (let k = 0; k < 3; k++) pluck(X, DUR - 3.4 + k * 0.3, n(['F5', 'A5', 'C6'][k]), 0.025, 0.8);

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
