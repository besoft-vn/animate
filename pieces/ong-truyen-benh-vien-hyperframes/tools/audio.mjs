// Sound of the narrated hospital tube film: voice (voice/voice.wav, final) on top, a soft music bed ducked under it, real recorded
// effects (sfx/<name>.mp3 → sfx/<name>.f32: 48 kHz mono; levelled here per file: lvl) on the narration's word times (ot-time.js T, TRIPS).
// A missing effect file is reported and skipped, so the mix always runs.
// usage: node tools/audio.mjs [--list]   → audio-raw.wav (stereo 48 kHz), then the two-pass loudnorm of README.md → audio.wav
import fs from 'node:fs'; import vm from 'node:vm';
const at = (p) => new URL('../' + p, import.meta.url); for (const f of ['ot-lines.js', 'ot-time.js']) vm.runInThisContext(fs.readFileSync(at(f), 'utf8'), { filename: f });
const K = globalThis.OT, T = K.T, { st, en, DUR, sm, seg, clamp } = K, SR = 48000, N = Math.ceil(DUR * SR), TAU = Math.PI * 2;
const trip = (id) => K.TRIPS.find((r) => r.id === id);

// ================= EFFECT SLOTS =================
// what: the recording · on: loudest onset inside the file (s, measured) · lvl: level the file is normalised to (RMS of its loudest 50 ms, or of the whole loop)
// loops: uses [start, end, gain, {rate}] cross-faded · hits: [event, gain, label] the onset lands exactly on the event · win: only this part of the file is used
const inTube = [['z1', 0.2], ['z2', 0.14], ['z3', 0.14], ['qU', 0.3], ['qW', 0.26], ['qT', 0.22], ['tr', 0.3], ['k3', 0.08], ['e1', 0.14], ['e2', 0.1], ['e3', 0.1]];
const starts = [[trip('hook').t0, 0.8, 'hook'], [T.leave, 0.5, 'hero up'], [K.tPush, 0.8, 'hero down'], ...[['z1', 0.4], ['z2', 0.28], ['z3', 0.28], ['qU', 0.65], ['qW', 0.6], ['qT', 0.5], ['tr', 0.5], ['e1', 0.35], ['e2', 0.25], ['e3', 0.25]].map(([id, g]) => [trip(id).t0, g, id]), ...[['z1', 0.5], ['qU', 0.4], ['qW', 0.35], ['tr', 0.3]].map(([id, g]) => [trip(id).t2, g, id + ' down'])];
const sensorHits = (() => { const r = trip('tr'), out = []; for (const s of K.SENS) if (s.path === 'lab') { let b = null; for (let t = r.t0; t < r.t1; t += 0.005) { const d = K.len(K.sub(K.pose(r.A, r.at(t).s).p, s.p)); if (!b || d < b[0]) b = [d, t]; } if (b[0] < 0.1) out.push(b[1]); } return out.sort((a, b) => a - b); })();
export const SLOTS = {
  ambience: { len: 20, loop: 1, trim: [0.1, 19.7], lvl: 0.06, what: 'busy hospital ward room tone', uses: [[0, S(2), 0.42], [st('launch'), T.up + 0.6, 0.3], [T.squeeze, S(11) + 0.4, 0.34], [K.MANY[0], K.S[12], 0.28], [K.S[13], K.QEND, 0.22], [K.DELIV[0], DUR, 0.24]] },
  latch: { len: 1.5, on: 0.43, lvl: 0.2, what: 'lid of a hard plastic container closing with a firm click', hits: [[K.TH2.lid[1], 0.7, 'lid'], [T.paper + 0.83, 0.6, 'lid (studio)']] },
  door: { len: 1.5, on: 0.96, from: 0.8, lvl: 0.2, what: 'small plastic sliding door, soft clack', hits: [[K.TH2.door[1], 0.45, 'station door'], [K.hero.t3 + 0.83, 0.35, 'door opens'], ...['z1', 'z3', 'z2'].map((id) => [trip(id).put + 0.24, 0.3, 'door ' + id]), ...['qT', 'k3', 'tr'].map((id) => [trip(id).t3 + 0.32, 0.25, 'door ' + id])] },
  keypad: { len: 0.5, on: 0.27, fall: 0.06, lvl: 0.12, what: 'two short button presses with quiet beeps', hits: [[K.TH2.press[0], 0.7, 'bấm'], [K.TH2.press[0] + 0.262, 0.5, 'bấm, second key'], [trip('z1').t0 - 0.27, 0.7, 'three senders press'], [trip('qU').t0 - 0.27, 0.45, 'urgent press']] },
  launch: { len: 2, on: 0.37, lvl: 0.24, what: 'carrier sucked away: short air thump', hits: starts },
  rush: { file: 'rattle', len: 1.7, on: 0, win: [2.5, 5], rise: 0.12, fall: 1.2, lvl: 0.2, what: 'air rush under every departure (loud middle of rattle.mp3)', hits: starts.map(([t, g, l]) => [t + 0.02, g * 0.75, l]) },
  slide: { len: 1.5, on: 0, from: 0.4, lvl: 0.1, what: 'felt-ringed cylinder pushed into a plastic pipe', hits: [[K.sIn[0] + 0.45, 0.8, 'into the tube'], [T.vial2 + 1.16, 0.35, 'into the station']] },
  blower: { len: 8, loop: 1, trim: [0.3, 7.7], lvl: 0.13, what: 'side channel blower, deep hum with airy whine', uses: [[T.fan - 0.2, K.STRAW[0] + 0.1, 0.26, { rate: (t) => 0.8 + 0.2 * sm(seg(t, T.fan - 0.2, T.fan + 0.8)) }], [K.STRAW[0], K.STRAW[1], 0.05], [K.STRAW[1] - 0.1, st('launch') - 0.1, 0.24], [58.2, 64.6, 0.12], [T.fans - 0.4, T.par + 0.7, 0.24]] },
  valve: { len: 1.5, on: 0.18, lvl: 0.2, what: 'motorised air valve turning over, metal clunk', hits: [[T.turnv + 0.68, 0.6, 'valve'], [63.48, 0.35, 'valve (line 1)'], [86.7, 0.3, 'valves (3 lines)']] },
  rattle: { len: 6, loop: 1, trim: [2.4, 5.2], lvl: 0.13, what: 'carrier travelling inside a plastic pipe, hollow rumble', uses: [[T.leave + 0.3, 59.8, 0.3, { rate: (t) => 0.7 + 0.12 * K.hA.v(t) }], [K.tPush + 0.2, 67.4, 0.6, { rate: (t) => 0.75 + 0.06 * K.hB.v(t) }], [67.4, T.land, 0.2, { rate: () => 0.6 }], ...inTube.flatMap(([id, g]) => { const r = trip(id); return [[r.t0 + 0.1, r.t1 - 0.1, g], [r.t2 + 0.1, Math.min(DUR, r.t3) - 0.5, g]]; })] },
  divert: { len: 2, on: 1.43, lvl: 0.2, what: 'geared motor for one second, then a metal clunk', hits: [[63.6, 0.75, 'S-tube locks'], [trip('z1').t1 + 0.58, 0.35, 'S-tubes (3 lines)']] },
  blow: { len: 2, on: 0.41, lvl: 0.12, what: 'person blowing through a drinking straw', hits: [[T.pellet - 0.42, 0.8, 'straw']] },
  cushion: { len: 3.5, on: 1.5, rise: 0.6, fall: 1.4, hp: 1, lvl: 0.13, what: 'air squeezed out softly, long gentle hiss', hits: [[T.squeeze + 0.9, 0.75, 'air cushion']] },
  land: { len: 1.5, on: 0.4, lvl: 0.22, what: 'container set down softly on a rubber pad', hits: [[K.hero.t3 - 0.06, 0.6, 'hero lands'], ...['z1', 'z2', 'z3', 'qU', 'qT', 'k3', 'tr'].map((id) => [trip(id).t3 - 0.04, { z2: 0.2, z3: 0.2 }[id] || 0.34, id + ' lands'])] },
  sensor: { len: 0.6, on: 0.18, lvl: 0.1, what: 'very quiet short electronic blip', hits: sensorHits.filter((_, i) => i % 2 === 0).map((t, i) => [t, 0.3, 'sensor ' + (i + 1)]) },
};
function S(i) { return K.S[i]; }
if (process.argv.includes('--list')) { for (const [k, s] of Object.entries(SLOTS)) console.log(`| \`sfx/${s.file || k}.mp3\`${s.file ? ' (' + k + ')' : ''} | ${s.loop ? s.uses.map((u) => u[0].toFixed(1) + '–' + u[1].toFixed(1)).join(', ') : s.hits.map((u) => u[0].toFixed(2)).join(', ')} | ${s.on ?? 'loop'} | ${s.what} |`); process.exit(0); }

