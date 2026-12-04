// Tonal-only sound for the sewing-machine video (no noise layers). Deterministic, from sew-time.js.
//  - real speed: machine note = harmonic series on the stitch frequency (rev/s) + the hook at twice that
//  - slowed: per stitch → needle enters the cloth "tạch", hook point catches the loop "ting", loop slips off the
//    bobbin case (falling glide), stitch set by the take-up lever (low pluck + tick), feed dog rises (soft tick)
//  - light music bed (D major), glides at scene changes
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../sew-time.js', import.meta.url), 'utf8'));
const SW = globalThis.SEW, T = SW.T, DUR = SW.DUR, M = SW.M;
const SR = 48000, N = Math.ceil(DUR * SR), MU = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const n = (s) => { const m = /^([A-G]#?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, B = S) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(B, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.03 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 900 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1400 / dec)) * amp); } }

// ================= MUSIC (100 BPM, D major, soft) =================
const BEAT = 60 / 100, BAR = BEAT * 4;
const PROG = [['D3', 'F#3', 'A3'], ['A2', 'C#3', 'E3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3']], ROOT = ['D2', 'A1', 'B1', 'G1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F#3', 'A3', 'D4'] : PROG[b % 4];
  pad(MU, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  bass(MU, t0, n(ROOT[b % 4]), 0.06, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(MU, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.022, 0.45); }
}
pad(MU, DUR - 2.2, DUR - 0.3, [n('D3'), n('F#3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= MACHINE =================
// continuous note while fast: stitch frequency + hook (2×)
{ const ph = new Float64Array(9); for (let i = 0; i < N; i++) { const t = i / SR, f = SW.SPEED(t) / 360, a = Math.min(1, Math.max(0, (f - 14) / 20)); if (a <= 0) continue;
    let v = 0; for (let h = 1; h <= 8; h++) { ph[h] += TAU * f * h / SR; v += Math.sin(ph[h] + h * 0.9) / Math.pow(h, 1.0) * (h === 2 ? 1.1 : 1); }
    S[i] += v * a * 0.05; } }
// needle enters the cloth: point at the cloth top (cloth 44 px / 13 px per mm ≈ 3.4 mm above the plate)
let A_IN = 0; for (let a = 0; a < 180; a += 0.05) if (SW.tip(a) >= -44 / 13) { A_IN = a; break; }
{ const dt = 1 / 8000; let p = SW.PHI(0);
  const cross = (a, b, ang) => Math.floor((b - ang) / 360) !== Math.floor((a - ang) / 360);
  for (let t = dt; t < DUR; t += dt) {
    const q = SW.PHI(t), f = SW.SPEED(t) / 360;
    if (f < 10) {
      const k = f < 1.2 ? 1 : Math.max(0, 1 - (f - 1.2) / 8.8);
      if (cross(p, q, A_IN)) click(t, 3200, 0.16 * k);
      if (cross(p, q, M.catchA)) pluck(S, t, 1760, 0.07 * k, 0.25);
      if (cross(p, q, M.castA)) glide(t, t + 0.3, 700, 330, 0.07 * k);
      if (cross(p, q, 405)) { pluck(S, t, 220, 0.16 * k, 0.4); click(t, 1500, 0.08 * k); }
      if (cross(p, q, M.feedUp)) click(t, 900, 0.05 * k, 1.5);
    }
    p = q;
  }
}
for (const t of [6.3, T.down, T.loop, T.hook, T.pull, T.many, 38.9]) glide(t - 0.35, t + 0.25, 500, 1000, 0.03);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const dd = Math.round(0.011 * SR), m = MU[i], mr = i > dd ? MU[i - dd] : 0; out[2 * i] = m * 0.9 + mr * 0.1 + S[i]; out[2 * i + 1] = mr * 0.9 + m * 0.1 + S[i]; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3), 'A_IN', A_IN.toFixed(1));
