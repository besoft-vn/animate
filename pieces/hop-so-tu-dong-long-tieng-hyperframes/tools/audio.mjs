// Sound for "Hộp số tự động ô tô" (no narration). Every effect sits on the clock of at-time.js (the same clock as the picture).
// Mechanical sounds are ElevenLabs sound effects (eleven_text_to_sound_v3; sfx/*.mp3 → sfx/*.f32, 48 kHz mono, loudnorm −20 LUFS, see README):
//   idle (4-cyl petrol idling), rev (engine held at steady rpm under light load), whine (gearbox gear whine), hiss (hydraulic oil hiss),
//   clunk (wet clutch engagement), sol (solenoid valve clicks), pass (car pass-by), lever (automatic shifter P→R→N→D detents).
// Loops are made seamless (crossfaded ends) and played with a gain envelope and a playback rate (rate follows engine rpm in S13).
// Music bed: soft pad + bass + plucks (D major-ish, 88 BPM) the whole way, plucks on hero numbers, end chord. No synthesized swishes.
// usage: node tools/audio.mjs → audio-raw.wav; then: ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.82:level=false" audio.wav
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../at-time.js', import.meta.url), 'utf8'));
const K = globalThis.AT, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), XL = new Float32Array(N), XR = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const sm = K.sm, sc = (t) => K.scene(t);
const loadF32 = (f) => { const b = fs.readFileSync(new URL('../sfx/' + f, import.meta.url)); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const addM = (i, v) => { if (i >= 0 && i < N) M[i] += v; };
const addX = (i, v, pan = 0) => { if (i >= 0 && i < N) { XL[i] += v * Math.min(1, 1 - pan); XR[i] += v * Math.min(1, 1 + pan); } };

function mkLoop(f, s0, e0, xf = 0.4) {
  const B = loadF32(f), a = Math.round(s0 * SR), b = B.length - Math.round(e0 * SR), X = Math.round(xf * SR), L = b - a - X, out = new Float32Array(L);
  for (let k = 0; k < L; k++) out[k] = B[a + k];
  for (let k = 0; k < X; k++) { const w = k / X; out[k] = B[a + k] * Math.sqrt(w) + B[b - X + k] * Math.sqrt(1 - w); }
  return out;
}
function play(L, t0, t1, g, r = () => 1, pan = 0, off = 0) {
  const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let p = off * SR;
  for (let i = i0; i < i1; i++) { const t = i / SR, a = g(t); const q = p % L.length, j = Math.floor(q), w = q - j; if (a > 1e-5) addX(i, (L[j] * (1 - w) + L[(j + 1) % L.length] * w) * a, pan); p += r(t); }
}
function shot(f, t0, gain, s0 = 0, e0 = 0, fadeOut = 0.15, pan = 0, fadeIn = 0.005) {
  const B = loadF32(f), a = Math.round(s0 * SR), b = B.length - Math.round(e0 * SR), i0 = Math.round(t0 * SR), F = Math.round(fadeOut * SR), FI = Math.max(1, Math.round(fadeIn * SR));
  for (let k = a; k < b; k++) addX(i0 + k - a, B[k] * gain * Math.min(1, (b - k) / F, (k - a + 1) / FI), pan);
}
function pad(t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); addM(i, v * e * amp / freqs.length); } }
function pluckM(t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); addM(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); addM(i0 + k, Math.sin(TAU * f * u) * e * amp); } }

// ================= MUSIC bed (88 BPM, soft, never silent) =================
const BEAT = 60 / 88, BAR = BEAT * 4;
const PROG = [['D3', 'F#3', 'A3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3']], ROOT = ['D2', 'B1', 'G1', 'A1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 1.5, ch = last ? ['D3', 'F#3', 'A3', 'D4'] : PROG[b % 4];
  pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.05, 1.0, 1.3);
  bass(t0, n(ROOT[b % 4]), 0.045, 1.5);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluckM(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.012, 0.45); }
}

