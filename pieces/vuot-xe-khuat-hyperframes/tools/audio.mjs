// Sound for "Vượt xe ở chỗ khuất" (no narration). Every effect sits on an event of vx-time.js (same clock as the picture).
// All effects are ElevenLabs sound effects (sfx/*.mp3 → sfx/*.f32 mono 48 kHz, see README); only the soft music bed is synthesized.
// The listener is the camera of each moment (cams(t).main.pos): engines fall off with distance (1 / (1 + d / ref)).
//   rider's motorbike: steady cruise loop (pitch follows speed a little), a rev-up at every pull-out; quiet in the slow-motion high view.
//   small truck: diesel loop by distance. oncoming car: pass-by at the near misses, horn, tyre skid; crash at the contact (scene 3).
//   rider's horn: two short beeps (impatient in scene 1; the legal warning before the right overtake in scene 6). Indicator ticks when close.
//   bed: soft music (D minor pad, bass, plucks), ducked under the crash, never silent; plucks on hero numbers and ✓.
// usage: node tools/audio.mjs → audio-raw.wav; then: ffmpeg -y -i audio-raw.wav -af "volume=11.6dB,alimiter=limit=0.84:level=false" audio.wav
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../vx-time.js', import.meta.url), 'utf8'));
const K = globalThis.VX, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), XL = new Float32Array(N), XR = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const sc = (t) => K.scene(t);
const addM = (i, v) => { if (i >= 0 && i < N) M[i] += v; };
const addX = (i, v, pan = 0) => { if (i >= 0 && i < N) { XL[i] += v * Math.min(1, 1 - pan); XR[i] += v * Math.min(1, 1 + pan); } };
// load + normalise each effect: its loudest 50 ms block → RMS 0,12
function loadF32(f) {
  const b = fs.readFileSync(new URL('../sfx/' + f + '.f32', import.meta.url)), a = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
  const blk = 2400, rr = []; for (let i = 0; i + blk <= a.length; i += blk) { let s = 0; for (let k = 0; k < blk; k++) s += a[i + k] ** 2; rr.push(Math.sqrt(s / blk)); }
  rr.sort((x, y) => y - x); const ref = rr[0] || 1e-3; const g = 0.12 / ref; for (let i = 0; i < a.length; i++) a[i] *= g; return a;
}
const SFX = Object.fromEntries(['bike_cruise', 'bike_rev', 'truck', 'car_pass', 'car_horn', 'skid', 'crash', 'bike_horn', 'blinker'].map((k) => [k, loadF32(k)]));
// looped read with a 0,3 s crossfade at the seam; rate = playback speed (linear interpolation)
function looper(buf, X = 0.3 * SR) { const L = buf.length - X; return (p) => { p = ((p % L) + L) % L; const i = Math.floor(p), f = p - i, s = (j) => (j < X ? buf[j] * (j / X) + buf[j + L] * (1 - j / X) : buf[j]); return s(i) * (1 - f) + s(Math.min(i + 1, buf.length - 1)) * f; }; }
// one-shot: buf from offset `from` (s), placed so that sample `from` lands at time t0, gain function g(t), optional fade-in
function shot(buf, t0, g, from = 0, fadeIn = 0.01, pan = 0, until = 1e9) {
  const i0 = Math.round(t0 * SR), k0 = Math.round(from * SR), fi = Math.max(1, fadeIn * SR);
  for (let k = k0; k < buf.length; k++) { const i = i0 + k - k0, t = i / SR; if (i >= N || t > until) break; if (i < 0) continue; addX(i, buf[k] * g(t) * Math.min(1, (k - k0) / fi), pan); }
}

// ---- listener geometry + vehicle state cached at 100 Hz
const CR = 100, NC = Math.ceil(DUR * CR) + 2, CAM = [], ST = [];
for (let k = 0; k < NC; k++) { const t = Math.min(DUR - 1e-3, k / CR); CAM.push(K.cams(t).main.pos); ST.push(K.state(t)); }
const at = (arr, t) => arr[clamp(Math.round(t * CR), 0, NC - 1)];
const dist = (t, v) => { const c = at(CAM, t); return Math.hypot(c[0] - v.x, c[1] - (v.y || 0) - 1, c[2] - v.z); };
const near = (d, ref) => 1 / (1 + d / ref);
const slow = (t) => clamp(K.rate1(t)) ** 0.5;                               // slow motion: engines sink away
const frozen = (t) => sc(t) === 3 && t >= T.hit3;
// approach layers step down ≈ 4 dB in the last second and a −10 dB "suck-out" in the last 150 ms, so the contact is the loudest hit
const suck = (t) => (1 - 0.684 * seg(t, T.hit3 - 0.15, T.hit3)) * (1 - 0.37 * seg(t, T.hit3 - 1.3, T.hit3 - 0.6));
const contactCut = (t) => (frozen(t) ? Math.max(0, 1 - (t - T.hit3) / 0.04) : 1) * (sc(t) === 3 ? suck(t) : 1);

