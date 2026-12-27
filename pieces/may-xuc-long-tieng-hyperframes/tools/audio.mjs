// Sound for "Máy xúc thuỷ lực", narrated version: the approved voice (voice/voice.wav) first, effects and music step back around every word. Every effect sits on the clock of mx-time.js (same clock as the picture).
// Mechanical sounds are recorded-type effects: sfx/<name>.mp3 (list, prompts and lengths: sfx/REQUEST.md). They are decoded here with ffmpeg (48 kHz mono,
// level-matched to −20 dBFS RMS). A missing file is reported and skipped, so the film can be previewed with the music bed alone.
//   loops : seamless (crossfaded ends), gain envelope, constant playback rate (no rising-pitch loops)
//   hits  : the first 10 ms window that reaches 70 % of the file's peak is measured and placed exactly on the event; a table prints the error
//   music : soft pad + bass + plucks the whole way (never silent). No synthesized effects.
//   duck  : envelope of the voice, plus a per-word measurement (300–4000 Hz) that keeps effects + music 14 dB under each word
// usage: node tools/audio.mjs   → audio-raw.wav + audio.wav (two-pass loudnorm, −15 LUFS, −1,5 dBTP)
import fs from 'node:fs'; import vm from 'node:vm'; import { execFileSync, spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
vm.runInThisContext(fs.readFileSync(new URL('../mx-lines.js', import.meta.url), 'utf8')); vm.runInThisContext(fs.readFileSync(new URL('../mx-time.js', import.meta.url), 'utf8'));
const K = globalThis.MX, T = K.T, S = K.S, DUR = K.DUR, SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), XL = new Float32Array(N), XR = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12), NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), seg = (t, a, b) => clamp((t - a) / (b - a)), sm = K.sm, file = (p) => fileURLToPath(new URL('../' + p, import.meta.url));
const addM = (i, v) => { if (i >= 0 && i < N) M[i] += v; }, addX = (i, v, pan = 0) => { if (i >= 0 && i < N) { XL[i] += v * Math.min(1, 1 - pan); XR[i] += v * Math.min(1, 1 + pan); } };
const missing = new Set(), CACHE = {};
function load(name) {
  if (name in CACHE) return CACHE[name]; const p = file(`sfx/${name}.mp3`); if (!fs.existsSync(p)) { missing.add(name); return (CACHE[name] = null); }
  const b = execFileSync('ffmpeg', ['-v', 'error', '-i', p, '-ar', '48000', '-ac', '1', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }), B = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~3)));
  // level: RMS of the loudest half of the 50 ms windows → 0,1
  const w = 2400, R = []; for (let i = 0; i + w <= B.length; i += w) { let s = 0; for (let k = 0; k < w; k++) s += B[i + k] ** 2; R.push(s / w); } R.sort((x, y) => y - x); const h = R.slice(0, Math.max(1, R.length >> 1)), g = 0.1 / Math.sqrt(h.reduce((x, y) => x + y, 0) / h.length + 1e-9); for (let i = 0; i < B.length; i++) B[i] *= g; return (CACHE[name] = B);
}
function mkLoop(name, xf = 0.4) { const B = load(name); if (!B) return null; let a = 0, b = B.length; while (a < b && Math.abs(B[a]) < 0.01) a++; while (b > a && Math.abs(B[b - 1]) < 0.01) b--; const X = Math.min(Math.round(xf * SR), (b - a) >> 2), L = b - a - X, o = new Float32Array(L); for (let k = 0; k < L; k++) o[k] = B[a + k]; for (let k = 0; k < X; k++) { const w = k / X; o[k] = B[a + k] * Math.sqrt(w) + B[b - X + k] * Math.sqrt(1 - w); } return o; }
function play(L, t0, t1, g, r = 1, pan = 0, off = 0) { if (!L) return; let p = off * SR; for (let i = Math.max(0, Math.round(t0 * SR)); i < Math.min(N, Math.round(t1 * SR)); i++) { const t = i / SR, a = g(t), q = p % L.length, j = Math.floor(q), w = q - j; if (a > 1e-5) addX(i, (L[j] * (1 - w) + L[(j + 1) % L.length] * w) * a, pan); p += r; } }
const TABLE = [];
function onset(B) { let pk = 0; for (const v of B) pk = Math.max(pk, Math.abs(v)); for (let i = 0; i + 480 <= B.length; i += 48) { let m = 0; for (let k = 0; k < 480; k++) m = Math.max(m, Math.abs(B[i + k])); if (m >= 0.7 * pk) { for (let k = 0; k < 480; k++) if (Math.abs(B[i + k]) >= 0.7 * pk) return i + k; return i; } } return 0; }
function hit(name, tEv, gain, len = 99, pan = 0, fade = 0.25) {   // peak onset on tEv; starts earlier with the natural run-in of the file
  const B = load(name); if (!B) return; const o = onset(B), i0 = Math.round(tEv * SR) - o, e = Math.min(B.length, o + Math.round(len * SR)), F = Math.round(fade * SR);
  for (let k = 0; k < e; k++) addX(i0 + k, B[k] * gain * Math.min(1, (e - k) / F, (k + 1) / 240), pan); TABLE.push([name, tEv, (i0 + o) / SR - tEv]);
}
function pad(t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); addM(i, v * e * amp / freqs.length); } }
function pluckM(t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); addM(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); addM(i0 + k, Math.sin(TAU * f * u) * e * amp); } }

