// Sound for "Băng qua đường sắt khi tàu tới" (no narration). Every effect sits on an event of ds-time.js (same clock as the picture).
// The listener is the camera of each moment (cams(t).main.pos): train sounds fall off with distance and carry a Doppler shift.
//   bed: soft tense music, D minor, 80 BPM, the whole way (ducked under the crash, never silent).
//   crossing bell: metallic "ding" ≈ 2,5 strikes/s while lamps are on (crossing(t).on), louder near the signal posts.
//   locomotive: diesel hum (harmonics of ≈ 30 Hz crank rate, firing ≈ 180 Hz band), louder as the train comes closer.
//   rail joints: one "tắc" per axle per rail joint (12,5 m rails), only joints near the listener.
//   horn: two-tone air horn chord at the horn events; screech: steel wheels on rails while braking (S4, S5 strong, S7 lighter).
//   crash (S5, on the white flash): low boom + inharmonic clang + ≤ 0,35 s band-limited noise burst, then a ringing tail; bell keeps going.
//   cues: plucks for hero numbers, tense interval on "✕", bright plucks on "✓", pitched swish on cuts, end chord.
// usage: node tools/audio.mjs → audio-raw.wav; then: ffmpeg -y -i audio-raw.wav -af "volume=GAIN,alimiter=limit=0.89:level=false" audio.wav
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../ds-time.js', import.meta.url), 'utf8'));
const K = globalThis.DS, T = K.T, S = K.S, DUR = K.DUR, X = K.X;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), XL = new Float32Array(N), XR = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const sc = (t) => K.scene(t);
const addM = (i, v) => { if (i >= 0 && i < N) M[i] += v; };
const addX = (i, v, pan = 0) => { if (i >= 0 && i < N) { XL[i] += v * Math.min(1, 1 - pan); XR[i] += v * Math.min(1, 1 + pan); } };
let seed = 987654; const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296 * 2 - 1; };

// ---- listener geometry (cached at 200 Hz)
const CR = 200, NC = Math.ceil(DUR * CR) + 2, CAM = [], TR = [];
for (let k = 0; k < NC; k++) { const t = Math.min(DUR - 1e-3, k / CR); CAM.push(K.cams(t).main.pos); TR.push(K.train(t)); }
const at = (arr, t) => arr[clamp(Math.round(t * CR), 0, NC - 1)];
const dist3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
// scene 4 is a far overview (≈ 300 m away): lift its train sounds so the braking still reads
const near = (t, d, ref = 25) => (sc(t) === 4 ? 3.2 : 1) / (1 + d / ref);
const locoPos = (t) => { const tr = at(TR, t); return [tr.x, 3.0, 0]; };
const locoD = (t) => (at(TR, t).hidden ? 1e9 : dist3(at(CAM, t), locoPos(t)));
const dopp = (t) => { const dd = (locoD(t + 0.02) - locoD(t - 0.02)) / 0.04; return 343 / (343 + clamp(dd, -60, 60)); };
// pre-impact suck-out: horn, squeal and bell drop ≈ 8 dB over the last 120 ms before contact, so the crash punches
const pre = (t) => (t < T.hit5 && t > T.hit5 - 0.2 ? 1 - 0.6 * seg(t, T.hit5 - 0.12, T.hit5 - 0.03) : 1);
const panX = (t, p) => clamp((p[0] - at(CAM, t)[0]) / 60, -0.6, 0.6) * 0;

function pad(t0, t1, freqs, amp, att = 1.0, rel = 1.3, duck = null) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1) * (duck ? duck(t) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); addM(i, v * e * amp / freqs.length); } }
function pluckM(t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); addM(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function pluckX(t, f, amp, dec = 0.6, pan = 0) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); addX(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp, pan); } }
function bass(t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); addM(i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; addX(i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) ** 1.5 * amp); } }
function tone(t0, t1, fF, aF, harm, pan = 0) { const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let ph = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = aF(t); ph += TAU * fF(t) / SR; if (a > 1e-6) { let v = 0; for (let h = 0; h < harm.length; h++) v += harm[h] * Math.sin((h + 1) * ph + h * 0.7); addX(i, v * a, typeof pan === 'function' ? pan(t) : pan); } } }
// struck metal: inharmonic partials with their own decay times
function strike(t, f0, parts, amp, pan = 0) { const i0 = Math.round(t * SR); const L = Math.round(Math.max(...parts.map((p) => p[2])) * 5 * SR); for (let k = 0; k < L; k++) { const u = k / SR, a0 = Math.min(1, u / 0.0015); let v = 0; for (const [r, g, d] of parts) v += g * Math.sin(TAU * f0 * r * u + r) * Math.exp(-u / d); addX(i0 + k, v * a0 * amp, pan); } }

