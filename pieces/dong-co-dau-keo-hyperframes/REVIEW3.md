# REVIEW 3: Động cơ đầu kéo (v2, 69 s)

Frames: `review3/f_XX.X.png` (540 wide). Coordinates below are **full-res** (×2).
Extra frames for the timing check: `review3x/` (c_* 11.0–17.9 s at 10 fps, cylinder crop; d_* 17.9–21.0 s; g_* 33.6–43.0 s at 5 fps; h_* 39.3–40.4 s; montages m1–m7).

## Verdict: **FIX** (one small must-fix)

The new 6-cylinder scene is physically correct and reads well. The comparison scene's air beat now reads in about 1 s. One beat the user asked for does not land: the "1 vs 2 fuel drops" moment flashes for about 0.3 s, faint and unfrozen, so on a phone the comparison goes straight from "more air" to "bigger arrow". All round-2 must-fixes are resolved: the engine-brake release now visibly leaves through the exhaust near TDC (f_54.3).

---

## 1. Six-cylinder scene (11.5–20.4 s): physics check

Measured on review3x/c_001–c_070 (10 fps):

| Check | Result |
|---|---|
| Firing order | Firings start at 11.5 cyl 4, then 12.1 cyl 1, 12.7 cyl 5, 13.2 cyl 3, 13.8 cyl 6, 14.3 cyl 2, 14.9 cyl 4, 15.5 cyl 1, 16.1 cyl 5, 16.7 cyl 3, 17.2 cyl 6, 17.8 cyl 2. That is **…2-4-1-5-3-6-2…**, so the order is correct. |
| Equal spacing | 0.57–0.6 s per firing. The theory is 1,400 rpm ÷ 40 = 35 rpm, so 120° takes 0.571 s. **PASS.** |
| Pairs 1&6, 2&5, 3&4 | Crown heights and crank-pin heights match in every frame I checked (e.g. c_009, c_012, c_023). **PASS.** |
| Firing piston | At TDC when the bright orange flash appears, then descends with a yellow arrow. The chamber stays dark-brown (burnt gas) to BDC. **PASS.** |
| Non-paired heights | At cyl-1 TDC the other four sit at about 67–82 % of stroke, consistent with being just past TDC. **PASS.** |
| Real-speed claim | 1,400 rpm × 3 firings/rev ÷ 60 = 70/s, so "≈70 lần nổ/giây" is correct. |
| At-a-glance read | Good. One flame with an arrow hops across the bank, and the pistons visibly move in pairs. The numbers 6…1 (≈36 px) light up orange in turn. The bank spans x≈120–960, y≈880–1500 and fills the phone width. |
| Overlay | Bank right edge x≈960 and "1" label x≈866: OK. Nothing important is below y 1500. |

Issues in this scene (all SHOULD-FIX):
- **S1. Two orange numbers at once.** The previous cylinder's number stays orange while its chamber is still brown, so it can read as two cylinders firing together. Examples: f_13.8 has "6" and "3" orange (x≈212 and x≈606, y≈815); f_16.8 has "5" and "3". Keep only the cylinder now firing orange and drop the previous one to grey within about 0.15 s. The brown chamber is enough of a trail.
- **S2. The speed-up is a jump, not a ramp.** At 18.0 s (d_002) the scene is crisp at ×40. At 18.1 s (d_003) it is already a motion blur, so "tăng tốc" lasts about 0.6 s with no perceptible acceleration. The user asked for "speeding up". Ramp over about 1.2–1.5 s (for example ×40 → ×10 → ×3 → ×1) so the firing visibly gets faster before it blurs, and hold the real-speed blur about 1.5 s after.
- **S3. The scene starts mid-sequence.** The first firing is cyl 4 at 11.5, while the subtitle reads "1-5-3-6-2-4". Shift the phase so cyl 1 fires first, at about 11.7, so the viewer can read the order straight off the subtitle.
- **S4.** The "ở 1.400 vòng/phút" subline under the hero (y≈725) is about 28 px, below the 30 px minimum. Raise it to 30 px.
- **S5. The empty band y≈580–780 in the slow phase (11.5–18 s)** sits between the subtitle and the cylinder numbers. Fade the hero in earlier at reduced weight, or shift the bank up about 80 px to balance the frame.

