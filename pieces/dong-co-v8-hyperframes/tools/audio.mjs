// Sound for "Động cơ V8" (no narration). Pitched sounds only; every engine sound sits on an event of v8-time.js (same clock as the picture).
// Deterministic (no random numbers at all).
//   bed: soft music in D minor, 90 BPM, all the way through (no silence > 1 s).
//   engine: one pitched pulse per firing (sine + harmonics, fast attack, pitch drop, decay shorter than the gap at that speed),
//     placed at the true firing time of that cylinder. LEFT bank panned left and a little darker (≈72 Hz body), RIGHT bank panned
//     right and a little higher (≈80 Hz, brighter): two separate "exhausts". Because each bank fires 90-180-270-180° apart, each side
//     on its own is uneven, and the L/R timbre pattern repeats only once per 720° (≈ 5,4 times a second at idle) → the "ục ục".
//     Fixed ±10 % level per cylinder (manifold lengths), no randomness.
//   scene 7: flat-plane engine (FLATF: each bank even 180°, banks alternate) from its own angle; it then revs to ≈3.000 v/ph (scream).
//   scene 8: revs 650 → 5.500 v/ph: pulses shorten and merge into a tone at the firing rate (≈ 367 Hz) + a hum on the firing rate.
//   cuts: pitched swish; hero numbers: soft plucks; end card: chord.
// usage: node tools/audio.mjs → audio-raw.wav; then: ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../v8-time.js', import.meta.url), 'utf8'));
const K = globalThis.V8, T = K.T, S = K.S, DUR = K.DUR;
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
function tone(t0, t1, fF, aF, harm = [1, 0.5, 0.3], pan = 0) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); addX(i, v * a, pan); } } }

// ================= MUSIC (90 BPM, D minor, soft) =================
const BEAT = 60 / 90, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3']], ROOT = ['D2', 'Bb1', 'F1', 'C2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F3', 'A3', 'D4'] : PROG[b % 4];
  pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.03);
  bass(t0, n(ROOT[b % 4]), 0.04, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluckM(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.011, 0.45); }
}
pad(DUR - 3.0, DUR - 0.3, [n('D3'), n('F3'), n('A3'), n('D4')], 0.04, 0.5, 0.3);

// ================= ENGINE =================
const VAR = [1, 0.92, 1.08, 0.95, 1.05, 0.9, 1.1, 0.97];
const PAN = [-0.6, 0.6];
// one firing: bank b (0 left, 1 right), sp = speed / idle speed, amp
function pulse(t0, b, sp, amp) {
  const f0 = (b ? 80 : 72) * Math.pow(Math.max(1, sp), 0.33), tau = clamp(0.022 / Math.pow(sp, 0.6), 0.0045, 0.085);
  const H = b ? [1, 0.85, 0.65, 0.5, 0.32, 0.2] : [1, 0.75, 0.45, 0.3, 0.18, 0.1];
  const i0 = Math.round(t0 * SR), L = Math.round(Math.min(0.5, tau * 7) * SR); let ph = 0;
  for (let k = 0; k < L; k++) {
    const u = k / SR, f = f0 * (1 + 0.35 * Math.exp(-u / 0.012)); ph += TAU * f / SR;
    const e = Math.exp(-u / tau) * Math.min(1, u / 0.002);
    let v = 0; for (let h = 0; h < H.length; h++) v += H[h] * Math.sin((h + 1) * ph + h * 0.6);
    addX(i0 + k, v * e * amp, PAN[b]);
  }
}
const engAmp = (t, sp) => {
  const s = K.scene(t);
  if (s === 1) return 0.05 * seg(t, 0, 0.4);
  if (s === 2) return 0.03;
  if (s === 3) return 0.04;
  if (s === 4) return 0.026;
  if (s === 5) return 0.02;
  if (s === 6) return 0.05;
  if (s === 7) return t < T.flat7[0] ? 0.05 * (1 - seg(t, T.flat7[0] - 0.15, T.flat7[0])) : 0;
  return 0.048 * clamp(1.4 - sp / 9, 0.45, 1) * (1 - 0.45 * seg(t, T.card8, T.card8 + 1.5)) * Math.min(1, (DUR - t) / 0.8);
};
for (const [t, kind, c, r] of K.EVENTS) {
  if (kind === 'fire') {
    const sp = r / K.R1, b = K.bankOf(c); let a = engAmp(t, sp);
    // scene 6, slow part: the LEFT bank is the one on screen: each of its firings = a clear pitched click (same instant as the
    // cylinder lighting and the pulse leaving into the manifold); the dimmed right bank stays soft
    if (K.scene(t) === 6 && sp < 0.3) { if (b === 0) { pluckX(t, n('A3'), 0.06, 0.16, -0.6); pluckX(t, n('A4'), 0.025, 0.08, -0.6); a *= 1.3; } else a *= 0.3; }
    if (a > 0) pulse(t, b, sp, a * VAR[c - 1]);
  }
  if (kind === 'ffire' && t >= T.flat7[0]) { const sp = r / K.R1; pulse(t, c - 1, sp, 0.05 * seg(t, T.flat7[0], T.flat7[0] + 0.15) * clamp(1.3 - sp / 9, 0.5, 1) * Math.min(1, (S[7] - t) / 0.2)); }
}
// high revs: hum on the firing rate (scene 8, and the flat-plane scream in scene 7)
const fire8 = (t) => K.rate(t) / 90, fireF = (t) => K.rateFl(t) / 90;
tone(S[7], DUR, fire8, (t) => 0.016 * seg(fire8(t), 60, 160) * (1 - 0.45 * seg(t, T.card8, T.card8 + 1.5)) * Math.min(1, (DUR - t) / 0.8), [1, 0.6, 0.35, 0.2]);
tone(T.rev7[0], S[7], fireF, (t) => 0.014 * seg(fireF(t), 60, 180) * Math.min(1, (S[7] - t) / 0.2), [1, 0.7, 0.45, 0.3]);

// ================= cues =================
const HERO = [T.hero1, T.hero2, T.hero3, T.hero4, T.hero5, T.hero6, T.hero7, T.hero8];
HERO.forEach((t, i) => { pluckX(t, n(['A5', 'D6', 'F5', 'A5', 'D6', 'F5', 'A5', 'D6'][i]), 0.028, 0.7); pluckX(t + 0.03, n('A4'), 0.016, 0.6); });
for (let k = 0; k < 3; k++) pluckX(T.card8 + 0.5 + k * 0.3, n(['D5', 'F5', 'A5'][k]), 0.03, 0.8);
for (const t of S.slice(1, K.NS)) glide(t - 0.3, t + 0.25, 440, 880, 0.018);

// ---- mix + write (music bed with a small stereo spread, engine panned per bank)
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const t = i / SR, fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8), dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = (m * 0.9 + mr * 0.1 + XL[i]) * fade; out[2 * i + 1] = (mr * 0.9 + m * 0.1 + XR[i]) * fade; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3));
