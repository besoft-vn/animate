# Independent visual review, round 2: quat-dien-hyperframes

**What I looked at**
- Only the 37 PNG frames in `review2/` (540 wide, so all coordinates below are half-scale; multiply by 2 for full-res).
- Facts were checked against `research.md`, and the rules against `channel/HYPERFRAMES.md`.
- Colours, crops and text heights were measured with PIL on the frames themselves.

**Overall**
- Most round-1 items are fixed.
- These are clean now:
  - the dead-capacitor scene;
  - the capacitor placement;
  - the ending (both people cooled in turn, channel name clear of the fan, "công suất");
  - the swing period;
  - number honesty.
- The weak spot is still the **tuốc năng scene**:
  - The camera pushes in slowly while the labels stay fixed, so the gearbox frame now runs through two labels.
  - Two leaders start in empty space, detached from their labels.
- There is one new factual contradiction in the dead-capacitor scene, at 31.0 s.

---

## 1. Round-1 items

| # | Round-1 item | Status | Note |
|---|---|---|---|
| 1 | Tuốc năng leaders tangled | **Partly fixed** | The double line is gone. There are new collisions, see M2 and M3. |
| 2 | "Núm tuốc năng" leader overruns label | Fixed | The knob is now in its own inset with a short leader (40–46). |
| 3 | Swing period contradicts ≈8 s | Fixed | 47.5 → 49.0 → 50.5 goes left ≈41°, then front, then right ≈41°. This is consistent with an 8 s sine. The ending inset is in step. |
| 4 | Ending top view does not cool the labelled person | Fixed | The "mát" ring follows the person inside the wedge: middle at 52.0, left at 53.5 and 55.0. The wedge reaches the ±45° dashed limit. |
| 5 | Channel name overlaps the fan | Fixed | The name is at y ≈ 615. The guard and air arcs start at y ≈ 640. |
| 6 | "điện năng" under ≈50 W | Fixed | It now reads "công suất". |
| 7 | "Đẩy xuôi" direction | Fixed | "Xuôi" is now a counter-clockwise arc (31.0) and "ngược" points clockwise (32.5). Both match the motor's running direction. |
| 8 | Stator snaps to "off" at rotor-scene cut | Fixed | At 23.5 the cuộn đề wave is at its zero crossing and cuộn chạy is at its peak. So dim đề coils and an arrow pointing straight up are correct at that instant. See N6 for a cosmetic note. |
| 9 | 2-pole drawing vs 1 500 v/ph | Fixed | The chip says "1 500 v/ph · quạt thật 4 cực", with "từ trường: 1 vòng / chu kỳ 50 Hz (hình 2 cực)" in the capacitor and rotor scenes. |
| 10 | Two currents look alike | Fixed | Cuộn chạy is orange and cuộn đề is teal throughout. |
| 11 | No "Cuộn chạy" label in rotating-field scene | Fixed | The label and both coil axes have been added. However, the axis colours are swapped, see S1. |
| 12 | "Tụ điện" leader crosses drawings | Fixed | The capacitor sits top-right in the panel with a short leader. |
| 13 | "Động cơ" on rear-guard lines | Fixed | The label now sits above the motor box (7.0–10.0). |
| 14 | ≈1,2 m height | Fixed | It now reads "≈1,3 m". |
| 15 | "~" instead of "≈" | Fixed | |
| 16 | Warning not red | Fixed | It is now red with ⚠. |
| 17 | Dead-capacitor wording and layout | Fixed | The scene now shows "cuộn đề: 0 A", "Lần 1 / Lần 2 · cùng một quạt", one motor, and grey dead wires. |
| 18 | Slip not visible | Fixed | There is a thick rotor needle, a "Rôto" label and a grey lag wedge. The label wording is still an issue, see S5. |
| 19 | Gear train hard to read | **Partly fixed** | Fixed: there is a pinion on the worm-wheel axle, a visible crank arm, and the fixed arm is labelled. Still wrong: the worm wheel is drawn over about ¼ of the big gear, so the pinion → big-gear mesh is hidden (40–46). See S7. |
| 20 | Text too small | **Not fixed** | Only "90° điện = 45° cơ" was dropped. The secondary strings still measure about 11 px at half scale, so about 22 px full, under the 24 px floor. See S8. |
| 21 | Capacitor title grammar | Fixed | It now reads "Tụ làm lệch pha 90°". |
| 22 | ≈147 : 1 | Fixed | It now reads "≈150 : 1". |
| 23 | Kickers repeat titles | Fixed | The kickers now read NGOÀI ĐỜI, TỪ TRƯỜNG QUAY and TUỐC NĂNG / "Quay đầu ≈90°". |
| 24 | Ending inset vs main fan orientation | Fixed | Both turn toward screen-left at 53.5 and 55.0. |
| 25 | Zoom chip position | Fixed | The chip is top-left of the panel. |
| 26 | Hum not shown | Fixed | "≀ ≀" vibration marks are present (11.5–16.0, 29.5). The stray glyph is gone. |
| 27 | "Phím số" leader crosses pole | Fixed | The leader now comes from the right. |
| 28 | Air arcs bulge sideways (4.0) | Not fixed | NICE, carried over as N1. |
| 29 | Blade span ≈0,76 of guard | Not fixed | NICE. At 10.0 the blades span 295 px against a 408 px guard (0,72). Carried over as N2. |
| 30 | Subtitle length | Fixed | |
| 31 | Sweat or evaporation vignette | Not fixed | NICE, optional. |

