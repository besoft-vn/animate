// Music bed + sound effects for the HyperFrames earthquake (no voice). Synthesised, deterministic, timed from quake-time.js.
// Music: a calm D-minor ambient bed (pads + soft arpeggio + bass), 80 BPM; it thickens while the strain builds, ducks
// under the rupture, keeps a low pulse through the waves and resolves at the end — never a long silence.
// SFX: plate grinding, the lock clunk, rock creaks that speed up with the strain, the rupture (crack + rumble + sub),
// the hypocentre thud, the station's P knock / S shudder / surface-wave roll, the seismograph pen, whooshes.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../quake-time.js', import.meta.url), 'utf8'));
const { T, SEC } = globalThis.QUAKE;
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

// ================= MUSIC =================
const BEAT = 60 / 80, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3']];
const ROOT = ['D2', 'Bb1', 'F1', 'C2'];
const duck = (t) => 1 - 0.8 * Math.exp(-Math.max(0, t - T.rupture) * 1.2) * (t >= T.rupture - 0.05 ? 1 : 0) * (t < T.rupture + 4 ? 1 : 0);
for (let b = 0; b * BAR < T.DUR; b++) {
  const t0 = b * BAR, ch = PROG[b % 4], last = (b + 1) * BAR >= T.DUR - 3;
  const chord = last ? ['D3', 'F3', 'A3', 'D4'] : ch;
  const strainUp = t0 > T.bend0 - BAR && t0 < T.rupture ? 1 : 0;
  pad(M, t0, Math.min(T.DUR - 0.8, t0 + BAR), chord.map(n), 0.05 * duck(t0 + 0.5) * (strainUp ? 1.25 : 1), 1.2, 1.4, strainUp ? 0.45 : 0.25);
  bass(M, t0, n(ROOT[b % 4]), 0.10 * duck(t0));
  // soft arpeggio (8ths), thinner in the intro, busier while the strain builds, steady pulse in the waves part
  for (let k = 0; k < 8; k++) {
    const t = t0 + k * BEAT / 2; if (t > T.DUR - 1.5) break;
    const busy = t < 3 ? k % 4 === 0 : t < T.bend0 ? k % 2 === 0 : t < T.rupture ? true : t < T.rupture + 2.5 ? false : t < T.toMap ? k % 2 === 0 : k % 4 === 0;
    if (!busy) continue;
    const seq = [chord[0], chord[1], chord[2], chord[1]], f = n(seq[k % 4]) * 2;
    pluck(M, t, f, 0.045 * (0.8 + 0.2 * Math.sin(k)) * (t > T.bend0 && t < T.rupture ? 1 + 0.6 * (t - T.bend0) / (T.rupture - T.bend0) : 1), 0.7);
  }
}
// a held low tension drone under the strain, released at the rupture
pad(M, T.bend0, T.rupture - 0.1, [n('A1'), n('D2')], 0.05, 3, 0.3, 0.1);
// the end: a soft resolve
pad(M, T.DUR - 3.2, T.DUR - 0.6, [n('D3'), n('F3'), n('A3'), n('D4')], 0.05, 0.8, 0.6);

// ================= SFX =================
rumble(0.2, 5.0, 90, 0.18, 1.2);                                    // plates grinding slowly (low)
thud(T.lock, 110, 0.35, 0.5); crack(T.lock + 0.02, 0.12);          // the lock clunk
{ let t = T.bend0 + 0.6; while (t < T.rupture - 0.2) { const u = (t - T.bend0) / (T.rupture - T.bend0); creak(t, 0.10 + 0.25 * u); t += 1.6 - 1.25 * u; } }   // creaks speed up
rumble(T.bend0, T.rupture - T.bend0, 60, 0.12, 4);                  // a growing groan
crack(T.rupture, 0.55); crack(T.rupture + 0.05, 0.35);              // the rupture
rumble(T.rupture, 3.4, 140, 0.9, 0.02); thud(T.rupture, 70, 0.8, 1.6);
whoosh(T.toSection - 0.5, T.toSection + 0.4, 400, 2200, 0.25);
thud(T.t0, 55, 0.5, 1.4); rumble(T.t0, 1.6, 80, 0.3, 0.05);           // the hypocentre
crack(SEC.arrP, 0.22); thud(SEC.arrP, 220, 0.18, 0.25);               // P: a sharp knock
rumble(SEC.arrS, 1.8, 180, 0.45, 0.06); thud(SEC.arrS, 90, 0.3, 0.6);  // S: a shudder
rumble(SEC.arrR, 3.0, 110, 0.75, 0.4);                                 // surface waves: the long roll
{ const b = hpBuf(noise(T.toMap - T.t0, 777), 3000); for (let i = 0; i < b.length; i++) b[i] *= 0.025 * (0.6 + 0.4 * Math.sin(i / SR * 9)); place(S, T.t0, b); }   // seismograph pen
whoosh(T.toMap - 0.5, T.toMap + 0.4, 2200, 400, 0.22);
chime(T.DUR - 3.0, n('D5'), 0.06); chime(T.DUR - 2.6, n('A5'), 0.04);
for (const t of [5.5, 9.0, 21.0, 24.0, 29.2, 38.4]) pluck(S, t + 0.02, n('A5'), 0.025, 0.4);   // soft UI ticks on titles

// ---- mix: music under the sfx, write 16-bit stereo WAV (slight stereo width on the music)
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const d = Math.round(0.011 * SR), m = M[i], mr = i > d ? M[i - d] : 0; out[2 * i] = m * 0.9 + mr * 0.1 + S[i]; out[2 * i + 1] = mr * 0.9 + m * 0.1 + S[i]; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', T.DUR, 's; P', SEC.arrP.toFixed(2), 'S', SEC.arrS.toFixed(2), 'R', SEC.arrR.toFixed(2));
