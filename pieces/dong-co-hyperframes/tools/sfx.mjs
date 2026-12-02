// Sound effects for the HyperFrames version (no voice): synthesised from the SAME engine clock as the picture.
// Every combustion = a thump (slow motion: a long low boom; real speed: a 25 Hz putter that sounds like an engine),
// every spark = a dry tick, valve closings = small clicks, intake = a breath while the intake valve is open, exhaust
// = a burst of hiss when the exhaust valve opens, a mechanical whirr proportional to speed, whooshes on the slow-down /
// speed-up, soft UI pops when titles appear. Writes sfx-raw.wav (48 kHz mono); loudnorm to -14 LUFS with ffmpeg.
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../engine-time.js', import.meta.url), 'utf8'));
const { PHI, SPEED, DUR } = globalThis.ENGINE_TIME;
const SR = 48000, N = Math.ceil(DUR * SR), out = new Float32Array(N);
let seed = 12345; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const noise = new Float32Array(SR * 2).map(() => rnd());
const add = (i, v) => { if (i >= 0 && i < N) out[i] += v; };
// one-pole lowpass helper over a generated buffer
function lp(buf, fc) { const a = Math.exp(-2 * Math.PI * fc / SR); let y = 0; for (let i = 0; i < buf.length; i++) { y = (1 - a) * buf[i] + a * y; buf[i] = y; } return buf; }
function hp(buf, fc) { const a = Math.exp(-2 * Math.PI * fc / SR); let y = 0, x0 = 0; for (let i = 0; i < buf.length; i++) { const x = buf[i]; y = a * (y + x - x0); x0 = x; buf[i] = y; } return buf; }
function place(t, buf, g = 1) { const i0 = Math.round(t * SR); for (let i = 0; i < buf.length; i++) add(i0 + i, buf[i] * g); }
// a combustion thump: low sine drop + filtered noise; `len` grows in slow motion (time-stretched boom)
function thump(len, f0, f1, amp) {
  const n = Math.round(len * SR), b = new Float32Array(n), nz = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) { const u = i / n, f = f0 * Math.pow(f1 / f0, u), env = Math.exp(-u * 5) * Math.min(1, i / (0.004 * SR)); ph += 2 * Math.PI * f / SR; b[i] = Math.sin(ph) * env; nz[i] = noise[i % noise.length] * env; }
  lp(nz, 260 + 900 / Math.max(1, len * 6));
  for (let i = 0; i < n; i++) b[i] = (b[i] * 0.8 + nz[i] * 1.6) * amp;
  return b;
}
function tick(amp, fc = 3500, len = 0.025) { const n = Math.round(len * SR), b = new Float32Array(n); for (let i = 0; i < n; i++) b[i] = noise[(i * 7) % noise.length] * Math.exp(-i / (0.004 * SR)); hp(b, fc); return b.map((v) => v * amp); }
function hiss(len, fc, amp, att = 0.02) { const n = Math.round(len * SR), b = new Float32Array(n); for (let i = 0; i < n; i++) { const u = i / n; b[i] = noise[(i * 3) % noise.length] * Math.min(1, i / (att * SR)) * Math.pow(1 - u, 1.5); } lp(b, fc); return b.map((v) => v * amp); }
function whoosh(t0, t1, f0, f1, amp) { const n = Math.round((t1 - t0) * SR), b = new Float32Array(n); let y = 0; for (let i = 0; i < n; i++) { const u = i / n, fc = f0 * Math.pow(f1 / f0, u), a = Math.exp(-2 * Math.PI * fc / SR); y = (1 - a) * noise[(i * 5) % noise.length] + a * y; b[i] = y * Math.sin(Math.PI * u) * amp; } place(t0, b); }
function pop(t, amp) { const n = Math.round(0.09 * SR), b = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const u = i / n; ph += 2 * Math.PI * (900 - 500 * u) / SR; b[i] = Math.sin(ph) * Math.exp(-u * 6) * amp; } place(t, b); }

// scan the clock for events
const dt = 1 / 2000; let prev = PHI(0);
const cross = (a, b, ph0) => Math.floor((b - ph0) / 720) > Math.floor((a - ph0) / 720);
for (let t = dt; t < DUR; t += dt) {
  const p = PHI(t), v = SPEED(t), slow = v < 2000;
  if (cross(prev, p, 352)) {                          // combustion starts just after the spark
    if (slow) place(t, thump(Math.min(2.2, 0.25 + 60 / v), 70, 32, 0.3));
    else place(t, thump(0.05, 95, 60, 0.32 * (0.85 + 0.15 * rnd())));
  }
  if (cross(prev, p, 350) && slow) place(t, tick(0.35, 4500, 0.03));
  if (cross(prev, p, 230) && slow) place(t, tick(0.12, 1800, 0.02));   // intake valve seats
  if (cross(prev, p, 10) && slow) place(t, tick(0.10, 1500, 0.02));    // exhaust valve seats
  if (cross(prev, p, 495)) place(t, hiss(slow ? Math.min(1.6, 40 / v) : 0.03, slow ? 1400 : 2200, slow ? 0.22 : 0.08));
  prev = p;
}
// intake breath while the explained intake valve is open (6.5–11.6 s) and mechanical whirr ~ speed
{ const b = hiss(5.2, 500, 0.10, 0.6); place(6.4, b); }
for (let i = 0; i < N; i++) { const t = i / SR, v = SPEED(t), k = Math.min(1, v / 18000); out[i] += Math.sin(2 * Math.PI * (40 + 160 * k) * t) * 0.02 * Math.sqrt(k + 0.02); }
// transitions: slow-down and speed-up whooshes, title pops
whoosh(2.8, 5.0, 3000, 300, 0.25);
whoosh(37.2, 39.6, 300, 3000, 0.22);
for (const t of [0.15, 6.5, 11.5, 16.4, 23.0, 28.1, 33.3, 38.2]) pop(t, 0.12);
// write 16-bit WAV
let peak = 0; for (const v of out) peak = Math.max(peak, Math.abs(v));
const g = 0.89 / peak, buf = Buffer.alloc(44 + N * 2);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 2, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 2, 40);
for (let i = 0; i < N; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../sfx-raw.wav', import.meta.url), buf);
console.log('sfx-raw.wav', DUR, 's, peak gain', g.toFixed(2));
