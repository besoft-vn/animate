// Tonal-only sound for the rice-cooker video (no noise layers, no bubbling). Deterministic, driven by nc-time.js.
//   element hum: 100 Hz (mains 50 Hz × 2) + 200 Hz, level ∝ heater power (700 W cook, 60 W keep-warm).
//   "temperature tone": soft sine whose pitch follows the pot-bottom temperature (110 Hz + 1,2 Hz/°C), so it rises on the
//   ramp, stays perfectly flat on the 100 °C plateau, creeps up to 103 °C and stops at the click.
//   switch: "tách" when the contacts close (short pitched clicks), "cạch" at the trip (low body + bright click + chime).
//   warning: two-note falling tone at the early trip. Light music bed (F major, 84 BPM) throughout, pitched glides at cuts.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../nc-time.js', import.meta.url), 'utf8'));
const K = globalThis.NC, T = K.T, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, B = S) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(B, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.08 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(t, f, amp) { const i0 = Math.round(t * SR), L = Math.round(0.4 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, Math.sin(TAU * f * (1 - 0.25 * Math.min(1, u * 4)) * u) * Math.exp(-u * 12) * Math.min(1, u / 0.002) * amp); } }

// ================= MUSIC (84 BPM, F major, soft) =================
const BEAT = 60 / 84, BAR = BEAT * 4;
const PROG = [['F2', 'A2', 'C3'], ['D2', 'F2', 'A2'], ['Bb2', 'D3', 'F3'], ['C3', 'E3', 'G3']], ROOT = ['F1', 'D2', 'Bb1', 'C2'];
const duck = (t) => 1 - 0.6 * (seg(t, K.T_TRIP - 0.7, K.T_TRIP - 0.4) - seg(t, K.T_TRIP + 0.1, K.T_TRIP + 0.6));   // the held breath before the click
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['F2', 'A2', 'C3', 'F3'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  bass(M, t0, n(ROOT[b % 4]), 0.055, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.02, 0.45); }
}
pad(M, DUR - 2.4, DUR - 0.3, [n('F2'), n('A2'), n('C3'), n('F3')], 0.045, 0.5, 0.3);
for (let i = 0; i < N; i++) M[i] *= duck(i / SR);

// ================= CONTINUOUS LAYERS =================
{
  let ph1 = 0, ph2 = 0, pt = 0, pw = 0, lastWarm = false;
  for (let i = 0; i < N; i++) {
    const t = i / SR, fade = Math.min(1, t / 0.6) * Math.min(1, (DUR - t) / 1.2);
    const p = K.power(t) / 700, g = K.glow(t);
    // element hum (mains)
    if (g > 0.003) { ph1 += TAU * 100 / SR; ph2 += TAU * 200 / SR; S[i] += (Math.sin(ph1) + 0.35 * Math.sin(ph2)) * 0.016 * Math.sqrt(g) * fade; }
    // temperature tone (heat-up → plateau → trip), only while the graph is running
    if (t >= T.s4 && t < K.T_TRIP + 0.02) {
      const f = 110 + 1.2 * (K.temp(t) - 25); pt += TAU * f / SR;
      const a = 0.02 * Math.min(seg(t, T.s4, T.s4 + 0.4), 1 - seg(t, K.T_TRIP - 0.01, K.T_TRIP + 0.02));
      S[i] += (Math.sin(pt) + 0.25 * Math.sin(2 * pt + 0.5)) * a;
    }
    // keep-warm: soft tone while the bimetal is closed
    const wOn = K.warmOn(t) && t < T.s8;
    if (wOn) { pw += TAU * n('C4') / SR; S[i] += Math.sin(pw) * 0.01; }
    if (wOn !== lastWarm && t >= T.s7 && t < T.s8) { click(t, wOn ? 1800 : 1500, 0.035, 0.7); lastWarm = wOn; }
  }
}
// ================= EVENTS =================
click(T.p1, 2300, 0.06, 0.8); click(T.p1 + 0.012, 1400, 0.04, 0.8); pluck(S, T.p1 + 0.05, n('C6'), 0.02, 0.3);          // tách: contacts close (hook)
click(T.p3, 2300, 0.07, 0.8); click(T.p3 + 0.012, 1400, 0.05, 0.8); pluck(S, T.p3 + 0.05, n('C6'), 0.025, 0.3);         // tách (zoom)
thump(K.T_TRIP, 140, 0.16); click(K.T_TRIP, 1900, 0.09, 1.2); click(K.T_TRIP + 0.02, 1200, 0.06, 1.2);                  // CẠCH
pluck(S, K.T_TRIP + 0.12, n('F5'), 0.04, 0.8); pluck(S, K.T_TRIP + 0.3, n('C6'), 0.035, 0.9);                            // chime
thump(T.trip8, 140, 0.12); click(T.trip8, 1900, 0.07, 1.2);
glide(T.trip8 + 0.1, T.trip8 + 0.55, n('E5'), n('E5'), 0.025); glide(T.trip8 + 0.5, T.trip8 + 1.1, n('Bb4'), n('Bb4'), 0.025);   // warning: falling tritone
for (const t of [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.card]) glide(t - 0.3, t + 0.25, 440, 880, 0.02);
for (let k = 0; k < 5; k++) pluck(S, 9.9 + k * 0.35, n(['F4', 'A4', 'C5', 'F5', 'A5'][k]), 0.022, 0.4);                  // SGK chain lights up
for (let k = 0; k < 3; k++) pluck(S, T.card + 0.2 + k * 0.35, n(['F5', 'A5', 'C6'][k]), 0.03, 0.6);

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
