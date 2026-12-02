// Music bed + sound effects for the HyperFrames microwave video (no voice). Synthesised, deterministic, timed from quake-time.js.
// Music: a calm D-minor ambient bed (pads + soft arpeggio + bass), 80 BPM; it thickens while the strain builds, ducks
// under the rupture, keeps a low pulse through the waves and resolves at the end — never a long silence.
// SFX: plate grinding, the lock clunk, rock creaks that speed up with the strain, the rupture (crack + rumble + sub),
// the hypocentre thud, the station's P knock / S shudder / surface-wave roll, the seismograph pen, whooshes.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../mw-time.js', import.meta.url), 'utf8'));
const T = globalThis.MW;
const SR = 48000, N = Math.ceil(T.DUR * SR), M = new Float32Array(N), S = new Float32Array(N);
let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const NZ = new Float32Array(SR * 3).map(() => rnd());
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
// --- music voices
function pad(B, t0, t1, freqs, amp, att = 1.2, rel = 1.5, bright = 0.25) {
  const i0 = Math.round(t0 * SR), i1 = Math.round((t1 + rel) * SR);
  for (let i = i0; i < i1; i++) {
    const t = i / SR, u = t - t0, env = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1);
    let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.5 * Math.sin(TAU * f * 1.003 * t + 1) + bright * Math.sin(TAU * f * 2 * t);
    add(B, i, v * env * amp / freqs.length);
  }
}
const TAU = Math.PI * 2;
function pluck(B, t, f, amp, dec = 0.9) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.4) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.2) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
// --- sfx voices
function lpBuf(b, fc) { const a = Math.exp(-TAU * fc / SR); let y = 0; for (let i = 0; i < b.length; i++) { y = (1 - a) * b[i] + a * y; b[i] = y; } return b; }
function hpBuf(b, fc) { const a = Math.exp(-TAU * fc / SR); let y = 0, x0 = 0; for (let i = 0; i < b.length; i++) { const x = b[i]; y = a * (y + x - x0); x0 = x; b[i] = y; } return b; }
function place(B, t, b, g = 1) { const i0 = Math.round(t * SR); for (let i = 0; i < b.length; i++) add(B, i0 + i, b[i] * g); }
function noise(len, off = 0) { const L = Math.round(len * SR), b = new Float32Array(L); for (let i = 0; i < L; i++) b[i] = NZ[(i + off) % NZ.length]; return b; }
function env(b, att, decay, shape = 1) { const L = b.length; for (let i = 0; i < L; i++) { const u = i / SR; b[i] *= Math.min(1, u / att) * Math.pow(Math.exp(-u / decay), shape); } return b; }
function rumble(t, len, fc, amp, att = 0.05) { place(S, t, env(lpBuf(lpBuf(noise(len, Math.round(t * 997)), fc), fc), att, len / 3), amp); }
function crack(t, amp) { place(S, t, env(hpBuf(noise(0.25, 4000), 1500), 0.002, 0.05), amp); }
function thud(t, f0, amp, len = 0.8) { const L = Math.round(len * SR), b = new Float32Array(L); let ph = 0; for (let i = 0; i < L; i++) { const u = i / L; ph += TAU * f0 * Math.pow(0.45, u) / SR; b[i] = Math.sin(ph) * Math.exp(-u * 5) * Math.min(1, i / 80); } place(S, t, b, amp); }
function creak(t, amp) { const L = Math.round(0.35 * SR), b = new Float32Array(L); let ph = 0; for (let i = 0; i < L; i++) { const u = i / L, f = 140 + 90 * Math.sin(u * 3); ph += TAU * f / SR; b[i] = (Math.sign(Math.sin(ph)) * 0.4 + NZ[(i * 3 + Math.round(t * 100)) % NZ.length] * 0.6) * Math.sin(Math.PI * u) ; } lpBuf(b, 900); hpBuf(b, 120); place(S, t, b, amp); }
function whoosh(t0, t1, f0, f1, amp) { const L = Math.round((t1 - t0) * SR), b = new Float32Array(L); let y = 0; for (let i = 0; i < L; i++) { const u = i / L, fc = f0 * Math.pow(f1 / f0, u), a = Math.exp(-TAU * fc / SR); y = (1 - a) * NZ[(i * 5) % NZ.length] + a * y; b[i] = y * Math.sin(Math.PI * u); } place(S, t0, b, amp); }
function chime(t, f, amp) { pluck(S, t, f, amp, 1.6); pluck(S, t + 0.01, f * 2.01, amp * 0.3, 1.2); }

