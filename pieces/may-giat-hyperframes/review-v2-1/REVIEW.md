# Independent visual review: v2 (renders/final.mp4, 55 s)

**Sources:**
- All 36 frames in `review-v2-1/`.
- About 260 extra frames pulled from `renders/final.mp4`:
  - a 4 fps sweep of the whole video, viewed as contact sheets;
  - full-res crops of the pulsator (8.5–12 s, 0.25 s steps), the motor rotor (16–17.4 s and 20–20.6 s, 0.2 s steps), the clutch (26.5 s and 28 s), the spin (34.0–34.6 s and 35.5 s), the imbalance and fix (41.0–41.5 s and 45.5–46 s at 20 fps), and text at 4, 12, 36, 43 and 53 s.
- Compared with the old frames in `review3/`.

**Checked against:** HYPERFRAMES.md §1b, §2 and §3, research.md, and review1/review2. No code or README was read. `stillcheck.py` gives PASS.

**Already settled, not re-litigated:** pulsator ≈140 v/ph, ≈40 lần đảo/phút, 700 v/ph ≈120 g, E3 (Toshiba), schematic clutch.

## Verdict on clarity

**v2 fixes the viewer complaint ("khá rối, không biết chú ý vào đâu").** The change from the old version is as big as it was in the passed nồi cơm redo:

| | Old (review3) | v2 |
|---|---|---|
| Zones competing per frame | 5–6: kicker + title + subtitle + 3–4-number card + note line + graph + inset + cutaway | 2: title + one main picture |
| Numbers on screen | 3–4 in a card, plus formulas (a = ω²·r …) | one hero number (8 kg, ≈40 lần/phút, ≈120 g, E3) near its subject, ≤ 1 small sub-number |
| Labels | 4–7 at ~22 px, all at once | 1–3 at about 30 px, shown only while relevant, and they retarget (Phanh giữ lồng → Phanh nhả ra, Chỉ mâm quay → Cả lồng quay, Cuộn qua tụ moves to the new winding) |
| Graph / inset | stacked on top of the cutaway | gone; the top view gets its own scenes |
| Spotlight | none | the active part is bright and the rest is dimmed (wash, clutch, motor at the moment of the switch flip) |

**Structure.** There are 7 scenes, each 7–9 s:
- 0–7: opening
- 7–15: wash
- 15–22.5: motor
- 22.5–31: clutch
- 31–39: spin
- 39–48: imbalance
- 48–55: ending

Each scene has one sentence title shown first, then the picture, then the label, then the number. Cuts are short dips. Text measures about 30 px or more (sub-lines such as "mâm ≈140 v/ph" and "≈120 lần trọng lực" are about 30 px: borderline but OK). All text is inside the safe area. A few labels end at x ≈ 760 below y 840, which is on the limit.

**Story without narration:**

"Máy giặt giặt sạch bằng cách nào?"
→ pulsator turns and reverses, water loops
→ swapping the capacitor side reverses the motor
→ clutch: drain motor pulls, brake lets go, "chỉ mâm" becomes "cả lồng"
→ spin at 700 v/ph, clothes pressed to the wall, water flies out
→ lumped clothes shake the tub, E3; spread them and it spins smoothly
→ clothes on the line, "Đảo chiều để giặt, quay nhanh để vắt / Sạch và gần khô".

The ending answers the opening question and shows the result.

**What is left.** Two problems undercut the new clarity:
1. The wash scene's title idea, *đảo chiều*, is hard to see. The only reversal cue is a thin arc, and its left arrowhead is hidden under the "Mâm giặt" label (M-1).
2. The spin hero "≈120 g" comes right after "8 kg" and reads as *120 gram* (M-2).

The clutch scene never labels the *ly hợp*, the word in its title (S-1).

### Per-scene 1-second test (title covered)

