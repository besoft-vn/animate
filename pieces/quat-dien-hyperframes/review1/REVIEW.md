# Independent visual review: quat-dien-hyperframes (review1)

I looked only at the 37 PNG frames (540 wide, so ×2 for full-res coordinates). The facts were checked against `research.md` and the rules against `channel/HYPERFRAMES.md`.

**Overall:** the structure is good: outside, then the parts, 1 coil, capacitor, rotor, dead capacitor, speeds, tuốc năng, outside again, and the result. The colours mostly follow the house rules (purple = field throughout). There are no textbook names and no text below y 1248. Most problems are leader-line collisions, a few continuity glitches, two number-honesty slips (swing period, ≈1,2 m), and an ending whose top-view diagram does not actually cool the person it labels.

---

## MUST-FIX

1. **Tuốc năng leaders are tangled (41.5, 43.0, 44.5, 46.0).**
   - The "Thanh truyền" leader (label ≈ x 293–385, y 535 half) runs almost parallel to the "Bánh vít" leader, only 5–7 px away, all the way down. It reads as a double line.
   - It also passes across the worm-wheel teeth. The "Bánh vít" leader grazes the end of the "Thanh truyền" text.
   - **Fix:** move "Thanh truyền" to the right side, low down (e.g. label at full-res x ≈ 640, y ≈ 1200, which is inside the safe area) so its leader comes up from below to the middle of the link. Alternatively, put "Bánh vít" on the right edge and "Thanh truyền" bottom-left. No two leaders may run within about 20 px of each other.

2. **"Núm tuốc năng" leader overruns its label (43.0, 44.5).**
   - Once the pull-up/push-down arrow appears, the leader extends from the knob to x ≈ 375 half. It runs just above the label text, over its diacritics, and ends in empty space.
   - At 40.0 and 46.0 it correctly stops at the label's left edge (x ≈ 282).
   - **Fix:** keep the leader end fixed at the label's left edge in every state. Place the yellow arrow so it does not push the anchor.

3. **The swing period at "tốc độ thật" contradicts "≈8–12 s" (47.5–55.0).**
   - In the outside scene, the head goes from far left (47.5) to far right (49.0) within 1.5 s.
   - In the ending inset, the air wedge goes right (52.0), then down (53.5), then right again (55.0). The main fan does the same: front, left, front.
   - These frames imply a full left-right-left cycle of about 3–6 s. The tuốc năng scene itself (crank ≈ 9 s/rev) and the chip both say ≈8–12 s, and research gives 7,5 s at speed 3.
   - **Fix:** drive the outside swing from the same clock as the crank (period ≈ 7,5–8 s at speed 3, sine ease, ±45°). Sync the inset wedge to the same angle.

4. **The ending's top view does not cool the labelled person (52.0, 53.5, 55.0).**
   - "Người thấy mát" points to the upper person (≈ 370, 412 half). That person sits above the wedge's upper edge in every sampled frame.
   - Only the lower person ever gets the blue "cooled" ring (52.0).
   - The wedge also seems to sweep only about 40–50°, not ≈90°, so "Gió mát khắp phòng" is not shown.
   - **Fix:**
     - Make the wedge's centre line sweep a true ±45° that covers both people.
     - Give each person the cooled ring while the wedge is on them.
     - Point the label at whichever person is currently cooled, or label both ("Người thấy mát" on a ring).

5. **The channel name overlaps the fan drawing (53.5, 55.0).**
   - "Vạn vật vận hành như thế nào" (y ≈ 615 half = 1230 full) sits on the guard rim and the air arcs.
   - **Fix:** move it up under the closing sentence with clear space (e.g. y ≈ 1200 full). Or shrink and lower the fan so its guard top is at y > 1270 full. Add a dark backing band under the closing text block.

6. **"điện năng" under "≈50 W" (52.0–55.0).**
   - W is power, not energy. Scene 1 correctly says "công suất".
   - **Fix:** change the sublabel to "công suất". If the energy idea is wanted, the cost chip already covers it ("≈100 đ / giờ chạy").

7. **The "Đẩy xuôi" direction contradicts the motor's running direction (31.0, 32.5).**
   - In the capacitor and rotor scenes, the field and rotor turn counter-clockwise on screen (field arrow SE, then W, then ENE every 1.5 s; the yellow forces agree).
   - In the dead-capacitor scene, "Đẩy xuôi" is a clockwise arrow and "Đẩy ngược" is counter-clockwise.
   - **Fix:** swap the two arrows and labels. Then "xuôi" is counter-clockwise, the same way the fan normally runs.

---

## SHOULD-FIX

8. **Stator snaps back to "off" at the rotor-scene cut (23.5).**
   - In the frame just after the cut, the cuộn đề coils are brown (unlit), the capacitor wires are grey and the field arrow points straight up (like the pulsating case). Meanwhile the cuộn đề wave is still drawn as live.
   - It looks for a moment like the capacitor died. It is fine again at 25.0.
   - **Fix:** carry the energised state (lit cuộn đề, orange dashed wires, rotating arrow at a continuous angle) across the cut.