// ================= MUSIC (80 BPM, D minor, soft) — ducked around the crash =================
const duck = (t) => 1 - 0.75 * seg(t, T.hit5 - 0.05, T.hit5) * (1 - seg(t, T.hit5 + 1.6, T.hit5 + 3.2));
const BEAT = 60 / 80, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['G2', 'Bb2', 'D3'], ['A2', 'C#3', 'E3']], ROOT = ['D2', 'Bb1', 'G1', 'A1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 1.5, ch = last ? ['D3', 'F3', 'A3', 'D4'] : PROG[b % 4];
  pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.045, 1.0, 1.3, duck);
  if (!(t0 > T.hit5 - BAR && t0 < T.hit5 + 1.6)) bass(t0, n(ROOT[b % 4]), 0.04, 1.5);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; if (Math.abs(t - T.hit5 - 0.8) < 1.0) continue; pluckM(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.014 * duck(t), 0.45); }
}

// ================= CROSSING BELL (while the lamps flash) =================
const SIG = [[X.sigX, 3.2, X.sigZ], [-X.sigX, 3.2, -X.sigZ]];
const bellA = (t) => { const c = at(CAM, t), d = Math.min(dist3(c, SIG[0]), dist3(c, SIG[1])); return 0.11 / (1 + d / 9); };
const BELLP = [[1, 1, 0.22], [2.76, 0.45, 0.12], [5.4, 0.25, 0.06], [8.9, 0.12, 0.03]];
for (let t = 0; t < DUR; t += 0.4) {
  if (!K.crossing(t).on) continue;
  const s = sc(t), endFade = s === 7 ? 1 - seg(t, T.card8 - 1.5, T.card8) : 1;
  strike(t, 1180, BELLP, bellA(t) * endFade * pre(t) * (t > T.horn5 && t < T.hit5 ? 0.6 : 1), 0.15);
}

// ================= LOCOMOTIVE: diesel hum, louder as it comes (1/d), Doppler =================
const engA = (t) => { const tr = at(TR, t); if (tr.hidden || tr.frozen) return 0; return 0.16 * near(t, locoD(t), 18) * Math.min(1, t / 0.4) * pre(t) * (sc(t) === 5 ? 0.7 : 1); };
tone(0, DUR, (t) => 30 * dopp(t), engA, [0.5, 0.9, 0.8, 0.6, 0.55, 1.0, 0.45, 0.3, 0.2, 0.25, 0.12, 0.3]);

// ================= RAIL JOINTS: "tắc" per axle per joint (12,5 m rails), only joints within 70 m of the listener =================
{
  const J = 12.5, step = 1 / 2000; const last = K.AXLES.map(() => null);
  for (let t = 0; t < DUR; t += step) {
    const tr = at(TR, t); if (tr.hidden || tr.frozen) { last.fill(null); continue; }
    const tx = K.train(t).x, c = at(CAM, t);
    K.AXLES.forEach((ax, i) => {
      const x = tx - ax, j = Math.floor(x / J);
      if (last[i] !== null && j !== last[i]) {
        const jx = Math.max(j, last[i]) * J, d = dist3(c, [jx, 0.2, 0]);
        if (d < 70 || sc(t) === 4) { const a = 0.22 * near(t, d, 10) * (i % 2 ? 0.8 : 1); strike(t, 260 + 40 * (i % 3), [[1, 1, 0.012], [2.3, 0.6, 0.008], [4.1, 0.35, 0.005]], a, 0); }
      }
      last[i] = j;
    });
  }
}

// ================= HORN: two-tone air horn chord (≈ 311 + 370 Hz with harmonics), level by distance =================
const HORNS = [[3.6, 5.0], [21.6, 22.8], [23.2, 24.6], [T.horn5, T.horn5 + 1.6], [T.horn5 + 1.8, T.hit5], [S[5] + 0.3, S[5] + 1.0], [T.horn7, T.horn7 + 1.3], [T.horn7 + 1.5, S[7] - 0.2]];
for (const [a, b] of HORNS) {
  const env = (t) => Math.min(1, (t - a) / 0.06) * Math.min(1, (b - t) / 0.12);
  const amp = (t) => 0.2 * env(t) * near(t, locoD(t), 22) * pre(t) * (sc(t) === 5 ? 0.55 : 1);
  for (const f of [311, 370]) tone(a, b, (t) => f * dopp(t), amp, [1, 0.6, 0.45, 0.3, 0.2, 0.12]);
}

