// Sound for the narrated film "Bánh xe lu có phải là cục thép đặc không?": the voice (voice/voice.wav, final) first; music and effects step back under every word.
// Every effect sits on the clock of xl-time.js (same clock as the picture). The files differ a lot in level, so each is measured and its active part is brought to -20 dBFS first;
// the gain of every use below is relative to that. Files that were delivered very quiet get a low-pass (LP) against hiss. One-shots are placed so that the measured onset
// (or loudness peak) falls on the event; loops are cut from the steady part, the joint is put where the rhythm of both ends agrees, and the ends are crossfaded.
// usage: node tools/audio.mjs            → audio.wav (−15 LUFS, 48 kHz stereo)
//        SFX=/other/dir OUT=/x.wav node tools/audio.mjs   (test run)
// ================= files =================
import fs from 'node:fs';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
for (const f of ['xl-geo.js', 'xl-lines.js', 'xl-time.js']) vm.runInThisContext(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8'));
const K = globalThis.XL, T = K.T, S0 = K.S0, S1 = K.S1, DUR = K.DUR, sm = K.sm, DIR = process.env.SFX || fileURLToPath(new URL('../sfx/', import.meta.url)), OUT = process.env.OUT || fileURLToPath(new URL('../audio.wav', import.meta.url));
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), X = new Float32Array(N), TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), seg = (t, a, b) => clamp((t - a) / (b - a));
// ================= files =================
const report = [];
function load(name) {
  const f = ['.mp3', '.wav'].map((e) => `${DIR}/${name}${e}`).find((p) => fs.existsSync(p)); if (!f) { console.error(`missing sfx/${name}.mp3 - mixed without it`); return null; }
  const r = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', f, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }); if (r.status) throw new Error(String(r.stderr));
  const B = new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length)), W = SR / 100, nW = Math.floor(B.length / W), E = [];
  for (let i = 0; i < nW; i++) { let e = 0; for (let k = 0; k < W; k++) e += B[i * W + k] ** 2; E.push(Math.sqrt(e / W)); }
  const srt = [...E].sort((a, b) => a - b), top = srt[Math.floor(nW * 0.95)] || 1e-9, th = top * 0.12;
  let a = E.findIndex((v) => v > th), b = nW - 1; while (b > a && E[b] < th) b--;
  const sm50 = E.map((_, i) => { let s = 0, n = 0; for (let k = -25; k <= 25; k++) if (E[i + k] !== undefined) { s += E[i + k]; n++; } return s / n; }); let pk = a; for (let i = a; i <= b; i++) if (sm50[i] > sm50[pk]) pk = i;
  const mx = Math.max(...E), hit = E.findIndex((v) => v > Math.max(top * 0.3, 0)), snap = E.findIndex((v) => v > mx * 0.35); let last = nW - 1; while (last > 0 && E[last] < mx * 0.5) last--; while (last > 0 && E[last - 1] > mx * 0.2) last--;   // attack (−10 dB re the active level), first strong click, start of the last strong click
  const act = E.slice(a, b + 1), rms = Math.sqrt(act.reduce((s, v) => s + v * v, 0) / act.length), g = 0.1 / rms;     // active part to −20 dBFS RMS
  for (let i = 0; i < B.length; i++) B[i] *= g; report.push(`${name}: onset ${(hit / 100).toFixed(2)} s, end ${(b / 100).toFixed(2)} s, peak ${(pk / 100).toFixed(2)} s, level ${(20 * Math.log10(rms)).toFixed(1)} dBFS`);
  return { name, B, on: a / 100, end: (b + 1) / 100, pk: pk / 100, hit: hit / 100, snap: snap / 100, last: last / 100 };
}
const F = {}; for (const n of ['roller_drive', 'drum_cut', 'drum_open', 'steel_drop', 'rollers_land', 'shaft_slow', 'washer_spin', 'vibro_ramp', 'cubes_stack', 'gravel_press', 'gravel_vibrate', 'engine_cut', 'oil_flow', 'rubber_flex', 'steer_hydraulic', 'asphalt_steam', 'water_spray']) F[n] = load(n);
const LP = { gravel_press: 6500, gravel_vibrate: 6500, engine_cut: 6000, oil_flow: 5500, rubber_flex: 5000, asphalt_steam: 7000, water_spray: 7500, washer_spin: 6000 };
for (const n in LP) if (F[n]) { const B = F[n].B, k = 1 - Math.exp(-TAU * LP[n] / SR); for (let p = 0; p < 2; p++) { let y = 0; for (let i = 0; i < B.length; i++) B[i] = y += k * (B[i] - y); } }
function level(f) { const W = Math.round(0.05 * SR), nW = Math.floor(f.B.length / W), E = Array.from({ length: nW }, (_, i) => { let e = 0; for (let k = 0; k < W; k++) e += f.B[i * W + k] ** 2; return e / W; }), G = E.map((_, i) => { let s = 0, n = 0; for (let k = -8; k <= 8; k++) if (E[i + k] !== undefined) { s += E[i + k]; n++; } return Math.min(5, 0.1 / Math.sqrt(s / n + 1e-12)); }); for (let i = 0; i < f.B.length; i++) { const q = Math.min(nW - 1.001, Math.max(0, i / W - 0.5)), j = Math.floor(q); f.B[i] *= G[j] + (G[j + 1] - G[j]) * (q - j); } }
// seamless loop from the steady part
// [a, b]: the even part of the file, measured by ear and level
function loop(f, xf = 0.5, part = null) { if (!f) return null; if (part) { f.on = part[0]; f.end = part[1]; } level(f); const L0 = f.end - f.on, a = Math.round((f.on + Math.min(0.5, L0 * 0.08)) * SR), b0 = Math.round((f.end - Math.min(0.5, L0 * 0.08)) * SR), x = Math.round(Math.min(xf, L0 / 4) * SR);
  const env = (i) => { let e = 0; for (let k = 0; k < 480; k += 4) e += Math.abs(f.B[i + k] || 0); return e; }, A = []; for (let k = 0; k < x; k += 480) A.push(env(a + k)); const ma = A.reduce((p, v) => p + v, 0) / A.length; let b = b0, top = -2; for (let d = 0; d < 0.4 * SR; d += 240) { const C = A.map((_, k) => env(b0 - d - x + k * 480)), mc = C.reduce((p, v) => p + v, 0) / C.length; let u = 0, v = 0, w = 0; A.forEach((q, k) => { u += (q - ma) * (C[k] - mc); v += (q - ma) ** 2; w += (C[k] - mc) ** 2; }); const r = u / Math.sqrt(v * w + 1e-12); if (r > top) { top = r; b = b0 - d; } }
  const L = b - a - x, o = new Float32Array(L); for (let k = 0; k < L; k++) o[k] = f.B[a + k]; for (let k = 0; k < x; k++) { const w = k / x; o[k] = f.B[a + k] * Math.sqrt(w) + f.B[b - x + k] * Math.sqrt(1 - w); } report.push(`loop ${f.name}: ${(L / SR).toFixed(2)} s, rhythm at the joint agrees r ${top.toFixed(2)}, level at the joint ${(20 * Math.log10(rmsOf(o, 0, x) / rmsOf(o, 0, L))).toFixed(1)} dB re the loop`); return o; }
