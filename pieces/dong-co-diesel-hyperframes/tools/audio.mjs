// Tonal-only sound for the diesel video (no noise layers). Deterministic, from diesel-time.js.
//  - real speed: engine note = harmonic series on the firing frequency (one firing per 2 revolutions: rpm/120 Hz,
//    20 Hz at 2400 rpm) + the pitched diesel "clatter" (short damped high sine at each firing)
//  - slowed: intake valve opens (soft rising tone), compression = rising tone that follows the air temperature,
//    injection "tích", self-ignition knock (sharp pitched click + low thump), exhaust valve opens (falling tone);
//    pump close-up: plunger closes the port (tick), needle opens (higher tick)
//  - light music bed (D minor, 92 BPM), glides at scene changes
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../diesel-time.js', import.meta.url), 'utf8'));
const D = globalThis.DIESEL, E = D.E, T = D.T, DUR = D.DUR;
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
function boom(t, amp) { const i0 = Math.round(t * SR), L = Math.round(0.9 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, f = 42 + 80 * Math.exp(-u * 9); ph += TAU * f / SR; add(S, i0 + k, (Math.sin(ph) + 0.45 * Math.sin(2 * ph + 0.5) + 0.2 * Math.sin(3 * ph)) * Math.exp(-u * 4.2) * Math.min(1, u / 0.006) * amp); } }

// ================= MUSIC (92 BPM, D minor, soft) =================
const BEAT = 60 / 92, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3']], ROOT = ['D2', 'Bb1', 'F1', 'C2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F3', 'A3', 'D4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  bass(M, t0, n(ROOT[b % 4]), 0.06, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.022, 0.45); }
}
pad(M, DUR - 2.2, DUR - 0.3, [n('D3'), n('F3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= ENGINE =================
// continuous engine note while fast: firing frequency = cycles/s = deg/s / 720
{ const ph = new Float64Array(13); for (let i = 0; i < N; i++) { const t = i / SR, f = D.SPEED(t) / 720, a = Math.min(1, Math.max(0, (f - 6) / 10)); if (a <= 0) continue;
    let v = 0; for (let h = 1; h <= 12; h++) { ph[h] += TAU * f * h / SR; v += Math.sin(ph[h] + h * 0.9) / Math.pow(h, 0.8) * (h === 2 || h === 4 ? 1.1 : 0.8); }
    S[i] += v * a * 0.05; } }
// events (per firing at speed: clatter; slowed: separate events)
{ const dt = 1 / 12000; let p = D.PHI(0);
  const cross = (a, b, ang) => Math.floor((b - ang) / 720) !== Math.floor((a - ang) / 720);
  for (let t = dt; t < DUR; t += dt) {
    const q = D.PHI(t), f = D.SPEED(t) / 720;
    if (cross(p, q, E.SOC)) {
      if (f > 6) click(t, 2300, 0.05 * Math.min(1, (f - 6) / 10), 0.7);               // diesel clatter at speed
      else { const k = f < 1 ? 1 : Math.max(0, 1 - (f - 1) / 5); click(t, 1700, 0.3 * k, 1.4); click(t + 0.004, 2600, 0.18 * k); boom(t + 0.01, 0.55 * k); }
    }
    if (f < 6) {
      const k = f < 1 ? 1 : Math.max(0, 1 - (f - 1) / 5);
      if (cross(p, q, E.INJ)) { click(t, 5200, 0.12 * k, 0.6); glide(t, t + 0.25, 1800, 2400, 0.03 * k); }
      if (cross(p, q, E.IVO)) glide(t, t + 0.35, 300, 520, 0.08 * k);
      if (cross(p, q, E.EVO)) glide(t, t + 0.3, 560, 180, 0.14 * k);
    }
    p = q;
  }
}
// compression tone follows the air temperature (13.5 → 20.2 s)
{ let ph = 0; const t0 = T.comp + 0.3, t1 = T.inj + 0.2; for (let i = Math.round(t0 * SR); i < Math.round(t1 * SR); i++) { const t = i / SR, c = Math.min(360, Math.max(180, D.mod(D.PHI(t), 720))), Tc = D.airT(c), f = 180 + Tc * 0.9, u = (t - t0) / (t1 - t0); ph += TAU * f / SR; S[i] += Math.sin(ph) * 0.05 * Math.min(1, u * 6) * Math.min(1, (1 - u) * 8); } }
// pump close-up: port closes (delivery starts) → needle opens
{ const tz = (ang) => { let lo = T.pump, hi = T.back; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (D.PHI(m) < D.C0 + 720 + ang) lo = m; else hi = m; } return lo; };
  click(tz(E.INJ) - 0.02, 1300, 0.12); click(tz(E.INJ) + 0.05, 4600, 0.12, 0.7); glide(tz(E.INJ), tz(E.INJ_END), 900, 1400, 0.05); }
for (const t of [T.cut, T.intake, T.comp, T.inj, T.power, T.exh, T.pump, T.back, T.wrap]) glide(t - 0.35, t + 0.25, 500, 1000, 0.025);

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