const XL = new Float32Array(N), XR = new Float32Array(N), M = new Float32Array(N), VO = new Float32Array(N), missing = [], HITS = [];
const load = (k) => { const p = at(`sfx/${k}.f32`); if (!fs.existsSync(p)) { missing.push(k); return null; } const b = fs.readFileSync(p); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const add2 = (i, v) => { if (i >= 0 && i < N) { XL[i] += v; XR[i] += v; } };
const RAMP = (t, a, b, f = 0.35) => sm(seg(t, a, a + f)) * (1 - sm(seg(t, b - f, b)));
const loud = (B, w) => { let m = 0; for (let i = 0; i + w <= B.length; i += w >> 1) { let e = 0; for (let j = 0; j < w; j++) e += B[i + j] ** 2; m = Math.max(m, e / w); } return Math.sqrt(m); };
for (const [k, s] of Object.entries(SLOTS)) { let B = load(s.file || k); if (!B) continue; const cutB = s.win || s.trim; if (cutB) B = B.slice(cutB[0] * SR, cutB[1] * SR);
  if (s.hp) { let y = 0, x0 = 0; const a = Math.exp(-TAU * 220 / SR); B = B.map((x) => { y = a * (y + x - x0); x0 = x; return y; }); }
  { const g = s.lvl / loud(B, s.loop ? B.length >> 1 : Math.round(0.05 * SR)); B = B.map((x) => x * g); }
  if (s.loop) { const X = Math.round(0.3 * SR), L = B.length - X, C = B.slice(0, L); for (let i = 0; i < X; i++) { const w = i / X; C[i] = B[i] * Math.sqrt(w) + B[L + i] * Math.sqrt(1 - w); }
    s.uses.forEach(([a, b, g, o = {}], n) => { if (b <= a) return; let p = (n * 1.37 * SR) % L; const i1 = Math.min(N, Math.round(b * SR)); for (let i = Math.max(0, Math.round(a * SR)); i < i1; i++) { const t = i / SR, j = Math.floor(p), w = p - j; add2(i, (C[j % L] * (1 - w) + C[(j + 1) % L] * w) * g * RAMP(t, a, b)); p += o.rate ? o.rate(t) : 1; if (p >= L) p -= L; } }); }
  else for (const [ev, g, label] of s.hits) { const from = Math.round((s.from || 0) * SR), i0 = Math.round((ev - s.on) * SR), L = Math.min(B.length, Math.round(s.len * SR)), up = Math.max(1, (s.rise || 0.004) * SR), dn = (s.fall || 0.2) * SR, Y = new Float32Array(L);
    for (let i = from; i < L; i++) { Y[i] = B[i] * g * Math.min(1, (i - from) / up) * Math.min(1, (L - i) / dn); add2((s.on ? i0 : i0 - from) + i, Y[i]); }
    if (['latch', 'door', 'keypad', 'launch', 'valve', 'divert', 'land', 'sensor'].includes(k)) { let m = 0, w = 0; const W = 480; for (let i = 0; i + W <= L; i += 48) { let e = 0; for (let j = 0; j < W; j++) e += Y[i + j] ** 2; if (e > m) { m = e; w = i; } } HITS.push([k, label, ev, (i0 + w + W / 2) / SR, 10 * Math.log10(m / W)]); } } }
console.log('effect    event                    event s   peak s    diff ms'); for (const [k, l, a, b, d] of HITS) console.log(k.padEnd(9), l.padEnd(24), a.toFixed(3).padStart(7), b.toFixed(3).padStart(8), ((b - a) * 1000).toFixed(0).padStart(8), d.toFixed(0).padStart(5) + ' dB');

// ================= MUSIC bed: soft chords, 84 BPM, ducked under the voice =================
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12), BEAT = 60 / 84, BAR = 4 * BEAT, PROG = [[50, 57, 62, 66], [47, 54, 62, 66], [43, 50, 59, 62], [45, 52, 61, 64]];
const tone = (t0, d, f, amp, att, dec, h2 = 0.25) => { const i0 = Math.round(t0 * SR), L = Math.round(d * SR); for (let k = 0; k < L && i0 + k < N; k++) { const u = k / SR, e = Math.min(1, u / att) * Math.min(1, (d - u) / 0.6) * (dec ? Math.exp(-u / dec) : 1); M[i0 + k] += (Math.sin(TAU * f * u) + h2 * Math.sin(TAU * 2 * f * u + 0.4) + 0.3 * Math.sin(TAU * f * 1.003 * u + 1)) * e * amp; } };
for (let b = 0; b * BAR < DUR; b++) { const c = b * BAR > DUR - BAR * 1.2 ? PROG[0] : PROG[b % 4], t0 = b * BAR; for (const m of c) tone(t0, Math.min(BAR + 1.2, DUR - t0), midi(m), 0.016, 0.9, 0); tone(t0, Math.min(2.2, DUR - t0), midi(c[0] - 12), 0.045, 0.02, 0.9); for (let k = 0; k < 8; k++) { const t = t0 + k * BEAT / 2; if (t > DUR - 1.6) break; tone(t, 1.2, midi(c[[1, 2, 3, 2, 1, 3, 2, 3][k]] + 12), 0.011, 0.005, 0.28, 0.15); } }

