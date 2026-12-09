// Shared clock for the washing-machine video, v2 "one scene – one idea" (picture + sound). Reference: Toshiba AW-M905BV,
// cửa trên 8 kg, non-inverter, PSC motor + dây curoa + ly hợp. Everything is a pure function of t (s). Numbers from research.md:
//   cabinet 515 × 525 × 940 mm [V] · basket Ø ≈440 mm [E] · outer tub Ø ≈480 [E] · pulsator Ø ≈310 [E]
//   wash: pulsator ≈140 v/ph (1 400 ÷ 2 ÷ ≈5; patents 120–150), quay ≈1 s · nghỉ ≈0,5 s, then the other way → one reversal every 1,5 s = ≈40 lần đảo/phút [C]
//   motor 4-pole PSC ≈1 400 v/ph [C/E] · belt ≈2 : 1 [C] · planetary ≈5 : 1 [E] · spin 700 v/ph [V] → a ≈120 g at r 0,22 m [C]
//   imbalance shown at ≈100 v/ph (tub resonance, real speed); E3 = Toshiba error code [V retailer]
// Scenes (s): 1 question, clothes in, Start 0–7 · 2 pulsator turns and reverses 7–15 (real speed) · 3 capacitor switched → motor reverses 15–22 (×125 slower)
//   4 clutch: wash or spin 22–31 (×20 slower, drain fast-forwarded) · 5 spin 700 v/ph 31–39 · 6 bunched → shakes, E3; spread by hand → smooth 39–49,8 · 7 answer + clothes on the line 49,8–55
(function (G) {
  const S = [0, 7, 15, 22, 31, 39, 49.8, 55];
  const DUR = S[7], NS = 7;
  const T = {
    // 1 outside: clothes drop 0,7–2,3, lid closes 2,5–3,1, fingertip lands on Start at f1, presses (press), lets go f2, gone f3
    cl0: 0.7, lid0: 2.5, lid1: 3.1, f0: 3.4, f1: 3.85, press: 3.95, f2: 4.35, f3: 4.95,
    // 2 wash: first pulsator stroke
    w0: 7.6,
    // 3 motor: switch on "thuận" contact · switch open (rotor coasts) · switch on the other contact
    fw: 15.7, off3: 17.9, rv: 18.6,
    // 4 clutch: motor off · drain motor pulls once (brake releases, shafts lock) · valve open: drain (fast-forward beat) · drained · motor on, whole basket spins up
    m4off: 25.0, lever: 25.4, dr0: 25.75, dr1: 27.4, m4on: 27.8,
    // 5 spin-up 0 → 700 v/ph (fast-forward ×60), then slowed ×25
    sp0: 31.6, sp1: 33.6,
    // 6 imbalance: spin starts · tub hits the switch · beeps · a hand spreads the clothes (fix0 → fix1) · spin again, smooth
    u0: 40.9, hit: 42.7, beep: 42.85, fix0: 44.3, fix1: 45.5, u1: 45.7,
    // 7 end: lid opens, the clothes fly to the line, lid closes
    lid7a: 50.1, lid7b: 50.5, lid7c: 52.4, lid7d: 52.8,
  };
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const DT = 1 / 1000, NT = Math.ceil((DUR + 1) / DT) + 2;
  const integ = (f) => { const A = new Float64Array(NT); for (let i = 1; i < NT; i++) { const tm = (i - 0.5) * DT; A[i] = A[i - 1] + f(tm) * DT; } return A; };
  const look = (A, t) => { const x = clamp(t, 0, DUR + 0.9) / DT, i = Math.floor(x), u = x - i; return A[i] + (A[i + 1] - A[i]) * u; };

  // ---- 2. wash rhythm (real): +140 for 1 s, coast 0,5 s, −140 for 1 s, coast 0,5 s
  const WASH_RPM = 140, ON = 1.0, OFF = 0.5, CYC = 2 * (ON + OFF);
  function washRpm(t) {                                   // signed pulsator rpm (+ = clockwise seen from above)
    if (t < T.w0 || t >= S[2]) return 0;
    const u = (t - T.w0) % CYC, dir = u < ON + OFF ? 1 : -1, v = u % (ON + OFF);
    if (v < ON) return dir * WASH_RPM * (1 - Math.exp(-v / 0.07));
    return dir * WASH_RPM * (1 - Math.exp(-ON / 0.07)) * Math.exp(-(v - ON) / 0.09);   // motor off: clothes + water brake it fast
  }
  const washOn = (t) => t >= T.w0 && t < S[2] && ((t - T.w0) % (ON + OFF)) < ON;
  const washDir = (t) => (((t - T.w0) % CYC) < ON + OFF ? 1 : -1);

  // ---- 3. motor drawn ×125 slower as a simple 2-pole picture whose field turns at the 4-pole motor's 1 500 v/ph (25 v/s → 0,2 v/s)
  const SLOW = 125, FE = 25 / SLOW;
  const elec = (t) => 2 * Math.PI * FE * (t - S[2]);
  const relay = (t) => (t >= T.fw && t < T.off3 ? 1 : t >= T.rv && t < S[3] ? -1 : 0);   // +1 thuận, −1 nghịch, 0 open
  // thuận: coil A straight on the mains, coil B behind the capacitor (current leads 90°). nghịch: the other way round.
  function coilI(t) {
    const r = relay(t), e = elec(t);
    if (r === 0) return [0, 0];
    const t0 = r > 0 ? T.fw : T.rv, on = sm(seg(t, t0, t0 + 0.25));
    return r > 0 ? [on * Math.cos(e), on * Math.cos(e + Math.PI / 2)] : [on * Math.cos(e + Math.PI / 2), on * Math.cos(e)];
  }
  const field = (t) => { const [a, b] = coilI(t); return [b, -a]; };   // coil A on the vertical axis, coil B horizontal
  // rotor (rev/s on screen, + = clockwise): thuận → field turns counter-clockwise on screen, rotor follows at ≈90 % (slip)
  function wRot(t) {
    const full = 0.933 * FE;                              // 1 400 / 1 500 v/ph → rotor ≈0,19 v/s ≈67°/s on screen
    if (t < T.fw || t >= S[3]) return 0;
    if (t < T.off3) return -full * (1 - Math.exp(-(t - T.fw) / 0.45));
    const v0 = -full * (1 - Math.exp(-(T.off3 - T.fw) / 0.45));
    if (t < T.rv) return v0 * Math.exp(-(t - T.off3) / 0.18);
    return v0 * Math.exp(-(t - T.off3) / 0.18) + full * (1 - Math.exp(-(t - T.rv) / 0.45));
  }

  // ---- 4. clutch (drawn ×20 slower): motor 1 400 v/ph, big pulley 700, pulsator (≈5 : 1) 140 in wash; whole basket 700 in spin
  const SLOW4 = 20;
  function motor4(t) {
    if (t < S[3] || t >= S[4]) return 0;
    if (t < T.m4off) return 1400 * (1 - Math.exp(-(t - S[3]) / 0.25));
    if (t < T.m4on) return 1400 * Math.exp(-(t - T.m4off) / 0.12);
    return 1400 * sm(seg(t, T.m4on, T.m4on + 3.0));
  }
  const spin4 = (t) => t >= T.lever;                       // clutch locked (spin)

  // ---- 5. spin: real basket rpm; drawn ×25 slower
  const SLOW5 = 25;
  const spinRpm = (t) => (t < T.sp0 || t >= S[5] ? 0 : 700 * sm(seg(t, T.sp0, T.sp1)));

  // ---- 6. imbalance (real speed ≈100 v/ph)
  function rpm6(t) {
    if (t < T.u0 || t >= S[6]) return 0;
    if (t < T.hit) return 100 * (1 - Math.exp(-(t - T.u0) / 0.3));
    if (t < T.u1) return 100 * Math.exp(-(t - T.hit) / 0.18);           // switch hit → motor off, brake
    return 100 * (1 - Math.exp(-(t - T.u1) / 0.3));
  }
  const orbit6 = (t) => (t < T.u0 ? 0 : t < T.hit ? 30 * Math.pow(seg(t, T.u0 + 0.3, T.hit), 1.6) : t < T.u1 ? 30 * Math.exp(-(t - T.hit) / 0.35) : 0);   // tub swing (mm)

  // ---- angles (rev) as drawn
  function wPuls(t) {
    const s = scene(t);
    if (s === 2) return washRpm(t) / 60;
    if (s === 4) return (spin4(t) ? motor4(t) / 2 : motor4(t) / 10) / SLOW4 / 60;
    if (s === 5) return spinRpm(t) / SLOW5 / 60;
    if (s === 6) return rpm6(t) / 60;
    return 0;
  }
  function wBask(t) {
    const s = scene(t);
    if (s === 4) return spin4(t) ? motor4(t) / 2 / SLOW4 / 60 : 0;
    if (s === 5) return spinRpm(t) / SLOW5 / 60;
    if (s === 6) return rpm6(t) / 60;
    return 0;
  }
  const wMot4 = (t) => motor4(t) / SLOW4 / 60;
  const PA = integ(wPuls), BA = integ(wBask), MA = integ(wMot4), RA = integ(wRot);
  const pulsRev = (t) => look(PA, t), baskRev = (t) => look(BA, t), motRev4 = (t) => look(MA, t), rotorRev = (t) => look(RA, t);
  // integrated |pulsator speed| for the water roll in scene 2
  const FA = integ((t) => Math.abs(washRpm(t)) / WASH_RPM);
  const flowPhase = (t) => look(FA, t);

  const EVENTS = [[T.lid1, 'lid'], [T.press, 'start'], [T.fw, 'relay'], [T.off3, 'relayOff'], [T.rv, 'relay'], [T.m4off, 'relayOff'], [T.lever, 'pull'], [T.m4on, 'relay'],
    [T.hit, 'hit'], [T.u1, 'relay'], [T.lid7a, 'lid'], [T.lid7d, 'lid']];
  G.MG = { DUR, S, NS, T, WASH_RPM, ON, OFF, CYC, SLOW, SLOW4, SLOW5, FE, EVENTS,
    scene, washRpm, washOn, washDir, elec, relay, coilI, field, wRot, motor4, spin4, spinRpm, rpm6, orbit6,
    pulsRev, baskRev, motRev4, rotorRev, flowPhase };
})(typeof window !== 'undefined' ? window : globalThis);
