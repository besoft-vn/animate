// Tonal-only sound for the final-drive & differential video (no noise layers). Deterministic, driven by vs-time.js.
//   engine: 4th firing harmonic f = 8·n/60 (+ overtones), soft; louder while the ice wheel spins (engine 900 → 2 000 rpm).
//   final-drive mesh (16-tooth pinion): f = 16 · n_pinion / 60 (real pitch even in slow motion):
//     100 km/h → 1 012 Hz · 20 km/h → 202 Hz · ice scene (case 131 rpm) → 151 Hz.
//   spider teeth while cornering: 10 teeth × 18 rpm / 60 = 3 Hz → a soft pitched tick per tooth.
//   solid axle: tyre-scrub "squeal" = 1.9 kHz sine with 6 Hz vibrato, pulsed by stick-slip (pitched, never noise).
//   assembly "tách" = short sine clicks; light music bed (D minor, 96 BPM); pitched glides at scene changes.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../vs-time.js', import.meta.url), 'utf8'));
const K = globalThis.VS, T = K.T, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const win = (t, a, b, fi = 0.3, fo = 0.3) => Math.min(seg(t, a, a + fi), 1 - seg(t, b - fo, b));
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, B = S) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(B, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.06 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }

// ================= MUSIC (96 BPM, D minor, soft) =================
const BEAT = 60 / 96, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3']], ROOT = ['D2', 'Bb1', 'F1', 'C2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F3', 'A3', 'D4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  bass(M, t0, n(ROOT[b % 4]), 0.06, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.022, 0.45); }
}
pad(M, DUR - 2.4, DUR - 0.3, [n('D3'), n('F3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= ENGINE + FINAL-DRIVE MESH + SPIDER TICKS + SCRUB =================
{
  let pe = 0, pm = 0, pq = 0, cum = 0, lastTooth = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, e = K.ne(t), fade = Math.min(1, t / 0.6) * Math.min(1, (DUR - t) / 1.2);
    const real = t < T.s2 || (t >= T.s3 && t < T.card), ice = t >= T.s6 && t < T.s7;
    pe += TAU * 8 * e / 60 / SR;
    let v = 0; for (let h = 1; h <= 4; h++) v += Math.sin(h * pe + h * 0.7) / Math.pow(h, 1.2);
    S[i] += v * (ice ? 0.05 : real ? 0.03 : 0.018) * fade;
    // final-drive mesh tone
    const fm = 16 * K.nPin(t) / 60; pm += TAU * fm / SR;
    const am = (t < T.s2 ? 0.006 : t < T.s3 ? 0.012 * seg(t, 6.6, 7.2) : t < T.s6 ? 0.016 * seg(t, 14.8, 15.6) : t < T.s7 ? 0.014 : 0.012) * (1 - seg(t, T.card, T.card + 0.6));
    S[i] += (Math.sin(pm) + 0.25 * Math.sin(2 * pm + 0.5)) * am * fade;
    // spider teeth ticks: real tooth-passing rate (10 teeth × n_spider)
    cum += Math.abs(K.nSp(t)) / 60 * 10 / SR;
    if (Math.floor(cum) !== lastTooth) { lastTooth = Math.floor(cum); if (t > T.s5 && t < T.s5b) click(t, 2400, 0.05, 0.9); }
    // solid axle: pitched stick-slip squeal
    const sq = win(t, T.s5b + 0.4, T.s6 - 0.15, 0.3, 0.3);
    if (sq > 0) { const f = 1900 + 70 * Math.sin(TAU * 6 * t); pq += TAU * f / SR; const pulse = 0.55 + 0.45 * Math.sin(TAU * 4.2 * t) ** 2; S[i] += (Math.sin(pq) + 0.2 * Math.sin(2 * pq)) * 0.03 * sq * pulse; }
  }
}
// ================= EVENTS =================
for (const t of [14.8, 15.6, 16.4, 17.2]) { click(t, 2600, 0.07, 0.7); pluck(S, t + 0.02, n('A5'), 0.03, 0.35); }   // part names appear ("tách")
for (const t of [T.s2, T.s3, T.s4, T.s5, T.s5b, T.s6, T.s7, T.card]) glide(t - 0.3, t + 0.25, 480, 960, 0.022);
glide(T.s5 + 0.3, T.s5 + 1.3, 520, 700, 0.012);                                  // into the corner
glide(T.s6 + 0.25, T.s6 + 1.0, 300, 600, 0.02);                                   // ice wheel spins up
for (let k = 0; k < 6; k++) pluck(S, T.s7 + 0.3 + k * 0.3, n(['D5', 'F5', 'A5', 'C6', 'D6', 'F6'][k]), 0.03, 0.4);   // chain chips light up
pluck(S, T.card + 0.1, n('D6'), 0.035, 0.6); pluck(S, T.card + 0.25, n('A6'), 0.025, 0.7);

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
