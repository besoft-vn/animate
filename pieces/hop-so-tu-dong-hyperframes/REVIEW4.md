# REVIEW4: Hộp số tự động, technical rebuild (round 4)

What was reviewed: commit `f2d269f` and `renders/final.mp4` (97.6 s, 1080×1920, 30 fps). The yardstick is TECHSPEC.md (sections A, B, C).

My own evidence, all in `/tmp/claude-0/s/842112162524/scratchpad/ataudit2/`:
- full-res frames `f_*.png`;
- frame pairs 1/30 s apart, `p_<t>_1/2.png`, at 31, 42, 50.5, 58.5 and 66 s;
- frame differences `d31.png` and `d58s.png`;
- crops `c*.png`, `k.png` (scene 11, every gear) and `m*.png` (montages);
- my own check script `js/mesh4.cjs`, written for this review rather than reusing the builder's script. It evaluates every mesh **at the real face mid-plane of each gear, with the helical twist applied**, at 3 axial planes per mesh, every 0.073 s through scenes 7–12.

## Verdict: **FIX**

The engineering is now right, and much better than before:
- the gears mesh, with an involute tooth form;
- the 6HP order along the shaft is correct;
- the converter sectors, stator and coil springs are correct;
- plate counts and pack construction are correct;
- the valve body is believable.

Two scenes are still visibly broken, so it cannot ship yet:
- the clutch close-up in scene 8;
- the oil ribbons in every converter shot.

## Builder's claims, checked

| Claim | Result | Evidence |
|---|---|---|
| Mesh phase error ≈ 0 | **Confirmed independently.** | My mesh4.cjs, over 3 planes per face, gives these worst errors (fraction of a pitch): S3–L 4.5e-13, L–R 7.0e-13, L–SH 2.7e-14, SH–S2 7.3e-13, S1–P1 3.9e-13, R1–P1 1.3e-12. All Ravigneaux gears now use one twist plane, `xref = 0.455`, and the front set uses `0.191`. |
| Teeth interleave visually | **Confirmed.** | `z1.png` (42.0 / 42.033 s, 2× zoom): long-pinion teeth sit in the ring's tooth spaces and advance between frames. `c41.png`: short pinions mesh the gold small sun and the beige long pinions; no teeth intersect. Involute flanks and root fillets are visible. |
| Short-pinion offset 43.3°, not 42.0° | **Builder is right; TECHSPEC A3 was wrong.** | acos((30.75² + 25² − 21.25²)/(2·30.75·25)) = acos(1119/1537.5) = **43.297°**. I made an arithmetic slip in TECHSPEC. The code's centre distance between long and short pinion is 21.2500 m. |
| Speeds and directions | **Confirmed.** | At 25 sample times, the long pinion, short pinion and P1 rates match Willis (residual 0.0000) in every gear. Held members (S1, stator at stall, brake-D carrier in 1st, S3 in 2nd and 6th) have zero rate. Frame differences at 31 s (S1 still, ring and pinions moving) and 58.5 s (red carrier and D plates still, pinions spinning on fixed pins) agree. |
| Real 6HP axial order | **Confirmed.** | `GB`: pump 0.12 → front set inside the A drum, 0.180 → A 0.212–0.250 → E 0.259–0.307 → B (0.316–0.354) with C radially outside it → centre support → D 0.375–0.418 → Ravigneaux 0.426–0.486 → output. Scene 11 shows E in the front turret (gear 4 leaders, 69.2 s). |
| Converter 31/29 vanes, 16-blade stator, 8-spring damper, elliptical torus | **Confirmed** in code and on screen. | 16.5 s: stator red while held. 22.5 s: stator grey when freewheeling. Coil springs visible at 16.5 and 22.5 s. |
| Plate counts A5/B5/C5/D6/E7; packs with pressure plate, waved plate, snap ring, L-section piston, return springs | **Confirmed** in code (`GB.cl*.nf`, `pack()`). | Not readable on screen at scene 8 (see M1). |
| Valve body rebuilt | **Confirmed.** | `c81.png`: horizontal solenoids with connectors, spool end plugs and clips, maze channels, TCU. |
| Take: 40× slow, real speed 49.6–51.4 s with 8-sample blur, then 40× slow | **Confirmed.** | Pill reads "chậm 40 lần" at 46, 53.5, 56.5 and 58.5 s, and "tốc độ thật" at 50.0 and 51.0 s. Engine 1,400 / turbine 845 rpm gives ν = 0.60, and the stator stays red (held). Correct per TECHSPEC B5. |

House rules:
- Text ≥ 30 px: OK. The smallest SVG text is 30 px, e.g. the scene-11 legend.
- One object label per scene: OK.
- Text placement: OK. The 4,17 box at 59–61 s sits at x ≈ 110–520, y ≈ 1070–1200.
- Scene 8 breaks the "nothing important low or right" rule (M1).

