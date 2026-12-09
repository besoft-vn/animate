// Tonal-only sound for the stand-fan video (no noise layers). Deterministic, driven by qd-time.js.
//   motor hum: 100 Hz (mains 50 Hz × 2) + 200/300 Hz, louder when the rotor is stalled (one winding, dead capacitor).
//   blade-pass tone: 3 blades × rpm / 60 (58,6 Hz at speed 3) + harmonics, only where the real fan is shown; panned with the head swing.
//   field tone (×125 slow scenes): soft E4; pulses with |i| in the one-winding scene, steady and panned with the field angle once it rotates.
//   events: key clicks, capacitor chime, push glides (dead capacitor, two tries), unplug glide, gear ticks (big gear, 40 teeth) in the tuốc năng scene, clutch clicks.
//   Light music bed (D major, 88 BPM) throughout, pitched glides at the cuts.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../qd-time.js', import.meta.url), 'utf8'));
const K = globalThis.QD, T = K.T, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), L = new Float32Array(N), R = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const add2 = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * Math.sqrt((1 - pan) / 2); R[i] += v * Math.sqrt((1 + pan) / 2); } };
const addM = (i, v) => { if (i >= 0 && i < N) M[i] += v; };
function pad(t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); addM(i, v * e * amp / freqs.length); } }
function pluck(t, f, amp, dec = 0.6, pan = 0, toM = true) { const i0 = Math.round(t * SR), Ln = Math.round(dec * 3 * SR); for (let k = 0; k < Ln; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004), v = (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp; if (toM) addM(i0 + k, v); else add2(i0 + k, v, pan); } }
function bass(t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), Ln = Math.round(d * SR); for (let k = 0; k < Ln; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); addM(i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, pan = 0) { const i0 = Math.round(t0 * SR), Ln = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < Ln; k++) { const u = k / Ln, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add2(i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp, pan); } }
function click(t, f, amp, dec = 1, pan = 0) { const i0 = Math.round(t * SR), Ln = Math.round(0.08 * SR); for (let k = 0; k < Ln; k++) { const u = k / SR; add2(i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp, pan); } }
function thump(t, f, amp) { const i0 = Math.round(t * SR), Ln = Math.round(0.35 * SR); for (let k = 0; k < Ln; k++) { const u = k / SR; add2(i0 + k, Math.sin(TAU * f * (1 - 0.25 * Math.min(1, u * 4)) * u) * Math.exp(-u * 14) * Math.min(1, u / 0.002) * amp); } }

