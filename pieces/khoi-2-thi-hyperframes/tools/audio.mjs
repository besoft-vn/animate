// Sound for "Vì sao xe 2 thì ra khói thơm?" (no narration). Deterministic, driven by khoi-time.js (same clock as the picture).
//   bed: soft music in E minor, 96 BPM (as in "Động cơ hai thì"), all the way through (no silence > 1 s).
//   engine at real speed: harmonic series on the firing frequency (2-stroke: one firing per revolution → rpm/60 Hz; 7.500 v/ph = 125 Hz).
//   Real, characteristic sounds (house rule §4 exception), short and only at their events:
//     · scene 1 idle "ring-ding-ding" (≤ 1 s): uneven idle firing (25 Hz) + band-limited metallic ring partials of the pipe;
//     · scene 1 launch: rev glide 25 → 125 Hz; scene 7: the bike passes at 7.500 v/ph with a Doppler drop in pitch (≈1,2 s).
//   slowed scenes: reed tick + low crankcase "whoomp" at each transfer opening (2), oil-drop "plink" per pump stroke (3),
//   rising glide while the oil film spreads (4), spark "tách" + low "bùm" + a dull detuned tone for the half-burnt oil (5),
//   falling whistle when the fresh charge escapes through the exhaust port (6), soft pad + high sparkle tones for the scattered blue light (7).
//   Hero chimes, label plucks, pitched swish at cuts, final chord. No noise layers.
// usage: node tools/audio.mjs → audio-raw.wav, then normalise (README): ffmpeg -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../khoi-time.js', import.meta.url), 'utf8'));
const K = globalThis.KH, T = K.T, S = K.S, DUR = K.DUR, ENG = K.ENG;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), X = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, shape = 'fall') { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; const e = shape === 'fall' ? Math.sin(Math.PI * Math.min(1, u * 3) / 2) * (1 - u) ** 1.2 : Math.sin(Math.PI * u) ** 1.3; add(X, i0 + k, (Math.sin(ph) + 0.25 * Math.sin(2 * ph)) * e * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.06 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 900 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1400 / dec)) * amp); } }
function boom(t, amp, f0 = 46) { const i0 = Math.round(t * SR), L = Math.round(0.9 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, f = f0 + 70 * Math.exp(-u * 9); ph += TAU * f / SR; add(X, i0 + k, (Math.sin(ph) + 0.45 * Math.sin(2 * ph + 0.5) + 0.2 * Math.sin(3 * ph)) * Math.exp(-u * 4.2) * Math.min(1, u / 0.006) * amp); } }
function plink(t, f, amp) { const i0 = Math.round(t * SR), L = Math.round(0.3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, ff = f * (1 + 0.25 * Math.exp(-u * 60)); add(X, i0 + k, Math.sin(TAU * ff * u) * Math.exp(-u / 0.08) * Math.min(1, u / 0.002) * amp); } }
function tri(t, f, amp, dec = 0.25) { const i0 = Math.round(t * SR), L = Math.round(dec * 4 * SR); for (let k = 0; k < L; k++) { const u = k / SR, ph = (f * u) % 1, v = 4 * Math.abs(ph - 0.5) - 1; add(X, i0 + k, v * Math.exp(-u / dec) * Math.min(1, u / 0.01) * amp); } }
// harmonic engine note with a frequency function (Hz) and an amplitude function
function engine(t0, t1, fF, aF, harm = 8) {
  const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)), ph = new Float64Array(harm + 1);
  for (let i = i0; i < i1; i++) {
    const t = i / SR, f = fF(t), a = aF(t);
    for (let h = 1; h <= harm; h++) ph[h] += TAU * f * h / SR;
    if (a < 1e-5) continue;
    let v = 0; for (let h = 1; h <= harm; h++) { const fh = f * h; if (fh > 4000) break; v += Math.sin(ph[h] + h * 0.7) / Math.pow(h, 0.9) * (h === 2 ? 0.8 : 1) * (fh > 1500 ? 0.5 : 1); }
    X[i] += v * a;
  }
}

