// Tonal-only sound for the two-stroke video (no noise layers). Deterministic, from engine-time.js + the port timing.
//  - real speed: engine note = harmonic series on the firing frequency (one firing per revolution: rpm/60 Hz)
//  - slowed: per revolution → spark "tách" (short high damped sine), combustion "bùm" (low damped sine glide),
//    exhaust port opening → short falling tone, transfer ports opening → soft rising tone, reed petals → small tick
//  - light music bed, glides at scene changes
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../engine-time.js', import.meta.url), 'utf8'));
const ET = globalThis.ENGINE_TIME, T = ET.T, DUR = ET.DUR;
vm.runInThisContext(fs.readFileSync(new URL('../eng.js', import.meta.url), 'utf8'));
const ENG = globalThis.ENG;
const EO = ENG.EO, TO = ENG.TO, SPARK = ENG.SPARK;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, B = S) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(B, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.03 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 900 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1400 / dec)) * amp); } }
function boom(t, amp) { const i0 = Math.round(t * SR), L = Math.round(0.9 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, f = 46 + 70 * Math.exp(-u * 9); ph += TAU * f / SR; add(S, i0 + k, (Math.sin(ph) + 0.45 * Math.sin(2 * ph + 0.5) + 0.2 * Math.sin(3 * ph)) * Math.exp(-u * 4.2) * Math.min(1, u / 0.006) * amp); } }

// ================= MUSIC (96 BPM, E minor, soft) =================
const BEAT = 60 / 96, BAR = BEAT * 4;
const PROG = [['E3', 'G3', 'B3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3'], ['D3', 'F#3', 'A3']], ROOT = ['E2', 'C2', 'G1', 'D2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['E3', 'G3', 'B3', 'E4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  bass(M, t0, n(ROOT[b % 4]), 0.06, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.022, 0.45); }
}
pad(M, DUR - 2.2, DUR - 0.3, [n('E3'), n('G3'), n('B3'), n('E4')], 0.045, 0.5, 0.3);

// ================= ENGINE =================
// continuous engine note while fast (firing frequency = rev/s)
{ const ph = new Float64Array(9); for (let i = 0; i < N; i++) { const t = i / SR, f = ET.SPEED(t) / 360, a = Math.min(1, Math.max(0, (f - 18) / 20)); if (a <= 0) continue;
    let v = 0; for (let h = 1; h <= 8; h++) { ph[h] += TAU * f * h / SR; v += Math.sin(ph[h] + h * 0.7) / Math.pow(h, 0.9) * (h === 2 ? 0.8 : 1); }
    S[i] += v * a * 0.05; } }
// events in slow motion
{ const dt = 1 / 8000; let p = ET.PHI(0);
  const cross = (a, b, ang) => Math.floor((b - ang) / 360) !== Math.floor((a - ang) / 360);
  for (let t = dt; t < DUR; t += dt) {
    const q = ET.PHI(t), f = ET.SPEED(t) / 360;
    if (f < 12) {
      const k = f < 1.5 ? 1 : Math.max(0, 1 - (f - 1.5) / 10);       // fade the separate events as the engine speeds up
      if (cross(p, q, SPARK)) { click(t, 4200, 0.18 * k); boom(t + 0.02, 0.5 * k); }
      if (cross(p, q, EO)) glide(t, t + 0.22, 520, 160, 0.16 * k);
      if (cross(p, q, TO)) glide(t, t + 0.3, 330, 660, 0.08 * k);
      if (cross(p, q, ENG.reedA)) { click(t, 1600, 0.06 * k); click(t + 0.03, 1900, 0.04 * k); }
    }
    p = q;
  }
}
for (const t of [T.cut, T.up, T.down + 1.2, T.ports, T.fast + 0.5]) glide(t - 0.35, t + 0.25, 500, 1000, 0.03);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = m * 0.9 + mr * 0.1 + S[i]; out[2 * i + 1] = mr * 0.9 + m * 0.1 + S[i]; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3));