// ================= MUSIC (76 BPM, D minor, soft) — ducked around the crash =================
function pad(t0, t1, freqs, amp, att = 1.0, rel = 1.3, duck = null) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1) * (duck ? duck(t) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); addM(i, v * e * amp / freqs.length); } }
function pluckM(t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); addM(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); addM(i0 + k, Math.sin(TAU * f * u) * e * amp); } }
const duck = (t) => 1 - 0.8 * seg(t, T.hit3 - 0.05, T.hit3) * (1 - seg(t, T.hit3 + 1.8, T.hit3 + 3.6)) - 0.35 * seg(t, T.vis4, T.vis4 + 0.2) * (1 - seg(t, T.x4, T.x4 + 1.5));
const BEAT = 60 / 76, BAR = BEAT * 4;
const PROG = [['D3', 'F3', 'A3'], ['Bb2', 'D3', 'F3'], ['G2', 'Bb2', 'D3'], ['A2', 'C#3', 'E3']], ROOT = ['D2', 'Bb1', 'G1', 'A1'];
const PROG2 = [['D3', 'F#3', 'A3'], ['G2', 'B2', 'D3'], ['B2', 'D3', 'F#3'], ['A2', 'C#3', 'E3']], ROOT2 = ['D2', 'G1', 'B1', 'A1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, major = t0 >= S[4] - 0.5, last = (b + 1) * BAR >= DUR - 1.5;
  const ch = last ? ['D3', 'F#3', 'A3', 'D4'] : (major ? PROG2 : PROG)[b % 4], rt = (major ? ROOT2 : ROOT)[b % 4];
  const lvl = sc(t0) === 2 ? 1.5 : 1;                                       // the slow-motion high view leans on the music
  pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.05 * lvl, 1.0, 1.3, duck);
  if (!(t0 > T.hit3 - BAR && t0 < T.hit3 + 1.6)) bass(t0, n(rt), 0.045, 1.5);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; if (Math.abs(t - T.hit3 - 0.8) < 1.0) continue; pluckM(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.016 * duck(t) * lvl, 0.45); }
}