## 2. Comparison scene (≈34.0–42.5 s)

Timeline from the g_* frames:

| Time | What happens |
|---|---|
| 34.0–35.0 | Intake dots enter. |
| 35.2–37.4 | **Freeze** ("dừng hình"), with 1× vs ≈2× and "≈2 bar". |
| 37.6–38.8 | Compression. |
| ≈39.2–39.4 | Fuel drops. |
| 39.5–40.6 | Flame, with a yellow arrow 2× longer and wider on the right. |
| 40.8–42.3 | Exhaust stroke. |
| 42.5 | Cut to the intercooler. |

- **Air (PASS).** The freeze lasts about 2.2 s. There are 11 white dots vs about 20 blue dots, a cool blue glow on the right, and the 1× / ≈2× labels. This reads in 1 s.
- **Force (PASS).** The right arrow is about 2× longer and wider (h_39.5, h_39.7, h_40.1), and the right flame is brighter. Readable for about 1 s.
- **Fuel (FAIL, see MUST-FIX M1).** In h_39.3 the drops are pale orange specks about 20×28 px (left 1 at x≈256, y≈1120; right 2 at x≈770 and x≈820, y≈1120). They overlap the already-appearing ghost arrows and are gone 0.2 s later. There is no freeze and no label, so on a phone nobody sees "1 vs 2 drops".
- **S6. Three competing numbers.** "1×", "≈2×" (y≈760) and "≈2 bar / áp khí nạp" (x≈430–625, y≈1100–1200) are all hero-sized, against the one-hero-number rule. "≈2 bar" also sits between the cylinders, where it competes with the drop and flame action. Suggestion: drop "≈2 bar" or shrink it to a 30 px caption under "Có tăng áp", so "1× / ≈2×" is the single hero pair.
- **S7. The arrows go translucent too early.** In f_39.3 and f_40.8 the yellow arrows are ghosted (low alpha) before and after the power stroke. Keep them fully opaque from ignition until the piston passes about mid-stroke, then fade.
- **S8. Edge.** The left cylinder's intake arrow sits at x≈20–90 (f_40.8, f_42.3), at the very edge of the frame. It is not text, but nudging the pair 30 px right would be safer on cropped feeds.

## 3. Whole video: per-scene table

| # | Time | Scene | Title + 1 sub | Hero | Labels | Overlay | Colour | Status |
|---|---|---|---|---|---|---|---|---|
| 1 | 0–6.5 | Truck climbing, 48 tấn | ✓ | 48 tấn (yellow) | 1 | ✓ | ✓ | PASS |
| 2 | 6.5–11.5 | Hood opens, engine block | ✓ | none | "Động cơ" | ✓ | ✓ | PASS; minor empty y≈600–860 at 7.8 (carry-over) |
| 3 | 11.5–20.4 | **6 cylinders, firing order** (new) | ✓ | ≈70 lần nổ/giây (orange) | numbers 6…1 | ✓ | yellow force, orange flame ✓ | PASS physics; S1–S5 |
| 4 | 20.4–24.5 | Back in engine bay: turbo | ✓ | none | "Tua-bin tăng áp" | ✓ | ✓, rest dimmed ✓ | PASS |
| 5 | 24.5–33.9 | Turbo section ×3000 | ✓ | ≈100.000 v/ph | 3 (at limit) | Streaks reach x≈970 at y≈930, upper half: OK | orange exhaust / blue air ✓ | PASS; y≈1240–1500 empty (minor) |
| 6 | 34–42.5 | **1 cylinder, no turbo vs turbo** (rebuilt) | ✓ | 1×/≈2× + ≈2 bar | 2 column heads + caption | ✓ | ✓ | **M1**, S6–S8 |
| 7 | 42.5–50.5 | Intercooler | ✓ | ≈180 → ≈50 °C | 2 | ✓ | orange → blue ✓ | PASS; S9 |
| 8a | 50.5–56.5 | Engine brake | ✓ | ≈540 mã lực phanh (purple) | ≤2 at a time (the first label fades when "van xả mở" appears) ✓ | ✓ | red ✕ fuel cut ✓ | PASS (round-2 N1 fixed); S10 |
| 8b | 56.5–61 | Wheel brake thermometer | ✓ | same hero | red then blue ✓ (round-2 N4 fixed) | ✓ | ✓ | PASS; S11 |
| 9 | 61–69 | Result: 16× Vios torque | ✓ | 2.237 N·m (yellow) | Vios chip and spec line | ✓ | ✓ | PASS; full result held about 5 s (≥4 s) ✓ |

