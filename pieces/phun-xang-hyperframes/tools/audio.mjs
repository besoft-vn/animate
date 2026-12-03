// Tonal-only sound for the fuel-injection video (no noise beds). Same clock as the picture (engine-time.js).
// - engine: a soft low "thump" (damped sine) on every combustion; at real speed they merge into a purr whose pitch
//   follows the rpm (idle 1,700 rpm = 14 firings/s; full ~8,500 rpm = 71/s)
// - injector: its real "tick" — a short damped click at the start and the end of every pulse (slow motion: clearly
//   separated by the pulse width; real speed: a fast ticking under the engine)
// - fuel pump: a gentle tonal hum while the fuel system is on screen
// - music: light C-major bed, 92 BPM; tonal glides at scene changes
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../engine-time.js', import.meta.url), 'utf8'));
const E = globalThis.ENGINE_TIME, T = E.T, DUR = E.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12), NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const n = (s) => { const m = /^([A-G])(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
function pad(B, t0, t1, fs, amp, att = 1, rel = 1.2) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of fs) v += Math.sin(TAU * f * t) + 0.4 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / fs.length); } }
function pluck(B, t, f, amp, dec = 0.5) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp) { const i0 = Math.round(t * SR), L = Math.round(1.1 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(B, i0 + k, Math.sin(TAU * f * u) * Math.exp(-u * 2.5) * Math.min(1, u / 0.02) * amp); } }
function thump(t, f, amp, len) { const i0 = Math.round(t * SR), L = Math.round(len * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L; ph += TAU * f * (1 - 0.4 * u) / SR; add(S, i0 + k, Math.sin(ph) * Math.exp(-u * 5) * Math.min(1, k / 60) * amp); } }
function click(t, amp) { const i0 = Math.round(t * SR), L = Math.round(0.03 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * 3100 * u) * Math.exp(-u * 420) + 0.6 * Math.sin(TAU * 900 * u) * Math.exp(-u * 160)) * amp); } }
function glide(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L; ph += TAU * f0 * Math.pow(f1 / f0, u) / SR; add(S, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) * amp); } }

// MUSIC
const BEAT = 60 / 92, BAR = BEAT * 4, PROG = [['C3', 'E3', 'G3'], ['A2', 'C3', 'E3'], ['F2', 'A2', 'C3'], ['G2', 'B2', 'D3']], ROOT = ['C2', 'A1', 'F1', 'G1'];
for (let b = 0; b * BAR < DUR; b++) { const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.4, ch = last ? ['C3', 'E3', 'G3', 'C4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.6, t0 + BAR), ch.map(n), 0.04); bass(M, t0, n(ROOT[b % 4]), 0.08);
  for (let k = 0; k < 8; k++) { const t = t0 + k * BEAT / 2; if (t > DUR - 1.2) break; if (k % 2) continue; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][(k / 2) % 4]) * 2, 0.034); } }

// ENGINE + INJECTOR events from the clock
{ const dt = 1 / 6000; let prev = E.PHI(0);
  for (let t = dt; t < DUR; t += dt) {
    const p = E.PHI(t), sp = E.SPEED(t), cross = (ph0) => Math.floor((p - ph0) / 720) > Math.floor((prev - ph0) / 720);
    const vis = t < T.sys ? 0.5 : t < T.eng ? 0.35 : 1;                   // quieter behind the question / system scenes
    if (cross(352)) { if (sp < 2000) thump(t, 70, 0.4, 1.2); else thump(t, 60 + sp / 900, 0.16 * vis, 0.08); }
    if (cross(E.INJ)) {
      const w = E.pulseMs(t) / 1000, slow = sp < 2000;
      if (slow) { const dur = (E.pulseMs(t) * 10.2) / sp; click(t, 0.22); click(t + dur, 0.16); }   // real width at idle, stretched by the slow motion
      else { click(t, 0.07 * vis); click(t + w, 0.05 * vis); }
    }
    prev = p;
  }
}
// injector close-up: its clicks follow the drawn pulse (1.25 Hz, 42 % duty)
for (let t = T.inj; t < T.ans - 0.2; t += 0.8) { const t0 = Math.ceil(t * 1.25) / 1.25; if (t0 < T.ans - 0.2) { click(t0, 0.2); click(t0 + 0.42 / 1.25, 0.15); } }
// fuel pump hum (tonal) in the system scene
{ const i0 = Math.round(T.sys * SR), i1 = Math.round(T.eng * SR); for (let i = i0; i < i1; i++) { const t = i / SR, e = Math.min(1, (t - T.sys) / 0.6) * Math.min(1, (T.eng - t) / 0.6); S[i] += e * 0.03 * (Math.sin(TAU * 240 * t) + 0.4 * Math.sin(TAU * 480 * t) + 0.2 * Math.sin(TAU * 720 * t)); } }
// answer scene: soft drops ("plip") as each drop appears
for (const [dt, f] of [[1.0, 520], [1.6, 880], [2.4, 780], [3.2, 660]]) { glide(T.ans + dt, T.ans + dt + 0.18, f * 1.6, f, 0.06); }
for (const t of [T.sys, T.eng, T.inj, T.ans, T.rev, T.end]) glide(t - 0.35, t + 0.25, 600, 1200, 0.045);

const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const d = Math.round(0.011 * SR), m = M[i], mr = i > d ? M[i - d] : 0; out[2 * i] = m * 0.9 + mr * 0.1 + S[i]; out[2 * i + 1] = mr * 0.9 + m * 0.1 + S[i]; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's');
