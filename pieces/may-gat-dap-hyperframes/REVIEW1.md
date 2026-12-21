# REVIEW 1: Máy gặt đập liên hợp (renders/final.mp4, 189 s)

Independent review. Sources: frames every 1.5 s (gd1/), extra full-res frames, motion crops (scratchpad rv1/), voice.json, README, house rules HYPERFRAMES.md §0–§2 and HYPERFRAMES-3D.md §2.

## Verdict: **FIX** (one re-render)

What passes:
- Name stays hidden. No text, speech or subtitle says "máy gặt đập liên hợp" before 179.0 s. The title switches from "Hoá ra đó là…" to the name on the word "máy" (179.03).
- Story is Type D: problem → why → fix, one part per step, and the order is right.
- The kid (hand, try, flail) reads as a person: head, nón lá, arms, sickle. The outside view of the machine (hook, pour, unload, real, reveal) reads as a combine: rubber tracks, cab with operator, header with reel and crop dividers, tank, unloading pipe.
- Text sizes are OK: title ≈ 88 px, subtitle 34 px, labels 36 px, hero numbers 80–88 px. ≤ 3 labels per scene. Text stays in x 120–888 and y 288–1248.
- Audio: −15.0 LUFS integrated, LRA 1.4 LU. No silence ≥ 1 s at −40 dB. stillcheck PASS. Voice ends at 183.8 s, the end-card text is on screen from ≈ 184.2 to 189 s (4.8 s, ≥ 4 s), and music keeps playing under it (≈ −30 dB mean).

What fails: the whole inside section (71–122 s) floats over an open field. Several build steps don't show the problem or the mechanism that the voice is describing (scissor, fall, reel, axial, track). The hand-harvest people in the hook window look like sausages, not people. One reveal label points at the wrong part. All of these can be fixed in code (camera, CLEAR radius, materials, adding a floor or housing, moving labels), so they fit one ≈ 2 h re-render. Before rendering, snapshot each fixed timestamp listed below.

---

## MUST (do all in the next render)

**M1. Threshing cutaway floats over the field (71.1–122.3 s: drum, knock, axial, mix, sieve, fan, return, lift).**
Problem: drum, concave, sieve and fan hang in mid-air over stubble. Threshed grain lands on the field, so it looks like it's thrown away. The ghost skin can barely be seen (a few hairline edges). The parts sit at y ≈ 420–1000, behind the title band, and the lower half of the frame (y 1000–1900) is empty stubble. A farmer on the bund shows in the background (axial, 83–91 s). Blue wind arrows from the fan scene are still on screen in the lift scene (≈ 118 s).
Fix:
- (a) Add an opaque machine floor: a dark-grey grain pan or bottom plate under the sieve, plus a back wall and the near side wall cut open, with the cut edges in orange. This is the "half-shell" cutaway. Grain must land on the pan or in the clean-grain trough, never on the field.
- (b) Raise ghost skin opacity to ≈ 0.25–0.35 and make the edge lines thicker, so the parts read as being inside a machine.
- (c) Re-aim every cutaway camera so the subject sits at y ≈ 650–1350. Lower the target or raise the camera and tilt down. The floor or housing then fills the lower frame instead of stubble.
- (d) Hide the background people and the bund in these scenes, or darken the background behind the housing.
- (e) Turn off the wind-arrow and chaff particles once the fan and return scenes end.

**M2. Axial scene doesn't show the drum's length (82.9–91 s).**
Problem: the drum runs off both edges of the frame. The "1,65 m" dimension line runs off-screen, so you can't see the crop going in at the front, moving along the drum, and straw leaving at the end.
Fix: pull back or widen the FOV so the whole drum is on screen with both ends visible. Put the dimension line's two end ticks on screen. Show the inlet (crop coming in) and the straw exit at the rear end.

**M3. Lift scene: the tank is a floating yellow slab (115.4–122.3 s).**
Problem: "bồn" is a flat yellow plank with no walls. The dark drum end-cap fills the foreground, and the elevator is a faint white column.
Fix: give the tank visible walls (a ghost box with solid edges, bottom and sides at ≈ 50 % opacity) and let the grain level rise inside it. Frame the elevator and tank as the subject. Dim the drum, or move it out of the foreground.

**M4. Scissor-knife scene: the mechanism is hidden (29–38.2 s).**
Problem: the cutter bar is a thin strip behind a curtain of thick, square-section stalks. The "lưỡi dao" leader ends on stalks, not on the knife. A large pale-yellow wedge (the crop divider) fills the right edge and reads as a blob. The knife does move (checked at 33.0–33.2 s), but you can't see a stalk being caught between the two steel edges.
Fix:
- Put the camera low and close in front of the cutter bar, looking slightly down so the guards and the triangle sections fill y 700–1200.
- Use the CLEAR radius to remove the foreground stalks and keep the divider out of frame.
- Keep a single row of stalks at the knife.
- Make the stalks thinner (≈ 0.6× radius) with 6 radial segments, so they stop looking like bamboo.
- End the leaders on the moving section and on a guard.

**M5. Fall scene: the problem isn't visible (38.2–42.8 s).**
Problem: uncut rice in front of the camera hides the header. You can't see stalks falling in a mess or dropping out in front, and the red stalks can't be seen. The "✕ rơi ra ngoài" chip appears only at ≈ 42 s, with no leader.
Fix: camera above and behind the header looking forward and down, with the CLEAR radius emptying the rice between the camera and the header. From ≈ 39.5 s, show cut stalks toppling, some outward in front of the bar and tinted red. Point the ✕ chip's leader at one red stalk.