| # | Time | Title | Eye lands on | Right thing? | Competing elements | Visual matches title? |
|---|---|---|---|---|---|---|
| 1 | 0–7 s | Máy giặt giặt sạch bằng cách nào? | clothes dropping in → "8 kg" → finger on Start | Yes | 1 number + 1 label + finger | Yes, as the setup. The machine is dimmed grey after a white flash (N-1). |
| 2 | 7–15 s | Mâm giặt quay rồi đảo chiều | the two big dashed water loops and the clothes, then "≈40 lần/phút" | **Partly.** The pulsator is a thin foreshortened disc at the bottom. You can see the *rotation* only from the thin white arc, and the *reversal* only when that arc's head jumps sides; the left head is hidden (M-1). | 2 labels + 1 number + loops | Water motion yes; "đảo chiều" weakly |
| 3 | 15–22.5 s | Đổi bên tụ → động cơ quay ngược | rotating white arrows around the rotor | Yes. The arrows orbit CCW (16–18 s), stop (18.5–19 s), then orbit CW (19.5–22 s). Field and rotor arrows agree. | 2 labels (Tụ, Cuộn qua tụ) | Yes. "Cuộn qua tụ" moves to the other winding. The scene is not tied to the machine, and the switch is unlabelled (S-5). |
| 4 | 22.5–31 s | Ly hợp: giặt hay vắt | yellow brake box → "Chỉ mâm quay"; then yellow pull arrow + drain + "Phanh nhả ra"; then "Cả lồng quay" with the basket spinning | Mostly. At 26.5–27.5 s three things happen at once (pull, drain, brake), which is acceptable. | 2–3 labels + arrow | Giặt/vắt yes; **"ly hợp" never labelled** (S-1). Drain is fast under a "làm chậm ×20" tag (S-2). |
| 5 | 31–39 s | Vắt: cả lồng quay 700 vòng/phút | clothes forming a ring, then yellow "≈120 g", blue jets | Yes | 1 number + sub-line + 2 labels | Yes, but "g" reads as gram (M-2) and the jets are a tangle (S-4) |
| 6 | 39–48 s | Dồn một bên → rung / Trải đều → vắt êm | red glowing lump going round with a yellow arrow → red switch + big "E3" → even ring | Yes | 1 label + arrow, then label + number + sub-line | Yes. The fix snaps in 0.5 s with no cause, the fix phase is 3.5 s, and the arrow is unlabelled (S-6). |
| 7 | 48–55 s | Đảo chiều để giặt, quay nhanh để vắt | clothes flying from the machine onto the line, dripping | Yes | title + 3 short lines + one picture | Yes. Purpose and result, 7 s (≥ 4 s). |

## Facts and number honesty

These all match research.md and the settled items:
- 8 kg
- ≈40 lần/phút and mâm ≈140 v/ph. Measured cycle: one way ≈1.25 s (9.0–10.25 s), pause ≈0.4 s, the other way ≈0.9 s (10.75–11.6 s), pause, so about 3 s with 2 reversals.
- 700 vòng/phút
- ≈120 g
- E3, máy dừng, báo lỗi
- 52 phút and ≈100 đ tiền điện ([V] / [C])

Speed tags, measured:
- **Spin "làm chậm ×25":** a garment moves about 115° in 0.6 s ≈ 0.5 v/s, which is ×23–25. ✔
- **Spin-up "tua nhanh ×60":** a pile turns into a ring in ≈2 s. ✔
- **Imbalance "tốc độ thật":** the lump turns about 1.6 v/s ≈ 100 v/ph, the resonance speed in research. ✔
- **Motor "làm chậm ×125":** the rotor marker moves about 100°/s, which is ≈×80 for 1 400 v/ph (N-4).
- **Clutch drain:** the drain is fast-forwarded under a slow-motion tag (S-2).

No [E] number is on screen and no textbook name appears. The kicker reads "ĐỒ DÙNG ĐIỆN".

**Colours are consistent:**
- blue = water
- orange = motor running / direct winding
- teal = capacitor winding
- yellow = mechanical push or force, and the hero number
- red = fault
- green = fix / result

---

## MUST-FIX

