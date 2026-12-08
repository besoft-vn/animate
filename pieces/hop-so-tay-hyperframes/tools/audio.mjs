// Tonal-only sound for the manual-gearbox video (no noise layers). Deterministic, driven by hs-time.js.
//   engine: 4th firing harmonic f_e = 8·n/60 (+ overtones), soft.
//   gear mesh: f = z · n_input / 60 for the 1st pair (11 t) while the input turns; when a gear carries torque its own
//   pair's mesh tone is added (2nd: 21 t). Ending at 3 000 rpm: 1st 550 Hz · 2nd 1 050 · 3rd 1 450 · 4th 1 600 · 5th 1 350.
//   reverse: straight-cut 12 t at 1 500 rpm → 300 Hz whine with 2nd/3rd harmonics (spur gears whine).
//   synchro friction: a soft tone whose pitch falls with the speed difference; lock "tách" = short 2.6 kHz sine;
//   missed synchro "cạch" = 4 short 1.2 kHz sine pulses. Light music bed (A minor, 96 BPM), pitched glides at scene changes.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../hs-time.js', import.meta.url), 'utf8'));
const K = globalThis.HS, T = K.T, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, B = S) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(B, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.06 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(t, f0, amp, dec = 9) { const i0 = Math.round(t * SR), L = Math.round(0.5 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, f = f0 * (1 + 1.2 * Math.exp(-u * 30)); ph += TAU * f / SR; add(S, i0 + k, (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * Math.exp(-u * dec) * Math.min(1, u / 0.003) * amp); } }

// ================= MUSIC (96 BPM, A minor, soft) =================
const BEAT = 60 / 96, BAR = BEAT * 4;
const PROG = [['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3']], ROOT = ['A1', 'F1', 'C2', 'G1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['A2', 'C3', 'E3', 'A3'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  bass(M, t0, n(ROOT[b % 4]), 0.06, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.022, 0.45); }
}
pad(M, DUR - 2.4, DUR - 0.3, [n('A2'), n('C3'), n('E3'), n('A3')], 0.045, 0.5, 0.3);

// ================= ENGINE + GEAR MESH =================
{
  let pe = 0, p1 = 0, pg = 0, pr = 0;
  const zIn = [0, 11, 21, 29, 32, 27];
  for (let i = 0; i < N; i++) {
    const t = i / SR, e = K.ne(t), ni = K.nG(t), fade = Math.min(1, t / 0.8) * Math.min(1, (DUR - t) / 1.2), real = t >= T.s6;
    pe += TAU * 8 * e / 60 / SR;
    let v = 0; for (let h = 1; h <= 4; h++) v += Math.sin(h * pe + h * 0.7) / Math.pow(h, 1.2);
    S[i] += v * (real ? 0.035 : 0.026) * fade * (t < 5 ? 0.7 : 1);
    // 1st pair mesh tone (input always drives the 1st driven gear)
    p1 += TAU * 11 * ni / 60 / SR;
    const lk = K.locked(t), tq = lk ? K.clutch(t) : 0;
    S[i] += (Math.sin(p1) + 0.2 * Math.sin(2 * p1)) * 0.022 * clamp(ni / 300) * fade * (t < 5 ? 0 : 1) * (real ? 0 : 1) * (1 + 0.6 * (lk === 1 ? tq : 0));
    // 2nd pair under load (slowed scenes)
    if (!real && lk === 2) { pg += TAU * 21 * ni / 60 / SR; S[i] += Math.sin(pg) * 0.02 * tq * fade; }
    // ending: active gear whine at real speed
    if (real) {
      const g = K.gearEnd(t);
      const cf = 1 - seg(t, T.card, T.card + 0.6);
      if (g === 'R') { pr += TAU * 12 * ni / 60 / SR; const a = (0.05 * K.revGo(t)) * cf; S[i] += (Math.sin(pr) + 0.5 * Math.sin(2 * pr + 0.4) + 0.3 * Math.sin(3 * pr + 1.1)) * a * fade; }
      else { pg += TAU * zIn[g] * ni / 60 / SR; S[i] += Math.sin(pg) * 0.014 * fade * clamp(ni / 1500); }
    }
  }
}
// ================= SYNCHRO FRICTION TONE (pitch follows the speed difference) =================
for (const [a, b] of [[T.lev1b, T.sy1b + 0.05], [T.lev2b, T.sy2b + 0.05]]) {
  let ph = 0; const i0 = Math.round(a * SR), i1 = Math.round(b * SR);
  for (let i = i0; i < i1; i++) { const t = i / SR, sp = K.syncPair(t), d = Math.abs(sp.gear - sp.sleeve), f = 330 + 0.45 * d; ph += TAU * f / SR;
    const env = Math.min(1, (t - a) / 0.08) * clamp(d / 80) * Math.min(1, (b - t) / 0.05); add(S, i, (Math.sin(ph) + 0.25 * Math.sin(2 * ph)) * 0.035 * env); }
}
// ================= EVENTS =================
click(T.sel1b, 1500, 0.06, 1.0);                                            // lever into the 1-2 plane
click(T.lev1b, 1900, 0.07, 0.9); click(T.lev2b, 1900, 0.07, 0.9);           // sleeve chamfers touch the blocker
for (const t of [T.sl1b, T.sl2b]) { click(t, 2600, 0.12, 0.6); pluck(S, t + 0.02, n('E6'), 0.05, 0.35); pluck(S, t + 0.1, n('A6'), 0.035, 0.45); }   // "tách"
click(T.out1b, 1700, 0.06, 0.8);                                            // out of 1st (detent)
glide(T.cut1, T.cut1 + 0.35, 300, 520, 0.025); glide(T.cut2, T.cut2 + 0.3, 300, 520, 0.025);          // clutch out
glide(T.eng1a, T.eng1b, 520, 330, 0.02); glide(T.eng2a, T.eng2b, 520, 330, 0.02);                      // clutch in
// missed synchro: "cạch" = 4 short pitched pulses, then the sleeve bounces back
{ const t0 = T.clashHit; for (let k = 0; k < 4; k++) click(t0 + k * 0.016, 1200 - k * 60, 0.13 * Math.pow(0.7, k), 0.9); thump(t0, 140, 0.06, 16); }
// gear changes in the ending
for (const t of [T.g2, T.g3, T.g4, T.g5]) { click(t - 0.05, 1600, 0.05, 0.8); glide(t - 0.15, t + 0.2, 700, 1050, 0.015); }
glide(T.stop, T.stop + T.brake, 900, 600, 0.012);                               // braking
click(T.rev + 0.05, 1300, 0.06, 1.0);                                        // lever into reverse
// scene glides
for (const t of [T.open, T.s3, T.s4, T.s5, T.s6, T.rev, T.card]) glide(t - 0.3, t + 0.25, 480, 960, 0.022);
glide(22.0, 22.45, 700, 1050, 0.016); glide(25.2, 25.7, 1050, 700, 0.016); glide(31.6, 32.0, 700, 1050, 0.016); glide(36.75, 37.3, 1050, 700, 0.016);
glide(T.clash0 - 0.1, T.clash0 + 0.3, 520, 780, 0.014); glide(T.clash1 - 0.3, T.clash1 + 0.1, 780, 520, 0.012);   // aside opens / closes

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
