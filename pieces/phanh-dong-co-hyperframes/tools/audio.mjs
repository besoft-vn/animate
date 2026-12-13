// Sound for "Phanh động cơ xe tải". Deterministic (seeded), driven by pd-time.js (same clock as the picture),
// with the LOCKED narration voice/voice.wav on top.
//   bed: quiet pitched music (A minor → C major at the end, 84 BPM: pads, bass, plucks) all the way, ducked ≈ −5 dB under the voice.
//   events (short, tied to what happens on screen — HYPERFRAMES §4):
//     engine drone (pitched, ∝ firing frequency) in the truck/cab scenes; brake squeal when the pedal goes down; rising tone as the
//     drum heats; low creak when it expands; injector "tick"; pitched rising tone while the piston compresses, falling "spring" glide;
//     rocker "tick"; the compression-release POP (real characteristic sound: band-limited burst + low thump, ≤ 0,15 s), sparse in slow
//     motion, as a rapid rasp at real speed (6 cylinders up to 95 /s) and in the cab / descent scenes, kept under the voice;
//     short air hiss when the exhaust-brake flap shuts and when the air brake releases; gear clunk; switch click; hero chimes; end arpeggio.
// usage: node tools/audio.mjs → audio-raw.wav (peak 0,89); then loudness to −15 LUFS (see README).
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../pd-time.js', import.meta.url), 'utf8'));
const K = globalThis.PD, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), X = new Float32Array(N), V = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));

// ---------------- narration ----------------
{
  const b = fs.readFileSync(new URL('../voice/voice.wav', import.meta.url));
  let o = 12, ch = 1, bits = 16, sr = 48000;
  while (o < b.length - 8) { const id = b.toString('ascii', o, o + 4), sz = b.readUInt32LE(o + 4); if (id === 'fmt ') { ch = b.readUInt16LE(o + 10); sr = b.readUInt32LE(o + 12); bits = b.readUInt16LE(o + 22); } if (id === 'data') { o += 8; const ns = Math.min(N, Math.floor(sz / (2 * ch))); for (let i = 0; i < ns; i++) V[i] = b.readInt16LE(o + i * 2 * ch) / 32768; break; } o += 8 + sz + (sz & 1); }
  if (sr !== SR || bits !== 16) throw new Error('voice.wav must be 48 kHz 16-bit');
}

function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bell(t, f, amp, dec = 1.0) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.5) * Math.min(1, u / 0.003); add(X, i0 + k, (Math.sin(TAU * f * u) + 0.35 * Math.sin(TAU * 2.76 * f * u) * Math.exp(-u * 4) + 0.15 * Math.sin(TAU * 5.4 * f * u) * Math.exp(-u * 9)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, B = X) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(B, i0 + k, (Math.sin(ph) + 0.25 * Math.sin(2 * ph)) * Math.sin(Math.PI * Math.min(1, u * 3) / 2) * (1 - u) ** 1.2 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.08 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(X, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(t, f, amp, dec = 12) { const i0 = Math.round(t * SR), L = Math.round(0.5 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.3 * Math.min(1, u * 4)) / SR; add(X, i0 + k, (Math.sin(ph) + 0.35 * Math.sin(2 * ph)) * Math.exp(-u * dec) * Math.min(1, u / 0.002) * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-6) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function biquad(type, f, q = 0.707) { const w = TAU * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q); let b0, b1, b2; if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; } else if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } else { b0 = al; b1 = 0; b2 = -al; } const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
const r1 = rng(2026);
// band-limited air hiss (≤ 0,8 s, fast attack, decaying) — the characteristic air sound, §4 exception
function hiss(t, dur, amp, fc = 3000) { const bp = biquad('bp', fc, 1.1), hp = biquad('hp', 1200), i0 = Math.round(t * SR), L = Math.round(dur * SR); for (let k = 0; k < L; k++) { const u = k / L; add(X, i0 + k, bp(hp(r1() * 2 - 1)) * Math.min(1, u * 25) * (1 - u) ** 2 * amp); } }
// compression-release pop ("bành"): short band-passed burst (≈ 0,5–1,5 kHz) + low thump, fast attack, ≈ 30–90 ms decay
function pop(t, amp, dec = 0.035, fc = 800) {
  const bp = biquad('bp', fc, 0.9), lp = biquad('lp', 2500), i0 = Math.round(t * SR), L = Math.round(dec * 5 * SR); let ph = 0;
  for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec) * Math.min(1, u / 0.0008); ph += TAU * (95 - 40 * Math.min(1, u * 15)) / SR; add(X, i0 + k, (lp(bp(r1() * 2 - 1)) * 2.2 + 0.7 * Math.sin(ph) * Math.exp(-u / (dec * 1.6))) * e * amp); }
}

