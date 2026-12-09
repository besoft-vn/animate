# Independent visual review: may-giat-hyperframes (review1)

I looked only at the 37 PNG frames (540 wide, so ×2 for full-res coordinates) plus some extra full-res frames taken from `renders/final.mp4`: 15.3, 18.0–18.6, 24.0, 29–34 (every 0.5 s), 36.0, 36.5, and 41.6–46.8 (every 0.2 s). The facts were checked against `research.md` and the rules against `channel/HYPERFRAMES.md`. Coordinates below are half-scale unless marked "full".

**Overall:** the video follows the house structure: outside (0–5), cutaway (5–11), fill (11–16), wash (16–23), motor reversal (23–29), clutch (29–35), drain + spin (35–42), unbalance/E3 (42–47), program timeline (47–51) and result (51–56.5). Most numbers match research and are marked ≈ where they are estimates. Every scene has a speed tag except the ending. Safe area and text size are fine, there is one title per frame, and no textbook is named. The main problems:
- one wrong number on a stat card (reversals per minute);
- the clutch scene never shows the drain motor pulling the lever, and its water line runs through the drain motor;
- a leader that misses the anti-vibration switch;
- a set of label collisions and small continuity glitches.

---

## MUST-FIX

1. **"≈20 lần đảo/phút" contradicts "≈1 s · ≈0,5 s" on the same card (16.0–23.0).**
   - quay 1 s + nghỉ 0,5 s means one reversal every 1,5 s, which is **≈40 reversals per minute**. The animation agrees: the speed graph and top view repeat every 3 s, with two reversals per period.
   - The research's "20/phút" counts full back-and-forth cycles, not reversals ("lần đảo").
   - **Fix:** change it to "≈40 · lần đảo/phút", or keep 20 and relabel it "chu kỳ thuận–nghịch/phút". Check any other place that uses ≈300 reversals per wash; the correct figure is ≈600.

2. **The clutch scene does not show its own claim, "mô-tơ xả kéo cần → nhả phanh" (31.0–35.0).**
   - I compared frames every 0.5 s from 29.0 to 34.0. The link from "Mô-tơ xả" to the clutch lever (full ≈ x 300–440, y 1100–1130) does not move.
   - The only cues for the GIẶT → VẮT switch are a white outline on the brake band and the stat text changing to "khoá".
   - A blue dashed water line appears and runs vertically **through the body of the drain motor** (x ≈ 122). That reads as water flowing through a motor.
   - The white box above it (presumably the van xả) has no label in this scene.
   - **Fix:**
     - Animate the pull: the drain motor's arm moves ≈20–30 px, the wire tightens and the clutch lever rotates.
     - At the same moment, open the brake band visibly (a gap appears) and draw a lock pin or collar joining the inner and outer shafts.
     - Label the white box "Van xả" and run the water line from it down a hose beside the motor, never through it.
     - Optionally add a small "1 lần kéo: xả + nhả phanh + khoá trục" tag.

3. **The "Công tắc chống rung" leader points at the tub rim, not the switch (43.0–47.0).**
   - The leader ends at ≈ (400, 850) on the tub's outer ring.
   - The switch is the small bar in the cabinet corner at ≈ (410–425, 895–925), the one that glows red at 45.0.
   - **Fix:** end the leader on the switch bar, e.g. bring the label down-right and point to ≈ (418, 905) half (full ≈ 836, 1810). The label can stay at y ≈ 990 full, because only the line goes below 1248.

---

## SHOULD-FIX

4. **Side-view ⊙/⊗ symbols contradict the top view (16.0–23.0).**
   - In the normal top view (front of the machine at the bottom of the inset), a clockwise turn moves the left wall away from the viewer (⊗) and the right wall toward the viewer (⊙).
   - The video pairs the clockwise top-view arrow (+130) with ⊙ on the left and ⊗ on the right (17.5, 20.5), and the counter-clockwise arrow (−130) with ⊗ on the left (18.0–19.0, 22.0). Both pairings are inverted.
   - The top-view clothes do follow the arrow: I checked at 18.0, 18.3 and 18.6, and purple goes from the top to the left during the counter-clockwise run.
   - **Fix:** swap the two symbols in both states, or say in the inset that the top view has the front at the top.