1. **The reversal, the title idea of scene 2, is barely visible, and its left arrowhead is hidden under the "Mâm giặt" label (8.5–15 s).** In side view the pulsator is a thin disc, and its turning shows only as a thin white arc under it.
   - When it turns right (9.25–10.25 s, 12.5–13.25 s) the arrowhead shows on the right.
   - When it turns left (10.75–11.5 s, 14.0–14.5 s) the arrowhead should be on the left, but it sits under the word "giặt" (full-res crops at 10.75, 11.0, 11.25 and 11.5 s show a headless arc).
   - The water loops keep the same direction either way, which is physically fine. But that means nothing in the frame visibly *reverses*. Covering the title, you see "water churns", not "quay rồi đảo chiều".
   - Fix: move the "Mâm giặt" label off the arc's ends, e.g. above the pulsator at the centre, or left of x ≈ 230 with a gap.
   - Fix: make the reversal the bright, moving element. Use a thicker arc (≥ 8 px) that flips with a short pause, and optionally a small chip next to it that flips "→ thuận" / "← ngược". Let the vanes and the clothes nearest the pulsator visibly slide left, stop, then slide right.
   - Fix: dim the dashed loops to about 50 % while the pulsator turns, so the eye goes to the pulsator first.

2. **The spin hero "≈120 g" reads as "120 gram" (34.5–39 s).** Scene 1 taught the viewer "8 kg quần áo" as a mass. Three scenes later a big yellow "≈120 g" looks like a mass too. The explanation "≈120 lần trọng lực" is the small grey sub-line. Most Vietnamese viewers do not know "g" as a unit of acceleration.
   - Fix: make the hero itself **"≈120 lần trọng lực"** (two lines if needed, ≥ 64 px), or **"×120 trọng lực"**, and drop "g" from the screen.
   - Optionally add an everyday sub-line such as "1 kg vải ép như 120 kg" ([C] in research), but only one sub-line.

## SHOULD-FIX

1. **The clutch scene never labels the ly hợp (22.5–31 s).** The title is "Ly hợp: giặt hay vắt", but the labels are only "Phanh giữ lồng", "Chỉ mâm quay", "Mô-tơ xả kéo", "Phanh nhả ra" and "Cả lồng quay". The gearbox under the tub, which is the ly hợp, never gets a name, so the title word is not tied to the picture. This is the same class of issue as the nồi cơm "ferit" M-3.
   - Fix: at 23.0–24.0 s, show a "Ly hợp" label on the gearbox body, about 30 px, before "Phanh giữ lồng" appears. Fade it at 24.5 s to keep ≤ 3 labels.
   - Alternatively, retitle the scene **"Ly hợp đổi: chỉ mâm → cả lồng"** and label the gearbox.
   - The lock bar that appears across the planetary gears at 26.5 s is a nice cue. Brighten it for 0.5 s at the moment of locking.

2. **The drain is fast-forwarded under a "làm chậm ×20" tag, and the basket spins with water still in it (26.5–30.5 s).**
   - The water level drops from full to about ¼ in ≈1.5 s (26.5→28.0 s). Research says the real drain takes 1–2 min.
   - The basket then spins with a paraboloid of water from 28.5 to 30.5 s, although research says it drains first, then spins.
   - Fix: during the drain, switch the tag to **"tua nhanh"** (or "rút gọn"). Let the water fully drain, or show the last water leaving through the wall holes, before "Cả lồng quay" starts. Then return to "làm chậm ×20" for the spin.

3. **The "Mô-tơ xả kéo" leader points at the wrong-looking part (26–28.5 s).** The leader runs from the label across the light-grey drain-valve box and ends on the lever joint. The dark block below is the drain motor, and the leader does not touch it. The valve is the brightest part on that side, so it reads as the "mô-tơ".
   - Fix: end the leader on the dark drain-motor body, routed left of the valve, so it does not cross the valve.
   - Optionally, give the valve a brief label "Van xả mở" when the blue water starts to flow, swapping it with "Phanh nhả ra" so there are still ≤ 3 labels.

4. **The spin water jets are a tangle (33.5–39 s).** The water leaving the basket is drawn as dozens of long blue chords that cross each other all the way round, plus dots. At full res (35.5 s) it looks like a net or wire mesh, not water flying out of holes. This is the frame that should be the cleanest, and its key detail is the busiest thing on screen.
   - Fix: show 6–8 separate tangential streaks at a time. Each one starts at a hole in the basket wall, is short and fades, and ends at the outer tub with a small splash.
   - Fix: draw the outer tub ring clearly, so "flies out → hits the outer tub" is readable.
   - Fix: point "Nước văng qua lỗ" at one clear streak.

