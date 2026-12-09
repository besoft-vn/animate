# Independent visual review 2: "Các hệ thống treo phổ biến" (renders/final.mp4, 57 s)

## Method

I looked at all 38 frames in `review2/`. I also pulled about 75 extra full-res frames from `renders/final.mp4`:
- the real-speed pass, 0.3–3.4 s
- the rigid axle, 16.6–24.0 s: side-view opener, bump peak, return
- the torsion beam, 24.6–31.8 s: every 0.4–0.8 s, plus zooms on the twist flags and both bump blocks
- MacPherson, 32.2–39.5 s
- the double-wishbone → MacPherson switch, 40.4–48.9 s
- the ending, 49.4–55.4 s, every 0.4 s

I checked these against review 1, research.md (§3, §3b, §5) and HYPERFRAMES.md §1b. I did not read any code.

I measured the smallest text in pixels. The sub-lines ("ổ gà 40 cm, 30 km/h", "(minh hoạ)" captions) and the channel kicker have a digit or cap height of about 23 px, which means a font size of about 31 px. That passes.

## Verdict

This round is a clear improvement, and every MUST-FIX from round 1 is addressed:
- **Rigid axle:** it now tilts the right way. The bumped wheel sits on the bump, and the red lean is on the far wheel, leaning outward.
- **Torsion beam:** it is now a recognisable H. The trailing arms go forward to the bushes, the beam joins them between hub and bush, and the twist flags fan out.
- **Families:** they are on screen as kickers (PHỤ THUỘC / BÁN PHỤ THUỘC / ĐỘC LẬP). The ending labels carry the same colour and family word.
- **Ending:** it now shows a result. A visible pothole, the white wheel trace dips, and the green body line stays flat.

What is left is mostly about timing and clutter:
- the MacPherson comparison in scene 6 is on screen for only about 1.5 s
- two red numbers stay on screen after the lean they describe has gone
- the torsion-beam frame is busy (8 bright flags, a label pierced by a flag, a leader running across a tyre)
- the wheel and bump block look like they pass through each other in the torsion scene

## Round-1 verification

