// Shared clock for the washing-machine video (picture + sound). Reference: Toshiba AW-M905BV, cửa trên 8 kg, non-inverter,
// PSC motor + dây curoa + ly hợp. Everything is a pure function of t (s). Numbers from research.md:
//   cabinet 515 × 525 × 940 mm [V] · basket Ø ≈440 mm, depth ≈400 mm [E] · outer tub Ø ≈480 [E] · pulsator Ø ≈310 [E]
//   wash: pulsator ≈140 v/ph (1 400 ÷ 2 ÷ ≈5; patents give 120–150), quay ≈1 s · nghỉ ≈0,5 s, then the other way → one reversal every 1,5 s = ≈40 lần đảo/phút [C]
//   motor 4-pole PSC ≈1 400 v/ph [C/E] · belt ≈2 : 1 [C] · planetary ≈5 : 1 [E] · spin 700 v/ph [V] → a ≈120 g at r 0,22 m [C]
//   imbalance (illustrative): 0,5 kg at r 0,2 m, 700 v/ph → F ≈540 N [C]; shown at ≈100 v/ph (tub resonance, real speed)
// Scene map (s): 1 outside 0–5 · 2 inside 5–11,5 · 3 fill 11,5–16 · 4 wash 16–22,5 · 5 motor reverses 22,5–28,5
//   6 clutch 28,5–34,5 · 7 drain + spin 34,5–42 · 8 imbalance 42–47,5 · 9 programme 47,5–51 · card 51–56,5
(function (G) {
  const DUR = 56.5;
  const T = {
    s2: 5.0, s3: 11.5, s4: 16.0, s5: 22.5, s6: 28.5, s7: 34.5, s8: 42.0, s9: 47.5, card: 51.0, end: 56.5,
    // 1 outside
    cl0: 0.5, cl1: 1.9, lid0: 2.0, lid1: 2.7, f0: 2.75, f1: 3.15, press: 3.3, f2: 3.6, f3: 4.2,
    // 2 inside
    cut0: 5.25, cut1: 5.9, ex0: 6.2, ex1: 7.4, ex2: 10.2, ex3: 11.1, lab2: 8.6,
    // 3 fill
    v0: 11.9, v1: 15.0,                                  // inlet valve open … closed (pressure switch clicks at v1)
    // 4 wash
    w0: 16.4,                                            // first pulsator stroke
    // 5 motor
    fw: 22.9, off5: 25.3, rv: 26.0,                      // relay "Thuận" on · both off (rotor coasts) · relay "Nghịch" on
    // 6 clutch
    m6off: 31.2, lever: 31.5, m6on: 32.2,
    // 7 drain + spin
    dr0: 34.7, dr1: 36.4, top7: 36.6, sp0: 37.0, sp1: 38.6,
    // 8 imbalance
    u0: 42.2, hit: 43.5, beep: 43.65, fix0: 45.65, fix1: 46.2, u1: 46.3,
  };
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const DT = 1 / 1000, NT = Math.ceil((DUR + 1) / DT) + 2;
  const integ = (f) => { const A = new Float64Array(NT); for (let i = 1; i < NT; i++) { const tm = (i - 0.5) * DT; A[i] = A[i - 1] + f(tm) * DT; } return A; };
  const look = (A, t) => { const x = clamp(t, 0, DUR + 0.9) / DT, i = Math.floor(x), u = x - i; return A[i] + (A[i + 1] - A[i]) * u; };

  // ---- wash rhythm (real): +140 for 1 s, coast/pause 0,5 s, −140 for 1 s, pause 0,5 s
  const WASH_RPM = 140, ON = 1.0, OFF = 0.5, CYC = 2 * (ON + OFF);
  function washRpm(t, t0 = T.w0) {                      // signed pulsator rpm
    if (t < t0) return 0;
    const u = (t - t0) % CYC, dir = u < ON + OFF ? 1 : -1, v = u % (ON + OFF);
    if (v < ON) return dir * WASH_RPM * (1 - Math.exp(-v / 0.07));
    return dir * WASH_RPM * (1 - Math.exp(-ON / 0.07)) * Math.exp(-(v - ON) / 0.09);   // motor off: coasts down fast (clothes + water brake it)
  }
  const washOn = (t, t0 = T.w0) => t >= t0 && ((t - t0) % (ON + OFF)) < ON;            // motor powered
  const washDir = (t, t0 = T.w0) => (((t - t0) % CYC) < ON + OFF ? 1 : -1);
  const strokes = (t, t0 = T.w0) => (t < t0 ? 0 : Math.floor((t - t0) / (ON + OFF)) + 1);

  // ---- clutch scene (drawn ×20 slower): motor 1 400 v/ph, big pulley 700, pulsator (gear ≈5 : 1) 140 in wash; whole basket 700 in spin
  const SLOW6 = 20;
  function motor6(t) {                                   // real motor rpm in scene 6
    if (t < T.s6) return 0;
    if (t < T.m6off) return 1400 * (1 - Math.exp(-(t - T.s6) / 0.25));
    if (t < T.m6on) return 1400 * Math.exp(-(t - T.m6off) / 0.12);
    return 1400 * sm(seg(t, T.m6on, T.m6on + 2.0));            // spin-up after the water has gone (gentle ramp)
  }
  const spin6 = (t) => t >= T.lever;                     // clutch locked (spin)
  // ---- spin (scene 7): real basket rpm; drawn ×25 slower
  const SLOW7 = 25;
  function spinRpm(t) {
    if (t < T.sp0) return 0;
    const u = seg(t, T.sp0, T.sp1);
    return 700 * (u < 1 ? sm(u) : 1);
  }
  // ---- imbalance (scene 8, real speed ≈100 v/ph)
  function rpm8(t) {
    if (t < T.u0) return 0;
    if (t < T.hit) return 100 * (1 - Math.exp(-(t - T.u0) / 0.3));
    if (t < T.u1) return 100 * Math.exp(-(t - T.hit) / 0.18);           // switch hit → motor off, brake
    return 100 * (1 - Math.exp(-(t - T.u1) / 0.3));
  }
  const orbit8 = (t) => (t < T.u0 ? 0 : t < T.hit ? 30 * Math.pow(seg(t, T.u0 + 0.3, T.hit), 1.6) : t < T.u1 ? 30 * Math.exp(-(t - T.hit) / 0.35) : 0);   // tub swing (mm)

  // ---- visual angles (rev): pulsator and basket, all scenes
  function wPuls(t) {                                    // rev/s as drawn
    if (t >= T.s4 && t < T.s5) return washRpm(t) / 60;
    if (t >= T.s6 && t < T.s7) return (spin6(t) ? motor6(t) / 2 : motor6(t) / 10) / SLOW6 / 60;
    if (t >= T.s7 && t < T.s8) return spinRpm(t) / SLOW7 / 60;
    if (t >= T.s8 && t < T.s9) return rpm8(t) / 60;
    return 0;
  }
  function wBask(t) {
    if (t >= T.s6 && t < T.s7) return spin6(t) ? motor6(t) / 2 / SLOW6 / 60 : 0;
    if (t >= T.s7 && t < T.s8) return spinRpm(t) / SLOW7 / 60;
    if (t >= T.s8 && t < T.s9) return rpm8(t) / 60;
    return 0;
  }
  const wMot6 = (t) => (t >= T.s6 && t < T.s7 ? motor6(t) / SLOW6 / 60 : 0);
  const PA = integ(wPuls), BA = integ(wBask), MA = integ(wMot6);
  const pulsRev = (t) => look(PA, t), baskRev = (t) => look(BA, t), motRev6 = (t) => look(MA, t);

  // ---- motor scene (electrical, drawn ×125 slower: 50 Hz → 0,4 Hz; simple 2-pole picture)
  const SLOW = 125, FE = 50 / SLOW;
  const elec = (t) => 2 * Math.PI * FE * (t - T.s5);
  const relay = (t) => (t >= T.fw && t < T.off5 ? 1 : t >= T.rv ? -1 : 0);   // +1 Thuận, −1 Nghịch, 0 off
  // Thuận: coil A straight on the mains, coil B behind the capacitor (current leads 90°). Nghịch: the other way round.
  function coilI(t) {
    const r = relay(t), e = elec(t);
    if (r === 0) return [0, 0];
    const on = sm(seg(t, r > 0 ? T.fw : T.rv, (r > 0 ? T.fw : T.rv) + 0.25));
    return r > 0 ? [on * Math.cos(e), on * Math.cos(e + Math.PI / 2)] : [on * Math.cos(e + Math.PI / 2), on * Math.cos(e)];
  }
  // field vector (screen): coil A on the vertical axis, coil B on the horizontal axis
  const field = (t) => { const [a, b] = coilI(t); return [b, -a]; };
  // rotor speed (rev/s, screen, + = clockwise): follows the field at ≈90 % (slip), coasts when off (illustrative)
  // Thuận: field = [−sin e, −cos e] → its screen angle decreases (counter-clockwise on screen); Nghịch: clockwise
  const FDIR = { fw: -1 };
  function wRot(t) {
    const full = 0.9 * FE;
    if (t < T.fw || t >= T.s6) return 0;
    if (t < T.off5) return FDIR.fw * full * (1 - Math.exp(-(t - T.fw) / 0.45));
    const v0 = FDIR.fw * full * (1 - Math.exp(-(T.off5 - T.fw) / 0.45));
    if (t < T.rv) return v0 * Math.exp(-(t - T.off5) / 0.18);
    return v0 * Math.exp(-(t - T.off5) / 0.18) - FDIR.fw * full * (1 - Math.exp(-(t - T.rv) / 0.45));
  }
  const RA = integ(wRot);
  const rotorRev = (t) => look(RA, t);

  // ---- fill / drain levels (mm above the floor; basket floor at 345)
  const LEVEL_FULL = 640, LEVEL_EMPTY = 300;
  function level(t) {
    if (t < T.s3) return LEVEL_EMPTY;
    if (t < T.s7) return LEVEL_EMPTY + (LEVEL_FULL - LEVEL_EMPTY) * seg(t, T.v0 + 0.15, T.v1);
    return LEVEL_FULL - (LEVEL_FULL - LEVEL_EMPTY) * seg(t, T.dr0 + 0.1, T.dr1);
  }
  // ---- programme (scene 9): illustrative step lengths (min), total 52
  const PROG = [['Cân đồ, cấp nước', 6], ['Giặt', 15], ['Xả, vắt nhẹ', 4], ['Giũ lần 1', 9], ['Giũ lần 2', 9], ['Vắt cuối', 9]];
  const progMin = (t) => 52 * seg(t, T.s9 + 0.3, T.card - 0.2);

  G.MG = { DUR, T, WASH_RPM, ON, OFF, CYC, SLOW, SLOW6, SLOW7, FE, LEVEL_FULL, LEVEL_EMPTY, PROG,
    washRpm, washOn, washDir, strokes, motor6, spin6, spinRpm, rpm8, orbit8, pulsRev, baskRev, motRev6,
    elec, relay, coilI, field, wRot, rotorRev, level, progMin };
})(typeof window !== 'undefined' ? window : globalThis);
