// Tonal-only sound for the starter video (no noise layers). Deterministic, driven by kd-time.js.
//   key detents: short sine ticks; solenoid: "clack" (contacts close + plunger stop) and "clunk" on return;
//   cranking: pinion/ring mesh whine at the REAL mesh rate f = 115 × rpm / 60 (≈383 Hz at 200 rpm), amplitude-modulated
//   by the compression rhythm 2 × rpm / 60 (≈6.7 Hz), plus a soft armature hum (≈213 Hz) and the planetary mesh (48 teeth);
//   firing: low thumps, then the idle note (firing rate 2 × rpm / 60 with harmonics); the whine rises with the ring gear
//   while the pinion overruns ("zing") and stops when it leaves mesh. Light music bed (A minor, 100 BPM), glides at scene changes.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../kd-time.js', import.meta.url), 'utf8'));
const K = globalThis.KD, T = K.T, DUR = K.DUR;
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
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.05 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp); } }
function thump(t, f0, amp, dec = 9) { const i0 = Math.round(t * SR), L = Math.round(0.5 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, f = f0 * (1 + 1.2 * Math.exp(-u * 30)); ph += TAU * f / SR; add(S, i0 + k, (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * Math.exp(-u * dec) * Math.min(1, u / 0.003) * amp); } }
const clack = (t, amp = 1) => { click(t, 1250, 0.32 * amp, 1.6); click(t + 0.004, 2900, 0.16 * amp); thump(t, 95, 0.22 * amp, 14); };
const clunk = (t, amp = 1) => { click(t, 760, 0.25 * amp, 1.8); thump(t, 80, 0.2 * amp, 12); };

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

// ================= EVENTS FROM THE CLOCK =================
// key detents (each crossing of LOCK/ACC/ON/START)
{ let p = K.keyPos(0); for (let i = 1; i < N; i += 24) { const t = i / SR, q = K.keyPos(t); if (Math.floor(q + 0.02) !== Math.floor(p + 0.02) && Math.abs(q - p) > 0) click(t, 3200, 0.07, 0.6); p = q; } }
// solenoid events from the stroke: contacts close (clack), plunger home again (clunk)
{ let p = 0; for (let i = 1; i < N; i += 12) { const t = i / SR, q = K.stroke(t);
    if (p < K.CLOSE && q >= K.CLOSE) clack(t, K.REAL(t) ? 1.1 : 1);
    if (p > 0.02 && q <= 0.02 && t > 30) clunk(t, K.REAL(t) ? 0.9 : 1);
    if (p < K.MEET && q >= K.MEET && !K.REAL(t)) click(t, 2200, 0.08, 0.8);          // pinion tooth meets the ring gear
    p = q; } }
// step 1: coils energised — soft hum (blue), rising with the plunger pull
{ let ph = 0; const a0 = Math.round(T.key * SR), a1 = Math.round(20.6 * SR); for (let i = a0; i < a1; i++) { const t = i / SR, u = K.stroke(t), f = 120 + 120 * u; ph += TAU * f / SR; S[i] += (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * (0.012 + 0.03 * u) * Math.min(1, (t - T.key) / 0.3) * Math.min(1, (20.6 - t) / 0.1); } }
// armature creep ticks (commutator segments passing the brushes, slowed scene)
{ let p = K.ang.ARM(T.pull0); for (let i = Math.round(T.pull0 * SR); i < Math.round(20.4 * SR); i += 24) { const t = i / SR, q = K.ang.ARM(t); if (Math.floor(q / (360 / 22)) !== Math.floor(p / (360 / 22))) click(t, 1500, 0.035, 0.5); p = q; } }
// cranking + running: mesh whine (real rate), compression rhythm, armature hum, planetary mesh, idle note
{ let pw = 0, pa = 0, pp = 0, pe = 0, fade = 1;
  for (let i = 0; i < N; i++) {
    const t = i / SR, rpm = K.rpm(t), mesh = K.meshAmt(t), fire = K.REAL(t) ? T.rfire : T.fire;
    // in the slowed run the engine keeps idling until the dissolve to the real-speed scene
    fade = !K.REAL(t) && t > 42.2 ? Math.max(0, 1 - (t - 42.2) / 0.5) : 1;
    if (rpm <= 0) continue;
    const crank = t < fire, comp = 2 * rpm / 60;
    // whine: pinion ↔ ring gear mesh
    const fw = K.ZR * rpm / 60; pw += TAU * fw / SR;
    const am = crank ? 0.55 + 0.45 * Math.sin(TAU * comp * t) : 1;
    const wA = (mesh > 0.3 ? 1 : 0) * (crank ? 0.05 : K.REAL(t) ? 0.05 * Math.max(0, 1 - (t - fire) / 0.06) : 0.026) * Math.min(1, (rpm - 0) / 60);   // ending: whine stops when the engine fires
    S[i] += (Math.sin(pw) + 0.35 * Math.sin(2 * pw + 0.4) + 0.12 * Math.sin(3 * pw)) * wA * am * fade;
    // armature hum (real armature speed while the motor is fed)
    if (K.iMain(t)) { const fa = rpm * K.ITOT / 60 * (crank ? 1 : 1.15); pa += TAU * fa / SR; pp += TAU * fa / K.IPL * K.ZRI / 60 * 60 / SR * (1 / 1); S[i] += (Math.sin(pa) * 0.022 + Math.sin(pp) * 0.006) * am * fade; }
    // idle note after firing
    if (!crank) { const fe = comp; pe += TAU * fe / SR; let v = 0; for (let h = 1; h <= 10; h++) v += Math.sin(h * pe + h * 0.9) / Math.pow(h, 0.7) * (h % 2 ? 1 : 0.7); S[i] += v * (K.REAL(t) ? 0.05 : 0.028) * Math.min(1, (t - fire) / 0.15) * fade; }   // idle: firing rate 2 × rpm / 60 ≈ 23 Hz + harmonics
  } }
// firing thumps
for (const t of [T.fire, T.fire + 0.15, T.fire + 0.27]) thump(t, 60, 0.2, 6);
{ let p = K.ang.ENG(T.rfire); for (let i = Math.round(T.rfire * SR); i < Math.round((T.rfire + 0.35) * SR); i += 12) { const t = i / SR, q = K.ang.ENG(t); if (Math.floor(q / 180) !== Math.floor(p / 180)) thump(t, 58, 0.14, 10); p = q; } }
// scene glides
for (const t of [T.open, T.parts, T.gB, T.gC, T.ex, T.s1, T.s3, T.s4 + 0.1, 42.6, T.slow1 + 0.2, T.card]) glide(t - 0.3, t + 0.25, 480, 960, 0.025);
glide(13.5, 14.1, 900, 600, 0.02); glide(14.5, 15.1, 600, 900, 0.02);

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
