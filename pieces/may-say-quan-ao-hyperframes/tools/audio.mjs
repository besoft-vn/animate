// Sound for "Máy sấy quần áo" (no narration). Deterministic (seeded), driven by ms-time.js (same clock as the picture).
//   bed: soft music in F major, 96 BPM, all the way through (no silence > 1 s).
//   drum: low pitched rumble following the drum speed (swells as the lifters pass) + a soft pitched thump at every landing of the
//     clothes from the shared simulation (scenes 2, 4–7). Fan: short band-limited whoosh when the air starts (≤ 1 s, HYPERFRAMES §4
//     exception) + a quiet pitched blade tone. Heater: rising triangle hum. Water: pitched "plip" at every drop landing (same
//     schedule as the picture); scene 1 jug: plips rising in pitch as it fills. Compressor: 50 Hz-family hum with a ramp (scene 7).
//   Hero chimes, label plucks, catalogue notes, bar swells, pitched swishes at the cuts, end chord.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../ms-time.js', import.meta.url), 'utf8'));
const K = globalThis.MS, T = K.T, S = K.S, DUR = K.DUR;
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
function swell(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(X, i0 + k, (Math.sin(ph) + 0.3 * Math.sin(2 * ph + 0.5)) * Math.sin(Math.PI * u) ** 1.3 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.08 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(t, f, amp, dec = 12) { const i0 = Math.round(t * SR), L = Math.round(0.5 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.3 * Math.min(1, u * 4)) / SR; add(X, i0 + k, (Math.sin(ph) + 0.35 * Math.sin(2 * ph) + 0.15 * Math.sin(3 * ph)) * Math.exp(-u * dec) * Math.min(1, u / 0.002) * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function biquad(type, f, q = 0.707) { const w = TAU * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q); let b0, b1, b2; if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; } else if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } else { b0 = al; b1 = 0; b2 = -al; } const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
const scA = (t, a, b, fi = 0.3, fo = 0.3) => seg(t, a, a + fi) * (1 - seg(t, b - fo, b));

// ================= MUSIC (96 BPM, F major, soft) =================
const BEAT = 60 / 96, BAR = BEAT * 4;
const PROG = [['F3', 'A3', 'C4'], ['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['C3', 'E3', 'G3']], ROOT = ['F2', 'D2', 'Bb1', 'C2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['F3', 'A3', 'C4', 'F4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.03);
  bass(M, t0, n(ROOT[b % 4]), 0.04, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.012, 0.45); }
}
pad(M, DUR - 5.5, DUR - 0.3, [n('F3'), n('A3'), n('C4'), n('F4')], 0.045, 0.5, 0.3);

// ================= DRUM: low rumble that follows the drum speed + soft thump at every landing of the clothes =================
const drumLevel = (t) => { const sc = K.scene(t); if (sc === 2) return scA(t, S[1], S[2], 0.3, 0.3); if (sc >= 4 && sc <= 7) return 0.45 * scA(t, S[3], S[7], 0.4, 0.5) * (sc === 7 ? 0.8 : 1); return 0; };
const wN = (t) => Math.abs(K.omega(t)) / K.W0;
// rumble: 52 Hz family, swelling 3 times per turn (lifters pass), pitch slightly with speed
tone(S[1], S[7], (t) => 46 + 8 * wN(t), (t) => 0.02 * drumLevel(t) * wN(t) * (0.75 + 0.25 * Math.sin(K.drumAng(t) * 3)), [1, 0.5, 0.25, 0.12]);
{
  let last = -1;
  for (const [t, v] of K.LAND) {
    const lv = drumLevel(t); if (lv < 0.02 || v < 1.2 || t - last < 0.09) continue;
    last = t;
    const a = 0.03 * lv * Math.min(1.4, v / 2.5);
    thump(t, 78 + 10 * ((t * 7.3) % 1), a, 16);
    bass(X, t, 156, a * 0.25, 0.12);
  }
}
// ================= FAN: pitched blade tone while air moves (scenes 4–7) =================
const fanA = (t) => { const sc = K.scene(t); if (sc >= 4 && sc <= 7) return scA(t, T.air4, S[7], 0.6, 0.5); return 0; };
tone(T.air4, S[7], (t) => 233, (t) => 0.0045 * fanA(t), [1, 0.4, 0.2]);
// heater hum in the vented scene (triangle-ish, rises as it glows)
tone(T.heat4, S[4] + 0.5, (t) => 110 + 30 * seg(t, T.heat4, T.heat4 + 1.5), (t) => 0.007 * scA(t, T.heat4, S[4] + 0.5, 1.2, 0.6), [1, 0, 0.11, 0, 0.04]);
tone(S[4], S[5] + 0.3, (t) => 140, (t) => 0.004 * scA(t, S[4], S[5] + 0.3, 0.3, 0.5), [1, 0, 0.11, 0, 0.04]);
// compressor hum (scene 7): 100 + 150 Hz (50 Hz family) with a short ramp
tone(T.comp7, S[7] + 0.6, (t) => 50, (t) => 0.016 * scA(t, T.comp7, S[7] + 0.6, 0.4, 0.8), [0.3, 1, 0.7, 0.25, 0.1]);

// ================= EVENTS =================
const r1 = rng(2026);
function whoosh(t, dur, amp) { const bp = biquad('bp', 700, 0.9), i0 = Math.round(t * SR), L = Math.round(dur * SR); for (let k = 0; k < L; k++) { const u = k / L; add(X, i0 + k, bp(r1() * 2 - 1) * Math.sin(Math.PI * Math.min(1, u * 4) / 2) * (1 - u) ** 2 * amp); } glide(t, t + dur, 200, 420, amp * 0.25); }
function plip(t, f, amp) { const i0 = Math.round(t * SR), L = Math.round(0.12 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, ff = f * (1 + 1.2 * Math.min(1, u / 0.04)); ph += TAU * ff / SR; add(X, i0 + k, Math.sin(ph) * Math.exp(-u * 45) * Math.min(1, u / 0.002) * amp); } }
const CARDN = ['A4', 'C5', 'F5'], BARN = ['C5', 'C5', 'F5'];
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'hero') { pluck(X, t, n('F5'), 0.028, 0.7); pluck(X, t + 0.04, n('C6'), 0.022, 0.8); }
  if (kind === 'label') pluck(X, t, n('A5'), 0.008, 0.3);
  if (kind === 'card') { pluck(X, t, n(CARDN[v]), 0.032, 0.6); pluck(X, t + 0.08, n(CARDN[v]) * 2, 0.012, 0.4); }
  if (kind === 'bar') swell(t, t + 1.0, n(BARN[v]) / 2, n(BARN[v]), 0.02);
  if (kind === 'plop') thump(t, 95, 0.05, 14);
  if (kind === 'fan') whoosh(t, 0.9, 0.06);
  if (kind === 'heat') swell(t, t + 1.4, 220, 330, 0.02);
  if (kind === 'click') { click(t, 1000, 0.05); thump(t, 130, 0.02, 28); }
  if (kind === 'compOn') { click(t, 800, 0.06); thump(t, 70, 0.04, 10); }
  if (kind === 'ghost') pluck(X, t, n('C4'), 0.02, 0.5);
  if (kind === 'drip') plip(t, v === 7 ? 900 : 820 + 120 * ((t * 3.7) % 1), v === 7 ? 0.018 : 0.03);
  if (kind === 'fill') plip(t, 380 + 520 * v, 0.022);
}
for (const t of S.slice(1, 8)) glide(t - 0.25, t + 0.3, 600, 1200, 0.016);   // pitched swish at every cut
glide(T.card8 - 0.3, T.card8 + 0.3, 600, 1200, 0.016);
for (let k = 0; k < 3; k++) pluck(X, T.card8 + 0.2 + k * 0.3, n(['F4', 'A4', 'C5'][k]), 0.025, 0.8);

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
