// Tonal-only sound for the DC-motor video (owner: no hiss / rustle / noise beds). Deterministic, from motor-time.js.
//  - motor whine: pitch = commutations per second (2 brushes x segments x rev/s), real-equivalent speed; harmonics fade in
//    with speed; amplitude follows the current a little (a loaded motor growls lower and harder)
//  - slow motion: a soft wooden "tik" on every commutation (+ a tiny bright "tsk" for the brush spark)
//  - start-up: the whine sweeps up as the motor accelerates, droops under load, falls through zero on reversal
//  - music: a light A-minor bed (pads + plucks + bass), 84 BPM, under everything; tonal glides for scene changes
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../motor-time.js', import.meta.url), 'utf8'));
const MT = globalThis.MOTOR, T = MT.T, DUR = MT.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(S, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) * amp); } }
// a wooden "tik": two short damped sines (no noise)
function tik(t, amp) { const i0 = Math.round(t * SR), L = Math.round(0.05 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * 1800 * u) * Math.exp(-u * 260) + 0.7 * Math.sin(TAU * 420 * u) * Math.exp(-u * 90)) * amp); } }
function tsk(t, amp) { const i0 = Math.round(t * SR), L = Math.round(0.02 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, Math.sin(TAU * 5200 * u) * Math.exp(-u * 500) * amp); } }

// ================= MUSIC =================
const BEAT = 60 / 84, BAR = BEAT * 4;
const PROG = [['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3']], ROOT = ['A1', 'F1', 'C2', 'G1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.4, ch = last ? ['A2', 'C3', 'E3', 'A3'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.04);
  bass(M, t0, n(ROOT[b % 4]), 0.08);
  for (let k = 0; k < 8; k++) { const t = t0 + k * BEAT / 2; if (t > DUR - 1.2) break; if (k % 2 && !(t > T.start && t < T.real2)) continue; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k % 4]) * 2, 0.035, 0.5); }
}
pad(M, DUR - 2.6, DUR - 0.4, [n('A2'), n('C3'), n('E3'), n('A3')], 0.045, 0.6, 0.4);

// ================= MOTOR =================
const segs = (t) => (t >= T.parts - 0.3 && t < T.pole3 + 0.3 ? 2 : 3);      // single loop vs 3-pole rotor on screen
const scale = (t) => (t >= T.start && t < T.real2 ? 50 : 1);               // the start-up demo is drawn 50x slowed
// continuous whine (only where the real-equivalent commutation rate is audible)
{ let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, w = MT.speed(t) * scale(t), revs = Math.abs(w) / 360, f = 2 * segs(t) * revs;
    const audible = Math.min(1, Math.max(0, (f - 40) / 120));
    if (audible <= 0) { continue; }
    ph += TAU * Math.min(f, 2400) / SR;
    const I = Math.abs(MT.current(t)), load = 0.7 + 0.5 * Math.min(1, I);
    const k = Math.min(1, f / 700);
    const v = Math.sin(ph) + 0.35 * k * Math.sin(2 * ph + 0.4) + 0.18 * k * Math.sin(3 * ph + 1.1) + 0.25 * Math.sin(ph / 2);
    S[i] += v * audible * 0.055 * load;
  }
}
// commutation ticks in slow motion (each gap passing a brush), louder sparks during the commutator close-up
{ const dt = 1 / 4000; let prev = MT.angle(0);
  for (let t = dt; t < DUR; t += dt) {
    const a = MT.angle(t), sg = segs(t), w = Math.abs(MT.speed(t) * scale(t)), slow = 2 * sg * w / 360 < 25;
    const off = sg === 2 ? 90 : 60, step = 180 / sg * 1;   // gaps pass a brush every 360/(2*sg)... (2 brushes)
    const per = 360 / (2 * sg), k0 = Math.floor((prev - off) / per), k1 = Math.floor((a - off) / per);
    if (k1 !== k0 && slow && t > T.slow0 + 1.2) { const close = t > T.comm && t < T.pole3 ? 1.6 : 1; tik(t, 0.12 * close); tsk(t + 0.004, 0.05 * close); }
    void step; prev = a;
  }
}
// scene changes: soft tonal glides; the reversal: a falling then rising glide on the battery flip
for (const t of [T.parts, T.force, T.comm, T.pole3, T.start, T.real2]) glide(t - 0.35, t + 0.25, 600, 1200, 0.05);
glide(T.rev - 0.05, T.rev + 0.5, 900, 300, 0.06);
// a click when the battery is connected / flipped
tik(T.start, 0.25); tik(T.rev, 0.25);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const d = Math.round(0.011 * SR), m = M[i], mr = i > d ? M[i - d] : 0; out[2 * i] = m * 0.9 + mr * 0.1 + S[i]; out[2 * i + 1] = mr * 0.9 + m * 0.1 + S[i]; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's');