## MUST

### M1. Scene 8, 34–39.5 s: the clutch close-up is unreadable
`orb([0.229, 0.058, −0.036], 0.25→0.23, …)` puts the camera about 0.27 m from the A pack.

What is on screen (`m8.png`, `c37.png`):
- The brown A drum fills the whole lower half and runs off the bottom edge and past x 1080.
- The plate stack is a small grey-and-brown comb at x ≈ 600–1000, y ≈ 900–1400.
- From 35.7 s the label "ly hợp nhiều đĩa" sits right across the stack.
- The pack's release → apply change is barely visible: gap and piston travel are a few px.
- The green hub and a loose white "comb" (the hub spline seen edge-on) at y 1500–1800 read as unrelated debris.
- This was the one scene meant to show the new pack details (pressure plate, waved plate, return springs, lip seals), and none of them can be read.

Fix:
1. Pull the camera back to show the whole A drum in half-section: the object about 520–600 px wide, centred near x 540, bottom edge above y 1450. For example `orb([0.231, 0, 0], 0.42→0.40, 90, 58, 34, 0.03)` with the cut facing the camera.
2. Put the label to the left of the drum with a leader line, never on the plates.
3. Make apply readable:
   - draw the release gap at ≥ 1.2 mm per gap;
   - colour the frictions brown and the steels bright;
   - show the piston (cyan) moving first, then the stack closing;
   - check with a 35.3 s vs 36.8 s pair that the stack visibly shortens.
4. Hide or shorten the hub spline below the pack, or keep it at the pack's radius, so nothing floats below y 1500.

### M2. Converter scenes, 13–28 s and 45–53 s: oil ribbons leave the torus and draw over solid parts
The 24 ribbons (`P.convFlow`) are not clipped and do not stay inside the cut-away. Examples:
- `c22.png` (22.5 s): yellow arcs loop left of the hub, over the converter cover and across the input shaft.
- `c16.png` (16.5 s): arcs run outside the shell and over the stator hub.
- `m6.png` (50.0 / 51.0 s): a tangle of streaks fills the hub region between pump and turbine, in front of grey parts.

This is the oil-flow look the owner already rejected ("chuyển động chưa khớp"). Now it is lines instead of hexagonal beads.

Fix:
1. Draw ribbons only for the part of each stream inside the removed wedge: test each vertex's θ against `cut(t)` and give the vertices outside the wedge zero alpha or zero width. Ribbons hidden inside the shells add nothing.
2. Keep every vertex strictly between the core and the shell (ρ ∈ [arc + 1 mm, ar − 1 mm]); some paths clearly leave the envelope.
3. Use `depthTest: true` with the shells written to depth first, so nothing draws over the hub or the cover.
4. Check at 16.5, 22.5 and 50.5 s: yellow appears only inside the cut torus sections.

## SHOULD

1. **Scene 11, gear 3, 65.8–67.7 s: three bands look lit.** The A-pack materials include the A drum shell, which encloses E, so the E region (y ≈ 920–990) is tinted cyan between the lit A and B packs (`c669.png`, `k.png` panel 2). Tint only plates, piston and hub in scene 11, not the drum shell that spans E.
2. **Scene 11: packs are small.** Each stack is about 40 px tall. Consider fov 13 or cx/zoom on x 0.18–0.45 so the five packs read as plate stacks, not texture.
3. **Scene 5, 18–23 s: leader.** The "stato" leader ends on the input shaft / stator-hub area (`c22.png`). Aim it at the stator blades in the inner sector of the visible torus section. Also widen the converter cut for scenes 4–5 (default `b = 0.62π` shows the vanes only in a thin edge-on band).
4. **Take ramps, 47.5–49.6 and 51.4–52.8 s: no speed pill.** Show "đang tăng tốc" / "đang chậm lại", or keep the previous pill, so the speed is never unlabelled.
5. **Valve body, 77.5–82.5 s: connector colours.** The connectors are rainbow (blue, yellow, green, red, purple, cyan, grey). Gen 1 M-shift is 1 black, 3 blue, 3 yellow [Sonnax sl.23]. Minor.
6. **Known small items (builder-admitted):**
   - about 3 mm overlap between the input-shaft/E-drum web and the S2 sleeve (not visible in the frames checked);
   - no 0.3·m tooth end chamfer;
   - dense converter vanes in the edge-on views.
7. **TECHSPEC A3 erratum:** dSh = 43.3°, not 42.0°. The code is right; update the spec text when convenient.

## Not regressed
- Scenes 1–3 and 12–14 were not affected by the rebuild.
- Scene 7 (30.5 s): S1 red and held, carrier green, ring orange.
- Scene 9 (41.5 s): the 85-tooth ring stays about 3/4 round; small sun gold, large sun light blue; 3 long + 3 short pinions mesh.
