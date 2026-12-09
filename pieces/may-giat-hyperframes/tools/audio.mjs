// Tonal-only sound for the washing-machine video (no noise layers). Deterministic, driven by mg-time.js.
//   music bed: G major, 90 BPM, soft pad + bass + plucks, no gap > 1 s.
//   scene 1: clothes drop (soft low thumps), lid click, Start key click + two-tone beep.
//   fill: valve solenoid thunk, pitched "glug" bubbles (sine chirps) rising with the level, pressure-switch click.
//   wash: motor hum 100/200 Hz + whine at the shaft rate ×8 (1 400 v/ph → 187 Hz), gated by the 1 s on / 0,5 s off rhythm; relay click per stroke.
//   motor scene: field tone (E4) following |B|, panned with the field; relay clicks. clutch scene: hum + whine following motor rpm, lever clunk.
//   drain: falling glugs. spin: rising tone ×16 of the basket rate (700 v/ph → 187 Hz). imbalance: thump once per basket turn (grows), bang, 3 beeps.
//   programme: soft clock ticks. end: chime.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../mg-time.js', import.meta.url), 'utf8'));
const K = globalThis.MG, T = K.T, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), L = new Float32Array(N), R = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const frac = (x) => x - Math.floor(x);
const hash = (i) => frac(Math.sin(i * 127.1 + 311.7) * 43758.5453);
const add2 = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * Math.sqrt((1 - pan) / 2); R[i] += v * Math.sqrt((1 + pan) / 2); } };
const addM = (i, v) => { if (i >= 0 && i < N) M[i] += v; };
function pad(t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); addM(i, v * e * amp / freqs.length); } }
function pluck(t, f, amp, dec = 0.6, pan = 0, toM = true) { const i0 = Math.round(t * SR), Ln = Math.round(dec * 3 * SR); for (let k = 0; k < Ln; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004), v = (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp; if (toM) addM(i0 + k, v); else add2(i0 + k, v, pan); } }
function bass(t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), Ln = Math.round(d * SR); for (let k = 0; k < Ln; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); addM(i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp, pan = 0) { const i0 = Math.round(t0 * SR), Ln = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < Ln; k++) { const u = k / Ln, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add2(i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp, pan); } }
function click(t, f, amp, dec = 1, pan = 0) { const i0 = Math.round(t * SR), Ln = Math.round(0.08 * SR); for (let k = 0; k < Ln; k++) { const u = k / SR; add2(i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 700 / dec) + 0.5 * Math.sin(TAU * f * 1.6 * u) * Math.exp(-u * 1100 / dec)) * amp, pan); } }
function thump(t, f, amp, dec = 14) { const i0 = Math.round(t * SR), Ln = Math.round(0.4 * SR); for (let k = 0; k < Ln; k++) { const u = k / SR; add2(i0 + k, Math.sin(TAU * f * (1 - 0.25 * Math.min(1, u * 4)) * u) * Math.exp(-u * dec) * Math.min(1, u / 0.002) * amp); } }
function beep(t, f, d, amp) { const i0 = Math.round(t * SR), Ln = Math.round(d * SR); for (let k = 0; k < Ln; k++) { const u = k / SR, e = Math.min(1, u / 0.006) * Math.min(1, (d - u) / 0.012); add2(i0 + k, (Math.sin(TAU * f * u) + 0.2 * Math.sin(TAU * 3 * f * u)) * e * amp); } }
function glug(t, f0, f1, amp, pan = 0) { const i0 = Math.round(t * SR), Ln = Math.round(0.09 * SR); let ph = 0; for (let k = 0; k < Ln; k++) { const u = k / Ln, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add2(i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) * amp, pan); } }

// ================= MUSIC (90 BPM, G major, soft) =================
const BEAT = 60 / 90, BAR = BEAT * 4;
const PROG = [['G3', 'B3', 'D4'], ['E3', 'G3', 'B3'], ['C3', 'E3', 'G3'], ['D3', 'F#3', 'A3']], ROOT = ['G2', 'E2', 'C2', 'D2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['G3', 'B3', 'D4', 'G4'] : PROG[b % 4];
  pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.032);
  bass(t0, n(ROOT[b % 4]), 0.05, 1.4);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluck(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.016, 0.45); }
}
pad(DUR - 2.4, DUR - 0.3, [n('G3'), n('B3'), n('D4'), n('G4')], 0.045, 0.5, 0.3);