// ================= MUSIC bed (92 BPM, soft, never silent) =================
const BEAT = 60 / 92, BAR = BEAT * 4, PROG = [['G2', 'B2', 'D3'], ['E3', 'G3', 'B3'], ['C3', 'E3', 'G3'], ['D3', 'F#3', 'A3']], ROOT = ['G1', 'E2', 'C2', 'D2'];
for (let b = 0; b * BAR < DUR; b++) { const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 1.5, ch = last ? ['G2', 'B2', 'D3', 'G3'] : PROG[b % 4]; pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035, 0.8, 1.2); bass(t0, n(ROOT[b % 4]), 0.05, 1.5); bass(t0 + 2 * BEAT, n(ROOT[b % 4]), 0.03, 1.2);
  for (let k = 0; k < 8; k++) { const t = t0 + k * BEAT / 2; if (t > DUR - 1.2) break; pluckM(t, n([ch[0], ch[2], ch[1], ch[2], ch[0], ch[1], ch[2], ch[1]][k]) * 2, k % 2 ? 0.007 : 0.012, 0.4); } }
for (const [t, a] of [[T.hero2, 'D6'], [T.card + 0.3, 'G5'], [T.card + 0.6, 'B5'], [T.card + 0.9, 'D6']]) { pluckM(t, n(a), 0.035, 0.8); pluckM(t + 0.03, n('G4'), 0.015, 0.6); }

