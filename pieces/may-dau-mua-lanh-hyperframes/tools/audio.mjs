// Sound for "Máy dầu mùa lạnh" (no narration). Deterministic, driven by md-time.js (same clock as the picture).
//   bed: soft music in D minor, 84 BPM (sequel of the diesel video's D minor), turning to D major when the engine starts (scene 7).
//   Pitched tones only, plus TWO short real characteristic sounds (HYPERFRAMES.md §4 exception) tied to events on screen:
//   STARTER GRIND: pitched motor whine + ring-gear tone, amplitude/pitch dipping at every compression (4 cyl at ≈150 v/ph → 5 /s),
//     each compression with a short seeded band-passed noise "rr" burst (≤ 0,15 s); only while the starter turns (scenes 1, 4, 7).
//   DIESEL CLATTER: harmonic series on the firing frequency (4 cyl: v/ph ÷ 30) + one short knock per firing (2,4 kHz sine, 6 ms, plus a
//     6 ms band-passed noise tick), louder right after the catch (cold knock) then steadier; only once the engine runs (scene 7).
//   cough: low thump + 0,25 s band-passed puff (the white-smoke puffs of scene 1). Everything else is pitched:
//   scene 2: two compression tones rising with the air temperature (left = 30 °C, panned left; right = −5 °C, panned right),
//     pitch 220 Hz × 2^(T/556): 556 °C → 440 Hz, 460 °C → ≈389 Hz (lands lower). scene 3: the cranking tone only reaches ≈284 Hz,
//     a falling glide for heat leaving into the walls, small leak ticks, a damp spray click with NO ignition thump.
//   scene 4: key-on click, glow-plug hum rising with the tip temperature, a tick each second of the countdown, ding when the light
//     goes out, spray tick, ignition thump + bright chord. scene 5: flow ticks slowing to a stop with the wax, heater hum, ticks back,
//     low "no" buzz at the warning. scene 6: battery tone falling A4 → E4 with the charge, slower starter pulses.
//   Hero chimes, soft label plucks, pitched swish at every cut.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../md-time.js', import.meta.url), 'utf8'));
const K = globalThis.MD, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), TAU = Math.PI * 2;
const M = new Float32Array(N), X = new Float32Array(N), XL = new Float32Array(N), XR = new Float32Array(N);
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(B, t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(B, i0 + k, (Math.sin(ph) + 0.25 * Math.sin(2 * ph)) * Math.sin(Math.PI * Math.min(1, u * 3) / 2) * (1 - u) ** 1.2 * amp); } }
function click(B, t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.08 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(B, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(B, t, f, amp, dec = 12) { const i0 = Math.round(t * SR), L = Math.round(0.6 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.3 * Math.min(1, u * 4)) / SR; add(B, i0 + k, Math.sin(ph) * Math.exp(-u * dec) * Math.min(1, u / 0.002) * amp); } }
function tone(B, t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); B[i] += v * a; } } }
// seeded noise + RBJ biquads (deterministic)
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function biquad(type, f, q = 0.707) { const w = TAU * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q); let b0, b1, b2; if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; } else { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
let SEED = 1;
// band-passed noise burst: f0–f1 Hz, attack ≤ 10 ms, exponential decay, length len (s)
function burst(B, t, amp, len, f0, f1, att = 0.008) {
  const r = rng(7919 * SEED++), h1 = biquad('hp', f0), h2 = biquad('hp', f0), l1 = biquad('lp', f1), l2 = biquad('lp', f1);
  const i0 = Math.round(t * SR), L = Math.round(len * SR);
  for (let k = 0; k < L; k++) { const u = k / SR, e = Math.min(1, u / att) * Math.exp(-u * 5 / len); add(B, i0 + k, l2(l1(h2(h1(r() * 2 - 1)))) * 2.2 * e * amp); }
}

// ================= MUSIC (84 BPM; D minor → D major at the start) =================
const BEAT = 60 / 84, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3']], ROOT = ['D2', 'Bb1', 'F1', 'C2'];
const PROGM = [['D3', 'F#3', 'A3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3'], ['D3', 'F#3', 'A3']], ROOTM = ['D2', 'G1', 'A1', 'D2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, maj = t0 >= S[6] - 0.5, ch = (maj ? PROGM : PROG)[b % 4], rt = (maj ? ROOTM : ROOT)[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.03);
  bass(M, t0, n(rt), 0.045, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.012, 0.45); }
}
pad(M, DUR - 4.2, DUR - 0.3, [n('D3'), n('F#3'), n('A3'), n('D4')], 0.04, 0.6, 0.3);
// icy shimmer outside (quiet high sines, slow) in scenes 1 and 7
tone(M, 0, S[1], (t) => 1975 + 30 * Math.sin(t * 0.7), (t) => 0.004 * (0.6 + 0.4 * Math.sin(t * 1.3)) * seg(t, 0, 1) * (1 - seg(t, S[1] - 1, S[1])), [1]);