9. **The 2-pole drawing sits next to "1 500 v/ph" and "làm chậm ×125" (17.5–28.0).**
   - The picture is 2-pole. At ×125 the field drawn turns once per ≈2,5 s, which is 3 000 v/ph real for 2 poles.
   - The counter says 1 500, and the rotor scene drops the "hình đơn giản 2 cực…" note.
   - **Fix:** keep a short note in the rotor scene too ("hình 2 cực, quạt thật 4 cực"). Make the chip say what is slowed: "dòng điện: chậm ×125". Or slow the drawn field to 5 s/rev and label it ×125 against 1 500 v/ph.

10. **The two currents are hard to tell apart (17.5–28.0, 34.0–38.5).**
    - Cuộn chạy is orange and cuộn đề is amber. At this size they look the same.
    - In the rotor scene, amber coils also sit next to the yellow force arrows (yellow = force).
    - **Fix:** keep both in the current family but separate them clearly. For example, cuộn chạy deep orange #F26B1D and cuộn đề pale amber #FFC46B, with a dashed wave for cuộn đề, and add small "chạy" and "đề" tags on the coils. Never use yellow for a current.

11. **No "Cuộn chạy" label in the rotating-field scene (17.5–22.0).**
    - Only "Cuộn đề", "Từ trường quay" and "Tụ điện" are labelled. A 12-year-old cannot see that there are two coil pairs at right angles.
    - **Fix:** add "Cuộn chạy" (top coils) and draw both coil axes as faint lines meeting at 90°.

12. **The "Tụ điện" leader crosses drawings (17.5–22.0).**
    - It runs from y 500 to 890 half across the stator ring, the coil and both capacitor wires.
    - **Fix:** a label cannot simply sit beside the capacitor where it is now, because the can is at y ≈ 1780 full, below the 1248 text limit. Move the capacitor up to the right of the stator (y < 1240 full) and put the label right next to it, so the leader is 30–60 px long and crosses nothing.

13. **The "Động cơ" label sits on the rear-guard lines (7.0–10.0).**
    - **Fix:** move the label up-right, above the motor box (≈ x 560, y 1150 full), with a short leader to the housing. Point at the housing edge, not at the stator block deep inside.

14. **The height figure is wrong (5.5–10.0).**
    - "≈1,2 m quạt cao" disagrees with research (F-409K 128–143 cm). The drawn fan in scene 1 is itself about 1,38 m to scale.
    - **Fix:** "≈1,3 m" or "1,3–1,4 m".

15. **"~" is used instead of "≈" (1.0–4.0, 47.5–50.5).**
    - "VD: quạt đứng 40 cm ~50 W".
    - **Fix:** use "≈50 W" everywhere, the same as the other chips.

16. **Warning text is not red (29.5–32.5).**
    - "Kêu ù, không quay → rút điện, thay tụ" is white. Red is reserved for warnings, and this is the safety line.
    - **Fix:** make that line red (or prefix it with a red ⚠).

17. **The dead-capacitor wording and layout are confusing (29.5–32.5).**
    - "mất cuộn đề" is inaccurate. The winding is still there; it loses its current.
      - **Fix:** "cuộn đề mất dòng" or "cuộn đề: 0 A".
    - The stat slot "…" at 29.5 looks like missing data.
      - **Fix:** show "?" or reveal the value with the push.
    - One crossed-out capacitor floats unwired above two motors, so it is unclear whether these are two motors or two tries.
      - **Fix:** add "cùng một quạt, thử 2 lần" (or "lần 1 / lần 2" under each motor). Draw short grey dead wires from the capacitor to each motor's cuộn đề.

18. **Slip is not visible as a gap (25.0–28.0).**
    - The rotor's white marker is tiny and unlabelled. The viewer cannot see that it lags the field. The sampled positions do lag, at about 74 % of field speed, which matches ≈22 %.
    - **Fix:** make the rotor marker larger. Label it "rôto" and put a small purple tick at the rotor rim marking the field direction. The growing angle between them is "trượt". The same marker in the 1-coil scene (11.5–16.0) also needs a label.

19. **The gear train is hard to read (40.0–46.0).**
    - The big gear lies under the worm shaft and seems to mesh directly with the worm wheel's outer teeth. The small pinion on the worm-wheel axis does not visibly touch the big gear.
    - At 40.0, "Tay quay" points at the shaft before any crank is drawn.
    - The lower lever (the fixed arm on the neck) is unlabelled, so the four-bar loop is not explained.
    - **Fix:**
      - Draw the order trục vít → bánh vít → (pinion on the same axle) → big gear, with the pinion clearly meshing and the gears not overlapping.
      - Make the crank a visible arm or pin on the big gear and label it.
      - Label the lower arm "cổ quạt (đứng yên)".
      - Optionally rotate the gearbox frame in the main view, so the head is seen swinging relative to the fixed neck.

