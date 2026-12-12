// Sound for "Bạn là nhà phát minh" (car A/C, name hidden until the last line). Deterministic (seeded), driven by dh-time.js
// (same clock as the picture), WITH the locked narration voice/voice.wav on top.
//   bed: soft pitched music (D major, 92 BPM: pads, bass, plucks) all the way through, ducked ≈ −5 dB under the voice,
//        un-ducked level ≈ −19 dB and ducked ≈ −24 dB relative to the voice (RMS while speaking).
//   events (short, quiet, pitched — HYPERFRAMES §4): part appears → soft bell pair; clutch → "cạch" (sine click + thump);
//        belt slips off → falling glide; blower / condenser fan start → pitched whirr ramp; compressor → low hum ∝ shaft speed;
//        expansion valve → one short band-limited hiss ≤ 0,8 s (the characteristic sound, §4 exception); ice → tiny pitched ticks;
//        condensate → pitched "tong" at every drop landing (same schedule as the picture); hero numbers → chime; end → arpeggio.
// usage: node tools/audio.mjs → audio-raw.wav (voice + bed + events, peak 0,89), then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../dh-time.js', import.meta.url), 'utf8'));
const K = globalThis.DH, T = K.T, S = K.S, DUR = K.DUR;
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
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function biquad(type, f, q = 0.707) { const w = TAU * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q); let b0, b1, b2; if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; } else if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } else { b0 = al; b1 = 0; b2 = -al; } const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }
function plip(t, f, amp) { const i0 = Math.round(t * SR), L = Math.round(0.25 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, ff = f * (1 + 0.6 * Math.min(1, u / 0.03)); ph += TAU * ff / SR; add(X, i0 + k, (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * Math.exp(-u * 18) * Math.min(1, u / 0.002) * amp); } }

// ================= MUSIC (92 BPM, D major, soft) =================
const BEAT = 60 / 92, BAR = BEAT * 4;
const PROG = [['D3', 'F#3', 'A3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3']], ROOT = ['D2', 'B1', 'G1', 'A1'];
const ENDT = K.T.congrats;
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR; if (t0 >= ENDT - 0.2) break;
  const ch = PROG[b % 4], t1 = Math.min(ENDT, t0 + BAR);
  pad(M, t0, t1, ch.map(n), 0.03, 0.8, 1.0);
  bass(M, t0, n(ROOT[b % 4]), 0.04, 1.4);
  for (let k = 0; k < 8; k++) { const t = t0 + k * BEAT / 2; if (t > ENDT - 0.1) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k % 4]) * 4, k % 2 ? 0.007 : 0.011, 0.35); }
}
// end: bright resolution on the reveal, held to the end
pad(M, ENDT, DUR - 0.6, [n('D3'), n('F#3'), n('A3'), n('D4')], 0.04, 0.4, 0.5);
for (let k = 0; k < 4; k++) pluck(M, ENDT + k * 0.16, n(['D5', 'F#5', 'A5', 'D6'][k]), 0.02, 0.8);
pad(M, T.reveal, DUR - 0.6, [n('A3'), n('D4'), n('F#4')], 0.03, 0.3, 0.5);

// ================= MACHINE SOUNDS =================
// compressor hum while its shaft turns (from the compressor scene on): 2nd–4th harmonics of a low tone, ∝ shaft speed
tone(T.comp, DUR - 0.5, () => 62, (t) => 0.010 * K.run(t) * (K.sid(t) === 'congrats' ? 0.5 : 1), [0.3, 1, 0.6, 0.25]);
// blower and condenser fan: pitched whirr that ramps up when they start, then stays very soft
tone(T.blower - 0.05, DUR - 0.5, (t) => 140 + 90 * seg(t, T.blower, T.blower + 0.6), (t) => (0.010 * seg(t, T.blower, T.blower + 0.3) * (1 - 0.7 * seg(t, T.blower + 1.0, T.blower + 2.0))), [1, 0.35, 0.15]);
tone(T.fan - 0.05, DUR - 0.5, (t) => 110 + 70 * seg(t, T.fan, T.fan + 0.6), (t) => (0.012 * seg(t, T.fan, T.fan + 0.3) * (1 - 0.75 * seg(t, T.fan + 1.0, K.SE('fan')))), [1, 0.4, 0.2]);

