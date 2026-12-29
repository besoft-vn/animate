// Sound for the narrated "Xe bơm bê tông": the voice (voice/voice.wav, final) first; music and effects step back under every word. Every effect sits on the clock of xb-time.js (same clock as the picture).
// Effects: sfx/*.mp3 (list and prompts: sfx/REQUEST.md). This script converts them (48 kHz mono; loops levelled to −20 dBFS RMS with a slow leveller, one-shots by peak), measures the onset of each
// one-shot, cuts seamless loops from the middle, mixes them with a light music bed and writes audio.wav at −15 LUFS (true peak ≤ −1 dB).
//   clunk: its measured onset (first sample above 50 % of the peak envelope) lands on the frame where the S-tube arrives on the other cylinder;
//   concrete in the pipe: level follows the push strokes; slow motion: the same recordings played slower.
// usage: node tools/audio.mjs            (SFX=/other/folder to read the effects from elsewhere)
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const ROOT_DIR = fileURLToPath(new URL('..', import.meta.url)), SFX = process.env.SFX || path.join(ROOT_DIR, 'sfx'), TARGET = -15;
for (const f of ['xb-lines.js', 'xb-time.js']) vm.runInThisContext(fs.readFileSync(path.join(ROOT_DIR, f), 'utf8'));
const K = globalThis.XB, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), XL = new Float32Array(N), XR = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const sc = (t) => K.scene(t);
const missing = [];
const loadF32 = (name) => { const f = path.join(SFX, name + '.mp3'); if (!fs.existsSync(f)) { missing.push(name + '.mp3'); return null; }
  const b = execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', f, '-af', 'highpass=f=35', '-ar', '48000', '-ac', '1', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~3))); };
const addM = (i, v) => { if (i >= 0 && i < N) M[i] += v; };
const addX = (i, v, pan = 0) => { if (i >= 0 && i < N) { XL[i] += v * Math.min(1, 1 - pan); XR[i] += v * Math.min(1, 1 + pan); } };

// seamless loop from a recording: skip s0 / e0 seconds at the ends, crossfade the tail into the head
function mkLoop(name, s0 = 0.8, e0 = 0.8, xf = 0.5) {
  const B0 = loadF32(name); if (!B0) return null; const a = Math.round(s0 * SR), b = B0.length - Math.round(e0 * SR), B = new Float32Array(b);
  { const C = new Float64Array(b + 1); for (let i = 0; i < b; i++) C[i + 1] = C[i] + (i < a ? 0 : B0[i] * B0[i]); const H = 0.35 * SR, all = Math.sqrt(C[b] / (b - a));      // the effects come 10–20 dB apart and some swell: slow leveller, then a fixed RMS, soft-limited
    let e = 0; for (let i = a; i < b; i++) { const p = Math.max(a, Math.floor(i - H)), q = Math.min(b, Math.floor(i + H)), rms = Math.sqrt((C[q] - C[p]) / (q - p)) + 1e-9; B[i] = B0[i] / all * Math.pow(all / Math.max(rms, all * 0.12), 0.7); e += B[i] * B[i]; } const g = 0.1 / Math.sqrt(e / (b - a)); for (let i = a; i < b; i++) B[i] = Math.tanh(B[i] * g / 0.45) * 0.45; }
  const X = Math.round(xf * SR), L = b - a - X, out = new Float32Array(L);
  for (let k = 0; k < L; k++) out[k] = B[a + k]; for (let k = 0; k < X; k++) { const w = k / X; out[k] = B[a + k] * Math.sqrt(w) + B[b - X + k] * Math.sqrt(1 - w); } return out;
}
// play a loop from t0 to t1 with gain g(t) and playback rate r(t)
function play(L, t0, t1, g, r = () => 1, pan = 0, off = 0) { if (!L) return;
  const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let p = off * SR, a = 0, rr = 1;
  for (let i = i0; i < i1; i++) { const t = i / SR; if ((i - i0) % 48 === 0) { a = g(t); rr = r(t); } const q = p % L.length, j = Math.floor(q), w = q - j; if (a > 1e-5) addX(i, (L[j] * (1 - w) + L[(j + 1) % L.length] * w) * a, pan); p += rr; }
}
// one-shot with measured onset: onset lands on t
function mkShot(name) { const B = loadF32(name); if (!B) return null; let pk = 0; const W = 96, env = []; for (let i = 0; i + W < B.length; i += W) { let m = 0; for (let k = 0; k < W; k++) m = Math.max(m, Math.abs(B[i + k])); env.push(m); pk = Math.max(pk, m); } const on = env.findIndex((v) => v > 0.5 * pk) * W; for (let i = 0; i < B.length; i++) B[i] *= 0.7 / pk; console.log(`onset ${name}: ${(on / SR * 1000).toFixed(0)} ms`); return { B, on }; }
function hit(o, t, gain, rate = 1, pan = 0) { if (!o) return; const i0 = Math.round(t * SR - o.on / rate), n0 = Math.floor(o.B.length / rate) - 2, F = 0.12 * SR; for (let k = 0; k < n0; k++) { const q = k * rate, j = Math.floor(q), w = q - j; addX(i0 + k, (o.B[j] * (1 - w) + o.B[j + 1] * w) * gain * Math.min(1, (n0 - k) / F), pan); } }

function pad(t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); addM(i, v * e * amp / freqs.length); } }
function pluckM(t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); addM(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); addM(i0 + k, Math.sin(TAU * f * u) * e * amp); } }
// ================= MUSIC bed (84 BPM, soft, never silent) =================
const BEAT = 60 / 84, BAR = BEAT * 4;
const PROG = [['A2', 'C#3', 'E3'], ['F#2', 'A2', 'C#3'], ['D3', 'F#3', 'A3'], ['E3', 'G#3', 'B3']], ROOT = ['A1', 'F#1', 'D2', 'E2'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 1.5, ch = last ? ['A2', 'C#3', 'E3', 'A3'] : PROG[b % 4];
  pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.05, 1.0, 1.3);
  bass(t0, n(ROOT[b % 4]), 0.045, 1.5);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluckM(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.013, 0.45); }
}

