// Sound for "Máy gặt đập liên hợp" (narrated, "bạn thử từng cách"). Deterministic (seeded), driven by gd-time.js (same clock
// as the picture), WITH the locked narration voice/voice.wav on top (padded to DUR = 189 s; the end card holds after the voice).
//   bed: soft pitched music (G major, 92 BPM), ducked under the voice; bright chord on the name and on the end card.
//   machine: diesel hum = harmonics of the firing rate (4 xi lanh ≈ 2.700 v/ph → 90 Hz) while the machine runs outside, softer
//     in the cutaway scenes; it winds down when the engine is switched off (safety scene).
//   mechanisms (pitched, on their own phase from gd-time.js): knife clicks, drum spike ticks, sieve knocks, fan whirr, auger whine.
//   events: grain pour (≤ 1 s, band-limited), sickle/flail swishes, wheel squelch, key click, ✕/✓ cues, hero chimes, cut swishes.
// usage: node tools/audio.mjs → audio-raw.wav, then ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../gd-lines.js', import.meta.url), 'utf8'));
vm.runInThisContext(fs.readFileSync(new URL('../gd-time.js', import.meta.url), 'utf8'));
const K = globalThis.GD, T = K.T, S = K.S, DUR = K.DUR;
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

// ================= MUSIC (92 BPM, G major, soft) =================
const BEAT = 60 / 92, BAR = BEAT * 4;
const PROG = [['G2', 'B2', 'D3'], ['E2', 'G2', 'B2'], ['C3', 'E3', 'G3'], ['D3', 'F#3', 'A3']], ROOT = ['G1', 'E1', 'C2', 'D2'];
const ENDT = T.name;
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR; if (t0 >= ENDT - 0.2) break;
  const ch = PROG[b % 4], t1 = Math.min(ENDT, t0 + BAR);
  pad(M, t0, t1, ch.map(n), 0.03, 0.8, 1.0);
  bass(M, t0, n(ROOT[b % 4]), 0.04, 1.4);
  for (let k = 0; k < 8; k++) { const t = t0 + k * BEAT / 2; if (t > ENDT - 0.1) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k % 4]) * 4, k % 2 ? 0.007 : 0.011, 0.35); }
}
pad(M, ENDT, DUR - 0.5, [n('G2'), n('B2'), n('D3'), n('G3')], 0.04, 0.4, 0.5);
for (let k = 0; k < 4; k++) pluck(M, ENDT + k * 0.16, n(['G4', 'B4', 'D5', 'G5'][k]), 0.02, 0.8);
for (let b = 0; ENDT + 2 + b * BEAT < DUR - 1; b++) pluck(M, ENDT + 2 + b * BEAT, n(['G4', 'D5', 'B4', 'D5'][b % 4]), 0.008, 0.5);

// ================= MACHINE =================
const OUTSIDE = new Set(['charge', 'pour', 'unload', 'sink', 'track', 'safe', 'real', 'reveal', 'card']);
const INSIDE = new Set(['drum', 'knock', 'axial', 'mix', 'sieve', 'fan', 'return', 'lift', 'engine', 'belts']);
const BUILD = new Set(['scissor', 'fall', 'reel', 'pile', 'auger']);
const engA = (t) => { const id = K.sid(t); let a = OUTSIDE.has(id) ? 0.05 : INSIDE.has(id) ? 0.022 : BUILD.has(id) ? 0.012 : 0; if (id === 'engine' || id === 'belts') a = 0.04; if (id === 'card') a *= 1 - 0.7 * seg(t, T.cardT, T.cardT + 2); return a * K.run(t); };
// smooth the level so cuts do not click
const EA = new Float32Array(N); { let e = 0; for (let i = 0; i < N; i++) { if (i % 48 === 0) { const tg = engA(i / SR); e += (tg - e) * 0.08; } EA[i] = e; } }
tone(0, DUR - 0.2, (t) => 90 * (0.55 + 0.45 * K.run(t)) * (1 + 0.012 * Math.sin(t * 3.1)), (t) => EA[Math.min(N - 1, Math.round(t * SR))], [0.6, 1, 0.7, 0.5, 0.35, 0.22, 0.12]);
// mechanisms: one sound per crossing of their phase (pitched, quiet)
function crossings(key, mult, t0, t1, fn) { let prev = Math.floor(K.phase(key, t0) * mult); for (let t = t0; t < t1; t += 1 / 400) { const c = Math.floor(K.phase(key, t) * mult); if (c !== prev) { fn(t, c); prev = c; } } }
const sc = (id) => [K.st(id), K.en(id)];
for (const id of ['scissor', 'fall', 'reel']) { const [a, b] = sc(id); crossings('knife', 2, a + 0.1, b - 0.1, (t, c) => click(t, c % 2 ? 2400 : 2050, 0.05, 0.7)); }
for (const id of ['reel']) { const [a, b] = sc(id); crossings('reel', 5 / TAU, a + 0.1, b - 0.1, (t) => pluck(X, t, n('D5'), 0.008, 0.2)); }
for (const id of ['auger', 'return', 'lift']) { const [a, b] = sc(id); tone(a + 0.1, b - 0.1, () => (id === 'lift' ? 310 : 260), (t) => 0.006 * Math.min(1, (t - a - 0.1) / 0.3) * Math.min(1, (b - 0.1 - t) / 0.3), [1, 0.4, 0.15]); }
for (const id of ['drum', 'knock', 'axial']) { const [a, b] = sc(id); crossings('drum', 4, a + 0.1, b - 0.1, (t, c) => { if (K.rate('drum', t) < 3) click(t, 1500 + 90 * (c % 3), 0.045, 1); }); }
{ const [a, b] = sc('drum'); tone(a, b, (t) => 9.333 * 4 * 3, (t) => 0.02 * clamp((K.rate('drum', t) - 2.5) / 6), [1, 0.5, 0.3]); }   // real speed: ticks merge into a hum
for (const id of ['sieve', 'fan']) { const [a, b] = sc(id); crossings('sieve', 1, a + 0.1, b - 0.1, (t) => thump(t, 120, 0.035, 18)); }
{ const [a, b] = sc('fan'); tone(a + 0.1, b - 0.1, () => 190, (t) => 0.008 * Math.min(1, (t - a - 0.1) / 0.5) * Math.min(1, (b - 0.1 - t) / 0.3) * (0.8 + 0.2 * Math.sin(TAU * 4 * t)), [1, 0.5, 0.25, 0.12]); }

