// Sound of the narrated hospital tube film: voice (voice/voice.wav, final) on top, a soft music bed ducked under it, real recorded
// effects (sfx/<name>.mp3 → sfx/<name>.f32: 48 kHz mono, loudnorm −20 LUFS) on the narration's word times (ot-time.js T, TRIPS).
// A missing effect file is reported and skipped, so the mix always runs.
// usage: node tools/audio.mjs [--list]   → audio-raw.wav (stereo 48 kHz), then the two-pass loudnorm of README.md → audio.wav
import fs from 'node:fs'; import vm from 'node:vm';
const at = (p) => new URL('../' + p, import.meta.url); for (const f of ['ot-lines.js', 'ot-time.js']) vm.runInThisContext(fs.readFileSync(at(f), 'utf8'), { filename: f });
const K = globalThis.OT, T = K.T, { st, en, DUR, sm, seg, clamp } = K, SR = 48000, N = Math.ceil(DUR * SR), TAU = Math.PI * 2;
const trip = (id) => K.TRIPS.find((r) => r.id === id);

// ================= EFFECT SLOTS =================
// file: what must be recorded, seconds · uses: [start, end, gain, options]; loop = the file is looped with a cross-fade; rate = playback speed
const inTube = [['z1', 0.16], ['z2', 0.12], ['z3', 0.12], ['qU', 0.2], ['x1', 0.16], ['x2', 0.16], ['qW', 0.1], ['k2', 0.09], ['k3', 0.09], ['e1', 0.12], ['e2', 0.1], ['e3', 0.1]];
export const SLOTS = {
  ambience: { len: 20, loop: 1, what: 'busy hospital ward room tone: distant soft voices without words, faint monitor beeps, trolley wheels far away; no music', uses: [[0, S(2), 0.16], [st('launch'), T.up + 0.6, 0.1], [T.squeeze, S(11) + 0.4, 0.13], [st('many'), DUR, 0.07]] },
  latch: { len: 1.5, what: 'plastic screw or swivel lid of a hard plastic container closing with a firm click', uses: [[K.TH2.lid[0], 0, 0.5], [T.paper + 0.55, 0, 0.45]] },
  door: { len: 1.5, what: 'small plastic sliding door of a machine closing, soft clack', uses: [[K.TH2.door[0], 0, 0.4], [T.land + 0.7, 0, 0.35]] },
  keypad: { len: 1, what: 'two short button presses on a medical device keypad with quiet beeps', uses: [[K.TH2.press[0], 0, 0.4]] },
  launch: { len: 2, what: 'pneumatic tube carrier sucked away: sudden air whoosh with a dull thump at the start, rising then fading', uses: [[trip('hook').t0 - 0.05, 0, 0.75], [T.leave - 0.08, 0, 0.6], [K.tPush + 0.25, 0, 0.7], ...['z1', 'z2', 'z3', 'qU', 'x1', 'x2', 'qW', 'e1', 'e2', 'e3'].map((id) => [trip(id).t0 - 0.05, 0, id === 'qU' ? 0.35 : 0.2])] },
  slide: { len: 1.5, what: 'felt-ringed plastic cylinder pushed into a plastic pipe, soft rubbing', uses: [[K.sIn[0] + 0.45, 0, 0.6]] },
  blower: { len: 8, loop: 1, what: 'industrial side channel vacuum blower running steadily, deep hum with airy whine, close', uses: [[T.fan - 0.2, st('launch') - 0.1, 0.24, { rate: (t) => 0.8 + 0.2 * sm(seg(t, T.fan - 0.2, T.fan + 0.8)) }], [58.2, 64.6, 0.1], [T.fans - 0.2, T.par + 0.6, 0.14]] },
  valve: { len: 1.5, what: 'motorised air damper valve turning over: short electric motor and a solid metal clunk, air flow changing', uses: [[T.turnv - 0.1, 0, 0.6], [62.95, 0, 0.35]] },
  rattle: { len: 6, loop: 1, what: 'plastic carrier travelling fast inside a plastic pneumatic pipe, hollow rumble with light rattling, passing', uses: [[T.leave + 0.3, 59.7, 0.22, { rate: (t) => 0.7 + 0.12 * K.hA.v(t) }], [K.tPush + 0.2, 67.4, 0.4, { rate: (t) => 0.75 + 0.06 * K.hB.v(t) }], [67.4, T.land, 0.1, { rate: () => 0.6 }], ...inTube.flatMap(([id, g]) => { const r = trip(id); return [[r.t0 + 0.1, r.t1 - 0.1, g], [r.t2 + 0.1, r.t3 - 0.6, g]]; })] },
  divert: { len: 2, what: 'small geared electric motor turning a mechanism for one second, then a metal clunk as it locks', uses: [[T.swing - 0.1, 0, 0.6]] },
  blow: { len: 2, what: 'person blowing through a drinking straw, airy breath', uses: [[T.pellet - 0.5, 0, 0.4]] },
  cushion: { len: 3.5, what: 'air being squeezed out softly: long gentle pneumatic hiss that fades away', uses: [[T.squeeze - 0.2, 0, 0.4]] },
  land: { len: 1.5, what: 'plastic container set down softly on a rubber pad, dull soft thud with a tiny air puff', uses: [[T.land + 0.45, 0, 0.6], ...['qU', 'x2', 'qW'].map((id) => [trip(id).t3 - 0.05, 0, 0.22])] },
  sensor: { len: 0.6, what: 'very quiet short soft electronic blip of a sensor', uses: [[T.sens, 0, 0.2], [T.report, 0, 0.16], [T.right, 0, 0.2]] },
};
function S(i) { return K.S[i]; }
if (process.argv.includes('--list')) { for (const [k, s] of Object.entries(SLOTS)) console.log(`| \`sfx/${k}.mp3\` | ${s.len} s${s.loop ? ' (loop)' : ''} | ${s.uses.map((u) => u[0].toFixed(1) + (s.loop ? '–' + u[1].toFixed(1) : '')).join(', ')} | ${s.what} |`); process.exit(0); }

