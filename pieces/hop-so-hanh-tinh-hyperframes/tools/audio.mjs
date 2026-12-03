// Tonal-only sound for the planetary-gearbox video (no noise layers). Deterministic, from gear-time.js.
//  - "each gear its own note": a pluck each time a marked part completes a turn (sun = E5, carrier = A3, ring = C#5),
//    so the ratio is HEARD: 3.5 sun notes per carrier note with the ring locked, ring notes backwards with the carrier locked
//  - meshing: a soft tonal tick per sun tooth passing a planet (relative motion S·(θs−θc)); none when locked 1:1 (no
//    relative motion — the block turns silently apart from its notes)
//  - drill at real speed: motor hum (rev/s fundamental + harmonics), trigger / selector clicks
//  - light music bed, tonal glides at scene changes
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../gear-time.js', import.meta.url), 'utf8'));
const GR = globalThis.GEAR, T = GR.T, DUR = GR.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6) + 0.12 * Math.sin(TAU * 3 * f * u) * Math.exp(-u * 9)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(S, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.04 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 600 / dec) + 0.6 * Math.sin(TAU * f * 1.5 * u) * Math.exp(-u * 900 / dec) + 0.5 * Math.sin(TAU * f * 0.25 * u) * Math.exp(-u * 200 / dec)) * amp); } }

// ================= MUSIC (100 BPM, A major, soft) =================
const BEAT = 0.6, BAR = BEAT * 4;
const PROG = [['A2', 'C#3', 'E3'], ['F#2', 'A2', 'C#3'], ['D3', 'F#3', 'A3'], ['E2', 'G#2', 'B2']], ROOT = ['A1', 'F#1', 'D2', 'E1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['A2', 'C#3', 'E3', 'A3'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  bass(M, t0, n(ROOT[b % 4]), 0.065, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; if (t > T.face + 3 && t < T.back) continue; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.022, 0.45); }
}
pad(M, DUR - 2.2, DUR - 0.3, [n('A2'), n('C#3'), n('E3'), n('A3')], 0.045, 0.5, 0.3);

// ================= GEAR NOTES + MESH TICKS =================
{ const dt = 1 / 4000; let p = GR.state(0);
  const turns = (a) => Math.floor(a / 360);
  for (let t = dt; t < DUR; t += dt) {
    const q = GR.state(t);
    if (t > T.face + 2.5 && t < T.back + 0.2) {
      if (turns(q.s) !== turns(p.s)) pluck(S, t, n('E5'), 0.07, 0.5);
      if (turns(q.c) !== turns(p.c)) pluck(S, t, n('A3'), 0.12, 0.9);
      if (turns(q.r) !== turns(p.r)) pluck(S, t, n('C#5'), 0.08, 0.6);
      const k0 = Math.floor(GR.S * (p.s - p.c) / 360), k1 = Math.floor(GR.S * (q.s - q.c) / 360);
      if (k0 !== k1) click(t, 1500, 0.035, 1);
    }
    p = q;
  }
}
// ================= DRILL =================
// motor hum while running at real speed (start: spin-up glide)
{ let ph = 0; for (let i = 0; i < N; i++) { const t = i / SR;
    const runA = Math.min(1, Math.max(0, (t - 1.2) / 0.6)) * (1 - Math.min(1, Math.max(0, (t - (T.face - 0.3)) / 0.6)));
    const runG = Math.min(1, Math.max(0, (t - (T.back - 0.3)) / 0.6)) * (1 - Math.min(1, Math.max(0, (t - (DUR - 1.4)) / 1.0)));
    const a = Math.max(runA, runG); if (a <= 0) continue;
    const f = 140 * (0.4 + 0.6 * a);                         // hum fundamental (stylised, tonal)
    ph += TAU * f / SR;
    S[i] += (Math.sin(ph) + 0.5 * Math.sin(2 * ph + 0.3) + 0.25 * Math.sin(3 * ph + 1) + 0.12 * Math.sin(5 * ph)) * a * 0.05; } }
click(1.2, 900, 0.25, 1.4);                                   // trigger
click(T.back + 3.4, 700, 0.3, 1.6); click(T.back + 3.48, 1100, 0.2);   // selector to "2"
// assembly: parts landing; locks engaging at mode changes
for (const [t, f] of [[T.face + 2.6, 800], [T.face + 2.8, 1000], [T.face + 3.0, 1200], [T.face + 3.3, 600]]) click(t, f, 0.22, 1.3);
for (const t of [T.rev + 0.35, T.dir + 0.35]) { click(t, 650, 0.25, 1.5); click(t + 0.08, 980, 0.18); }
for (const t of [T.cut, T.face, T.red, T.rev, T.dir, T.back]) glide(t - 0.35, t + 0.25, 500, 1000, 0.035);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = m * 0.9 + mr * 0.1 + S[i]; out[2 * i + 1] = mr * 0.9 + m * 0.1 + S[i]; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's');
