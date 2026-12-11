// Sound for "Bếp hồng ngoại" (no narration). Deterministic (seeded), driven by bep-time.js (same clock as the picture).
//   bed: soft music in F major, 92 BPM, all the way through (no silence > 1 s).
//   coil "glow" tone: pitch and level follow the wire temperature (110 Hz dark → 220 Hz orange); fades with the coil's thermal lag,
//     so the on/off cycling of scene 5 and the cut of scene 6 are audible.
//   current hum (scenes 2, 3, and scene 5 while the relay is closed): pitched 100 Hz + harmonics.
//   fan hum: pitched 320 Hz blade tone + 53 Hz, from switch-on to the end (the fan runs on after switch-off, manual).
//   infrared (scene 4): a soft high pair 1 250 / 1 660 Hz with slow tremolo.
//   Real characteristic sounds (house rule §4 exception), short, only at their events:
//     · touch-key BEEP 2,7 kHz 80 ms (tap on, tap off); · relay "TÁCH" at every switch; · pot set down on the glass (clink + thud);
//     · BOILING burst ≤ 0,9 s when the rolling boil appears (band-passed seeded noise + bubble blops), then only pitched blops.
//   Hero chimes, label plucks, pitched swishes at every cut, check ticks for the pots, final chord.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../bep-time.js', import.meta.url), 'utf8'));
const K = globalThis.BT, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), X = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(X, i0 + k, (Math.sin(ph) + 0.25 * Math.sin(2 * ph)) * Math.sin(Math.PI * Math.min(1, u * 3) / 2) * (1 - u) ** 1.2 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.08 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(t, f, amp, dec = 12) { const i0 = Math.round(t * SR), L = Math.round(0.6 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.3 * Math.min(1, u * 4)) / SR; add(X, i0 + k, Math.sin(ph) * Math.exp(-u * dec) * Math.min(1, u / 0.002) * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
function beep(t, f, amp, d = 0.08) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.min(1, u / 0.004) * Math.min(1, (d - u) / 0.01); add(X, i0 + k, (Math.sin(TAU * f * u) + 0.15 * Math.sin(TAU * 2 * f * u)) * e * amp); } }
function blop(t, f0, amp) { const i0 = Math.round(t * SR), L = Math.round(0.05 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L; ph += TAU * f0 * (1 + 0.9 * u) / SR; add(X, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) * amp); } }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function biquad(type, f, q = 0.707) { const w = TAU * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q); let b0, b1, b2; if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; } else if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } else { b0 = al; b1 = 0; b2 = -al; } const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
const scA = (t, a, b, fi = 0.3, fo = 0.3) => seg(t, a, a + fi) * (1 - seg(t, b - fo, b));