// ================= EVENTS =================
const r1 = rng(2026);
function hiss(t, dur, amp) { const bp = biquad('bp', 3200, 1.2), hp = biquad('hp', 1500), i0 = Math.round(t * SR), L = Math.round(dur * SR); for (let k = 0; k < L; k++) { const u = k / L; add(X, i0 + k, bp(hp(r1() * 2 - 1)) * Math.min(1, u * 20) * (1 - u) ** 2 * amp); } }
const PARTN = ['A5', 'B5', 'C#6', 'D6', 'E6', 'F#6', 'A5', 'B5', 'C#6', 'D6', 'E6', 'F#6'];
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'part') { bell(t, n(PARTN[v]), 0.022, 0.6); bell(t + 0.09, n(PARTN[v]) * 1.5, 0.012, 0.5); }
  if (kind === 'click') { click(t, v ? 1500 : 1100, 0.07); thump(t, v ? 140 : 110, 0.035, 30); }
  if (kind === 'belt') { glide(t, t + 0.7, 320, 80, 0.05); thump(t + 0.55, 90, 0.04, 14); }
  if (kind === 'hiss') hiss(t, 0.75, 0.05);
  if (kind === 'crackle') for (let k = 0; k < 9; k++) click(t + k * 0.07 + 0.02 * ((k * 7) % 3), 2600 + 300 * (k % 4), 0.022, 0.5);
  if (kind === 'drip') plip(t, 620 + (Math.round(t * 10) % 3) * 60, 0.05);
  if (kind === 'hero') { bell(t, n('D6'), 0.02, 0.7); bell(t + 0.05, n('A6'), 0.012, 0.6); }
  if (kind === 'tag') pluck(X, t, n('F#5'), 0.016, 0.3);
  if (kind === 'idea') { pluck(X, t, n('A5'), 0.02, 0.4); pluck(X, t + 0.12, n('D6'), 0.02, 0.5); }
  if (kind === 'congrats') for (let k = 0; k < 5; k++) bell(t + k * 0.11, n(['D5', 'F#5', 'A5', 'D6', 'F#6'][k]), 0.022, 0.8);
  if (kind === 'reveal') { bell(t, n('D6'), 0.03, 1.2); bell(t, n('A5'), 0.02, 1.2); }
}
for (const t of S.slice(1, K.NS)) glide(t - 0.2, t + 0.25, 700, 1300, 0.010);   // pitched swish at every cut

// ================= MIX: voice on top, music ducked under it =================
// voice envelope (attack 30 ms, release 300 ms) → duck the music by up to ≈ 5 dB
const env = new Float32Array(N); { let e = 0; const ka = 1 - Math.exp(-1 / (0.03 * SR)), kr = 1 - Math.exp(-1 / (0.3 * SR)); for (let i = 0; i < N; i++) { const a = Math.abs(V[i]); e += (a - e) * (a > e ? ka : kr); env[i] = e; } }
const rms = (B, mask) => { let s = 0, c = 0; for (let i = 0; i < N; i += 4) if (!mask || mask(i)) { s += B[i] * B[i]; c++; } return Math.sqrt(s / Math.max(1, c)); };
const speaking = (i) => env[i] > 0.02;
const vR = rms(V, speaking), mR = rms(M);
const BED_DB = -19, gM = (vR * Math.pow(10, BED_DB / 20)) / mR;
let xPk = 0; for (const v of X) xPk = Math.max(xPk, Math.abs(v));
let vPk = 0; for (const v of V) vPk = Math.max(vPk, Math.abs(v));
const gX = (0.32 * vPk) / xPk;   // loudest event ≈ −10 dB under the voice peak
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) {
  const t = i / SR, duck = 1 - 0.44 * clamp(env[i] / 0.05), fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8);
  const dd = Math.round(0.011 * SR), m = M[i] * gM * duck, mr = (i > dd ? M[i - dd] : 0) * gM * duck, x = X[i] * gX, v = V[i];
  out[2 * i] = (v + m * 0.9 + mr * 0.1 + x) * fade; out[2 * i + 1] = (v + mr * 0.9 + m * 0.1 + x) * fade;
}
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
// stems for level checks (bed = music after ducking + events), same gain
const stem = (f) => { const b2 = Buffer.alloc(44 + N * 2); buf.copy(b2, 0, 0, 44); b2.writeUInt16LE(1, 22); b2.writeUInt32LE(SR * 2, 28); b2.writeUInt16LE(2, 32); b2.writeUInt32LE(36 + N * 2, 4); b2.writeUInt32LE(N * 2, 40); for (let i = 0; i < N; i++) b2.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(f(i) * g * 32767))), 44 + i * 2); return b2; };
fs.writeFileSync(new URL('../stem-voice.wav', import.meta.url), stem((i) => V[i]));
fs.writeFileSync(new URL('../stem-music.wav', import.meta.url), stem((i) => M[i] * gM * (1 - 0.44 * clamp(env[i] / 0.05))));
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3), 'music gain', gM.toFixed(3), 'events gain', gX.toFixed(3));
