// Sound for "Mở cửa ô tô": the voice (voice/voice.wav, final) first; music and effects step back under every word. Every effect sits on the clock of mc-time.js (the picture's clock).
// Effects: sfx/*.mp3 (list, origin and prompts: sfx/REQUEST.md). Loops are levelled to −20 dBFS RMS, one-shots by peak; the measured onset of a one-shot lands on the event. Engine loudness follows the distance
// from the camera to the bike and its speed on film; slow motion plays the same recording slower. Missing files are listed and skipped (stand-ins are used where noted).
// usage: node tools/audio.mjs            (SFX=/other/folder to read the effects from elsewhere)
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const ROOT_DIR = fileURLToPath(new URL('..', import.meta.url)), SFX = process.env.SFX || path.join(ROOT_DIR, 'sfx'), TARGET = -15;
for (const f of ['mc-lines.js', 'mc-time.js']) vm.runInThisContext(fs.readFileSync(path.join(ROOT_DIR, f), 'utf8'));
const K = globalThis.MC, T = K.T, DUR = K.DUR, W = K.W;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), XL = new Float32Array(N), XR = new Float32Array(N), CR = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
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
  pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.095, 1.0, 1.3);
  bass(t0, n(ROOT[b % 4]), 0.075, 1.5);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluckM(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.026, 0.45); }
}

// ================= STREET, ENGINES, DOOR =================
const sm = K.sm, V3 = K.V, ss = K.ss, env = (t, a, b, i = 0.15, o = 0.25) => seg(t, a, a + i) * (1 - seg(t, b - o, b));
// control curves at 100 Hz, smoothed over ≈ 0.12 s so that a picture cut never clicks
const HZ = 100, NC = Math.ceil(DUR * HZ) + 2, curveOf = (f) => { const A = new Float32Array(NC), B = new Float32Array(NC); for (let i = 0; i < NC; i++) A[i] = f(Math.min(DUR - 0.001, i / HZ)); for (let i = 0; i < NC; i++) { let s = 0, c = 0; for (let k = -6; k <= 6; k++) if (A[i + k] !== undefined) { s += A[i + k]; c++; } B[i] = s / c; } return (t) => { const q = t * HZ, j = Math.min(NC - 2, Math.floor(q)); return B[j] + (B[j + 1] - B[j]) * (q - j); }; };
const ST = []; for (let i = 0; i < NC; i++) ST.push(K.state(Math.min(DUR - 0.001, i / HZ))); const at = (t) => ST[Math.min(NC - 1, Math.round(t * HZ))];
const level = { move: 1, hit1: 1, hit2: 0.6, why1: 1.2, why2: 1.6, why3: 1.5, swerve1: 1, blind2: 0.8, blind2b: 0.9, reach3: 1, pass1: 0.8, rider1: 0.9, rider2: 0.8, end: 0.9 };
const bikeG = curveOf((t) => { const s = at(t); if (!s.bike || !level[s.shot.id]) return 0; const d = V3.len(V3.sub(s.cam.pos, [s.bike.x, 0.8, s.bike.z])), v = Math.min(1, (s.bike.v || 0) / 9); return level[s.shot.id] * 1.25 / (1 + d / 7) * (0.35 + 0.65 * v) * (t > T.hit && t < T.whyCut ? Math.max(0.15, 1 - (t - T.hit) * 3) : 1) * (s.shot.id === 'swerve1' ? 1 - 0.7 * ss(t, 43.9, 44.8) : 1); });
const bikeR = curveOf((t) => { const s = at(t); return s.bike ? 0.72 + 0.30 * Math.min(1, (s.bike.v || 0) / 11) : 0.72; });
const CRUISE = mkLoop('bike_cruise', 0.6, 0.6, 0.4), PASS = mkShot('car_pass'), CRASH = mkShot('door_crash') || mkShot('crash'), SKID = mkShot('skid'), LEVER = mkShot('lever_click') || mkShot('latch'), OPEN = mkShot('car_door_open'), CLOSEB = mkShot('car_engine_off'), FALL = mkShot('bike_fall'), CHORN = mkShot('car_horn'), BHORN = mkShot('bike_horn');
const inCabin = curveOf((t) => (['blind1', 'reach1', 'pass1'].includes(at(t).shot.id) ? 0.45 : at(t).shot.id === 'blind2' ? 0.6 : 1));
play(mkLoop('street_day', 1, 1, 0.8), 0, DUR, (t) => 0.22 * inCabin(t) * (1 - 0.6 * seg(t, T.open, T.hit) * (1 - seg(t, T.hit, T.whyCut))));
play(CRUISE, 0, DUR, bikeG, bikeR);
hit(CLOSEB, W('hook1', 'tắt') + 0.1, 0.5);                                            // the parked car's engine stops
hit(LEVER, T.pull + 0.25, 0.42, 0.9); hit(OPEN, T.open + 0.12, 0.6, 0.85); if (!OPEN) hit(LEVER, T.open + 0.1, 0.5, 0.65);
hit(BHORN, 12.75, 0.20, 0.9, 0.3);                                                    // short, just before the contact
{ const n0 = CRASH ? Math.floor(CRASH.B.length / 0.92) - 2 : 0, i0 = Math.round(T.hit * SR - CRASH.on / 0.92); for (let k = 0; k < n0; k++) { const q = k * 0.92, j = Math.floor(q), w = q - j; if (i0 + k >= 0 && i0 + k < N) CR[i0 + k] += (CRASH.B[j] * (1 - w) + CRASH.B[j + 1] * w) * 0.95 * Math.min(1, (n0 - k) / 5760); } }   // the impact has its own bus: it is not ducked, only its tail is
{ const t0 = W('why4', 'còn') + 0.02; hit(SKID, t0 + 0.05, 0.22, 0.95, -0.2); }                                         // braking test: the tyre bites when the red strip starts
hit(SKID, W('swerve1', 'ngã') - 0.25, 0.34, 1.0, -0.2); hit(FALL, W('swerve1', 'ngã') + 0.5, 0.5); if (!FALL) hit(CRASH, W('swerve1', 'ngã') + 0.45, 0.22, 1.15, -0.2);
hit(CHORN, W('swerve1', 'chiếc') - 0.1, 0.24, 1, 0.3);
for (const [t, g] of [[52.62, 0.32], [65.0, 0.32], [70.45, 0.20], [80.42, 0.24], [86.8, 0.30], [99.35, 0.24], [104.7, 0.34]]) hit(LEVER, t, g, 0.9);    // hand closes on the lever / lever pulled
hit(OPEN, K.T4.crack + 0.12, 0.35); hit(OPEN, K.TE.crack + 0.12, 0.3);
for (const t of [19.0, 57.2, 90.4]) hit(PASS, t, 0.10, 0.95, -0.4);                          // other traffic
let nc = 0;
// ================= cues: soft notes with the numbers =================
for (const [t, k] of [[K.S11 + 1, 'E6'], [W('why3', 'mười') + 0.2, 'E6'], [W('why4', 'hẳn'), 'C#6'], [W('why4', 'hai'), 'A5'], [W('why4', 'tám'), 'E6'], [W('rider1', 'mét'), 'E6']]) { pluckM(t, n(k), 0.030, 0.7); pluckM(t + 0.03, n('A4'), 0.013, 0.6); }
for (let k = 0; k < 10; k++) { let t = 25.3; while (t < 33 && at(t).bike.tau < (k + 1) / 10) t += 0.01; pluckM(t, n('A5'), 0.012, 0.10); }                       // the stopwatch, one tick per 0.1 s of real time
for (let k = 0; k < 3; k++) pluckM(W('end', 'chỉ') + k * 0.3, n(['A5', 'C#6', 'E6'][k]), 0.040, 0.9);