// ================= BRAKE SCREECH: steel wheels, pitched squeal with slow wander; S5 strong, S7 lighter, S4 distant =================
{
  const bA = (t) => { const tr = at(TR, t), s = sc(t); if (!tr.brake || tr.hidden) return 0;
    const ramp = s === 5 ? seg(t, T.brake5, T.brake5 + 0.5) : s === 7 ? seg(t, T.brake7, T.brake7 + 0.8) : seg(t, T.brake4 + 0.75, T.brake4 + 1.2);
    const k = s === 5 ? 0.085 : s === 7 ? 0.07 : 0.05; return k * ramp * near(t, locoD(t), 30) * (s === 7 ? 1 - seg(t, S[7] - 0.4, S[7]) : 1) * pre(t); };
  tone(0, DUR, (t) => 2650 + 140 * Math.sin(TAU * 0.7 * t) + 60 * Math.sin(TAU * 3.1 * t), bA, [1, 0.25, 0.08]);
  tone(0, DUR, (t) => 3420 + 90 * Math.sin(TAU * 0.53 * t + 1), (t) => 0.55 * bA(t), [1, 0.2]);
  tone(0, DUR, (t) => 1890 + 70 * Math.sin(TAU * 1.3 * t + 2), (t) => 0.4 * bA(t), [1, 0.3]);
}

// ================= CRASH at contact (white flash) + ringing tail =================
{
  const t0 = T.hit5;
  // low boom: falling sine 70 → 32 Hz
  { const i0 = Math.round(t0 * SR), L = Math.round(1.4 * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / SR, f = 32 + 38 * Math.exp(-u * 5); ph += TAU * f / SR; addX(i0 + k, Math.sin(ph) * Math.exp(-u * 2.6) * Math.min(1, u / 0.003) * 0.6); } }
  // hard metallic clang (inharmonic), long ringing tail on the low partials
  strike(t0, 173, [[1, 1, 0.9], [2.41, 0.8, 0.6], [3.87, 0.6, 0.45], [5.93, 0.45, 0.25], [8.12, 0.35, 0.12], [11.7, 0.3, 0.06]], 0.32, 0);
  strike(t0 + 0.012, 241, [[1, 0.8, 0.5], [2.93, 0.6, 0.3], [6.1, 0.5, 0.1]], 0.22, 0.2);
  strike(t0 + 0.09, 410, [[1, 0.7, 0.2], [2.6, 0.5, 0.1], [5.2, 0.4, 0.05]], 0.25, -0.25);
  // ≤ 0,35 s band-limited impact noise (the one non-pitched element, clear fast-decaying envelope)
  { const i0 = Math.round(t0 * SR), L = Math.round(0.35 * SR); let lp = 0, lp2 = 0; for (let k = 0; k < L; k++) { const u = k / SR, e = Math.min(1, u / 0.002) * Math.exp(-u / 0.07); lp += 0.5 * (rnd() - lp); lp2 += 0.08 * (lp - lp2); addX(i0 + k, (lp - lp2) * e * 1.1, 0); } }
  // ringing tail (detuned beating partials fading over ≈ 2,5 s) so nothing falls silent before the bell/music come back up
  tone(t0 + 0.1, t0 + 3.0, () => 173 * 2.41, (t) => 0.05 * Math.exp(-(t - t0) / 0.9), [1, 0.3]);
  tone(t0 + 0.1, t0 + 3.0, () => 173 * 2.44, (t) => 0.04 * Math.exp(-(t - t0) / 0.9), [1]);
}

// ================= MOTORBIKE hum while "you" ride =================
const bikeV = (t) => { const s = sc(t); if (s === 1 || s === 5 || s === 6) return K.rider(t).v || 0; return 0; };
tone(0, DUR, (t) => 38 + 3.2 * bikeV(t), (t) => 0.02 * clamp(bikeV(t) / 2), [1, 0.7, 0.45, 0.3, 0.2], -0.2);

// ================= cues =================
const HERO = [T.hero2, T.hero3, T.hero4, T.hero6, T.hero7];
HERO.forEach((t, i) => { pluckX(t, n(['A5', 'D6', 'F5', 'A5', 'D6'][i]), 0.026, 0.7); pluckX(t + 0.03, n('D5'), 0.014, 0.6); });
pluckX(T.x5 + 0.3, n('E5'), 0.03, 0.9); pluckX(T.x5 + 0.35, n('Bb4'), 0.022, 0.9);       // "✕" moment: tense tritone
pluckX(T.rise6[0] + 1.3, n('D6'), 0.024, 0.6); pluckX(T.safe7, n('F6'), 0.022, 0.6);     // ✓ moments
for (let k = 0; k < 3; k++) pluckX(T.card8 + 0.4 + k * 0.3, n(['D5', 'F5', 'A5'][k]), 0.045, 0.9);
for (const t of S.slice(1, K.NS)) glide(t - 0.28, t + 0.22, 440, 880, 0.016);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const t = i / SR, fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8) * (t >= S[5] && t < S[5] + 0.15 ? 0.15 + 0.85 * (t - S[5]) / 0.15 : 1), dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = (m * 0.9 + mr * 0.1 + XL[i]) * fade; out[2 * i + 1] = (mr * 0.9 + m * 0.1 + XR[i]) * fade; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3));
