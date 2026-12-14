// Sound for "Sáu xi lanh đầu kéo" (no narration). Pitched tones only + one short, characteristic engine sound: the diesel knock.
// Deterministic: driven by sx-time.js (the same crank angle as the picture) and a seeded PRNG (mulberry32, seed 20261211).
//   bed: soft music in D minor, 96 BPM, all the way through (no silence > 1 s).
//   diesel knock on every firing that is on screen (scene 2: cylinder 1 only; scenes 5–8: all six), in the real rhythm of the slowed engine:
//     a low body thump (≈70 Hz, pitch drop) + a short metallic clatter (3 inharmonic partials ≈0,9 / 1,4 / 2,2 kHz, fast decay) + a "tock" (≈240 Hz).
//     As the engine speeds up (scene 8) the knocks get shorter and softer and blend into the firing-frequency hum (harmonic series on rpm ÷ 20 = 70 Hz).
//   scene 1 + end of 8: real-speed hum (70 Hz harmonic stack, a little firing-rate roughness).
//   scenes 3–4: soft plucks every 120° (a pair at TDC), one note per pair (1–6, 2–5, 3–4); the pair in focus is louder.
//   scene 7: a soft pitched tick on every valve opening (intake higher, exhaust lower).
//   cuts: pitched swish; hero numbers: soft plucks.
// usage: node tools/audio.mjs → audio-raw.wav; then normalise (README): ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../sx-time.js', import.meta.url), 'utf8'));
const K = globalThis.SX, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), X = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
let seed = 20261211;
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(X, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.08 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
// diesel knock: body thump + metallic clatter + tock; `short` ≥ 1 shortens it at high firing rates
function knock(t, amp, short = 1) {
  const f0 = 68 * (1 + 0.06 * (rnd() - 0.5)), cl = [880, 1390, 2170].map((f) => f * (1 + 0.05 * (rnd() - 0.5))), ca = 0.85 + 0.3 * rnd();
  const i0 = Math.round(t * SR), L = Math.round(Math.min(0.5, 0.5 / short) * SR); let ph = 0;
  for (let k = 0; k < L; k++) {
    const u = k / SR; ph += TAU * f0 * (1 - 0.35 * Math.min(1, u * 6)) / SR;
    let v = Math.sin(ph) * Math.exp(-u * 11 * short) * Math.min(1, u / 0.0015);
    v += 0.42 * Math.sin(TAU * 240 * u) * Math.exp(-u * 38 * short);
    let c = 0; for (let j = 0; j < 3; j++) c += Math.sin(TAU * cl[j] * u + j) * Math.exp(-u * (70 + 25 * j) * short);
    v += 0.22 * ca * c * Math.min(1, u / 0.0008);
    add(X, i0 + k, v * amp);
  }
}

// ================= MUSIC (96 BPM, D minor, soft) =================
const BEAT = 60 / 96, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3']], ROOT = ['D2', 'Bb1', 'F1', 'C2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F3', 'A3', 'D4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.034);
  bass(M, t0, n(ROOT[b % 4]), 0.04, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.014, 0.45); }
}
pad(M, DUR - 3.0, DUR - 0.3, [n('D3'), n('F3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= REAL-SPEED HUM (firing frequency = crank °/s ÷ 120) =================
const ENG = [1, 0.7, 0.5, 0.32, 0.2, 0.12, 0.07];
const fFire = (t) => K.rate(t) / 120;
// scene 1: 70 Hz, a bit of roughness at the firing rate (amplitude ripple)
tone(0, S[1] + 0.2, () => 70, (t) => 0.03 * Math.min(1, t / 0.4) * (1 - seg(t, S[1] - 0.3, S[1] + 0.1)) * (1 + 0.15 * Math.sin(TAU * 11.7 * t)), ENG);
// scene 8: hum rises with the speed-up and takes over from the knocks; softer under the end card
tone(S[7], DUR, fFire, (t) => 0.034 * seg(fFire(t), 10, 45) * (1 - 0.45 * seg(t, T.card8, T.card8 + 1.5)) * (1 + 0.12 * Math.sin(TAU * 11.7 * t)), ENG);

// ================= EVENTS =================
const PN = ['A4', 'D5', 'F5'];                       // pair notes 1–6, 2–5, 3–4
for (const [t, kind, c, fr] of K.EVENTS) {
  const sc = K.scene(t);
  if (kind === 'fire') {
    let on = false;
    if (sc === 2) on = c === 1;
    if (sc === 5 || sc === 6 || sc === 7) on = true;
    if (sc === 8 && t < T.back8[1] + 0.3) on = true;
    if (!on) continue;
    const short = Math.max(1, fr / 6), amp = (sc === 2 ? 0.26 : sc === 6 ? 0.16 : 0.2) * clamp(1.3 - fr / 40, 0.12, 1) * (sc === 8 ? 1 - seg(t, T.back8[0], T.back8[1] + 0.3) : 1);
    knock(t, amp, short);
    if (fr < 4) pluck(X, t + 0.005, n(['D3', 'F3', 'A3', 'C4', 'A3', 'F3'][c - 1]) * 2, 0.012, 0.3);
  }
  if (kind === 'tdc' && (sc === 3 || sc === 4)) {
    let a = 0.016;
    if (sc === 4) { const P = T.pair4; let hi = -1; for (let i = 0; i < 3; i++) if (t >= P[i] && t < P[i + 1]) hi = i; a = hi < 0 ? 0.016 : hi === c ? 0.03 : 0.008; }
    pluck(X, t, n(PN[c]), a, 0.35); click(t, 1200, 0.01, 0.8);
  }
  if ((kind === 'ivo' || kind === 'evo') && sc === 7 && t > S[6] + 0.6) click(t, kind === 'ivo' ? 2600 : 1900, 0.03, 0.9);
}
// scene 2: soft breath of the intake (rising sine) and the exhaust (falling sine), pitched
{ const tI = T.th2, tE = K.EVENTS.find((e) => e[1] === 'evo' && e[2] === 1 && e[0] > S[1])?.[0];
  glide(tI + 0.05, tI + 1.9, 300, 420, 0.03); if (tE) glide(tE, tE + 2.2, 380, 250, 0.025); }

// hero numbers + cuts
const HERO = [T.hero1, T.hero2, T.hero3, T.hero4, T.hero5, T.hero6, T.hero7, T.hero8];
HERO.forEach((t, i) => { pluck(X, t, n(['D5', 'F5', 'A5', 'D5', 'F5', 'A5', 'D5', 'A5'][i]), 0.03, 0.7); pluck(X, t + 0.03, n('A4'), 0.018, 0.6); });
for (let k = 0; k < 3; k++) pluck(X, T.card8 + 0.6 + k * 0.3, n(['D5', 'F5', 'A5'][k]), 0.03, 0.8);
pluck(X, T.hold[0] + 0.4, n('C5'), 0.025, 0.8);   // the hold on "1 nổ — 6 đang nạp"
for (const t of S.slice(1, 8)) glide(t - 0.3, t + 0.25, 440, 880, 0.02);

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