// ================= VOICE + ducking =================
{ const b = fs.readFileSync(at('voice/voice.wav')); let o = 12; while (b.toString('ascii', o, o + 4) !== 'data') o += 8 + b.readUInt32LE(o + 4); const n = b.readUInt32LE(o + 4) / 2; for (let i = 0; i < n && i < N; i++) VO[i] = b.readInt16LE(o + 8 + 2 * i) / 32768; }
let env = 0; const duck = new Float32Array(N), aA = Math.exp(-1 / (0.03 * SR)), aR = Math.exp(-1 / (0.45 * SR)); let rms = 0, cnt = 0; for (let i = 0; i < N; i++) { const x = Math.abs(VO[i]); env = x > env ? aA * env + (1 - aA) * x : aR * env + (1 - aR) * x; duck[i] = clamp(env / 0.05); if (x > 0.01) { rms += x * x; cnt++; } }
const gV = 0.11 / Math.sqrt(rms / Math.max(1, cnt));
// clear speech: every word aims CLEAR dB above everything else in 300–4000 Hz; where an effect is louder it steps back (≤ 20 dB), with soft ramps
const CLEAR = 14, soft = new Float32Array(N).fill(1); { const band = (f) => { const o = new Float32Array(N), h = Math.exp(-TAU * 300 / SR), l = Math.exp(-TAU * 4000 / SR); let x0 = 0, y1 = 0, y2 = 0, z = 0, w0 = 0; for (let i = 0; i < N; i++) { const x = f(i); y1 = h * (y1 + x - x0); x0 = x; y2 = h * (y2 + y1 - w0); w0 = y1; z = (1 - l) * y2 + l * z; o[i] = z; } return o; };
  const V = band((i) => VO[i] * gV), E = band((i) => (XL[i] * (1 - 0.55 * duck[i]) * 0.8 + M[i] * (1 - 0.6 * duck[i]))), words = JSON.parse(fs.readFileSync(at('voice.json'), 'utf8')).lines.flatMap((l) => l.words.map((w) => [w.t0 ?? w.start, w.t1 ?? w.end])), rp = Math.round(0.08 * SR);
  for (const [a, b] of words) { const i0 = Math.round(a * SR), i1 = Math.min(N, Math.round(b * SR)); let v = 0, e = 0; for (let i = i0; i < i1; i++) { v += V[i] ** 2; e += E[i] ** 2; } const g = clamp(Math.pow(10, (10 * Math.log10(v / (e + 1e-12)) - CLEAR) / 20), 0.1, 1); if (g > 0.98) continue; for (let i = Math.max(0, i0 - rp); i < Math.min(N, i1 + rp); i++) { const u = i < i0 ? sm((i - i0 + rp) / rp) : i > i1 ? 1 - sm((i - i1) / rp) : 1; soft[i] = Math.min(soft[i], 1 - (1 - g) * u); } } }