// ================= EFFECTS =================
const DIES = mkLoop('diesel_load'), IDLE = mkLoop('diesel_idle'), WHINE = mkLoop('hydraulic_whine'), PUMP = mkLoop('pump_slow', 0.2), FLOW = mkLoop('oil_flow', 0.3), TRK = mkLoop('tracks', 0.4), SWINGM = mkLoop('swing_motor', 0.3);
const edge = (t, a, b, d = 0.3) => Math.min(1, clamp((t - a) / d), clamp((b - t) / d)), end = (t) => 1 - 0.75 * seg(t, T.card, T.card + 1.5);
// how hard the hydraulics work: rod speed (m/s) and swing speed from the same functions as the picture
const work = (t) => { const r = K.rates(t); return clamp((Math.abs(r.b) + Math.abs(r.a) + Math.abs(r.k)) / 0.9); };
const psiV = (t) => { const s = K.scene(t); if (s === 7) return 0; const h = 0.03; return Math.abs(K.pose(Math.min(DUR - 0.01, t + h)).psi - K.pose(Math.max(0, t - h)).psi) / (2 * h); };
const E = (f, hz = 50) => { const a = []; for (let i = 0; i <= DUR * hz + 2; i++) a.push(f(Math.min(DUR - 0.02, i / hz))); return (t) => { const x = t * hz, i = Math.floor(x); return a[i] + (a[i + 1] - a[i]) * (x - i); }; }, WK = E(work), PV = E(psiV);
play(DIES, 0, S[1], (t) => 0.5 * edge(t, 0, S[1])); play(DIES, S[7], DUR, (t) => 0.5 * edge(t, S[7], DUR + 1) * end(t), 1, 0, 3);
play(WHINE, 0, S[1], (t) => (0.10 + 0.30 * WK(t)) * edge(t, 0, S[1]), 1, 0.1); play(WHINE, S[7], DUR, (t) => (0.10 + 0.30 * WK(t)) * edge(t, S[7], DUR + 1) * end(t), 1, 0.1, 2);
play(SWINGM, 0, S[1], (t) => 0.32 * clamp(PV(t) / 0.5) * edge(t, 0, S[1])); play(SWINGM, S[7], DUR, (t) => 0.32 * clamp(PV(t) / 0.5) * edge(t, S[7], DUR + 1) * end(t));
// S2 one cylinder, S4 valve: oil flow only while the rod moves (level ∝ speed)
const v2 = (t) => Math.abs(K.cyl2(t + 0.02) - K.cyl2(t - 0.02)) / 0.04, v4 = (t) => Math.abs(K.valveOpen(K.spool(t)));
play(IDLE, S[1], S[5], (t) => 0.12 * edge(t, S[1], S[5]));                                            // the engine stays faintly there: something always runs
play(FLOW, S[1], S[2], (t) => 0.55 * clamp(v2(t) / 0.25) * edge(t, S[1], S[2])); play(FLOW, S[3], S[4], (t) => 0.5 * v4(t) * edge(t, S[3], S[4]), 1, 0, 1.5);
play(PUMP, S[2], S[3], (t) => 0.55 * edge(t, S[2], S[3])); play(IDLE, S[2], S[3], (t) => 0.13 * edge(t, S[2], S[3]), 0.85, 0, 2); play(FLOW, S[2], S[3], (t) => (0.08 + 0.26 * sm(seg(t, T.tilt3[0], T.tilt3[1]))) * edge(t, S[2], S[3]), 0.9);   // low engine and oil bed: fills the gaps of the slow pump
play(WHINE, S[4], S[5], (t) => 0.42 * WK(t) * edge(t, S[4], S[5]), 1, 0, 1); 
for (const t of [T.j4[0] + 0.1, T.j4[2] + 0.1]) hit('joystick_click', t, 0.4, 0.6); for (const t of [T.sp4[1] - 0.15, T.sp4[3] - 0.15]) hit('valve_clunk', t, 0.5, 0.9);
play(FLOW, S[3], T.sp4[0], (t) => 0.42 * edge(t, S[3] + 0.1, T.press4[1] + 0.15, 0.15), 0.9);                 // the pump oil reaches the closed valve and stops
// S6 the continuous shot: slowed engine first (idle loop at 0,7× speed), then up to load as the clock ramps
const near = (t) => 1 - 0.6 * sm(seg(t, 86, 91)), rm = (t) => sm(seg(t, K.RAMP[0], K.RAMP[1]));
play(IDLE, S[5], S[6], (t) => 0.55 * near(t) * (1 - rm(t)) * edge(t, S[5], S[6]), 0.7); play(DIES, S[5], S[6], (t) => 0.5 * rm(t) * edge(t, S[5], S[6]));
play(FLOW, S[5], S[6], (t) => 0.42 * sm(seg(t, 81.5, 83.5)) * (1 - sm(seg(t, 91, 92.6))) * edge(t, S[5], S[6]), 0.85); play(WHINE, S[5], S[6], (t) => 0.36 * WK(t) * rm(t) * edge(t, S[5], S[6]));
// S8: tracks while the machine rolls
play(TRK, S[7], DUR, (t) => 0.45 * clamp(Math.abs(K.base(Math.min(DUR - 0.01, t + 0.02)) - K.base(Math.max(S[7], t - 0.02))) / 0.04 / 0.2) * edge(t, S[7], DUR + 1) * end(t), 1, 0, 1);
// S7
play(SWINGM, S[6], T.turn7, (t) => 0.36 * edge(t, S[6], T.turn7, 0.9) * (1 - 0.5 * sm(seg(t, 106, 108))), 0.85); play(TRK, S[6], S[7], (t) => (0.34 * sm(seg(t, T.down7 - 0.1, T.down7 + 0.9)) + 0.26 * sm(seg(t, 114.6, 115.4))) * edge(t, S[6], S[7])); play(FLOW, S[6], S[7], (t) => 0.3 * sm(seg(t, T.sv7 - 0.2, T.down7 + 0.4)) * (1 - sm(seg(t, 109, 110.5))), 0.9); play(IDLE, S[6], S[7], (t) => 0.2 * edge(t, S[6], S[7]));
// bucket events, computed from the cycle
const cyc = (t0, tauAt, R, a, b) => { const t = (tau) => t0 + tau - tauAt, F0 = K.fillAt(7.5, R); let d0 = 7.5; while (K.fillAt(d0, R) > 0.93 * F0) d0 += 0.01; let d1 = d0; while (K.fillAt(d1, R) > 0.4 * F0) d1 += 0.01;
  const ev = [['bucket_dig', t(0.25), 0.8, 3.4], ['metal_creak', t(4.75), 0.4, 1.8], ['soil_dump', t(d1 + 0.5), 0.95, 2.6], ['bucket_clank', t(11.0), 0.28, 0.8]]; for (const [f, x, g, l] of ev) if (x > a && x < b) hit(f, x, g * (x > T.card ? 0.4 : 1), l); return { d0: t(d0), d1: t(d1) }; };
