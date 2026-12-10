// Tonal-only sound for "Động cơ đầu xe kéo" (no noise layers, no narration). Deterministic, driven by dk-time.js.
//   bed: soft music in D minor, 96 BPM, all the way through (no silence > 1 s).
//   real-speed engine = harmonic series on the firing frequency (6 cylinders, 4-stroke: v/ph ÷ 20 → 70 Hz at 1.400, 32,5 Hz at idle)
//     + a soft turbo whistle (pitched sine) · scene 7 ramps 1.000 → 1.400 v/ph (50 → 70 Hz).
//   2: hood latch click + stop thump · 3 (six cylinders ×40): pitched thump per firing, then the firing tone rising to 70 Hz (real speed)
//   4: turbo whistle swells when only the turbo stays bright. (Scene numbers below 3 → +2: turbo section = 5, cylinder = 6, cooler = 7, brake = 8, answer = 9.)
//   3 (slowed ×3.000): a hum whose pitch follows the rotor speed + soft ticks at the turbine blade-pass rate.
//   4 (slowed ×30): intake "breath" (rising sine), injector tick, combustion thump per cycle — the turbo cylinder louder and lower.
//   5: soft plucks: high (hot) → low (cool) as the air passes the cooler.
//   6A (slowed ×60): rising compression tone, then a pitched "tạch" at every engine-brake valve pop.
//   6B (real speed): engine brake = pulse train on the firing rate at 1.900 v/ph (95 Hz), warning interval when the red line reaches the fade zone.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../dk-time.js', import.meta.url), 'utf8'));
const K = globalThis.DK, T = K.T, S = K.S, DUR = K.DUR;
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
// continuous tone with time-varying pitch / amplitude; harm = list of harmonic weights
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }

// ================= MUSIC (96 BPM, D minor, soft) =================
const BEAT = 60 / 96, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3']], ROOT = ['D2', 'Bb1', 'F1', 'C2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F3', 'A3', 'D4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.032);
  bass(M, t0, n(ROOT[b % 4]), 0.045, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.016, 0.45); }
}
pad(M, DUR - 3.0, DUR - 0.3, [n('D3'), n('F3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= REAL-SPEED ENGINE (scenes 1, 2, 7) =================
const ENG = [1, 0.7, 0.45, 0.3, 0.18, 0.1];
const envEng = (t) => { const s = K.scene(t); if (s === 1) return 0.028 * Math.min(1, t / 0.4) * (1 - 0.6 * seg(t, S[1] - 0.4, S[1] + 0.2));
  if (s === 2) return 0.02 * (1 - seg(t, S[2] - 0.2, S[2]));
  if (s === 4) return 0.02 * seg(t, S[3], S[3] + 0.3) * (1 - 0.5 * seg(t, T.spot4[0], T.spot4[1])) * (1 - seg(t, S[4] - 0.2, S[4]));
  if (s === 9) return 0.028 * seg(t, S[8], S[8] + 0.3) * (1 - 0.5 * seg(t, DUR - 2.5, DUR)); return 0; };
tone(0, S[2] + 0.2, (t) => Math.max(1, K.rpm(t || 0.01) / 20), envEng, ENG);
tone(S[3], S[4] + 0.2, () => 650 / 20, envEng, ENG);
tone(S[8], DUR, (t) => K.rpm(t) / 20, envEng, ENG);
// turbo whistle (pitched, soft), louder in the turbo spotlight (scene 4)
tone(0, S[2] + 0.3, (t) => (K.scene(t) === 1 ? 2400 : 1500), (t) => (K.scene(t) === 1 ? 0.004 : 0.003) * (1 - seg(t, S[2] - 0.1, S[2] + 0.3)), [1]);
tone(S[3], S[4] + 0.3, (t) => 1500 + 600 * seg(t, T.spot4[0], S[4]), (t) => (0.003 + 0.007 * seg(t, T.spot4[0], T.spot4[1])) * seg(t, S[3], S[3] + 0.3) * (1 - seg(t, S[4] - 0.1, S[4] + 0.3)), [1]);
tone(S[8], DUR, (t) => 2000 + 400 * seg(t, 61.2, 64.2), (t) => 0.004 * seg(t, S[8], S[8] + 0.5), [1]);
// ================= SCENE 3: six cylinders — a pitched thump per firing (note = cylinder), then the real-speed firing tone =================
const FN = ['D3', 'F3', 'A3', 'C4', 'A3', 'F3'];
tone(T.ramp3[0] - 0.2, S[3] + 0.15, (t) => K.rate3(t) / 120, (t) => 0.03 * seg(K.rate3(t) / 120, 10, 45) * (1 - seg(t, S[3] - 0.25, S[3] + 0.15)), ENG);

// ================= SCENE 2: hood =================
for (const [t, kind, cyl] of K.EVENTS) {
  if (kind === 'fire') { thump(t, 66, 0.16, 9); pluck(X, t, n(FN[cyl - 1]) * 2, 0.018, 0.35); }
  if (kind === 'latch') { click(t, 1800, 0.06, 0.8); click(t + 0.03, 1200, 0.04, 0.8); }
  if (kind === 'stop') thump(t, 110, 0.12, 14);
  if (kind === 'burn') { thump(t, 62, 0.22, 7); thump(t + 0.02, 96, 0.09, 10); click(t - 0.12, 2600, 0.025, 0.6); click(t - 0.1, 2300, 0.02, 0.6); }
  if (kind === 'intake') glide(t, t + 0.95, 260, 420, 0.03);
  if (kind === 'pop') { thump(t, 180, 0.2, 22); click(t, 950, 0.07, 1.2); pluck(X, t + 0.02, n('A4'), 0.02, 0.25); }
}

// ================= SCENE 3: turbo slowed =================
tone(S[4], S[5], (t) => 110 + 110 * K.spin3v(t) / K.W3, (t) => 0.04 * Math.min(1, K.spin3v(t) / K.W3 + 0.15) * seg(t, S[4], S[4] + 0.4) * (1 - seg(t, S[5] - 0.4, S[5])), [1, 0.35, 0.15]);
{ // ticks at the turbine blade-pass rate (11 blades)
  let last = 0;
  for (let i = Math.round(S[4] * 50); i < Math.round(S[5] * 50); i++) { const t = i / 50, b = Math.floor(K.rotor3(t) / TAU * 11); if (b > last) { click(t, 1700, 0.012, 0.7); last = b; } }
}
pluck(X, T.lb3[0], n('A4'), 0.03, 0.6); pluck(X, T.lb3[1], n('C5'), 0.03, 0.6); pluck(X, T.lb3[2], n('E5'), 0.03, 0.6); pluck(X, T.hero3, n('A5'), 0.035, 0.8);

// ================= SCENE 4 extras =================
pluck(X, T.hero4, n('D5'), 0.03, 0.7); pluck(X, T.hero4 + 0.03, n('A5'), 0.025, 0.7);

// ================= SCENE 5: hot → cool =================
for (let i = 0; i < 14; i++) { const t = S[6] + 0.5 + i * 0.5; if (t > S[7] - 0.4) break; pluck(X, t, n(i % 2 ? 'A4' : 'E5'), 0.014, 0.4); }
pluck(X, T.hero5, n('E5'), 0.03, 0.5); pluck(X, T.hero5 + 0.25, n('A4'), 0.03, 0.8);

// ================= SCENE 6A: compression tone (pitch rises as the gas volume shrinks), pops are in EVENTS =================
tone(S[7], T.p6, (t) => { const th = K.mod720(K.theta6(t)); const v = K.CLR + K.pistonS(th); return 150 + 2400 / (v + 15); }, (t) => { const th = K.mod720(K.theta6(t)); return th > 200 && th < 350 ? 0.025 * seg(th, 200, 340) * seg(t, S[7], S[7] + 0.3) : 0; }, [1, 0.3]);
pluck(X, T.hero6, n('F5'), 0.03, 0.7);
// ================= SCENE 6B: real-speed engine brake: pulse train on 95 Hz =================
const PUL = [1, 0.8, 0.64, 0.51, 0.41, 0.33, 0.26, 0.21, 0.17, 0.13];
tone(T.p6 - 0.2, S[8] + 0.15, () => 1900 / 20, (t) => 0.02 * seg(t, T.p6 - 0.2, T.p6 + 0.3) * (1 - seg(t, S[8] - 0.3, S[8] + 0.15)), PUL);
const tWarn = T.p6 + 1.5;
pluck(X, tWarn, n('F4'), 0.035, 0.6); pluck(X, tWarn + 0.02, n('F#4'), 0.03, 0.6);   // tense: red line reaches the fade zone
pluck(X, T.lb6b, n('D5'), 0.03, 0.7); pluck(X, T.lb6b + 0.03, n('A5'), 0.025, 0.7);    // resolved: with the engine brake the drums stay cool

// ================= SCENE 7: answer =================
pluck(X, T.hero7, n('D5'), 0.035, 0.8); pluck(X, T.bars7 + 0.5, n('A5'), 0.03, 0.8);
for (let k = 0; k < 3; k++) pluck(X, T.tag7 + 0.4 + k * 0.3, n(['D5', 'F5', 'A5'][k]), 0.03, 0.8);
for (const t of S.slice(1, 9)) glide(t - 0.3, t + 0.25, 440, 880, 0.02);   // pitched swish at every cut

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