// ================= MECHANICAL (recorded-type effects) =================
const sm = K.sm, fadeEnd = (t) => 1 - 0.6 * seg(t, DUR - 3, DUR);
const sh = (t) => K.shot(t), lvl = (tab) => (t) => { const s = sh(t), v = tab[s] ?? 0, s0 = S[s - 1]; if (s > 1 && t - s0 < 0.35) { const p = tab[s - 1] ?? 0, w = (t - s0) / 0.35; return p + (v - p) * w; } return v; };
const real = (t) => (sc(t) === 7 ? (t < 87.7 ? 0.2 : Math.min(1.25, K.M7(t) * 0.8)) : sc(t) === 1 || sc(t) >= 8 ? 1 : 0);           // 0 slow motion … 1 real speed
const rate = (t) => 0.72 + 0.28 * real(t);
const push = (t) => { const p = K.pump(t); return p.pushing ? Math.min(1, p.f / 0.06, (K.FP - p.f) / 0.06) : 0; };
const push2 = (t) => (K.pump(t).even ? push(t) : 0);                                                                // single-cylinder rig: only one side pushes
const cs = (t) => (sc(t) === 7 ? K.cams(t).main.s : 0);
const DIESEL = mkLoop('diesel_load'), PUMP = mkLoop('hyd_pump'), STROKE = mkLoop('cyl_stroke', 0.5, 0.5, 0.4), SUCK = mkLoop('concrete_suck', 0.4, 0.5, 0.4), PIPE = mkLoop('concrete_pipe'), POUR = mkLoop('concrete_pour', 0.6, 0.8), CHUTE = mkLoop('chute_flow', 0.8, 1.0), DRUM = mkLoop('mixer_drum', 0.5, 1.3), BOOM = mkLoop('boom_hyd', 0.6, 0.6);
const CLUNK = mkShot('stube_clunk'), GATE = mkShot('gate_slide'), FEET = mkShot('feet_down');
const gD = lvl({ 1: 0.4, 2: 0.12, 3: 0.12, 4: 0.12, 5: 0.2, 6: 0.6, 7: 0.3, 8: 0.34, 9: 0.42, 10: 0.14, 11: 0.34 });
play(DIESEL, 0, DUR, (t) => gD(t) * fadeEnd(t) * (sc(t) === 7 ? 1 - 0.75 * sm(seg(cs(t), 11, 30)) : 1), rate);
const gP = lvl({ 1: 0.06, 2: 0.1, 3: 0.12, 4: 0.12, 5: 0.34, 6: 0.3, 7: 0.16, 8: 0.05, 10: 0.12, 11: 0.05 }); play(PUMP, 0, DUR, (t) => gP(t) * fadeEnd(t) * (sc(t) === 7 ? 1 - 0.9 * sm(seg(cs(t), 1, 12)) : 1), (t) => 0.85 + 0.15 * real(t));
play(STROKE, S[1], S[6], (t) => { const s = sc(t); return (s === 2 ? 0.32 * push2(t) + 0.12 * push(t) : s === 5 || s === 6 ? 0.42 * push(t) : 0.24 * push(t)); }, () => 0.85);
for (const [a, b] of [[S[1], S[6] + 6], [S[9], S[10]]]) play(SUCK, a, b, (t) => push(t) * (sc(t) === 2 ? (K.pump(t).even ? 0 : 0.42) : sc(t) < 5 ? 0.33 : sc(t) === 7 ? 0.42 * (1 - seg(t, 87.7, 89.2)) : 0), () => 0.85);
play(STROKE, S[9], S[10], (t) => 0.24 * push(t), () => 0.85); play(PIPE, S[9], S[10], (t) => 0.26 * push(t), () => 0.8);
play(PIPE, S[1], S[7], (t) => { const s = sc(t); if (s === 2) return 0.34 * push2(t); if (s === 3) return 0.12 * push(t); if (s === 4) return t > T.drop4[1] ? 0.26 * push(t) : 0; if (s === 7) return sm(seg(t, 87.6, 88.8)) * (0.16 + 0.5 * push(t)) * (1 - 0.7 * sm(seg(cs(t), K.PL - 5, K.PL - 1))); return 0; }, (t) => 0.75 + 0.25 * real(t));
play(POUR, T.out7 - 1.5, S[7] + 0.2, (t) => sm(seg(t, T.out7 - 1.2, T.out7)) * (0.45 + 0.35 * push(Math.min(t, S[7] - 0.01))) * (1 - seg(t, S[7] - 0.1, S[7] + 0.2)));
play(CHUTE, 0, S[1] + 0.2, (t) => 0.6 * (1 - 0.85 * sm(seg(t, T.pull1[0], T.pull1[1] - 0.7))) * (1 - seg(t, S[1] - 0.1, S[1] + 0.2))); for (const [a, b] of [[S[7], S[8]], [S[10], DUR]]) { play(CHUTE, a, b, (t) => 0.1 * seg(t, a, a + 0.4) * fadeEnd(t)); play(DRUM, a, b, (t) => 0.14 * seg(t, a, a + 0.4) * fadeEnd(t)); }
play(DRUM, 0.8, S[1] + 0.2, (t) => 0.3 * sm(seg(t, T.pull1[0], T.pull1[0] + 1.2)) * (1 - 0.5 * sm(seg(t, T.pull1[1] - 1, T.pull1[1] + 1))) * (1 - seg(t, S[1] - 0.1, S[1] + 0.2)));
play(BOOM, S[8], S[9] + 0.2, (t) => (0.5 * sm(seg(t, T.rig8[0], T.rig8[0] + 0.3)) * (1 - 0.6 * (seg(t, T.rig8[1] - 0.2, T.rig8[1] + 0.2) - seg(t, T.boom8[0], T.boom8[0] + 0.4)))) * (1 - sm(seg(t, S[9] - 0.15, S[9] + 0.2))), (t) => 0.95 + 0.08 * Math.sin(t * 0.9));
hit(FEET, T.foot8[1], 0.75); hit(FEET, T.foot8[1] - 0.16, 0.35, 0.92, 0.3);
// S-tube arrivals: a stroke number is completed exactly when the swing ends
let nc = 0; for (let i = 1; i < DUR * 1000; i++) { const a = (i - 1) / 1000, b = i / 1000, s = sc(b); if (sh(a) !== sh(b) && s !== 5) continue; if (Math.floor(K.strokes(b) + 1e-6) === Math.floor(K.strokes(a) + 1e-6)) continue;
  if (s === 2) { hit(GATE, b, 0.5, 0.9); continue; } if (s === 3 || s === 8 || s === 9 || s === 1) continue;
  const g = s === 4 ? 0.8 : s === 5 ? 0.5 : s === 6 ? 0.25 : s === 7 ? 0.7 * (1 - 0.72 * sm(seg(cs(b), 2, 26))) : 0.14; hit(CLUNK, b, g, s === 4 || s === 5 ? 0.82 : rate(b)); nc++; }
