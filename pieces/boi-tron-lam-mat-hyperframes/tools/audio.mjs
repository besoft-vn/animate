// Tonal-only sound for the lubrication + cooling video (no noise layers). Deterministic, from blt-time.js.
//  - real speed: 4-cylinder note on the firing frequency (2 firings per crank revolution: 100 Hz at 3,000 rpm)
//  - slowed: a soft thump per firing; friction scene: thin high squeals; oil circuit: warm tone whose pitch follows the oil flow;
//    coolant: lower tone following the water flow; thermostat opens: click + rising glide; fan: tone with blade-rate tremolo;
//    bearing close-up: smooth sustained tone. Light music bed (A minor, 100 BPM), glides at scene changes.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../blt-time.js', import.meta.url), 'utf8'));
const D = globalThis.BLT, T = D.T, DUR = D.DUR;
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


// ================= ENGINE =================
const inFilm = (t) => t > T.film - 0.3 && t < T.cool - 0.3;
{ const ph = new Float64Array(11); for (let i = 0; i < N; i++) { const t = i / SR; if (inFilm(t)) continue; const f = D.SPEED(t) / 360 * 2, a = Math.min(1, Math.max(0, (f - 30) / 40)); if (a <= 0) continue;
    let v = 0; for (let h = 1; h <= 10; h++) { ph[h] += TAU * f * h / SR; v += Math.sin(ph[h] + h * 1.1) / Math.pow(h, 0.8) * (h % 2 ? 1 : 0.6); }
    S[i] += v * a * 0.04; } }
{ const dt = 1 / 12000; let p = D.PHI(0); const cross = (a, b, ang) => Math.floor((b - ang) / 720) !== Math.floor((a - ang) / 720);
  for (let t = dt; t < DUR; t += dt) { const q = D.PHI(t), cps = D.SPEED(t) / 360;
    if (cps < 3 && !inFilm(t) && cross(p, q, D.E.SPARK)) boom(t, (t > T.heat - 0.5 && t < T.lube ? 0.16 : 0.08));
    p = q; } }
// friction squeals (tonal) at the glowing contacts
for (let t = T.fric + 0.3; t < T.lube - 0.4; t += 0.55) glide(t, t + 0.35, 1900, 2250, 0.018);
// heat scene: low warm swell
pad(S, T.heat, T.fric, [n('D3'), n('A3')], 0.03, 0.6, 0.6);
// flow tones
function flowTone(t0, t1, fn, amp, vib = 0) { let ph = 0; for (let i = Math.round(t0 * SR); i < Math.min(N, Math.round(t1 * SR)); i++) { const t = i / SR, e = Math.min(1, (t - t0) / 0.6) * Math.min(1, (t1 - t) / 0.6), f = fn(t) * (1 + vib * Math.sin(TAU * 5 * t)); ph += TAU * f / SR; S[i] += (Math.sin(ph) + 0.3 * Math.sin(2 * ph + 0.4)) * e * amp; } }
flowTone(T.lube, T.film - 0.2, (t) => 180 + D.vOil(t) * 0.5, 0.03, 0.004);
flowTone(T.cool, T.real, (t) => 120 + D.vWat(t) * 0.4, 0.035, 0.006);
flowTone(T.real, DUR - 0.2, (t) => 210 + D.vOil(t) * 0.1, 0.018);
// oil reaching each branch: soft plucks
for (const t of [T.lube + 1.0, T.lube + 2.2, T.lube + 3.4, T.lube + 4.6]) pluck(S, t, n('E5'), 0.05, 0.4);
// bearing close-up: smooth sustained tone
flowTone(T.film, T.cool - 0.3, () => n('E4'), 0.03, 0.003);
// thermostat opens
click(T.open, 1500, 0.2, 1.2); glide(T.open, T.open + 1.2, 300, 600, 0.06);
// fan: tone with tremolo at blade rate
{ let ph = 0; for (let i = Math.round((T.open + 0.8) * SR); i < N; i++) { const t = i / SR, on = Math.min(1, (t - T.open - 0.8) / 1.0), real = t > T.real ? 1 : 0, f = real ? 340 : 260; ph += TAU * f / SR; const trem = 0.6 + 0.4 * Math.sin(TAU * (real ? 40 : 6) * t); S[i] += Math.sin(ph) * trem * on * 0.018 * Math.min(1, (DUR - t) / 0.5); } }
for (const t of [T.cut, T.heat, T.fric, T.lube, T.back, T.film, T.cool, T.open, T.real, T.wrap]) glide(t - 0.35, t + 0.25, 500, 1000, 0.025);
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
