// Tonal-only sound for "Các hệ thống treo phổ biến" (no noise layers). Deterministic, driven by ht-time.js.
//   bed: soft music in D major, 90 BPM, all the way through (no silence > 1 s).
//   1: pothole hits at real speed (low thumps, front then rear 0,31 s later); slowed hit ×10 = longer thump + wheel-hop ticks.
//   2: "spring tone": a sine whose pitch follows the body height (spring only: keeps wobbling; with the damper: one wobble then still);
//      a low pitched "glug" while oil is forced through the piston, click when the damper docks.
//   rigid axle: two-note clunk (left wheel, then the right one answering) at each bump.  4: rising creak tone while the beam twists.
//   5: soft tone that follows the strut bump, then one that follows the steering angle.  6: tone that follows the body roll;
//      MacPherson tilt: a slightly tense interval; double wishbone: a resolved one.  Catalogue: one pluck per type (rising D–E–F#–A).
//   8: soft thumps at every pothole, the same four plucks as the recap rows appear, end chord.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../ht-time.js', import.meta.url), 'utf8'));
const K = globalThis.HT, T = K.T, S = K.S, DUR = K.DUR;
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
// a continuous tone with time-varying pitch and amplitude (functions of t), over [t0, t1]
function tone(t0, t1, fF, aF, h2 = 0.2) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-4) X[i] += (Math.sin(ph) + h2 * Math.sin(2 * ph + 0.4)) * a; } }

// ================= MUSIC (90 BPM, D major, soft) =================
const BEAT = 60 / 90, BAR = BEAT * 4;
const PROG = [['D3', 'F#3', 'A3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3']], ROOT = ['D2', 'B1', 'G1', 'A1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F#3', 'A3', 'D4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.034);
  bass(M, t0, n(ROOT[b % 4]), 0.05, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.018, 0.45); }
}
pad(M, DUR - 2.8, DUR - 0.3, [n('D3'), n('F#3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= SCENE 1 =================
tone(0, T.w1b + 0.3, () => 55, (t) => 0.035 * Math.min(1, t / 0.4) * (1 - seg(t, T.w1b - 0.2, T.w1b + 0.3)), 0.5);    // engine/road hum (pitched)
tone(T.z1b, S[1], () => 55, (t) => 0.022 * seg(t, T.z1b, T.z1b + 0.4) * (1 - seg(t, S[1] - 0.3, S[1])), 0.5);
for (const [t, kind] of K.EVENTS) {
  if (kind === 'hitR') { thump(t, 85, 0.22, 14); click(t, 900, 0.03, 1); }
  if (kind === 'hitS') { thump(t, 70, 0.26, 5); for (let j = 0; j < 3; j++) pluck(X, t + 0.35 + j * 0.8, 220, 0.05 * Math.pow(0.45, j), 0.25); }
  if (kind === 'release') click(t, 1500, 0.05, 0.8);
  if (kind === 'dock') { click(t, 2100, 0.06, 0.8); click(t + 0.015, 1300, 0.045, 0.8); }
  if (kind === 'clunk') { thump(t, 200, 0.12, 18); thump(t + 0.08, 180, 0.1, 18); }
  if (kind === 'twist') pluck(X, t, n('E5'), 0.03, 0.5);
}
glide(T.w1b, T.z1b, 660, 330, 0.025);   // rewind swoop into the replay

// ================= SCENE 2: spring tone follows the body =================
tone(S[1] + 0.5, S[2], (t) => 300 + 1.3 * K.body2(t), (t) => 0.05 * clamp(Math.abs(K.vel2(t)) / 160) * (t > T.pA ? 1 : 0), 0.15);
tone(T.rB, T.rB + 1.6, (t) => 120 - 30 * seg(t, T.rB, T.rB + 1.6), (t) => 0.06 * clamp(Math.abs(K.vel2(t)) / 200), 0.3);   // glug through the holes

// ================= SCENE 3: catalogue — one soft pluck per type as it appears (rising), then quiet ticks as the icons bump =================
T.cat.forEach((t, i) => { pluck(X, t, n(['D5', 'E5', 'F#5', 'A5'][i]), 0.035, 0.6); pluck(X, T.cyc3 + 0.2 + i * 0.35, n(['D6', 'E6', 'F#6', 'A6'][i]), 0.012, 0.3); });

// ================= SCENE 4/5: tones following the bump / twist =================
tone(S[3], S[4], (t) => 220 + K.bump3(t) * 1.2, (t) => 0.02 * clamp(K.bump3(t) / 20), 0.2);
tone(S[4], S[5], (t) => { const r = K.rise4(t); return 330 + (r.L + r.R) * 1.0; }, (t) => { const r = K.rise4(t); return 0.022 * clamp((r.L + r.R) / 15); }, 0.35);

// ================= SCENE 6: bump, steering =================
tone(S[5], S[6], (t) => 260 + K.bump5(t) * 2, (t) => 0.02 * clamp(K.bump5(t) / 10), 0.2);
tone(S[5], S[6], (t) => 392 + K.steer5(t) * 3, (t) => 0.016 * clamp(Math.abs(K.steer5(t)) / 6), 0.1);
pluck(X, S[5] + 1.5, n('A4'), 0.03, 0.5);

// ================= SCENE 7: roll =================
tone(S[6], S[7], (t) => 247 + K.roll6(t) * 12, (t) => 0.018 * clamp(K.roll6(t) / 1.5), 0.2);
for (const R of [T.r6a, T.r6b, T.r6c]) { pluck(X, R[1], n('D5'), 0.035, 0.7); pluck(X, R[1] + 0.03, n('A5'), 0.03, 0.7); }   // resolved (double wishbone: wheel stays upright)
for (const R of [T.r6b, T.r6c]) { pluck(X, R[1] + 0.35, n('F4'), 0.03, 0.6); pluck(X, R[1] + 0.37, n('F#4'), 0.025, 0.6); }   // tense (MacPherson ghost tilts)
pluck(X, S[4] + 0.4, n('A4'), 0.025, 0.5); pluck(X, T.turn3[0], n('E4'), 0.025, 0.5);

// ================= SCENE 8: potholes at real speed, then the recap rows (same plucks as the catalogue) + end chord =================
for (const h of K.H7V) { const t = S[7] + h; thump(t, 85, 0.14, 14); thump(t + K.WB / K.V, 80, 0.1, 14); }
T.rows8.forEach((t, i) => pluck(X, t, n(['D5', 'E5', 'F#5', 'A5'][i]), 0.03, 0.6));
for (let k = 0; k < 3; k++) pluck(X, T.rows8[3] + 0.5 + k * 0.3, n(['D5', 'F#5', 'A5'][k]), 0.03, 0.8);
for (const t of S.slice(1, 8)) glide(t - 0.3, t + 0.25, 440, 880, 0.02);   // pitched swish at every cut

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