hit(CLUNK, T.drop4[1], 0.4, 0.95); hit(CLUNK, T.demo4[1], 0.5, 0.82); hit(CLUNK, T.demo4[2], 0.5, 0.82); hit(GATE, T.add3[1], 0.4, 0.8);

// ================= cues =================
[T.hero1, T.arm7, T.len7].forEach((t, i) => { pluckM(t, n(['A5', 'C#6', 'E6'][i]), 0.03, 0.7); pluckM(t + 0.03, n('A4'), 0.015, 0.6); });
for (let k = 0; k < 3; k++) pluckM(T.card9 + 0.4 + k * 0.3, n(['A5', 'C#6', 'E6'][k]), 0.045, 0.9);

// ================= VOICE + ducking (method of the narrated hospital film) =================
const VO = new Float32Array(N); { const b = fs.readFileSync(path.join(ROOT_DIR, 'voice/voice.wav')); let o = 12; while (b.toString('ascii', o, o + 4) !== 'data') o += 8 + b.readUInt32LE(o + 4); const m = b.readUInt32LE(o + 4) / 2; for (let i = 0; i < m && i < N; i++) VO[i] = b.readInt16LE(o + 8 + 2 * i) / 32768; }
let gV; { let rms = 0, cnt = 0; for (let i = 0; i < N; i++) { const x = Math.abs(VO[i]); if (x > 0.01) { rms += x * x; cnt++; } } gV = 0.11 / Math.sqrt(rms / Math.max(1, cnt)); }
// clear speech: every word aims CLEAR dB above everything else in 300–4000 Hz. The gain the background needs is worked out word by word (never less than BASE dB of ducking), held through short gaps, then limited in
// slope: it goes down ahead of the word at ≤ DOWN dB/s and comes back at ≤ UP dB/s, so it never jumps between two words.
const CLEAR = 12.5, FX = 0.8, BASE = -7.5, HOLD = 0.45, DOWN = 70, UP = 32, soft = new Float32Array(N).fill(1); { const band = (f) => { const o = new Float32Array(N), h = Math.exp(-TAU * 300 / SR), l = Math.exp(-TAU * 4000 / SR); let x0 = 0, y1 = 0, y2 = 0, z = 0, w0 = 0; for (let i = 0; i < N; i++) { const x = f(i); y1 = h * (y1 + x - x0); x0 = x; y2 = h * (y2 + y1 - w0); w0 = y1; z = (1 - l) * y2 + l * z; o[i] = z; } return o; };
  const b3 = (f) => { const x = band(f), y = band((i) => x[i]); return band((i) => y[i]); }, V = b3((i) => VO[i] * gV), E = b3((i) => (XL[i] + XR[i]) / 2 * FX + M[i]);
  const words = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'voice.json'), 'utf8')).lines.flatMap((l) => l.words.map((w) => { const c = (w.t0 + w.t1) / 2, h = Math.max(0.06, (w.t1 - w.t0) / 2); return [c - h, c + h]; }));      // a word without a measured length still gets 0.12 s
  const G = new Float32Array(N), need = words.map(([a, b]) => { let v = 0, e = 0; for (let i = Math.round(a * SR); i < Math.min(N, b * SR); i++) { v += V[i] ** 2; e += E[i] ** 2; } return clamp(10 * Math.log10((v + 1e-12) / (e + 1e-12)) - CLEAR, -28, BASE); });
  const lay = (a, b, g) => { for (let i = Math.max(0, Math.round(a * SR)); i < Math.min(N, b * SR); i++) G[i] = Math.min(G[i], g); };
  words.forEach(([a, b], k) => { lay(a, b, need[k]); const nx = words[k + 1]; if (nx && nx[0] > b && nx[0] - b < HOLD) lay(b, nx[0], Math.max(need[k], need[k + 1])); });
  for (let i = N - 2; i >= 0; i--) G[i] = Math.min(G[i], G[i + 1] + DOWN / SR); for (let i = 1; i < N; i++) G[i] = Math.min(G[i], G[i - 1] + UP / SR);
  const W = Math.round(0.03 * SR), C = new Float64Array(N + 1); for (let i = 0; i < N; i++) C[i + 1] = C[i] + G[i]; for (let i = 0; i < N; i++) { const p = Math.max(0, i - W), q = Math.min(N, i + W); soft[i] = Math.pow(10, (C[q] - C[p]) / (q - p) / 20); } }