| R1 item | Status | Evidence (round 2) |
|---|---|---|
| M-1 Rigid axle tilts wrong way; tyre sinks into bump | **Fixed** | 19.2–22.5 s: the left tyre sits on top of the grey bump. The axle is higher on the left. Both wheels stay perpendicular to the axle. The red line on the right wheel leans top-outward against a dashed vertical. The frame rocks with the axle. |
| M-2 Torsion beam not recognisable, title not shown | **Fixed (minor leftovers)** | The H shape is now at full brightness. The arms run forward to the bushes and the beam joins them ahead of the hub. The springs sit on the arms. The bumped wheel rises onto the block while the other stays down (27.0 s). The flags fan out: the leftmost about 10°, then graded to 0° (27.8 s). The title is now "Dầm xoắn: một bánh lên, dầm vặn xoắn". Leftovers are in S-3, S-4 and S-5. |
| M-3 Families never stated | **Fixed** | Kickers: PHỤ THUỘC (purple), BÁN PHỤ THUỘC (teal), ĐỘC LẬP (pink). The ending labels repeat the colour plus the family word ("bán phụ thuộc", "độc lập", "phụ thuộc"). Đa liên kết is gone, as decided. |
| M-4 Ending shows no result | **Fixed / partly** | There is now a red pothole outline under each car at real speed. The white wheel trace dips while the green body line stays flat. The leaders now go to parts: the strut, the twist-beam stub, the leaf arc and the coil. Still weak: the wheel dip is only about 20 px at real speed. In side view the Ranger's tay đòn kép (coil plus two white stubs) looks almost the same as the Vios MacPherson (see N-6). |
| S-1 Nhíp lá unreadable end-on | **Fixed** | A side view of the leaf arc runs 16.5–17.5 s, then morphs into the rear view. The leader goes to the leaf stack. The sub-line "sau Ranger, Hilux" is there. |
| S-2 Scene 6 title vs visual; "luôn" overclaim; no cause for roll | **Fixed, but see M-1** | The title is now "Vào cua: tay đòn kép giữ bánh gần thẳng". The yellow arrow sits on the body box, with the label "lực ly tâm khi vào cua". The double wishbone comes first. The MacPherson only appears at the end, and that part is now too short (M-1). |
| S-3 Double wishbone hard to read | **Mostly fixed** | The upper arm's inner pivot is on a bracket that hangs from the body. The upright and tyre stay parallel to the green vertical through the roll (43–44.5 s). The coil is dimmed behind the arms, but it still visibly crosses the upper arm. It is dark grey here and light blue in every other scene (N-4). |
| S-4 Numbers not in research | **Fixed** | research.md §3b now covers 10° (asin 80/470), +3,06° and −0,04°, and 25°. On screen they show with ≈ and "(minh hoạ)" on the 10° and 25° captions. The ≈0° and ≈3° captions in scene 6 do not say "minh hoạ" (N-8). |
| S-5 MacPherson hero is load, not steering; "Càng dưới" leader on tyre | **Fixed** | The hero is "xoay ≈25°, cả trụ xoay theo bánh (minh hoạ)", with a white rotation arrow around the strut. The "Càng dưới" leader ends on the visible inner arm at 37.0 and 38.5 s. |
| S-6 Scene 2 overlaps | **Fixed** | There is a "thân xe" axis label. The damper label "Giảm chấn / ép dầu qua lỗ nhỏ" is clear of other lines. "≈1 lần nảy / rồi dừng hẳn" sits above the right end of the trace. |
| S-7 Scene 1 number context; nothing visible at real speed | **Fixed** | The sub-line reads "ổ gà 40 cm, 30 km/h". At 1.3–1.6 s the red pothole is visible, and the white wheel trace dips under a flat green line. |
| S-8 Summary readability; Ranger cropped | **Fixed** | Labels arrive one by one: Vios front, then rear, then a blank, then the Ranger. The tagline comes last. The whole truck is now in frame. |
| S-9 Yellow overused | **Fixed** | "0,05 s" is white. The flags are white. The bump blocks are grey. The beam label is teal. Yellow is left only on the force arrow and its label in scene 6. |
| N-1 Wheel design / background switch in scene 1 | **Partly** | The wheels now use one 5-spoke design throughout. The city background still gives way to the plain grid at the zoom (about 3 s). Acceptable. |
| N-2 Empty-stage gaps | **Partly** | Fixed at 40 s: the drawing is already in at 40.4 s. At 49.0 s the title still sits on an empty stage, and at 52.6 s there is a blank frame between the cars (N-1). |
| N-3 Guardrail posts under cars | **Fixed** | No posts are visible. |
| N-4 Rigid-axle frame box over tyres | **Fixed** | The crossmember and blocks now sit inboard of the wheels. |
| N-5 Đa liên kết aside | **Fixed** | Dropped. |
| N-6 Bright unlabelled bar in MacPherson | **Fixed** | Dimmed. |
| N-7 Flat-bottomed trace in scene 2 | **Fixed** | The dips are smooth. |

## Per-scene 1-second test (title covered)

| # | Time | Eye lands on | Right thing? | Competing elements | Title shown by visual? |
|---|---|---|---|---|---|
| 1 | 0–7.5 s | Real speed: whole car, then a small red pothole and the trace dip. Slow-mo: front wheel and white trace under a flat green line, then "0,05 s" | Yes | 2 labels + 1 number | Yes, it poses the question |
| 2 | 7.5–16.5 s | Trace: grey "nhún mãi" against green, then "≈1 lần nảy" | Yes | trace + 2 labels + number | Yes |
| 3 | 16.5–24.5 s | Red "≈3°" and the red lean line on the right wheel, with the left wheel up on the bump | Yes, and now physically correct | 2 labels + number | Yes |
| 4 | 24.5–31.8 s | The row of 8 bright white flags. The big "xoắn ≈10°" comes second. | Partly. The flags are the right subject, but the twist only shows in the tilt of the 2–3 flags at the lifted end, which is subtle at phone size. The frame is busy (S-3). | 2 semi-transparent wheels, 2 springs, block, 8 flags, 2 labels, number | Yes at full-res. Weaker at phone size |
| 5 | 32–39.8 s | Strut, white rotation arrow, wheel steering | Yes | 2 labels + number + arrow | Yes |
| 6 | 40–49 s | Yellow arrow on the body box, then the green vertical on the tyre with "≈0°". Last 1.5 s: red "≈3°" on a MacPherson. | Yes for the double wishbone. The contrast flashes past (M-1). | arrow + 2 labels + number, then a second number | Yes |
| 7 | 49–57 s | Car side view: white wheel trace dipping under the flat green body line, then coloured family labels | Yes. The result is visible but small. | title + tagline + car name + 2 labels | Mostly: "bánh nảy, thân yên" is shown |