// ================= VOICE + ducking (method of the narrated hospital film) =================
const VO = new Float32Array(N); { const b = fs.readFileSync(path.join(ROOT_DIR, 'voice/voice.wav')); let o = 12; while (b.toString('ascii', o, o + 4) !== 'data') o += 8 + b.readUInt32LE(o + 4); const m = b.readUInt32LE(o + 4) / 2; for (let i = 0; i < m && i < N; i++) VO[i] = b.readInt16LE(o + 8 + 2 * i) / 32768; }
let gV; { let rms = 0, cnt = 0; for (let i = 0; i < N; i++) { const x = Math.abs(VO[i]); if (x > 0.01) { rms += x * x; cnt++; } } gV = 0.11 / Math.sqrt(rms / Math.max(1, cnt)); }
{ const w = W('reach4', 'hãy'); for (let i = Math.round((w - 0.03) * SR); i < (w + 0.30) * SR; i++) { const t = i / SR; VO[i] *= Math.pow(10, 4 / 20 * seg(t, w - 0.03, w) * (1 - seg(t, w + 0.24, w + 0.30))); } }      // the weakest word of the take, +4 dB
// clear speech: every word aims CLEAR dB above everything else in 300–4000 Hz. The gain the background needs is worked out word by word (never less than BASE dB of ducking), held through short gaps, then limited in
// slope: it goes down ahead of the word at ≤ DOWN dB/s and comes back at ≤ UP dB/s, so it never jumps between two words.
const CLEAR = 12.5, FX = 0.8, BASE = -7.5, HOLD = 0.45, DOWN = 70, UP = 32, soft = new Float32Array(N).fill(1); { const band = (f) => { const o = new Float32Array(N), h = Math.exp(-TAU * 300 / SR), l = Math.exp(-TAU * 4000 / SR); let x0 = 0, y1 = 0, y2 = 0, z = 0, w0 = 0; for (let i = 0; i < N; i++) { const x = f(i); y1 = h * (y1 + x - x0); x0 = x; y2 = h * (y2 + y1 - w0); w0 = y1; z = (1 - l) * y2 + l * z; o[i] = z; } return o; };
  const b3 = (f) => { const x = band(f), y = band((i) => x[i]); return band((i) => y[i]); }, V = b3((i) => VO[i] * gV), E = b3((i) => (XL[i] + XR[i]) / 2 * FX + M[i]);
  const words = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'voice.json'), 'utf8')).lines.flatMap((l) => l.words.map((w) => { const c = (w.t0 + w.t1) / 2, h = Math.max(0.06, (w.t1 - w.t0) / 2); return [c - h, c + h]; }));      // a word without a measured length still gets 0.12 s
  const G = new Float32Array(N), need = words.map(([a, b]) => { let v = 0, e = 0; for (let i = Math.round(a * SR); i < Math.min(N, b * SR); i++) { v += V[i] ** 2; e += E[i] ** 2; } return clamp(10 * Math.log10((v + 1e-12) / (e + 1e-12)) - CLEAR, -28, BASE); });
  const lay = (a, b, g) => { for (let i = Math.max(0, Math.round(a * SR)); i < Math.min(N, b * SR); i++) G[i] = Math.min(G[i], g); };
  words.forEach(([a, b], k) => { lay(a, b, need[k]); const nx = words[k + 1]; if (nx && nx[0] > b && nx[0] - b < HOLD) lay(b, nx[0], Math.max(need[k], need[k + 1])); });
  for (let i = N - 2; i >= 0; i--) G[i] = Math.min(G[i], G[i + 1] + DOWN / SR); for (let i = 1; i < N; i++) G[i] = Math.min(G[i], G[i - 1] + UP / SR);
  const WW = Math.round(0.03 * SR), C = new Float64Array(N + 1); for (let i = 0; i < N; i++) C[i + 1] = C[i] + G[i]; for (let i = 0; i < N; i++) { const p = Math.max(0, i - WW), q = Math.min(N, i + WW); soft[i] = Math.pow(10, (C[q] - C[p]) / (q - p) / 20); } }