// ================= CONTINUOUS LAYERS =================
// motor hum level and whine pitch per scene
function motor(t) {                                  // → [hum level, whine Hz, whine level]
  if (t >= T.s4 && t < T.s5) { const on = K.washOn(t) ? 1 : 0, r = Math.abs(K.washRpm(t)) / K.WASH_RPM; return [0.9 * on, 187 * (0.6 + 0.4 * r), 0.8 * r]; }
  if (t >= T.s5 && t < T.s6) return [K.relay(t) ? 0.6 : 0, 0, 0];
  if (t >= T.s6 && t < T.s7) { const r = K.motor6(t) / 1400, on = t < T.m6off || t >= T.m6on ? 1 : 0; return [0.8 * on, 187 * Math.max(0.2, r), 0.7 * r]; }
  if (t >= T.sp0 && t < T.s8) { const r = K.spinRpm(t) / 700; return [0.7 * clamp(r * 5), 0, 0]; }
  if (t >= T.s8 && t < T.s9) { const r = K.rpm8(t) / 100; return [0.7 * (t < T.hit || t >= T.u1 ? clamp(r * 3) : 0), 0, 0]; }
  return [0, 0, 0];
}
function spinTone(t) {                               // basket tone: [Hz, level]
  if (t >= T.sp0 && t < T.s8) { const r = K.spinRpm(t); return [Math.max(30, 16 * r / 60), clamp(r / 200)]; }
  if (t >= T.s8 && t < T.s9) { const r = K.rpm8(t); return [Math.max(30, 64 * r / 60), clamp(r / 40)]; }
  return [60, 0];
}
{
  let ph1 = 0, ph2 = 0, pw = 0, ps = 0, pf = 0, hl = 0, wl = 0, sl = 0, fl = 0, wf = 120, sf = 60;
  for (let i = 0; i < N; i++) {
    const t = i / SR, fade = Math.min(1, t / 0.4) * Math.min(1, (DUR - t) / 1.5);
    const [h, wHz, w] = motor(t);
    hl += (h - hl) * 0.0006; wl += (w - wl) * 0.0006; if (wHz > 0) wf += (wHz - wf) * 0.001;
    ph1 += TAU * 100 / SR; ph2 += TAU * 200 / SR; pw += TAU * wf / SR;
    add2(i, (Math.sin(ph1) + 0.35 * Math.sin(ph2)) * 0.022 * hl * fade);
    if (wl > 0.002) add2(i, (Math.sin(pw) + 0.3 * Math.sin(2 * pw)) * 0.014 * wl * fade, 0.2);
    const [sHz, s] = spinTone(t);
    sl += (s - sl) * 0.0006; sf += (sHz - sf) * 0.002; ps += TAU * sf / SR;
    if (sl > 0.002) add2(i, (0.7 * Math.sin(ps) + 0.5 * Math.sin(2 * ps + 0.4) + 0.25 * Math.sin(3 * ps + 1.1)) * 0.03 * sl * fade);
    // field tone in the slowed motor scene
    let ft = 0, fpan = 0;
    if (t >= T.s5 && t < T.s6) { const B = K.field(t); ft = Math.hypot(B[0], B[1]); fpan = 0.7 * B[0]; }
    fl += (ft - fl) * 0.002; pf += TAU * n('E4') / SR;
    if (fl > 0.003) add2(i, (Math.sin(pf) + 0.3 * Math.sin(2 * pf)) * 0.018 * fl, fpan);
  }
}
// ================= EVENTS =================
// 1. outside
for (let i = 0; i < 5; i++) thump(T.cl0 + i * 0.25 + 0.5, 110 + 15 * i, 0.05, 18);
click(T.lid1, 1500, 0.06, 1.1); thump(T.lid1, 140, 0.05);
click(T.press, 2100, 0.07, 0.9); beep(T.press + 0.06, 2000, 0.09, 0.03); beep(T.press + 0.18, 2500, 0.12, 0.03);
// 2. inside: parts separate / go back
glide(T.ex0, T.ex1, n('D4'), n('A4'), 0.02); glide(T.ex2, T.ex3, n('A4'), n('D4'), 0.02);
// 3. fill
click(T.v0, 900, 0.06, 1.3); thump(T.v0, 120, 0.04);
for (let tt = T.v0 + 0.1, j = 0; tt < T.v1; tt += 0.11 + 0.06 * hash(j), j++) { const lv = (K.level(tt) - 300) / 340; glug(tt, 280 + 260 * lv + 60 * hash(j + 5), 420 + 300 * lv + 80 * hash(j + 7), 0.03, 0.3 * (hash(j + 2) - 0.5)); }
click(T.v1, 2400, 0.07, 0.8); click(T.v1 + 0.04, 900, 0.05, 1.3);
// 4. wash: relay click at each stroke start, soft sloshing glugs while turning
for (let k = 0; k < 6; k++) { const ts = T.w0 + k * (K.ON + K.OFF); if (ts < T.s5) click(ts, 1700, 0.04, 0.9, k % 2 ? 0.3 : -0.3); }
for (let tt = T.w0, j = 0; tt < T.s5; tt += 0.17, j++) { const r = Math.abs(K.washRpm(tt)) / K.WASH_RPM; if (r > 0.3) glug(tt + 0.05 * hash(j), 160 + 80 * hash(j), 230 + 90 * hash(j + 1), 0.022 * r, K.washRpm(tt) > 0 ? 0.3 : -0.3); }
// 5. motor: relay clicks
click(T.fw, 1700, 0.06, 0.9, -0.3); click(T.off5, 1300, 0.05, 0.9); click(T.rv, 1700, 0.06, 0.9, 0.3);
// 6. clutch: motor off, lever clunk, motor on
click(T.m6off, 1300, 0.04, 0.9); thump(T.lever, 95, 0.07); click(T.lever + 0.02, 800, 0.06, 1.4); click(T.m6on, 1700, 0.05, 0.9);
for (let tt = T.lever + 0.25, j = 0; tt < T.s7 - 0.1; tt += 0.16, j++) glug(tt, 330 - 60 * hash(j), 200 - 40 * hash(j + 3), 0.02, -0.4);
// 7. drain (falling glugs), spin droplets (tiny high plinks)
for (let tt = T.dr0 + 0.1, j = 0; tt < T.dr1; tt += 0.1 + 0.05 * hash(j + 11), j++) { const lv = (K.level(tt) - 300) / 340; glug(tt, 260 + 220 * lv, 160 + 150 * lv, 0.03, -0.4); }
for (let tt = T.sp0 + 0.6, j = 0; tt < T.s8 - 0.05; tt += 0.07, j++) { const r = K.spinRpm(tt) / 700; if (r > 0.25) pluck(tt, 1600 + 900 * hash(j), 0.006 * r, 0.05, 0.8 * (hash(j + 3) - 0.5), false); }
// 8. imbalance: one thump per basket turn while the tub swings, bang at the switch, three beeps, spread glide
{ let last = Math.floor(K.baskRev(T.u0));
  for (let i = Math.round(T.u0 * SR); i < Math.round(T.hit * SR); i += 48) { const t = i / SR, c = Math.floor(K.baskRev(t)); if (c !== last) { last = c; const a = K.orbit8(t) / 30; if (a > 0.08) thump(t, 70 + 20 * a, 0.03 + 0.09 * a, 12); } } }
thump(T.hit, 85, 0.13, 9); click(T.hit, 600, 0.08, 1.6);
for (let k = 0; k < 3; k++) beep(T.beep + k * 0.25, 1900, 0.14, 0.035);
glide(T.fix0, T.fix1, n('B4'), n('G5'), 0.02, -0.3); glide(T.fix0 + 0.1, T.fix1, n('B4'), n('D5'), 0.02, 0.3);
click(T.u1, 2100, 0.05, 0.9);
// 9. programme: soft clock ticks
for (let tt = T.s9 + 0.3, j = 0; tt < T.card - 0.2; tt += 0.25, j++) click(tt, j % 4 ? 1400 : 1900, 0.022, 0.6, j % 2 ? 0.2 : -0.2);
// cuts + end chime
for (const t of [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.card]) glide(t - 0.3, t + 0.25, 440, 880, 0.016);
for (let k = 0; k < 3; k++) pluck(T.card + 0.2 + k * 0.35, n(['G5', 'B5', 'D6'][k]), 0.028, 0.6);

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
