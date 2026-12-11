// Sound for "Bộ chế hoà khí" (no narration). Deterministic (seeded), driven by che-time.js (same clock as the picture).
//   bed: soft music in C major, 92 BPM (same family as the fuel-injection video), all the way through (no silence > 1 s).
//   engine (scenes 1, 7, 8): one low pitched thump per firing from the shared crank angle (idle 1.400 v/ph = 11,7 firings/s →
//     the idle "putter"), plus a firing-frequency tone with harmonics that follows the rpm (throttle blip 1.400 → 3.100 v/ph in
//     scene 1; 3.000 v/ph = 25 firings/s in scenes 7–8). Each firing also has a very short band-limited exhaust "pop" (≤ 40 ms,
//     seeded noise, HYPERFRAMES §4 exception: the characteristic sound of the bike, only on its events).
//   venturi (scenes 2–6): a soft pitched whistle, pitch rises with the air speed (no hiss).
//   fuel: rising glissando when petrol climbs the needle jet; sparse high "tinks" while it breaks into mist.
//   float bowl: low "bloop" when the needle valve opens and fuel runs in, a "tích" when the needle seats.
//   slide: mechanical "cạch" when it starts to lift; three-band motif C–E–G. Hero chimes, label plucks, pitched swishes, end chord.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../che-time.js', import.meta.url), 'utf8'));
const K = globalThis.CH, T = K.T, S = K.S, DUR = K.DUR;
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
function thump(t, f, amp, dec = 12) { const i0 = Math.round(t * SR), L = Math.round(0.5 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.3 * Math.min(1, u * 4)) / SR; add(X, i0 + k, (Math.sin(ph) + 0.35 * Math.sin(2 * ph) + 0.15 * Math.sin(3 * ph)) * Math.exp(-u * dec) * Math.min(1, u / 0.002) * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function biquad(type, f, q = 0.707) { const w = TAU * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q); let b0, b1, b2; if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; } else if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } else { b0 = al; b1 = 0; b2 = -al; } const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
const scA = (t, a, b, fi = 0.3, fo = 0.3) => seg(t, a, a + fi) * (1 - seg(t, b - fo, b));

// ================= MUSIC (92 BPM, C major, soft) =================
const BEAT = 60 / 92, BAR = BEAT * 4;
const PROG = [['C3', 'E3', 'G3'], ['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['G2', 'B2', 'D3']], ROOT = ['C2', 'A1', 'F1', 'G1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['C3', 'E3', 'G3', 'C4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.03);
  bass(M, t0, n(ROOT[b % 4]), 0.042, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.012, 0.45); }
}
pad(M, DUR - 5.0, DUR - 0.3, [n('C3'), n('E3'), n('G3'), n('C4')], 0.045, 0.5, 0.3);

// ================= ENGINE =================
const engLevel = (t) => { const sc = K.scene(t); if (sc === 1) return scA(t, 0, S[1], 0.2, 0.35); if (sc === 7) return 0.8 * scA(t, S[6], S[7]); if (sc === 8) return scA(t, S[7], DUR, 0.3, 1.2) * (1 - 0.55 * seg(t, T.card8 - 0.3, T.card8 + 0.6)); return 0; };
{
  const r = rng(1107), bp = biquad('bp', 520, 1.4);
  for (const t of K.FIRES) {
    const lv = engLevel(t); if (lv < 0.01) continue;
    const real = K.wDraw(t) > 2400 || K.scene(t) !== 7;
    const amp = (real ? 0.05 : 0.09) * lv * (K.scene(t) === 1 ? 1 : 0.8);
    thump(t, real ? 62 : 55, amp, real ? 22 : 9);
    // short exhaust pop (≤ 40 ms, band-limited)
    const i0 = Math.round(t * SR), L = Math.round(0.04 * SR);
    for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, bp(r() * 2 - 1) * Math.exp(-u * 90) * Math.min(1, u / 0.002) * amp * 0.9); }
  }
}
// firing-frequency tone (rpm/120) with harmonics, only where the engine runs at real speed
const realEng = (t) => { const sc = K.scene(t); if (sc === 1 || sc === 8) return 1; if (sc === 7) return seg(K.wDraw(t), 2400, 18000); return 0; };
tone(0, DUR, (t) => K.rpm(t) / 120, (t) => 0.011 * engLevel(t) * realEng(t), [0.2, 0.6, 1, 0.8, 0.6, 0.45, 0.3, 0.2, 0.12]);
// throttle blips (scene 1 twist, scene 8 ride-off): a quick rising growl
swell(T.blip1, T.blip1 + 1.4, 90, 190, 0.04);
swell(T.go8, T.go8 + 1.3, 100, 180, 0.035);

// ================= VENTURI whistle (pitched, rises with air speed) =================
const ventA = (t) => { const sc = K.scene(t); if (sc >= 2 && sc <= 6) return scA(t, S[1], S[6], 0.6, 0.4) * (sc === 4 ? 0.5 : 1); return 0; };
tone(S[1], S[6], (t) => 330 + 260 * K.flow(t), (t) => 0.006 * ventA(t) * K.flow(t), [1, 0.3, 0.12]);

// ================= FUEL: rising glide, mist tinks =================
{
  const r = rng(4242);
  for (let t = T.mist3; t < S[6]; t += 0.09 + 0.18 * r()) {
    const m = K.mist(t); if (m < 0.05 || r() > 0.55 * m + 0.2) continue;
    pluck(X, t, 2200 + 1200 * r(), 0.006 * m, 0.08);
  }
}

// ================= EVENTS =================
const BANDN = ['C5', 'E5', 'G5'];
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'hero') { pluck(X, t, n('C5'), 0.028, 0.7); pluck(X, t + 0.04, n('G5'), 0.024, 0.8); }
  if (kind === 'label') pluck(X, t, n('A5'), 0.008, 0.3);
  if (kind === 'twist') { click(t, 1100, 0.05); glide(t, t + 0.6, 500, 900, 0.02); }
  if (kind === 'rise') swell(t, t + 0.9, 400, 900, 0.03);
  if (kind === 'mist') { for (let k = 0; k < 4; k++) pluck(X, t + k * 0.06, 2600 + k * 300, 0.012, 0.1); }
  if (kind === 'open') swell(t, t + 0.6, 220, 330, 0.03);
  if (kind === 'tick') { click(t, 1500, 0.07, 1); thump(t, 160, 0.02, 30); }
  if (kind === 'slide') { click(t, 900, 0.06); thump(t, 120, 0.03, 26); }
  if (kind === 'band') { pluck(X, t, n(BANDN[v]), 0.035, 0.6); }
  if (kind === 'card') { }
}
for (const t of S.slice(1, 8)) glide(t - 0.25, t + 0.3, 600, 1200, 0.016);   // pitched swish at every cut
glide(T.card8 - 0.3, T.card8 + 0.3, 600, 1200, 0.016);
for (let k = 0; k < 3; k++) pluck(X, T.card8 + 0.2 + k * 0.3, n(['C4', 'E4', 'G4'][k]), 0.025, 0.8);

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
