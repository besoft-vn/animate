// Tonal-only sound for the clutch video (no noise layers). Deterministic, driven by ly-time.js.
//   engine: firing rate 2·n/60 is too low for phone speakers → its 4th harmonic f_e = 8·n_engine/60 (700 rpm → 93 Hz) + overtones;
//   input shaft: the same formula on n_shaft, purer timbre. While the disc slips the two notes beat at |f_e − f_s| and become
//   one note (unison, phase-matched) at lock-up. Pings: plate lets go of the disc / disc touches again; lock-up chime;
//   pedal hits the floor; fluid push = short rising glide. Light music bed (D minor, 96 BPM), glides at scene changes.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../ly-time.js', import.meta.url), 'utf8'));
const K = globalThis.LY, T = K.T, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, B = S) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(B, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.06 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(t, f0, amp, dec = 9) { const i0 = Math.round(t * SR), L = Math.round(0.5 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, f = f0 * (1 + 1.2 * Math.exp(-u * 30)); ph += TAU * f / SR; add(S, i0 + k, (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * Math.exp(-u * dec) * Math.min(1, u / 0.003) * amp); } }

// ================= MUSIC (96 BPM, D minor, soft) =================
const BEAT = 60 / 96, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['F2', 'A2', 'C3'], ['C3', 'E3', 'G3']], ROOT = ['D2', 'Bb1', 'F1', 'C2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F3', 'A3', 'D4'] : PROG[b % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  bass(M, t0, n(ROOT[b % 4]), 0.06, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.022, 0.45); }
}
pad(M, DUR - 2.4, DUR - 0.3, [n('D3'), n('F3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= ENGINE + INPUT SHAFT NOTES =================
// shaft phase: follows the engine phase while locked; while free it runs on its own. Before each lock-up the start phase
// is chosen (pass 1) so that the two notes meet in phase → clean unison.
const fe = (t) => 8 * K.ne(t) / 60, fsh = (t) => 8 * K.ni(t) / 60;
const PE = new Float64Array(N); { let p = 0; for (let i = 0; i < N; i++) { p += TAU * fe(i / SR) / SR; PE[i] = p; } }
const slipSeg = [[T.bite, T.lock], [T.ebite, T.elock], [T.sbite, T.slock]];
const startPh = slipSeg.map(([a, b]) => { const i0 = Math.round(a * SR), i1 = Math.round(b * SR); let p = 0; for (let i = i0; i < i1; i++) p += TAU * fsh(i / SR) / SR; return PE[i1] - p; });
{
  let ps = 0, pe2 = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, e = K.ne(t), s = K.ni(t), lock = K.locked(t);
    slipSeg.forEach(([a], j) => { if (i === Math.round(a * SR)) ps = startPh[j]; });
    if (lock) ps = PE[i]; else ps += TAU * fsh(t) / SR;
    const real = t >= T.s4, fade = Math.min(1, t / 0.8) * Math.min(1, (DUR - t) / 1.2);
    // engine note: 4th firing harmonic + overtones, slightly louder at real speed
    const pe = PE[i]; let v = 0; for (let h = 1; h <= 5; h++) v += Math.sin(h * pe + h * 0.7) / Math.pow(h, 1.1);
    const aE = (real ? 0.05 : 0.036) * (0.8 + 0.2 * clamp((e - 700) / 450)) * fade;
    // input shaft note (only while it turns)
    const aS = 0.042 * clamp(s / 250) * fade * (lock ? 0.55 : 1);
    S[i] += v * aE + (Math.sin(ps) + 0.25 * Math.sin(2 * ps + 0.3)) * aS;
    pe2 = pe;
  }
}
// ================= EVENTS FROM THE CLOCK =================
{ let pg = K.geo(0).gap, pp = K.pedal(0);
  for (let i = 1; i < N; i += 24) { const t = i / SR, g = K.geo(t).gap, p = K.pedal(t);
    if (pg < 0.4 && g >= 0.4) click(t, 2400, 0.09, 0.8);             // plate lets go of the disc
    if (pg > 0.4 && g <= 0.4 && t > 25) click(t, 1800, 0.08, 0.9);   // disc touches again (bite point)
    if (pp < 0.98 && p >= 0.98 && t > 20 && t < 30) { click(t, 360, 0.16, 2.2); thump(t, 90, 0.07, 14); }   // pedal on the floor
    pg = g; pp = p; } }
glide(T.pd0, T.pd1, 300, 520, 0.03);                                  // fluid pushed to the slave cylinder
glide(T.up0, T.bite, 520, 330, 0.02); glide(T.eup0, T.ebite, 520, 330, 0.018); glide(T.sp0, T.sp1, 300, 520, 0.02); glide(T.sup0, T.sbite, 520, 330, 0.016);
click(T.gsw, 1200, 0.09, 1.2); thump(T.gsw, 110, 0.06, 18);       // gear lever: 1st → 2nd, sleeve clicks in
for (const t of [T.lock, T.elock, T.slock]) { pluck(S, t, n('A5'), 0.06, 0.5); pluck(S, t + 0.09, n('D6'), 0.045, 0.6); }
// stall card: the "what if" engine note dives and dies
{ const t0 = T.stall + 0.6, L = Math.round(0.75 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = 133 * Math.pow(0.25, u * u); ph += TAU * f / SR; add(S, Math.round(t0 * SR) + k, (Math.sin(ph) + 0.4 * Math.sin(2 * ph)) * 0.05 * (1 - u)); } thump(T.stall + 1.3, 60, 0.12, 8); }
// scene glides
for (const t of [T.open, T.s1, T.s2, T.s3, T.s4, T.launch, T.shift, T.card]) glide(t - 0.3, t + 0.25, 480, 960, 0.022);
glide(T.ex0, T.ex1, 600, 900, 0.02); glide(T.asm0, T.asm1, 900, 600, 0.02); glide(T.face0, T.face0 + 0.45, 700, 1050, 0.016); glide(T.face1 - 0.45, T.face1, 1050, 700, 0.016);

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