---

## 2. New issues

### MUST-FIX

**M1. The 31.0 frame contradicts itself in the dead-capacitor scene.**
- The stat reads "**rút điện / dừng hẳn**" (unplugged, stopped dead).
- In the same frame:
  - the "Đẩy xuôi" arc and label are shown;
  - the cuộn chạy wave is still live;
  - the purple field arrow is at full length;
  - the rotor has turned about 90° counter-clockwise since 29.5.
- The result of Lần 1 ("quay xuôi") is never stated in any sampled frame.
- Research §5 says a push makes it run in that direction. The unplug advice is a separate safety note.
- **Fix:** sequence it as follows.
  1. Lần 1: push → stat "**quay xuôi** · tốc độ minh hoạ" while the rotor runs.
  2. Unplug beat: flatten the cuộn chạy wave to 0, remove the field arrow and the push label, and dim the coils. Only then show "rút điện → dừng hẳn".
  3. Lần 2: push the other way → "quay ngược".
- If there is no time for the unplug beat, drop the "rút điện" stat. The red ⚠ line already carries the safety advice.

**M2. The gearbox frame runs through the labels in the tuốc năng scene (43.0, 44.5, 46.0).**
- The drawing slowly pushes in, so the frame grows from x 155–375 at 41.5 to 138–385 at 46.0. The labels stay fixed on screen.
- As a result:
  - The frame's top border reaches y ≈ 612. It strikes through "**Trục vít**" and "**Tay quay**" at 44.5 and 46.0, and touches their baselines at 43.0.
  - At 44.5 the "Tai cố định ở cổ" leader and the "Tay quay" leader both cut through text: "Trục|vít" and "Tay|quay".
- This breaks the house rule against fixed labels on a zooming camera and the no-overlap rule.
- **Fix:** do either of the following, then re-check 43–46.
  - Freeze the camera scale in this scene.
  - Or anchor labels and leaders through the same transform, and keep the labels at least 20 px above the frame's top edge at the scene's final scale. For example, move the label row up to y ≈ 580–595, or shrink the push-in so the frame top stays below y ≈ 630.

**M3. "Bánh răng" and "Thanh truyền" leaders are detached from their labels (40.0–46.0).**
- Both leaders start in empty space at x ≈ 430–437, about 45–50 px to the right of where their labels end (x ≈ 385):
  - "Bánh răng" (label y 540) starts at (430, 548);
  - "Thanh truyền" (label y 585) starts at (437, 595).
- The "Bánh răng" leader passes **between** the "Thanh truyền" text and that label's own leader start, at x ≈ 410, y 585. It reads as if "Thanh truyền" points to the big gear.
- **Fix:** every leader must start at its label's edge.
  - Move "Thanh truyền" next to the rod, for example on the right side at y ≈ 1180–1230 full, x ≤ 770. Its leader then runs about 60 px down to the rod's middle.
  - Start "Bánh răng" from its own text's lower-right corner.
  - No leader may pass within 20 px of another label's text.

### SHOULD-FIX

**S1. The coil-axis colours are swapped in the rotating-field scene (17.5–22.0).**
- The dotted **vertical** axis is teal and the **horizontal** axis is orange.
- The cuộn chạy coils (orange, top and bottom) make the vertical field component. The cuộn đề coils (teal, left and right) make the horizontal component.
- So the purple vertical component arrow currently lies on a teal line.
- **Fix:** make the vertical axis orange and the horizontal axis teal. The coil ⊙/⊗ patterns themselves were checked and are physically correct in every frame.

**S2. Leaders cross the coil they do not label (17.5–28.0).**
- In the capacitor scene (17.5–22.0), the "Từ trường quay" leader runs over the right edge of the top-right cuộn chạy coil.
- In the rotor scene (25.0–28.0), the "Rôto" leader passes straight over the top-right coil's ⊗ symbol.
- **Fix:** route both leaders through the gap between the top-right coil and the right pole shoe, for example a label anchor at x ≈ 330 → rotor at (318, 700). Alternatively, move the labels right to x ≈ 340–385 so the leader drops between the coils.