const out = Buffer.alloc(44 + N * 4); let pk = 0;
out.write('RIFF', 0); out.writeUInt32LE(36 + N * 4, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22); out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { const f = Math.min(1, i / (0.25 * SR), (N - i) / (0.8 * SR)), d = duck[i], m = M[i] * (1 - 0.6 * d) * (0.3 + 0.7 * soft[i]), x = (1 - 0.55 * d) * soft[i]; for (const [c, X] of [[0, XL], [1, XR]]) { const v = Math.tanh((VO[i] * gV + m + X[i] * x * 0.8) * f); pk = Math.max(pk, Math.abs(v)); out.writeInt16LE(Math.round(clamp(v, -1, 1) * 32000), 44 + i * 4 + c * 2); } }
fs.writeFileSync(at('audio-raw.wav'), out);
if (process.env.STEMS) { const w = (n, f) => { const a = new Float32Array(N); for (let i = 0; i < N; i++) a[i] = f(i); fs.writeFileSync(process.env.STEMS + n, Buffer.from(a.buffer)); }; w('/voice.f32', (i) => VO[i] * gV); w('/rest.f32', (i) => M[i] * (1 - 0.6 * duck[i]) * (0.3 + 0.7 * soft[i]) + (XL[i] + XR[i]) / 2 * (1 - 0.55 * duck[i]) * soft[i] * 0.8); }   // for measuring voice against everything else
 console.log(`audio-raw.wav ${DUR} s, peak ${pk.toFixed(2)}`); if (missing.length) console.log('MISSING sfx (skipped): ' + missing.join(', '));