// ================= STARTER GRIND (real characteristic sound) =================
function grind(t0, t1, cps, amp) {
  // cps = compressions per second (4 cyl: v/ph / 30); pitch dips on each compression; battery sags a little over the crank
  const fM = (t) => (820 - 60 * seg(t, t0, t1)) * (1 - 0.1 * Math.max(0, Math.sin(TAU * cps * (t - t0))) ** 4);
  const env = (t) => amp * Math.min(1, (t - t0) / 0.05) * Math.min(1, (t1 - t) / 0.06) * (0.55 + 0.45 * (1 - Math.max(0, Math.sin(TAU * cps * (t - t0))) ** 4));
  tone(X, t0, t1, fM, env, [0.5, 0.3, 0.25, 0.12, 0.08]);
  tone(X, t0, t1, (t) => fM(t) / 3.1, (t) => env(t) * 0.9, [1, 0.5, 0.3]);
  for (let tc = t0 + 0.5 / cps; tc < t1 - 0.05; tc += 1 / cps) burst(X, tc, amp * 0.55, 0.14, 350, 2600);
  click(X, t0, 1500, amp * 0.6, 0.8);                 // pinion engaging
}
grind(T.grind1[0], T.grind1[1], 5, 0.05); grind(T.grind2[0], T.grind2[1], 4.7, 0.05); grind(T.grind7[0], T.grind7[1], 5.3, 0.05);
// scene 4: the crank after the light goes out (slowed down on screen): three soft pitched pulses
for (let i = 0; i < 3; i++) { const tt = T.comp4[0] + 0.1 + i * 0.4; tone(X, tt, tt + 0.3, () => 300 - i * 6, (t) => 0.018 * Math.sin(Math.PI * seg(t, tt, tt + 0.3)), [0.6, 0.3, 0.2]); }

// ================= DIESEL CLATTER (real characteristic sound), scene 7 =================
{
  const fF = (t) => K.rpm(t) / 30;                                         // firing frequency, 4 cyl
  const run = (t) => (t >= T.catch7 ? Math.min(1, (t - T.catch7) / 0.08) * (1 - 0.35 * seg(t, DUR - 2.5, DUR)) : 0);
  tone(X, T.catch7, DUR, fF, (t) => 0.02 * run(t), [1, 0.8, 0.6, 0.45, 0.35, 0.25, 0.15, 0.1]);
  // one knock per firing: revs(t) × 2 firings per revolution
  let last = Math.floor(K.revs(T.catch7) * 2);
  for (let t = T.catch7; t < DUR - 0.05; t += 1 / 2000) {
    const c = Math.floor(K.revs(t) * 2); if (c === last) continue; last = c;
    const cold = 1 + 1.4 * Math.exp(-(t - T.catch7) / 1.4), a = 0.022 * cold * run(t) * (0.8 + 0.4 * ((c * 7) % 5) / 5);
    click(X, t, 2400 + 300 * ((c * 3) % 4) / 4, a, 0.9);
    burst(X, t, a * 0.5, 0.006, 1500, 6000, 0.0008);
  }
}
// coughs (scene 1) and the catch (scene 7)
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'cough') { thump(X, t, 68, 0.08 * v, 10); burst(X, t + 0.01, 0.05 * v, 0.25, 200, 1500); click(X, t, 1100, 0.03); }
  if (kind === 'catch') { thump(X, t, 62, 0.07, 9); pluck(X, t + 0.15, n('D5'), 0.02, 0.6); pluck(X, t + 0.2, n('F#5'), 0.018, 0.6); pluck(X, t + 0.25, n('A5'), 0.018, 0.8); }
}

