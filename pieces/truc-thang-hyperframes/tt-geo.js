// Mechanics of the helicopter film: dimensions, swashplate → pitch links → blade pitch → flapping, gear train. Plain script: window.TG (page) / globalThis.TG (Node). No drawing here.
// Helicopter frame (metres, nose at x = 0): x aft, y up from the ground under the skids, +z = LEFT. The rotor turns CLOCKWISE seen from above.
// Blade azimuth psi: 0 = blade over the tail, growing in the direction of rotation: 90° = left side, 180° = over the nose, 270° = right side.
(function (G) {
  const DEG = Math.PI / 180, TAU = 2 * Math.PI, mod = (a, n) => ((a % n) + n) % n;
  const H = { x: 3.30, y: 3.00 };                                   // hub centre
  const R = 5.345, NB = 3, CH = 0.35, RCUT = 0.95, TWIST = -12 * DEG;      // radius, blades, chord, root of the blade, twist root → tip
  const TR = { c: [9.55, 1.73, -0.36], R: 0.93, n: 2, chord: 0.185 };      // tail rotor: on the right side of the boom
  // ------------------------------------------------------------------ rotor head
  const HEAD = { e: 0.17, r0: 0.17, t0: 0.26, v0: -0.055, RP: 0.305, Y0: 2.555, REF: 10 * DEG };      // e flap hinge (bending of the star arm); horn tip: r0 out, t0 ahead of the blade's own axis, v0 below it; RP radius of the plate's arms; Y0 plate height at pitch REF
  const LEAD = Math.atan2(HEAD.t0, HEAD.r0);                         // the pitch link runs this far ahead of its blade (57°)
  const NU2 = 1.10, GAM8 = 0.75;                                     // flap frequency ratio² of a soft hingeless head, Lock number / 8
  const LAG = Math.atan2(GAM8, NU2 - 1), GAIN = GAM8 / Math.hypot(NU2 - 1, GAM8);      // flapping answers this much later (82°) and with this gain: closed solution of beta'' + GAM8 beta' + NU2 beta = GAM8 theta
  const OFF = LAG - LEAD;                                            // the plate is tilted this far ahead (25°), so that the disc tilts exactly where the stick is pushed
  const SERVO = { r: 0.235, az: [90 * DEG - OFF, 270 * DEG - OFF, 180 * DEG - OFF] };      // three actuators 90° apart: left roll, right roll, pitch
  const dir = (a) => [Math.cos(a), 0, Math.sin(a)];
  // stick → actuators. th0 collective pitch, cx stick forward, cz stick left (both as wanted disc tilt, rad)
  const mixer = (th0, cx, cz) => { const A = HEAD.t0 / GAIN * Math.hypot(cx, cz), hi = Math.atan2(-cz, cx) - OFF, yc = HEAD.Y0 + HEAD.t0 * Math.sin(th0 - HEAD.REF); return SERVO.az.map((a) => yc + SERVO.r / HEAD.RP * A * Math.cos(a - hi)); };
  // actuators → plate: centre height and slope (height = y + r (a cos + b sin) at azimuth chi)
  const plate = (s) => { const y = (s[0] + s[1]) / 2, u = (s[0] - s[1]) / 2 / SERVO.r, w = (y - s[2]) / SERVO.r, c = Math.cos(OFF), q = Math.sin(OFF); return { y, a: w * c + u * q, b: -w * q + u * c }; };
  const plateH = (P, chi, r) => P.y + r * (P.a * Math.cos(chi) + P.b * Math.sin(chi));
  // horn tip of a blade at pitch th and flap angle be, in (out, ahead, up) from the hub centre
  const horn = (th, be) => { const t = HEAD.t0 * Math.cos(th) - HEAD.v0 * Math.sin(th), v = HEAD.v0 * Math.cos(th) + HEAD.t0 * Math.sin(th), o = HEAD.r0 - HEAD.e; return [HEAD.e + o * Math.cos(be) - v * Math.sin(be), t, v * Math.cos(be) + o * Math.sin(be)]; };
  // plate's arm end that belongs to a blade at psi, same axes. The rotating plate turns with the mast (scissors), so the arm stays LEAD ahead of the blade
  const arm = (P, psi) => { const h = P.a * Math.cos(psi + LEAD) + P.b * Math.sin(psi + LEAD), k = HEAD.RP / Math.hypot(1, h); return [k * Math.cos(LEAD), k * Math.sin(LEAD), P.y + k * h - H.y]; };
  const LINK = (() => { const a = arm({ y: HEAD.Y0, a: 0, b: 0 }, 0), h = horn(HEAD.REF, 0); return Math.hypot(a[0] - h[0], a[1] - h[1], a[2] - h[2]); })();
  const solve = (P, psi, be) => { const a = arm(P, psi); let lo = -25 * DEG, hi = 45 * DEG; const f = (th) => { const h = horn(th, be); return h[2] - a[2] - Math.sqrt(Math.max(0, LINK * LINK - (h[0] - a[0]) ** 2 - (h[1] - a[1]) ** 2)); }; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };      // pitch angle that keeps the link's length
  // plate → steady pitch and flapping. cone: coning at this pitch. beta(psi) = b0 + b1 cos psi + b2 sin psi
  function rotor(P, cone = 1) { const N = 12; let m = 0, c = 0, s = 0, b0 = 0, b1 = 0, b2 = 0; for (let it = 0; it < 4; it++) { m = c = s = 0; for (let i = 0; i < N; i++) { const p = i / N * TAU, th = solve(P, p, b0 + b1 * Math.cos(p) + b2 * Math.sin(p)); m += th / N; c += 2 * th * Math.cos(p) / N; s += 2 * th * Math.sin(p) / N; } b0 = cone * 3.2 * DEG * m / HEAD.REF; b1 = GAIN * (c * Math.cos(LAG) - s * Math.sin(LAG)); b2 = GAIN * (c * Math.sin(LAG) + s * Math.cos(LAG)); }
    return { P, th0: m, thc: c, ths: s, b0, b1, b2 }; }
  const beta = (Q, psi) => Q.b0 + Q.b1 * Math.cos(psi) + Q.b2 * Math.sin(psi), pitch = (Q, psi) => solve(Q.P, psi, beta(Q, psi));
  // point on a blade (out r, chordwise t ahead of the pitch axis, v above it) → helicopter frame
  function bladePt(Q, psi, r, t = 0, v = 0, be = beta(Q, psi), th0 = pitch(Q, psi)) { const th = th0 + (r > RCUT ? TWIST * (r - RCUT) / (R - RCUT) : 0), c = Math.cos(th), s = Math.sin(th), T = t * c - v * s, U = v * c + t * s, q = r - HEAD.e, o = HEAD.e + q * Math.cos(be) - U * Math.sin(be), y = q * Math.sin(be) + U * Math.cos(be), cp = Math.cos(psi), sp = Math.sin(psi); return [H.x + o * cp - T * sp, H.y + y, o * sp + T * cp]; }
  // ------------------------------------------------------------------ gear train, all angles from the mast angle (turns forward only)
  const Z = { a1: 28, a2: 71, b1: 22, b2: 56, p: 21, c: 74, sun: 34, pl: 41, ring: 116, np: 5, t1: 16, t2: 47 };
  const EPI = 1 + Z.ring / Z.sun, MGB = Z.c / Z.p * EPI, ENG = Z.a2 / Z.a1 * Z.b2 / Z.b1, TGB = Z.t2 / Z.t1, ALL = ENG * MGB;
  const NR = 390, RPM = { rotor: NR, shaft: NR * MGB, turb: NR * ALL, tail: NR * MGB / TGB, gg: 52000 };
  const YAX = 1.80, ENGY = 2.16;                                     // height of the long shaft under the engine; height of the turbines' axis
  const M1 = 0.0042, M2 = 0.0050, RA = [Z.a1 * M1 / 2, Z.a2 * M1 / 2], RB = [Z.b1 * M2 / 2, Z.b2 * M2 / 2], RC = [0.185 * Z.p / Z.c, 0.185], RE = [0.20 * Z.sun / Z.ring, 0.20 * Z.pl / Z.ring, 0.20], RT = [0.032, 0.032 * Z.t2 / Z.t1];
  const MID = (() => { const d = ENGY - YAX, a = RA[0] + RA[1], b = RB[0] + RB[1], y = (a * a - b * b + d * d) / (2 * d); return { y: ENGY - y, z: -Math.sqrt(Math.max(0, a * a - y * y)) }; })();      // axis of the middle gear pair: both centre distances exact
  const XG = { s1: 4.66, s2: 4.58, turb: 4.36, free: 3.80, pin: H.x + RC[1] };
  const YC = YAX - RC[0], YE = 2.03;                                 // teeth of the crown wheel; planetary stage
  // signed angles for a mast that has turned psi (clockwise from above = −y). Shafts turn about −x; the tail rotor's lower blade moves forward: about −z
  function train(psi, psiE = psi) {      // psiE: mast angle that the engine side has driven (differs after the freewheel lets go)
    const sh = -psi * MGB, shE = -psiE * MGB; return { mast: -psi, sun: -psi * EPI, crown: -psi * EPI, planet: psi * (Z.ring / Z.pl - 1), shaft: sh, hollow: shE, mid: -shE * Z.b2 / Z.b1, turb: shE * ENG, tail: -psi * MGB / TGB }; }      // planet: its own absolute turning
  const LIM = { cyc: 9 * DEG, ped: 0.055, th: [3 * DEG, 18 * DEG] };
  G.TG = { DEG, TAU, mod, H, R, NB, CH, RCUT, TWIST, TR, HEAD, LEAD, LAG, GAIN, OFF, SERVO, dir, mixer, plate, plateH, horn, arm, LINK, solve, rotor, beta, pitch, bladePt, Z, EPI, MGB, ENG, TGB, ALL, NR, RPM, YAX, ENGY, M1, M2, RA, RB, RC, RE, RT, MID, XG, YC, YE, train, LIM };
})(typeof window !== 'undefined' ? window : globalThis);