const rmsOf = (o, i, n) => { let e = 0; for (let k = i; k < i + n; k++) e += o[k] ** 2; return Math.sqrt(e / n); };
function play(L, t0, t1, g, r = () => 1) { if (!L) return; const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let p = 0; for (let i = i0; i < i1; i++) { const t = i / SR, a = g(t), q = p % L.length, j = Math.floor(q), w = q - j; if (a > 1e-5) X[i] += (L[j] * (1 - w) + L[(j + 1) % L.length] * w) * a; p += r(t); } }
// one-shot: file time `ref` (measured onset by default) lands exactly on event time t0
const SHOTS = [];
function shot(f, t0, gain, { ref = f && f.hit, find = 'hit', max = 99, out = 0.15, env = () => 1 } = {}) { if (!f) return; const a = Math.round(Math.max(0, Math.min(ref, f.on) - 0.01) * SR), b = Math.min(f.B.length, Math.round(Math.min(f.end + 0.05, ref + max) * SR)), i0 = Math.round((t0 - ref) * SR), O = Math.round(out * SR); const Y = new Float32Array(b - a); for (let k = a; k < b; k++) { const i = i0 + k; if (i >= 0 && i < N) X[i] += (Y[k - a] = f.B[k] * gain * Math.min(1, (b - k) / O, (k - a) / 240) * env(i / SR)); } SHOTS.push({ name: f.name, t0, find, s0: i0 + a, Y }); }
// ================= music bed =================
const NOTE = { C: 0, 'C#': 1, D: 2, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, B: 11 }, n = (s) => { const m = /^([A-G]#?)(\d)$/.exec(s); return 440 * 2 ** ((12 * (+m[2] + 1) + NOTE[m[1]] - 69) / 12); }, addM = (i, v) => { if (i >= 0 && i < N) M[i] += v; };
function pad(t0, t1, fr, amp, att, rel) { for (let i = Math.round(t0 * SR); i < Math.min(N, Math.round((t1 + rel) * SR)); i++) { const t = i / SR, e = Math.min(1, (t - t0) / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of fr) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); addM(i, v * e * amp / fr.length); } }
function pluck(t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR); for (let k = 0; k < dec * 3 * SR; k++) { const u = k / SR; addM(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004) * amp); } }
function bass(t, f, amp, d) { const i0 = Math.round(t * SR); for (let k = 0; k < d * SR; k++) { const u = k / SR; addM(i0 + k, Math.sin(TAU * f * u) * Math.exp(-u * 2.4) * Math.min(1, u / 0.02) * amp); } }
const BEAT = 60 / 84, BAR = BEAT * 4, PROG = [['D3', 'F#3', 'A3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3']], ROOT = ['D2', 'B1', 'G1', 'A1'];
for (let b = 0; b * BAR < DUR; b++) { const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 1.5, ch = last ? ['D3', 'F#3', 'A3'] : PROG[b % 4]; pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.05, 1.0, 1.3); bass(t0, n(last ? 'D2' : ROOT[b % 4]), 0.045, 1.5); for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t < DUR - 1.2) pluck(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.013, 0.45); } }
[T.cm, T.ton, T.thirty, T.thirty2, T.f25].forEach((t, i) => { pluck(t, n(['A5', 'D5', 'A5', 'B5', 'D6'][i]), 0.03, 0.7); pluck(t + 0.03, n('A4'), 0.015, 0.6); });
[T.tm, T.vm].forEach((t, i) => pluck(t, n(['A5', 'D5'][i]), 0.025, 0.5));
for (let k = 0; k < 4; k++) pluck(T.card + 0.3 + k * 0.28, n(['D5', 'F#5', 'A5', 'D6'][k]), 0.045, 0.9);
const win = (a, b, fa = 0.35, fb = 0.35) => (t) => sm(seg(t, a - fa / 2, a + fa / 2)) * (1 - sm(seg(t, b - fb / 2, b + fb / 2)));
const sum = (...f) => (t) => f.reduce((s, [g, w]) => s + g * w(t), 0);
const lerp = (a, b, u) => a + (b - a) * u;
const inS = (a, b = a, fa = 0.35, fb = 0.35) => win(S0(a) + 0.12, S1(b) + 0.12, fa, fb), end = (t) => 1 - 0.75 * seg(t, DUR - 4, DUR - 0.5);      // the sound of a shot follows its dissolve
// ================= running machines =================
const DRIVE = loop(F.roller_drive, 1.0, [2.4, 7.4]), ENGINE = loop(F.engine_cut, 0.6, [0.3, 5.7]), OIL = loop(F.oil_flow, 0.6, [0.4, 4.6]), WASH = loop(F.washer_spin, 0.5, [0.8, 4.8]), VIBRO = loop(F.vibro_ramp, 0.25, [2.9, 3.9]), GRAVEL = loop(F.gravel_vibrate, 0.8, [2.0, 6.2]), SPRAY = loop(F.water_spray, 0.4, [0.3, 3.1]), STEAM = loop(F.asphalt_steam, 0.5, [0.2, 3.7]);
play(DRIVE, 0, DUR, (t) => sum([0.44 * (0.55 + 0.45 * seg(t, 0, 6)), inS('h1', 'h1', 0.01)], [0.34 * (1 - sm(seg(t, T.secret - 1.5, T.secret - 0.1))), inS('k1')], [0.26, inS('r1')], [0.12, inS('r3')], [0.34, inS('t1')], [0.34, inS('a1')], [0.16, inS('a2')], [0.38, inS('z1', 'z1', 0.35, 0.1)])(t) * end(t));
play(ENGINE, S0('p1') - 0.3, S1('p1') + 0.5, sum([0.42, win(S0('p1') + 0.12, T.pump, 0.35, 1.0)], [0.16, win(T.pump, S1('p1') + 0.1, 1.0, 0.35)]));
play(OIL, S0('p1'), S1('p1') + 0.5, sum([0.40, win(T.pump - 0.1, T.at + 0.3, 0.6, 0.8)], [0.20, win(T.at + 0.3, S1('p1') + 0.1, 0.8, 0.35)]));
play(WASH, S0('w1') - 0.3, S1('w1') + 0.5, (t) => lerp(0.20, 0.46, seg(t, S0('w1'), T.shake)) * inS('w1')(t), (t) => lerp(0.8, 1.1, sm(seg(t, S0('w1'), T.clothes + 0.4))));
play(GRAVEL, S0('g2') - 0.3, S1('g2') + 0.5, sum([0.46, win(S0('g2') + 0.1, S1('g2') + 0.1, 0.5, 0.35)]));
// the vibration: the recorded rise ends on "ba mươi vòng", then its top runs on
{ const f = F.vibro_ramp; if (f) { const top = T.thirty + 0.35, c = 3.3; shot(f, top, 0.50, { ref: c, find: null, max: 0.35, out: 0.35, env: (t) => sm(seg(t, S0('f1'), S0('f1') + 0.5)) }); play(VIBRO, top - 0.2, S1('f1') + 0.5, (t) => 0.50 * win(top + 0.1, S1('f1') + 0.1, 0.35, 0.35)(t)); } }
play(VIBRO, S0('g2'), S1('g2') + 0.4, (t) => 0.20 * inS('g2')(t)); play(VIBRO, S0('r1') - 0.3, S1('r1') + 0.5, (t) => 0.22 * inS('r1')(t));
play(STEAM, S0('a1') - 0.3, S1('a2') + 0.5, sum([0.24, inS('a1')], [0.10, inS('a2')])); play(SPRAY, S0('a1'), S1('a2') + 0.5, sum([0.07, inS('a1')], [0.40, inS('a2')]));
// ================= events =================
shot(F.drum_cut, T.cutA - 0.1, 0.42, { out: 0.3 }); shot(F.drum_open, T.look - 0.05, 0.42, { out: 0.4 });
shot(F.steel_drop, K.SCALE.drop[1], 0.60, { out: 0.4 }); shot(F.rollers_land, K.SCALE.roll[1] - 0.12, 0.45, { find: null, out: 0.3 }); shot(F.rollers_land, K.SCALE.roll[1], 0.55, { out: 0.4 });
// the slow shaft: one turn of its sound for every turn in the picture
shot(F.shaft_slow, T.secret, 0.34, { find: null, out: 0.6 }); for (const s of ['e1', 'f2', 'r2']) { const g = { e1: 0.38, f2: 0.20, r2: 0.18 }[s]; let p = null, last = -9; for (let t = S0(s) + 0.1; t < S1(s) - 0.1; t += 1 / 120) { const q = Math.floor(K.run(K.SHOT[K.IDX[s]].sim, t).phi / TAU); if (p !== null && q > p && t - last > 0.55) { shot(F.shaft_slow, t, g, { find: null, max: 0.9, out: 0.45 }); last = t; } p = q; } }
shot(F.cubes_stack, S0('f2') + 0.55, 0.40, { find: null, max: 0.5, out: 0.15 }); for (let i = 1; i < 7; i++) { const t = lerp(S0('f2') + 0.55, T.f25 - 0.1, i / 7); shot(F.cubes_stack, t, 0.34 - 0.02 * i, { find: null, max: 0.28, out: 0.12 }); } shot(F.steel_drop, T.f25 - 0.02, 0.40, { find: null, out: 0.3 });
shot(F.gravel_press, T.deep - 0.3, 0.55, { ref: F.gravel_press && F.gravel_press.pk, find: null, out: 0.5 }); shot(F.gravel_press, T.gap - 1.2, 0.20, { ref: F.gravel_press && F.gravel_press.pk, find: null, out: 0.5 });
// rubbers creak on every second turn
{ const f = F.rubber_flex; if (f) { shot(f, S0('r2') + 0.4, 0.42, { find: null, out: 0.4 }); shot(f, S0('r3') + 0.3, 0.14, { find: null, out: 0.4 }); } }
shot(F.steer_hydraulic, T.turn + 0.3, 0.50, { ref: F.steer_hydraulic && F.steer_hydraulic.pk, find: null, out: 0.5 }); shot(F.steer_hydraulic, T.fold + 0.2, 0.34, { ref: F.steer_hydraulic && F.steer_hydraulic.pk, find: null, out: 0.5 });
const VO = new Float32Array(N), HOMEDIR = fileURLToPath(new URL('..', import.meta.url)); { const b = fs.readFileSync(HOMEDIR + 'voice/voice.wav'); let o = 12; while (b.toString('ascii', o, o + 4) !== 'data') o += 8 + b.readUInt32LE(o + 4); const m = b.readUInt32LE(o + 4) / 2; for (let i = 0; i < m && i < N; i++) VO[i] = b.readInt16LE(o + 8 + 2 * i) / 32768; }
let gV; { let rms = 0, cnt = 0; for (let i = 0; i < N; i++) { const x = Math.abs(VO[i]); if (x > 0.01) { rms += x * x; cnt++; } } gV = 0.11 / Math.sqrt(rms / Math.max(1, cnt)); }
// Every word aims CLEAR dB above everything else in 300–4000 Hz. The gain the background needs is worked out word by word (at least −BASE dB of ducking under any word), held through gaps shorter than HOLD,
// then limited in slope: it goes down ahead of the word at ≤ DOWN dB/s and comes back at ≤ UP dB/s, so the background never jumps before a sentence or between two words. A word shorter than 0.12 s counts as 0.12 s.
const CLEAR = 13, FX = 0.61, BASE = -7, HOLD = 0.45, DOWN = 30, UP = 24, MAXD = -20, soft = new Float32Array(N).fill(1), WORDS = JSON.parse(fs.readFileSync(HOMEDIR + 'voice.json', 'utf8')).lines.flatMap((l) => l.words.map((w) => { const c = (w.t0 + w.t1) / 2, h = Math.max(0.06, (w.t1 - w.t0) / 2); return [c - h, c + h, w.w ?? w.word ?? w.text, l.id]; }));
const band = (f) => { const o = new Float32Array(N), h = Math.exp(-TAU * 300 / SR), l = Math.exp(-TAU * 4000 / SR); let x0 = 0, y1 = 0, y2 = 0, z = 0, w0 = 0; for (let i = 0; i < N; i++) { const x = f(i); y1 = h * (y1 + x - x0); x0 = x; y2 = h * (y2 + y1 - w0); w0 = y1; z = (1 - l) * y2 + l * z; o[i] = z; } return o; }, b3 = (f) => { const x = band(f), y = band((i) => x[i]); return band((i) => y[i]); };
const Vb = b3((i) => VO[i] * gV), over = (a, b, v, e) => { let p = 0, q = 0; for (let i = Math.max(0, Math.round(a * SR)); i < Math.min(N, Math.round(b * SR)); i++) { p += v[i] ** 2; q += e(i) ** 2; } return 10 * Math.log10((p + 1e-12) / (q + 1e-12)); };
{ const Eb = b3((i) => X[i] * FX + M[i]), need = WORDS.map(([a, b]) => clamp(over(a, b, Vb, (i) => Eb[i]) - CLEAR, MAXD, BASE)), Gd = new Float32Array(N), lay = (a, b, g) => { for (let i = Math.max(0, Math.round(a * SR)); i < Math.min(N, b * SR); i++) Gd[i] = Math.min(Gd[i], g); };
  WORDS.forEach(([a, b], k) => { lay(a, b, need[k]); const nx = WORDS[k + 1]; if (nx && nx[0] > b && nx[0] - b < HOLD) lay(b, nx[0], Math.max(need[k], need[k + 1])); });
  for (let i = N - 2; i >= 0; i--) Gd[i] = Math.min(Gd[i], Gd[i + 1] + DOWN / SR); for (let i = 1; i < N; i++) Gd[i] = Math.min(Gd[i], Gd[i - 1] + UP / SR);
  const W = Math.round(0.04 * SR), C = new Float64Array(N + 1); for (let i = 0; i < N; i++) C[i + 1] = C[i] + Gd[i]; for (let i = 0; i < N; i++) { const p = Math.max(0, i - W), q = Math.min(N, i + W); soft[i] = 10 ** ((C[q] - C[p]) / (q - p) / 20); } }