// ================= MECHANICAL (ElevenLabs SFX) =================
const IDLE = mkLoop('idle.f32', 0.3, 0.3), REV = mkLoop('rev.f32', 0.4, 0.4), WHINE = mkLoop('whine.f32', 0.4, 0.4, 0.5), HISS = mkLoop('hiss.f32', 0.15, 0.25, 0.3);
const lvl = (tab, x = 0.35) => (t) => { const s = sc(t), v = tab[s] ?? 0, s0 = S[s - 1]; if (s > 1 && t - s0 < x) { const p = tab[s - 1] ?? 0, w = (t - s0) / x; return p + (v - p) * w; } return v; };
const fadeEnd = (t) => 1 - 0.85 * seg(t, DUR - 4, DUR);
const TK = K.TAKE, inT = (t) => t >= TK[0] && t < TK[1], ramp = (t) => K.seg(t, T.ramp10[0], T.ramp10[1]) * (1 - K.seg(t, T.ramp10[2], T.ramp10[3]));   // 0 slow-motion … 1 real speed (up, hold, back down)
const edge = (t) => Math.min(1, (t - TK[0]) / 0.35, (TK[1] - t) / 0.35);

// S1: car passes the roadside camera, revs and upshifts at T.shift1 (rpm dips → rate dips)
shot('pass.f32', 0.2, 0.75, 0.0, 0.0, 0.6);
play(REV, 0, S[1], (t) => 0.42 * Math.min(1, t / 0.4) * (1 - 0.7 * seg(t, S[1] - 1.2, S[1] + 0.3)), (t) => (t < T.shift1 ? 0.92 + 0.05 * t / T.shift1 : 0.82 + 0.06 * seg(t, T.shift1 + 0.3, S[1])));
// engine idle: cabin, ghosted car, converter scenes (the engine is running, car stands still in D), take before the ramp
const gIdle = lvl({ 1: 0.0, 2: 0.55, 3: 0.5, 4: 0.42, 5: 0.36, 6: 0.3, 7: 0.16, 8: 0.16, 9: 0.16, 11: 0.12, 12: 0.2, 13: 0.5 });
play(IDLE, 0, DUR, (t) => (inT(t) ? 0.5 * (1 - sm(ramp(t))) * edge(t) : sc(t) === 13 ? 0.5 * (1 - seg(t, T.go13, T.go13 + 0.6)) : gIdle(t)) * Math.min(1, t / 0.4),
  (t) => (inT(t) ? 0.75 + 0.25 * ramp(t) : 1));
// gas pedal pressed lightly in S2 (rev swells then settles)
play(REV, S[1], S[2], (t) => 0.28 * sm(seg(t, T.gas2[0], T.gas2[0] + 0.4)) * (1 - sm(seg(t, T.gas2[1], T.gas2[1] + 0.8))), () => 0.8);
// lever detents P→R→N→D (one detent per move, cut from the recording)
const DET = [0.33, 1.43, 2.29];
T.lever2.forEach((t, i) => shot('lever.f32', t - 0.03, 0.9, DET[i % 3] - 0.03, Math.max(0, 3.03 - (DET[i % 3] + 0.4)), 0.12));
// oil hiss: converter scenes (fluid coupling), clutch scene, take, valve body
const gHiss = lvl({ 4: 0.32, 5: 0.36, 6: 0.3, 8: 0.12, 12: 0.12 });
play(HISS, 0, DUR, (t) => { const s = sc(t); let g = gHiss(t); if (s === 6) g *= 1 - 0.8 * seg(t, T.lock6[0], T.lock6[1]); if (inT(t)) g = 0.3 * edge(t) * (1 - 0.6 * seg(t, T.stC, T.stC + 3));
  if (s === 8) g += 0.5 * seg(t, T.oil8 - 0.2, T.oil8 + 0.2) * (1 - seg(t, T.piston8[1], T.piston8[1] + 0.6));
  if (s === 12) g += 0.55 * seg(t, T.flow12[0] - 0.2, T.flow12[0] + 0.2) * (1 - seg(t, T.flow12[1], T.flow12[1] + 0.7)); return g; }, () => 1, 0.1);
