# REVIEW5: Hộp số tự động (round 5)

What was reviewed: commit `61b42ee` and a fresh 3-segment render, `renders/final.mp4` (97.6 s, 1080×1920, 30 fps).

My own evidence, all in `/tmp/claude-0/s/842112162524/scratchpad/ataudit3/`:
- `grid.png`: one frame every 2 s for the whole film;
- `s8.png`, `s8z.png`: scene 8 at 35.3 s and 36.8 s;
- `conv.png`: 16.5, 22.5, 50.5 and 25.5 s;
- `seams.png`: 44.967/45.0 and 60.967/61.0 s;
- `s11.png`: gears 3 and 4, and the valve body;
- `z42.png`: a 42.0/42.033 s mesh pair at 2× zoom.

## Verdict: **SHIP**

Both REVIEW4 MUSTs are fixed, the meshing still holds, and the full re-render shows no regression.

## REVIEW4 MUSTs

| MUST | Status | Evidence |
|---|---|---|
| M1: scene 8 unreadable | **Fixed** | 35.3 → 36.8 s: the A pack is shown in profile, about 400 px wide, with the shaft at y ≈ 1360–1500. Brown frictions alternate with lugged steels. The stack visibly closes, and the piston follows it, with the return-spring gap opening behind it. The label sits top-left at about (120, 640), and its leader ends on the stack without covering it. The subtitle declares "khe hở vẽ to". |
| M2: oil ribbons outside the torus | **Fixed** | At 16.5, 22.5 and 50.5 s the ribbons are confined to the two cut torus sections, looping round the core between core and shell. Nothing draws over the hub, cover or shaft. They fade out during lock-up (25.5 s). |

## REVIEW4 SHOULDs
- Scene 11 glow, gear 3 (66.9 s): only A (top) and B (third band) light up; the E band between them is grey. Gear 4 (69.2 s) lights A and E. Fov 12.5 makes the packs larger. **Done.**
- Scene 5 "stato" leader: it now ends on the stator blades in the inner torus sector (22.5 s). The cut is wider in scenes 4–6. **Done.**
- Take ramps: the pills read "đang tăng tốc" (48 s) and "đang chậm lại" (52 s). **Done.**
- Solenoid connectors: blue, yellow and black, no rainbow (81 s). **Done.**

## Regression checks
- **Meshing:** I re-ran my own `ataudit2/js/mesh4.cjs` against HEAD.
  - Worst errors, as a fraction of a tooth: S3–L 4.5e-13, L–R 7.0e-13, L–SH 2.7e-14, SH–S2 7.3e-13, S1–P1 3.9e-13, R1–P1 1.3e-12.
  - `at-time.js` kinematics are unchanged since f2d269f; only the camera and cut-away changed.
  - `z42.png`: long-pinion teeth sit in the ring's tooth spaces and advance between frames.
- **Seams:**
  - 44.967 and 45.0 s are visually identical.
  - 60.967 and 61.0 s are visually identical.
  - Both fall inside the existing scene-boundary dim, so no jump is visible.
- **2-second pass (`grid.png`):** every scene is present in order, titles and pills are consistent, the scene-11 gear sequence runs Số 1…6 and Lùi with the right chips, scene 13 runs D1…D6, and the end card has its 3 ticks.
  - The dark frames at 18, 28 and 34 s are the usual scene-change dims.
- **Audio:** −14.8 LUFS integrated, LRA 6.7 LU, no silence ≥ 1 s at −40 dB.

## SHOULD (optional polish, none blocking)
1. **Scene 8 (34–39.5 s):** there is no section capping, so the drum and hub show hollow faces. During the hub catch-up (from about 36 s) the S2 hub turns into a large flat green block that dominates the lower stack. Capping the cut faces in a darker tone, or tinting only the hub's spline ring, would read cleaner.
2. **Converter ribbons (13–28 s, 45–53 s):** they read as short loops round the core rather than one continuous circulation. Longer streak length (LEN ≈ 2π) would sell the flow better.
3. **Scene 11 (61–77.5 s):** the output flange reaches y ≈ 1550–1580. It is not an important element, but lifting the framing 40 px would keep everything above 1500.
4. **Carried over:** about 3 mm overlap at the S2 sleeve (not visible), no tooth-end chamfer.
5. **TECHSPEC A3 erratum** (from REVIEW4): dSh = 43.3°.
