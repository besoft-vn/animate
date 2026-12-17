// Sound for "Vì sao xe đầu kéo bị gập?" (no narration). Every effect sits on an event of jk-time.js (same clock as the picture).
// Deterministic: seeded PRNG (mulberry32, seed 20261217) only for small variations and the one band-passed air hiss.
//   bed: soft music in A minor, 84 BPM, all the way through (no silence > 1 s).
//   rain: short pitched drips on JK.DROPS (sine chirps), quieter in the slow-motion scenes.
//   engine: diesel hum (harmonics of the firing rate, 6 cyl at ≈1.500 v/ph → 75 Hz) outside; lower and softer in slow motion.
//   exhaust brake (characteristic, scene 3): "bập bập" = harmonic tone at 95 Hz chopped into pulses, bark on switch-on.
//   lock-up (characteristic): tyre screech = pitched squeal with vibrato, ≤ 1 s. Articulation: a soft tension tone whose pitch
//   follows φ(τ) (scenes 4–6), a warning beep when the gauge passes ≈25°, a metallic clank at 90°, the car's brake squeal.
//   release (scene 7, characteristic): air-brake "xì" ≤ 0,7 s, band-passed, fast attack, decaying. ✗ = low buzz, ✓ = chime.
// usage: node tools/audio.mjs → audio-raw.wav; then: ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../jk-time.js', import.meta.url), 'utf8'));
const K = globalThis.JK, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), X = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
let seed = 20261217;
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, shape = 1.5) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(X, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** shape * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
function chirp(t, f0, amp, dur = 0.03, rise = 1.8) { const i0 = Math.round(t * SR), L = Math.round(dur * 2.5 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, f = f0 * Math.pow(rise, Math.min(1, u / dur)); ph += TAU * f / SR; add(X, i0 + k, Math.sin(ph) * Math.exp(-u / dur * 1.6) * Math.min(1, u / 0.002) * amp); } }
function thump(t, amp, dec, f = 70) { const i0 = Math.round(t * SR), L = Math.round(Math.min(0.5, 6 / dec) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.2 * Math.min(1, u * dec)) / SR; const e = Math.exp(-u * dec) * Math.min(1, u / 0.002); add(X, i0 + k, (Math.sin(ph) + 0.55 * Math.sin(2 * ph + 0.4) + 0.3 * Math.sin(3 * ph + 0.9)) * e * amp); } }
function clunk(t, amp, bright = 1) {
  thump(t, amp * 1.4, 12, 55);
  const P = [[392, 1], [1037, 0.6], [1888, 0.4 * bright], [2710, 0.25 * bright]], i0 = Math.round(t * SR), L = Math.round(0.8 * SR);
  for (let k = 0; k < L; k++) { const u = k / SR; let v = 0; for (const [f, a] of P) v += a * Math.sin(TAU * f * u) * Math.exp(-u * (5 + f / 500)); add(X, i0 + k, v * amp * 0.5 * Math.min(1, u / 0.001)); }
}
function tick(t, f, amp) { const i0 = Math.round(t * SR), L = Math.round(0.05 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) + 0.5 * Math.sin(TAU * f * 1.48 * u)) * Math.exp(-u * 260) * amp); } }
// tyre screech: squeal with fast vibrato + a few harmonics, pitch slides slightly as the wheel stops (≤ 1 s)
function screech(t0, d, f0, amp) { tone(t0, t0 + d, (t) => f0 * (1 + 0.08 * seg(t, t0, t0 + d)) * (1 + 0.012 * Math.sin(TAU * 23 * t)), (t) => amp * Math.min(1, (t - t0) / 0.04) * Math.pow(1 - seg(t, t0, t0 + d), 1.4), [1, 0.5, 0.25, 0.12]); }
// air-brake release "xì": white noise through a 2-pole band-pass (≈3 kHz), fast attack, decays (≤ 0,7 s)
function hiss(t0, d, amp) {
  const f = 3200, q = 1.6, w = TAU * f / SR, al = Math.sin(w) / (2 * q), a0 = 1 + al, b0 = al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0; const i0 = Math.round(t0 * SR), L = Math.round(d * SR);
  for (let k = 0; k < L; k++) { const u = k / SR, x = rnd() * 2 - 1, y = b0 * x - b0 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; add(X, i0 + k, y * amp * Math.min(1, u / 0.01) * Math.exp(-u / (d * 0.35))); }
}

// ================= MUSIC (84 BPM, A minor, soft, tense) =================
const BEAT = 60 / 84, BAR = BEAT * 4;
const PROG = [['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['D3', 'F3', 'A3'], ['E2', 'G#2', 'B2']], ROOT = ['A1', 'F1', 'D2', 'E1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['A2', 'C3', 'E3', 'A3'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.034);
  bass(M, t0, n(ROOT[b % 4]), 0.045, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.012, 0.45); }
}
pad(M, DUR - 3.0, DUR - 0.3, [n('A2'), n('C3'), n('E3'), n('A3')], 0.045, 0.5, 0.3);