const XL = new Float32Array(N), XR = new Float32Array(N), M = new Float32Array(N), VO = new Float32Array(N), missing = [];
const load = (k) => { const p = at(`sfx/${k}.f32`); if (!fs.existsSync(p)) { missing.push(k); return null; } const b = fs.readFileSync(p); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const addX = (i, v, pan = 0) => { if (i >= 0 && i < N) { XL[i] += v * Math.min(1, 1 - pan); XR[i] += v * Math.min(1, 1 + pan); } };
const RAMP = (t, a, b, f = 0.35) => sm(seg(t, a, a + f)) * (1 - sm(seg(t, b - f, b)));
for (const [k, s] of Object.entries(SLOTS)) { const B = load(k); if (!B) continue;
  if (s.loop) { const X = Math.round(0.3 * SR), L = B.length - X, C = B.slice(0, L); for (let i = 0; i < X; i++) { const w = i / X; C[i] = B[i] * Math.sqrt(w) + B[L + i] * Math.sqrt(1 - w); }
    s.uses.forEach(([a, b, g, o = {}], n) => { let p = (n * 1.37 * SR) % L; const i1 = Math.min(N, Math.round(b * SR)); for (let i = Math.max(0, Math.round(a * SR)); i < i1; i++) { const t = i / SR, j = Math.floor(p), w = p - j; addX(i, (C[j % L] * (1 - w) + C[(j + 1) % L] * w) * g * RAMP(t, a, b), 0); p += o.rate ? o.rate(t) : 1; if (p >= L) p -= L; } }); }
  else for (const [a, , g] of s.uses) { const i0 = Math.round(a * SR), F = Math.round(0.15 * SR), L = Math.min(B.length, Math.round(s.len * 1.3 * SR)); for (let i = 0; i < L; i++) addX(i0 + i, B[i] * g * Math.min(1, (L - i) / F, (i + 1) / 200)); } }

// ================= MUSIC bed: soft chords, 84 BPM, ducked under the voice =================
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12), BEAT = 60 / 84, BAR = 4 * BEAT, PROG = [[50, 57, 62, 66], [47, 54, 62, 66], [43, 50, 59, 62], [45, 52, 61, 64]];
const tone = (t0, d, f, amp, att, dec, h2 = 0.25) => { const i0 = Math.round(t0 * SR), L = Math.round(d * SR); for (let k = 0; k < L && i0 + k < N; k++) { const u = k / SR, e = Math.min(1, u / att) * Math.min(1, (d - u) / 0.6) * (dec ? Math.exp(-u / dec) : 1); M[i0 + k] += (Math.sin(TAU * f * u) + h2 * Math.sin(TAU * 2 * f * u + 0.4) + 0.3 * Math.sin(TAU * f * 1.003 * u + 1)) * e * amp; } };
for (let b = 0; b * BAR < DUR; b++) { const c = b * BAR > DUR - BAR * 1.2 ? PROG[0] : PROG[b % 4], t0 = b * BAR; for (const m of c) tone(t0, Math.min(BAR + 1.2, DUR - t0), midi(m), 0.016, 0.9, 0); tone(t0, Math.min(2.2, DUR - t0), midi(c[0] - 12), 0.045, 0.02, 0.9); for (let k = 0; k < 8; k++) { const t = t0 + k * BEAT / 2; if (t > DUR - 1.6) break; tone(t, 1.2, midi(c[[1, 2, 3, 2, 1, 3, 2, 3][k]] + 12), 0.011, 0.005, 0.28, 0.15); } }

