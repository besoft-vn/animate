// Tonal-only sound for the hydraulic brake & ABS video (no noise layers). Deterministic, driven by pa-time.js.
//   tyre hum: 10th harmonic of the wheel's rotation, 10 · n / 60 (880 rpm → 147 Hz), falls with the speed.
//   line pressure (slow-motion scenes): soft sine 110 + 2·p Hz (110 → 234 Hz at 62 bar) while the pressure builds.
//   pad rub while the brake bites: triangle-ish tone at the real disc pitch (147 Hz × n/880).
//   locked tyre: 1.9 kHz sine with 6 Hz vibrato (pitched squeal), impact = 70 Hz sine thud + pitched clicks.
//   ABS at real speed (hook stop, final stop): a 15 Hz tick pattern = one pitched tick (110 Hz body + 1.6 kHz click) per
//   valve cycle, plus the pump whine (≈260 Hz). In the slow-motion ABS scene: one valve click per phase change, pump whine.
//   light music bed (A minor, 92 BPM); pitched glides at scene changes; plucks for the chain chips and the end card.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../pa-time.js', import.meta.url), 'utf8'));
const K = globalThis.PA, T = K.T, DUR = K.DUR;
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
function tick(t, amp) {                                     // one ABS valve cycle: short low body + bright click (both pitched)
  const i0 = Math.round(t * SR), L = Math.round(0.035 * SR);
  for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 120); add(S, i0 + k, (Math.sin(TAU * 110 * u) * e + 0.35 * Math.sin(TAU * 1600 * u) * Math.exp(-u * 900)) * amp); }
}
function thud(t, amp) { const i0 = Math.round(t * SR), L = Math.round(0.6 * SR); for (let k = 0; k < L; k++) { const u = k / SR, f = 70 * (1 - 0.3 * Math.min(1, u * 3)); add(S, i0 + k, Math.sin(TAU * f * u) * Math.exp(-u * 7) * Math.min(1, u / 0.003) * amp); } }

// ================= MUSIC (92 BPM, A minor, soft) =================
const BEAT = 60 / 92, BAR = BEAT * 4;
const PROG = [['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3']], ROOT = ['A1', 'F1', 'C2', 'G1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['A2', 'C3', 'E3', 'A3'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  bass(M, t0, n(ROOT[b % 4]), 0.06, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.022, 0.45); }
}
pad(M, DUR - 2.4, DUR - 0.3, [n('A2'), n('C3'), n('E3'), n('A3')], 0.045, 0.5, 0.3);