5. **The motor scene is not tied to the machine, and the switch is unexplained (15–22.5 s).** The scene starts from a bare circuit, so nothing shows that this is the motor sitting beside the tub in scene 2. The switch that flips at 18.5–19.0 s, which is the cause in the title, has no label.
   - Fix: end scene 2 with the motor block in the cutaway highlighted and a "Động cơ" label for about 0.5 s, then dissolve into the schematic.
   - Fix: at 18.5–19.5 s, give the switch a brief label "Bo mạch đổi chiều" (or "Công tắc đảo"). It is the third label, and only during the flip.

6. **The imbalance fix has no cause and is short. The force arrow is unlabelled (41–48 s).**
   - The clothes snap from one lump to an even ring between 44.0 and 44.5 s with nothing causing it.
   - The fix phase lasts ≈3.5 s, below the ≥ 5 s per idea in §1b.
   - The yellow arrow from the centre to the lump (41–43 s) is never named, so it may read as a pointer.
   - Fix: show the remedy from research, "tắt máy, dàn đều quần áo". Use a hand, or a short "mở nắp → dàn đều" step of about 1 s with the clothes sliding apart.
   - Fix: hold the smooth spin for ≥ 4 s. Take the time from the problem phase (39–44 s) or from the ending hold.
   - Fix: label the arrow "lực văng" for about 1 s, or drop it.

7. **The "Đồ dồn một bên" leader outlives its subject (40.5–41.2 s).** When the lump starts to orbit, the label stays at top-left and its leader stretches across the whole drum to follow the lump to the bottom.
   - Fix: fade the label as the lump starts moving (≈40.6 s), or let the label travel with the lump.

## NICE

1. **Exterior continuity and opening flash (0–0.75 s, 48 s).** The machine appears white at 0.25–0.5 s, then dims to flat grey for the whole of scene 1. It comes back bright white in the ending.
   - Fix: keep it white and dim only the background, or fade in already dimmed so there is no white-to-grey flash.

2. **The opening hold is static-ish (4.5–6.9 s).** After Start lights up, about 2.5 s pass with only small changes.
   - Fix: add one real cue of the cycle starting, e.g. water rising in the drum opening, or the display counting.

3. **The opening question covers only half the film.** "Máy giặt giặt sạch bằng cách nào?" asks about washing. Half the video, and half the ending line, is about vắt.
   - Fix: consider **"Máy giặt giặt sạch và vắt khô thế nào?"**, which the ending answers point for point.

4. **The motor speed tag is too slow for the drawing (15–22.5 s).** The rotor marker turns about 100°/s, which is ≈×80 of 1 400 v/ph, not ×125. The drawing is a 2-pole field, and the old version said so in a note.
   - Fix: slow the rotor to about 67°/s, or change the tag to "làm chậm".

5. **The "Dòng nước" label overlaps garments** as they pass behind it (13.0 s, 14.5 s).
   - Fix: put the label outside the loop, or give it a dark pill.

6. **"Phanh nhả ra" text sits over the shaft column** (26.5–30.8 s).
   - Fix: shift it about 60 px right, clear of the shaft.

7. **Small continuity gaps.**
   - The anti-vibration switch (top-right corner) is present in the imbalance top view, but not in the spin top view.
   - The garment count changes: 4 (opening), 6 (wash), 8 (spin), 5 (line).
   - Fix: use the same count wherever it is cheap to do so.

8. **The "Trải đều" label repeats the title** (45–48 s).
   - Fix: drop it, or change it to "đều quanh lồng" pointing at the ring.

9. **Several labels sit on the safe-area limit below y 840:** "Cuộn qua tụ", "Phanh giữ lồng", "Phanh nhả ra", "Nước văng qua lỗ" and "E3" all end at x ≈ 757–760. They are inside the limit, with no margin.
