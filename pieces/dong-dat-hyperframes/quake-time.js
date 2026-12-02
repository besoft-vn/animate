// Shared timeline for picture (index.html) and sound (tools/audio.mjs): every event the music/SFX react to lives here.
(function (G) {
  const T = {
    DUR: 45,
    // map view (aerial): plates drift, fault locked, fence + road bend (interseismic strain), then the rupture
    drift: 0.6,            // arrows appear
    lock: 5.5,             // "ma sát khóa đứt gãy"
    bend0: 9.0, bend1: 20.4, // strain builds 0 -> 1 (years counter 0 -> ~200)
    rupture: 21.0,         // the slip (elastic rebound) — the payoff
    slipDur: 0.45,
    toSection: 24.0,       // crossfade to the cross-section
    t0: 25.2,              // rupture starts at the hypocentre (cross-section clock)
    toMap: 38.4,           // back to the aerial view
    rebend0: 40.0, rebend1: 44.6,
  };
  // seismic waves, drawn SLOWED DOWN by SLOW (real: P ~6 km/s, S ~3.5 km/s, surface ~3.1 km/s)
  const KM = 39.4 / 2.5;   // px per (km/s * s) on screen  (slow-motion factor folded in)
  const SEC = {
    surfY: 700, hypo: [560, 930], station: [880, 700],
    vP: 6.0 * KM, vS: 3.5 * KM, vR: 3.1 * KM,
  };
  const dist = Math.hypot(SEC.station[0] - SEC.hypo[0], SEC.station[1] - SEC.hypo[1]);
  const depth = SEC.surfY - 0 + (SEC.hypo[1] - SEC.surfY) * 0 + (SEC.hypo[1] - SEC.surfY);
  SEC.arrP = T.t0 + dist / SEC.vP;
  SEC.arrS = T.t0 + dist / SEC.vS;
  SEC.epiS = T.t0 + (SEC.hypo[1] - SEC.surfY) / SEC.vS;                // S reaches the epicentre -> surface waves start
  SEC.arrR = SEC.epiS + (SEC.station[0] - SEC.hypo[0]) / SEC.vR;
  void depth;
  G.QUAKE = { T, SEC };
})(typeof window !== 'undefined' ? window : globalThis);