5. **The pulsator speed differs between scenes: "≈130" in the wash scene and "≈140 v/ph mâm giặt" in the clutch scene (29.5–31.0).**
   - The research gives ≈130 (patent range) for the screen and ≈140 from 700 / 5.
   - **Fix:** use one number. "≈140" makes the chain arithmetic (1 400 → 2 : 1 → 5 : 1) add up, so I would use ≈140 in the wash scene and its graph as well.

6. **The clutch subtitle says "động cơ → dây curoa → ly hợp → lồng" while the note says only the mâm turns (29.5–31.0).**
   - **Fix:** "động cơ → dây curoa → ly hợp → mâm / lồng". Or make the last word change with the state: "→ mâm" in GIẶT and "→ cả lồng" in VẮT.

7. **Clutch-scene labels (29.5–35.0).**
   - The "Ly hợp" leader ends on the big pulley's rim (full ≈ 395, 1130), not on the gearbox body with the planetary gears (full ≈ 440, 1080).
   - "Má phanh / giữ lồng" sits on top of the hatched tub wall (the "M" is over the hatching at full x ≈ 15–30 within the drawing).
   - **Fix:**
     - Point "Ly hợp" at the round gearbox housing.
     - Move "Má phanh" left or up into clear space, inside x ≥ 120 full and clear of the tub wall, or give it a dark backing plate.

8. **Open circuit in the motor diagram (23.5–28.0).**
   - The lower lead of the 220 V source runs right to ≈ (130, 505) and stops. No wire returns from the coils' common lead, so no current could flow.
   - The orange wire also runs straight through the "220 V" text, between "220" and "V".
   - **Fix:**
     - Run the lower lead into the motor box to a common point that joins Cuộn A and Cuộn B. A short label "chung" is optional.
     - Move "220 V" to the left of the source symbol so no wire crosses it.

9. **E3 is on screen for only ≈1 s, and the lump label arrives late (42.0–47.0).**
   - With 0.2 s sampling, the display shows "E3" only from ≈44.8 to ≈45.7. The rest of the scene shows "12" with no explanation.
   - "Đồ dồn một bên" fades in only at ≈45.0, although the red lump has been orbiting since ≈42.6.
   - At 45.5 the note already says "Cách sửa…" while the display still says E3, and at 46.0 a red impact ring stays on screen after the clothes are spread.
   - **Fix:**
     - Label the lump as soon as it appears.
     - Hold E3 for at least 1,5–2 s, then show the fix, then clear the red ring before the clothes spread.
     - If the "12" is minutes remaining, add a small "phút còn lại" under it.

10. **"≈540 N ở 700 v/ph" sits next to a scene running at ≈100 v/ph, "tốc độ thật" (43.0–47.0).**
    - The yellow arrow is drawn while the tub turns at ≈100 v/ph, where the research gives only ≈11 N. A viewer will read the arrow as 540 N.
    - **Fix:** say both: "≈11 N ở 100 v/ph → ≈540 N ở 700 v/ph", or label the arrow "lực lệch tâm" without a value and keep 540 N clearly tied to 700.

11. **The tub drawing passes through the cabinet wall (44.5).**
    - The tub's outer ring reaches x ≈ 96, while the cabinet frame's inner edge is at ≈ 105.
    - **Fix:** clamp the orbit so the ring touches the wall, and flash the contact point where it hits ("va vào vỏ"). The current overlap looks like a rendering error.

12. **Clothes are already pressed to the wall at 0 v/ph (37.0).**
    - At 36.5 the side view shows the clothes lying on the bottom. At 37.0 the top view shows a perfect ring against the wall while the stats read "0 v/ph · ≈0 g".
    - **Fix:** start the top view with the clothes in a loose pile near the middle. Let them slide out to the wall during spin-up (the "tăng tốc" segment), reaching the ring by ≈300 v/ph.

13. **The yellow "wall pushes cloth inward" arrows start from the wrong ring (38.5–41.5).**
    - The arrows begin at the inner dark ring, inside the clothes, and point to the centre. The leader "Thành lồng đẩy vải vào" therefore suggests that ring is the wall.
    - The perforated basket wall is the dashed circle outside the clothes.
    - **Fix:** start each arrow on the dashed wall and draw it through the cloth band toward the centre. Or keep them short, on the outer face of the cloth.

