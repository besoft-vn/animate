// Sound for the narrated "thử lắp từng món" film. Voice (voice/voice.wav, final) on top; a soft music bed ducked under it; real
// mechanical sounds (ElevenLabs eleven_text_to_sound_v3 effects reused from the first film, sfx/*.mp3 → sfx/*.f32, 48 kHz mono,
// loudnorm −20 LUFS) on the narration's word times (at-time.js T). Effects sit ≈ 10 dB under the voice.
// Engine stall (stall2), gear clash / grinding (grind2) and electric fan (fan2) are their own ElevenLabs effects.
// usage: node tools/audio.mjs → audio-raw.wav (stereo 48 kHz) + stems/; loudness: see README (two-pass loudnorm to −15 LUFS).
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../lt-lines.js', import.meta.url), 'utf8'));
vm.runInThisContext(fs.readFileSync(new URL('../at-time.js', import.meta.url), 'utf8'));
const K = globalThis.AT, T = K.T, S = K.S, DUR = K.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), XL = new Float32Array(N), XR = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const sm = K.sm, sid = (t) => K.sid(t);
const loadF32 = (f) => { const b = fs.readFileSync(new URL('../sfx/' + f, import.meta.url)); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const addM = (i, v) => { if (i >= 0 && i < N) M[i] += v; };
const addX = (i, v, pan = 0) => { if (i >= 0 && i < N) { XL[i] += v * Math.min(1, 1 - pan); XR[i] += v * Math.min(1, 1 + pan); } };

function mkLoop(f, s0, e0, xf = 0.4) {
  const B = loadF32(f), a = Math.round(s0 * SR), b = B.length - Math.round(e0 * SR), X = Math.round(xf * SR), L = b - a - X, out = new Float32Array(L);
  for (let k = 0; k < L; k++) out[k] = B[a + k];
  for (let k = 0; k < X; k++) { const w = k / X; out[k] = B[a + k] * Math.sqrt(w) + B[b - X + k] * Math.sqrt(1 - w); }
  return out;
}
function play(L, t0, t1, g, r = () => 1, pan = 0, off = 0) {
  const i0 = Math.max(0, Math.round(t0 * SR)), i1 = Math.min(N, Math.round(t1 * SR)); let p = off * SR;
  for (let i = i0; i < i1; i++) { const t = i / SR, a = g(t); const q = p % L.length, j = Math.floor(q), w = q - j; if (a > 1e-5) addX(i, (L[j] * (1 - w) + L[(j + 1) % L.length] * w) * a, pan); p += r(t); }
}
function shot(f, t0, gain, s0 = 0, e0 = 0, fadeOut = 0.15, pan = 0, fadeIn = 0.005) {
  const B = loadF32(f), a = Math.round(s0 * SR), b = B.length - Math.round(e0 * SR), i0 = Math.round(t0 * SR), F = Math.round(fadeOut * SR), FI = Math.max(1, Math.round(fadeIn * SR));
  for (let k = a; k < b; k++) addX(i0 + k - a, B[k] * gain * Math.min(1, (b - k) / F, (k - a + 1) / FI), pan);
}
// hit(): like shot(), but the file's loudest onset (first 10 ms window reaching 70 % of the file's peak level) lands on the event time
// (REVIEW2 S-A: the bangs sit 0,4-0,7 s into the clunk files). The file starts 30 ms before that onset.
const ONS = {}, HITS = [];
function onsetOf(f) { if (ONS[f] !== undefined) return ONS[f]; const B = loadF32(f), W = Math.round(0.01 * SR), E = []; let mx = 0;
  for (let i = 0; i + W <= B.length; i += W) { let e = 0; for (let k = 0; k < W; k++) e += B[i + k] * B[i + k]; e = Math.sqrt(e / W); E.push(e); mx = Math.max(mx, e); }
  const j = E.findIndex((e) => e >= 0.7 * mx); let pk = j; for (let q = j; q < Math.min(E.length, j + 5); q++) if (E[q] > E[pk]) pk = q; return (ONS[f] = pk * 0.01 + 0.005); }
function hit(f, tEv, gain, fadeOut = 0.25, pan = 0, label = '') { const on = onsetOf(f), s0 = Math.max(0, on - 0.03); shot(f, tEv - (on - s0), gain, s0, 0, fadeOut, pan); HITS.push([label || f, tEv, on]); }
function pad(t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); addM(i, v * e * amp / freqs.length); } }
function pluckM(t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); addM(i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); addM(i0 + k, Math.sin(TAU * f * u) * e * amp); } }