**S3. The "Dòng cảm ứng" leader is drawn over the force arrows (25.0–28.0).**
- The orange leader runs down the left side of the rotor through two or three yellow force arrows and bar markers. It ends on an arbitrary bar.
- **Fix:** end the leader on the nearest bar at the rotor's upper-left (≈ 215, 690) so it stops before the arrow band. Or point at a highlighted bar that has no force arrow on it.

**S4. "ít vòng" at Số 3 does not match the drawing (34.0, 38.5).**
- At Số 3 the circuit bypasses **both** cuộn số sections: the top wire is lit and both coil sections are dark.
- So "cuộn số nối thêm" is zero, not "ít".
- **Fix:** label Số 3 "**không nối thêm**". Or draw tap 3 so it still takes a short section of the coil. Research's "ít vòng" wording is fine only if the drawing shows some turns lit.

**S5. "≈22 % trượt (phần xám)" is misleading (25.0–28.0).**
- The grey wedge is the growing lag **angle**. It goes 50° → 100° → 140° over the sampled frames.
- A viewer will read it as "22 % of the circle".
- **Fix:** change the sublabel to "trượt: rôto chậm hơn" and add a small tag on the wedge, "rôto tụt lại". Or show two lap counters, field and rotor, so 22 % reads as a speed ratio.

**S6. The caption lags the knob arrow (44.5).**
- The yellow arrow already points **down** (push in), but the caption still says "Kéo núm lên: bánh răng nhả, đầu quạt đứng yên".
- **Fix:** switch the caption to "Ấn núm xuống: …" on the same frame the arrow flips. Or show the down arrow only after the caption changes.

**S7. The gear mesh is still ambiguous (40.0–46.0).**
- The worm wheel (r ≈ 39 px) overlaps the big gear (r ≈ 47 px) by about 23 px. The pinion that actually drives the big gear sits hidden under the worm wheel.
- To a 12-year-old the worm wheel's outer teeth seem to mesh with the big gear.
- **Fix:** do one of the following.
  - Separate the centres so the worm wheel's tips clear the big gear, and draw the pinion teeth visibly meshing.
  - Or make the worm wheel semi-transparent where it overlaps, with a short tag "bánh nhỏ cùng trục".

