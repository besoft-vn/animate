// Tonal-only sound for the ignition video (no noise layers). Deterministic, from dan-time.js.
//    coolant: lower tone following the water flow; thermostat opens: click + rising glide; fan: tone with blade-rate tremolo;
//    bearing close-up: smooth sustained tone. Light music bed (A minor, 100 BPM), glides at scene changes.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../dan-time.js', import.meta.url), 'utf8'));
const D = globalThis.DAN, T = D.T, DUR = D.DUR;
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

// ================= MUSIC (100 BPM, A minor, soft) =================
const BEAT = 60 / 100, BAR = BEAT * 4;
const PROG = [['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3'], ['G2', 'B2', 'D3']], ROOT = ['A1', 'F1', 'C2', 'G1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['A2', 'C3', 'E3', 'A3'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  bass(M, t0, n(ROOT[b % 4]), 0.06, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.022, 0.45); }
}
pad(M, DUR - 2.2, DUR - 0.3, [n('A2'), n('C3'), n('E3'), n('A3')], 0.045, 0.5, 0.3);


// ================= ENGINE / IGNITION =================
// real speed: 4-cylinder note (100 Hz at 3,000 rpm)
{ const ph = new Float64Array(11); for (let i = 0; i < N; i++) { const t = i / SR; const f = D.SPEED(t) / 360 * 2, a = Math.min(1, Math.max(0, (f - 30) / 40)); if (a <= 0) continue;
    let v = 0; for (let h = 1; h <= 10; h++) { ph[h] += TAU * f * h / SR; v += Math.sin(ph[h] + h * 1.1) / Math.pow(h, 0.8) * (h % 2 ? 1 : 0.6); }
    S[i] += v * a * 0.04; } }
// slowed scenes: a snap + bright zap + soft thump at each crank-based spark (outside the time-based spark scene)
function zap(t, amp, dur = 0.25) { const i0 = Math.round(t * SR), L = Math.round(dur * SR); let p1 = 0, p2 = 0; for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dur * 4) * Math.min(1, u / 0.002); p1 += TAU * (2400 - 1200 * u / dur) / SR; p2 += TAU * 3600 / SR; add(S, i0 + k, (Math.sin(p1) + 0.4 * Math.sin(p2) * Math.exp(-u * 30)) * e * amp); } }
{ const dt = 1 / 12000; let p = D.PHI(0); const cross = (a, b, ang) => Math.floor((b - ang) / 720) !== Math.floor((a - ang) / 720);
  for (let t = dt; t < DUR; t += dt) { const q = D.PHI(t), cps = D.SPEED(t) / 360;
    if (cps < 3 && !(t > 17 && t < 28.5) && cross(p, q, D.E.SPARK)) { click(t, 2600, 0.12); zap(t, 0.05, 0.18); boom(t + 0.02, 0.07); }
    p = q; } }
// coil charging hum: rises with primary current during the dwell scene (12 -> 18.5)
{ let ph = 0; for (let i = Math.round(T.dwell * SR); i < Math.round((T.spark + 0.02) * SR); i++) { const t = i / SR, u = (t - T.dwell) / (T.spark - T.dwell), f = 110 + 110 * u; ph += TAU * f / SR; S[i] += (Math.sin(ph) + 0.35 * Math.sin(2 * ph) + 0.15 * Math.sin(3 * ph)) * (0.012 + 0.04 * u) * Math.min(1, (t - T.dwell) / 0.4); } }
// the cut: hard snap, then the high-voltage rise as a fast upward glide, then the spark zap
click(T.spark, 1800, 0.35, 1.4); glide(T.spark, T.spark + 1.3, 300, 2400, 0.06);
click(19.75, 3000, 0.3); zap(19.75, 0.14, 0.6); boom(19.8, 0.14);
// arc buzz while the arc burns (19.75 -> 24.1): tonal 150 Hz buzz with harmonics, then the flame swell
{ let ph = 0; for (let i = Math.round(19.8 * SR); i < Math.round(24.3 * SR); i++) { const t = i / SR, e = Math.min(1, (t - 19.8) / 0.1) * Math.min(1, (24.3 - t) / 0.5); ph += TAU * 150 / SR; let v = 0; for (let h = 1; h <= 8; h++) v += Math.sin(h * ph + h) / h; S[i] += v * e * 0.03 * (0.85 + 0.15 * Math.sin(TAU * 7 * t)); } }
pad(S, 21.5, T.sensor - 0.4, [n('D3'), n('A3'), n('D4')], 0.03, 1.2, 0.8);
// sensor scene: a tick for every tooth passing; the missing-tooth gap gets a higher ping
{ const dt = 1 / 12000; let p = D.PHI(T.sensor); const step = 360 / 36;
  for (let t = T.sensor + dt; t < T.adv - 0.3; t += dt) { const q = D.PHI(t), a0 = Math.floor((p + 90) / step), a1 = Math.floor((q + 90) / step);
    if (a1 !== a0) { const k = ((a1 % 36) + 36) % 36; if (k < 34) click(t, 1400, 0.07, 0.6); else if (k === 34) pluck(S, t, n('E6'), 0.06, 0.25); }
    p = q; } }
// advance panel: rpm tone rising 800 -> 6000 rpm
{ let ph = 0; for (let i = Math.round((T.adv - 0.3) * SR); i < Math.round((T.real - 0.4) * SR); i++) { const t = i / SR, u = Math.min(1, Math.max(0, (t - 34.6) / 5)), s3 = u * u * (3 - 2 * u), rpm = 800 + 5200 * s3, f = rpm / 60 * 2; ph += TAU * f / SR; let v = 0; for (let h = 1; h <= 6; h++) v += Math.sin(h * ph + h * 0.7) / h; S[i] += v * 0.03 * Math.min(1, (t - T.adv + 0.3) / 0.5) * Math.min(1, (T.real - 0.4 - t) / 0.4); } }
for (const t of [T.cut, T.parts, T.dwell, T.gap, T.sensor, T.adv, T.real, T.wrap]) glide(t - 0.35, t + 0.25, 500, 1000, 0.025);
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
