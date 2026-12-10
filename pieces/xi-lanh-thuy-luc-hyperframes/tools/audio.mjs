// Tonal-only sound for "Xi lanh khí nén – thuỷ lực" (no noise layers, no narration). Deterministic, driven by xl-time.js.
//   bed: soft music in D major, 96 BPM, all the way through (no silence > 1 s).
//   real speed (scenes 1, 7): diesel firing tone = harmonic series on 100 Hz (6 cyl at 2.000 v/ph → 6 × 2.000 / 120 = 100 Hz)
//     + pump whine 300 Hz (9 pistons × 33,3 rev/s) whose loudness follows the oil flow (sum of the cylinder rod speeds).
//   slowed scenes 2–6: soft low hum; scene 3 a flow tone that rises as the pressure builds; scene 4 one pitched thump per weight
//     (oil: short and high = stiff; air: low "boing" whose pitch wobbles with the bounce); scene 5 one click per spool shift and a flow
//     tone while the spool is open (extend lower, retract higher = faster); scene 6 the pump spins up (pitch glides up to 300 Hz),
//     tank / relief valve notes, then the flow tone follows the 4 cylinders; hero chimes, pitched swish at every cut, final chord.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../xl-time.js', import.meta.url), 'utf8'));
const K = globalThis.XL, T = K.T, S = K.S, DUR = K.DUR;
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

// ================= MUSIC (96 BPM, D major, soft) =================
const BEAT = 60 / 96, BAR = BEAT * 4;
const PROG = [['D3', 'F#3', 'A3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3']], ROOT = ['D2', 'B1', 'G1', 'A1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F#3', 'A3', 'D4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.032);
  bass(M, t0, n(ROOT[b % 4]), 0.045, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.014, 0.45); }
}
pad(M, DUR - 3.4, DUR - 0.3, [n('D3'), n('F#3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= MACHINE =================
// oil flow from the shared pose: sum of |rod speeds| (m/s) of boom, arm, bucket cylinders
function flow(t) { const d = 0.03, a = K.fk(K.pose(t - d)), b = K.fk(K.pose(t + d)); return (Math.abs(b.bc.L - a.bc.L) + Math.abs(b.ac.L - a.ac.L) + Math.abs(b.kc.L - a.kc.L)) / (2 * d) / 1000; }
const FL = new Float32Array(Math.ceil(DUR * 100) + 2); for (let i = 0; i < FL.length; i++) FL[i] = flow(i / 100);
const flowAt = (t) => FL[Math.min(FL.length - 1, Math.max(0, Math.round(t * 100)))];
const real = (t) => (t < S[1] ? Math.min(1, t / 0.4) : t < T.zoom2[1] ? 1 - seg(t, S[1], T.zoom2[1]) : t >= S[6] ? seg(t, S[6], S[6] + 0.3) * (1 - 0.5 * seg(t, DUR - 2.5, DUR)) : 0);
tone(0, DUR, () => 100, (t) => 0.02 * real(t), [1, 0.6, 0.4, 0.25, 0.15, 0.08]);
tone(0, DUR, () => 300, (t) => (0.004 + 0.016 * clamp(flowAt(t) / 0.6)) * real(t), [1, 0.25, 0.1]);
// slowed scenes: soft low hum
tone(S[1], S[6], () => 75, (t) => 0.012 * seg(t, T.zoom2[0] + 0.5, T.zoom2[1]) * (1 - seg(t, S[6] - 0.3, S[6])), [1, 0.5, 0.25]);
// scene 3: oil flow tone rising with pressure, then steady while the piston moves
tone(S[2], S[3], (t) => 220 + 110 * seg(t, T.oil3, T.arr3 + 1.0), (t) => 0.012 * seg(t, T.oil3 - 0.3, T.oil3 + 0.5) * (1 - seg(t, S[3] - 0.5, S[3])), [1, 0.3]);
// scene 4: weight lands: oil = short high knock, air = low boing that wobbles with the bounce (1,4 Hz, decays like the motion)
thump(T.land4, 196, 0.1, 22); click(T.land4, 1200, 0.03);
tone(T.land4, T.land4 + 3.2, (t) => 98 * (1 + 0.18 * Math.exp(-(t - T.land4) * 1.3) * Math.cos((t - T.land4) * TAU * 1.4)), (t) => 0.05 * Math.exp(-(t - T.land4) * 1.1) * Math.min(1, (t - T.land4) / 0.01), [1, 0.4]);
// scene 5: flow tone while the spool is open (extend: lower; retract: higher, the rod moves 2× faster)
tone(S[4], S[5], (t) => (K.spool5(t) < 0 ? 247 : 330), (t) => 0.013 * clamp(Math.abs(K.spool5(t)) * 1.3), [1, 0.3]);
// scene 6: pump spins up (glide to 300 Hz), oil flows in the circuit; after the pull-back the flow follows the 4 cylinders
tone(T.pump6, S[6], (t) => 60 + 240 * seg(t, T.pump6, T.pump6 + 1.2), (t) => 0.014 * seg(t, T.pump6, T.pump6 + 0.4) * (t < T.pull6[1] ? 1 : 0.4 + 0.6 * clamp(flowAt(t) / 0.5)) * (1 - seg(t, S[6] - 0.3, S[6])), [1, 0.25, 0.1]);

// ================= EVENTS =================
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'spool') { click(t, v === 0 ? 1500 : 1900, 0.05, 0.8); pluck(X, t, n(v < 0 ? 'D5' : v > 0 ? 'A5' : 'F#5'), 0.016, 0.3); }
  if (kind === 'dim') { click(t, 1600, 0.04, 0.8); click(t + 0.18, 1900, 0.04, 0.8); }
  if (kind === 'add') pluck(X, t, n(['D4', 'F#4', 'A4'][v]), 0.03, 0.6);
  if (kind === 'hero') { pluck(X, t, n('A5'), 0.03, 0.7); pluck(X, t + 0.04, n('D6'), 0.026, 0.8); }
}
for (const t of S.slice(1, 7)) glide(t - 0.3, t + 0.25, 440, 880, 0.018);   // pitched swish at every cut
// scene 7: a soft low note each time the bucket bites (dig) and when soil leaves it (dump)
for (const t of [S[6] + 0.7, S[6] + 2.8 + 1.0, S[6] + 2.8 + 6.0]) { thump(t, 110, 0.05, 9); pluck(X, t, n('D4'), 0.012, 0.5); }
for (let k = 0; k < 3; k++) pluck(X, DUR - 3.4 + k * 0.3, n(['D5', 'F#5', 'A5'][k]), 0.025, 0.8);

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
