// Tonal-only sound for the mechanical-watch video (no noise layers). Deterministic, from watch-time.js.
//  - every beat of the escapement = 3 tiny clicks (impulse jewel hits the fork, tooth slides over the pallet, tooth drops on
//    the other pallet = the loud one). At real speed they merge into one "tick" (8 per second); slowed down they spread out.
//    Entry/exit pallet alternate slightly in pitch (tick / tock).
//  - fast forward x60: 480 beats/s become a soft tone at 480 Hz
//  - winding: one ratchet click per tooth of the ratchet wheel
//  - music: light bed at 120 BPM (4 ticks per beat at real speed), tonal glides at scene changes
import fs from 'node:fs';
import vm from 'node:vm';
vm.runInThisContext(fs.readFileSync(new URL('../watch-time.js', import.meta.url), 'utf8'));
const WA = globalThis.WATCH, T = WA.T, DUR = WA.DUR;
const SR = 48000, N = Math.ceil(DUR * SR), M = new Float32Array(N), S = new Float32Array(N), TAU = Math.PI * 2;
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
const NOTE = { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const n = (s) => { const m = /^([A-G][b#]?)(\d)$/.exec(s); return midi(12 * (+m[2] + 1) + NOTE[m[1]]); };
const add = (B, i, v) => { if (i >= 0 && i < N) B[i] += v; };
function pad(B, t0, t1, freqs, amp, att = 1.0, rel = 1.3) { const i0 = Math.round(t0 * SR), i1 = Math.min(N, Math.round((t1 + rel) * SR)); for (let i = i0; i < i1; i++) { const t = i / SR, u = t - t0, e = Math.min(1, u / att) * (t > t1 ? Math.max(0, 1 - (t - t1) / rel) : 1); let v = 0; for (const f of freqs) v += Math.sin(TAU * f * t) + 0.45 * Math.sin(TAU * f * 1.003 * t + 1) + 0.2 * Math.sin(TAU * 2 * f * t); add(B, i, v * e * amp / freqs.length); } }
function pluck(B, t, f, amp, dec = 0.6) { const i0 = Math.round(t * SR), L = Math.round(dec * 3 * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u / dec * 2.2) * Math.min(1, u / 0.004); add(B, i0 + k, (Math.sin(TAU * f * u) + 0.3 * Math.sin(TAU * 2 * f * u) * Math.exp(-u * 6)) * e * amp); } }
function bass(B, t, f, amp, d = 1.2) { const i0 = Math.round(t * SR), L = Math.round(d * SR); for (let k = 0; k < L; k++) { const u = k / SR, e = Math.exp(-u * 2.4) * Math.min(1, u / 0.02); add(B, i0 + k, Math.sin(TAU * f * u) * e * amp); } }
function glide(t0, t1, f0, f1, amp) { const i0 = Math.round(t0 * SR), L = Math.round((t1 - t0) * SR); let ph = 0; for (let k = 0; k < L; k++) { const u = k / L, f = f0 * Math.pow(f1 / f0, u); ph += TAU * f / SR; add(S, i0 + k, Math.sin(ph) * Math.sin(Math.PI * u) * amp); } }
// metallic click: damped sines (a small inharmonic set, like a tiny steel part), no noise
function click(t, f, amp, dec = 1) { const i0 = Math.round(t * SR), L = Math.round(0.03 * SR); for (let k = 0; k < L; k++) { const u = k / SR; add(S, i0 + k, (Math.sin(TAU * f * u) * Math.exp(-u * 900 / dec) + 0.6 * Math.sin(TAU * f * 1.63 * u) * Math.exp(-u * 1300 / dec) + 0.35 * Math.sin(TAU * f * 0.47 * u) * Math.exp(-u * 300 / dec)) * amp); } }

// ================= MUSIC (120 BPM, D major-ish, soft) =================
const BEAT = 0.5, BAR = BEAT * 4;
const PROG = [['D3', 'F#3', 'A3'], ['B2', 'D3', 'F#3'], ['G2', 'B2', 'D3'], ['A2', 'C#3', 'E3']], ROOT = ['D2', 'B1', 'G1', 'A1'];
for (let b = 0; b * BAR < DUR; b++) {
  const t0 = b * BAR, last = (b + 1) * BAR >= DUR - 2.0, ch = last ? ['D3', 'F#3', 'A3', 'D4'] : PROG[Math.floor(b / 2) % 4];
  pad(M, t0, Math.min(DUR - 0.7, t0 + BAR), ch.map(n), 0.035);
  if (b % 2 === 0) bass(M, t0, n(ROOT[Math.floor(b / 2) % 4]), 0.07, 1.6);
  for (let k = 0; k < 4; k++) { const t = t0 + k * BEAT + (k % 2 ? 0.25 : 0); if (t > DUR - 1.2) break; pluck(M, t, n([ch[0], ch[2], ch[1], ch[2]][k]) * 2, 0.028, 0.45); }
}
pad(M, DUR - 2.2, DUR - 0.3, [n('D3'), n('F#3'), n('A3'), n('D4')], 0.045, 0.5, 0.3);

// ================= ESCAPEMENT CLICKS =================
// event phases relative to each beat (zero crossing of the balance, w = k/8): unlock -delta, impulse 0, drop +delta(+drop)
{ const dt = 1 / 12000, d = WA.delta, ev = [[-d, 0.35, 2400], [0, 0.25, 3300], [d * 1.25, 1.0, 2900]];
  let pw = WA.W(0);
  for (let t = dt; t < DUR; t += dt) {
    const w = WA.W(t), rt = WA.rate(t, w);
    if (rt > 6) { pw = w; continue; }                                      // fast forward → tone below
    const k0 = Math.floor(pw * 8) - 1, k1 = Math.floor(w * 8) + 1;
    for (let k = k0; k <= k1; k++) for (const [o, a, f] of ev) {
      const we = k / 8 + o; if (we > pw && we <= w) {
        const tock = k % 2 ? 0.86 : 1, slow = rt < 0.5 ? 1.5 : 1;
        click(t, f * tock, a * 0.16 * slow, slow);
      }
    }
    pw = w;
  }
}
// fast forward: beat frequency as a soft tone (480 Hz at x60), fading in/out with the rate
{ let ph = 0; for (let i = 0; i < N; i++) { const t = i / SR, rt = WA.rate(t); const a = Math.min(1, Math.max(0, (rt - 6) / 20)); if (a <= 0) continue; const f = 8 * rt; ph += TAU * f / SR; S[i] += (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * a * 0.035; } }
// winding: ratchet clicks (30 teeth, 4 turns, eased like the picture)
{ const sm = (u) => u * u * (3 - 2 * u), q = (t) => sm(Math.min(1, Math.max(0, (t - (T.spring + 0.8)) / ((T.train - 1.4) - (T.spring + 0.8)))));
  let prev = 0; for (let t = T.spring; t < T.train; t += 1 / 8000) { const c = Math.floor(q(t) * 120); if (c > prev) { click(t, 1700, 0.12, 1.3); prev = c; } } }
// scene changes
for (const t of [T.back, T.spring, T.train, T.esc, T.bal, T.end]) glide(t - 0.35, t + 0.25, 500, 1000, 0.035);
glide(T.ff - 0.2, T.ff + 0.8, 300, 900, 0.03);

// ---- mix + write
const out = new Float32Array(N * 2);
for (let i = 0; i < N; i++) { const dd = Math.round(0.011 * SR), m = M[i], mr = i > dd ? M[i - dd] : 0; out[2 * i] = m * 0.9 + mr * 0.1 + S[i]; out[2 * i + 1] = mr * 0.9 + m * 0.1 + S[i]; }
let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v));
const g = 0.89 / pk, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N * 2; i++) buf.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(out[i] * g * 32767))), 44 + i * 2);
fs.writeFileSync(new URL('../audio-raw.wav', import.meta.url), buf);
console.log('audio-raw.wav', DUR, 's');