## Safe area, text, colour, wording

- **Safe area.** All text sits between y ≈ 300 and 1230. The left edge of the title and labels is at x ≈ 120. Right edges:
  - "xoay ≈25°" is at about 877 and "xoắn ≈10°" at about 880. Both are above y 840, so up to 888 is allowed. OK.
  - Below y 840, the right edges ("≈3° / bánh kia nghiêng theo", "Tay đòn", "MacPherson", "Tay đòn kép") all end at x ≈ 755–760. That is right on the limit but passes.
- **Text size.** The smallest text is about 31 px: sub-lines, "(minh hoạ)" captions, and the channel kicker in the ending. Labels are about 32–34 px. Titles are about 64–70 px.
- **Colour.** Yellow is used only for force (scene 6), and it no longer appears in the ending. Red is used for:
  - the pothole outline
  - the rigid-axle "≈3°" and lean line
  - the MacPherson "≈3°" and lean line

  All of these are deviation or warning, which is correct. The family colours (purple / teal / pink) are calm and consistent between kickers and ending labels. The pink "ĐỘC LẬP" and the red "≈3°" in the same frame (47.5 s) can still be told apart.
- **Wording.** Correct and natural throughout: "Cầu cứng: một bánh xóc, cả cầu nghiêng", "bánh kia nghiêng theo", "Dầm xoắn: một bánh lên, dầm vặn xoắn", "giảm chấn làm luôn trụ lái", "Vào cua: tay đòn kép giữ bánh gần thẳng", "bánh nghiêng theo thân", "Êm – bám đường – an toàn". "Lực ly tâm khi vào cua" is the everyday term and fine for this channel.

---

## MUST-FIX

1. **The MacPherson comparison in scene 6 is on screen for only about 1.5 s (47.0–49.0 s).**
   - The wishbone morphs into a MacPherson at about 46.6 s. The red "≈3° / bánh nghiêng theo thân" is fully in at about 47.5 s, and the scene cuts at 49.0 s.
   - This contrast is what gives "gần thẳng" its meaning, but it gets about 1.5 s of reading time against the ≥ 5 s per idea rule. During that time there are two numbers, a new label ("MacPherson") and a new lean line to read.
   - By 48.9 s the force arrow has gone, the body is level again and the red line is back to vertical, but "≈3°" is still shown.
   - Fix: give the MacPherson phase at least 3 s with the body held in roll. Take about 1.5 s from the wishbone hold at 44.5–46.5 s, where nothing new happens.
   - Alternative: show the MacPherson as a dimmed ghost behind the wishbone during the same roll, so both lean lines are visible together. Then hold the pair for 2 s.
   - Either way, fade "≈3°" out together with the lean, or keep the roll pose until the cut.

## SHOULD-FIX

1. **A number stays after the motion it describes has ended (rigid axle about 23.9–24.5 s, scene 6 about 48.6–49.0 s).**
   - At 24.0 s the axle is back to level and the red line is vertical, but "≈3° / bánh kia nghiêng theo" is still bright.
   - Fix: hold the tilted pose until the scene's fade-out, or fade the number with the return.

2. **The ending's MacPherson and tay đòn kép look the same in side view (49–57 s).**
   - Both front corners are a small coil with short white stubs, so the two independent types differ only by their label.
   - Fix: on the Ranger, draw the two arms as clearly separated horizontal links, one upper and one lower, with a short upright between them. On the Vios, show one tall strut down to a single lower arm.
   - These parts are about 40 px tall. Making them about 1.5× larger and brighter would help.

