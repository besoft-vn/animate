// Sound for "ESP và TCS" (no narration). Deterministic, driven by esp-time.js (same clock as the picture).
//   bed: soft music in D minor, 96 BPM, all the way through (no silence > 1 s).
//   engine: 4-cylinder firing tone f = 2·n/60 (2 000 v/ph → 67 Hz) with harmonics; TCS "bog" = the engine speed drops (2 000 → 1 150 v/ph)
//     with a stutter (spark retard / fuel cut) when TCS acts (scene 5).
//   spinning tyre (scenes 2, 5): pitched buzz ≈260 Hz (tread blocks) pulsing at the wheel rate 4,4 Hz; one short mud-spray burst (≤ 0,7 s).
//   Real, characteristic sounds (house rule §4 exception), short and only at their events:
//     · tyre SQUEAL when the tail steps out (scene 6, ≤ 1 s), pitched ≈1,9 kHz + band-limited seeded noise;
//     · actuator PUMP buzz (motor whine ≈230 Hz with a 32 Hz "grrr") while the pump builds pressure (scene 4) and at each
//       intervention (scenes 5, 8); solenoid valve CLICKS (van cắt, van hút, brake valves);
//     · intermittent SLIP-INDICATOR beep (2 kHz, 0,1 s on / 0,1 s off) while TCS/ESP works (scenes 5, 8) and with the flashing light (scene 9).
//   scene 3: one tick per tooth of the FRONT ring (rear silent), double beep "quay trơn!". scene 7: wanted tone (19 → 380 Hz) vs actual
//   (28 → 560 Hz), a dissonant pair. scene 8: 25 Hz pulse train (ESP checks 25 times per second). Hero chimes, label plucks, swishes, final chord.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../esp-time.js', import.meta.url), 'utf8'));
const K = globalThis.ET, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), X = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(X, i0 + k, (Math.sin(ph) + 0.25 * Math.sin(2 * ph)) * Math.sin(Math.PI * Math.min(1, u * 3) / 2) * (1 - u) ** 1.2 * amp); } }
function swell(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(X, i0 + k, (Math.sin(ph) + 0.3 * Math.sin(2 * ph + 0.5)) * Math.sin(Math.PI * u) ** 1.3 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.08 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(t, f, amp, dec = 12) { const i0 = Math.round(t * SR), L = Math.round(0.6 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.3 * Math.min(1, u * 4)) / SR; add(X, i0 + k, Math.sin(ph) * Math.exp(-u * dec) * Math.min(1, u / 0.002) * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function biquad(type, f, q = 0.707) { const w = TAU * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q); let b0, b1, b2; if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; } else if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } else { b0 = al; b1 = 0; b2 = -al; } const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
const scA = (t, a, b, fi = 0.3, fo = 0.3) => seg(t, a, a + fi) * (1 - seg(t, b - fo, b));

// ================= MUSIC (96 BPM, D minor, soft) =================
const BEAT = 60 / 96, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3']], ROOT = ['D2', 'Bb1', 'F1', 'C2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F3', 'A3', 'D4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.03);
  bass(M, t0, n(ROOT[b % 4]), 0.042, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.012, 0.45); }
}
pad(M, DUR - 4.2, DUR - 0.3, [n('D3'), n('F3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= ENGINE (firing tone from the shared engine speed) =================
// scenes 2, 5 at full level (real speed / the moment TCS acts); scenes 3, 4 (slowed) soft
const engAmp = (t) => { const sc = K.scene(t); if (sc === 2) return 0.022 * scA(t, S[1], S[2]); if (sc === 3 || sc === 4) return 0.008 * scA(t, S[2], S[4]); if (sc === 5) return 0.022 * scA(t, S[4], S[5]); return 0; };
const stutter = (t) => 1 - 0.55 * scA(t, T.cut5, T.cut5 + 0.8, 0.05, 0.2) * (0.5 + 0.5 * Math.sign(Math.sin(TAU * 9 * t)));
tone(S[1] - 0.3, S[5], (t) => 2 * Math.max(700, K.rpm(t)) / 60, (t) => engAmp(t) * stutter(t), [1, 0.75, 0.55, 0.4, 0.28, 0.18, 0.1]);
// spinning tyre: tread buzz 260 Hz pulsing at the wheel rate (4,4 Hz at 30 km/h)
tone(S[1], S[5], () => 262, (t) => { const sc = K.scene(t); const lv = sc === 2 ? 0.012 : sc === 3 ? 0.004 : sc === 5 ? 0.012 * K.slipFL(t) : 0; return lv * (0.6 + 0.4 * Math.sin(TAU * 4.4 * t)) * scA(t, S[1], S[5]); }, [1, 0.4, 0.2]);
// short mud-spray burst when the wheel starts to spin (band-limited seeded noise, 0,7 s)
{ const r = rng(77), bp = biquad('bp', 900, 1.2), t0 = S[1] + 0.1, i0 = Math.round(t0 * SR), L = Math.round(0.7 * SR);
  for (let k = 0; k < L; k++) { const u = k / SR, e = Math.min(1, u / 0.03) * Math.exp(-u * 4.5); X[i0 + k] += bp(r() * 2 - 1) * e * 0.05; } }

// ================= PUMP buzz + valve clicks =================
const pump = (t0, t1, amp) => tone(t0, t1, (t) => 230 + 6 * Math.sin(TAU * 1.3 * t), (t) => amp * scA(t, t0, t1, 0.06, 0.15) * (0.7 + 0.3 * Math.sin(TAU * 32 * t)), [1, 0.5, 0.3, 0.18, 0.1]);
pump(T.pump4, S[4] - 0.1, 0.016);
pump(T.brake5, T.brake5 + 0.9, 0.016);
pump(T.brake8, T.brake8 + 0.95, 0.018);
// scene 4: pressure rising glide while the pump builds ≈22 bar
tone(T.rise4[0], T.rise4[1] + 0.4, (t) => 200 + 220 * K.p4(t) / 22, (t) => 0.012 * scA(t, T.rise4[0], T.rise4[1] + 0.4), [1, 0.3]);

// ================= slip-indicator beep (intermittent, 2 kHz) =================
function beeps(t0, t1, amp, period = 0.2) { for (let t = t0; t < t1; t += period) { const i0 = Math.round(t * SR), L = Math.round(period / 2 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.min(1, u / 0.004) * Math.min(1, (period / 2 - u) / 0.006); add(X, i0 + k, (Math.sin(TAU * 2000 * u) + 0.2 * Math.sin(TAU * 4000 * u)) * e * amp); } } }
beeps(T.brake5 + 0.2, T.grow5[1] + 0.8, 0.007);
beeps(T.lb8a, T.fix8[1], 0.007);
for (let t = T.light9[0]; t < T.light9[1]; t += 0.4) beeps(t, t + 0.2, 0.008, 0.2);

// ================= SCENE 3: front ring ticks (rear silent) =================
{ let prev = Math.floor(K.angW(S[2] + 0.4) * 48 / TAU); for (let t = S[2] + 0.4; t < S[3] - 0.2; t += 1 / 2000) { const c = Math.floor(K.angW(t) * 48 / TAU); if (c !== prev) { click(t, 2300, 0.016 * seg(t, S[2] + 0.4, S[2] + 1.2), 0.6); prev = c; } } }

// ================= ROAD (curve scenes): rolling tone by speed, engine at ≈2 500 v/ph =================
const roadA = (t) => { const sc = K.scene(t); if (sc === 6) return scA(t, S[5], S[6]) * (t < T.freeze6 ? 1 : 0.15); if (sc === 8) return 0.35 * scA(t, S[7], S[8]); if (sc === 9) return scA(t, S[8], DUR) * (1 - seg(t, T.card9 - 0.5, T.card9 + 0.8)); return 0; };
tone(S[5], DUR, (t) => 30 + 7.5 * K.vArc(t), (t) => 0.012 * roadA(t), [1, 0.5, 0.3]);
tone(S[5], DUR, (t) => 83 * (K.scene(t) === 8 ? 0.6 : 1), (t) => 0.01 * roadA(t), [1, 0.7, 0.45, 0.3, 0.18]);
// scene 6: squeal as the tail steps out (≤ 1 s); freeze: soft low drone
{
  const t0 = T.slide6[0] + 0.15, t1 = t0 + 0.95, r = rng(4242), bp1 = biquad('bp', 1900, 6), bp2 = biquad('bp', 2700, 8);
  const i0 = Math.round(t0 * SR), i1 = Math.round(t1 * SR); let ph = 0;
  for (let i = i0; i < i1; i++) {
    const t = i / SR, u = t - t0, f = 1900 * (1 + 0.025 * Math.sin(TAU * 6 * u)), e = Math.min(1, u / 0.05) * Math.min(1, (t1 - t) / 0.25) * (0.85 + 0.15 * Math.sin(TAU * 11 * u));
    ph += TAU * f / SR; const w = r() * 2 - 1;
    X[i] += e * (0.026 * (Math.sin(ph) + 0.35 * Math.sin(2 * ph)) + 0.04 * bp1(w) + 0.02 * bp2(w));
  }
}
tone(T.freeze6, S[6], () => 73.4, (t) => 0.012 * scA(t, T.freeze6, S[6], 0.3, 0.4), [1, 0.5, 0.25]);
// scene 7: wanted (19 °/s → 380 Hz, mint) and actual (28 °/s → 560 Hz, red) — a rubbing pair while they disagree
tone(T.want7, S[7], () => 380, (t) => 0.009 * scA(t, T.want7, S[7], 0.4, 0.5), [1, 0.15]);
tone(T.act7, S[7], (t) => 560 + 4 * Math.sin(TAU * 5 * t), (t) => 0.009 * scA(t, T.act7, S[7], 0.4, 0.5), [1, 0.15]);
// scene 8: 25 Hz pulse train (ESP compares 25 times per second) under the correction
{ const t0 = T.brake8, t1 = T.off8 + 0.3; for (let t = t0; t < t1; t += 1 / 25) { const i0 = Math.round(t * SR), L = Math.round(0.02 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, Math.sin(TAU * 1250 * u) * Math.exp(-u * 260) * 0.012 * scA(t, t0, t1, 0.2, 0.3)); } } }
// scene 8: the yaw settling — a soft falling glide 560 → 380 Hz (28 → 19 °/s)
glide(T.fix8[0], T.fix8[1], 560, 380, 0.02);

// ================= EVENTS =================
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'hero') { pluck(X, t, n('D5'), 0.028, 0.7); pluck(X, t + 0.04, n('A5'), 0.024, 0.8); }
  if (kind === 'row') { pluck(X, t, n(['D5', 'F5', 'A5'][v]), 0.03, 0.6); thump(t, 110, 0.02, 20); }
  if (kind === 'warn') { pluck(X, t, 880, 0.04, 0.18); pluck(X, t + 0.16, 880, 0.04, 0.18); }
  if (kind === 'click') { click(t, [1200, 1500, 1900][v], 0.07, 1); thump(t, 140, 0.03, 30); }
  if (kind === 'pumpOn') { click(t, 900, 0.05); swell(t, t + 0.4, 140, 230, 0.03); }
  if (kind === 'bog') glide(t, t + 0.8, 300, 150, 0.02);
  if (kind === 'freeze') swell(t - 0.1, t + 0.7, 400, 200, 0.03);
  if (kind === 'want') swell(t, t + 0.6, 300, 380, 0.025);
  if (kind === 'act') swell(t, t + 0.6, 420, 560, 0.025);
  if (kind === 'label') pluck(X, t, n('A5'), 0.008, 0.3);
}
for (const t of S.slice(1, 9)) glide(t - 0.25, t + 0.3, 600, 1200, 0.016);   // pitched swish at every cut
glide(T.card9 - 0.3, T.card9 + 0.3, 600, 1200, 0.016);
for (let k = 0; k < 3; k++) pluck(X, DUR - 4.2 + k * 0.3, n(['D4', 'F4', 'A4'][k]), 0.025, 0.8);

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