if (process.env.STEMS) { const w = (nm, f) => { const a = new Float32Array(N); for (let i = 0; i < N; i++) a[i] = f(i); fs.writeFileSync(process.env.STEMS + nm, Buffer.from(a.buffer)); }; w('/voice.f32', (i) => VO[i] * gV); w('/raw.f32', (i) => M[i] + (XL[i] + XR[i]) / 2 * FX); w('/gain.f32', (i) => soft[i]); w('/rest.f32', (i) => M[i] * soft[i] + (XL[i] + XR[i]) / 2 * soft[i] * FX); }   // voice against everything else

for (let i = 0; i < N; i++) { const q = i / SR - T.hit - 0.10; if (q > 0) CR[i] *= Math.max(soft[i], Math.exp(-q * 16)); }
if (process.env.STEMS) fs.writeFileSync(process.env.STEMS + '/crash.f32', Buffer.from(CR.buffer));
// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const t = i / SR, fade = Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8), dd = Math.round(0.011 * SR), dM = soft[i], dX = soft[i] * FX, v = VO[i] * gV, m = M[i] * dM, mr = i > dd ? M[i - dd] * dM : 0; out[2 * i] = (v + m * 0.9 + mr * 0.1 + XL[i] * dX + CR[i]) * fade; out[2 * i + 1] = (v + mr * 0.9 + m * 0.1 + XR[i] * dX + CR[i]) * fade; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
const RAW = path.join(process.env.OUT || ROOT_DIR, 'audio-raw.wav'), OUTF = path.join(process.env.OUT || ROOT_DIR, 'audio.wav'); fs.writeFileSync(RAW, buf);
const lufs = (f) => { const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' }).stderr; const q = r.slice(r.lastIndexOf('Summary')); return [+/I:\s+(-?[\d.]+)/.exec(q)[1], +/Peak:\s+(-?[\d.]+)/.exec(q)[1]]; };
let gain = TARGET - lufs(RAW)[0], res; for (let k = 0; k < 4; k++) { execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', RAW, '-af', `volume=${gain.toFixed(2)}dB,aresample=192000,alimiter=limit=0.76:attack=2:release=60:level=false,aresample=48000`, OUTF]); res = lufs(OUTF); if (Math.abs(res[0] - TARGET) < 0.15) break; gain += TARGET - res[0]; }
const sil = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', OUTF, '-af', 'silencedetect=n=-45dB:d=1', '-f', 'null', '-'], { encoding: 'utf8' }).stderr.match(/silence_start: [\d.]+/g) || [];
console.log(`audio.wav ${DUR} s, ${res[0]} LUFS, true peak ${res[1]} dB, silence > 1 s: ${sil.length ? sil.join(', ') : 'none'}`); if (missing.length) console.log('MISSING effects (skipped):', missing.join(', '));