14. **Wash-scene labels sit inside the cutaway (16.0–23.0).**
    - "Mâm giặt" (x ≈ 80–150, y 612) sits over the tub and basket wall lines.
    - The baseline of "Lồng giặt" (x ≈ 318–380) touches the water-surface line at y ≈ 622.
    - The "Mâm giặt" leader crosses a clothing item on its way to the pulsator.
    - **Fix:** put both labels on dark backing pills, or move them above the water line into the empty band at y ≈ 560–590, and route the Mâm giặt leader down the gap between the clothes.

15. **Labels collide in the cutaway (8.5–10.0).**
    - "Vành cân bằng" (y ≈ 390) and "Vỏ máy" (y ≈ 410) are right-aligned and touch, so they read as one label "Vành cân bằng Vỏ máy". Their leaders run almost side by side.
    - At 10.0, the "Ly hợp" and "Dây curoa" leaders converge and run within ≈15 px of each other near the pulleys. Both cross the basket and pulsator.
    - **Fix:**
      - Fade "Vỏ máy" out before "Vành cân bằng" arrives, or move "Vành cân bằng" to the left side.
      - For the drive parts, stagger the labels left (Van xả, Ly hợp) and right (Dây curoa, Động cơ) so that no two leaders are closer than ≈20 px.

16. **The ending has no speed tag and no visual link from the machine to the clothes line (51.3–56.5).**
    - Every other scene carries a tag, but the ending has none.
    - The clothes simply appear on the line while the machine shows "End".
    - **Fix:**
      - Add a "tốc độ thật" chip.
      - Show 1–2 s of clothes lifting out of the open lid and onto the line. Or add a chip such as "còn ≈⅓ nước → phơi mau khô" ([E], so keep the ≈) to make the result concrete.

---

## NICE

17. **"≈0 L / ≈0 cm" at the start of the fill (11.5).** "≈0" looks odd. Show "0 L" and "0 cm" until the value is greater than 0.

18. **Duplicate wording in scene 2 (5.5–10.0).** The chip says "đúng tỉ lệ" and the subtitle says "cắt dọc, đúng tỉ lệ". Make the subtitle something like "cắt dọc, nhìn từ trước".
    - The top cover floats about 25 px above the cabinet (7.0–10.0), which is an exploded detail inside a "to scale" scene. Either close it or add a tiny "nắp nhấc lên".

19. **Direction words are not linked between scenes.** The wash stat says "chiều 1 / chiều 2", while the motor scene uses "Thuận / Nghịch", where Thuận is counter-clockwise and the wash "+" is clockwise in the top view.
    - Use "thuận / nghịch" in the wash stat too. Keep the sign convention consistent, or add "(nhìn từ dưới)" to the motor if it is drawn from below.

20. **Two-pole drawing next to "≈1 400 v/ph" (23.5–28.0).** "hình 2 cực đơn giản" is good. Add "máy thật 4 cực" so that 1 400 v/ph does not look inconsistent with the drawing.

21. **The coil colours swap with the state (23.5 vs 26.5).** "Cuộn A" turns from orange to teal. This is intentional, since teal marks the coil behind the capacitor, but say it once: a small key "cam = nối thẳng, xanh = qua tụ".

22. **Motor terms are mixed.** The main motor is called "Động cơ" in the labels and "mô-tơ" in the program scene ("mô-tơ chạy", "Mô-tơ chạy ngắt quãng"), while "Mô-tơ xả" is the drain motor. Use "động cơ" for the main motor everywhere and keep "mô-tơ xả" only for the drain motor.

23. **"mã lỗi (Toshiba)" (45.0–47.0).** The research says codes vary by model. Use "mã lỗi (máy Toshiba này)", or keep it as is and accept the small risk.

24. **Water price basis (52.0–56.5).** "≈1 200 đ tiền nước" uses the Hà Nội 2024 tariff. If space allows, add "(giá nước Hà Nội)" to the sublabel.

25. **Scene 1 leader (1.0).** The "Bảng điều khiển" leader ends on the falling purple garment, not on the panel. Its end dot should sit on the panel face, to the right of the buttons, in every frame.

