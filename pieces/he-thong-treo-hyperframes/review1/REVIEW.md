# Independent visual review 1: "Các hệ thống treo phổ biến" (renders/final.mp4, 57 s)

## Method

I looked at all 38 frames in `review1/`. I also pulled about 45 full-res frames from `renders/final.mp4`:
- the pothole pass at real speed, 0.6–3.8 s
- the end of each scene
- the bump peaks in the rigid-axle and torsion-beam scenes
- MacPherson steering, 33–39.8 s
- the roll comparison, 39.8–45 s
- the ending, 50.6–56.9 s

I checked against HYPERFRAMES.md §1–3 and research.md. I did not read any code.

## Verdict

The structure is good. There are 7 scenes, each 7–9 s long, and each has one sentence as its title. Each scene has one hero number, labels about 30–34 px, and the inactive parts dimmed. Text stays inside the safe area. Speed tags are on every scene.

The video now covers four types:
- cầu cứng + nhíp lá
- dầm xoắn
- MacPherson
- tay đòn kép (with đa liên kết as a sub-line)

The weak points are in the two type drawings that matter most for "các hệ thống treo phổ biến":
- **Rigid axle (17–24.5 s):** the axle tilts the wrong way, and the bumped wheel sinks into the bump and the road.
- **Torsion beam (25–31.8 s):** it is not recognisable. The trailing arms are ghosted, the beam sits on the hub line, the wheels pass through the bump blocks, and the title idea ("rẻ, gọn") is not shown.

Two more gaps:
- The **family split** (phụ thuộc / bán phụ thuộc / độc lập) is never stated except "Phụ thuộc" in scene 3.
- The **ending** shows labels but no visible result.

### Per-scene 1-second test (title covered)

| # | Time | Title | Eye lands on | Right thing? | Competing elements | Title shown by the visual? |
|---|---|---|---|---|---|---|
| 1 | 0–7.5 s | Xe qua ổ gà, sao người không bị xóc? | real speed: whole car (pothole is a thin red line, barely visible); slow-mo: front wheel, white wheel trace dipping under a flat green body line, yellow "0,05 s" | Yes in slow-mo | 2 labels + 1 number: fine | Yes, it poses the question well. "0,05 s" has no speed context (S-7) |
| 2 | 8–16.8 s | Lò xo đỡ, giảm chấn dập dao động | the trace: grey "nhún mãi" vs green "≈1 lần nảy" | Yes | trace + 2 labels + number. "Dầu qua lỗ nhỏ" is crossed by the fender line (S-6) | Yes |
| 3 | 17–24.5 s | Phụ thuộc: một bánh xóc, cả cầu nghiêng | red "≈3°" and red lean line on the right wheel | Yes, but the physics is inverted | 2 labels + number | **Wrong.** The axle tilts as if the *right* wheel rose, while the bump is under the left (M-1) |
| 4 | 25–31.8 s | Dầm xoắn: rẻ, gọn cho xe nhỏ | glowing yellow beam, "xoắn ≈8°" | Partly. It reads as "a bar between two wheels", which looks like a rigid axle | label + number + 2 bump blocks | **No.** Nothing shows "rẻ, gọn". The twist itself is hard to see (M-2) |
| 5 | 32–39.8 s | MacPherson: giảm chấn làm luôn trụ lái | strut with the rotation arrow, wheel steering about the strut | Yes, recognisable: strut + lower A-arm | 2 labels + number + arrow | Yes for "trụ lái". The hero "≈300 kg" is about load, not steering (S-5) |
| 6 | 40–48.5 s | Tay đòn kép: bánh luôn đứng thẳng | red "≈3°" on a **MacPherson** (40.6–43.5 s), then green "≈0°" on the double wishbone | Mixed. For 3 s the eye is on a MacPherson under a "Tay đòn kép" title | 2 labels + number + yellow arrow | Mostly. "luôn" overclaims, and the cause of roll is not shown (S-2, S-3) |
| 7 | 49–57 s | Bánh nảy, thân yên → người không bị xóc | two cars and four coloured labels | Readable as a recap. No result is visible | title + tagline + 2 names + 4 labels (≈10 text items) | Partly. Nothing bounces visibly; "thân yên" is asserted, not shown (M-4) |