if (process.env.STEMS) fs.writeFileSync(process.env.STEMS + '/gain.f32', Buffer.from(soft.buffer));
for (let i = 0; i < N; i++) { X[i] *= soft[i] * FX; M[i] *= soft[i]; }
if (process.env.STEMS) fs.writeFileSync(process.env.STEMS + '/rest.f32', Buffer.from(Float32Array.from(X, (v, i) => v + M[i]).buffer));   // everything but the voice, for measuring
{ const Rb = b3((i) => X[i] + M[i]), q = WORDS.map(([a, b, w, id]) => [over(a, b, Vb, (i) => Rb[i]), w, id, a]).sort((x, y) => x[0] - y[0]); console.log(`voice over everything else (300–4000 Hz, ${q.length} words): average ${(q.reduce((s, v) => s + v[0], 0) / q.length).toFixed(1)} dB, lowest ${q.slice(0, 5).map((v) => `${v[0].toFixed(1)} "${v[1]}" ${v[3]}`).join(', ')}`); }
// ================= mix, write, loudness =================
const out = new Float32Array(N * 2), dd = Math.round(0.011 * SR); for (let i = 0; i < N; i++) { const t = i / SR, f = Math.min(1, t / 0.12) * Math.min(1, (DUR - t) / 0.8), m = M[i], mr = i > dd ? M[i - dd] : 0, v = X[i] + VO[i] * gV; out[2 * i] = (m * 0.9 + mr * 0.1 + v) * f; out[2 * i + 1] = (mr * 0.9 + m * 0.1 + v) * f; }
const raw = OUT.replace(/\.wav$/, '-raw.wav'); let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v)); const g = 0.7 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.round(out[i] * g * 32767), 44 + i * 2); fs.writeFileSync(raw, buf);
const ff = (a) => String(spawnSync('ffmpeg', ['-hide_banner', '-y', ...a]).stderr), lufs = (f) => +/I:\s+(-?[\d.]+) LUFS\s+Threshold[\s\S]*$/.exec(ff(['-i', f, '-af', 'ebur128', '-f', 'null', '-']).split('Summary').pop())[1];
let dB = -15 - lufs(raw), L = 0; for (let k = 0; k < 4; k++) { ff(['-i', raw, '-af', `volume=${dB.toFixed(2)}dB,aresample=192000,alimiter=limit=0.74:attack=2:release=60:level=false,aresample=48000`, '-ar', '48000', '-c:a', 'pcm_s16le', OUT]); L = lufs(OUT); if (Math.abs(L + 15) < 0.15) break; dB += -15 - L; }
const sil = (ff(['-i', OUT, '-af', 'silencedetect=n=-40dB:d=1', '-f', 'null', '-']).match(/silence_start: [\d.]+/g) || []);
console.log(report.join('\n')); console.log(`${OUT}: ${DUR} s, gain ${dB.toFixed(1)} dB, ${L.toFixed(1)} LUFS, ${sil.length ? 'FAIL silence > 1 s at ' + sil.join(', ') : 'no silence > 1 s'}`);
// ================= check: where does each one-shot land in the mix (before the voice and the limiter), and is it heard above the rest? =================
{ const mono = (i) => (i >= 0 && i < N ? X[i] + M[i] : 0); let bad = 0;
  for (const q of SHOTS) { for (let k = 0; k < q.Y.length; k++) { const i = q.s0 + k; if (i >= 0 && i < N) q.Y[k] *= soft[i] * FX; } if (!q.find) { console.log(`${q.name}: placed at ${q.t0.toFixed(2)} s (not measured)`); continue; }
    // cross-correlate the mix with the effect alone (±0.15 s) → the offset at which it really sits
    const c0 = Math.max(0, Math.round((q.t0 - 0.15) * SR) - q.s0), c1 = Math.min(q.Y.length, Math.round((q.t0 + (q.find === 'pk' ? 0.3 : 0.2)) * SR) - q.s0); let best = -1, bl = 0; for (let l = -7200; l <= 7200; l += 12) { let c = 0; for (let k = c0; k < c1; k += 3) c += q.Y[k] * mono(q.s0 + k + l); if (c > best) { best = c; bl = l; } }
    let e1 = 0, e2 = 0; for (let k = c0; k < c1; k++) { const i = q.s0 + k, m = X[i] + (M[i] || 0) * 0.5 - q.Y[k]; e1 += q.Y[k] ** 2; e2 += m * m; } const off = bl / SR, ok = Math.abs(off) <= 0.034; if (!ok) bad++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${q.name} (${q.find}) on ${q.t0.toFixed(2)} s: offset ${(off * 1000).toFixed(0)} ms, ${(10 * Math.log10(e1 / (e2 + 1e-12))).toFixed(1)} dB over the rest`); }
  console.log(bad ? `one-shots: ${bad} FAIL` : 'one-shots: ALL PASS'); }

