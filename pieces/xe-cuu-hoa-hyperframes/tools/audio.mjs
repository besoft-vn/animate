// Sound for the narrated fire truck film: the voice (voice/voice.wav, final) first; music and effects step back under every word. Every effect sits on the clock of ch-time.js (same clock as the picture).
// Effects: sfx/*.mp3 (recorded-type sounds only; the soft music bed is the only synthesised part). Converts, levels, loops, mixes, writes audio-raw.wav and audio.wav at −15 LUFS (true peak ≤ −1 dB).
// usage: node tools/audio.mjs            (SFX=/other/folder to read the effects from elsewhere)
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const ROOT_DIR = fileURLToPath(new URL('..', import.meta.url)), SFX = process.env.SFX || path.join(ROOT_DIR, 'sfx'), TARGET = -15;
for (const f of ['ch-lines.js', 'ch-time.js']) vm.runInThisContext(fs.readFileSync(path.join(ROOT_DIR, f), 'utf8'));
const K = globalThis.CH, T = K.T, W = K.W, DUR = K.DUR, S0 = (id) => K.SHOT[K.IDX[id]].t0, S1 = (id) => K.SHOT[K.IDX[id]].t1;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), XL = new Float32Array(N), XR = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const missing = [];
const QUIET = ['ladder_extend', 'boots_rungs', 'reel_unwind', 'beacon_motor', 'jam_street', 'fire_out'];
const LOW = { beacon_motor: 4000, gear_mesh: 6000, gear_whine: 7000, fog_hiss: 11000, fuel_fire: 7000, pump_spin: 7000, blinker: 8000 };      // recorded very quietly: the hiss above the useful range goes before they are raised
const loadF32 = (name) => { const f = path.join(SFX, name + '.mp3'); if (!fs.existsSync(f)) { missing.push(name + '.mp3'); return null; }
  const b = execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', f, '-af', 'highpass=f=35' + (LOW[name] ? `,lowpass=f=${LOW[name]}` : ''), '-ar', '48000', '-ac', '1', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~3))); };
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

// ================= MECHANICAL (recorded effects) =================
const sm = (u) => { u = clamp(u); return u * u * (3 - 2 * u); }, bump = (t, a, b, r = 0.3) => sm((t - a) / r) * (1 - sm((t - b) / r)), fadeEnd = (t) => 1 - 0.6 * seg(t, DUR - 3, DUR), idx = (t) => { let i = K.SHOT.length - 1; while (i && K.SHOT[i].t0 > t) i--; return i; };
const lvl = (tab, w = 0.3) => (t) => { const i = idx(t), v = tab[K.SHOT[i].id] ?? 0, d = t - K.SHOT[i].t0; if (i && d < w) { const p = tab[K.SHOT[i - 1].id] ?? 0; return p + (v - p) * d / w; } return v; };
// a recording played once, from second `from`, its start at film time t
function clip(name, t, gain, { from = 0, to = 99, rate = 1, pan = 0, fin = 0.05, fout = 0.3 } = {}) { const B = loadF32(name); if (!B) return; let pk = 0, e = 0, c = 0; const a = Math.round(from * SR), b = Math.min(B.length, Math.round(to * SR)); for (let i = a; i < b; i++) { pk = Math.max(pk, Math.abs(B[i])); } for (let i = a; i < b; i++) if (Math.abs(B[i]) > pk * 0.05) { e += B[i] ** 2; c++; } let g = Math.min(0.1 / Math.sqrt(e / c), 0.7 / pk), sq = null; if (QUIET.includes(name)) { /* very quiet recordings with sharp peaks: level by the loud tenth of their 50 ms windows, the peaks are rounded off */ const w = Math.round(0.05 * SR), R = []; for (let i = a; i + w < b; i += w) { let q = 0; for (let k = 0; k < w; k++) q += B[i + k] ** 2; R.push(Math.sqrt(q / w)); } R.sort((x, y) => y - x); const top = R.slice(0, Math.max(1, Math.ceil(R.length / 10))), lo = R[Math.floor(R.length * 0.9)]; g = 0.13 / (top.reduce((x, y) => x + y, 0) / top.length); sq = 1; console.log(`quiet ${name}: +${(20 * Math.log10(g)).toFixed(0)} dB, loud parts ${(20 * Math.log10(0.13)).toFixed(0)} dB, quietest tenth ${(20 * Math.log10(lo * g + 1e-9)).toFixed(0)} dB`); } const fx = (v) => (sq ? 0.6 * Math.tanh(v * g / 0.6) : v * g), L = Math.floor((b - a) / rate) - 2, i0 = Math.round(t * SR); for (let k = 0; k < L; k++) { const q = a + k * rate, j = Math.floor(q), w = q - j; addX(i0 + k, fx(B[j] * (1 - w) + B[j + 1] * w) * gain * Math.min(1, k / SR / fin) * Math.min(1, (L - k) / SR / fout), pan); } }
const STREET = mkLoop('street_day', 0.8, 0.8, 1.0), DRIVE = mkLoop('truck_drive', 0.5, 0.5, 0.8), IDLE = mkLoop('diesel_idle'), LOAD = mkLoop('diesel_load'), JET = mkLoop('jet_loop', 0.3, 0.3, 1.0), FIRE = mkLoop('fuel_fire', 0.3, 0.3, 1.2), FOG = mkLoop('fog_hiss', 1.0, 0.9, 0.5), PUMP = mkLoop('pump_spin', 1.0, 1.2, 0.6), HOSE = mkLoop('hose_fill', 0.8, 1.4, 0.4), FOAM = mkLoop('foam_spray', 0.8, 1.0, 0.5), WATER = mkLoop('oil_flow', 0.4, 0.8, 0.6), MESH = mkLoop('gear_mesh'), WHINE = mkLoop('gear_whine');
const CLICK = mkShot('joystick_click'), LEVER = mkShot('lever_click'), DOCK = mkShot('metal_dock'), CREAK = mkShot('metal_creak'), VALVE = mkShot('valve_clunk'), LATCH = mkShot('latch'), COVER = mkShot('cover_off'), OPEN = mkShot('nozzle_open'), ROLL = mkShot('shutter_roll'), SLOSH = mkShot('jar_slosh'), SKID = mkShot('skid');
const P = (L, tab, r, w) => play(L, 0, DUR, ((g) => (t) => g(t) * fadeEnd(t))(lvl(tab, w)), r);
// the street and the engine
P(STREET, { op: 0.10, ld3: 0.10, e2: 0.10, e3: 0.16, aq: 0.14 }, undefined, 0.5); P(DRIVE, { e2: 0.28, e3: 0.30 }, (t) => (t < 5 ? 1.08 : 1), 0.4);
P(IDLE, { pu1: 0.16, pt1: 0.24, rf1: 0.10, rf2: 0.10, e1: 0.12, op: 0.10, lt1: 0.06, aq: 0.16 }, undefined, 0.4); P(LOAD, { rf0: 0.16, pt2: 0.24, p2: 0.05, p3: 0.10, fly: 0.07, rf1: 0.06, rf2: 0.08 }, (t) => (t < S0('pt2') ? 1 : 0.86 + 0.14 * seg(t, S0('pt2'), T.spin)), 0.4);
clip('siren_approach', 0.0, 0.17, { to: 4.0, fin: 0.25, fout: 0.8 }); clip('siren_approach', S0('e2') + 0.05, 0.28, { to: 4.1, fin: 0.3, fout: 0.9 }); clip('siren_approach', S0('e3') + 0.5, 0.10, { from: 0.6, to: 3.4, rate: 0.94, fin: 0.5, fout: 1.6, pan: -0.3 });
// pump and drive line
play(PUMP, S0('pt2'), S1('p3') + 0.3, (t) => 0.10 * bump(t, T.spin, S0('p2') - 0.1, 0.4) + 0.07 * bump(t, S0('p2'), S1('p2'), 0.3) + 0.21 * sm((t - S0('p3')) / 1.6) * (1 - sm((t - S1('p3')) / 0.3)), (t) => (t < S0('p3') ? 0.62 : 0.62 + 0.55 * sm((t - S0('p3') - 0.1) / (T.per + 1.2 - S0('p3')))));
play(PUMP, S0('fly'), S1('fly') + 0.3, (t) => 0.20 * bump(t, T.fPump - 0.3, T.fValve + 0.2, 0.6) + 0.04 * bump(t, T.fValve, S1('fly'), 0.6)); P(PUMP, { rf0: 0.10, rf1: 0.08, rf2: 0.10, e1: 0.06 });
play(MESH, T.pto - 0.1, T.spin + 1.2, (t) => 0.34 * bump(t, T.pto, T.shaft + 0.2, 0.3)); play(WHINE, T.shaft - 0.2, S1('pt2') + 0.2, (t) => 0.13 * bump(t, T.shaft, S1('pt2') - 0.1, 0.4));
// water: in pipes, in the hose, out of the nozzle
play(WATER, S0('p2'), S1('p3') + 0.2, (t) => 0.24 * bump(t, T.eye - 0.3, S1('p3'), 0.5)); play(WATER, S0('fly'), T.fHose + 0.6, (t) => 0.34 * bump(t, S0('fly') + 0.2, T.fHose, 0.5), (t) => 0.9 + 0.3 * seg(t, S0('fly'), T.fHose)); play(WATER, S0('fo2a'), S1('fo2a') + 0.2, (t) => 0.26 * bump(t, S0('fo2a') + 0.2, S1('fo2a') - 0.1, 0.5)); P(WATER, { rf1: 0.26, e1: 0.05 });
play(HOSE, T.fHose - 0.2, K.JET0 + 0.3, (t) => 0.40 * bump(t, T.fHose - 0.05, K.JET0, 0.5));
const fog = (t) => K.FOG.a(t); { const q = lvl({ rf0: 0.24, rl2: 0.16, rf1: 0.05, rf2: 0.05 }); play(JET, 0, DUR, (t) => q(t) * fadeEnd(t) * (0.12 + 0.88 * K.supply(t))); /* the roof jet fades as the tank runs dry and comes back with the hydrant */ } play(JET, K.JET0, S1('nz2') + 0.2, (t) => 0.30 * sm((t - K.JET0) / 0.25) * (t > S0('nz2') ? 1 - 0.85 * fog(t) : 1) * (1 - sm((t - S1('nz2')) / 0.2))); play(FOG, T.twist, S1('nz2') + 0.2, (t) => 0.34 * fog(t) * (1 - sm((t - S1('nz2')) / 0.2)));
play(JET, T.hit - 0.55, S1('fo1') + 0.2, (t) => 0.13 * bump(t, T.hit - 0.55, S1('fo1'), 0.25), () => 0.92);
// fire and foam
play(FIRE, S0('nz2') + 1.5, S1('nz2') + 0.2, (t) => 0.12 * bump(t, T.twist + 0.8, S1('nz2'), 0.6)); play(FIRE, S0('fo1') - 0.1, S1('fo1') + 0.3, (t) => (0.24 + 0.06 * sm((t - T.spread + 1) / 1.5)) * bump(t, S0('fo1') - 0.05, S1('fo1'), 0.2)); play(FIRE, S0('fo2b') - 0.1, T.out + 1.2, (t) => 0.25 * sm((t - S0('fo2b') + 0.1) / 0.2) * K.tray(t).fire * (1 - 0.75 * K.tray(t).foam)); play(FOAM, S0('fo2b') - 0.1, S1('fo2b') + 0.2, (t) => 0.28 * bump(t, S0('fo2b') - 0.05, S1('fo2b'), 0.2));
// single events
hit(DOCK, T.open + 0.1, 0.40); hit(SLOSH, T.tank + 0.3, 0.30); hit(SLOSH, T.brake + 0.35, 0.50); hit(SLOSH, T.turn + 0.3, 0.30, 0.92); hit(SKID, T.brake + 0.05, 0.10, 0.85); hit(CREAK, T.carsW + 0.45, 0.26);
for (let i = 0; i < 4; i++) hit(LATCH, K.BALC[i] + 0.42, 0.20, 0.72 + 0.04 * i);
hit(LEVER, T.neutral + 0.15, 0.24); hit(CLICK, T.sw + 0.22, 0.32); hit(VALVE, T.pto + 0.05, 0.22, 0.8); hit(VALVE, T.fValve + 0.05, 0.30); hit(VALVE, T.foamT + 0.25, 0.20, 1.1); hit(OPEN, K.JET0 + 0.05, 0.42); hit(LATCH, T.twist + 0.3, 0.20, 1.2);
hit(VALVE, T.hyd + 0.1, 0.28, 0.85); clip('pond_suck', T.dropH + 0.05, 0.40, { to: 3.3, fout: 0.5 });
hit(ROLL, T.roller, 0.26); hit(ROLL, S0('lkb') + 0.02, 0.18, 1.04); for (const [t, g] of [[T.rollW, 0.18], [T.scba, 0.18], [T.cut, 0.18], [T.saw, 0.18], [T.axe, 0.16], [T.lamp, 0.16]]) hit(LATCH, t + 0.08, g, 1.1); hit(ROLL, T.eBox - 0.05, 0.16, 1.05); hit(CLICK, T.lamp + 0.1, 0.18, 1.1);
// the tour (version 2): gun, ladder, reel, jam. Names in sfx/REQUEST.md that are not there yet are skipped
play(DRIVE, 0, T.openW + 1.2, (t) => 0.34 * (1 - sm((t - T.round + 0.8) / 3.2)), (t) => 1.05 - 0.25 * seg(t, T.round - 1, T.openW + 0.9));
clip('beacon_motor', S0('lt1') + 0.1, 0.20, { to: S1('lt1') - S0('lt1'), fin: 0.3, fout: 0.4 }); clip('siren_approach', T.horn - 0.1, 0.16, { from: 0.8, to: 2.6, fin: 0.1, fout: 0.6 }); clip('gun_swivel', T.turnG - 0.05, 0.28, { fout: 0.3 }); clip('monitor_jet', K.GUN0, 0.34, { to: S1('mo2') - K.GUN0 + 0.1, fin: 0.02, fout: 0.4 });
clip('ladder_lift', T.ladW - 0.2, 0.30, { to: 1.5 }); clip('ladder_extend', S0('ld1'), 0.32, { to: S1('ld1') - S0('ld1') + 0.2, fin: 0.03, fout: 0.25 }); clip('boots_rungs', S0('ld2') + 0.05, 0.28, { to: S1('ld2') - S0('ld2') }); clip('hydraulic_whine', S0('ld3') + 0.05, 0.16, { to: 2.4, fin: 0.2, fout: 0.6 });
clip('reel_unwind', T.pullR - 0.3, 0.32, { to: S1('rl1') - T.pullR + 0.3, fin: 0.05, fout: 0.3 }); hit(OPEN, S0('rl2') + 0.02, 0.26, 1.15); clip('fire_out', T.smallW - 0.35, 0.24, { to: 1.6, fout: 0.4 }); clip('pump_dry', T.dry - 0.35, 0.30, { to: 1.2, fin: 0.1, fout: 0.3 }); hit(SLOSH, S0('tk2c') + 0.55, 0.40, 0.92);
clip('jam_street', S0('aq') + 0.05, 0.22, { fin: 0.4, fout: 1.5 }); play(mkLoop('scooter_idle', 0.3, 0.3, 0.5), S0('aq'), DUR, (t) => 0.10 * bump(t, S0('aq') + 0.2, DUR - 1.6, 0.5)); clip('bike_horn', S0('aq') + 1.25, 0.10, { to: 0.7, pan: -0.3 }); clip('siren_approach', S0('aq') + 0.2, 0.09, { from: 0.8, to: 3.6, fin: 0.4, fout: 1.0 });
clip('blinker', S0('e2') + 0.1, 0.16, { to: 3.6, fout: 0.5, pan: -0.25 }); clip('car_pass', S0('e2') + 1.6, 0.14, { fout: 0.6, pan: -0.35 });

// ================= VOICE + ducking (method of the earlier narrated films) =================
const VO = new Float32Array(N); { const b = fs.readFileSync(path.join(ROOT_DIR, 'voice/voice.wav')); let o = 12; while (b.toString('ascii', o, o + 4) !== 'data') o += 8 + b.readUInt32LE(o + 4); const m = b.readUInt32LE(o + 4) / 2; for (let i = 0; i < m && i < N; i++) VO[i] = b.readInt16LE(o + 8 + 2 * i) / 32768; }
let gV; { let rms = 0, cnt = 0; for (let i = 0; i < N; i++) { const x = Math.abs(VO[i]); if (x > 0.01) { rms += x * x; cnt++; } } gV = 0.11 / Math.sqrt(rms / Math.max(1, cnt)); }
// clear speech: every word aims CLEAR dB above everything else in 300–4000 Hz. The gain the background needs is worked out word by word (never less than BASE dB of ducking), held through short gaps, then limited in
// slope: it goes down ahead of the word at ≤ DOWN dB/s and comes back at ≤ UP dB/s, so it never jumps between two words.
const CLEAR = 14, FX = 1.1, BASE = -5, HOLD = 0.45, DOWN = 70, UP = 32, soft = new Float32Array(N).fill(1); { const band = (f) => { const o = new Float32Array(N), h = Math.exp(-TAU * 300 / SR), l = Math.exp(-TAU * 4000 / SR); let x0 = 0, y1 = 0, y2 = 0, z = 0, w0 = 0; for (let i = 0; i < N; i++) { const x = f(i); y1 = h * (y1 + x - x0); x0 = x; y2 = h * (y2 + y1 - w0); w0 = y1; z = (1 - l) * y2 + l * z; o[i] = z; } return o; };
  const b3 = (f) => { const x = band(f), y = band((i) => x[i]); return band((i) => y[i]); }, V = b3((i) => VO[i] * gV), E = b3((i) => (XL[i] + XR[i]) / 2 * FX + M[i]);
  const words = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'voice.json'), 'utf8')).lines.flatMap((l) => l.words.map((w) => { const c = (w.t0 + w.t1) / 2, h = Math.max(0.06, (w.t1 - w.t0) / 2); return [c - h, c + h]; }));      // a word without a measured length still gets 0.12 s
  const G = new Float32Array(N), need = words.map(([a, b]) => { let v = 0, e = 0, n = 0; for (let i = Math.round(a * SR); i < Math.min(N, b * SR); i++) { v += V[i] ** 2; e += E[i] ** 2; n++; } if (v / n < 3e-5) return BASE - 12;      /* the word's stated time falls in a pause: keep the background */ return clamp(10 * Math.log10((v + 1e-12) / (e + 1e-12)) - CLEAR, -46, BASE); });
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
console.log(`audio.wav ${DUR} s, ${res[0]} LUFS, true peak ${res[1]} dB, silence > 1 s: ${sil.length ? sil.join(', ') : 'none'}`); if (missing.length) console.log('MISSING effects (skipped):', missing.join(', '));
