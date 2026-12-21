// Sound for "Điểm mù xe tải" (no narration). Pitched sounds only, every effect sits on an event of dm-time.js (same clock as the picture).
// Deterministic (seeded noise only for the one allowed real sound: the air-brake release, ≤ 0,8 s, band-limited, clear envelope).
//   bed: soft music in A minor, 84 BPM, all the way through (no silence > 1 s).
//   truck: diesel idle hum = harmonics of the firing rate (6 cyl, ≈ 650 v/ph → 32,5 Hz) while the truck is on screen; rises in scene 7 (pulling away)
//     and scene 8 (25 km/h). Indicator: pitched "tích–tắc" on every on/off edge of the right indicator (1,5 Hz), only while it blinks.
//   motorbike: small single-cylinder hum, pitch follows the rider's speed (only when moving).
//   zones: soft "ping" when each blind zone rises (scene 3); hero numbers: plucks; cuts: pitched swish; end card: chord.
// usage: node tools/audio.mjs → audio-raw.wav; then: ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav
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
const addM = (i, v) => { if (i >= 0 && i < N) M[i] += v; };
const addX = (i, v, pan = 0) => { if (i >= 0 && i < N) { XL[i] += v * Math.min(1, 1 - pan); XR[i] += v * Math.min(1, 1 + pan); } };
function pad(t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); addM(i, v * e * amp / freqs.length); } }
function pluckM(t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); addM(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function pluckX(t, f, amp, dec = 0.6, pan = 0) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); addX(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp, pan); } }
function bass(t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); addM(i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; addX(i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function tone(t0, t1, fF, aF, harm, pan = 0) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-6) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); addX(i, v * a, typeof pan === 'function' ? pan(t) : pan); } } }
function click(t, f, amp, pan = 0, dec = 0.025) { const i0 = Math.round(t * SR), L = Math.round(dec * 6 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec) * Math.min(1, u / 0.0008); addX(i0 + k, (Math.sin(TAU * f * u) + 0.4 * Math.sin(TAU * f * 2.01 * u)) * e * amp, pan); } }

// ================= MUSIC (84 BPM, A minor, soft) =================
const BEAT = 60 / 84, BAR = BEAT * 4;
const PROG = [['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3']], ROOT = ['A1', 'F1', 'C2', 'G1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 1.5, ch = last ? ['A2', 'C3', 'E3', 'A3'] : PROG[b % 4];
  pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.032);
  bass(t0, n(ROOT[b % 4]), 0.045, 1.5);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluckM(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.012, 0.45); }
}

// ================= TRUCK: diesel hum (pitched, harmonics of the firing rate) =================
const sc = (t) => K.scene(t);
const fire = (t) => { const s = sc(t); if (s === 7) { const v = t < T.go7 ? 0 : clamp((K.s7(t + 0.05) - K.s7(t - 0.05)) / 0.1 / 2 / 4); return 32.5 * (1 + 0.6 * v); } if (s === 8) return 48; return 32.5; };
const engA = (t) => { const s = sc(t); if (s === 1) return 0.05; if (s === 2) return t < T.sec2 ? 0.07 : 0.04; if (s === 3) return 0.025; if (s === 4) return t < T.out4 ? 0.07 : 0.05; if (s === 5) return 0.06; if (s === 6) return 0.045; if (s === 7) return 0.04 + 0.03 * seg(t, T.go7, T.go7 + 1); return 0.05 * (1 - 0.6 * seg(t, T.card8, T.card8 + 1.5)) * Math.min(1, (DUR - t) / 0.8); };
tone(0, DUR, fire, (t) => engA(t) * Math.min(1, t / 0.4), [0.35, 1, 0.8, 0.55, 0.4, 0.25, 0.15]);
// indicator: pitched tick on each on edge, tock on each off edge (only while it blinks)
for (let t = 0; t < S[7]; t += 1 / 3) { const on = K.blinkOn(t + 0.001), tk = K.truck(t + 0.001); if (!tk.blink && !(on && sc(t) < 7)) continue; const amp = sc(t) === 3 ? 0.035 : 0.06; click(t, on ? 2300 : 1700, amp, 0.3); }
// air-brake release (the one real-sounding effect, research §7): band-limited noise burst, fast attack, decays in 0,7 s
{ let s = 12345; const rnd = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296 * 2 - 1; };
  const i0 = Math.round(T.hiss7 * SR), L = Math.round(0.75 * SR); let lp = 0, lp2 = 0;
  for (let k = 0; k < L; k++) { const u = k / SR, e = Math.min(1, u / 0.01) * Math.exp(-u / 0.22); const x = rnd(); lp += 0.35 * (x - lp); lp2 += 0.06 * (lp - lp2); addX(i0 + k, (lp - lp2) * e * 0.35, 0.2); } }

// ================= MOTORBIKE: single-cylinder hum while the rider moves =================
const bikeV = (t) => { const s = sc(t); if (s === 7) { const r = K.riderWrong(t), r2 = K.riderRight(t); return Math.max(r.v || 0, r2.v || 0); } return K.rider(t).v || 0; };
tone(0, DUR, (t) => 38 + 3.2 * bikeV(t), (t) => 0.022 * clamp(bikeV(t) / 2) * (sc(t) === 8 ? (1 - 0.6 * seg(t, T.card8, T.card8 + 1.5)) * Math.min(1, (DUR - t) / 0.8) : 1), [1, 0.7, 0.45, 0.3, 0.2], -0.2);

// ================= cues =================
T.z3.forEach((t, i) => { pluckX(t, n(['E5', 'G5', 'A5', 'C6'][i]), 0.03, 0.5); pluckX(t + 0.02, n('E4'), 0.014, 0.4); });
const HERO = [T.hero2, T.hero3, T.hero4, T.hero5, T.hero6, T.hero7, T.hero8];
HERO.forEach((t, i) => { pluckX(t, n(['A5', 'C6', 'E5', 'A5', 'C6', 'E5', 'A5'][i]), 0.028, 0.7); pluckX(t + 0.03, n('A4'), 0.016, 0.6); });
pluckX(T.holdA7, n('E5'), 0.03, 0.8); pluckX(T.holdA7 + 0.05, n('Bb4'), 0.02, 0.8);   // "✗" moment: tense interval
pluckX(T.yes6, n('C6'), 0.026, 0.6); pluckX(T.leave4[1], n('C6'), 0.022, 0.6);       // ✓ moments
for (let k = 0; k < 3; k++) pluckX(T.card8 + 0.4 + k * 0.3, n(['A4', 'C5', 'E5'][k]), 0.032, 0.9);
for (const t of [...S.slice(1, K.NS), T.sec2, T.out4]) glide(t - 0.28, t + 0.22, 440, 880, 0.018);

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
