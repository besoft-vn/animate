// Dimensions and motion laws shared by picture and checks. Plain script: window.XG. Metres; +x forwards (travel), y up, +z the RIGHT side of the machine.
// Machine frame: x = 0 at the drum axle, y = 0 on the ground. Sources: research.md ([V] figures used as they are, the others are marked there as estimates).
(function (G) {
  const TAU = Math.PI * 2, DEG = Math.PI / 180;
  const D = { R: 0.75, W: 2.13, sh: 0.03, bulk: 0.36, bt: 0.025 };                       // drum 1,500 × 2,130, shell 30 mm, two bulkheads at about 1/3 and 2/3
  const E = { sr: 0.155, sl: 0.19, hr: 0.235, hi: 0.19, hl: 0.26, shaft: 0.042, join: 0.037 };   // eccentric: half disc r 155 × 190 on each of two short shafts; housing Ø 470
  E.mr = 2 * (2 / 3) * E.sr ** 3 * E.sl * 7850;                                          // kg·m of both weights (half disc: ∫ = 2/3 r³ · length · density)
  const M = { joint: -1.15, axle: -2.975, Rt: 0.77, Wt: 0.58, zt: 0.77, z0: 1.105, z1: 1.135, yAx: 0.75 };
  const T = { R: 0.60, W: 1.68, wb: 3.40, joint: -1.70 };                                // tandem roller: drums 1,200 × 1,680, axles 3,400 apart
  // heavy side of the eccentric in machine axes for shaft angle phi: phi 0 = straight down, growing in the sense in which the drum rolls forwards
  const heavy = (phi) => [-Math.sin(phi), -Math.cos(phi), 0];
  const force = (hz) => E.mr * (TAU * hz) ** 2;                                           // N
  // four-cylinder engine: crank about +x
  const C = { r: 0.065, l: 0.215, pitch: 0.15, off: [0, Math.PI, Math.PI, 0], x0: -3.20, y: 1.16 }, piston = (a) => C.r * Math.cos(a) + Math.sqrt(C.l * C.l - (C.r * Math.sin(a)) ** 2);
  const P = { n: 9, R: 0.060, tilt: 0.30 };                                               // axial piston pump
  G.XG = { TAU, DEG, D, E, M, T, C, P, heavy, force, piston };
})(typeof window !== 'undefined' ? window : globalThis);