// ================= MUSIC (96 BPM, E minor, soft) =================
const BEAT = 60 / 96, BAR = BEAT * 4;
const PROG = [['E3', 'G3', 'B3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3'], ['D3', 'F#3', 'A3']], ROOT = ['E2', 'C2', 'G1', 'D2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['E3', 'G3', 'B3', 'E4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.032);
  bass(M, t0, n(ROOT[b % 4]), 0.05, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.016, 0.45); }
}
pad(M, DUR - 4.5, DUR - 0.3, [n('E3'), n('G3'), n('B3'), n('E4')], 0.04, 0.6, 0.3);

// ================= SCENE 1: idle "ring-ding-ding", rev, ride away (camera follows → constant level) =================
const fire = (t) => K.SPEED(t) / 360;
// continuous engine note while the firing frequency is high enough (scene 1 after the launch, the transition into the section)
engine(T.go1 - 0.1, S[1] + 1.6, fire, (t) => 0.05 * seg(t, T.go1 - 0.1, T.go1 + 0.15) * clamp((fire(t) - 14) / 12) * (1 - 0.5 * seg(t, T.zoom1, S[1])) * (1 - seg(t, S[1], S[1] + 1.4)));
// idle 0,15–1,15 s: uneven firing (every 2nd/3rd stroke weak = 4-stroking) with the pipe's metallic ring partials
{
  const t0 = 0.15, t1 = 1.15, f = fire(0.5), PAT = [1, 0.25, 0.85, 0.2, 0.3, 0.95, 0.2, 0.7];
  for (let k = 0; ; k++) {
    const t = t0 + k / f; if (t > t1) break;
    const a = PAT[k % PAT.length] * Math.min(1, (t1 - t) / 0.25) * Math.min(1, (t - t0) / 0.05);
    const i0 = Math.round(t * SR), L = Math.round(0.07 * SR);
    for (let j = 0; j < L; j++) { const u = j / SR; add(X, i0 + j, a * (0.09 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 45) + 0.035 * Math.sin(TAU * 1180 * u) * Math.exp(-u * 70) + 0.025 * Math.sin(TAU * 1730 * u + 1) * Math.exp(-u * 90) + 0.015 * Math.sin(TAU * 2460 * u + 2) * Math.exp(-u * 120))); }
  }
}
// ================= SCENE 7: the bike passes at 7.500 v/ph (Doppler, distance 6 m) =================
{
  const D0 = 6, C = 343;
  // listener rides with the camera: steady while tracking, Doppler drop as the camera stops and the bike rides away
  const rx = (t) => K.x7(t) - K.cam7(t), rv = (t) => K.V7 - K.vcam7(t);
  engine(S[6], S[6] + 3.8, (t) => { const x = rx(t), r = Math.hypot(x, D0); return fire(t) * C / (C + rv(t) * x / r); },
    (t) => { const x = rx(t), r = Math.hypot(x, D0); return 0.07 * (D0 / r) ** 1.3 * seg(t, S[6], S[6] + 0.3) * (1 - seg(t, S[6] + 3.0, S[6] + 3.8)); });
  // a short "ring-ding" as it disappears (≤ 0,7 s)
  for (let k = 0; k < 3; k++) plink(T.pass7 + 0.75 + k * 0.17, [1180, 1730, 1180][k], 0.03 * (1 - k * 0.25));
}