// ================= EVENTS =================
const r1 = rng(2026);
function noise(t, dur, f, q, amp, att = 0.01, shape = 2) { const bp = biquad('bp', f, q), lp = biquad('lp', f * 1.8), i0 = Math.round(t * SR), L = Math.round(dur * SR); for (let k = 0; k < L; k++) { const u = k / L, e = Math.min(1, k / (att * SR)) * (1 - u) ** shape; add(X, i0 + k, lp(bp(r1() * 2 - 1)) * e * amp); } }
const chime = (t) => { bell(t, n('D6'), 0.014, 0.7); bell(t + 0.05, n('A6'), 0.009, 0.6); };
const bad = (t) => { pluck(X, t, n('E4'), 0.02, 0.3); pluck(X, t + 0.12, n('C4'), 0.02, 0.4); };
const good = (t) => { pluck(X, t, n('B4'), 0.02, 0.4); pluck(X, t + 0.1, n('D5'), 0.022, 0.6); };
for (const t of [T.hero1, T.hero2, T.r560, T.along, T.tank, T.light2, T.hp, T.people2, T.m2]) chime(t);
for (const t of [T.torn, T.out, T.slow, T.mix, T.sinkD, T.clog]) bad(t);
for (const t of [T.cut, T.reel + 0.6, T.center, T.grate, T.heavy, T.tracks + 0.5, T.off + 0.2]) good(t);
// grain running into the sack (≤ 1 s rustle) at the pour shot and when the outlets appear; full sacks land with a soft thud
noise(K.st('pour') + 0.05, 0.9, 2600, 0.9, 0.05, 0.05, 1.5); noise(T.two, 0.9, 2600, 0.9, 0.05, 0.05, 1.5);
for (const t of [K.st('pour') + 1.1 + 2.15, T.drop + 0.4, K.st('real') + 3.4 + 2.15]) { thump(t, 62, 0.07, 16); noise(t, 0.18, 900, 0.8, 0.02, 0.004, 2); }
noise(T.lift + 0.8, 0.6, 3000, 1.0, 0.03, 0.05, 2);
// sickle swishes (hand, farm) and flail slams
for (let t = K.st('hand') + 0.3 + 1.7 * 0.5; t < K.en('hand') - 0.2; t += 1.7) glide(t, t + 0.18, 900, 1800, 0.02);
for (let t = K.st('flail') + 1.25 * 0.82; t < K.en('flail') - 0.1; t += 1.25) { thump(t, 75, 0.08, 14); noise(t, 0.25, 1800, 1, 0.025, 0.005, 2); }
// single blade: grinding tug when it pushes the stalks over
tone(T.push - 0.2, T.push + 0.8, (t) => 70 + 20 * seg(t, T.push - 0.2, T.push + 0.8), (t) => 0.02 * Math.sin(Math.PI * seg(t, T.push - 0.2, T.push + 0.8)), [1, 0.6, 0.3]);
// wheels sinking: low squelch
tone(T.sinkW - 0.2, T.sinkD + 0.9, (t) => 60 - 15 * seg(t, T.sinkW, T.sinkD + 0.9), (t) => 0.03 * Math.sin(Math.PI * seg(t, T.sinkW - 0.2, T.sinkD + 0.9)), [1, 0.5, 0.3, 0.15]);
// diverter lever: metal clack when the flap switches to the other sack
click(T.flip + 0.3, 1400, 0.08, 1.2); click(T.flip + 0.35, 900, 0.06, 1.4);
// key out, safety
click(T.key, 2600, 0.1, 0.8); click(T.key + 0.07, 1900, 0.08, 1.0);
// name + end card
for (let k = 0; k < 3; k++) bell(T.name - 0.25 + k * 0.11, n(['G5', 'B5', 'D6'][k]), 0.016, 0.8);
bell(T.name + 0.1, n('G6'), 0.024, 1.2);
for (let k = 0; k < 3; k++) bell(T.cardT + 0.3 + k * 0.25, n(['D5', 'G5', 'B5'][k]), 0.016, 1.0);
for (const t of S.slice(1, K.NS)) glide(t - 0.2, t + 0.25, 700, 1300, 0.008);   // pitched swish at every cut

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