// ================= MUSIC (C major, 90 BPM, warm and light; never silent) =================
const BEAT = 60 / 90, BAR = BEAT * 4;
const PROG = [['C3', 'E3', 'G3'], ['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['G2', 'B2', 'D3']];
const ROOT = ['C2', 'A1', 'F1', 'G1'];
for (let b = 0; b * BAR < T.DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= T.DUR - 2.5, chord = last ? ['C3', 'E3', 'G3', 'C4'] : PROG[b % 4];
  pad(M, t0, Math.min(T.DUR - 0.8, t0 + BAR), chord.map(n), 0.045, 1.0, 1.3, 0.3);
  bass(M, t0, n(ROOT[b % 4]), 0.09);
  bass(M, t0 + 2 * BEAT, n(ROOT[b % 4]), 0.06);
  for (let k = 0; k < 8; k++) {
    const t = t0 + k * BEAT / 2; if (t > T.DUR - 1.5) break;
    const busy = t < 1.2 ? k % 4 === 0 : t < T.zoom ? k % 2 === 0 : t < T.depth ? true : t < T.back ? k % 2 === 0 : k % 4 === 0;
    if (!busy) continue;
    const seq = [chord[0], chord[2], chord[1], chord[2]], f = n(seq[k % 4]) * 2;
    pluck(M, t, f, 0.04 * (0.85 + 0.15 * Math.sin(k)), 0.6);
  }
}
pad(M, T.DUR - 2.8, T.DUR - 0.5, [n('C3'), n('E3'), n('G3'), n('C4')], 0.05, 0.8, 0.5);

// ================= SFX =================
// keypad beeps + START
for (const [t, f] of [[0.35, 1900], [0.6, 1900], [0.85, 1900], [T.start - 0.2, 2300]]) { const L = Math.round(0.09 * SR), b = new Float32Array(L); for (let i = 0; i < L; i++) b[i] = Math.sign(Math.sin(TAU * f * i / SR)) * 0.3 * Math.min(1, i / 60) * Math.max(0, 1 - i / L); lpBuf(b, 5000); place(S, t, b, 0.18); }
// the oven running: transformer hum (100 Hz + harmonics, slight buzz) + cooling fan (soft noise) + turntable motor
{ const t0 = T.start, t1 = T.ding, L = Math.round((t1 - t0) * SR), b = new Float32Array(L), fan = lpBuf(noise(t1 - t0, 99), 700);
  for (let i = 0; i < L; i++) { const t = i / SR, e = Math.min(1, t / 0.15) * Math.min(1, (L - i) / (0.1 * SR)); b[i] = e * (0.5 * Math.sin(TAU * 100 * t) + 0.25 * Math.sin(TAU * 200 * t) + 0.12 * Math.sign(Math.sin(TAU * 100 * t)) * 0.4 + 1.6 * fan[i]); }
  // quieter under the explanation, a little louder when we look at the oven itself
  for (let i = 0; i < L; i++) { const t = t0 + i / SR, k = t < T.cut ? 1 : t < T.back ? 0.45 : 1; b[i] *= k; }
  place(S, t0, b, 0.05); }
// the magnetron fires: a rising zap into the waveguide, then soft "pings" as the waves bounce
whoosh(T.wave - 0.1, T.wave + 0.9, 600, 4000, 0.22);
for (let k = 0; k < 6; k++) pluck(S, T.wave + 1.0 + k * 0.42, 1400 + 220 * (k % 3), 0.035, 0.25);
// standing waves settle: a gentle shimmer
whoosh(T.spots - 0.4, T.spots + 1.6, 3000, 1200, 0.12);
// molecules: soft ticks whose rate grows with the temperature + a faint sizzle building
{ let t = T.heatOn + 0.2; while (t < T.depth - 0.4) { const u = (t - T.heatOn) / (T.depth - T.heatOn); place(S, t, env(hpBuf(noise(0.02, Math.round(t * 1000)), 2500), 0.001, 0.006), 0.05 + 0.08 * u); t += 0.5 - 0.42 * u; } }
{ const b = hpBuf(noise(T.depth - T.heatOn, 333), 3500); const L = b.length; for (let i = 0; i < L; i++) b[i] *= 0.03 * (i / L) * (1 + 0.5 * Math.sin(i / SR * 13)); place(S, T.heatOn, b); }
// field flips: a tiny low "whump" each half-cycle (on screen: every 0.8 s)
for (let t = T.heatOn + 0.4; t < T.depth - 0.5; t += 0.8) thud(t, 140, 0.06, 0.25);
// depth scene: a gentle simmer that spreads
{ const b = lpBuf(noise(T.mesh - T.depth, 555), 1800); const L = b.length; for (let i = 0; i < L; i++) b[i] *= 0.05 * Math.min(1, i / (2 * SR)) * (0.7 + 0.3 * Math.sin(i / SR * 7)); place(S, T.depth + 0.3, b); }
// mesh: waves bounce off (soft low ping), light passes (airy sparkle)
for (let t = T.mesh + 0.8; t < T.back - 0.3; t += 1.1) { pluck(S, t, 520, 0.04, 0.35); pluck(S, t + 0.3, 2600, 0.015, 0.3); }
// transitions
for (const t of [T.cut, T.zoom, T.depth, T.mesh, T.back]) whoosh(t - 0.45, t + 0.35, 500, 2400, 0.16);
// the end: the classic three beeps + a warm chime
for (let k = 0; k < 3; k++) { const L = Math.round(0.22 * SR), b = new Float32Array(L), f = 2000; for (let i = 0; i < L; i++) b[i] = Math.sin(TAU * f * i / SR) * Math.min(1, i / 100) * Math.max(0, 1 - i / L) ** 0.5; place(S, T.ding + k * 0.42, b, 0.12); }
chime(T.ding + 1.5, n('C6'), 0.05); chime(T.ding + 1.75, n('G5'), 0.04);
// ---- mix: music under the sfx, write 16-bit stereo WAV (slight stereo width on the music)
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const d = Math.round(0.011 * SR), m = M[i], mr = i > d ? M[i - d] : 0; out[2 * i] = m * 0.9 + mr * 0.1 + S[i]; out[2 * i + 1] = mr * 0.9 + m * 0.1 + S[i]; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', T.DUR, 's');