// ================= RAIN: pitched drips =================
const rainLvl = (t) => { const s = K.scene(t); return s === 1 || s === 8 ? 1 : s <= 3 ? 0.7 : 0.5; };
for (const [t, h] of K.DROPS) chirp(t, 1400 + 1600 * h, 0.014 * rainLvl(t), 0.012, 1.5);

// ================= ENGINE (outside 1–3, 8) =================
const HARM = [0.5, 1, 0.7, 0.5, 0.35, 0.2, 0.12];
const engF = (t) => { const s = K.scene(t); if (s >= 8) return 75 * (1 - 0.2 * seg(t, T.slow8[0], T.slow8[1])); return 75 * (0.55 + 0.45 * K.rate(t) / 1) ; };
const engA = (t) => { const s = K.scene(t); if (s === 1 || s >= 8) return 0.02; if (s === 2) return 0.02 - 0.008 * seg(t, T.zoom2[0], T.zoom2[1]); if (s === 3) return 0.012; if (s === 4) return 0.01 * (1 - seg(t, S[3], S[3] + 2)); return 0; };
tone(0, S[4], engF, (t) => engA(t) * Math.min(1, t / 0.4), HARM);
tone(S[7], DUR, engF, (t) => engA(t) * Math.min(1, (t - S[7]) / 0.4) * Math.min(1, (DUR - t) / 0.8), HARM);

// ================= EXHAUST BRAKE (scene 3): bark + "bập bập" pulses =================
const EB0 = T.eb3, EB1 = S[3] + 1.5;
tone(EB0, EB1, (t) => 95 * 0.8, (t) => 0.035 * Math.min(1, (t - EB0) / 0.03) * Math.min(1, (EB1 - t) / 0.6) * (0.35 + 0.65 * Math.max(0, Math.sin(TAU * 6 * (t - EB0)))), [1, 0.8, 0.6, 0.45, 0.3, 0.2]);
thump(EB0, 0.07, 9, 90);

// ================= LOCK-UP (scene 3) + slide (scene 4) =================
screech(T.lock3[0] + 0.1, 0.9, 1150, 0.03);
screech(S[3] + 0.15, 0.8, 1050, 0.022);
// tension tone following the articulation angle φ (scenes 4–6, until the clank)
tone(S[3], T.clank6 + 0.2, (t) => 150 + 5 * K.pose(K.tau456(t)).phi, (t) => 0.012 * Math.min(1, (t - S[3]) / 1.5) * (t > T.clank6 ? Math.max(0, 1 - (t - T.clank6) / 0.2) : 1) * (0.4 + 0.6 * Math.min(1, K.pose(K.tau456(t)).phi / 30)), [1, 0.4, 0.2]);
// gauge ticks every 5° (pitched), warning beep at ≈25°
{ let last = 0; for (let t = S[3]; t < T.clank6; t += 0.005) { const p = K.pose(K.tau456(t)).phi; if (Math.floor(p / 5) > Math.floor(last / 5)) tick(t, 1500 + 20 * p, 0.03); last = p; } }
for (let k = 0; k < 3; k++) { pluck(X, K.T25 + k * 0.18, n('E6'), 0.03, 0.15); }
// 90°: clank, then the oncoming car's brake squeal
clunk(T.clank6, 0.1, 1.2);
screech(T.car6[0] + 0.7, 0.9, 1500, 0.02);

// ================= SCENE 7: ✓ release (air hiss) =================
hiss(K.REL7, 0.7, 0.16);
screech(T.run7[0] + 0.05, 0.7, 1100, 0.016);
clunk(T.run7[0] + (2.9 - 0.3) / 2.7 * (T.run7[1] - T.run7[0]), 0.05, 0.8);   // ✗ panel reaches 90°

// ================= SCENE 8: switch off click =================
tick(T.off8 + 0.5, 1900, 0.07); tick(T.off8 + 0.55, 2500, 0.05);

// ================= cues =================
const buzz = (t) => { pluck(X, t, n('A2'), 0.045, 0.5); pluck(X, t + 0.02, n('Eb3'), 0.035, 0.5); };
const chime = (t) => { pluck(X, t, n('A5'), 0.035, 0.7); pluck(X, t + 0.08, n('C#6'), 0.03, 0.7); pluck(X, t + 0.16, n('E6'), 0.03, 0.8); };
buzz(T.hero6); buzz(T.pA7 + 0.2); chime(K.REL7 + 0.5); chime(T.hero7 + 0.1); chime(T.slow8[1]);
for (const [t, f] of [[T.hero1, 'E5'], [T.hero2, 'A5'], [T.hero3, 'C6'], [T.hero4, 'A5'], [T.hero5, 'C6'], [T.hero8, 'E5']]) { pluck(X, t, n(f), 0.03, 0.7); pluck(X, t + 0.03, n('A4'), 0.018, 0.6); }
for (let k = 0; k < 3; k++) pluck(X, T.card8 + 0.4 + k * 0.3, n(['A4', 'C5', 'E5'][k]), 0.03, 0.8);
for (const t of S.slice(1, K.NS)) glide(t - 0.3, t + 0.25, 440, 880, 0.02);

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