// ================= MUSIC (84 BPM, A minor, soft; C major at the end) =================
const BEAT = 60 / 84, BAR = BEAT * 4;
const PROG = [['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3']], ROOT = ['A1', 'F1', 'C2', 'G1'];
const ENDT = T.moral;
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR; if (t0 >= ENDT - 0.2) break;
  const ch = PROG[b % 4], t1 = Math.min(ENDT, t0 + BAR);
  pad(M, t0, t1, ch.map(n), 0.03, 0.8, 1.0);
  bass(M, t0, n(ROOT[b % 4]), 0.04, 1.4);
  for (let k = 0; k < 8; k++) { const t = t0 + k * BEAT / 2; if (t > ENDT - 0.1) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k % 4]) * 4, k % 2 ? 0.006 : 0.010, 0.35); }
}
pad(M, ENDT, DUR - 0.5, [n('C3'), n('E3'), n('G3'), n('C4')], 0.04, 0.4, 0.5);
for (let k = 0; k < 4; k++) pluck(M, ENDT + k * 0.16, n(['C5', 'E5', 'G5', 'C6'][k]), 0.02, 0.8);

// ================= MACHINE SOUNDS =================
const chapAt = (t) => K.chap(t), idAt = (t) => K.sid(t);
// diesel drone in the truck scenes (firing frequency of ≈ 1.500 v/ph = 75 Hz, soft)
tone(0, DUR - 0.4, () => 75, (t) => (chapAt(t) === 'truck' ? 0.006 : 0) * Math.min(1, t / 0.5), [0.6, 1, 0.5, 0.25, 0.1]);
// cab: engine tone follows the tachometer (firing frequency rpm / 20)
tone(K.SS('gear'), K.SE('gear'), (t) => K.rpm(t) / 20, (t) => 0.008 * seg(t, K.SS('gear'), K.SS('gear') + 0.3) * (1 - seg(t, K.SE('gear') - 0.2, K.SE('gear'))), [0.5, 1, 0.5, 0.25]);
// drum heating: soft rising tone (time-lapse) while the drum goes hot; quieter as the brake fades
tone(T.pedal, K.SE('drum'), (t) => 160 + 1.3 * K.drumTemp(t), (t) => 0.005 * seg(t, T.pedal, T.pedal + 0.5) * (1 - seg(t, K.SE('drum') - 0.4, K.SE('drum'))) * (t > T.weak ? 0.6 : 1), [1, 0.3]);
// pump: pitched tone ∝ the squeezed air while the hose is blocked (press / back / even / lift)
tone(K.SS('press'), K.SS('lost'), (t) => 150 + 300 * K.eP(K.sPump(t)), (t) => (K.fingerB(t) > 0.5 ? 0.007 * Math.max(0, K.eP(K.sPump(t))) : 0), [1, 0.4, 0.15]);
// one cylinder: pitched tone ∝ pressure while it compresses (the "pump" effort), quiet
tone(K.SS('drive'), K.SE('pop'), (t) => 150 + 260 * K.meter1(K.theta1(t)), (t) => { const th = K.theta1(t), on = (th > -180 && th < 0) || (th > 540 && th < 706.9); return on ? 0.006 * Math.max(0.2, K.meter1(th)) : 0; }, [1, 0.4, 0.15]);