// ================= SLOWED SECTION (scenes 2–6): events from the crank angle =================
{
  const dt = 1 / 8000; let p = K.PHI(S[1]);
  const cross = (a, b, ang) => Math.floor((b - ang) / 360) !== Math.floor((a - ang) / 360);
  const PHI_OIL = K.PHI(T.oilOn);
  for (let t = S[1] + dt; t < S[6]; t += dt) {
    const q = K.PHI(t), f = fire(t), sc = K.scene(t);
    if (f < 3) {
      const k = Math.min(1, (3 - f) / 1.5);
      const cyl = sc >= 5 ? 1 : 0.35;                                // the cylinder is dimmed (not the focus) in scenes 2–4
      if (cross(p, q, ENG.SPARK)) { click(t, 4200, 0.12 * k * cyl); boom(t + 0.02, 0.32 * k * cyl); }
      if (cross(p, q, ENG.reedA)) { click(t, 1600, 0.045 * k); click(t + 0.03, 1900, 0.03 * k); }
      if (cross(p, q, ENG.TO) && sc <= 4) { const i0 = Math.round(t * SR), L = Math.round(0.5 * SR); let ph = 0; for (let j = 0; j < L; j++) { const u = j / SR; ph += TAU * (70 + 40 * Math.exp(-u * 8)) / SR; add(X, i0 + j, Math.sin(ph) * Math.exp(-u * 6) * Math.min(1, u / 0.03) * 0.09 * k); } }
      // oil drop lands in the stream (scenes 3–4): crank angle 242° of each rev after the pump starts
      if (cross(p, q, 242) && q >= PHI_OIL - 40 && sc >= 3 && sc <= 4) plink(t, 1350 + 120 * Math.sin(q * 0.01), 0.06 * (sc === 3 ? 1 : 0.6));
      if (cross(p, q, ENG.EO) && sc >= 5) glide(t, t + 0.35, 420, 150, 0.06);
    }
    p = q;
  }
}
// scene 2: ghost pool appears, gets sucked up (rising glide)
pluck(X, T.pool2, n('B4'), 0.02, 0.6);
glide(T.suck2[0], T.suck2[1], 260, 780, 0.035, 'swell');
// scene 4: the film spreads (rising sine glide) + soft shimmer pings
glide(T.film4[0], T.film4[1], 300, 600, 0.03, 'swell');
for (let k = 0; k < 8; k++) tri(T.film4[0] + 0.5 + k * 0.62, n(['E6', 'G6', 'B6', 'E6', 'F#6', 'B6', 'G6', 'E7'][k]), 0.01, 0.18);
// scene 5: dull detuned tone when the half-burnt oil is shown
{ const t0 = T.lb5a - 0.1; for (const [f, a] of [[196, 0.03], [203, 0.02]]) { const i0 = Math.round(t0 * SR), L = Math.round(1.4 * SR); for (let j = 0; j < L; j++) { const u = j / SR; add(X, i0 + j, Math.sin(TAU * f * u) * Math.sin(Math.PI * u / 1.4) * a); } } }
// scene 6: falling whistle while the fresh charge escapes (both scavenging windows)
glide(41.4, 44.4, 900, 500, 0.045); glide(45.9, 47.3, 900, 500, 0.04);
// scene 7: magnifier — pad + quiet high sparkle tones (seeded, deterministic)
pad(X, T.mag7, T.smell7 + 0.5, [n('B3'), n('E4'), n('G4')], 0.02, 0.8, 1.0);
{ let a = 12345; const r = () => { a = (a * 1103515245 + 12345) >>> 0; return a / 4294967296; }; for (let t = T.mag7 + 0.3; t < T.smell7; t += 0.23 + r() * 0.2) tri(t, 2000 + r() * 1000, 0.006, 0.12); }
// smell beat: warm major pad + slow rising 'sniff' glides as the curls reach the nose
pad(X, T.smell7, T.card7 + 0.4, [n('C4'), n('E4'), n('G4'), n('B4')], 0.02, 0.7, 0.8);
for (let k = 0; k < 3; k++) glide(T.smell7 + 0.9 + k * 1.2, T.smell7 + 1.6 + k * 1.2, 520, 880, 0.016, 'swell');

// ================= EVENTS: hero chimes, label plucks =================
for (const [t, kind] of K.EVENTS) {
  if (kind === 'hero') { pluck(X, t, n('E5'), 0.026, 0.7); pluck(X, t + 0.04, n('B5'), 0.022, 0.8); }
  if (kind === 'label') pluck(X, t, n('B5'), 0.008, 0.3);
}
for (const t of [S[1], S[2], S[3], S[4], S[5], S[6]]) glide(t - 0.25, t + 0.3, 600, 1200, 0.014, 'swell');   // pitched swish at every scene change
for (let k = 0; k < 3; k++) pluck(X, T.card7 + k * 0.3, n(['E4', 'G4', 'B4'][k]), 0.022, 0.8);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const t = i / SR, fade = Math.min(1, t / 0.05) * Math.min(1, (DUR - t) / 0.8), dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = (m * 0.9 + mr * 0.1 + X[i]) * fade; out[2 * i + 1] = (mr * 0.9 + m * 0.1 + X[i]) * fade; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3));
