// Sound for "Đầu máy diesel–điện" (no narration). Every effect sits on the clock of dm-time.js (same clock as the picture).
// Mechanical sounds are ElevenLabs sound effects (sfx/*.mp3 → sfx/*.f32 at 48 kHz mono, loudnorm −20 LUFS; see README):
//   engine_idle (V12 diesel idling), engine_load (diesel throttling up under load), motor_whine2 (DC traction motor whine rising; regenerated in review round 1),
//   wheels (steel wheels over rail joints), horn (two-tone air horn), fan (radiator cooling fan).
// Each is made into a seamless loop (crossfaded ends) and played with a gain envelope and, where speed changes, a playback rate.
//   outside, real speed (S1, S11, S12): engine under load + wheels + motor whine; horn at T.horn1 and T.horn11.
//   inside (S2, S8–S10): engine idle, fan in S8. The continuous take S3–S6: see THE TAKE below.
//   S7 start from standstill: idle → load as the throttle opens at T.go7; whine and wheel joints rise with speed.
//   music bed: soft pad + bass + plucks (A major-ish, 84 BPM) the whole way; plucks on hero numbers; end chord. No synthesized swishes.
// usage: node tools/audio.mjs → audio-raw.wav; then: ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.82:level=false" audio.wav
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../dm-time.js', import.meta.url), 'utf8'));
const K = globalThis.DM, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), XL = new Float32Array(N), XR = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const sc = (t) => K.scene(t);
const loadF32 = (f) => { const b = fs.readFileSync(new URL('../sfx/' + f, import.meta.url)); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const addM = (i, v) => { if (i >= 0 && i < N) M[i] += v; };
const addX = (i, v, pan = 0) => { if (i >= 0 && i < N) { XL[i] += v * Math.min(1, 1 - pan); XR[i] += v * Math.min(1, 1 + pan); } };

// seamless loop from a recording: trim [s0, len − e0] seconds, crossfade the tail into the head over xf seconds
function mkLoop(f, s0, e0, xf = 0.4) {
  const B = loadF32(f), a = Math.round(s0 * SR), b = B.length - Math.round(e0 * SR), X = Math.round(xf * SR), L = b - a - X, out = new Float32Array(L);
  for (let k = 0; k < L; k++) out[k] = B[a + k];
  for (let k = 0; k < X; k++) { const w = k / X; out[k] = B[a + k] * Math.sqrt(w) + B[b - X + k] * Math.sqrt(1 - w); }
  return out;
}
// play a loop from t0 to t1 with gain g(t) and playback rate r(t) (linear interpolation), starting at offset off (s)
function play(L, t0, t1, g, r = () => 1, pan = 0, off = 0) {
  const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let p = off * SR;
  for (let i = i0; i < i1; i++) { const t = i / SR, a = g(t); const q = p % L.length, j = Math.floor(q), w = q - j; if (a > 1e-5) addX(i, (L[j] * (1 - w) + L[(j + 1) % L.length] * w) * a, pan); p += r(t); }
}
// one-shot (no loop), trimmed
function shot(f, t0, gain, s0 = 0, e0 = 0, fadeOut = 0.15) {
  const B = loadF32(f), a = Math.round(s0 * SR), b = B.length - Math.round(e0 * SR), i0 = Math.round(t0 * SR), F = Math.round(fadeOut * SR);
  for (let k = a; k < b; k++) addX(i0 + k - a, B[k] * gain * Math.min(1, (b - k) / F), 0);
}

function pad(t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); addM(i, v * e * amp / freqs.length); } }
function pluckM(t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); addM(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); addM(i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide_unused(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; addX(i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }

// ================= MUSIC bed (84 BPM, soft, never silent) =================
const BEAT = 60 / 84, BAR = BEAT * 4;
const PROG = [['A2', 'C#3', 'E3'], ['F#2', 'A2', 'C#3'], ['D3', 'F#3', 'A3'], ['E3', 'G#3', 'B3']], ROOT = ['A1', 'F#1', 'D2', 'E2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 1.5, ch = last ? ['A2', 'C#3', 'E3', 'A3'] : PROG[b % 4];
  pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.05, 1.0, 1.3);
  bass(t0, n(ROOT[b % 4]), 0.045, 1.5);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluckM(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.013, 0.45); }
}

// ================= MECHANICAL (ElevenLabs SFX) =================
const IDLE = mkLoop('engine_idle.f32', 0.3, 0.3), LOAD = mkLoop('engine_load.f32', 2.0, 0.4), WHINE = mkLoop('motor_whine2.f32', 1.0, 3.6, 0.5),
  WHEEL = mkLoop('wheels.f32', 1.0, 1.4), FAN = mkLoop('fan.f32', 0.3, 0.5);
