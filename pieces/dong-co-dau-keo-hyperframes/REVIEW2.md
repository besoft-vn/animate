# REVIEW 2 — Động cơ đầu kéo (frames in review2/)

Coordinates are **full-res (1080×1920)**, i.e. frame coords ×2. I read all 40 frames, from f_00.3 to f_58.8.

## Verdict: **FIX** (one MUST-FIX left)

This is a large improvement over round 1:
- The truck is bigger, and the nose stays inside x ≤ 960.
- The engine brake now shows fuel cut and a "van xả mở" cue, and its leader lines are clean.
- The intercooler chain reads as compressor → cooler → engine.
- The Vios comparison is to scale, and the duplicate number is gone.
- Scene 4's cylinders are bigger, and the dots are readable.

One problem still blocks delivery. **The core physics beat of the engine brake, compressed air leaving through the exhaust near TDC, is never visible.**

---

## Round-1 items

| # | Item | Status | Notes |
|---|------|--------|-------|
| 1 | Engine-brake release from wrong port | **Still open (MUST-FIX)** | The release no longer comes out of the intake. That part is fixed: in f_40.8 the intake dots come in through the left runner, which is correct for the intake stroke. But no sampled frame shows a burst leaving through the right/exhaust runner. In f_42.3 the piston is near TDC with compressed (warm-tinted) charge and both valves closed. In f_43.8 "van xả mở" appears, but the piston is already at BDC (y≈1230–1480), the chamber is empty, and the exhaust runner (≈500–640, 925–970) is dark. A viewer will read the brake as opening the exhaust valve at BDC, which looks like a normal exhaust stroke, and will never see where the energy goes. |
| 2 | Engine-brake cylinder too small / fuel cut / leader / caption | **Partly fixed** | Fuel cut is shown as a red X on the injector with "ngắt dầu": PASS. The "Bộ phanh động cơ" leader now goes from the upper right to the actuator and does not cross the stems: PASS. The hero block (y≈620–720) is clear of the actuator (y≈800): PASS. The cylinder is still small, though: about 420 px wide including runners (x≈220–640) and a bore of about 250 px. The stage at x≈640–960 is empty. The target of ≥600 px was not met. This is now SHOULD-FIX. |
| 3 | Vios bar unreadable | **PASS (minor polish)** | The bars share a left baseline (a thin tick at x≈120) and a scale: yellow 120–760, Vios chip about 36×30 at (122–158, 840–870), and 140/2237×640 ≈ 40 px. The duplicate "2.237 N·m" was replaced by "ngay ở 1.000 vòng/phút". The chip still sits under its own label, so it reads a bit like a legend swatch. Putting "Vios 140 N·m" to the right of the chip, on the same row, would make it read as a bar. The spec line "Cummins ISX15 · 14,9 L · 450 mã lực" (y≈930) is about 30 px in grey. That is acceptable, but it is a 4th text line. |
| 4 | Truck too small / empty stage, scenes 1 and 7 | **PASS** | The rig now fills y≈990–1370 and the trailer crop at x=0 looks deliberate. The nose is at x≈910 (f_06.3, f_58.8). The "48 tấn" hero fills the gap above the truck in scene 1, and the bar block does the same in scene 7. |
| 5 | Scene 4 cylinders too small | **PASS** | The pair spans x≈60–960 and y≈680–1460, and each head is about 240 px. The dots are about 10–12 px, and the denser right chamber reads at a glance (f_25.8, f_28.8). The yellow arrow is larger on the boosted side (f_30.3). |
| 6 | Intercooler source box colour | **PASS** | The brown box is gone. A silver compressor-wheel glyph at the lower left feeds orange (hot) charge air up through the cooler, and blue (cool) air goes down into a dimmed engine block. The chain now reads at a glance, and the dimmed engine explains the background shape. |
| 7 | Empty stage in scene 2 opening | **Still open (SHOULD-FIX, minor)** | The cab is bigger, but y≈600–860 is still empty in f_07.8 and f_09.3. |
| 8 | Edge overruns | **PASS** | "Động cơ 6 xi lanh 14,9 L" ends at x≈860 (f_10.8). "gió ngoài trời" ends at x≈860 (f_36.3–f_39.3). |
| 9 | Engine label stays on in scene 2 | **PASS** | It is gone by f_12.3, and only "Tua-bin tăng áp" remains. |
| 10 | "chi/chỉ" typo | n/a | This was a false alarm, a font-rendering artefact at 540 px. The same artefact shows on "máy chi làm ra" and "chi phanh bánh", so I am ignoring it. |
| 11 | Purple outside the colour code; thermometer °C | **Partly fixed** | A "≈260 °C: phanh yếu đi" value was added (see N4). Purple is unchanged but used consistently for the engine-brake hardware and hero. I accept it. |