// ================= CONTINUOUS LAYERS =================
{
  let ph = 0, pp = 0, pr = 0, pq = 0, pw = 0, lastC7 = -1, lastC1 = -1, lastPh6 = 'norm';
  for (let i = 0; i < N; i++) {
    const t = i / SR, fade = Math.min(1, t / 0.6) * Math.min(1, (DUR - t) / 1.2);
    const real = t < T.s2 || (t >= T.s5 && t < T.s6) || (t >= T.s7 && t < T.card);
    const nw = K.nWheel(t), p = K.pLine(t);
    // tyre hum (real-speed road scenes), follows the car speed; silent when the wheel is locked? no: tyre still slides → squeal instead
    if (real) { const fh = 10 * Math.max(nw, 0) / 60; ph += TAU * fh / SR; const a = 0.022 * Math.min(1, nw / 300); S[i] += (Math.sin(ph) + 0.35 * Math.sin(2 * ph + 0.4)) * a * fade; }
    // line pressure tone (slow-motion hydraulic scenes)
    if (t >= T.s2 && t < T.s5) { const f = 110 + 2 * p; pp += TAU * f / SR; const dp = Math.abs(K.pLine(t + 0.02) - p) / 0.02; const a = 0.008 + 0.0009 * Math.min(30, dp); S[i] += Math.sin(pp) * a * win(t, T.s2, T.s5, 0.3, 0.3); }
    // pad rub at the real disc pitch while the brake bites (hook stop, caliper, drum, final stop)
    const bite = (t >= T.b1 && t < T.s2 && K.vCar(t) > 0) || (t >= T.s4 && t < T.s5 && p > 5) || (t >= T.b7 && t < T.card && K.vCar(t) > 0);
    if (bite) { const f = 147 * Math.max(0.15, nw / 880); pr += TAU * f / SR; const v = Math.asin(Math.sin(pr)) * 0.64 + 0.3 * Math.sin(3 * pr); S[i] += v * 0.014 * clamp(p / 62) * fade; }
    // locked tyre squeal (no ABS) — pitched, with vibrato
    const sq = t >= T.b5 + 0.12 && t < K.TIMP ? win(t, T.b5 + 0.12, K.TIMP, 0.06, 0.05) : 0;
    if (sq > 0) { const f = 1900 + 70 * Math.sin(TAU * 6 * t); pq += TAU * f / SR; S[i] += (Math.sin(pq) + 0.2 * Math.sin(2 * pq)) * 0.03 * sq; }
    // ABS pump whine (real-speed stops and slow-motion scene)
    const pumpA = (t >= T.b1 + 0.2 && t < K.TSTOP1) ? 0.006 : K.absOn7(t) ? 0.009 : (t >= T.abs0 + 0.3 && t < T.s7) ? 0.008 : 0;
    if (pumpA > 0) { pw += TAU * 262 / SR; S[i] += (Math.sin(pw) + 0.3 * Math.sin(2 * pw)) * pumpA; }
    // ABS ticks at 15 Hz (one per valve cycle) — real-speed stops
    if (K.absOn7(t)) { const c = Math.floor((t - T.b7 - 0.2) * 15); if (c !== lastC7) { lastC7 = c; tick(t, 0.11); } }
    if (t >= T.b1 + 0.2 && t < K.TSTOP1) { const c = Math.floor((t - T.b1 - 0.2) * 15); if (c !== lastC1) { lastC1 = c; tick(t, 0.06); } }
    // slow-motion ABS: one valve click per phase change
    if (t >= T.s6 && t < T.s7) { const q = K.phase6(t); if (q !== lastPh6) { lastPh6 = q; click(t, q === 'dump' ? 1500 : q === 'hold' ? 1900 : 2300, 0.07, 0.8); if (q === 'dump') glide(t, t + 0.3, 520, 300, 0.012); } }
  }
}
// ================= EVENTS =================
click(T.b1, 2200, 0.05, 0.8);                                                                // foot on the pedal
for (const t of [T.p2a, T.p3a, T.p3ba, T.p4a, T.p4ba]) click(t, 2400, 0.045, 0.8);           // each slow-motion press starts
click(24.0, 1700, 0.07, 1.0); click(25.2, 1600, 0.07, 1.0); click(T.p4ba + 0.5 * (T.p4bb - T.p4ba), 1500, 0.07, 1.0);   // pads / shoes touch
click(T.b5, 2200, 0.05, 0.8); click(T.b7, 2200, 0.05, 0.8);
thud(K.TIMP, 0.22); click(K.TIMP, 900, 0.08, 1.4); click(K.TIMP + 0.05, 640, 0.06, 1.4);     // impact
for (const t of [T.s2, T.s3, T.s3b, T.s4, T.s4b, T.s5, T.s6, T.s7, T.card]) glide(t - 0.3, t + 0.25, 480, 960, 0.022);
for (let k = 0; k < 5; k++) pluck(S, T.s7 + 0.15 + k * 0.15, n(['A4', 'C5', 'E5', 'G5', 'A5'][k]), 0.03, 0.4);    // chain chips light up (engine drives)
pluck(S, T.b7 + 0.05, n('E5'), 0.03, 0.5); pluck(S, T.b7 + 0.2, n('A5'), 0.03, 0.5);                     // brake + ABS takes over
pluck(S, T.card + 0.1, n('A5'), 0.035, 0.6); pluck(S, T.card + 0.25, n('E6'), 0.025, 0.7);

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