const OUT = (s) => s === 1 || s === 11 || s === 12;
// smooth scene-based level: value per scene, 0,35 s crossfade at cuts
const lvl = (tab) => (t) => { const s = sc(t), v = tab[s] ?? 0, s0 = S[s - 1]; if (s > 1 && t - s0 < 0.35) { const p = tab[s - 1] ?? 0, w = (t - s0) / 0.35; return p + (v - p) * w; } return v; };
const fadeEnd = (t) => 1 - 0.8 * seg(t, DUR - 3.5, DUR);
// engine idle: inside scenes (louder in the engine scenes), S7 before the throttle opens
const gIdle = lvl({ 2: 0.6, 8: 0.36, 9: 0.48, 10: 0.42 });
// THE TAKE (S[2] → S[6], one continuous shot): sound follows the camera along the power path.
//   slow motion on the cylinders: idle played slowed (0,72×); as the clock ramps to real time the engine opens up (load loop, normal rate);
//   the engine recedes as the camera leaves it; alternator hum = the traction-motor recording pitched down (a real electric-machine sound,
//   not a synthesized tone); the whine rises as current reaches the motors; wheel/rail sound rises as the camera comes down to the wheel.
const TK = K.TAKE, inT = (t) => t >= TK[0] && t < TK[1], ramp = (t) => K.seg(t, K.RAMP[0], K.RAMP[1]);
const near = (t) => 1 - 0.62 * K.sm(seg(t, 26.5, 33.5)) - 0.1 * K.sm(seg(t, 37, 42));      // how close the camera is to the engine
const edge = (t) => Math.min(1, (t - TK[0]) / 0.35, (TK[1] - t) / 0.35);
play(IDLE, 0, DUR, (t) => (sc(t) === 7 ? 0.45 * (1 - seg(t, T.go7, T.go7 + 1.2)) : inT(t) ? 0.62 * (1 - K.sm(ramp(t))) * edge(t) : gIdle(t)),
  (t) => (inT(t) ? 0.72 + 0.28 * ramp(t) : 1));
play(LOAD, TK[0], TK[1], (t) => 0.62 * K.sm(seg(t, K.RAMP[0] + 0.6, K.RAMP[1])) * near(t) * edge(t), (t) => 0.8 + 0.2 * ramp(t), 0, 4.0);
play(WHINE, TK[0], TK[1], (t) => (0.13 * K.sm(seg(t, 24.2, 26.0)) * (1 - K.sm(seg(t, 31, 33)))) * edge(t), () => 0.55, -0.15, 1.3);   // alternator hum
play(WHINE, TK[0], TK[1], (t) => (0.42 * K.sm(seg(t, T.flow5[0], T.flow5[1])) + 0.1 * K.sm(seg(t, 38.5, 41))) * edge(t), (t) => 0.78 + 0.22 * seg(t, T.flow5[0], 40), 0.1);
play(WHEEL, TK[0], TK[1], (t) => 0.72 * K.sm(seg(t, 37.5, 44.5)) * edge(t), () => 0.64);
// engine under load: outside at speed, S7 from the throttle
const gLoad = lvl({ 1: 0.4, 11: 0.42, 12: 0.34 });
play(LOAD, 0, DUR, (t) => (sc(t) === 7 ? 0.6 * seg(t, T.go7 - 0.2, T.go7 + 1.0) : gLoad(t)) * fadeEnd(t) * Math.min(1, t / 0.4), () => 1, 0, 2.5);
// traction motor whine: pitch follows train speed outside / in S7, slow in S6 (motor scene)
const vN = (t) => clamp(K.vel(t) / 25, 0, 1.2);
play(WHINE, 0, DUR, (t) => (OUT(sc(t)) ? 0.2 * fadeEnd(t) : 0), (t) => 0.9 + 0.25 * vN(t));
// S7: the whine recording itself rises as the train accelerates from standstill — played once from the throttle
shot('motor_whine2.f32', T.go7 - 0.1, 0.4, 0.35, 0.25, 0.4);
// wheels over rail joints: rate ∝ speed (16,7 m/s ↔ the recording's pace, ≈ minh hoạ), level grows with speed
play(WHEEL, 0, DUR, (t) => { const s = sc(t), v = K.vel(t); if (s === 7) return 0.55 * clamp(v / 3); if (OUT(s)) return 0.5 * fadeEnd(t); return 0; },
  (t) => clamp(0.55 + 0.45 * K.vel(t) / 16.7, 0.55, 1.25));
// radiator fans (S8)
play(FAN, S[7], S[8], (t) => 0.65 * seg(t, T.fan8[0] - 0.4, T.fan8[1]) * (1 - seg(t, S[8] - 0.4, S[8])));
// horn
shot('horn.f32', T.horn1[0], 0.5, 0.0, 0.35);
shot('horn.f32', T.horn11[0], 0.55, 0.0, 0.35);

// ================= cues =================
const HERO = [T.hero1, T.hero2, T.hero3, T.hero5, T.hero6, T.hero7, T.hero9, T.hero10, T.hero11];
HERO.forEach((t, i) => { pluckM(t, n(['A5', 'C#6', 'E6', 'A5', 'C#6', 'E6', 'A5', 'C#6', 'E6'][i]), 0.03, 0.7); pluckM(t + 0.03, n('A4'), 0.015, 0.6); });
for (let k = 0; k < 3; k++) pluckM(T.card12 + 0.4 + k * 0.3, n(['A5', 'C#6', 'E6'][k]), 0.045, 0.9);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const t = i / SR, fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8), dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = (m * 0.9 + mr * 0.1 + XL[i]) * fade; out[2 * i + 1] = (mr * 0.9 + m * 0.1 + XR[i]) * fade; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3));