---

## New issues

| ID | Severity | Where | Issue / fix |
|----|----------|-------|-------------|
| N1 | **MUST-FIX** (same as round-1 #1) | 6a, between f_42.3 and f_43.8 | Make the release visible. Near TDC (the piston at the f_42.3 position), open the exhaust valve, show the "van xả mở" cue, and send an orange burst of the compressed dots out of the **right** runner. Hold the burst for ≥0.6 s at ×60 so it is caught at 1-s glance. Then close the valve, or at least do not show "van xả mở" as the state at BDC. **Check with snapshots at 42.5 / 42.8 / 43.1 / 43.4.** If the burst already exists between the sampled frames, it is too brief or too faint to read and must still be made larger and longer. |
| N2 | SHOULD-FIX | 6a, f_43.8–f_45.3 | Text density: the hero, its caption and three labels ("ngắt dầu", "Bộ phanh động cơ", "van xả mở") all sit in y≈620–900. Fade "Bộ phanh động cơ" (or "ngắt dầu") once "van xả mở" appears, so the scene has 2 labels at a time. Enlarging the cylinder into x≈640–960 would also free room (see #2). |
| N3 | SHOULD-FIX | Scene 5, f_37.8–f_39.3 | The "gió ngoài trời" label (≈620–860, 760–790) is crossed by the vertical airflow streaks, which show as white dashes through "ngoài trời". Stop the streaks below the label (y > 810), or move the label up 20 px. |
| N4 | SHOULD-FIX | 6b, f_49.8 | The red "chỉ phanh bánh / ≈260 °C: phanh yếu đi" label appears only at about 49.8, which leaves under 1 s before the cut at 50.5, too short to read. Its second line is about 24 px (under 30). Bring it in about 1.5 s earlier, or extend 6b, and raise the °C line to ≥30 px. Ideally show the red "wheel-brake-only" state first and the blue "with engine brake" state second, so the payoff ends on blue. |
| N5 | SHOULD-FIX (carry-over from round-1 scene 3) | Scene 3, f_16.8–f_22.8 | The compressor outflow streaks run to x≈1000 at y≈940–1000 (the edge of the lower half). Clip them at x≈940. The visual is still at y≈680–1200, so y≈1240–1500 is empty and a scale-up of about 15% is still possible. |
| N6 | SHOULD-FIX (minor) | Scene 2, f_12.3–f_13.8 | The turbo hero is about 220×160 px inside a large dimmed engine. A slight push-in on the turbo would help it carry the scene. |

## What works
- The scene 1 and scene 7 bookends: a bigger rig, clean hero placement, and an ending of about 9.5 s with the full result on screen from 54.3 (≥4 s). The numbers are consistent: 2237/140 = 16.
- Scene 4 is now phone-readable, and the density comparison works without a label.
- Scene 5's colour story is correct: orange hot from the compressor, then blue cool into the engine.
- The 6a subtitle "xả khí nén ở cuối kỳ nén" and the fuel-cut X state the physics correctly. Only the animation of the release itself is missing.
