// Sound for "Phun xăng điện tử" (no narration). Deterministic (seeded), driven by efi-time.js (same clock as the picture).
//   bed: soft music in C major, 92 BPM (same family as the earlier fuel-injection / carburetor videos), all the way through.
//   injector: a short pitched "tích" (decaying sine pair) when the needle lifts and a lower one when it seats — every pulse in the
//     slowed scenes 2–4 (taken from the shared crank angle, so the sound lands on the spray), and the sweeps of scene 3; a soft coil hum
//     while the coil is energised (scene 3). At real idle the ticks come 23 times a second, quieter.
//   engine: firing-frequency tone with harmonics (4 cyl: rpm/30 Hz) in scenes 1, 4 (real-speed end), 8; slow soft thumps per firing
//     in scene 4 while slowed; fuel cut in scene 8 = tone drops and thins out, then comes back.
//   pump (scene 5): pitched hum that spins up when the pump starts.  crank sensor (scene 6): faint tooth whine (36 × rev/s).
//   oxygen loop (scene 7): a soft tone whose pitch follows the mixture (rich higher, lean lower); light "tinks" while the catalyst cleans.
//   events: hero chimes, label plucks, sensor notes C–E–G, bar up/down glides, pitched swish at every cut, end chord.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../efi-time.js', import.meta.url), 'utf8'));
const K = globalThis.EF, T = K.T, S = K.S, DUR = K.DUR;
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
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.06 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * Math.min(1, u / 0.0008) * amp); } }
function thump(t, f, amp, dec = 12) { const i0 = Math.round(t * SR), L = Math.round(0.5 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.3 * Math.min(1, u * 4)) / SR; add(X, i0 + k, (Math.sin(ph) + 0.35 * Math.sin(2 * ph) + 0.15 * Math.sin(3 * ph)) * Math.exp(-u * dec) * Math.min(1, u / 0.002) * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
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

// ================= INJECTOR =================
// slowed scenes 2 and 4: one tick when the needle lifts, a lower one when it seats (from the shared crank angle)
for (const [t, , k, d] of K.INJ) {
  const sc = K.scene(t), rate = K.wDraw(t) / 720 * (sc === 4 ? 4 : 1);   // injections per second heard
  const amp = (sc === 2 ? 0.11 : 0.08) * (rate > 8 ? 0.45 : 1) * (sc === 4 ? scA(t, S[3], S[4]) : 1);
  click(t, 2600 + 120 * k, amp, 1); if (d > 0.03) click(t + d, 1700 + 80 * k, amp * 0.6, 1);
}
// scene 3: each sweep = one injection; coil hum while energised
for (let t0 = T.sweep3; t0 < S[3] - 0.2; t0 += K.SWP) {
  const p = K.pulse3(t0 + 0.001), d = p / K.WIN * K.SWP;
  click(t0, 2600, 0.12); click(t0 + d, 1700, 0.08);
  tone(t0, t0 + d, () => 196, (t) => 0.012 * seg(t, t0, t0 + 0.02) * (1 - seg(t, t0 + d - 0.02, t0 + d)), [1, 0.5, 0.25, 0.12]);
}
// real idle (scenes 5–6): 23 ticks a second (4 injectors × 700/120), quiet
for (const [a, b, lv] of [[T.fill5[1], S[5], 0.022], [S[5] + 0.3, S[6], 0.016]]) {
  const r = 4 * 700 / 120; for (let t = a; t < b; t += 1 / r) click(t, 2600, lv * scA(t, a, b, 0.4, 0.3), 0.8);
}

// ================= ENGINE =================
const engLevel = (t) => {
  const sc = K.scene(t);
  if (sc === 1) return scA(t, 0, S[1], 0.3, 0.35);
  if (sc === 4) return seg(K.wDraw(t), 1500, 4200) * scA(t, S[3], S[4], 0.1, 0.3);
  if (sc === 5 || sc === 6) return 0.25 * scA(t, S[sc - 1], S[sc], 0.4, 0.3);
  if (sc === 8) return scA(t, S[7], DUR, 0.3, 1.2) * (1 - 0.6 * seg(t, T.card8 - 0.3, T.card8 + 0.6)) * (K.cut8(t) ? 0.35 : 1);
  return 0;
};
tone(0, DUR, (t) => K.rpm(t) / 30, (t) => 0.012 * engLevel(t), [0.25, 0.7, 1, 0.8, 0.55, 0.4, 0.28, 0.18, 0.1]);
for (const [t] of K.FIRES) { const w = K.wDraw(t); if (w < 1500) thump(t, 58, 0.06 * scA(t, S[3], S[4], 0.2, 0.3), 9); }
swell(T.acc8[0], T.acc8[0] + 1.6, 90, 200, 0.04);
glide(T.lift8, T.lift8 + 0.9, 240, 110, 0.03);

// ================= PUMP (scene 5) =================
tone(S[4], S[5], (t) => 60 + 70 * seg(t, T.pump5, T.pump5 + 0.6), (t) => 0.02 * scA(t, T.pump5, S[5], 0.5, 0.4), [1, 0.6, 0.35, 0.2, 0.1]);

// ================= SENSORS (scene 6): crank tooth whine =================
tone(S[5], S[6], (t) => 36 * K.rpm(t) / 60, (t) => 0.0035 * scA(t, T.crk6, S[6], 0.4, 0.3), [1, 0.15]);

// ================= OXYGEN LOOP (scene 7) =================
tone(S[6], S[7], (t) => 330 * Math.pow(2, (14.7 - K.afr7(t)) / 2.5), (t) => 0.007 * scA(t, T.pipe7, S[7], 0.5, 0.4), [1, 0.3, 0.1]);
{ const r = rng(7171); for (let t = T.loop7 + 0.6; t < S[7] - 0.3; t += 0.12 + 0.2 * r()) if (K.inBand7(t) && r() < 0.6) pluck(X, t, 2200 + 1200 * r(), 0.007, 0.08); }

// ================= EVENTS =================
const SENN = ['C5', 'E5', 'G5'];
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'hero') { pluck(X, t, n('C5'), 0.028, 0.7); pluck(X, t + 0.04, n('G5'), 0.024, 0.8); }
  if (kind === 'label') pluck(X, t, n('A5'), 0.008, 0.3);
  if (kind === 'sensor') { pluck(X, t, n(SENN[v]), 0.03, 0.6); click(t + 0.3, 1900, 0.03); }
  if (kind === 'bar') glide(t, t + 0.5, v > 0 ? 500 : 900, v > 0 ? 900 : 500, 0.018);
  if (kind === 'loop') { pluck(X, t, n('E5'), 0.025, 0.5); pluck(X, t + 0.12, n('A5'), 0.02, 0.5); }
  if (kind === 'lift') click(t, 1200, 0.05);
  if (kind === 'resume') { click(t, 2600, 0.06); pluck(X, t + 0.05, n('G4'), 0.02, 0.4); }
  if (kind === 'xray') swell(t, t + 1.2, 300, 600, 0.02);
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
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3), 'inj events', K.INJ.length, 'fires', K.FIRES.length);
