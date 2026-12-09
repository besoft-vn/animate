// Shared clock for the rice-cooker video, v3 "one scene – one idea" (picture + sound). Mechanical cooker 1,8 L ~700 W (e.g. Sharp KSH-218).
// Everything is a pure function of t (s). Numbers from research.md:
//   700 W [V Sharp] · 2 cốc gạo = 320 g rice + 480 g water [E] · heat-up 25 → 100 °C ≈ 8 min [C on E]
//   boil plateau at 100 °C ≈ 5 min while free water remains [C on E] · dry-out → trip 100 → 103 °C ≈ 24 s (research: 10–30 s) [E]
//   common magnetic limiter trips at ≈103 °C [V bimetalfuse] · keep-warm bimetal: on below 60 °C, off above 80 °C [V] · ≈60 W rated, ≈30 W average [E]
// Scenes (s): 1 press 0–6,5 · 2 magnet holds the switch 6,5–14 · 3 water → stuck at 100 °C 14–21,5 (×40)
//   4 dry → bottom climbs past 100 °C 21,5–29 (×5) · 5 ≈103 °C: ferrite lets go, CẠCH 29–36,5 (slow-mo ×4 for the fall)
//   6 keep-warm 36,5–42,5 (compressed) · 7 warning: grain under the pot → early trip 42,5–48,5 · 8 end card 48,5–55
(function (G) {
  const S = [0, 6.5, 14, 21.5, 29, 36.5, 42.5, 48.5, 55];
  const DUR = S[8];
  const T = {
    f1a: 1.0, l1a: 1.8, p1: 2.2, f1c: 2.9,            // 1: finger arrives, lever goes down 1,8–2,2 (contacts close at p1), finger leaves
    z2a: 7.3, z2b: 8.8,                              // 2: zoom from the whole cooker to the switch
    pr2: 9.1, l2a: 9.5, p2: 10.3, rel2: 12.0,        // 2: press arrow, lever down 9,5–10,3 (magnet meets ferrite, contacts close), finger lets go
    dry4: 22.7,                                      // 4: last free water gone; bottom starts to climb (×5)
    w5a: 30.8, w5b: 32.6, trip5: 32.8, fall: 0.2,    // 5: pull weakens 30,8–32,6, magnet falls at 32,8 (0,2 s on screen ≈ ×4 slower than real)
    kw: [[37.7, 39.5], [41.0, 43.0]],                // 6: keep-warm bimetal closed intervals
    lift7: 42.7, trip7: 45.8,                        // 7: grain lifts the pot, early trip
  };
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  const scene = (t) => { for (let i = 7; i >= 0; i--) if (t >= S[i]) return i + 1; return 1; };
  // ---- cook minutes (real time inside the cooker)
  const M_BOIL = 8, M_DRY = 13.0, M_TRIP = 13.4;
  const SPD3 = 40, SPD4 = 5;
  const cookMin3 = (t) => M_BOIL + (t - S[2]) * SPD3 / 60;                          // 7,5 s → 5 min
  const cookMin4 = (t) => M_DRY + Math.max(0, t - T.dry4) * SPD4 / 60;             // ×5: 0,4 min = 4,8 s → 103 °C at 27,5 s
  const T_HIT4 = T.dry4 + (M_TRIP - M_DRY) * 60 / SPD4;
  function tempM(m) {                                                               // pot-bottom (sensor) temperature vs cook minutes
    if (m < M_BOIL) return 100 - 75 * Math.pow(1 - m / M_BOIL, 1.15);
    if (m < M_DRY) return 100;
    return 100 + 3 * Math.pow(clamp((m - M_DRY) / (M_TRIP - M_DRY)), 1.3);
  }
  // free water fraction (1 = 480 g) and rice swelling (0 raw → 1 cooked)
  const waterM = (m) => (m < M_BOIL ? 1 - 0.25 * (m / M_BOIL) : m < M_DRY ? 0.75 * (1 - (m - M_BOIL) / (M_DRY - M_BOIL)) : 0);
  const riceM = (m) => sm(seg(m, 2, 13));
  function water(t) { const s = scene(t); if (s <= 2) return 1; if (s === 3) return waterM(cookMin3(t)); if (s === 7) return 0.8; return 0; }
  function rice(t) { const s = scene(t); if (s <= 2) return 0; if (s === 3) return riceM(cookMin3(t)); if (s === 7) return 0.3; return 1; }
  // ---- switch: magnet 0 = dropped (contacts open), 1 = held up against the ferrite
  function mag(t) {
    const s = scene(t);
    if (s === 1) return t >= T.p1 ? 1 : 0;
    if (s === 2) return sm(seg(t, T.l2a, T.p2));
    if (s === 3 || s === 4) return 1;
    if (s === 5) return 1 - seg(t, T.trip5, T.trip5 + T.fall) ** 2;                // free fall (slowed)
    if (s === 7) return t < T.trip7 ? 1 : 1 - seg(t, T.trip7, T.trip7 + T.fall) ** 2;
    return 0;
  }
  const lever1 = (t) => sm(seg(t, T.l1a, T.p1));                                   // outside knob, scene 1: 0 up, 1 down
  function cook(t) {                                                                // main contacts closed?
    const s = scene(t);
    if (s === 1) return t >= T.p1;
    if (s === 2) return t >= T.p2;
    if (s === 3 || s === 4) return true;
    if (s === 5) return t < T.trip5;
    if (s === 7) return t < T.trip7;
    return false;
  }
  function warmOn(t) {                                                              // keep-warm bimetal closed (60 W)?
    if (scene(t) !== 6) return false;
    return T.kw.some(([a, b]) => t >= a && t < b);
  }
  const lampW = (t) => { const s = scene(t); return (s === 5 && t >= T.trip5) || s === 6 || (s === 7 && t >= T.trip7) || s === 8; };
  const power = (t) => (cook(t) ? 700 : warmOn(t) ? 60 : 0);
  function glow(t) {                                                                // element glow 0..1, thermal lag ≈0,45 s; starts hot in scenes that open mid-cook
    const s = scene(t), t0 = S[s - 1];
    let g = 0, n = 0;
    for (let k = 0; k <= 12; k++) {
      const tt = t - k * 0.05, w = Math.exp(-k * 0.05 / 0.45);
      const v = tt < t0 ? ((s === 3 || s === 5 || s === 7) ? 1 : 0) : cook(tt) ? 1 : warmOn(tt) ? 0.35 : 0;
      g += v * w; n += w;
    }
    return g / n;
  }
  // displayed temperatures
  function temp(t) {
    const s = scene(t);
    if (s === 3) return 100;
    if (s === 4) return tempM(cookMin4(t));
    if (s === 5) return 103;
    return 25;
  }
  // magnet pull (relative, illustrative; 1 = cold, spring force = 0,35): scene 5 weakens to the spring force, then is gone
  const SPRING = 0.35;
  function pull(t) {
    const s = scene(t);
    if (s === 2) return t >= T.p2 ? 1 : 0;
    if (s === 5) return t >= T.trip5 ? 0 : 0.85 - (0.85 - SPRING + 0.02) * sm(seg(t, T.w5a, T.w5b));
    return 0;
  }
  const ferHeat = (t) => { const s = scene(t); if (s === 5) return 1; if (s === 7) return sm(seg(t, T.lift7 + 0.5, T.trip7)); return 0; };
  const steam = (t) => { const s = scene(t); if (s === 3) return 1 - 0.5 * seg(cookMin3(t), 12.2, 13); if (s === 6) return 0.35; if (s === 8) return 0.55; return 0; };
  const boil = (t) => (scene(t) === 3 ? 1 - 0.5 * seg(cookMin3(t), 12, 13) : scene(t) === 7 ? 0.5 : 0);
  const lift = (t) => (scene(t) === 7 ? 2.4 * sm(seg(t, T.lift7, T.lift7 + 0.6)) : 0);
  // sound events (s, kind)
  const EVENTS = [[T.p1, 'tach'], [T.p2, 'tach'], [T.trip5, 'cach'], [T.trip7, 'cachWarn'], ...T.kw.flatMap(([a, b]) => [[a, 'bimOn'], [Math.min(b, S[6] - 0.05), 'bimOff']])];
  G.NC = { DUR, S, T, SPD3, SPD4, M_BOIL, M_DRY, M_TRIP, T_HIT4, SPRING, EVENTS,
    scene, cookMin3, cookMin4, tempM, temp, waterM, riceM, water, rice, mag, lever1, cook, warmOn, lampW, power, glow, pull, ferHeat, steam, boil, lift };
})(typeof window !== 'undefined' ? window : globalThis);