// ================= VOICE + ducking =================
{ const b = fs.readFileSync(at('voice/voice.wav')); let o = 12; while (b.toString('ascii', o, o + 4) !== 'data') o += 8 + b.readUInt32LE(o + 4); const n = b.readUInt32LE(o + 4) / 2; for (let i = 0; i < n && i < N; i++) VO[i] = b.readInt16LE(o + 8 + 2 * i) / 32768; }
let env = 0; const duck = new Float32Array(N), aA = Math.exp(-1 / (0.03 * SR)), aR = Math.exp(-1 / (0.45 * SR)); let rms = 0, cnt = 0; for (let i = 0; i < N; i++) { const x = Math.abs(VO[i]); env = x > env ? aA * env + (1 - aA) * x : aR * env + (1 - aR) * x; duck[i] = clamp(env / 0.05); if (x > 0.01) { rms += x * x; cnt++; } }
const gV = 0.11 / Math.sqrt(rms / Math.max(1, cnt)), out = Buffer.alloc(44 + N * 4); let pk = 0;
out.write('RIFF', 0); out.writeUInt32LE(36 + N * 4, 4); out.write('WAVEfmt ', 8); out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22); out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 4, 28); out.writeUInt16LE(4, 32); out.writeUInt16LE(16, 34); out.write('data', 36); out.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { const f = Math.min(1, i / (0.25 * SR), (N - i) / (0.8 * SR)), d = duck[i], m = M[i] * (1 - 0.6 * d), x = 1 - 0.45 * d; for (const [c, X] of [[0, XL], [1, XR]]) { const v = Math.tanh((VO[i] * gV + m + X[i] * x * 0.55) * f); pk = Math.max(pk, Math.abs(v)); out.writeInt16LE(Math.round(clamp(v, -1, 1) * 32000), 44 + i * 4 + c * 2); } }
fs.writeFileSync(at('audio-raw.wav'), out); console.log(`audio-raw.wav ${DUR} s, peak ${pk.toFixed(2)}`); if (missing.length) console.log('MISSING sfx (skipped): ' + missing.join(', '));