// ================= SCENE 2: two compression tones (left 30 °C, right −5 °C) =================
const pitchOfT = (T) => 220 * Math.pow(2, Math.max(-0.05, T) / 556);
tone(XL, S[1] + 0.4, S[2] - 0.2, (t) => pitchOfT(K.tempOf(t, 'warm')), (t) => 0.024 * seg(t, S[1] + 0.4, T.comp2[0]) * (1 - seg(t, S[2] - 1.2, S[2] - 0.2)) * (t > T.comp2[1] ? 0.7 : 1), [1, 0.35, 0.15]);
tone(XR, S[1] + 0.4, S[2] - 0.2, (t) => pitchOfT(K.tempOf(t, 'cold')), (t) => 0.024 * seg(t, S[1] + 0.4, T.comp2[0]) * (1 - seg(t, S[2] - 1.2, S[2] - 0.2)) * (t > T.comp2[1] ? 0.7 : 1), [1, 0.35, 0.15]);
// ================= SCENE 3 =================
tone(X, T.comp3[0] - 0.2, T.down3[1], (t) => pitchOfT(K.tempOf(t, 'crank')), (t) => 0.022 * seg(t, T.comp3[0] - 0.2, T.comp3[0] + 0.3) * (1 - seg(t, T.down3[0], T.down3[1])), [1, 0.3, 0.12]);
for (let i = 0; i < 5; i++) glide(X, 18.4 + i * 0.85, 19.2 + i * 0.85, 700, 330, 0.012);              // heat leaving into the walls
for (let i = 0; i < 14; i++) pluck(X, 19.0 + i * 0.22, 1760 + 220 * (i % 3), 0.005, 0.08);          // leak ticks (blow-by)
for (let i = 0; i < 6; i++) pluck(X, T.exhOpen3 + 0.1 + i * 0.22, 900 - i * 70, 0.008, 0.25);       // mist leaving
// ================= SCENE 4 =================
tone(X, T.glow4[0], T.comp4[0], (t) => 110 + 110 * clamp((K.plugT(t) - 20) / 1080), (t) => 0.02 * seg(t, T.glow4[0], T.glow4[0] + 0.4) * (1 - seg(t, T.glow4[1] - 0.1, T.glow4[1] + 0.3)), [1, 0.5, 0.33, 0.25, 0.2]);
for (let s = 0; s < 5; s++) pluck(X, T.glow4[0] + s, n('A5'), 0.008, 0.15);
// ================= SCENE 5 =================
{ let acc = 0; for (let t = S[4] + 0.2; t < S[5] - 0.3; t += 0.01) { acc += 6 * K.flow5(t) * 0.01; if (acc >= 1) { acc -= 1; pluck(X, t, n(['E5', 'G5', 'A5'][Math.round(t * 7) % 3]), 0.008 * K.flow5(t), 0.12); } } }
tone(X, T.heat5, S[5] - 0.3, () => 147, (t) => 0.014 * K.heat5(t) * (1 - seg(t, S[5] - 0.8, S[5] - 0.3)), [1, 0.5, 0.3]);
// ================= SCENE 6 =================
tone(X, S[5] + 0.4, S[6] - 0.3, (t) => n('E4') * Math.pow(n('A4') / n('E4'), (K.batt6(t) - 65) / 35), (t) => 0.016 * seg(t, S[5] + 0.4, S[5] + 0.9) * (1 - seg(t, S[6] - 0.8, S[6] - 0.3)), [1, 0.3, 0.1]);
{ let acc = 0; for (let t = S[5] + 0.5; t < S[6] - 0.4; t += 0.005) { acc += K.crank6(t) / 60 * 2 * 0.25 * 3 * 0.005; if (acc >= 1) { acc -= 1; thump(X, t, 95, 0.03, 16); } } }

// ================= EVENTS =================
for (const [t, kind] of K.EVENTS) {
  if (kind === 'hero') { pluck(X, t, n('A5'), 0.026, 0.7); pluck(X, t + 0.04, n('D6'), 0.022, 0.8); }
  if (kind === 'label') pluck(X, t, n('D6'), 0.007, 0.3);
  if (kind === 'sprayDamp') click(X, t, 380, 0.035, 2.2);                 // damp, no ignition after it
  if (kind === 'mist') glide(X, t, t + 1.2, 520, 260, 0.012);
  if (kind === 'spray') click(X, t, 1300, 0.03, 0.8);
  if (kind === 'ignite') { thump(X, t, 70, 0.08, 9); for (const [k, f] of [['D5', 0], ['F#5', 0.03], ['A5', 0.06], ['D6', 0.09]]) pluck(X, t + f, n(k), 0.018, 0.9); }
  if (kind === 'ding') { pluck(X, t, n('A5'), 0.03, 0.9); pluck(X, t, n('A6'), 0.01, 0.6); }
  if (kind === 'keyOn') click(X, t, 1200, 0.04, 0.9);
  if (kind === 'no') { tone(X, t, t + 0.22, () => 155, (u) => 0.03 * Math.sin(Math.PI * seg(u, t, t + 0.22)), [1, 0, 0.33, 0, 0.2]); tone(X, t + 0.3, t + 0.55, () => 146, (u) => 0.03 * Math.sin(Math.PI * seg(u, t + 0.3, t + 0.55)), [1, 0, 0.33, 0, 0.2]); }
}
for (const t of S.slice(1, 7)) glide(X, t - 0.25, t + 0.3, 600, 1200, 0.014);   // pitched swish at every cut
for (let k = 0; k < 3; k++) pluck(X, T.end7 + k * 0.3, n(['D5', 'F#5', 'A5'][k]), 0.022, 0.8);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) {
  const t = i / SR, fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8), dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0;
  out[2 * i] = (m * 0.9 + mr * 0.1 + X[i] + XL[i] * 1.0 + XR[i] * 0.35) * fade;
  out[2 * i + 1] = (mr * 0.9 + m * 0.1 + X[i] + XR[i] * 1.0 + XL[i] * 0.35) * fade;
}
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3), '· T_WARM', K.T_WARM.toFixed(1), 'T_COLD', K.T_COLD.toFixed(1), 'T_CRANK', K.T_CRANK.toFixed(1));