if (load('bucket_dig')) hit('bucket_dig', 0.35, 0.75, 2.4);                                            // S1 opens in the middle of the pass
cyc(0, K.C1, K.PASS[1], 0.5, S[1]); cyc(S[7], K.C8, K.PASS[8], S[7] + 0.4, DUR); { const tEnd = S[6] - 1e-3; cyc(tEnd, K.tau6(tEnd), K.PASS[6], 90, S[6]); } cyc(K.TCYC - K.C1, 0, K.PASS[6], 11, S[1] - 0.6);
for (const t of [T.in5.b[1], T.in5.a[1], T.in5.k[1]]) hit('bucket_clank', t - 0.03, 0.22, 0.6);                 // the pins go home, one cylinder after another
hit('metal_creak', T.mv5.b[0] + 0.1, 0.3, 1.5); hit('bucket_dig', T.mv5.k[0] + 0.45, 0.6, 2.4); hit('bucket_clank', T.load2[1] - 0.05, 0.25, 0.8);

// ---- voice + ducking (as in the hospital-tube film)
const VO = new Float32Array(N); { const b = fs.readFileSync(file('voice/voice.wav')); let o = 12; while (b.toString('ascii', o, o + 4) !== 'data') o += 8 + b.readUInt32LE(o + 4); if (b.readUInt32LE(24) !== SR || b.readUInt16LE(22) !== 1) throw new Error('voice.wav must be 48 kHz mono'); const n = b.readUInt32LE(o + 4) / 2; for (let i = 0; i < n && i < N; i++) VO[i] = b.readInt16LE(o + 8 + 2 * i) / 32768; }
const FX = 0.8, duck = new Float32Array(N); let gV = 1; { let env = 0, rms = 0, cnt = 0; const aA = Math.exp(-1 / (0.03 * SR)), aR = Math.exp(-1 / (0.45 * SR)); for (let i = 0; i < N; i++) { const x = Math.abs(VO[i]); env = x > env ? aA * env + (1 - aA) * x : aR * env + (1 - aR) * x; duck[i] = clamp(env / 0.05); if (x > 0.01) { rms += x * x; cnt++; } } gV = 0.11 / Math.sqrt(rms / Math.max(1, cnt)); }
const CLEAR = 14, soft = new Float32Array(N).fill(1), rep = []; { const band = (f) => { const o = new Float32Array(N), h = Math.exp(-TAU * 300 / SR), l = Math.exp(-TAU * 4000 / SR); let x0 = 0, y1 = 0, y2 = 0, z = 0, w0 = 0; for (let i = 0; i < N; i++) { const x = f(i); y1 = h * (y1 + x - x0); x0 = x; y2 = h * (y2 + y1 - w0); w0 = y1; z = (1 - l) * y2 + l * z; o[i] = z; } return o; };
  const V = band((i) => VO[i] * gV), EB = band((i) => (XL[i] + XR[i]) / 2 * (1 - 0.55 * duck[i]) * FX + M[i] * (1 - 0.6 * duck[i])), words = JSON.parse(fs.readFileSync(file('voice.json'), 'utf8')).lines.flatMap((l) => l.words.map((w) => [w.t0 ?? w.start, w.t1 ?? w.end])), rp = Math.round(0.08 * SR);
  for (const [a, b] of words) { const i0 = Math.round(a * SR), i1 = Math.min(N, Math.round(b * SR)); let v = 0, e = 0; for (let i = i0; i < i1; i++) { v += V[i] ** 2; e += EB[i] ** 2; } const db = 10 * Math.log10(v / (e + 1e-12)), g = clamp(Math.pow(10, (db - CLEAR) / 20), 0.1, 1); rep.push(db - 20 * Math.log10(g)); if (g > 0.98) continue; for (let i = Math.max(0, i0 - rp); i < Math.min(N, i1 + rp); i++) { const u = i < i0 ? sm((i - i0 + rp) / rp) : i > i1 ? 1 - sm((i - i1) / rp) : 1; soft[i] = Math.min(soft[i], 1 - (1 - g) * u); } } }
