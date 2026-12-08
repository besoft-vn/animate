# Review 1: hop-so-tay-hyperframes / final.mp4

I reviewed the images only: the 1.5 s thumbnails, about 18 full-resolution frames (`review1/full_*.png`) and crops (`review1/crop_*.png`). I checked every on-screen number against the given ratios (3.545 / 1.904 / 1.310 / 0.969 / 0.815, reverse 3.250, final drive 4.31, about 140 N·m). All the steady-state values are correct. The problems are layout, colour use, transitions and the ending.

## Issues, most important first

1. **Pills hide the diacritics on every kicker: 14–52 s.** The `quay chậm` and `tốc độ thật` pills sit 3 px above the kicker line and cover its accent marks. What you see on screen is "BƯƠC 1/2/3" instead of BƯỚC, "KET QUA" instead of KẾT QUẢ (40–43 s), and "ĐAO CHIÊU" instead of ĐẢO CHIỀU, with the grave half cut off (46 s). See `crop_kickers.png`. **Fix:** move the kicker down so there is at least 22 px between the bottom of the pill and the cap height of the kicker. Or put the pill on the same line as the kicker, to its right. Do not overlap them.

2. **Reverse-gear transition shows impossible readouts: about 44–45.5 s.** The readout already says "xe · số lùi" while the speed counts 97 → 32 → 5 → 12 km/h. So a frame shows a car "in reverse at 78 km/h" (44.5 s), and the engine jumps from 3.000 to 1.500. At that moment the title area is empty and the forward-gear and reverse-gear graphics are cross-faded into a ghosted mess. **Fix:** first bring the car to 0 km/h in 5th, or cut to black for about 0.3 s. Then switch the label to "số lùi", set 1.500 rpm, and count 0 → 12. Change the title and the gears together, with no long cross-dissolve.

3. **Ending: 3rd and 5th flash by too quickly: about 41.5–43.5 s.** The speeds go 22 → 42 → 60 → 82 → 97 at about 0.5 s per gear. Only 1st, 2nd and 4th stay long enough to read, and the headline "Số cao: chạy nhanh" is never shown together with 5th (97 km/h, 470 N·m), which is the key comparison. **Fix:** hold each gear for at least 1 s. Hold 5th for about 2 s, with the headline and the gear pair (small driven gear) on screen. If time is short, take it from the neutral scene.

4. **The final card does not show the trade-off: 49–52 s.** It shows only one state: 1st gear, 1.500 rpm, ≈11 km/h, ≈2.050 N·m. The claim "đổi lực kéo lấy tốc độ" is never shown side by side. The leftover `tốc độ thật` pill is also still there. **Fix:** replace the single readout with a two-column comparison at the same 3.000 rpm, inside the text area: "Số 1: ≈22 km/h · ≈2.050 N·m" against "Số 5: ≈97 km/h · ≈470 N·m". Use opposing bars (green for speed, a neutral or white colour for torque). Remove the `tốc độ thật` pill. Give the series line "Vạn vật vận hành như thế nào" its own gap; it currently touches both the pill and the title.

5. **The clash inset contradicts the main diagram: about 36.5–38 s.** "chưa đồng tốc / cạch!" appears in a semi-transparent panel over a cutaway that shows a successful lock (orange flow, "Số 2 1,904:1", 1.610 rpm). The gears and the cable bracket (x 860–920) show through the panel. Viewers cannot tell that this is a hypothetical. **Fix:** make the panel opaque. Grey out the cutaway and remove its orange while the inset is up. Add a header such as "Nếu không có đồng tốc:". Show the inset before the successful lock, or at least before the orange appears.

6. **Note boxes cover the mechanism: 13 s, 17.5 s, 26.5 s, 31 s.** At 13 s, "xe cầu trước: 2 trục, không có trục trung gian" cuts across both shafts, the 1–2 synchronizer and the fork, and the "Càng gạt" leader runs just below it. At 17.5 s, the bar "bánh răng luôn ăn khớp…" sits on the gears, and the "Ống trượt" leader crosses it. At 26.5 s, "nhả côn → xe lăn bánh" covers the input gear, and "3,545 : 1 · kéo khoẻ" covers the 1–2 sleeve and the 3rd gears. At 31 s, "cắt côn" and "về số 0 → sang số 2" cover the input shaft. **Fix:** the area y 1300–1560, x 360–780 (right of the differential, under the housing) is empty in every cutaway scene. Put the notes there, and put callouts in the empty column on the right. This also fixes the half-empty lower third.

7. **Text outside the safe area: 23.5 s, 25 s, 32.5 s, 37 s, 46 s, and all cutaway scenes.**
   - In the sync close-up panel, the text "chênh (vòng/phút)", the big number, "bánh răng/ống trượt" and "BỊ CHẶN/ĐÃ GÀI" sits at y 1030–1240, reaching x 788. The panel itself runs to x 960. This breaks the "below 840, text only up to x 780" rule.
   - At 32.5 s, "Mặt côn / ma sát" sits at x 786–887, y 940.
   - At 46 s, "Bánh răng trung gian" sits at y 870 and reaches x 887.
   - "Ống trượt", "Bánh răng số 2", "Răng vấu" and "Số 1 …≈4,31" reach x 887–900.
   - The gate numerals 1 3 5 2 4 R sit at y 1600–1870, below the 1248 limit, in every scene from 0 to 38 s.

   **Fix:** shrink the panel to x 120–780 and stack the readout under the bars. Move the right-hand labels to the left side or above y 840. Remove the gate numerals: show the active slot with a highlighted knob or a tick, and the readout already names the gear. Alternatively, raise and scale the gate so its numerals fit above y 1248.

