// Tonal-only sound for the windscreen-wiper video (no noise layers). Deterministic, driven by gm-time.js.
//   motor: armature slot tone f = 12 · n_arm (rps), n_arm = 60 × crank speed → LO ≈ 480 Hz, HI ≈ 720 Hz at real speed;
//          in the slowed S2 the tone follows the slowed speed (≈ 50–320 Hz). Soft, with a 2nd harmonic.
//   blade: a soft pitched glide tone that follows the arm speed; a short high "tick" at every reversal (lip flips over).
//   park:  "tách" when the park contact opens and the motor brakes; stalk detent clicks; relay double-click for INT pulses.
//   rain:  pitched plinks (short decaying sines on a pentatonic scale, 1.2–3.5 kHz), density follows the rain in each scene.
//   music: light bed (D major, 84 BPM, pad + bass + plucks), brighter voicing in the Mita MS2 segment; pitched glides at scene changes.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../gm-time.js', import.meta.url), 'utf8'));
const K = globalThis.GM, T = K.T, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const n = (s) => { const m = /^([A-G]#?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const hsh = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return x - Math.floor(x); };
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, B = S) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(B, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.06 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(t, f0, amp, dec = 9) { const i0 = Math.round(t * SR), L = Math.round(0.5 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, f = f0 * (1 + 1.2 * Math.exp(-u * 30)); ph += TAU * f / SR; add(S, i0 + k, (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * Math.exp(-u * dec) * Math.min(1, u / 0.003) * amp); } }

// ================= MUSIC (84 BPM, D major, soft) =================
const BEAT = 60 / 84, BAR = BEAT * 4;
const PROG = [['D3', 'F#3', 'A3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3']], ROOT = ['D2', 'B1', 'G1', 'A1'];
const PROG2 = [['G3', 'B3', 'D4'], ['D3', 'F#3', 'A3'], ['E3', 'G3', 'B3'], ['A2', 'C#3', 'E3']], ROOT2 = ['G1', 'D2', 'E2', 'A1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, ms = t0 >= T.s6 - 0.5 && t0 < T.card, last = (b + 1) * BAR >= DUR - 2.0;
  const ch = last ? ['D3', 'F#3', 'A3', 'D4'] : ms ? PROG2[b % 4] : PROG[b % 4], rt = ms ? ROOT2[b % 4] : ROOT[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.034);
  bass(M, t0, n(rt), 0.06, 1.5);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.02, 0.45); }
}
pad(M, DUR - 2.6, DUR - 0.3, [n('D3'), n('F#3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= MOTOR TONE + BLADE GLIDE =================
{
  let pm = 0, pb = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, tr = K.trackAt(t), TR = K.TR[tr];
    if (tr === 'D') continue;                                     // blade cross-section: no motor shown
    const om = TR.om(t), arm = om * K.RATIO, f = 12 * arm, fade = Math.min(1, (DUR - t) / 1.5);
    const vis = tr === 'F' ? (t < T.card ? 0.35 : 0.25) : 1;      // MS2/card: motor far in the background
    if (f > 30) { pm += TAU * f / SR; S[i] += (Math.sin(pm) + 0.35 * Math.sin(2 * pm + 0.6)) * 0.03 * clamp(arm / 6) * vis * fade; }
    {
      const w = Math.abs(K.dphi(tr, t, 1 / 400)), fb = 260 + 2.2 * w;
      pb += TAU * fb / SR; S[i] += Math.sin(pb) * 0.014 * clamp(w / 120) * vis * fade;
    }
  }
}
// ================= EVENTS FROM THE CLOCK =================
// reversals (lip flips) and park stops for each scene's own track, inside that scene's window
const WINS = [['A', 0, 5.2], ['B', 5.0, 14.0], ['C', 14.0, 24.0], ['D', 24.0, 34.0], ['E', 34.0, 42.0], ['F', 42.0, DUR - 0.8]];
for (const [tr, a, b] of WINS) {
  let prev = 0, omPrev = K.TR[tr].om(a);
  for (let t = a; t < b; t += 0.002) {
    const d = K.dphi(tr, t), om = K.TR[tr].om(t), k = tr === 'F' ? 0.3 : 1;
    if (prev !== 0 && Math.sign(d) !== Math.sign(prev) && Math.abs(d - prev) > 0.5) {
      if (tr === 'D') { click(t, 2300, 0.11, 0.8); pluck(S, t + 0.01, n('A6'), 0.03, 0.25); }
      else click(t, 2100, 0.05 * k, 0.7);
    }
    if (omPrev > 0.05 && om < 0.005 && tr !== 'B') { click(t, 1600, 0.09 * k, 0.8); thump(t, 160, 0.05 * k, 14); }
    if (Math.abs(d) > 1e-6) prev = d; omPrev = om;
  }
}
// stalk detents, relay pulses
for (const [ts] of K.SW3) click(ts, 1450, 0.08, 1.0);
for (const p of [1.3, ...K.INT3]) { click(p, 1200, 0.07, 0.9); click(p + 0.3, 1100, 0.05, 0.9); }
// S4 blade settles on the glass
thump(25.2, 220, 0.05, 12); click(25.2, 1800, 0.04, 1.0);
// S5: the brakes come on (soft falling tone)
glide(38.4, 40.9, 700, 420, 0.012);
// MS2 points: bright plucks
for (const [t, f] of [[T.m1, 'D6'], [T.m2, 'E6'], [T.m3, 'F#6'], [T.m4, 'A6']]) { pluck(S, t, n(f), 0.05, 0.5); pluck(S, t + 0.09, n(f) * 1.5, 0.03, 0.5); }
// ================= RAIN PLINKS (pitched) =================
const PENT = ['D6', 'E6', 'F#6', 'A6', 'B6', 'D7', 'E7'].map(n);
function rainAt(t) {
  if (t < 5.2) return 9;                 // S1
  if (t < 14) return 2;                   // under the cowl: muffled
  if (t < 24) return 6;
  if (t < 34) return 4;
  if (t < 42) return t < T.wipe5 ? 16 : 12;   // heavy rain
  if (t < T.card) return 3;
  return 4;
}
{ let i = 0; for (let t = 0.05; t < DUR - 1.0; i++) { const r = rainAt(t); t += (0.4 + 1.2 * hsh(i, 7)) / r; const f = PENT[Math.floor(hsh(i, 8) * PENT.length)] * (0.5 + 0.5 * Math.floor(hsh(i, 9) * 2)); pluck(S, t, f, (0.012 + 0.016 * hsh(i, 10)) * (t < 14 && t > 5.2 ? 0.6 : 1), 0.05 + 0.06 * hsh(i, 11)); } }
// ================= SCENE GLIDES =================
for (const t of [T.s2, T.s3, T.s4, T.s4b, T.s5, T.s6, T.card]) glide(t - 0.3, t + 0.25, 480, 960, 0.022);
glide(9.6, 10.1, 700, 1050, 0.014); glide(T.s4c - 0.1, T.s4c + 0.3, 900, 600, 0.014);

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
