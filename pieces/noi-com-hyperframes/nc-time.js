// Shared clock for the rice-cooker video, v3.1 "one scene – one idea" (picture + sound). Mechanical cooker 1,8 L ~700 W (e.g. Sharp KSH-218).
// Everything is a pure function of t (s). Numbers from research.md:
//   700 W [V Sharp] · 2 cốc gạo = 320 g rice + 480 g water [E] · heat-up 25 → 100 °C ≈ 8 min [C on E]
//   boil plateau at 100 °C ≈ 5 min while free water remains [C on E] · dry-out → trip 100 → 103 °C ≈ 24 s (research: 10–30 s) [E]
//   common magnetic limiter trips at ≈103 °C [V bimetalfuse] · keep-warm bimetal: on below 60 °C, off above 80 °C [V]
// Scenes (s): 1 question + press 0–6,5 · 2 magnet holds the switch 6,5–15 · 3 water → stuck at 100 °C 15–22,5 (×45)
//   4 rice took the water → bottom climbs past 100 °C 22,5–30 (×5) · 5 ≈103 °C: ferrite lets go, CẠCH 30–38,5 (fall slowed ×4)
//   6 keep-warm 38,5–45 (compressed) · 7 end card: lid opens on cooked rice 45–55
(function (G) {
  const S = [0, 6.5, 15, 22.5, 30, 38.5, 45, 55];
  const DUR = S[7], NS = 7;
  const T = {
    f1a: 1.0, l1a: 1.8, p1: 2.2, f1c: 2.5,            // 1: fingertip lands on the lever at l1a, pushes it down with the lever 1,8–2,2 (contacts close at p1), holds, leaves at f1c
    z2a: 6.75, z2b: 8.25,                            // 2: zoom from the whole cooker into the switch
    pr2: 8.6, l2a: 9.0, p2: 9.8, rel2: 11.8,         // 2: press arrow, lever down 9,0–9,8 (magnet meets ferrite, contacts close), finger lets go
    dry3: 21.6,                                      // 3: last free water gone (×45: 5 min in 6,6 s)
    dry4: 23.7,                                      // 4: bottom starts to climb (×5)
    w5a: 31.8, w5b: 33.2, trip5: 33.4, fall: 0.2,    // 5: pull weakens, magnet falls at 33,4 (0,2 s on screen ≈ ×4 slower than real)
    pb5a: 34.9, pb5b: 36.1,                          // 5: pull back from the magnifier to show the knob and the lamps
    kw: [[40.0, 41.0], [41.9, 42.9], [43.8, 44.8]],  // 6: keep-warm bimetal closed intervals
    lid7a: 47.0, lid7b: 48.2,                        // 7: removable lid lifted straight up (47,0–47,45) then carried off to the right
  };
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = NS - 1; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  const M_BOIL = 8, M_DRY = 13.0, M_TRIP = 13.4;
  const SPD3 = 45, SPD4 = 5;
  const cookMin3 = (t) => Math.min(M_DRY, M_BOIL + (t - S[2]) * (M_DRY - M_BOIL) / (T.dry3 - S[2]));
  const cookMin4 = (t) => M_DRY + Math.max(0, t - T.dry4) * SPD4 / 60;
  const T_HIT4 = T.dry4 + (M_TRIP - M_DRY) * 60 / SPD4;
  function tempM(m) {
    if (m < M_BOIL) return 100 - 75 * Math.pow(1 - m / M_BOIL, 1.15);
    if (m < M_DRY) return 100;
    return 100 + 3 * Math.pow(clamp((m - M_DRY) / (M_TRIP - M_DRY)), 1.3);
  }
  const waterM = (m) => (m < M_BOIL ? 1 - 0.25 * (m / M_BOIL) : m < M_DRY ? 0.75 * (1 - (m - M_BOIL) / (M_DRY - M_BOIL)) : 0);
  const riceM = (m) => sm(seg(m, 2, 13));
  function water(t) { const s = scene(t); if (s <= 2) return 1; if (s === 3) return waterM(cookMin3(t)); return 0; }
  function rice(t) { const s = scene(t); if (s <= 2) return 0; if (s === 3) return riceM(cookMin3(t)); return 1; }
  function mag(t) {
    const s = scene(t);
    if (s === 1) return t >= T.p1 ? 1 : 0;
    if (s === 2) return sm(seg(t, T.l2a, T.p2));
    if (s === 3 || s === 4) return 1;
    if (s === 5) return 1 - seg(t, T.trip5, T.trip5 + T.fall) ** 2;
    return 0;
  }
  const lever1 = (t) => sm(seg(t, T.l1a, T.p1));
  function cook(t) {
    const s = scene(t);
    if (s === 1) return t >= T.p1;
    if (s === 2) return t >= T.p2;
    if (s === 3 || s === 4) return true;
    if (s === 5) return t < T.trip5;
    return false;
  }
  const warmOn = (t) => scene(t) === 6 && T.kw.some(([a, b]) => t >= a && t < b);
  const lampW = (t) => { const s = scene(t); return (s === 5 && t >= T.trip5) || s >= 6; };
  const power = (t) => (cook(t) ? 700 : warmOn(t) ? 60 : 0);
  function glow(t) {                                                                // element glow 0..1, lag ≈0,45 s; keep-warm drawn at 0,7 so the pulses read
    const s = scene(t), t0 = S[s - 1];
    let g = 0, n = 0;
    for (let k = 0; k <= 12; k++) {
      const tt = t - k * 0.05, w = Math.exp(-k * 0.05 / 0.45);
      const v = tt < t0 ? ((s === 3 || s === 5) ? 1 : 0) : cook(tt) ? 1 : warmOn(tt) ? 0.7 : 0;
      g += v * w; n += w;
    }
    return g / n;
  }
  function temp(t) { const s = scene(t); if (s === 3) return 100; if (s === 4) return tempM(cookMin4(t)); if (s === 5) return 103; return 25; }
  const SPRING = 0.35;
  function pull(t) {
    const s = scene(t);
    if (s === 2) return t >= T.p2 ? 1 : 0;
    if (s === 5) return t >= T.trip5 ? 0 : 0.85 - (0.85 - SPRING + 0.02) * sm(seg(t, T.w5a, T.w5b));
    return 0;
  }
  const ferHeat = (t) => (scene(t) === 5 ? 1 : 0);
  const steam = (t) => { const s = scene(t); if (s === 3) return 1 - 0.6 * seg(cookMin3(t), 12.2, 13); if (s === 6) return 0.35; return 0; };
  const boil = (t) => (scene(t) === 3 ? 1 - 0.5 * seg(cookMin3(t), 12, 13) : 0);
  const lid = (t) => (scene(t) === 7 ? sm(seg(t, T.lid7a, T.lid7b)) : 0);
  const EVENTS = [[T.p1, 'tach'], [T.p2, 'tach'], [T.trip5, 'cach'], [T.lid7a, 'lid'], ...T.kw.flatMap(([a, b]) => [[a, 'bimOn'], [b, 'bimOff']])];
  G.NC = { DUR, S, NS, T, SPD3, SPD4, M_BOIL, M_DRY, M_TRIP, T_HIT4, SPRING, EVENTS,
    scene, cookMin3, cookMin4, tempM, temp, waterM, riceM, water, rice, mag, lever1, cook, warmOn, lampW, power, glow, pull, ferHeat, steam, boil, lid, lift: () => 0 };
})(typeof window !== 'undefined' ? window : globalThis);