26. **The weighing step is missing from the timeline (47.5–50.5).** "Cân đồ, cấp nước" has no motor-on ticks, but the research says the machine turns the load both ways to weigh it. Add a couple of short ticks at the start.

---

## Checks that passed

- **Safe area:** all text is within y 288–1248 and x 120–888 full. The lowest labels ("Ly hợp", "Dây curoa", "Mô-tơ xả") are at y ≈ 1230 full. Below y 840 nothing passes x 780 ("Thùng ngoài / hứng nước" ends at ≈760). Only drawings and leader lines go below 1248.
- **Text size:** all strings, including the stat sublabels, "hình 2 cực đơn giản", "+130/−130" and "khí bị nén", are at least ≈22–24 px full.
- **Titles:** there is one title per scene, the cuts are clean, and the kickers name topics ("CẤU TẠO", "BƯỚC 1", "ĐỘNG CƠ", "TRUYỀN ĐỘNG", "LỖI THƯỜNG GẶP", "CHƯƠNG TRÌNH CHUẨN", "KẾT QUẢ"). Subtitles are 36 characters or fewer.
- **No textbook names** appear on screen.
- **Numbers vs research:**
  - The following match: 8 kg, 52 phút, 137 L, ≈45 L / ≈30 cm, ≈44 cm, 94 cm, 4 thanh treo, ≈10–14 µF (marked "thường gặp"), ≈1 400 v/ph, ≈2 : 1, ≈5 : 1, 700 v/ph, ω = 73 rad/s, 11,7 vòng/s, r ≈ 0,22 m, a ≈ 1 180 m/s² ≈ 120 g, ≈58 km/h, 0,5 kg marked "minh hoạ", ≈100 v/ph at resonance, ≈33 Wh, ≈100 đ, ≈1 200 đ, and "thời lượng từng bước: minh hoạ".
  - Fill level against volume is consistent: 37 L ↔ 25 cm and 45 L ↔ 30 cm.
  - "Mô-tơ chạy ngắt quãng, không chạy liền 52 phút" correctly heads off the 400 W × 52 min misreading.
- **Speed tags are plausible:**
  - fill ×60, from ≈4 s on screen for 3–4 min;
  - spin-up ×60, from ≈1,5 s for ≈90 s;
  - program ×900, from ≈3,5 s for 52 min;
  - motor field ×125, measured ≈0,4 rev/s on a 2-pole drawing at 50 Hz;
  - the unbalance orbit at "tốc độ thật" measured ≈1,7 rev/s, which is 100 v/ph.
- **Physics shown correctly:**
  - the wash flow rolls up the walls and down the centre;
  - the wash graph has a 3 s period and the top-view clothes follow the arrow;
  - the motor field turns counter-clockwise with "Thuận" (capacitor on B) and clockwise with "Nghịch" (capacitor on A), matching the note lines, and the switch wiring puts the capacitor in series with the correct coil;
  - spin droplets leave tangentially into the outer tub;
  - the centripetal arrows point inward, the right way;
  - the drain runs by gravity out of the van xả before the spin;
  - in the fault scene the tub centre orbits, it hits, E3 shows, the basket stops, and the clothes are spread before the spin resumes.
- **Proportions:** the cutaway is close to scale. Cabinet 515 mm ↔ ≈234 px gives basket ≈45 cm, depth ≈42 cm, pulsator ≈31 cm and water ≈31 cm. The top-view basket is ≈44 cm, the pulleys are ≈2 : 1, and the motor is ≈11 cm.
- **Colours:** cyan = water, yellow = force (centrifugal stat, wall push, 540 N arrow), red = warning and fault (lump, E3, warning line), orange = electricity (current, Wh, đ điện, "mô-tơ chạy"). These are consistent throughout.
- **Ending:** ≈5 s. It shows the result (clean, nearly dry, dripping clothes on a line; 8 kg, 52 phút, ≈100 đ, ≈1 200 đ, 700 v/ph ≈120 g) and closes on a one-sentence role line, "Đảo chiều để giặt sạch, quay thật nhanh để vắt gần khô.", with the channel name in clear space.
- **Vietnamese:** spelling and diacritics are correct throughout. The only wording issues are items 6, 19 and 22.
