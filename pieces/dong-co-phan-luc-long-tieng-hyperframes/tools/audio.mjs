// Sound for the narrated "Động cơ phản lực máy bay": the voice (voice/voice.wav, final) first; music and effects step back under every word.
// Every effect sits on the clock of pl-time.js (same clock as the picture).
// Effects are the recorded-type files listed in sfx/REQUEST.md (sfx/*.mp3|wav). For every file the script measures its true onset, its
// active part and its level; one-shots are placed so that the measured onset (or loudness peak) falls on the event; loops are cut from the
// steady part with crossfaded ends. Light music bed: pad + bass + pluck (84 BPM), as in the template. No synthesized swishes or noise.
// usage: node tools/audio.mjs            → audio.wav (−15 LUFS, 48 kHz stereo)
//        SFX=/other/dir OUT=/x.wav node tools/audio.mjs   (test run)
import fs from 'node:fs';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
for (const f of ['pl-geo.js', 'pl-lines.js', 'pl-time.js']) vm.runInThisContext(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8'));
const K = globalThis.PL, T = K.T, S = K.S, DUR = K.DUR, sm = K.sm, DIR = process.env.SFX || fileURLToPath(new URL('../sfx/', import.meta.url)), OUT = process.env.OUT || fileURLToPath(new URL('../audio.wav', import.meta.url));
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), X = new Float32Array(N), TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), seg = (t, a, b) => clamp((t - a) / (b - a));
// ================= files =================
const report = [];
function load(name) {
  const f = ['.mp3', '.wav'].map((e) => `${DIR}/${name}${e}`).find((p) => fs.existsSync(p)); if (!f) { console.error(`missing sfx/${name}.mp3 (see sfx/REQUEST.md)`); process.exitCode = 1; return null; }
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
const F = {}; for (const n of ['takeoff_roar', 'runway_roll', 'clip_snap', 'balloon_release', 'metal_dock', 'fan_buzz', 'compressor_whine', 'igniter_light', 'combustor_rumble', 'exhaust_jet', 'spool_up', 'flyby']) F[n] = load(n);
// slow levelling of a loop file (0.8 s RMS to −20 dBFS, at most +14 dB) so that a surge in the recording does not repeat with every turn of the loop
function level(f) { const W = Math.round(0.05 * SR), nW = Math.floor(f.B.length / W), E = Array.from({ length: nW }, (_, i) => { let e = 0; for (let k = 0; k < W; k++) e += f.B[i * W + k] ** 2; return e / W; }), G = E.map((_, i) => { let s = 0, n = 0; for (let k = -8; k <= 8; k++) if (E[i + k] !== undefined) { s += E[i + k]; n++; } return Math.min(5, 0.1 / Math.sqrt(s / n + 1e-12)); }); for (let i = 0; i < f.B.length; i++) { const q = Math.min(nW - 1.001, Math.max(0, i / W - 0.5)), j = Math.floor(q); f.B[i] *= G[j] + (G[j + 1] - G[j]) * (q - j); } }
// seamless loop from the steady part
function loop(f, xf = 0.5) { if (!f) return null; level(f); const L0 = f.end - f.on, a = Math.round((f.on + Math.min(0.5, L0 * 0.08)) * SR), b = Math.round((f.end - Math.min(0.5, L0 * 0.08)) * SR), x = Math.round(Math.min(xf, L0 / 4) * SR), L = b - a - x, o = new Float32Array(L); for (let k = 0; k < L; k++) o[k] = f.B[a + k]; for (let k = 0; k < x; k++) { const w = k / x; o[k] = f.B[a + k] * Math.sqrt(w) + f.B[b - x + k] * Math.sqrt(1 - w); } return o; }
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
[T.hero1, T.wide3, T.hero4, T.hero5, T.hero9].forEach((t, i) => { pluck(t, n(['A5', 'D5', 'F#5', 'A5', 'D6'][i]), 0.03, 0.7); pluck(t + 0.03, n('A4'), 0.015, 0.6); });
for (let k = 0; k < 3; k++) pluck(T.card12 + 0.4 + k * 0.3, n(['D5', 'F#5', 'A5'][k]), 0.045, 0.9);
// ================= effects =================
// level 1 inside [a, b] with soft edges
const win = (a, b, fa = 0.35, fb = 0.35) => (t) => sm(seg(t, a - fa / 2, a + fa / 2)) * (1 - sm(seg(t, b - fb / 2, b + fb / 2)));
const sum = (...f) => (t) => f.reduce((s, [g, w]) => s + g * w(t), 0), endFade = (t) => 1 - 0.75 * seg(t, DUR - 4, DUR - 0.5);
const ROAR = loop(F.takeoff_roar), ROLL = loop(F.runway_roll), FAN = loop(F.fan_buzz), WHINE = loop(F.compressor_whine), COMB = loop(F.combustor_rumble), JET = loop(F.exhaust_jet);
// shots: 0 early roll · 1 lift-off · 2 balloon · 3 closed engine · 4 suck · 5 squeeze · 6 burn · 7 blow · 8 HP turbine · 9 LP turbine · 10 bypass · 11 take-off from behind · 12 the take · 13 the four steps · 14 climb + card
const real = (t) => sm(seg(t, K.RAMP[0], K.RAMP[1])), at = (i, a = 0.35, b = 0.35) => win(S[i], S[i + 1], a, b), inT = (t) => K.scene(t) === 10;                      // real: 0 slow motion … 1 real speed in the take
play(ROAR, 0, S[2] + 0.4, (t) => sum([0.38 + 0.12 * seg(t, 0, 5), win(-1, S[1], 0.1, 0.2)], [0.8, win(S[1], S[2], 0.2, 0.4)])(t), (t) => (t < S[1] ? 0.85 : 1));
play(ROAR, S[3] - 0.4, S[4] + 0.4, (t) => (0.18 + 0.32 * sm(seg(t, T.big13, T.big13 + 0.7))) * at(3)(t), () => 0.85);
play(ROAR, S[11] - 0.3, S[12] + 0.4, (t) => 0.75 * at(11)(t)); play(ROAR, 96.5, S[13] + 0.3, (t) => 0.5 * sm(seg(t, 97, 98.9)) * win(90, S[13], 0.1, 0.3)(t), () => 0.9);
play(ROAR, S[14] - 0.2, DUR, (t) => 0.42 * sm(seg(t, S[14] - 0.15, S[14] + 0.3)) * endFade(t), () => 0.9);
const roll = (R, end, g, v0) => play(ROLL, R.a, end, (t) => g * Math.min(1, 0.45 + 0.55 * K.speed(Math.min(t, end - 0.05)) / v0) * sm(seg(t, R.a - 0.1, R.a + 0.15)) * (1 - 0.35 * seg(t, R.rot[0], R.lift)) * (1 - seg(t, end - 0.3, end)), (t) => (v0 < 40 ? 0.62 + 0.3 * K.speed(Math.min(t, end - 0.05)) / v0 : 0.95));
roll(K.RUN[0], S[1] + 0.05, 0.5, 16); roll(K.RUN[1], K.RUN[1].lift + 0.3, 0.55, 70); roll(K.RUN[2], K.RUN[2].lift + 0.3, 0.45, 70);
shot(F.clip_snap, T.release, 0.8, { ref: F.clip_snap && F.clip_snap.snap, find: 'snap', max: 0.8 }); shot(F.balloon_release, T.release + 0.03, 0.75, { max: S[3] - T.release - 0.1, out: 0.5, env: (t) => sm(seg(t, T.release - 0.06, T.release + 0.02)) });
for (const k of [T.open3, T.in4, T.in5, T.in6, T.in7, T.in8, T.close9]) shot(F.metal_dock, k[1] - 0.12, 0.38, { ref: F.metal_dock && F.metal_dock.pk, find: 'pk', max: 1.0 });
play(FAN, S[4] - 0.2, S[14] + 0.3, sum([0.5, at(4)], [0.38, win(T.fan8, S[10], 0.6)], [0.5, at(10)], [0.55, win(S[12], 84.5, 0.35, 2.4)], [0.4, win(T.four[0] - 0.05, S[14], 0.2)]), (t) => (inT(t) ? 0.7 : K.scene(t) === 3 ? 0.8 : 0.9));
play(WHINE, S[5] - 0.2, S[14] + 0.3, sum([0.14, win(S[5], T.spin4)], [0.32, win(T.spin4, S[6])], [0.2, at(8)], [0.10, at(9)], [0.32, win(83.0, 87.2, 1.2, 1.2)], [0.14, win(89.8, 95.6, 1.2, 1.2)], [0.22, win(T.four[1] - 0.05, S[14], 0.2)]), (t) => (inT(t) ? 0.6 : 0.7));
shot(F.igniter_light, T.ign5, 0.7, { ref: F.igniter_light && F.igniter_light.last, find: 'last', max: 1.8 });      // the last strong click lights the flame
play(COMB, T.ign5, S[14] + 0.3, sum([0.6, win(T.ign5 + 0.5, S[7], 0.6)], [0.3, at(7)], [0.4, at(8)], [0.2, at(9)], [0.7, win(87.2, 90.6, 1.8, 1.6)], [0.25, win(90.6, 95.8, 1.6, 1.0)], [0.35, win(T.four[2] - 0.05, S[14], 0.2)]), () => 0.9);
play(JET, S[3] - 0.2, S[14] + 0.3, sum([0.3, win(T.same13, S[4], 0.6)], [0.45, win(T.flow6, T.fast6, 0.8)], [0.72, win(T.fast6, S[8], 0.35)], [0.2, at(10)], [0.7, win(96.3, 98.6, 1.0, 1.4)], [0.35, win(T.four[3] - 0.05, S[14], 0.2)]), (t) => (inT(t) ? 0.75 + 0.25 * real(t) : 0.85));
shot(F.spool_up, K.RAMP[1], 0.55, { ref: F.spool_up && Math.max(F.spool_up.on + 1, F.spool_up.end - 0.8), find: '', out: 1.0, env: (t) => sm(seg(t, 94.6, K.RAMP[1])) });
shot(F.flyby, 106.9, 0.5, { ref: F.flyby && F.flyby.pk, find: 'pk', out: 1.0, env: (t) => sm(seg(t, S[14], S[14] + 0.6)) });
// ================= voice + ducking (method of the narrated hospital film) =================
const VO = new Float32Array(N), HOMEDIR = fileURLToPath(new URL('..', import.meta.url)); { const b = fs.readFileSync(HOMEDIR + 'voice/voice.wav'); let o = 12; while (b.toString('ascii', o, o + 4) !== 'data') o += 8 + b.readUInt32LE(o + 4); const m = b.readUInt32LE(o + 4) / 2; for (let i = 0; i < m && i < N; i++) VO[i] = b.readInt16LE(o + 8 + 2 * i) / 32768; }
const duck = new Float32Array(N); let gV; { let env = 0, rms = 0, cnt = 0; const aA = Math.exp(-1 / (0.03 * SR)), aR = Math.exp(-1 / (0.45 * SR)); for (let i = 0; i < N; i++) { const x = Math.abs(VO[i]); env = x > env ? aA * env + (1 - aA) * x : aR * env + (1 - aR) * x; duck[i] = clamp(env / 0.05); if (x > 0.01) { rms += x * x; cnt++; } } gV = 0.11 / Math.sqrt(rms / Math.max(1, cnt)); }
// every word aims CLEAR dB above everything else in 300–4000 Hz; where the rest is louder it steps back further, with soft ramps
const CLEAR = 15, FX = 0.8, soft = new Float32Array(N).fill(1), WORDS = JSON.parse(fs.readFileSync(HOMEDIR + 'voice.json', 'utf8')).lines.flatMap((l) => l.words.map((w) => [w.t0, w.t1, w.w ?? w.word ?? w.text, l.id]));
const band = (f) => { const o = new Float32Array(N), h = Math.exp(-TAU * 300 / SR), l = Math.exp(-TAU * 4000 / SR); let x0 = 0, y1 = 0, y2 = 0, z = 0, w0 = 0; for (let i = 0; i < N; i++) { const x = f(i); y1 = h * (y1 + x - x0); x0 = x; y2 = h * (y2 + y1 - w0); w0 = y1; z = (1 - l) * y2 + l * z; o[i] = z; } return o; }, b3 = (f) => { const x = band(f), y = band((i) => x[i]); return band((i) => y[i]); };
const rest0 = (i) => X[i] * (1 - 0.55 * duck[i]) * FX + M[i] * (1 - 0.6 * duck[i]), Vb = b3((i) => VO[i] * gV), Eb = b3(rest0), rp = Math.round(0.08 * SR), over = (a, b, v, e) => { let p = 0, q = 0; for (let i = Math.round(a * SR); i < Math.min(N, Math.round(b * SR)); i++) { p += v[i] ** 2; q += e(i) ** 2; } return 10 * Math.log10(p / (q + 1e-12)); };
for (let pass = 0; pass < 4; pass++) for (const [a, b] of WORDS) { const i0 = Math.round(a * SR), i1 = Math.min(N, Math.round(b * SR)), g = clamp(10 ** ((over(a, b, Vb, (i) => Eb[i] * soft[i]) - CLEAR) / 20), 0.1, 1); if (g > 0.98) continue;
  for (let i = Math.max(0, i0 - rp); i < Math.min(N, i1 + rp); i++) { const u = i < i0 ? sm((i - i0 + rp) / rp) : i > i1 ? 1 - sm((i - i1) / rp) : 1; soft[i] = Math.max(0.03, Math.min(soft[i], soft[i] * (1 - (1 - g) * u))); } }
for (let i = 0; i < N; i++) { X[i] *= (1 - 0.55 * duck[i]) * soft[i] * FX; M[i] *= (1 - 0.6 * duck[i]) * soft[i]; }
{ const Rb = b3((i) => X[i] + M[i]), q = WORDS.map(([a, b, w, id]) => [over(a, b, Vb, (i) => Rb[i]), w, id, a]).sort((x, y) => x[0] - y[0]); console.log(`voice over everything else (300–4000 Hz, ${q.length} words): average ${(q.reduce((s, v) => s + v[0], 0) / q.length).toFixed(1)} dB, lowest ${q.slice(0, 5).map((v) => `${v[0].toFixed(1)} "${v[1]}" ${v[3]}`).join(', ')}; Hút nén đốt phụt ${WORDS.filter((w) => w[3] === 'end').slice(0, 4).map((w) => q.find((v) => v[3] === w[0])[0].toFixed(1)).join(' ')}`); }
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
  for (const q of SHOTS) { for (let k = 0; k < q.Y.length; k++) { const i = q.s0 + k; if (i >= 0 && i < N) q.Y[k] *= (1 - 0.55 * duck[i]) * soft[i] * FX; } if (!q.find) { console.log(`${q.name}: continuous rise, reaches its top at ${q.t0.toFixed(2)} s`); continue; }
    // cross-correlate the mix with the effect alone (±0.15 s) → the offset at which it really sits
    const c0 = Math.max(0, Math.round((q.t0 - 0.15) * SR) - q.s0), c1 = Math.min(q.Y.length, Math.round((q.t0 + (q.find === 'pk' ? 0.3 : 0.2)) * SR) - q.s0); let best = -1, bl = 0; for (let l = -7200; l <= 7200; l += 12) { let c = 0; for (let k = c0; k < c1; k += 3) c += q.Y[k] * mono(q.s0 + k + l); if (c > best) { best = c; bl = l; } }
    let e1 = 0, e2 = 0; for (let k = c0; k < c1; k++) { const i = q.s0 + k, m = X[i] + (M[i] || 0) * 0.5 - q.Y[k]; e1 += q.Y[k] ** 2; e2 += m * m; } const off = bl / SR, ok = Math.abs(off) <= 0.034; if (!ok) bad++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${q.name} (${q.find}) on ${q.t0.toFixed(2)} s: offset ${(off * 1000).toFixed(0)} ms, ${(10 * Math.log10(e1 / (e2 + 1e-12))).toFixed(1)} dB over the rest`); }
  console.log(bad ? `one-shots: ${bad} FAIL` : 'one-shots: ALL PASS'); }
