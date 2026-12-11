// Sound for "ABS hoạt động thế nào" (no narration). Deterministic, driven by abs-time.js (same clock as the picture).
//   bed: soft music in A minor, 96 BPM, all the way through (no silence > 1 s).
//   outside (scenes 1, 2, 7): rolling tone = wheel rate × 10 (880 v/ph → 147 Hz) + low wind/engine harmonics, louder with speed.
//   Real, characteristic sounds (house rule §4 exception), short and only at their events:
//     · tyre SQUEAL when the wheels lock (scene 2): pitched ≈1,9 kHz with a 6 Hz wobble + band-limited seeded noise, ≤ 0,9 s, ends at the impact;
//     · the ABS "rrrr": a 15 Hz pulse train (low 110 Hz body + 1,6 kHz tick per pressure cycle) + the pump whine (≈260 Hz) while ABS works
//       (scenes 1 and 7 braking, scene 6 as the cycles speed up to 15 per second);
//     · solenoid valve CLICKS at every phase change in slow motion (scenes 4–6).
//   scene 3: one soft tick per tooth passing the sensor (rate follows the drawn wheel), a rising warning tone with the slip, double beep "sắp bó".
//   scene 5: dump = falling glide; pump = whine pulsing with the pedal kick. Hero chimes, label plucks, pitched swish at cuts, final chord.
// usage: node tools/audio.mjs → audio-raw.wav, then
//   ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav   (GAIN: see README)
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../abs-time.js', import.meta.url), 'utf8'));
const K = globalThis.AN, T = K.T, S = K.S, DUR = K.DUR;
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
function thump(t, f, amp, dec = 12) { const i0 = Math.round(t * SR), L = Math.round(0.6 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR; ph += TAU * f * (1 - 0.3 * Math.min(1, u * 4)) / SR; add(X, i0 + k, Math.sin(ph) * Math.exp(-u * dec) * Math.min(1, u / 0.002) * amp); } }
function tone(t0, t1, fF, aF, harm = [1, 0.2]) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-5) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); X[i] += v * a; } } }
// seeded noise + RBJ biquads (deterministic)
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function biquad(type, f, q = 0.707) { const w = TAU * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q); let b0, b1, b2; if (type === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = b0; } else if (type === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = b0; } else { b0 = al; b1 = 0; b2 = -al; } const a0 = 1 + al, a1 = -2 * c, a2 = 1 - al; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return (x) => { const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; }

// ================= MUSIC (96 BPM, A minor, soft) =================
const BEAT = 60 / 96, BAR = BEAT * 4;
const PROG = [['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3']], ROOT = ['A1', 'F1', 'C2', 'G1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['A2', 'C3', 'E3', 'A3'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.03);
  bass(M, t0, n(ROOT[b % 4]), 0.042, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.012, 0.45); }
}
pad(M, DUR - 3.8, DUR - 0.3, [n('A2'), n('C3'), n('E3'), n('A3')], 0.045, 0.5, 0.3);

// ================= OUTSIDE: rolling tone + wind/engine =================
const road = (t) => { const sc = K.scene(t); if (sc === 1) return 1 - seg(t, S[1] - 0.25, S[1]); if (sc === 2) return seg(t, S[1], S[1] + 0.3) * (1 - seg(t, S[2] - 0.3, S[2])); if (sc === 7) return seg(t, S[6], S[6] + 0.3) * (1 - 0.4 * seg(t, DUR - 2.5, DUR)); return 0; };
tone(0, DUR, (t) => 30 + 117 * clamp(K.nWheel(t) / K.N100), (t) => 0.014 * clamp(K.vWheel(t) / K.V0) * road(t), [1, 0.5, 0.3]);
tone(0, DUR, (t) => 55 + 25 * clamp(K.vCar(t) / K.V0), (t) => (0.006 + 0.012 * clamp(K.vCar(t) / K.V0)) * road(t), [1, 0.6, 0.35, 0.2]);