3. **The torsion-beam frame is busy, and the twist is subtle at phone size (26.5–31.8 s).**
   - The 8 white flags are the brightest thing on screen. Only the 2–3 nearest the lifted wheel tilt visibly, by about 10° graded down. At 540 px wide this reads as "a row of posts", not "a twist".
   - Fix: use 5 thicker flags. Colour the twist using a light-to-strong gradient of the beam's teal (not yellow or red) in proportion to the tilt.
   - Fix: dim the non-bumped wheel, the springs and the block to about 35 % during the twist, following the §1b highlight rule.
   - Optionally exaggerate the twist on screen to about 15° while keeping the "≈10°" text. The caption already says "minh hoạ".

4. **Label collisions in the torsion scene (27.0–31.8 s).**
   - A flag post and its white tip pass right through the label "Tay đòn".
   - The "Dầm xoắn" leader runs diagonally across the left tyre, hub and spring before it reaches the beam.
   - Fix: move "Tay đòn" about 60 px up and right, clear of the flags (staying ≤ 760 px since y > 840). Or move the label to sit above the right arm's bush.
   - Fix: route the "Dầm xoắn" leader to a beam point right of the left spring, coming down from above, and avoid crossing the wheel.

5. **The wheel and the bump block look like they pass through each other (about 25.9–26.5 s and 29.4–29.9 s).**
   - The block grows up out of the road under the wheel like a jack. The tyre is semi-transparent, so the block's top face shows through the lower tyre, and for a few frames the tyre seems to sink into the block.
   - Fix: slide the block in from the front (or have the wheel roll onto it) and lift the wheel at the same moment, so the contact patch stays on the top face.
   - Fix: draw the tyre opaque where it overlaps the block, or draw the block's far half behind the tyre.

6. **Scene 6 coil spring colour (41.5–46.5 s).**
   - The double-wishbone coil is dark grey. The MacPherson coil, every other spring in the video, and the "Lò xo" label are all light blue.
   - The coil also still crosses the upper arm, which makes the "Càng trên" area look tangled.
   - Fix: make it light blue at about 35 % so it reads as "spring, not in focus". Shift it about 20 px inboard so it passes beside the upper arm's inner pivot instead of crossing the arm.

## NICE

1. **Empty or blank frames.**
   - At 49.0 s the title sits on an empty stage for about 0.5 s.
   - At about 52.6 s there is a near-blank frame between the Vios and the Ranger.
   - Fix: start the Vios about 0.3 s after the title. Cross-fade the cars directly.

2. **Reference lines run off the car to the screen edge (1.0–2.5 s and the ending).**
   - The green body line and the white wheel trace start at x = 0 instead of at the car, so on the Ranger the green line hangs out past the tailgate.
   - Fix: clip both lines to start about 40 px behind the rear bumper, or fade their tails in.

3. **Car colour continuity.**
   - The Vios is light silver at real speed in scene 1, a darker slate after the zoom, and dark grey in the ending.
   - If the darkening is the 35 % dim, that is fine. Otherwise keep the same base colour for the same car.

4. **Scene 2 spring-only trace (10–13 s).** The first half-cycle is visibly longer (slower) than the following cycles. A spring-only system should keep one period. Make the first cycle the same period.

5. **Scene 5 overlap (34–39 s).** The "Lò xo + giảm chấn" leader runs straight through the white rotation arrow. End the leader on the coil above the arrow ring.

6. **Ending tagline (54–57 s).** "Êm – bám đường – an toàn" names three benefits, but only "êm" is shown. Either keep only "Êm" or add a hint of grip: tyre contact patches that stay lit green through the pothole, as research §8 suggests.

7. **Torsion arm continuity (25.9 → 26.3 s).** The bright white trailing-arm stub at the left hub fades almost to nothing as the block arrives, so the "H" briefly loses one leg. Keep the arm at full brightness. It is the part that rotates.

8. **"Minh hoạ" consistency (42–49 s).**
   - research.md §3b says the scene-6 angles come from illustrative linkage geometry.
   - The 10° and 25° captions carry "(minh hoạ)", but "≈0° / bánh gần như thẳng" and "≈3° / bánh nghiêng theo thân" do not.
   - Add "(minh hoạ)" to the ≈3° caption, or one shared tag for the scene.

---

Counts: **MUST-FIX 1 · SHOULD-FIX 6 · NICE 8**. Round 1 (20 items): 16 fixed, 2 mostly fixed (M-4, S-3), 2 partly (N-1, N-2), 0 not fixed.