// ================= RIDER'S MOTORBIKE: cruise loop by distance + speed; rev-up at each pull-out =================
{
  const L = looper(SFX.bike_cruise); let p = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, s = at(ST, t), v = s.bike.v || 0, r = sc(t) <= 3 ? K.rate1(t) : 1;
    const rate = (0.82 + 0.3 * clamp(v / 16)) * Math.max(0.35, r);     // pitch follows speed; slow motion lowers it
    p += rate;
    const g = 0.55 * near(dist(t, s.bike), 4) * slow(t) * contactCut(t) * (0.6 + 0.4 * clamp(v / 14)) * (sc(t) === 7 ? 1 - seg(t, S[6] + 2, S[7] - 0.5) * 0.6 : 1);
    if (g > 1e-4) addX(i, L(p) * g, -0.1);
  }
  for (const [tp, k] of [[T.poT1, 1], [T.po4, 0.9], [T.po6, 1]]) shot(SFX.bike_rev, tp - 0.55, (t) => 0.6 * k * near(dist(t, at(ST, t).bike), 4) * contactCut(t), 0, 0.15);
}
// ================= SMALL TRUCK: diesel loop by distance =================
{
  const L = looper(SFX.truck); let p = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, s = at(ST, t), r = sc(t) <= 3 ? K.rate1(t) : 1; p += Math.max(0.4, r);
    const g = 0.75 * near(dist(t, s.truck), 6) * slow(t) * contactCut(t) * (sc(t) === 7 ? 0.5 : 1);
    if (g > 1e-4) addX(i, L(p) * g, 0.12);
  }
}
// ================= ONCOMING CARS =================
// scene 3: approach (pass-by, cut at the contact), horn, skid (bike and car both braking), crash on the white flash
shot(SFX.car_pass, T.hit3 - 1.8, (t) => 0.55 * contactCut(t), 0, 0.3, -0.2, T.hit3 + 0.05);
shot(SFX.car_horn, T.horn3 - 0.34, (t) => 0.45 * contactCut(t), 0, 0.01, -0.15, T.hit3 + 0.05);
shot(SFX.skid, T.skid3 - 0.9, (t) => 0.5 * contactCut(t), 0, 0.05, 0, T.hit3 + 0.05);
{
  // crash file: main impact at 0,665 s lands on the contact; its later, louder second hit (1,15–1,35 s) is pulled down 6 dB
  const t0 = T.hit3 - 0.045, ft = (t) => 0.62 + (t - t0), tail = (t) => { const f = ft(t); return 1 - 0.6 * seg(f, 1.08, 1.15) * (1 - seg(f, 1.35, 1.45)); };
  shot(SFX.crash, t0, (t) => 1.4 * tail(t), 0.62, 0.005, 0);
  // low body under the first hit: the same file through a 2-pole low-pass (≈ 120 Hz), first 0,3 s only
  const lp = new Float32Array(SFX.crash.length), a = Math.exp(-TAU * 120 / SR); let y1 = 0, y2 = 0;
  for (let i = 0; i < lp.length; i++) { y1 = (1 - a) * SFX.crash[i] + a * y1; y2 = (1 - a) * y1 + a * y2; lp[i] = y2; }
  shot(lp, t0, (t) => 3.2 * (1 - seg(t, T.hit3 + 0.15, T.hit3 + 0.35)), 0.62, 0.003, 0);
}
// scene 4: the car pops over the crest — horn, skid, pass-by close to the rider
shot(SFX.car_horn, T.horn4 - 0.34, () => 0.75, 0, 0.01, -0.2);
shot(SFX.skid, T.skid4 - 0.8, () => 0.6, 0, 0.05, -0.1);
{ let tp = T.vis4; for (let t = T.vis4; t < S[4]; t += 0.01) { const s = K.run2(t); if (s.car.u < s.bike.u) { tp = t; break; } } shot(SFX.car_pass, tp - 1.8, () => 0.8, 0, 0.2, -0.3); }
// scenes 5–6: an oncoming car passes the waiting rider
{ let tp = S[4]; for (let t = S[4]; t < S[6]; t += 0.01) { const s = K.run3(t); if (s.car.s < s.bike.s) { tp = t; break; } } shot(SFX.car_pass, tp - 1.8, () => 0.55, 0, 0.2, -0.3); }
// ================= RIDER'S HORN + INDICATOR =================
for (const th of [T.honk1, T.mirror6 + 0.45]) { shot(SFX.bike_horn, th, (t) => 0.7 * near(dist(t, at(ST, t).bike), 6)); shot(SFX.bike_horn, th + 0.24, (t) => 0.7 * near(dist(t, at(ST, t).bike), 6)); }
{
  const L = looper(SFX.blinker, 0.05 * SR); let p = 0;
  for (let i = 0; i < N; i++) { const t = i / SR, s = at(ST, t); p += 1; const on = s.bike.blinkL || s.bike.blinkR; if (!on) { p = 0; continue; } const g = 0.35 * near(dist(t, s.bike), 2.5) * slow(t) * contactCut(t); if (g > 1e-4) addX(i, L(p) * g, -0.05); }
}

// ================= cues (musical) =================
function pluckX(t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); addX(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
[T.hero2, T.hold3, T.hero4, T.gap5, T.hero6].forEach((t, i) => { pluckX(t, n(['A5', 'D6', 'F5', 'A5', 'D6'][i]), 0.03, 0.7); pluckX(t + 0.03, n('D5'), 0.016, 0.6); });
pluckX(T.x3 + 0.4, n('E5'), 0.03, 0.9); pluckX(T.x3 + 0.45, n('Bb4'), 0.022, 0.9); pluckX(T.x4, n('E5'), 0.026, 0.9); pluckX(T.x4 + 0.05, n('Bb4'), 0.02, 0.9);
for (const tk of [T.blink6, T.po6 + 3.0]) pluckX(tk, n('F#6'), 0.022, 0.5);
for (let k = 0; k < 3; k++) pluckX(T.card7 + 0.5 + k * 0.45, n(['D5', 'F#5', 'A5'][k]), 0.04, 0.9);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const t = i / SR, fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8), dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = (m * 0.9 + mr * 0.1 + XL[i]) * fade; out[2 * i + 1] = (mr * 0.9 + m * 0.1 + XR[i]) * fade; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's, peak', pk.toFixed(3));