// ================= EVENTS =================
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'hero') { bell(t, n('E6'), 0.018, 0.7); bell(t + 0.05, n('B6'), 0.01, 0.6); }
  if (kind === 'squeal') tone(t, t + 0.9, (tt) => 2150 + 25 * Math.sin(TAU * 7 * tt), (tt) => 0.006 * Math.sin(Math.PI * seg(tt, t, t + 0.9)), [1, 0.15]);
  if (kind === 'creak') glide(t, t + 0.9, 190, 120, 0.03);
  if (kind === 'reveal') { bell(t, n('A5'), 0.02, 0.8); bell(t + 0.12, n('E6'), 0.016, 0.8); }
  if (kind === 'tick') click(t, [1700, 2200, 1300][v], 0.06);
  if (kind === 'hiss') { if (v === 2) hiss(t, 1.6, 0.11, 3200); else hiss(t, 0.55, 0.05, 2600); }
  if (kind === 'blow') hiss(t, 0.9, 0.05, 900);
  if (kind === 'whoosh') hiss(t, 1.1, 0.035, 1500);
  if (kind === 'slow') glide(t, t + 1.4, 320, 110, 0.03);
  if (kind === 'squeak') tone(t, t + 0.22, (tt) => 1900 + 2600 * seg(tt, t, t + 0.22), (tt) => 0.005 * Math.sin(Math.PI * seg(tt, t, t + 0.22)), [1, 0.3]);
  if (kind === 'clunk') { thump(t, 85, 0.07, 18); click(t + 0.01, 2400, 0.04, 1.5); click(t + 0.05, 1800, 0.03, 1.2); }
  if (kind === 'click') { click(t, 1500, 0.07); thump(t, 140, 0.03, 30); }
  if (kind === 'end') for (let k = 0; k < 5; k++) bell(t + k * 0.11, n(['C5', 'E5', 'G5', 'C6', 'E6'][k]), 0.018, 0.8);
  if (kind === 'pop') { pop(t, 0.5, 0.09, 700); hiss(t + 0.03, 0.45, 0.04, 2200); }
  if (kind === 'pop6') { const r = K.rate6(t), a = 0.36 * Math.pow(240 / r, 0.42); pop(t, Math.max(0.06, a), r > 3000 ? 0.012 : 0.03, 750 + 90 * (v % 3)); }
}
// air gives the handle back (pump, slow motion) and the piston back (normal): falling pitched glides
glide(T.let + 0.3, T.bounce + 0.9, 460, 170, 0.028);
glide(T.evenRet - 0.05, T.evenRet + 0.5, 430, 200, 0.02);
glide(T.pushDown - 0.2, T.pushDown + 1.6, 420, 150, 0.03);
// engine brake on in the cab (after the switch): pops at the firing frequency, very soft, under the voice
for (let t = T.sw + 0.35; t < K.SE('gear') - 0.1; ) { pop(t, 0.05, 0.012, 700); t += 20 / K.rpm(t); }
// the descent: steady engine-brake rasp ≈ 1.700 v/ph (85 /s), fading out on the end card
for (let t = K.SS('moral') + 0.2; t < T.moral + 2.5; t += 1 / 85) pop(t, 0.055 * (1 - seg(t, T.moral, T.moral + 2.5)), 0.011, 680 + 60 * Math.sin(t * 3));
for (const t of K.CUTS) glide(t - 0.2, t + 0.25, 600, 1100, 0.008);

// ================= MIX: voice on top, music ducked under it =================
const env = new Float32Array(N); { let e = 0; const ka = 1 - Math.exp(-1 / (0.03 * SR)), kr = 1 - Math.exp(-1 / (0.3 * SR)); for (let i = 0; i < N; i++) { const a = Math.abs(V[i]); e += (a - e) * (a > e ? ka : kr); env[i] = e; } }
const rms = (B, mask) => { let s = 0, c = 0; for (let i = 0; i < N; i += 4) if (!mask || mask(i)) { s += B[i] * B[i]; c++; } return Math.sqrt(s / Math.max(1, c)); };
const vR = rms(V, (i) => env[i] > 0.02), mR = rms(M);
const gM = (vR * Math.pow(10, -19 / 20)) / mR;
let xPk = 0; for (const v of X) xPk = Math.max(xPk, Math.abs(v));
let vPk = 0; for (const v of V) vPk = Math.max(vPk, Math.abs(v));
const gX = (0.35 * vPk) / xPk;
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) {
  const t = i / SR, duck = 1 - 0.44 * clamp(env[i] / 0.05), xduck = 1 - 0.3 * clamp(env[i] / 0.05), fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8);
  const dd = Math.round(0.011 * SR), m = M[i] * gM * duck, mr = (i > dd ? M[i - dd] : 0) * gM * duck, x = X[i] * gX * xduck, v = V[i];
  out[2 * i] = (v + m * 0.9 + mr * 0.1 + x) * fade; out[2 * i + 1] = (v + mr * 0.9 + m * 0.1 + x) * fade;
}
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3), 'music gain', gM.toFixed(3), 'events gain', gX.toFixed(3));
