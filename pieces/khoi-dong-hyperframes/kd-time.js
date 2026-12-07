// Shared clock for the starter video (picture + sound). Toyota 1NZ-FE, 12 V 0.8 kW planetary-reduction starter.
// Everything is a pure function of t (seconds). Angles (deg) are integrals of the speeds below, sampled on a fine grid.
//   ARM = armature, CAR = planet carrier = output shaft = clutch outer race, PIN = pinion (= clutch inner race), ENG = crank / ring gear.
// Slowed scenes: the armature turns 360°/s on screen at cranking (real ≈ 13 000 rpm [C on E]) → ≈ 217× slower than real.
// Real-speed scene (from T.s5): real speeds (200 rpm crank, 700 rpm idle).
(function (G) {
  const DUR = 54;
  const T = { open: 5.0, parts: 6.6, gA: 6.8, gB: 9.0, gC: 11.2, ex: 13.4, s1: 15.0, key: 15.4, pull0: 16.0, pull1: 20.6, s2: 20.6, s3: 30.0, fire: 32.6, s4: 38.0, rel: 39.0, ret0: 39.2, ret1: 40.6, s5: 42.6, rkey: 43.0, slow1: 46.6, real: 47.0, rfire: 48.0, rrel: 48.2, card: 50.6, end: 54 };
  // ending (from s5): engine end view. 43.0–46.6 cranking shown slowed (crank 90°/s on screen), 46.6–47.0 ramp to real time,
  // 47.0–48.0 one second of real cranking at 200 rpm, fires at 48.0, key released at 48.2, idles at 700 rpm by itself.
  const ZR = 115, ZP = 9, ZS = 12, ZRI = 48, ZPL = 18;           // ring [E], pinion [V], planetary 12/18/48 (≈5:1, DENSO-like) [E]
  const IPL = (ZS + ZRI) / ZS, IR = ZR / ZP, ITOT = IPL * IR;     // 5, 12.78, 63.9
  const ARM_SLOW = 360, CRANK = 200, IDLE = 700;
  const KSLOW = (ARM_SLOW / ITOT) / (CRANK * 6);                  // display deg/s per real deg/s in slowed scenes
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const REAL = (t) => t >= T.s5;
  const DISP = (t) => (!REAL(t) ? 1 : t < T.slow1 ? 0.075 : t < T.real ? 0.075 + 0.925 * sm(seg(t, T.slow1, T.real)) : 1);   // on-screen time scale in the ending
  const RENG = 0.5;                                                // slowed engagement in the ending (pinion in, contacts close)
  // ignition key: 0 LOCK, 1 ACC, 2 ON, 3 START
  function keyPos(t) {
    if (t < 6.6) return t < 2.4 ? 0 : t < 2.9 ? 2 * sm(seg(t, 2.4, 2.9)) : t < 3.6 ? 2 : 2 + sm(seg(t, 3.6, 4.0));
    if (t < T.s5) return t < T.rel ? 3 : 3 - sm(seg(t, T.rel, T.rel + 0.2));
    return t < T.rkey - 0.08 ? 2 : t < T.rrel ? 2 + sm(seg(t, T.rkey - 0.08, T.rkey)) : 3 - sm(seg(t, T.rrel, T.rrel + 0.07));
  }
  // plunger stroke 0..1 (magnetic pull speeds up as the gap closes; the spring return ends fast -> clack / clunk)
  function stroke(t) {
    if (t < T.pull0) return 0;
    if (t < T.pull1) { const s = seg(t, T.pull0, T.pull1); return 1 - Math.cos(Math.PI * s / 2); }
    if (t < T.ret0) return 1;
    if (t < T.ret1) return Math.cos(Math.PI * seg(t, T.ret0, T.ret1) / 2);
    if (t < T.rkey) return 0;
    if (t < T.rkey + RENG) return 1 - Math.cos(Math.PI * seg(t, T.rkey, T.rkey + RENG) / 2);
    if (t < T.rrel + 0.02) return 1;
    if (t < T.rrel + 0.06) return Math.cos(Math.PI * seg(t, T.rrel + 0.02, T.rrel + 0.06) / 2);
    return 0;
  }
  const CLOSE = 0.94;                                              // contact plate reaches 30/C at 94 % stroke
  const contacts = (t) => stroke(t) >= CLOSE;
  const MEET = 0.5;                                                // stroke at which the pinion reaches the ring gear (rest gap ≈ half the travel)
  const meshAmt = (t) => clamp((stroke(t) - MEET) / 0.4);          // pinion tooth overlap with the ring gear
  // solenoid currents (0..1; pull-in reverses for an instant after the key is released while 30–C is still closed)
  const i50 = (t) => ((t >= T.key && t < T.s5) || REAL(t)) && keyPos(t) > 2.5 ? 1 : 0;
  const relPulse = (t) => !i50(t) && contacts(t) && ((t > T.rel && t < T.s5) || t > T.rrel);
  const iPull = (t) => (relPulse(t) ? -1 : i50(t) && !contacts(t) ? 1 : 0);
  const iHold = (t) => (i50(t) || relPulse(t) ? 1 : 0);
  const iMain = (t) => (contacts(t) ? 1 : 0);
  // real engine rpm
  function rpm(t) {
    const fire = REAL(t) ? T.rfire : T.fire;
    let tc = null;
    if (!REAL(t)) { if (t >= 20.43) tc = 20.43; } else if (t >= T.rkey + RENG) tc = T.rkey + RENG;
    if (tc === null) return 0;
    const rise = REAL(t) ? 0.5 : 0.8;
    if (t < fire) return CRANK * sm(seg(t, tc, tc + rise));
    const a = REAL(t) ? 0.3 : 0.8, b = REAL(t) ? 1.05 : 2.0;
    if (t < fire + a) return CRANK + (1000 - CRANK) * sm(seg(t, fire, fire + a));
    return 1000 + (IDLE - 1000) * sm(seg(t, fire + a, fire + b));
  }
  // compression ripple while cranking (2 compressions per rev, 4-cyl) — real scene only (slowed: too slow to see)
  function armSpeed(t) {
    if (!REAL(t)) {
      if (t < T.pull0) return 0;
      if (t < 20.43) return 36 * sm(seg(t, T.pull0, T.pull0 + 0.5)) * (1 - sm(seg(t, 18.9, 19.3)));
      if (t < T.fire) return ARM_SLOW * sm(seg(t, 20.43, 21.23));
      if (t < 39.51) return ARM_SLOW * (1 + 0.15 * sm(seg(t, T.fire, T.fire + 1)));
      return ARM_SLOW * 1.15 * Math.exp(-(t - 39.51) / 0.9);
    }
    const tc = T.rkey + RENG, AR = CRANK * ITOT * 6 * DISP(t);   // ≈ 12 800 rpm armature at 200 rpm crank (× on-screen time scale)
    if (t < tc) return 0;
    if (t < T.rfire) return AR * sm(seg(t, tc, tc + 0.5));
    if (t < T.rrel + 0.03) return AR * (1 + 0.15 * sm(seg(t, T.rfire, T.rfire + 0.2)));
    return AR * 1.15 * Math.exp(-(t - T.rrel - 0.03) / 0.45);
  }
  const engSpeed = (t) => rpm(t) * 6 * (REAL(t) ? DISP(t) : KSLOW);
  const carSpeed = (t) => armSpeed(t) / IPL;
  const pinSpeed = (t) => (meshAmt(t) > 0.2 && rpm(t) > 0 ? engSpeed(t) * IR : carSpeed(t));
  const DT = 1 / 2400, N = Math.ceil((DUR + 1) / DT);
  const A = { ARM: new Float64Array(N + 1), CAR: new Float64Array(N + 1), PIN: new Float64Array(N + 1), ENG: new Float64Array(N + 1) };
  for (let i = 1; i <= N; i++) { const tm = (i - 0.5) * DT; A.ARM[i] = A.ARM[i - 1] + armSpeed(tm) * DT; A.CAR[i] = A.CAR[i - 1] + carSpeed(tm) * DT; A.PIN[i] = A.PIN[i - 1] + pinSpeed(tm) * DT; A.ENG[i] = A.ENG[i - 1] + engSpeed(tm) * DT; }
  const look = (arr) => (t) => { const x = Math.max(0, t) / DT, i = Math.min(N - 1, Math.floor(x)), u = x - i; return arr[i] + (arr[i + 1] - arr[i]) * u; };
  const ang = { ARM: look(A.ARM), CAR: look(A.CAR), PIN: look(A.PIN), ENG: look(A.ENG) };
  // battery voltage (12.6 V rest, ≈10 V cranking [E: spec ≥ 9.6 V], less load once the clutch overruns)
  // after firing (still engaged) the motor overruns unloaded: ≤ 50 A at ≈ 11 V (Toyota no-load test); key released: alternator charges ≈ 14 V [E]
  const firedAt = (t) => (REAL(t) ? T.rfire : T.fire);
  const openAt = (t) => (REAL(t) ? T.rrel + 0.04 : T.ret0 + 1.0);
  const volt = (t) => { const f = firedAt(t); if (!contacts(t)) return t > f && rpm(t) > 0 ? 12.6 + 1.4 * sm(seg(t, openAt(t), openAt(t) + (REAL(t) ? 0.3 : 0.8))) : 12.6; return t < f ? 10.0 : 10.0 + 1.0 * sm(seg(t, f, f + (REAL(t) ? 0.3 : 1))); };
  G.KD = { DUR, T, ZR, ZP, ZS, ZRI, ZPL, IPL, IR, ITOT, KSLOW, CRANK, IDLE, CLOSE, MEET, DISP, keyPos, stroke, contacts, meshAmt, i50, iPull, iHold, iMain, rpm, armSpeed, engSpeed, carSpeed, pinSpeed, ang, volt, REAL };
})(typeof window !== 'undefined' ? window : globalThis);