8. **Reverse labels: a leader crosses text, and one label is 3 words: 46 s.** The "Số lùi 3,250:1" leader runs straight through the word "gian" of "Bánh răng trung gian". That label is also three words, above the two-word limit. **Fix:** rename it "Bánh răng lùi" or "Trung gian". Put it on the left of the gear group, around x 560–700 at y 900, with its leader to the idler. Route the "Số lùi" leader so it does not cross that label.

9. **Orange is overused, so it no longer reads as "power".** These are orange even though they are not power flow: the BƯỚC 2/3 and KẾT QUẢ kickers, the "nhả côn → xe lăn bánh" and "lên dốc · lực kéo lớn" pills, the `tốc độ thật` pill, "Số 1/Số 2" in the readout, the torque value and bar, and the "3,545 : 1" callout and its leader (26.5 s). **Fix:** keep orange only for the power path: shafts, gears, the clutch, the arrowheads in the drive chain, and the dotted line to the wheel. Make kickers and pills white or grey. Give torque a separate colour (for example, white bars on a grey track). Make the ratio callout white.

10. **"Bộ đồng tốc" points at the wrong part: 13 s.** The label names the whole synchronizer assembly, is coloured brass, and its leader ends on the small brass ring. Brass should mean the blocker ring only. **Fix:** make the label white and end the leader on the hub/sleeve body. Alternatively, rename it "Vành đồng tốc" if the leader is meant to point at the ring.

11. **Leaders in the 1→2 close-up are unclear: 32.5 s.** "Răng vấu" has two anchor dots, one at (748, 797) on the face of gear 2 and one at (652, 846), and looks like a forked leader. The "Bánh răng số 2" leader is a short dashed stub that ends near the hub at x ≈ 615, not on gear 2. **Fix:** give each label one solid leader. End "Bánh răng số 2" on the gear body at x ≈ 740, y ≈ 720. End "Răng vấu" on the dog-teeth block at (652, 846).

12. **Exterior view: the title overlaps the engine, and one leader crosses the gate: 0–5.5 s.** The top band of the engine block (y ≈ 395–510, x 0–200) runs behind "Hộp số sàn 5 cấp" and "Toyota Vios 1.5". The "Cần số" leader runs through the numeral "1" and the gate slot to reach the knob. "Cáp số" sits on top of the drive shaft. **Fix:** move the engine and transaxle down about 140 px, below y 540. Put "Cần số" to the right of the gate, around x 600–780 at y 1190, with a short leader. Lift "Cáp số" off the shaft line by about 40 px.

13. **Sync close-up: the brass blocker ring sits between the meshed teeth: 25 s.** In the "ĐÃ GÀI" state, the brass chevrons are drawn between the sleeve teeth and the dog teeth, as if the blocker ring were part of the mesh. **Fix:** once the sleeve has locked, move the brass row to one side behind the sleeve, or dim it to about 30 %. The sleeve teeth should then mesh directly with the dog teeth.

14. **Readouts lag the graphics.** At 20.5–23.5 s, "N / số 0" stays in the readout while the knob is already in the 1st slot. That is acceptable while the synchronizer is blocking, but there is no "đang vào số 1" state. At 43 s, the "Số 4" leader dot floats above the gear instead of touching it (y 958 against the gear top at about 1005). At 43 s, the two rotation arrowheads land on the same point. **Fix:** add a "→1" or "→2" state to the gear cell during the sync phase. Snap leader dots onto the part. Stagger the arrowheads.

15. **Empty space in the cutaway scenes: 13–38 s.** The housing is pushed left. The column x 850–1080 and the band y 1350–1560 (right of the differential) hold only the axle line. The top 288 px is empty in every frame, which is acceptable as safe area. **Fix:** this is solved by issue 6: move the notes and callouts into these areas. Alternatively, shift the cutaway about 60 px right and scale it up about 6 %.

## What works

- **All steady-state numbers are physically consistent.**
  - In 1st gear: 1.440 / 410 and 380 / 110 rpm.
  - Upshift sync: 2.440 input gives 1.280 on the gear, 850 on the sleeve, and a difference of 430. This lands at 3.000 → 1.610 with 1,904 : 1.
  - Missed sync: a difference of ≈730.
  - Road speeds 22 / 42 / 60 / 82 / 97 km/h and wheel torques 2.050 / 1.100 / 760 / 560 / 470 N·m all match 4,31 × 140 N·m.
  - Reverse: 12 km/h and 1.880 N·m at 1.500 rpm.
- **The 1st-gear engagement from rest is correct.** The synchronizer brings the input shaft down to the output's 0 rpm before the sleeve locks, with the "BỊ CHẶN → ĐÃ GÀI" state change and a yellow force arrow.
- **Orange flow is correct for each gear.** Only the engaged pair carries it, plus the input up to that pair, the output from that pair to the final drive, the differential and the axle: 1st pair at 26.5–28 s, 2nd pair at 35.5–37 s.
- **Rotation directions in the ending are correct.** The meshing pairs turn in opposite directions (40 s, 43 s). With the idler, the output turns the same way as the input, so the drive is reversed (46 s). The reverse lamp lighting up is a nice touch.
- **The slope scene in 1st gear is clear.** "Số thấp: kéo khoẻ" with the car on the slope and the driven front wheel highlighted ties the gear ratio to a real-world result.
- **Clean, consistent style.** The cutaway is a clean technical-drawing style. The readout panel stays in the same place from scene to scene, and the H-gate knob position always matches the gear.