// ================= MUSIC bed (soft, 88 BPM, D major), ducked under the voice later =================
const BEAT = 60 / 88, BAR = BEAT * 4;
const PROG = [['D3', 'F#3', 'A3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3']], ROOT = ['D2', 'B1', 'G1', 'A1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 1.5, ch = last ? ['D3', 'F#3', 'A3', 'D4'] : PROG[b % 4];
  pad(t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.05, 1.0, 1.3);
  bass(t0, n(ROOT[b % 4]), 0.04, 1.5);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT; if (t > DUR - 1.2) break; pluckM(t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.01, 0.45); }
}
// ================= EFFECTS =================
const idle = mkLoop('idle1.f32', 0.5, 0.5), rev = mkLoop('rev1.f32', 0.5, 0.5), whine = mkLoop('whine1.f32', 0.5, 0.5), hiss = mkLoop('hiss1.f32', 0.2, 0.2, 0.3);
const win = (t, a, b, fi = 0.3, fo = 0.4) => sm(seg(t, a - fi, a)) * (1 - sm(seg(t, b, b + fo)));
const st = (k) => K.st(k), en = (k) => K.en(k);
// hook: the car pulls away and climbs through the gears (engine note follows the rpm of the launch model); quieter in the footwell
play(rev, 0, en('hook1') + 0.3, (t) => 0.55 * win(t, 0.2, en('hook1')) * (K.cabin(t) ? 0.55 : 1), (t) => 0.7 + 0.5 * (K.drive(t).rpm - 900) / 1800);
for (const ts of K.tShift) if (ts < en('hook1')) hit('clunk2.f32', ts + 0.1, 0.12, 0.2, 0, 'hook shift');
// direct: engine runs (idle → load), brake clamps, the engine labours and dies
play(idle, T.shaft3, T.stall3 + 0.25, (t) => 0.5 * win(t, T.shaft3 + 0.3, T.stall3 - 0.75, 0.4, 0.4), (t) => (t < T.brake3 ? 1 : 1 - 0.45 * seg(t, T.brake3, T.stall3)));
hit('clunk1.f32', T.brake3 + 0.05, 0.35, 0.25, 0, 'brake (direct)');
shot('stall2.f32', T.stall3 - 0.95, 0.85, 1.6, 0, 0.3, 0, 0.35);
// fans: switch click, motor and airflow from the word "bật"
{ const F = loadF32('fan2.f32'); play(F, T.on4 - 0.1, en('fans') + 0.2, (t) => 0.4 * win(t, T.on4, en('fans') - 0.2, 0.1, 0.4) * (t < T.on4 - 0.1 + F.length / SR ? 1 : 0)); }
// converter scenes: engine idling the whole time, oil hiss under it; brake clunk; lock-up clunk
play(idle, T.eng5 - 0.3, en('lock') + 0.2, (t) => 0.32 * win(t, T.eng5, en('lock'), 0.4, 0.3), (t) => 1 + 0.12 * seg(t, T.launch8, T.x2_8) * (t < st('lock') ? 1 : 0));
play(hiss, T.oil5, en('lock'), (t) => 0.14 * win(t, T.splash5 - 0.3, en('lock') - 0.3, 0.6, 0.3) * (1 - 0.6 * seg(t, T.press9, T.one9)), () => 1, 0.2);
hit('clunk1.f32', T.brake6 + 0.05, 0.28, 0.25, 0, 'brake (stop)');
hit('clunk2.f32', T.press9 + 0.25, 0.25, 0.25, 0, 'lock-up');
// need: gears spinning, then the clash (grinding teeth over a clunk)
play(whine, T.pairs10, T.clash10 + 0.05, (t) => 0.25 * win(t, T.pairs10 + 0.3, T.clash10, 0.4, 0.05), () => 1.1);
hit('clunk1.f32', T.clash10, 0.35, 0.3, -0.2, 'gear clash'); hit('grind2.f32', T.clash10, 0.8, 0.3, 0, 'grind');
// planet / hold: a light gear whine
play(whine, st('planet') + 1, en('hold'), (t) => 0.13 * win(t, T.mesh11 - 0.4, en('hold') - 0.3, 0.8, 0.4), () => 0.85);
// grab: drum spinning, hard clamp
play(whine, st('grab'), T.clamp13 + 0.03, (t) => 0.26 * win(t, st('grab') + 0.3, T.clamp13, 0.4, 0.03), () => 1.25);
hit('clunk1.f32', T.clamp13, 0.6, 0.3, 0, 'clamp'); hit('clunk2.f32', T.jolt13, 0.45, 0.25, 0, 'jolt');   // on the car's jolt (REVIEW1 M8)
// plates: oil pushes the piston (hiss), soft engagement
play(hiss, T.oil14, T.smooth14, (t) => 0.2 * win(t, T.oil14 + 0.2, T.press14 + 0.6, 0.3, 0.5), () => 1);
hit('clunk2.f32', T.press14 + 0.4, 0.12, 0.3, 0, 'plates close');
// two: the brake holds
hit('clunk2.f32', T.hold15 - 0.2, 0.18, 0.3, 0, 'brake D');
// double / five: gears again; solenoid clicks as packs take their places
play(whine, st('double') + 0.5, en('five'), (t) => 0.12 * win(t, T.ring16, en('five') - 0.2, 0.8, 0.4), () => 0.9);
shot('sol1.f32', T.cl17 - 0.05, 0.25, 0, 1.6, 0.2); shot('sol1.f32', T.br17 - 0.05, 0.25, 0, 1.6, 0.2);
// shift: whine underneath, a clutch clunk on each change
play(whine, st('shift'), en('shift'), (t) => 0.16 * win(t, st('shift') + 0.4, en('shift') - 0.2, 0.5, 0.4), (t) => { const g = K.gearAt(K.SHIFT, t); const r = { 1: 0.8, 2: 0.9, 3: 1.0, 4: 1.08, 5: 1.15, 6: 1.22, R: 0.85 }; return lerpR(r[g[0]], r[g[1]], g[2]); });
function lerpR(a, b, w) { return a + (b - a) * w; }
for (const k of ['g1A', 'g1D', 'g2C', 'g3', 'g4', 'g5', 'g6', 'rB', 'rD']) hit('clunk2.f32', T[k] + 0.1, 0.16, 0.25, 0.1, 'shift ' + k);
// brain: valve clicks, oil runs
shot('sol2.f32', T.open18 - 0.05, 0.3, 0, 1.2, 0.2);
play(hiss, T.oil18, en('brain'), (t) => 0.18 * win(t, T.flow18 - 0.2, en('brain') - 0.3, 0.4, 0.3), () => 1.05);
hit('clunk2.f32', T.dung18 + 0.15, 0.18, 0.25, 0, 'E applies');
// run: engine pulls through 1→6 (the note dips at each upshift), whine and oil underneath
const rr = (t) => { const g = K.gearAt(K.RUNG, t), base = 0.75 + 0.45 * seg(t, T.gas19, T.up19); return base * (1 - 0.18 * Math.sin(Math.PI * g[2])); };
play(rev, st('run'), en('run') + 0.3, (t) => 0.45 * win(t, T.gas19, en('run'), 0.4, 0.4), rr);
play(whine, st('run'), en('run'), (t) => 0.1 * win(t, T.gas19 + 0.5, en('run') - 0.2, 0.6, 0.4), () => 1);
for (let k = 1; k < K.RUNG.length; k++) hit('clunk2.f32', K.RUNG[k][0] + 0.08, 0.1, 0.2, 0, 'run shift ' + (k + 1));
// reveal: the car passes
shot('pass1.f32', st('reveal') + 0.2, 0.42, 0, 0, 1.2);
{ // table: event time vs the measured loudest 10 ms of the effects bus in [event − 0,15, event + 0,15] (neighbouring hits closer than that are not separated)
  const W = Math.round(0.01 * SR); console.log('event'.padEnd(18), 'event s', ' peak s', '  Δ ms', ' onset in file s');
  for (const [lab, te, on] of HITS) { let best = -1, bt = te; for (let i = Math.round((te - 0.15) * SR); i < Math.round((te + 0.15) * SR); i += W) { let e = 0; for (let k = 0; k < W; k++) e += (XL[i + k] || 0) ** 2; if (e > best) { best = e; bt = (i + W / 2) / SR; } }
    console.log(lab.padEnd(18), te.toFixed(3).padStart(7), bt.toFixed(3).padStart(7), String(Math.round((bt - te) * 1000)).padStart(6), on.toFixed(3).padStart(8)); } }