if (process.env.STEMS) { const w = (nm, f) => { const a = new Float32Array(N); for (let i = 0; i < N; i++) a[i] = f(i); fs.writeFileSync(process.env.STEMS + nm, Buffer.from(a.buffer)); }; w('/voice.f32', (i) => VO[i] * gV); w('/raw.f32', (i) => M[i] + (XL[i] + XR[i]) / 2 * FX); w('/gain.f32', (i) => soft[i]); w('/rest.f32', (i) => M[i] * soft[i] + (XL[i] + XR[i]) / 2 * soft[i] * FX); }   // voice against everything else

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const t = i / SR, fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8), dd = Math.round(0.011 * SR), dM = soft[i], dX = soft[i] * FX, v = VO[i] * gV, m = M[i] * dM, mr = i > dd ? M[i - dd] * dM : 0; out[2 * i] = (v + m * 0.9 + mr * 0.1 + XL[i] * dX) * fade; out[2 * i + 1] = (v + mr * 0.9 + m * 0.1 + XR[i] * dX) * fade; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
const RAW = path.join(process.env.OUT || ROOT_DIR, 'audio-raw.wav'), OUTF = path.join(process.env.OUT || ROOT_DIR, 'audio.wav'); fs.writeFileSync(RAW, buf);
const lufs = (f) => { const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' }).stderr; const q = r.slice(r.lastIndexOf('Summary')); return [+/I:\s+(-?[\d.]+)/.exec(q)[1], +/Peak:\s+(-?[\d.]+)/.exec(q)[1]]; };
let gain = TARGET - lufs(RAW)[0], res; for (let k = 0; k < 4; k++) { execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', RAW, '-af', `volume=${gain.toFixed(2)}dB,aresample=192000,alimiter=limit=0.76:attack=2:release=60:level=false,aresample=48000`, OUTF]); res = lufs(OUTF); if (Math.abs(res[0] - TARGET) < 0.15) break; gain += TARGET - res[0]; }
const sil = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', OUTF, '-af', 'silencedetect=n=-45dB:d=1', '-f', 'null', '-'], { encoding: 'utf8' }).stderr.match(/silence_start: [\d.]+/g) || [];
console.log(`audio.wav ${DUR} s, ${res[0]} LUFS, true peak ${res[1]} dB, ${nc} clunks, silence > 1 s: ${sil.length ? sil.join(', ') : 'none'}`); if (missing.length) console.log('MISSING effects (skipped):', missing.join(', '));