### Story chain

The hook question (scene 1) is answered by the ending title. That loop works. Scene 2 explains the mechanism (spring + damper), and scenes 3–6 walk through the types.

What is missing for a video about **types**:
- The viewer never sees the classification: **phụ thuộc** (cầu cứng), **bán phụ thuộc** (dầm xoắn), **độc lập** (MacPherson, tay đòn kép, đa liên kết).
- The ending does not group the four types that way.

### Facts and numbers

Checked against research.md:

| On screen | Research | Status |
|---|---|---|
| **0,05 s / 40 cm** | 30 km/h [C] | ✔ but the speed is not shown. The slow-mo is about ×8 by the pothole's on-screen speed, close enough to the "×10" tag |
| **≈1 lần nảy** | ζ ≈ 0,3 [C] | ✔ |
| **≈3°** rigid axle | [C] on assumed track width | ✔ |
| **≈300 kg mỗi trụ đỡ (Vios)** | [C/E] | ✔ with ≈ |
| "sau Vios, Accent, Morning" | [V] | ✔ |
| "đa liên kết (sau Civic)" | [V, search-reported] | ✔ |

Not in research (S-4):
- **xoắn ≈8°**
- **≈3° bánh nghiêng theo thân** for a MacPherson in roll (research's 3° is the rigid-axle tilt)
- **≈0°** in roll (research gives ≈0 only for a **one-wheel bump**)

Speed tags look sensible: làm chậm ×10, tốc độ thật, làm chậm ×5.

No textbook names appear. The topic kicker "HỆ THỐNG TREO" is present.

Vietnamese terms are correct: hệ thống treo phụ thuộc, cầu cứng, nhíp lá, dầm xoắn, giảm chấn, càng trên/dưới, tay đòn kép.

### Safe area and text size

All text is between y ≈ 300 and 1230 and between x 120 and 880. Below y 840, the widest labels end at x ≈ 760: "Dầu qua lỗ nhỏ", "≈1 lần nảy" and "Tay đòn kép". That is right on the limit.

Smallest text:
- speed tag and "bánh qua ổ gà 40 cm": about 30 px (borderline)
- labels: about 32–34 px

Titles are about 64–70 px.

---

## MUST-FIX

1. **Rigid axle tilts the wrong way, and the bumped wheel sinks through the bump (17.5–24.5 s; clearest at 19.0–19.5 s).**
   - The yellow bump is under the **left** wheel. But the left hub is lower than the right one (full-res 19.5 s: left hub y ≈ 1643, right ≈ 1612). The frame rail is also higher on the right.
   - The left tyre's bottom goes about 40 px **below the road line** and through the bump.
   - The whole picture reads as if the right wheel rose. The red "≈3°" lean on the right wheel matches that wrong tilt.
   - Fix: lift the left wheel so its contact point sits on top of the bump. Then the axle rotates about the right contact patch: left end up by the bump height, both wheels perpendicular to the axle, right wheel top leaning **outward**, and the frame rocking with it. Keep the red lean line on the right wheel.

2. **The torsion beam is not recognisable, and its title is not shown (25–31.8 s).**
   - The trailing arms are dimmed to ghosts. The cross-beam runs straight between the spring seats, on the hub line, so the picture reads as a rigid axle with coil springs.
   - At 27.2 s and 30.5 s the tyres pass **through** the bump blocks instead of riding up onto them. The bumped wheel barely rises.
   - "Xoắn" is not visible. Apart from the glow, the beam looks the same at 27 s and 30 s.
   - The title "rẻ, gọn cho xe nhỏ" (cheap, compact, for small cars) is an idea the visual never shows.
   - Fix (geometry): draw the H shape at full brightness. Two trailing arms run **forward** from the hubs to pivots on the body. The beam joins the arms **forward of the hub line**. Put the springs on the arms behind the beam.
   - Fix (motion): put the wheel on top of the block, so one arm swings up and the other stays.
   - Fix (twist): put a stripe or a row of ticks along the beam that visibly turns into a helix during the bump. That is the twist.
   - Fix (title): match the motion, e.g. **"Dầm xoắn: một bánh xóc, dầm vặn xoắn"**, or **"Bán phụ thuộc: dầm xoắn"**. Keep "sau Vios, Accent, Morning".

3. **The video never states the families of suspension types (all scenes; ending 49–57 s).** The user asked for the common TYPES.
   - Only scene 3 says "Phụ thuộc". "Độc lập" never appears, and dầm xoắn is not called "bán phụ thuộc".
   - So the viewer gets four names but no framework.
   - Fix: put the family into the titles or kickers:
     - scene 3 "Phụ thuộc: …" (already there)
     - scene 4 "Bán phụ thuộc: dầm xoắn …"
     - scene 5 "Độc lập – MacPherson: …"
     - scene 6 "Độc lập – tay đòn kép: …"
   - Fix: in the ending, colour-code the labels by family, e.g. red/orange = phụ thuộc, yellow = bán phụ thuộc, mint = độc lập. Add one small legend line ≥ 30 px: "Phụ thuộc · Bán phụ thuộc · Độc lập".

4. **The ending shows no result (49–57 s).** The house rule is that the ending shows purpose and **result**. The title says "Bánh nảy, thân yên", but:
   - the pothole is a thin red line;
   - no wheel visibly moves;
   - there is no body reference line like in scene 1.
   - Leaders end on wheel hubs, not on parts. "Nhíp lá" points at the hub instead of the leaf arc. "Dầm xoắn" points at the wheel top instead of the yellow arm.
   - The front of both cars shows the same tiny squiggle, so MacPherson and tay đòn kép cannot be told apart.
   - Fix: run both cars over one visible bump (≥ 30 px tall, so it does not read as a hole) at real speed. Show the wheel rising and the dashed green body line staying flat, reusing the scene 1 grammar. A cup of water on the dash that barely ripples would also work.
   - Fix: retarget the leaders to the leaf arc, the trailing-arm stub, the strut, and the arms.

## SHOULD-FIX

1. **"Nhíp lá" cannot be read end-on (19–24.5 s).**
   - In the rear view the leaf pack is a tiny stack under a vertical rod. The leader ends on the rod, which looks like a damper or shackle, not on the leaves.
   - Fix: point the leader at the stack and make it wider (≥ 60 px) with clearly layered leaves. Better: open the scene with a 1.5 s side view of the leaf arc (as in the ending), then turn to the rear view.
   - Fix: add the sub-line "sau Ranger, Hilux" so it matches the dầm xoắn scene.

2. **Scene 6 title vs visual (40–48.5 s).**
   - For 40.6–43.5 s the stage shows a labelled **MacPherson** with a red ≈3°, under the title "Tay đòn kép: …".
   - "luôn đứng thẳng" overclaims. Research says it stays *gần như* upright, and that is for a one-wheel bump.
   - The yellow arrow that causes the roll sits on the lower hatched block, and nothing says "vào cua", so the roll has no visible cause.
   - Fix: title **"Vào cua: MacPherson nghiêng, tay đòn kép gần thẳng"** (2 lines), or keep the title and show the MacPherson as a dimmed ghost behind the wishbone.
   - Fix: put the yellow lateral-force arrow on the body block, with a small "vào cua" tag.

3. **Double wishbone geometry is hard to read (43.5–48.5 s).**
   - The coilover runs straight over the short upper arm, so "Càng trên" seems to point at the spring.
   - The upper arm's inner pivot sits on a small dark block floating apart from the body.
   - The upright leans a few degrees while the wheel is labelled ≈0°.
   - Fix: move the coilover inboard of the upper arm, or behind it at 35 % opacity. Connect the upper pivot to the body block. Keep the upright parallel to the green line.
   - The short upper / long lower arm proportion is correct; keep it.

4. **Numbers not in research (25–31.8 s and 40–48.5 s).**
   - **"xoắn ≈8°"** has no source. A geometric estimate is plausible: atan(80 mm / ≈ 450 mm arm) ≈ 10°.
   - The MacPherson **≈3°** in roll and the double wishbone **≈0°** in roll are not in research. Research has 3° only for the rigid axle and ≈0 only for a one-wheel bump.
   - Fix: add [C]/[E] lines with the working to research.md. Or switch scene 6 to a one-wheel bump, which research supports, and drop the 8°.

5. **MacPherson hero number and leader (32–39.8 s).**
   - "≈300 kg mỗi trụ đỡ" is about load, while the title is about steering. That makes two ideas in one scene.
   - From about 36.5 to 38.5 s the steered tyre covers the arm, and the "Càng dưới" leader ends on the tyre.
   - Fix: drop the 300 kg, or show it only with the yellow arrow during the first 2 s and then fade it. Make the steering the hero, e.g. with a small angle arc.
   - Fix: re-anchor the "Càng dưới" leader to the visible inner part of the arm while the wheel is turned.

6. **Overlaps in scene 2 (14.5–16.8 s).**
   - The fender/arch line runs through "Dầu qua lỗ nhỏ".
   - "rồi dừng hẳn" sits right above that label.
   - The "Giảm chấn" and "Lò xo" leaders cross the hatched body block.
   - The trace has no subject label.
   - Fix: move "Dầu qua lỗ nhỏ" left, under the body block, clear of the arch. Put the hero number above the trace's right end. Route the leaders around the block. Add "thân xe" at the trace's y-axis.

7. **The scene 1 number has no context (6–7.5 s).** "0,05 s — bánh qua ổ gà 40 cm" depends on speed.
   - Fix: **"0,05 s"** with the sub-line "ổ gà 40 cm, 30 km/h".
   - Also, at real speed (1.2–1.8 s) the pothole is a ~40 px red line and nothing visibly happens. Show one visible wheel dip at real speed before the slow-mo replay.

8. **Readability of the summary scene (50.6–57 s).** On screen at once:
   - kicker, speed tag
   - 2-line title, tagline
   - "Vios", "Ranger"
   - 4 labels, with Ranger leaders about 400 px long

   It stays readable because it only recaps terms already seen and nothing else moves. But it is at the limit, and the second pair appears only about 0.3 s after the first.
   - Fix: reveal Vios (title + 2 labels), then about 1.5 s later Ranger, then the tagline last. Shorten the Ranger leaders by placing the labels just above the wheel arches (y ≈ 1380, still inside the safe area). Colour the labels by family as in M-3.
   - The Ranger is cropped at the left edge (bed cut off). Zoom out about 8 % so the whole truck shows.

9. **Colour meaning drifts.**
   - Yellow is meant for force. It is correct on the arrows in scenes 5 and 6.
   - But yellow is also used for: "0,05 s", the dầm xoắn glow, the bump outlines, "xoắn ≈8°", and the "Dầm xoắn" label in the ending.
   - Fix: use a neutral highlight (white or cyan) for the spotlight glow and the time number. Keep yellow for force and the bump contact force.

## NICE

1. **Continuity in scene 1.** At real speed the wheels have turbine-style discs; after the zoom (from 2.8 s) they are 5-spoke. The city background also switches to the grid at about 3 s. Pick one wheel design and cross-fade the background.
2. **Empty-stage gaps.** At about 40.0 and 49.0 s the title sits on an empty stage for about 1 s (also about 0.5 s at 8.5 and 17.5 s). Start the drawing about 0.3 s after the title.
3. **Ending posts.** The background guardrail posts show under the car bodies between the wheels, so the cars look as if they are on jack stands. Move the posts behind the road line, or dim them more.
4. **Rigid-axle frame rail.** The chassis box spans over the tops of the tyres. In a rear view, the rails sit inboard of the wheels; narrow the box to between the springs.
5. **Đa liên kết.** It appears only as a sub-line ("đa liên kết (sau Civic): tương tự") and is never drawn. That is fine as an aside. Or drop it to keep one idea per scene.
6. **MacPherson scene.** The long dark bar leaving the hub to the lower left (drive shaft or tie rod) is unlabelled but fairly bright. Dim it to 35 %. If it is the tie rod, it could instead be the highlighted part during steering.
7. **Scene 2 trace.** The trace has a flat bottom at the first dip (8.8–9.5 s and 13.5–14 s), which looks like the suspension bottoming out. Use a smooth dip.
