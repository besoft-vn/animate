# REVIEW1: independent review of renders/final.mp4 (27/12/2026)

**Verdict: FIX.** One must-fix, a framing problem in scene 8. No reversed motion, wrong number or unreadable text was found.

## Must-fix

1. **50.5–55.0 s, scene 8 "Tự nuôi chính nó / Tua-bin sau nối thẳng với quạt": the fan leaves the frame.**
   - Visible: when the shaft lights up (50.8 s) only the rear part of the fan is in frame, cut by the left edge. The camera keeps drifting right. By 53 s only slivers of blade are left at x < 50, and at 54.5 s there is no fan at all. The blue shaft appears to end at the booster drum, so the picture shows "rear turbine drives this blue drum" while the text says "fan". This is the scene's only idea.
   - Fix: keep the fan and the rear turbine both in frame from 50.5 s to the cut. Pull back or aim further forward (`SHOT[8]` in `pl-time.js`: the target x goes 1.30 → 1.55, i.e. away from the fan), and drift toward the fan or not at all. Re-check that the "tua-bin sau" leader still lands on the turbine. Only 48.5–55 s changes.

## Optional (recommended first)

1. **70.9–72.0 s, flames and gas particles turn lime green** around y 450–650, where they pass behind the dark title band (clearest at 71.3 s, near x 950 and x 110). Kerosene flame should not look green, and orange means hot gas in this film. Fix: make the flame/particle colour more orange where it sits under the band, or limit the additive yellow.
2. **22.5–29.5 s, "Khí bị ép vào khe hẹp dần"**: the passage does narrow, but the narrowing is not what raises the pressure; the rotating blades do the work and the stators turn speed into pressure. Suggested sub-line: "Nhiều hàng cánh quay ép khí lại". Also, ≈ 30 is the whole engine's ratio (fan + booster + high-pressure compressor), while the label points only at the high-pressure drum. "áp suất tăng (cả động cơ)" would be exact.
3. **61.7–65.7 s, "Bay theo luồng khí"**: the camera moves at 1.3–1.9 m/s while the drawn air moves at ≈ 0.12 m/s (calculated from `pl-time.js`), so the viewer flies through nearly still specks that come toward the lens. The air does move into the engine, so this is not a reversal, but it does not read as riding with the air. The same happens briefly at 77.1–77.6 s, where the camera overtakes the exhaust by up to ≈ 1.3 m/s, mostly hidden by the fast pan. Fix: raise `flow` in these two stretches above the camera speed.
4. **57.4–61.5 s and end card, "≈ 80 % lực đẩy"**: research.md gives this for a standing engine on the ground; the share is different in cruise, and the end card shows the aircraft flying. Adding "lúc cất cánh" would make it exact.
5. **48.5–55 s, title "Tự nuôi chính nó"** fits scene 7 (turbine drives compressor) better than turbine → fan. "Khí nóng quay quạt" would say what is shown.
6. **85–90.5 s, "Mô hình chung, số ≈"** is cryptic. "Mô hình chung, số gần đúng" reads better.
7. **45–48 s**: a grey-blue bar lies diagonally across the lower combustor exit (about x 745, y 1270). It is probably a cut turbine guide vane, but it looks like a stray part. Match its colour to the other vanes or hide it.
8. **70–71.5 s**: small blue-grey notches at the leading edge of each compressor blade tip (the tip cap does not close). Visible on a paused frame only.
9. **0–9 s**: the wheel hubs are plain discs, so no rolling is visible. Not wrong at this speed (a blur is expected), but the sub-line is about the wheels.

## The three places asked about

- **55–56.4 s, cowl door:** clean. It swings on the top hinge, no part passes through the core, fuel ring or nacelle, no pop, and it meets the front ring with a thin seam at ≈ 56.35 s.
- **49–50 s, rear turbine:** a smooth fade over about 1 s, no pop or sorting flicker. It is see-through against the exhaust cone at 49.1–49.4 s, which reads as a normal fade.
- **9–14 s, balloon:** correct. Clip off at 11.2 s with its snap, air to the right, balloon to the left, shrinking. 9–11 s is calm but not frozen (slow push-in).

## Checked and good

- **Direction:** seen from the front the fan turns counter-clockwise (= clockwise from behind, as in research.md) in scenes 1, 3, 9 and the flight. Compressor, turbine and shaft marks all move the same way in consecutive frames. Full-speed fan streaks also drift the right way. Runway stripes and lights, buildings, fields and clouds move toward the tail; the aircraft moves nose first.
- **Blades:** fan and compressor leading edges lead in the direction of rotation; turbine blades are curved the opposite way and are pushed the right way by the gas. The builder's `tools/simcheck.mjs` also passes on the built meshes.
- **Layout:** fan → booster / bypass vanes → high-pressure compressor (9 rotor rows with stators between) → annular combustor with fuel nozzles → 1-stage high-pressure turbine → 4-stage low-pressure turbine → struts → nozzle and cone. The outer shaft links high-pressure turbine and compressor, the inner shaft links low-pressure turbine, booster and fan.
- **Flight 61.5–90.5 s:** no cut, pop or clipping found. The largest frame change (68.37 s) is a fast pan past a booster blade and is continuous.
- **Numbers:** 24 blades, 1,55 m, ≈ 30, ≈ 1.400 °C, 5 of 6 parts, ≈ 80 % and ≈ 70 tấn agree with research.md. "≈ 70 tấn" is labelled there as an estimate for a typical flight; it is plausible against a 79 t maximum.
- **Text:** spelling correct, "tua-bin" throughout, ≥ 30 px, inside the safe area.
- **Technical:** 90.5 s, −15.1 LUFS, true peak −1.1 dBFS, no silence at −40 dB, stillcheck PASS, no single-frame flash (only the short dips to dark at cuts), end card 5.5 s (all lines readable ≈ 4.3 s). upload.mp4 and phone-720.mp4 have the same 2715 frames.

## Could not verify

- I cannot hear the sound. I checked levels and onsets only: the clip snap (11.2 s) and ignition (31.8 s) line up, and level peaks match the docking moments. Whether the effects sound natural or the music fits needs a person to listen.
- I did not open the source PDFs; numbers were checked against research.md and general knowledge.
- Motion was judged from frame strips, not real-time playback. Not every frame of the film was viewed at full size.
- upload.mp4 and phone-720.mp4 were checked for size, length and frame count, not watched.
- Exact blade counts of the inner rows were not counted on screen.