Story flow: outside → engine → 6 cylinders → turbo → how it works → intercooler → engine brake → outside. **PASS.** No scene opens on an empty stage.

---

## MUST-FIX

| ID | Frame | Where (full-res) | Fix |
|---|---|---|---|
| **M1** | ≈39.2–39.4 s (review3x/h_39.3.png) | Injector tips. Left drop at x≈256, y≈1120; right drops at x≈770 and x≈820, y≈1120 | Make the "1 vs 2 fuel drops" beat readable: (a) briefly freeze or slow to about 0.8 s at TDC with the drops visible; (b) make the drops about 2× larger (≥40 px) in a saturated amber/orange; (c) hide the ghost force arrows until ignition; optionally (d) flash "1 giọt / 2 giọt", or repeat 1× / ≈2× beside the injectors. Only then ignite. |

## SHOULD-FIX

| ID | Frame | Where | Fix |
|---|---|---|---|
| S1 | f_13.8, f_16.8 | number row y≈815; e.g. x≈212 and x≈606 | Only the firing cylinder's number is orange. |
| S2 | 18.0–18.6 s (d_002–d_007) | whole bank | Make the speed-up a visible ramp over about 1.2–1.5 s. |
| S3 | 11.5 s (c_006) | bank | Start the phase on cyl 1 so the order matches the subtitle. |
| S4 | f_18.3 | "ở 1.400 vòng/phút" y≈725 | Raise to ≥30 px. |
| S5 | f_12.3–f_16.8 | y≈580–780 empty | Rebalance: move the bank up or bring the hero in earlier. |
| S6 | f_36.3–f_42.3 | "≈2 bar" x≈430–625, y≈1100–1200 | Keep one hero pair (1× / ≈2×). Demote or remove "≈2 bar". |
| S7 | f_39.3, f_40.8 | arrows inside cylinders | Keep arrows opaque through the power stroke. |
| S8 | f_40.8 | left intake arrow x≈20–90, y≈970 | Shift the pair about 30 px right. |
| S9 | f_49.8 | "gió ngoài trời" x≈620–860, y≈760–790 | Airflow dashes still cross the label (round-2 N3 carry-over). Stop the streaks below y≈810. |
| S10 | f_51.3–f_55.8 | cylinder x≈220–640 | Cylinder still small; x≈640–960 empty (round-2 #2 carry-over). |
| S11 | f_58.8 | "≈260 °C: phanh yếu đi" x≈250–600, y≈900 | About 28 px. Raise to ≥30 px. |
| S12 | f_64.8 | Vios chip x≈122–158, y≈790–820 | Still reads as a legend swatch. Make it a 40 px-long bar on the same baseline as the yellow bar (polish). |

## What works
- The 6-cylinder physics are right in every frame checked: order, 120° spacing, pairs, and TDC ignition. The ×40 pacing (0.57 s per firing) gives the eye time to follow the flame around the bank.
- The comparison's air freeze (35.2–37.4 s) is exactly the 1-second read requested.
- The engine-brake release burst out of the exhaust near TDC (f_54.3) now tells the energy story. The thermometer shows the red state first and then blue, so the payoff ends on blue.
- The bookends and the ending of about 5 s are clean.
