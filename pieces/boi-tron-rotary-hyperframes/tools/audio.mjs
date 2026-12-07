// Tonal-only sound for "Rotary bôi trơn thế nào?" (no noise layers). Deterministic, driven by bt-time.js.
//  - real speed: engine note on the firing frequency of the 2-rotor 13B (2 firings per shaft turn: 100 Hz at 3,000 rpm) + harmonics
//  - slowed: soft pitched thump each time the drawn rotor fires; oil pump: warm tone whose pitch follows oil pressure;
//    plucks as the oil reaches each part; check ball: click + rising glide; MOP: short high tick per plunger stroke;
//    checklist chimes; "mất nén": falling glide. Light music bed (E minor, 92 BPM) with no gaps; pitched glides at scene changes.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../bt-time.js', import.meta.url), 'utf8'));
const D = globalThis.BT, T = D.T, DUR = D.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, B = S) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(B, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.04 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 900 / dec) + 0.5 * Math.sin(TAU * f * 1.5 * u) * Math.exp(-u * 1400 / dec)) * amp); } }
function thump(t, amp) { const i0 = Math.round(t * SR), L = Math.round(0.8 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, f = 55 + 70 * Math.exp(-u * 10); ph += TAU * f / SR; add(S, i0 + k, (Math.sin(ph) + 0.4 * Math.sin(2 * ph + 0.5) + 0.15 * Math.sin(3 * ph)) * Math.exp(-u * 5) * Math.min(1, u / 0.006) * amp); } }
function tone(t0, t1, fn, amp, B = S, vib = 0) { let ph = 0; for (let i = Math.round(t0 * SR); i < Math.min(N, Math.round(t1 * SR)); i++) { const t = i / SR, e = Math.min(1, (t - t0) / 0.6) * Math.min(1, (t1 - t) / 0.6), f = fn(t) * (1 + vib * Math.sin(TAU * 5 * t)); ph += TAU * f / SR; B[i] += (Math.sin(ph) + 0.3 * Math.sin(2 * ph + 0.4)) * e * amp; } }

// ================= MUSIC (92 BPM, E minor, soft, continuous) =================
const BEAT = 60 / 92, BAR = BEAT * 4;
const PROG = [['E3', 'G3', 'B3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3'], ['D3', 'F#3', 'A3']], ROOT = ['E2', 'C2', 'G1', 'D2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['E3', 'G3', 'B3', 'E4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.034);
  bass(M, t0, n(ROOT[b % 4]), 0.055, 1.5);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.02, 0.45); }
}
pad(M, DUR - 2.4, DUR - 0.3, [n('E3'), n('G3'), n('B3'), n('E4')], 0.045, 0.5, 0.3);

// ================= ENGINE =================
{ const ph = new Float64Array(11); for (let i = 0; i < N; i++) { const t = i / SR, f = D.SPEED(t) / 360 * 2, a = Math.min(1, Math.max(0, (f - 30) / 40)); if (a <= 0) continue;
    let v = 0; for (let h = 1; h <= 10; h++) { ph[h] += TAU * f * h / SR; v += Math.sin(ph[h] + h * 1.1) / Math.pow(h, 0.85) * (h % 2 ? 1 : 0.6); }
    S[i] += v * a * 0.035; } }
// slowed: one soft thump each time a face of the drawn rotor fires (BETA crosses SPARKB)
{ const dt = 1 / 12000; let p = D.PHI(0); const fires = (q) => Math.floor((q / 3 + 60 - D.SPARKB) / 120);
  for (let t = dt; t < DUR; t += dt) { const q = D.PHI(t); if (D.SPEED(t) < 1500 && fires(q) !== fires(p)) thump(t, t > T.j3 ? 0.07 : 0.055); p = q; } }
// oil pump tone: pitch follows the oil pressure while the circuit fills, then holds
tone(T.j1 + 0.3, T.j3 - 0.2, (t) => 150 + 80 * D.PRESS(t) / 350, 0.028, S, 0.003);
// oil reaching each part
D.ARR.forEach(([, t], k) => { if (k % 2 === 0 || k === D.ARR.length - 1) pluck(S, t, n(['B4', 'D5', 'E5', 'G5', 'B5', 'E6'][Math.min(5, k >> 1)]), 0.045, 0.4); });
pluck(S, D.DRILL[1], n('E6'), 0.05, 0.5);
// check ball lifts, jets spray
click(T.ball, 1500, 0.18, 1.2); glide(T.ball, T.ball + 0.9, 330, 660, 0.05);
tone(T.ball + 0.3, T.seal + 0.2, () => n('B4'), 0.014, S, 0.004);
// oil-seal rings: two soft notes
pluck(S, T.seal + 0.6, n('G5'), 0.05, 0.6); pluck(S, T.seal + 0.9, n('B5'), 0.04, 0.6);
// MOP: one short tick per plunger stroke (softer at real speed)
for (const [t] of D.STROKES) click(t, 1900, t < T.real ? 0.16 : 0.06, 0.6);
glide(T.j3 + 0.2, T.j3 + 0.9, 400, 800, 0.03);
// result checklist chimes
for (let k = 0; k < 3; k++) { const t = T.real + 0.85 + 0.7 * k; pluck(S, t, n(['E5', 'G5', 'B5'][k]), 0.06, 0.5); pluck(S, t + 0.08, n(['B5', 'D6', 'E6'][k]), 0.035, 0.5); }
// "mất nén": falling glide
glide(T.nomop + 0.8, T.nomop + 1.9, 520, 180, 0.05);
// scene glides
for (const t of [T.open, T.prob, T.heat, T.three, T.j1, T.j2, T.seal, T.j3, T.burn, T.real, T.nomop, T.note, T.card]) glide(t - 0.3, t + 0.25, 480, 960, 0.022);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = m * 0.9 + mr * 0.1 + S[i]; out[2 * i + 1] = mr * 0.9 + m * 0.1 + S[i]; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3));