**M6. Reel scene isn't the promised side view (42.8–51.2 s).**
Problem: the camera looks from behind and to the side. The header's side panel hides the knife and the moment a tine pushes a stalk in. The reel sits up behind the title.
Fix: put the camera on the header's side axis at about header height, and ghost or hide the near side panel. Frame the reel, the knife and one tracked stalk at y ≈ 650–1350, so you see the tine press the stalk → cut → laid on the table.

**M7. Track scene is framed on the cab (135.5–144.9 s).**
Problem: the cab and operator fill the frame, the track is a small part at lower left, and the green contact patch is a hairline. Stubble pokes through the track (interpenetration). Nothing shows "rộng nửa mét, dài gần hai mét".
Fix:
- Low side camera centred on the track, with the full track length filling about 80 % of the width at y ≈ 800–1300.
- Make the contact patch thick, a glowing green band under the track.
- Remove stubble inside the track footprint.
- Optionally add a "≈ 2 m" dimension line (stays within the 3-label limit along with "mặt tiếp đất" and the 19 kPa hero).

**M8. Hand-harvest farmers don't look like people (2.45–4.2 s, inside the hook window).**
Problem: the four farmers have huge capsule torsos bent 90°, tube arms, and faces hidden under the nón. They read as sausages. This breaks "người cho ra người", and it happens in the first 4 s.
Fix: re-pose them using the kid's proportions scaled to adult size: a slimmer torso bent ≈ 50–60° at the hips, head and face visible under the nón, one hand holding a bundle and the other the sickle. Use a side or three-quarter camera so the silhouettes read.

**M9. Reveal label points at the wrong part (≈ 179.5–183 s).**
Problem: the "làm sạch" leader ends on the unloading pipe on the roof. "đập" ends on the roof.
Fix: anchor "đập" at mid-body side height (drum location) and "làm sạch" at the lower rear of the body (sieve and fan location). A short ghost-glow on those parts would also help.

**M10. Safety scene: ✕ has no consequence, a key floats, and the head is under the title (161.5–169.4 s).**
Problem: in the ✕ beat, the only signal is a red ✕ circle and a chip. Nothing shows why it's dangerous (owner rule 6: wrong action ✕ plus its consequence). The key icon floats in the middle of the header. The worker's head is behind the title band at the top-left edge.
Fix:
- During ✕, keep the knife and reel visibly running and flash them red next to the hand. Add the chip "dao vẫn đang chạy!" or similar.
- During ✓ 1, put the key icon at the cab, or as a 2D icon next to the chip, not floating in 3D.
- During ✓ 2, show the parts stopped (no motion, no orange glow).
- Lower the camera target so the head sits at y ≥ 600 and the whole worker is inside x 120–960.

---

## SHOULD

- **S1. Hook (0–2.45 s).** The approach is slow (≈ 30 % size change). Standing rice hides the header, so you don't see rice being swallowed, and there's no straw or chaff spray. At ≈ 2.0 s the rice in front of the header goes semi-transparent (an LOD/CLEAR glitch). Fix: lower, closer camera with a faster dolly, stalks toppling into the header, a straw puff behind. Fix the translucency.
- **S2. Subtitle contrast.** In outdoor scenes (hook, pour, unload), the subtitle at y ≈ 475 sits on a bright hazy sky. Extend the dark top band to y ≈ 520, or add the HALO stroke to the subtitle.
- **S3. Pour and unload (4.2–9.2 s, 122.3–129.9 s).** The grain stream is a solid yellow rod. The inside of the boat is the water colour, so the boat looks flooded (no floor). In unload, the grain lands at y ≈ 1600, in the Reels zone. Fix: a broken, partly transparent particle stream, a wooden floor in the boat, and tilt the camera so the landing point is at y ≤ 1450.
- **S4. Sink (129.9–135.5 s).** The wheels barely sink, and "lún sâu xuống bùn" is shown only by a red tint. Add a dark mud disc or rut, sink to the hub, and use a lower side camera.
- **S5. Auger and pile (51.2–65.1 s).** Reel tines and standing stalks cover the auger. Cut stalks on the table look like a flat mat. The top-down pile view is hard to read because reel bars cross the frame. Raise the reel out of frame for both scenes, use CLEAR in front of the table, and put a "≈ 2 m" dimension arrow across the table.
- **S6. Belts (150.4–161.5 s).** The belt lines run across the screen through other parts and look like spaghetti. Show one highlighted branch per word with the others dim or thin, and keep the routing inside the frame.
- **S7. Real speed (169.4–177.2 s).** "Phía sau nhả rơm" is never visible, because the camera stays front-oblique. Do a slow one-way orbit toward the side or rear in the second half to show the straw stream.
- **S8. Drum (71.1–77.4 s).** At ≈ 74 s the "560 vòng/phút" hero is semi-transparent and drum teeth show through it. Make its chip fully opaque. End the "răng đinh" leader on a tooth tip, not on the drum shell.
- **S9. Fan (102.9–110.6 s).** The wind arrows are pale, and light chaff versus heavy grain is hard to tell apart. Raise arrow opacity and make the grey chaff larger, flying out at the rear, inside the frame. The fan is half off the left edge, so move it into frame.

## NICE
- Close-up stalks have a square cross-section; a smoother cylinder would help.
- Hand scene: the "phần đã cắt / cả công ruộng" bar is on screen only ≈ 1 s (19.5–20.4 s). It could appear ≈ 1 s earlier, or a slow pull-up could show the "mênh mông" field.
- Try scene: the ghost machine behind the kid is very faint.
- Farm scene: the sun arc sits among the farmers' heads. Move it to the sky area.
- The real and reveal scenes mention "2 người", but only one operator is visible. Optionally add a second person on the bund or boat.