// ================= VOICE + ducking =================
const vb = fs.readFileSync('/tmp/claude-0/s/842112162524/scratchpad/voice.f32'); const V = new Float32Array(vb.buffer.slice(vb.byteOffset, vb.byteOffset + vb.length));
const env = new Float32Array(N); { let e = 0; const att = Math.exp(-1 / (0.02 * SR)), rel = Math.exp(-1 / (0.35 * SR)); for (let i = 0; i < N; i++) { const x = Math.abs(i < V.length ? V[i] : 0); e = x > e ? att * e + (1 - att) * x : rel * e + (1 - rel) * x; env[i] = e; } }
let vmax = 0; for (let i = 0; i < N; i++) vmax = Math.max(vmax, env[i]);
const L = new Float32Array(N), Rr = new Float32Array(N), stem = { music: new Float32Array(N), sfx: new Float32Array(N * 2), voice: new Float32Array(N) };
const MUS = 2.6, FX = 1.7, VO = 1.0;
for (let i = 0; i < N; i++) {
  const d = Math.min(1, env[i] / (0.25 * vmax)), duckM = 1 - 0.55 * d, duckX = 1 - 0.3 * d, v = (i < V.length ? V[i] : 0) * VO;
  const m = M[i] * MUS * duckM; L[i] = v + m + XL[i] * FX * duckX; Rr[i] = v + m + XR[i] * FX * duckX;
  stem.music[i] = m; stem.voice[i] = v; stem.sfx[2 * i] = XL[i] * FX * duckX; stem.sfx[2 * i + 1] = XR[i] * FX * duckX;
}
function wav(path, chans) {
  const n = chans[0].length, nc = chans.length, buf = Buffer.alloc(44 + n * nc * 2);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * nc * 2, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(nc, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * nc * 2, 28); buf.writeUInt16LE(nc * 2, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(n * nc * 2, 40);
  let o = 44; for (let i = 0; i < n; i++) for (let c = 0; c < nc; c++) { buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, chans[c][i])) * 32767), o); o += 2; }
  fs.writeFileSync(path, buf);
}
let pk = 0; for (let i = 0; i < N; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(Rr[i])); const g = pk > 0.95 ? 0.95 / pk : 1;
for (let i = 0; i < N; i++) { L[i] *= g; Rr[i] *= g; }
wav(new URL('../audio-raw.wav', import.meta.url), [L, Rr]);
fs.mkdirSync(new URL('../stems/', import.meta.url), { recursive: true });
const sL = new Float32Array(N), sR = new Float32Array(N); for (let i = 0; i < N; i++) { sL[i] = stem.sfx[2 * i]; sR[i] = stem.sfx[2 * i + 1]; }
wav(new URL('../stems/voice.wav', import.meta.url), [stem.voice]); wav(new URL('../stems/music.wav', import.meta.url), [stem.music]); wav(new URL('../stems/sfx.wav', import.meta.url), [sL, sR]);
console.log('audio-raw.wav', DUR.toFixed(1), 's, peak gain', g.toFixed(3));
