// Shared clock for the rice-cooker video (picture + sound). Mechanical cooker 1,8 L ~700 W (e.g. Sharp KSH-218).
// Everything is a pure function of t (s). Numbers from research.md:
//   700 W [V Sharp] → 3,2 A, 69 Ω [C] · 2 cốc gạo = 320 g rice + 480 g water [E] · start 25 °C [E]
//   heat-up 25 → 100 °C ≈ 8 min (≈260 kJ) [C on E] · boil plateau at 100 °C ≈ 5 min, steam ≈14 g/min [C on E]
//   ≈410 g of the water goes into the rice, ≈70 g leaves as steam [C on E]
//   dry-out → trip: 100 → 103 °C in ≈24 s (research: 10–30 s) [E]; common magnetic limiter trips at ≈103 °C [V bimetalfuse]
//   keep-warm: bimetal ON below 60 °C, OFF above 80 °C [V bimetalfuse] · ≈60 W rated, ≈30 W average [E for this model]
//   gelatinisation 60–80 °C [V, rounded]
// Scene map (s): 1 hook 0–5,5 · 2 cutaway 5,5–12 · 3 magnet switch 12–19 · 4 heat-up 19–27 (×60) · 5 plateau 27–34,5 (×40)
//   6 trip 34,5–42,5 (×5) · 7 keep-warm 42,5–47 (time compressed) · 8 warning 47–51 · card 51–56,5
(function (G) {
  const DUR = 56.5;
  const T = {
    s2: 5.5, s3: 12.0, s4: 19.0, s5: 27.0, s6: 34.5, s7: 42.5, s8: 47.0, card: 51.0, end: 56.5,
    f1a: 1.5, f1b: 2.3, p1: 2.75, f1c: 3.3,          // hook: finger arrives, presses (contacts close at p1), leaves
    p3a: 13.4, p3: 14.7, f3c: 16.3,                   // zoom: lever goes down 13,4–14,7, magnet sticks at 14,7, finger lets go at 16,3
    ex0: 5.9, ex1: 7.1, ex2: 10.6, ex3: 11.7,         // cutaway: explode / reassemble
    trip8: 49.7,                                      // warning: early trip
  };
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const sm = (u) => u * u * (3 - 2 * u);
  // ---- cook minutes (real time inside the cooker) shown on the graph
  const M_BOIL = 8, M_DRY = 13.05, M_TRIP = 13.45;
  const SPD = { s4: 60, s5: 40, s6: 5 };
  function cookMin(t) {
    if (t < T.s4) return 0;
    if (t < T.s5) return (t - T.s4) * M_BOIL / (T.s5 - T.s4);                       // 8 s → 8 min (×60)
    if (t < T.s6) return M_BOIL + (t - T.s5) * 5 / (T.s6 - T.s5);                    // 7,5 s → 5 min (×40)
    return 13 + (Math.min(t, T.s7) - T.s6) / 60 * SPD.s6;                            // ×5
  }
  const T_TRIP = T.s6 + (M_TRIP - 13) * 60 / SPD.s6;                                  // = 39,9 s
  const T_DRY = T.s6 + (M_DRY - 13) * 60 / SPD.s6;                                    // = 35,1 s
  const M_END6 = cookMin(T.s7);
  // ---- pot-bottom (sensor) temperature vs cook minutes
  function tempM(m) {
    if (m < M_BOIL) return 100 - 75 * Math.pow(1 - m / M_BOIL, 1.15);
    if (m < M_DRY) return 100;
    if (m < M_TRIP) return 100 + 3 * Math.pow((m - M_DRY) / (M_TRIP - M_DRY), 1.3);
    const d = m - M_TRIP;                                                            // plate's stored heat: stays ≈103 °C (hump < 104) for ≈1 s on screen, then cools slowly
    if (d < 0.09) return 103 + 0.6 * Math.sin(Math.PI * d / 0.09);
    return 103 - 2.5 * sm(clamp((d - 0.09) / 0.127));
  }
  // keep-warm section (time compressed): u ∈ [0,1]; returns {T, on}
  const KW = [[0, 0.3, 'cool', 0, 60], [0.3, 0.45, 'heat', 60, 80], [0.45, 0.6, 'cool', 80, 60], [0.6, 0.75, 'heat', 60, 80], [0.75, 0.9, 'cool', 80, 60], [0.9, 1.0, 'heat', 60, 73]];
  const T_KW0 = tempM(M_END6);
  function warmU(u) {
    u = clamp(u);
    for (const [a, b, kind, t0, t1] of KW) {
      if (u <= b || b === 1) {
        const v = seg(u, a, b), from = a === 0 ? T_KW0 : t0;
        if (kind === 'cool') return { T: t1 + (from - t1) * (Math.exp(-3 * v) - Math.exp(-3)) / (1 - Math.exp(-3)), on: false };
        return { T: from + (t1 - from) * (1 - Math.pow(1 - v, 1.4)), on: true };
      }
    }
    return { T: 73, on: true };
  }
  const warmUt = (t) => seg(t, T.s7, T.s8);
  // ---- temperature at video time t
  function temp(t) {
    if (t < T.s4) return 25;
    if (t < T.s7) return tempM(cookMin(t));
    if (t < T.s8) return warmU(warmUt(t)).T;
    return 25;
  }
  // free water fraction (1 = 480 g) and rice swelling (0 raw → 1 cooked)
  function waterM(m) {
    if (m < M_BOIL) return 1 - 0.25 * (m / M_BOIL);
    if (m < M_DRY) return 0.75 * (1 - (m - M_BOIL) / (M_DRY - M_BOIL));
    return 0;
  }
  const riceM = (m) => sm(seg(m, 2, 13));
  function water(t) { if (t < T.s4) return 1; if (t < T.s7) return waterM(cookMin(t)); return 0; }
  function rice(t) { if (t < T.s4) return 0; if (t < T.s7) return riceM(cookMin(t)); return 1; }
  // ---- switch state
  // magnet position: 0 = dropped (contacts open), 1 = held up against the ferrite (contacts closed)
  function mag(t) {
    if (t < T.s2) return 0;                                       // (hook: drawn from outside, lever uses lever1)
    if (t < T.s3) return 1;
    if (t < T.s4) return sm(seg(t, T.p3a, T.p3));
    if (t < T.s6) return 1;
    if (t < T.s7) return t < T_TRIP ? 1 : 1 - sm(seg(t, T_TRIP, T_TRIP + 0.12));
    if (t < T.s8) return 0;
    if (t < T.card) return t < T.trip8 ? 1 : 1 - sm(seg(t, T.trip8, T.trip8 + 0.12));
    return 0;
  }
  // front lever (hook, outside view): 0 up, 1 down
  const lever1 = (t) => sm(seg(t, T.f1b, T.p1));
  // main contacts closed?
  function cook(t) {
    if (t < T.s2) return t >= T.p1;
    if (t < T.s3) return true;
    if (t < T.s4) return t >= T.p3;
    if (t < T.s7) return t < T_TRIP;
    if (t < T.s8) return false;
    if (t < T.card) return t < T.trip8;
    return false;
  }
  // keep-warm bimetal closed (60 W path)?
  function warmOn(t) {
    if (t >= T.s7 && t < T.s8) return warmU(warmUt(t)).on;
    if (t >= T.card) return Math.floor((t - T.card) / 1.6) % 2 === 0;  // card: gentle on/off glow
    return false;
  }
  const warmLamp = (t) => !cook(t) && ((t >= T_TRIP && t < T.s8) || (t >= T.trip8 && t < T.card) || t >= T.card);
  // heater power (W)
  const power = (t) => (cook(t) ? 700 : warmOn(t) ? 60 : 0);
  // element glow 0..1 (thermal lag ≈0,5 s on screen)
  function glow(t) {
    let g = 0;
    for (let k = 0; k <= 12; k++) { const tt = t - k * 0.05; g += (cook(tt) ? 1 : warmOn(tt) ? 0.35 : 0) * Math.exp(-k * 0.05 / 0.45); }   // keep-warm (60 W) drawn at 0,35 so it reads as 'heating'
    let n = 0; for (let k = 0; k <= 12; k++) n += Math.exp(-k * 0.05 / 0.45);
    return g / n;
  }
  // magnet pull vs spring (relative, illustrative): pull falls to the spring force exactly at 103 °C
  const SPRING = 0.35;
  const pullT = (Tc) => SPRING + (1 - SPRING) * Math.sqrt(clamp((103 - Tc) / 8));
  // steam rate 0..1
  function steam(t) {
    if (t < T.s4) return 0;
    if (t < T.s7) { const m = cookMin(t); if (m < M_BOIL) return 0.6 * sm(seg(tempM(m), 92, 100)); if (m < M_DRY) return 1; return 0.25 * (1 - seg(m, M_DRY, M_TRIP + 0.1)) + 0.12; }
    return 0.25;
  }
  // boiling bubbles 0..1
  function boil(t) {
    if (t < T.s4 || t >= T.s7) return 0;
    const m = cookMin(t);
    if (m < M_BOIL) return 0.5 * sm(seg(tempM(m), 90, 100));
    return m < M_DRY ? 1 - 0.4 * seg(m, M_DRY - 1.5, M_DRY) : 0;
  }
  // illustrative bad-contact curve (plate/sensor side with a gap), minutes 0..10
  // (temperature at the ferrite / plate side of the gap, not the water)
  const M_BAD = 9.0;
  function tempBad(m) {
    if (m < 6.3) return 100 - 75 * Math.pow(1 - m / 6.3, 1.1);
    if (m < M_BAD) return 100 + 3 * Math.pow((m - 6.3) / (M_BAD - 6.3), 1.6);
    return 103 + 0.6 * Math.exp(-(m - M_BAD) / 0.6) * (1 - Math.exp(-(m - M_BAD) / 0.15));
  }
  const badMin = (t) => 10 * seg(t, T.s8 + 0.3, T.trip8 + 0.2667);   // reaches M_BAD (9 min) exactly at the early trip
  G.NC = { DUR, T, SPD, M_BOIL, M_DRY, M_TRIP, T_TRIP, T_DRY, M_END6, SPRING, KW,
    M_BAD, cookMin, tempM, temp, warmU, warmUt, waterM, riceM, water, rice, mag, lever1, cook, warmOn, warmLamp, power, glow, pullT, steam, boil, tempBad, badMin };
})(typeof window !== 'undefined' ? window : globalThis);