rep.sort((a, b) => a - b); console.log(`voice over effects + music, 300–4000 Hz, per word: least ${rep[0].toFixed(1)} dB, 5 % ${rep[Math.floor(rep.length * 0.05)].toFixed(1)}, median ${rep[rep.length >> 1].toFixed(1)}`);
// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const t = i / SR, fade = Math.min(1, t / 0.25) * Math.min(1, (DUR - t) / 0.8), dd = Math.round(0.011 * SR), k = (1 - 0.6 * duck[i]) * (0.3 + 0.7 * soft[i]), m = M[i] * k, mr = i > dd ? M[i - dd] * k : 0, x = (1 - 0.55 * duck[i]) * soft[i] * FX, v = VO[i] * gV; out[2 * i] = Math.tanh((v + m * 0.9 + mr * 0.1 + XL[i] * x) * fade); out[2 * i + 1] = Math.tanh((v + mr * 0.9 + m * 0.1 + XR[i] * x) * fade); }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(file('audio-raw.wav'), buf);
for (const [f, t, d] of TABLE.sort((a, b) => a[1] - b[1])) console.log(`${t.toFixed(2).padStart(6)} s  ${f.padEnd(16)} Δ ${(d * 1000).toFixed(2)} ms`);
if (missing.size) console.log('MISSING (skipped):', [...missing].join(', '));
// two-pass loudness
const LN = 'loudnorm=I=-15:TP=-1.5:LRA=9', p1 = spawnSync('ffmpeg', ['-hide_banner', '-i', file('audio-raw.wav'), '-af', LN + ':print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr, J = JSON.parse(p1.slice(p1.lastIndexOf('{'), p1.lastIndexOf('}') + 1));
execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', file('audio-raw.wav'), '-af', `${LN}:measured_I=${J.input_i}:measured_TP=${J.input_tp}:measured_LRA=${J.input_lra}:measured_thresh=${J.input_thresh}:offset=${J.target_offset}:linear=true`, '-ar', '48000', '-c:a', 'pcm_s16le', file('audio.wav')]);
const p2 = spawnSync('ffmpeg', ['-hide_banner', '-i', file('audio.wav'), '-af', 'ebur128=peak=true,silencedetect=n=-50dB:d=1', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
console.log('audio.wav', DUR, 's:', (p2.match(/I:\s+[-\d.]+ LUFS/g) || []).pop(), '| true peak', (p2.match(/Peak:\s+[-\d.]+ dBFS/g) || []).pop(), '| silences > 1 s:', (p2.match(/silence_start/g) || []).length);
