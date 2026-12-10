# REVIEW 1 — Động cơ đầu kéo (frames in review1/)

Coordinates are **full-res (1080×1920)**, i.e. frame coords ×2.

## Verdict: **FIX**

The story order is right (outside → turbo → how it works → intercooler → engine brake → outside with the result). The colour code mostly holds, and the turbo cutaway scene is strong. What keeps it from shipping:
- The two hardest-to-read visuals (the engine-brake cylinder and the ending's Vios bar) are too small or unreadable.
- The engine-brake release appears to come out of the wrong (intake) port.
- The truck in scenes 1 and 7 is too small, with a big empty stage above it.

## Per-scene table

| # | Time | Scene | 1-s test | Issues |
|---|------|-------|----------|--------|
| 1 | 0–6.5 | Truck uphill, "48 tấn" | Passes, weakly | The truck is only about 240 px tall (y≈1240–1480) across the full width, and the stage at y≈600–1060 is empty for the whole scene. The trailer is cut off at the left edge x=0 from 3.3 s on (f_04.8, f_06.3). Check the subtitle spelling: it reads "động cơ **chi** quay" and should be "chỉ" (y≈550). |
| 2 | 6.5–14 | Hood opens → engine → turbo highlight | Passes (from 12.3) | The stage at y≈580–960 is empty while the cab is shown (f_07.8, f_09.3). In f_10.8 the label "Động cơ 6 xi lanh 14,9 L" runs to x≈890 and the hood is cut off at the right edge. The turbo hero is small: about 200×120 px at (340–540, 900–1060). The dimmed engine label stays on after its moment (f_12.3, f_13.8). |
| 3 | 14–23.5 | Turbo cutaway, ×3.000 | Passes | Good: exhaust/orange on the left, blue intake on the right, common shaft, 3 labels, hero number ≈100.000 v/ph, and ×3.000 is plausible. The visual sits at y≈700–1180 and leaves y≈1240–1500 empty, so it could be about 15% bigger. The turbine housing and exhaust streaks are cut off at x=0. The compressor streaks run to x≈1050 (y≈940–1000). |
| 4 | 23.5–32 | Two cylinders, ≈2 bar, ×30 | Partial | Each cylinder is only about 170 px bore / 340 px wide (left x≈120–460, right x≈490–860, y≈760–1440). The air/fuel dots that carry the comparison are about 8 px, so the more-dots difference is hard to see at a glance. The yellow force arrow appears only on the power stroke (f_30.3), which is good. ×30 is plausible. |
| 5 | 32–40 | Intercooler, 180→50 °C | Passes | The source box at lower left (≈110–200, 1180–1290) is brown, the turbine/exhaust colour from scene 3, but the charge air comes from the compressor, which was blue/silver. The viewer may read it as exhaust. The view changes from the side view to an abstract front schematic with no anchor. The label "gió ngoài trời" ends at x≈890. The dim outline (x≈20–980) is unexplained clutter. |
| 6a | 40–46 | Engine brake cylinder, ×60 | **Fails** | The main visual is tiny: about 300 px wide (x≈440–740, y≈760–1470), half the size of scene 4. In f_43.8 the released air shows in the **left (intake) runner** at (450–530, 860–880). It should leave visibly through the right exhaust port in orange or red. Fuel cut is not shown. The valve opening near TDC is never called out. The "Bộ phanh động cơ" leader line crosses the valve stems/head (≈430–650, 770–960). The hero caption "máy chỉ làm ra 450 mã lực" is about 28 px (under 30) and nearly touches the actuator at y≈760. Purple is outside the colour code. |
| 6b | 46–50.5 | Drum-brake thermometer | Passes | It reads clearly: red high for wheel brake only, blue low with the engine brake. It is a second main visual inside the same scene, which is acceptable as a payoff beat. The thermometer has no scale or °C values. |
| 7 | 50.5–60 | Back outside, 2.237 N·m vs Vios | Partial | The Vios bar is only about a 32×20 px chip at (124–156, 864–884) and reads as a legend swatch, not a bar. It is not on a shared baseline with the yellow bar (120–760, 800–828). "2.237 N·m" appears twice (subtitle and hero). The spec line "Cummins ISX15 · 14,9 L · 450 mã lực" is about 28 px (under 30), a third text line. The truck is again small at y≈1240–1480, with an empty band at y≈1000–1240. The truck nose reaches x≈950–985 in the lower half (f_57.3, f_58.8). The ending is 9 s long, which is OK. |

## Fix list (ranked by severity)

1. **The engine-brake release comes out of the wrong port.** In f_43.8 the air puffs into the left (intake) runner at about (450–530, 860–880). A compression-release brake opens the **exhaust** valve near TDC on the compression stroke. Make the burst exit the right/exhaust port in orange, and make it large and obvious. Add a short "van xả mở" cue at the moment it opens.
2. **The engine-brake cylinder is too small and unclear** (f_40.8–f_45.3). Scale it to at least scene 4's size (cylinder ≥600 px wide, centred x≈240–840). Show fuel cut (crossed-out injector or "cắt dầu"). Reroute the "Bộ phanh động cơ" leader so it does not cross the valve stems (≈430–650, 770–960). Move the hero block up, or the visual down, so the caption does not touch the actuator at y≈760. Raise the caption "máy chỉ làm ra 450 mã lực" to ≥30 px, or drop it.
3. **The ending's Vios comparison bar is unreadable** (f_54.3–f_58.8). Draw two bars on the same baseline and scale: yellow 2.237 (120–760) and grey Vios 140 (≈40 px wide, ≥28 px tall), each with a value label beside it. Remove the legend-chip look at (124–156, 864–884). Drop the duplicate "2.237 N·m" from the subtitle (e.g. "ngay ở 1.000 vòng/phút"). Raise the spec line at y≈980 to ≥30 px or cut it.
4. **The truck is too small, with an empty stage in scenes 1 and 7** (f_00.3–f_06.3, f_51.3–f_58.8). Scale the rig about 1.4–1.6× and/or crop to the tractor plus front of the trailer, so the truck fills y≈900–1480. Today the area y≈600–1060 holds only the grid. Keep the nose at x ≤ 960 (it is now ≈985 in f_58.8). In scene 1, stop the trailer drifting off x=0, or crop deliberately.
5. **Cylinders in scene 4 are too small for a phone** (f_24.3–f_31.8). Enlarge about 1.3×, using y≈760–1480 and x≈80–1000 within the top-half limits. Make the "more air/fuel" dots larger (≥14 px) or make the right chamber visibly denser. Use space below y 1440 down to 1500.
6. **The intercooler source box has the wrong colour** (f_33.3–f_39.3, ≈110–200, 1180–1290). It is brown (turbine/exhaust colour), but the charge air comes from the compressor. Colour it blue/silver like the compressor in scene 3, and add a small turbo glyph so the chain turbo → cooler → engine reads at a glance. Remove or explain the faint outline at x≈20–980.
7. **Empty-stage openings in scene 2** (f_07.8, f_09.3). The cab sits at y≈960–1460 and y≈580–960 is empty. Push in sooner, or start closer on the cab.
8. **Edge and safe-zone overruns.** "Động cơ 6 xi lanh 14,9 L" in f_10.8 ends at x≈890 (limit 888). "gió ngoài trời" in f_36.3–f_39.3 ends at x≈890. Shift both left by ≥20 px.
9. **The engine label stays on in scene 2** (f_12.3, f_13.8, "Động cơ 6 xi lanh 14,9 L" at ≈470–890, 660–690). Remove it once the turbo is introduced, so only one label is shown.
10. **Possible typo in the scene 1 subtitle** (f_00.3, ≈120–710, 535–565). It reads "chi quay", so verify the hook accent on "chỉ". At 540 px wide it looks missing, while the same word renders with the accent in f_46.8.
11. Minor: purple for the engine-brake hardware and hero number is outside the yellow/orange/blue/red code. It is acceptable as the "new part" highlight if it is used consistently, but consider it. The thermometer in 6b could carry two °C values to make the claim concrete.

## What works
- The turbo cutaway (scene 3): the colour logic is clean, the labels appear one by one, and the hero number and slow-motion tag are both plausible.
- The power stroke with the yellow force arrow, bigger on the boosted cylinder (f_30.3).
- The drum-brake thermometer payoff (f_48.3).
- The numbers are plausible: 2.237 N·m ≈ 16 × the Vios's 140 N·m, 180→50 °C, ≈2 bar, ≈100.000 v/ph, ×30 / ×60 / ×3.000.