20. **Text is about 10 px at half scale (17.5–22.0, 40.0–46.0, 11.5–16.0, 25.0–28.0).**
    - Examples: "cuộn đề đi trước ¼ chu kỳ = 90°", "nhìn từ trên: ≈90°", "thanh nhôm" and "trong thanh nhôm". The 2-pole/4-pole note line is about 11 px.
    - **Fix:** use at least 24 px full-res (12 px half) for every on-screen string. Drop "90° điện = 45° cơ" (too technical for a 12-year-old; keep "hình đơn giản 2 cực").

21. **Grammar in the capacitor title (17.5–22.0).**
    - "Tụ điện lệch pha 90°" lacks a verb.
    - **Fix:** "Tụ làm lệch pha 90°" (fits in 2–4 words).

22. **The reduction ratio is falsely precise (40.0–46.0).**
    - "≈147 : 1" comes from one unnamed fan's teardown.
    - **Fix:** "≈150 : 1" (research §6 also suggests ≈1 : 150).

---

## NICE

23. **Kickers repeat the title or chip.**
    - "TỐC ĐỘ THẬT" kicker plus "tốc độ thật" chip (47.5–50.5).
    - "TỤ ĐIỆN" kicker plus "Tụ điện…" title (17.5).
    - "TUỐC NĂNG" plus "Tuốc năng quay đầu" (40.0).
    - **Fix:** use a topic kicker such as "NGOÀI ĐỜI" or "CHẠY THẬT", and a title such as "Quay đầu 90°".

24. **Ending orientation mismatch (52.0–55.0).** The inset fan blows right and down while the big fan below blows left at the same moments. Mirror one of them so both turn the same way.

25. **"phóng to ≈×4" moved (29.5–32.5).** The chip sits top-centre instead of top-left as in the other boxes. Keep one position.

26. **Hum is not shown (11.5–16.0, 29.5–32.5).** "kêu ù" has no visual. Add a small rotor shudder (±1 px at 100 Hz, shown slowed) or "ù…" ripple marks. The "∞" or ")" glyph between the two motors at 29.5/31.0 is unreadable; replace it with a clear "ù".

27. **"Phím số" leader (2.5–4.0).** It crosses the pole near the base. Route it to the buttons from the right side instead.

28. **Air arcs in scene 1 (4.0).** The fan faces the viewer, but the blue air arcs bulge to the left. Make them concentric rings coming toward the camera.

29. **Exploded side view (7.0–10.0).** The blade span is drawn at about 0,76 of the guard height; the real ratio is 40/46 ≈ 0,87. Lengthen the blades slightly.

30. **Subtitle length (29.5).** "đẩy tay thì quay, chiều nào cũng được" is 37 characters, just over the ≈36 limit. Use "đẩy tay mới quay, chiều nào cũng được" or shorten.

31. **Ending mechanism (52.0–55.0).** Research's "mồ hôi bay hơi" (sweat evaporating) would make "≈2–3 °C cảm giác mát hơn" concrete. If there is room, add a tiny skin-and-sweat vignette, or a "Bay hơi" tag on the cooled person.

---

## Checks that passed

- **Safe area:** all text is within y 288–1248 and x 120–888. Nothing below y 840 goes past x 770 ("Tuốc năng", "Núm tuốc năng", "Cuộn đề" and "Bánh vít" reach the 770 line exactly, which is acceptable but leaves no margin). Only drawings are below 1248.
- **Titles:** there is exactly one title per scene and no doubled titles at the sampled cuts.
- **Textbook names:** none ("SGK", "Công nghệ 6") anywhere.
- **Speed labels:** every scene carries a speed or zoom label ("tốc độ thật", "làm chậm ×125", "cánh: làm chậm ×20", "phóng to ≈×…").
- **Colours:** purple is used consistently for the magnetic field, orange for currents, yellow for forces and pushes, blue for air, red for the dead capacitor.
- **Rotating field:** the field reads correctly. The 1-coil arrow only pulses on one line. With the capacitor, the cuộn đề wave leads by ≈¼ period (measured ≈85°), and the arrow keeps its length while turning steadily counter-clockwise. The rotor's sampled speed ratio (≈0,74) matches ≈22 % slip.
- **Speed circuit:** the tapped cuộn số is in series with cuộn chạy, and the capacitor is in series with cuộn đề. Speed 1 lights all the taps and speed 3 bypasses them. This is correct for the research's tapped-winding model, and the numbers are 764 / ≈960 / 1 172.
- **Ending:** it lasts ≈5 s (from about 51–52 s to 56.5 s). It states the purpose ("làm mát người, không làm lạnh phòng") and the result (≈2–3 °C, ≈50 W, ≈100 đ/giờ, extra heat noted), and ends on a one-sentence role line. Once items 3–5 are fixed it meets the rule.
- **Proportions:** scene 1 fits a real F-409K: guard ≈46 cm, total height ≈1,38 m, motor ≈11–12 cm, base ≈40 cm. The motor section in the exploded view is plausible: rotor with skewed bars, stator stack above and below, end windings, worm on the rear shaft end entering the gearbox, and the knob on top.
- **Vietnamese:** spelling and diacritics are correct throughout. The only wording issues are items 6, 17 and 21.