**S8. Text is still too small (the round-1 #20 floor is not met).**
- These strings measure about 9–12 px tall including accents and descenders at half scale, so about 11 px font, about 22 px full-res:
  - "cuộn đề đi trước ¼ chu kỳ = 90°" (17.5–22.0);
  - all stat sublabels ("dòng cuộn đề", "tụ thường gặp", "rôto chỉ rung, kêu ù" and others);
  - "thanh nhôm" and "trong thanh nhôm";
  - "phóng to ≈×5 / ×6 · nhìn theo đầu quạt";
  - "nhìn từ trên: ≈90°";
  - "ra phía trước";
  - "hình 2 cực đơn giản".
- **Fix:** raise every on-screen string to at least 24 px full (12 px half).
  - Drop sublabels where the space is not there, for example "thanh nhôm" under "Rôto lồng sóc" and "trong thanh nhôm".
  - Shorten "cuộn đề đi trước ¼ chu kỳ = 90°" to "đề đi trước ¼ chu kỳ".

**S9. "Tai cố định ở cổ" is too long and its leader too long (41.5–46.0).**
- The label is 5 words; the house rule for part labels is 1–2 words.
- It sits about 4 px under the zoom chip.
- Its leader runs about 330 px diagonally, across the worm shaft and the corner of the worm, past the "Trục vít" leader with only about 20 px between them.
- **Fix:** rename it "**Tai cổ**" or "**Cổ (đứng yên)**". Move the panel up, or shrink it, so the ear sits near y 1200–1240 full. The label can then go beside it with a short leader.

### NICE

- **N1 (carried over from round 1, #28).** At 4.0 the scene-1 air rings still bulge to the left of the guard while the fan faces the viewer. Draw them as concentric rings centred on the hub.
- **N2 (carried over from round 1, #29).** In the exploded view (7.0–10.0) the blade span is 0,72 of the guard; the real ratio is 0,87. Lengthen the blades.
  - Also, "phóng to ≈×1,8" measures about ×2,0–2,1 against scene 1: guard height 198 px → 408 px. Change it to "≈×2".
- **N3. Leader anchors cover the ⊙/⊗ symbols.**
  - The "Cuộn chạy" and "Cuộn đề" leader dots sit right on top of a coil's ⊙/⊗ symbol (13.0–22.0).
  - Anchor them on the coil's outer edge instead.
- **N4. "Gió / ra phía trước" leader (47.5–50.5).**
  - At 50.5 the leader stretches about 360 px across the guard and motor housing to the air on the right.
  - At 47.5 the label text sits inside the blue air cloud.
  - Keep the anchor on the nearest air ring, or let the label follow the air side.
- **N5. Ending wedge.**
  - In the sampled ending frames the wedge sweeps from the centre to the left only, so the right-hand person is never cooled. The ending runs ≈5 s and one swing is ≈8 s.
  - Start the ending with the wedge at the right extreme. It then crosses all three people within about 4 s, which shows "khắp phòng".
  - The wedge also runs under the "Gió quét ≈90° khắp phòng" caption. Clip it above the caption, or give the caption a dark backing.
- **N6. Unlit cuộn đề colour.**
  - Unlit cuộn đề coils are brown in 11.5–16.0 and 29.5–32.5, but dull green at 23.5.
  - Pick one "no current" look, for example the same dim teal everywhere.
  - Keep a minimum glow on the capacitor outline when đề current crosses zero, so the 23.5 cut does not look like the capacitor died.
- **N7. Units and ≈.**
  - "v/ph" (17.5, 25.0) and "vòng/phút" (elsewhere) are mixed; use one.
  - The speed stat shows "≈1 172" while the row below shows "1 172". Drop the ≈ on the spec value, or use "≈1 170" in both.
- **N8. "lượt" is ambiguous.**
  - "≈8 s mỗi lượt" could mean one way. Research defines it as a full left-right-left cycle.
  - Use "≈8 s một vòng qua lại" (40.0–46.0, 47.5–50.5).
- **N9. Title length.**
  - Several titles are 5 syllables, against the 2–4 word rule: "Chỉ 1 cuộn: không quay", "Tụ chết: chỉ kêu ù", "3 nút, 3 tốc độ", "Tụ làm lệch pha 90°".
  - Acceptable, but "Một cuộn: đứng yên" or "Tụ chết: kêu ù" would be tighter.
- **N10. "Cánh quạt" leader (7.0–10.0).** It runs over the dark hub block down to the lower blade tip. End it on the upper blade, clear of the hub.

---

## 3. Checks that passed

**Safe area**
- All text is within x 60–443 and y 165–622 at half scale, which is x 120–886 and y 330–1244 full.
- Below y 420 half, every label ends at x ≤ 385 half (770 full). These sit exactly on the line: "Tuốc năng", "Bánh răng", "Thanh truyền", "Tụ điện", "Tụ hỏng", "Cuộn đề", "Phím số" and "Stato".
- Only drawings appear below y 624 half.

**Titles**
- Exactly one title per scene.
- No ghosts at the cuts: 5.5, 11.5, 17.5, 23.5, 29.5, 34.0, 40.0, 47.5 and 52.0.

**Speed tags**
- Every scene has one: "tốc độ thật", "làm chậm ×125", "cánh: làm chậm ×20", "phóng to ≈×…", and "tốc độ minh hoạ" on the backward run.

**Number honesty**
- Every estimate carries ≈: ≈1,5 µF, ≈78 %, ≈22 %, ≈150 : 1, ≈8 s, ≈2–3 °C, ≈100 đ, ≈50 W, ≈11 cm, ≈46 cm and ≈1,3 m.
- The spec figures match research: 40 cm, 764/≈960/1 172, 3,8 m/s and 63 m³.
- ≈100 đ/h checks out: 50 W × 1 901–2 160 đ/kWh ≈ 95–108 đ.

**Physics**
- One-coil field pulses on one line, and its length tracks the cuộn chạy wave.
- With the capacitor:
  - the field angle matches (đề, chạy) at all four samples;
  - it turns counter-clockwise at 216° per 1,5 s (2,5 s/rev, which is ×125 of 50 Hz for 2 poles);
  - the ⊙/⊗ patterns give the correct field direction by the right-hand rule.
- The rotor turns about 165–170° per 1,5 s, which is ≈0,78 of field speed. It matches 22 % slip.
- The force arrows are tangential and point counter-clockwise.
- Pulling the knob up stops the crank (43.0 → 44.5 same angle) and lights the disengaged pinion.
- The ear arm pivots about the fixed neck axis in the head frame.

**Colour**
- Colours are consistent: purple for field, orange for cuộn chạy and current, teal for cuộn đề, yellow for force and push, blue for air and cooling, red for fault and warning.

**Ending**
- It runs from ≤52.0 to 56.5 s, so ≥4,5 s.
- It shows the purpose ("làm mát người, không làm lạnh phòng") and the result (≈2–3 °C, ≈50 W, ≈100 đ/giờ, the heat caveat, the swept wedge with the cooled person marked).
- It ends on a one-sentence role line and the channel name, clear of the drawing.

**Other**
- No textbook names anywhere.
- Vietnamese spelling and diacritics are correct throughout. No typos were found.