// ================= ABS "rrrr" (15 Hz pulses) + pump whine =================
// pulse train from a phase function cyc(t) (cycles): each cycle = a 110 Hz body burst (decays in ≈35 ms) + a 1,6 kHz tick
function absBuzz(t0, t1, cyc, ampF) {
  const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0;
  for (let i = i0; i < i1; i++) {
    const t = i / SR, c = cyc(t), fr = c - Math.floor(c), a = ampF(t); ph += TAU * 110 / SR;
    if (a <= 1e-5) continue;
    const dtc = Math.max(1e-4, (cyc(t + 0.005) - c) / 0.005);          // cycles per second now
    const sinceS = fr / dtc;                                             // seconds since the cycle began
    const body = Math.exp(-sinceS / 0.035), tick = Math.exp(-sinceS / 0.006);
    X[i] += a * (body * (Math.sin(ph) + 0.5 * Math.sin(2 * ph + 0.3) + 0.12 * Math.sign(Math.sin(ph))) * 0.8 + tick * Math.sin(TAU * 1600 * sinceS) * 0.45);
  }
}
const pumpW = (t0, t1, ampF, kick = 0) => tone(t0, t1, (t) => 262 + 6 * Math.sin(TAU * 3.2 * t) * kick, (t) => ampF(t) * (kick ? 0.75 + 0.25 * Math.max(0, Math.sin(TAU * 3.2 * t)) : 1), [1, 0.35, 0.18, 0.08]);
// road scenes 1 and 7: 15 Hz from 0,15 s after the brake until the stop
for (const tb of [T.b1, T.b7]) {
  const ts = K.tStop(tb), a0 = tb + 0.15;
  absBuzz(a0, ts, (t) => (t - a0) * 15, (t) => 0.05 * seg(t, a0, a0 + 0.05) * (1 - seg(t, ts - 0.12, ts)));
  pumpW(a0, ts + 0.15, (t) => 0.012 * seg(t, a0, a0 + 0.1) * (1 - seg(t, ts - 0.1, ts + 0.15)));
}
// scene 6 chart: cycles speeding up 0,6 → 15 per second (ticks only while slow, the buzz fades in as it gets fast)
absBuzz(T.cyc6, S[6], (t) => K.cycPos(t), (t) => 0.05 * clamp((K.fCyc(t) - 2) / 6) * (1 - seg(t, S[6] - 0.25, S[6])));
// slow cycles in the chart: a click at every phase change (hold → dump → apply) while < 4 cycles/s
{ let prev = K.abs(T.cyc6).phase; for (let t = T.cyc6; t < S[6]; t += 1 / 600) { const ph = K.abs(t).phase; if (ph !== prev) { const f = K.fCyc(t); if (f < 4) click(t, ph === 'dump' ? 1500 : ph === 'apply' ? 1900 : 1200, 0.045 * (1 - f / 4.5), 0.9); prev = ph; } } }
// pump: on from scene 5 (with the pedal kick) to the end of scene 6
pumpW(T.pump5, S[6], (t) => 0.014 * seg(t, T.pump5, T.pump5 + 0.2) * (1 - seg(t, S[6] - 0.25, S[6])) * (t < T.chart6[0] ? 1 : 0.8), 1);

// ================= SCENE 2: tyre squeal at the lock, impact =================
{
  const t0 = T.lock2, t1 = K.TIMP, r = rng(4242), bp1 = biquad('bp', 1900, 6), bp2 = biquad('bp', 2700, 8);
  const i0 = Math.round(t0 * SR), i1 = Math.round((t1 + 0.06) * SR); let ph = 0;
  for (let i = i0; i < i1; i++) {
    const t = i / SR, u = t - t0, f = 1900 * (1 + 0.025 * Math.sin(TAU * 6 * u)) * (1 - 0.06 * seg(t, t0, t1)), e = Math.min(1, u / 0.03) * (t > t1 ? Math.max(0, 1 - (t - t1) / 0.06) : 1) * (0.85 + 0.15 * Math.sin(TAU * 11 * u));
    ph += TAU * f / SR; const w = r() * 2 - 1;
    X[i] += e * (0.03 * (Math.sin(ph) + 0.35 * Math.sin(2 * ph)) + 0.05 * bp1(w) + 0.025 * bp2(w));
  }
  thump(K.TIMP, 70, 0.11, 9); click(K.TIMP, 700, 0.05, 1.4); thump(K.TIMP + 0.05, 52, 0.06, 7);
}

// ================= SCENE 3: sensor ticks, rising warning =================
{ let prev = Math.floor(K.angW(S[2] + 0.4) * 48 / TAU); for (let t = S[2] + 0.4; t < S[3] - 0.2; t += 1 / 2000) { const c = Math.floor(K.angW(t) * 48 / TAU); if (c !== prev) { click(t, 2300, 0.016 * seg(t, S[2] + 0.4, S[2] + 1.2), 0.6); prev = c; } } }
tone(T.slip3[0], S[3], (t) => 300 + 300 * clamp(K.abs(t).slip / 30), (t) => 0.012 * seg(t, T.slip3[0], T.slip3[0] + 0.8) * (1 - seg(t, S[3] - 0.4, S[3])), [1, 0.25]);
// slowed-down hum under the actuator scenes (pitched, soft)
tone(S[2], S[6], () => 82.4, (t) => 0.008 * seg(t, S[2], S[2] + 0.8) * (1 - seg(t, S[6] - 0.4, S[6])), [1, 0.4, 0.15]);

// ================= EVENTS =================
for (const [t, kind, v] of K.EVENTS) {
  if (kind === 'hero') { pluck(X, t, n('E5'), 0.028, 0.7); pluck(X, t + 0.04, n('A5'), 0.024, 0.8); }
  if (kind === 'brake') swell(t, t + 0.6, 220, 330, 0.035);
  if (kind === 'warn') { pluck(X, t, 880, 0.04, 0.18); pluck(X, t + 0.16, 880, 0.04, 0.18); }
  if (kind === 'click') { click(t, [1200, 1500, 1900][v], 0.07, 1); thump(t, 140, 0.03, 30); }
  if (kind === 'push') swell(t, t + 2.1, 180, 300, 0.035);
  if (kind === 'dump') glide(t, t + 1.4, 520, 150, 0.05);
  if (kind === 'pumpOn') { click(t, 900, 0.05); swell(t, t + 0.4, 140, 262, 0.03); }
  if (kind === 'step') { click(t, 1900, 0.04, 0.8); swell(t, t + 0.4, 260 + 60 * v, 330 + 60 * v, 0.025); }
  if (kind === 'label') pluck(X, t, n('A5'), 0.008, 0.3);
}
for (const t of S.slice(1, 7)) glide(t - 0.25, t + 0.3, 600, 1200, 0.016);   // pitched swish at every cut
for (let k = 0; k < 3; k++) pluck(X, DUR - 3.8 + k * 0.3, n(['A4', 'C5', 'E5'][k]), 0.025, 0.8);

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