// clutch engagements: lock-up (S6), clutch A (S8), each gear change in S11
shot('clunk.f32', T.lock6[1] - 0.72, 0.75, 0.0, 0.0, 0.3);
shot('clunk.f32', T.piston8[1] - 0.72, 0.85, 0.0, 0.0, 0.3);
for (let i = 0; i < 6; i++) { const t = T.gear11 + (i + 0.82) * T.gstep; shot('clunk.f32', t - 0.65, 0.55, 0.0, 0.0, 0.3); shot('sol.f32', t - 0.25, 0.35, 0.8, 1.9, 0.08); }
// solenoid clicks in S12 (three valves), cut from the recording
const SOLC = [0.80, 1.62, 0.98];
T.clicks12.forEach((t, i) => shot('sol.f32', t - 0.04, 0.8, SOLC[i] - 0.04, Math.max(0, 3.03 - (SOLC[i] + 0.22)), 0.06));
// gear whine: slow planetary scenes (soft, low), the take at real speed (rises with the ramp), the gear-by-gear scene
const gWh = lvl({ 7: 0.14, 9: 0.16, 11: 0.14, 12: 0.06 });
play(WHINE, 0, DUR, (t) => (inT(t) ? edge(t) * (0.06 + 0.3 * sm(ramp(t))) * (0.7 + 0.3 * seg(t, T.stC - 1, T.stD)) : gWh(t)), (t) => (inT(t) ? 0.55 + 0.45 * ramp(t) : 0.6), -0.1);
// take at real speed: engine at ≈1.400 rpm, light load (only while the picture runs at real speed)
play(REV, TK[0], TK[1], (t) => 0.4 * sm(ramp(t)) * edge(t), () => 0.8, 0, 2.0);
// S13: driving away; the engine recording's rate follows engine rpm (1→6, the rpm drops at each shift); S14: fading as the car leaves
const rpmRate = (t) => { const d = K.drive(Math.min(t, S[13])); return clamp(0.62 + 0.42 * (d.rpm - 750) / 1350, 0.6, 1.15); };
play(REV, S[12], DUR, (t) => (t < S[13] ? 0.7 * sm(seg(t, T.go13 - 0.1, T.go13 + 0.6)) : 0.7 * (1 - seg(t, S[13], S[13] + 3.5))) * fadeEnd(t), rpmRate);
play(WHINE, S[12], S[13] + 1, (t) => 0.06 * sm(seg(t, T.go13, T.go13 + 1)) * (1 - seg(t, S[13], S[13] + 1)), (t) => 0.7 + 0.3 * rpmRate(t));
K.tShift.forEach((t) => shot('clunk.f32', t - 0.62, 0.22, 0.0, 0.0, 0.3));

// ================= cues =================
const HERO = [T.hero1, T.hero3, T.hero4, T.hero5, T.hero6, T.hero7, T.hero9, T.hero12];
HERO.forEach((t, i) => { pluckM(t, n(['D5', 'F#5', 'A5', 'D5', 'F#5', 'A5', 'D5', 'F#5'][i]), 0.03, 0.7); pluckM(t + 0.03, n('D4'), 0.015, 0.6); });
for (let k = 0; k < 3; k++) pluckM(T.card14 + 0.4 + k * 0.3, n(['D5', 'F#5', 'A5'][k]), 0.045, 0.9);

// ---- mix + write
const out = new Float32Array(N * 2);
// music ducked ≈ −5 dB (×0.55) under the scene-13 drive (dk)
for (let i = 0; i < N; i++) { const t = i / SR, fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8), dd = Math.round(0.011 * SR), dk = 1 - 0.45 * sm(seg(t, S[12], S[12] + 0.8)) * (1 - sm(seg(t, S[13], S[13] + 1))), m = M[i] * dk, mr = (i > dd ? M[i - dd] : 0) * dk; out[2 * i] = (m * 0.9 + mr * 0.1 + XL[i]) * fade; out[2 * i + 1] = (mr * 0.9 + m * 0.1 + XR[i]) * fade; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3));
