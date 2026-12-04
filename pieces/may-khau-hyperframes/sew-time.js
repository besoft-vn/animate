// Shared clock + machine data for the sewing-machine video (picture + sound).
// Machine: JUKI DDL-8700 class industrial lockstitch (research.md). PHI(t) = main-shaft angle in degrees (monotone);
// mod 360: 0 = needle at top. Hook turns 2 revolutions per stitch. Real speed 5,500 stitches/min at the start and end.
(function (G) {
  const DUR = 48;
  const C0 = 36000;                                   // explained stitch: cycle base (≡ 0 mod 360)
  const SPM = 5500, REAL = SPM * 6;                   // 5,500 stitches/min = 33,000 °/s
  const M = {
    stroke: 30.7, lr: 3.5,                            // needle bar stroke [V], link ratio [E]
    tipBDC: 12.0,                                     // needle point below throat-plate top at BDC, mm [E] (eye top ~9 mm [E])
    eyeUp: 3.0, eyeLen: 1.2,                          // eye top above the point, eye length (mm) [E]
    catchA: 218,                                      // hook point passes the needle (needle 2.4 mm above BDC) [V rule]/[C]
    castA: 330,                                       // loop slips off the bobbin case [E]
    feedUp: 254, feedDown: 106,                       // feed dog above the plate 254° → 106° [C]/[E]
    takeTop: 15,                                      // take-up lever at its top [E]
    sl: 2.5,                                          // stitch length, mm [E] (range 0–5 [V])
  };
  const T = { out: 0, cut: 6, down: 12, loop: 16, hook: 19, pull: 24.5, many: 30.5, back: 38.6, end: 48 };
  const K = [
    [0.0, C0 - 240 - 57600 - REAL * 3.0, REAL],
    [3.0, C0 - 240 - 57600, REAL],
    [8.0, C0 - 240, 120],                             // slowed for the look inside
    [12.0, C0 + 60, 30],                              // explained stitch begins (needle going down)
    [15.5, C0 + 170, 25],
    [19.0, C0 + 218, 10],                             // loop forms, hook point reaches the needle
    [24.5, C0 + 330, 22],                             // loop carried around the bobbin case
    [30.0, C0 + 420, 18],                             // take-up lever sets the stitch, feed dog moves the cloth
    [32.0, C0 + 480, 45],
    [35.0, C0 + 800, 220],
    [38.0, C0 + 2000, 700],
    [41.0, C0 + 2000 + 50400, REAL],                  // back to real speed
    [DUR, C0 + 2000 + 50400 + REAL * 7, REAL],
  ];
  function PHI(t) {
    if (t <= K[0][0]) return K[0][1] + K[0][2] * (t - K[0][0]);
    if (t >= K[K.length - 1][0]) { const k = K[K.length - 1]; return k[1] + k[2] * (t - k[0]); }
    let i = 0; while (t > K[i + 1][0]) i++;
    const [t0, p0, m0] = K[i], [t1, p1, m1] = K[i + 1], h = t1 - t0, s = (t - t0) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * p0 + (s3 - 2 * s2 + s) * h * m0 + (-2 * s3 + 3 * s2) * p1 + (s3 - s2) * h * m1;
  }
  const SPEED = (t) => (PHI(t + 0.0005) - PHI(t - 0.0005)) / 0.001;     // deg/s
  // needle point position below the throat-plate top (mm, + = down) — crank-slider
  const r = M.stroke / 2, L = r * M.lr;
  const disp = (phi) => { const th = phi * Math.PI / 180; return r + L - (r * Math.cos(th) + Math.sqrt(L * L - r * r * Math.sin(th) ** 2)); };
  const tip = (phi) => -(M.stroke - M.tipBDC) + disp(phi);
  const mod = (a, n) => ((a % n) + n) % n;
  // feed: cloth displacement in stitches (monotone), during the feed-dog "up" phase
  const UPLEN = mod(M.feedDown - M.feedUp, 360);      // 212°
  const sm = (u) => u * u * (3 - 2 * u);
  function FEED(phi) {
    const k = Math.floor((phi - M.feedUp) / 360), c = phi - M.feedUp - 360 * k;   // c in [0,360)
    const u = c < UPLEN ? sm(Math.min(1, Math.max(0, (c / UPLEN - 0.12) / 0.76))) : 1;
    return k + u;
  }
  G.SEW = { DUR, C0, REAL, SPM, M, T, K, PHI, SPEED, disp, tip, FEED, UPLEN, mod };
})(typeof window !== 'undefined' ? window : globalThis);