// ================= MUSIC (92 BPM, F major, soft) =================
const BEAT = 60 / 92, BAR = BEAT * 4;
const PROG = [['F3', 'A3', 'C4'], ['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['C3', 'E3', 'G3']], ROOT = ['F2', 'D2', 'Bb1', 'C2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['F3', 'A3', 'C4', 'F4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.03);
  bass(M, t0, n(ROOT[b % 4]), 0.04, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.011, 0.45); }
}
pad(M, DUR - 4.6, DUR - 0.3, [n('F3'), n('A3'), n('C4'), n('F4')], 0.045, 0.5, 0.3);

// ================= COIL glow tone (from the shared wire temperature) =================
const glowLv = (t) => clamp((K.wire(t) - 300) / 700);
tone(0, DUR, (t) => 110 + 110 * glowLv(t), (t) => 0.012 * glowLv(t) * (K.scene(t) === 4 ? 0.6 : 1) * (1 - seg(t, T.card8, DUR)), [1, 0.35, 0.12]);
// current hum: 100 Hz while current is drawn (slowed scenes 2–3, relay closed in scene 5)
tone(S[1], S[5], () => 100, (t) => 0.007 * K.curOn(t) * scA(t, S[1], S[5], 0.3, 0.2), [1, 0.5, 0.25, 0.12]);
// fan: pitched blade tone 320 Hz + 53 Hz, from switch-on; keeps running after switch-off
tone(T.on1, DUR, (t) => 320 + 3 * Math.sin(TAU * 0.3 * t), (t) => 0.0035 * seg(t, T.on1, T.on1 + 1.2), [1, 0.3, 0.1]);
tone(T.on1, DUR, () => 53, (t) => 0.005 * seg(t, T.on1, T.on1 + 1.2), [1, 0.4]);
// infrared shimmer (scene 4)
tone(T.ir4, S[4], () => 1250, (t) => 0.0035 * scA(t, T.ir4, S[4], 0.5, 0.4) * (0.6 + 0.4 * Math.sin(TAU * 3 * t)), [1]);
tone(T.ir4, S[4], () => 1660, (t) => 0.0028 * scA(t, T.ir4, S[4], 0.5, 0.4) * (0.6 + 0.4 * Math.sin(TAU * 3 * t + 2)), [1]);
// scene 6: the sensor climbing — a rising tone 300 → 520 Hz with the temperature, stops at the cut
tone(T.gauge6, T.cut6 + 0.15, (t) => 300 + 220 * clamp((K.tSens(t) - 560) / 230), (t) => 0.006 * scA(t, T.gauge6, T.cut6 + 0.15, 0.3, 0.12), [1, 0.2]);

// ================= bubbles: pitched blops (scene 4 water warming, scenes 7–8 boil) =================
{ const r = rng(2026);
  for (let t = T.bub4; t < S[4] - 0.2; t += 0.12 + r() * 0.25) blop(t, 380 + r() * 280, 0.006);
  for (let t = S[6]; t < DUR - 1; t += 0.05 + r() * 0.1) { const b = K.boil(t); if (r() < b) blop(t, 330 + r() * 330, 0.008 * b * (1 - seg(t, T.card8, DUR))); } }
// the real characteristic boiling burst (≤ 0,9 s), band-passed seeded noise, quick attack, fast decay
{ const r = rng(77), bp = biquad('bp', 700, 0.9), t0 = T.boil7, i0 = Math.round(t0 * SR), L = Math.round(0.9 * SR);
  for (let k = 0; k < L; k++) { const u = k / SR, e = Math.min(1, u / 0.03) * Math.exp(-u * 3.6); X[i0 + k] += bp(r() * 2 - 1) * e * 0.05; } }

// ================= EVENTS =================
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'hero') { pluck(X, t, n('F5'), 0.026, 0.7); pluck(X, t + 0.04, n('C6'), 0.022, 0.8); }
  if (kind === 'label') pluck(X, t, n('C6'), 0.008, 0.3);
  if (kind === 'beep') beep(t, 2700, 0.05);
  if (kind === 'relay') { click(t, v ? 1500 : 1250, 0.07, 1); thump(t, 160, 0.025, 30); }
  if (kind === 'thud') { thump(t, 120, 0.05, 14); click(t + 0.005, 1900, 0.03, 1.4); }
  if (kind === 'tick') pluck(X, t, n(['A5', 'C6', 'F6'][v]), 0.022, 0.4);
  if (kind === 'swap') glide(t - 0.05, t + 0.35, 500, 900, 0.012);
  if (kind === 'warn') { pluck(X, t + 0.02, 880, 0.035, 0.18); pluck(X, t + 0.18, 880, 0.035, 0.18); }
}
for (const t of S.slice(1, 8)) glide(t - 0.25, t + 0.3, 600, 1200, 0.015);   // pitched swish at every cut
glide(T.card8 - 0.3, T.card8 + 0.3, 600, 1200, 0.015);
for (let k = 0; k < 3; k++) pluck(X, DUR - 4.6 + k * 0.3, n(['F4', 'A4', 'C5'][k]), 0.024, 0.8);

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
