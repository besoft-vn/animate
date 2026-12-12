# REVIEW1: Điều hoà ô tô (frames review1/x_001–x_059)

VERDICT: FIX

What passes:
- **Name not shown early.** No "điều hoà", "máy lạnh", A/C text or snowflake appears in x_001–x_056. The clutch button (x_019–x_020) is a plain dot. "Packard 1940" (x_017–x_018) is a clue, not the name. "ĐIỀU HOÀ Ô TÔ" first shows in x_057 (84.0 s), after the line starts at 82.76 s. x_056 (82.5 s) already shows "Chúc mừng! / Bạn vừa phát minh ra" 0.26 s before the voice, but without the name. That is OK.
- **Physics order is right.** Compressor → red discharge line → condenser in front of the radiator (x_022). Electric fan sits behind it (x_025). Liquid line → drier on the liquid line (x_033) → pressure switch on the high side (x_038) → expansion valve at the firewall (x_027). Low-pressure light-blue line → evaporator. Pressures ≈15 bar and ≈2 bar (x_028) are plausible. Filter is upstream of the blower (x_045). Heater core and blend door come after the evaporator (x_049). Drain runs from the evaporator box to a drip and puddle under the car (x_052–x_053).
- **Layout rules pass.** Titles are about 64 px with exactly one subtitle in every scene. Nothing important sits below y 1500. No text sits at x > 888. Earlier parts dim to about 35 % when a new part arrives.

## MUST-FIX

1. **The belt wraps around the front-wheel hub, so the wheel looks like it drives the compressor.** Frames x_015–x_023 and x_037–x_038. The crankshaft pulley is drawn exactly on the front-wheel centre, and the belt loops over the tyre. The line says "động cơ kéo" (the engine drives it), but a viewer sees the wheel drive it. In x_018 the "dây đai" leader also ends inside the wheel.
   **Fix:** Move the engine block and crank pulley up into the engine bay, above the wheel arch (about y 900–1050 at full res). Keep the belt and compressor clear of the wheel. Alternatively, fade the wheel to about 15 % in every engine-bay scene.

2. **The liquid line and the drier sit on top of the front wheel.** Frames x_026–x_033 and x_037–x_041. The yellow liquid line runs along the sill and climbs straight up through the wheel and tyre. In x_033 the receiver-drier sits on the tyre. It reads as a pipe through the wheel, and the new part (the drier) is hard to separate from the wheel.
   **Fix:** Route the liquid line from the condenser bottom, up the inner fender, and along the top of the engine bay to the valve. Put the drier in clear engine-bay space above the arch (for example at x ≈ 560, y ≈ 900).

3. **Labels and numbers collide with the hood, cowl and windshield lines.** The camera keeps putting the cowl and hood line at about y 760–800 full res, which is exactly the row where the labels sit.
   - x_012–x_013: "≈ 0 °C / môi chất sôi trong dàn" sits over the cowl vent grille and the hood line. It is also far from the evaporator it describes.
   - x_019–x_020: the "ĐÓNG" / "NHẢ" chip is cut by the hood line, and the hook on "Ả" is clipped.
   - x_021–x_023: "hơi sau máy nén" sits on the hood outline.
   - x_031: the "axít" chip covers the expansion valve itself, and "băng" sits on the cowl line.
   - x_032: "bình lọc ga" sits on the cowl line.
   - x_035: "băng" sits on the vent grille, and the A-pillar line runs through "≈ 3 °C".
   - x_045–x_046: "lọc gió" sits on the vent grille.
   - x_049: "két sưởi" sits on the windshield line.
   - x_052–x_053: "ống xả nước" sits on the dash and windshield line. Its blue colour on navy is hard to read, and its leader runs vertically through the evaporator core.

   **Fix:** Put labels in the empty sky band (y ≈ 600–720 full res) or below the part, never on an outline. Give every label and chip an opaque dark pill, matching the safe-zone rule's dark band. In x_031 put "axít" beside the valve, not over it. In x_052 start the drain-hose leader from below the box (for example a label at the floor, right of the hose) and make the text white.

4. **The dust scene has no clear focal point, and "khói xe" (exhaust smoke) is never shown.** Frames x_039–x_041 (57.5–61.3 s). For the first 3 s the dust is a few 2–3 px dots, which are invisible on a phone. The "bụi" and "phấn hoa" chips only appear in x_041. Smoke is spoken at 60.7 s but never drawn.
   **Fix:** Make the particles 10–16 px (full res) and add a few grey smoke puffs from the car ahead. Show the particles entering the cowl intake within 1 s of 57.5 s. One chip is enough. If two are kept, each should appear on its word.

5. **The mould itself is barely visible.** Frame x_043 (63.0 s, mid-line). The "mùi mốc" label is still a faint grey ghost sitting on the windshield. The mould on the evaporator is a few tiny green dots. Only the green smell squiggles at the vents read.
   **Fix:** Show visible green or brown patches on the evaporator fins and a solid "mùi mốc" label within 1 s of "mốc" (about 63.0 s). Place the label off the windshield line.

6. **The reveal is held for less than 4 s.** Frames x_057–x_059. "ĐIỀU HOÀ Ô TÔ" is not yet visible at 82.5 s and appears with a fresh confetti burst at 84.0 s. The video ends at 87.33 s, so the name is readable for about 3.3–3.8 s.
   **Fix:** Show the name on "Chúc mừng" (≥ 82.8 s, never earlier) or extend the tail by at least 1.5 s, so it holds for at least 4 s, ideally 5 s.

## NICE-TO-HAVE

- **x_006–x_007 (window):** The window looks lowered, but nothing shows hot air coming in. Add 3–4 orange arrows flowing in through the window gap and a thermometer tick upwards.
- **x_005:** The dashed "?" box and its "?" are tiny. Scale them up or drop them.
- **x_016–x_018 (belt):** "Muốn tắt phải tháo dây đai" is not acted out. Show a hand or arrow pulling the belt off, or a red ✕ on the belt.
- **x_037:** "Áp quá cao" is spoken (53.5–54.4 s), but only the "mất ga" gauge state is visible in the sampled frame. Make sure the high-pressure needle-in-red state is shown for ≥ 1 s first. Anchor the floating "ngắt" chip to the compressor clutch with a leader.
- **x_044–x_046:** The glovebox is drawn inside the HVAC box, over the blower, which adds clutter. Draw it on the cabin side, at the right of and in front of the box, more transparent. The "12 tháng" chip is fine.
- **x_054:** The driver is still frowning at 79.5 s while the "gió mát" line plays. Switch to a smile on the scene cut.
- **x_055–x_059:** The full-system view is small. The parts are fine as a recap, but the end card could zoom the car in slightly, or enlarge "ĐIỀU HOÀ Ô TÔ" to about 110 px. Keep confetti off the driver's face (x_059).
- **"chậm lại" chip:** It stays on through the real-time full-system scene (x_055). Drop it there, or use "minh hoạ".
- **x_012:** Move "≈ 0 °C" next to the evaporator, to the right of the core inside the dark box area. The house rule is that a number sits beside what it describes.