// ================= MUSIC (88 BPM, D major, soft) =================
const BEAT = 60 / 88, BAR = BEAT * 4;
const PROG = [['D3', 'F#3', 'A3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3']], ROOT = ['D2', 'B1', 'G1', 'A1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F#3', 'A3', 'D4'] : PROG[b % 4];
  pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  bass(t0, n(ROOT[b % 4]), 0.05, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.018, 0.45); }
}
pad(DUR - 2.4, DUR - 0.3, [n('D3'), n('F#3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= CONTINUOUS LAYERS =================
// hum level per scene (0 = motor off in the exploded view)
function humLevel(t) {
  if (t < T.s2) return 0.8 * clamp(K.rpm(t) / 300) * (t >= T.p1 ? 1 : 0);
  if (t < T.s3) return 0;
  if (t < T.s4) return 1.4;                                     // one winding: stalled, loud hum
  if (t < T.s6) return 0.7;
  if (t < T.s7) return K.stalled6(t) ? 1.6 : t >= T.off1 && t < T.try2 ? 0.2 : 1.0;   // dead capacitor: buzz while stalled, quiet when unplugged
  return 0.8;
}
const realFan = (t) => (t < T.s2 || t >= T.s7);                  // scenes with the real fan running (blade-pass tone)
{
  let ph1 = 0, ph2 = 0, ph3 = 0, pb = 0, pf = 0, hl = 0, bl = 0, fl = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, fade = Math.min(1, t / 0.4) * Math.min(1, (DUR - t) / 1.5);
    hl += (humLevel(t) - hl) * 0.0004;                           // smoothed levels (≈50 ms)
    ph1 += TAU * 100 / SR; ph2 += TAU * 200 / SR; ph3 += TAU * 300 / SR;
    add2(i, (Math.sin(ph1) + 0.4 * Math.sin(ph2) + 0.15 * Math.sin(ph3)) * 0.02 * hl * fade);
    // blade pass
    const rp = K.rpm(t), bt = realFan(t) ? (rp / 1172) ** 2 : 0;
    bl += (bt - bl) * 0.0004;
    const fb = 3 * rp / 60; pb += TAU * fb / SR;
    const pan = (t < T.s2 || t >= T.s9) ? 0.6 * Math.sin(K.theta(t)) : 0;
    if (bl > 0.002) add2(i, (0.5 * Math.sin(pb) + 0.6 * Math.sin(2 * pb + 0.3) + 0.4 * Math.sin(3 * pb + 0.9) + 0.25 * Math.sin(4 * pb + 1.7)) * 0.03 * bl * fade, pan);
    // field tone in the slowed electrical scenes
    let ft = 0, fpan = 0;
    if (t >= T.s3 && t < T.s4) ft = Math.abs(K.iMain(t));
    else if (t >= T.s4 && t < T.s6) { const iM = K.iMain(t), iA = K.iAux(t); ft = Math.hypot(iM, iA); fpan = 0.7 * iA; }
    else if (t >= T.s6 && t < T.s7) ft = K.unplug6(t) ? 0 : Math.abs(K.iMain(t));
    fl += (ft - fl) * 0.002;
    pf += TAU * n('E4') / SR;
    if (fl > 0.003) add2(i, (Math.sin(pf) + 0.3 * Math.sin(2 * pf)) * 0.018 * fl, fpan);
  }
}
// ================= EVENTS =================
click(T.p1, 2100, 0.07, 0.9); thump(T.p1, 160, 0.08);                                   // key 3 (hook)
for (const tk of [T.k1, T.k2, T.k3]) { click(tk, 2100, 0.07, 0.9); thump(tk, 160, 0.07); }
for (let k = 0; k < 3; k++) pluck(T.cap + k * 0.12, n(['A4', 'C#5', 'E5'][k]), 0.03, 0.5, 0, false);   // capacitor connected
glide(T.pushL - 0.3, T.pushL + 0.3, n('A3'), n('E4'), 0.035, -0.4); glide(T.off1, T.off1 + 0.3, n('E4'), n('A3'), 0.025); glide(T.pushR - 0.3, T.pushR + 0.3, n('A3'), n('E4'), 0.035, 0.4);
{ // gear ticks: one per big-gear tooth (40 per crank turn), only while the clutch is engaged
  let last = Math.floor(K.crankRev(T.s8) * 40);
  for (let i = Math.round(T.s8 * SR); i < Math.round((T.s9 - 0.05) * SR); i += 48) {
    const t = i / SR, c = Math.floor(K.crankRev(t) * 40);
    if (c !== last) { click(t, 2600, 0.02, 0.6, 0.2); last = c; }
  }
}
click(T.cl0, 1500, 0.08, 1.2); click(T.cl0 + 0.02, 900, 0.05, 1.2); click(T.cl1, 1800, 0.08, 1.2); click(T.cl1 + 0.02, 1100, 0.05, 1.2);
for (const t of [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.card]) glide(t - 0.3, t + 0.25, 440, 880, 0.018);
for (let k = 0; k < 3; k++) pluck(T.card + 0.2 + k * 0.35, n(['D5', 'F#5', 'A5'][k]), 0.03, 0.6);

// ---- mix + write
const out = new Float32Array(N * 2), dd = Math.round(0.011 * SR);
for (let i = 0; i < N; i++) { const m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = m * 0.9 + mr * 0.1 + L[i]; out[2 * i + 1] = mr * 0.9 + m * 0.1 + R[i]; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3));
