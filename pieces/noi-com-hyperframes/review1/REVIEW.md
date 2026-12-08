# REVIEW 1: Nồi cơm điện (HyperFrames), independent visual review

Reviewed only the 37 PNG frames in this folder (540 px wide, one every 1,5 s). Coordinates below are in the **half-size frame** unless they are marked "full". Facts were checked against `research.md`; house rules against `channel/HYPERFRAMES.md`.

**Overall.** The story is strong and the structure is right: exterior, then 5 parts, then the magnetic switch, then the heat-up graph, then the 100 °C plateau, then the Curie trip, then keep-warm, then the warning, then the end card. The graph with the dashed "ngưỡng ngắt ≈103 °C" line works well, and the plateau sitting just under that line is the key idea. Number honesty is mostly good (≈, "minh hoạ", and 103 °C is never tied to Sharp). Safe area passes everywhere.

The main defects:
- Leader lines run through the text of other labels. The same layout bug appears in five scenes.
- The lever mechanics are not physically readable.
- A few colour, ghost and readability issues.

---

## MUST-FIX

### 1. Leader lines cross other labels' text (recurring stacked-label bug)
In every scene with two labels stacked on the left, the upper label's leader line runs straight through the lower label's text.

| Frames | Upper label: its line crosses the lower label |
|---|---|
| 20.5–34.0 | **"Gạo" / "Gạo nở"**: the line crosses "**Mực nước**" (through "Mực", x≈75–85, y≈612) |
| 35.5–41.5 | **"Ferit"**: the line crosses "**Tiếp điểm**" (through "Tiếp"). From 37.0 on, the "Ferit" and "Tiếp điểm" leaders also form an X just below the labels. |
| 44.5–46.0 | **"Cơm chín"**: the line crosses "**Lưỡng kim**" (through "Lưỡng") |
| 49.0–50.5 | **"Hạt cơm kẹt"** (red): the line crosses "**Mâm nóng**" (through "Mâm") |

**Fix.** Choose one approach:
- Put the label whose target is farther to the right on the **lower** row and the one whose target is farther left on the **upper** row, so the leaders never cross.
- Or start each leader at the label's **right** end and route the lower label's leader first.
- Or move one of the pair to the right-hand label column. "Tiếp điểm", "Lưỡng kim" and "Mâm nóng" can all start from the left edge of their own row without crossing anything.

Check with a rule: no leader segment may intersect any text bounding box except its own.

### 2. Right-hand labels in the switch zoom collide (13.0–17.5, 37.0–41.5)
**13.0–17.5:**
- The "**Đáy nồi**" leader (from x≈380, y≈435 to the pot bottom at x≈435, y≈567) passes through the end of "**Nam châm**" (the "m").
- The "Nam châm" leader starts at almost the same point, so the two lines form an X right at the label.
- "Nam châm" also sits on the **blue water band**. That gives low contrast, and it reads as if the magnet were in the water.

**37.0–41.5:**
- "**Nam châm**" and "**Lò xo**" are stacked at x≈318–390.
- Their leaders start 25 px apart, run almost parallel, and cross near the top.

**Fix.**
- Move "Đáy nồi" to the left column, or above the zoom box with its leader going straight down.
- Put "Nam châm" on the dark area beside the magnet at its own height (around y≈620), not up in the water band.
- In 37–41.5, put "Lò xo" on the left side of the spring, or stagger it so its leader starts below "Nam châm"'s leader and stays below it.

### 3. The lever (cần gạt) is physically unreadable, and wrong after the trip (13.0–17.5, 35.5–50.5)
**Before the trip:**
- No fixed **pivot** is drawn. The only circle is at the right-hand end, and it moves (x 427 → 436 between 13.0 and 14.5).
- The yellow "push" arrow presses down at x≈360, which is right of centre. With no pivot shown, a viewer cannot see why pressing there lifts the magnet on the left.

**After the trip (40.0, 41.5):**
- The whole lever **translates downward**: the left end goes from y≈885 to 945 and the right end from y≈900 to 920.
- The yellow **down** arrow is still on the lever.
- On a real cooker the front button **pops UP** on the "cạch". That is the one thing a viewer has seen in real life, and it is not shown.
- At 41.5 and 50.5 the lever is pressed against or clipped by the bottom edge of the zoom box (y≈950).

**Fix.**
- Draw a fixed fulcrum (a small triangle or bracket) between the rod and the push point.
- Keep the push arrow only while the finger presses (13.0–16.0). At 17.5 the caption already says "thả tay", so fade the arrow there.
- At the trip:
  - The magnet end drops and the button end visibly **rises**.
  - Add a small yellow up-arrow or a "bật lên" tick at the button end.
  - Optionally cut for 0,5 s to the exterior lever popping up with đèn NẤU going off and đèn Ủ coming on.
- Shift the zoom content up about 20 px so the lever never touches the frame edge.

---

## SHOULD-FIX

### 4. The "why" is never said in words at the trip (35.5–41.5)
The subtitle "nồi cơ phổ biến: ≈103 °C (sôi + vài độ)" is a spec, not a reason. A 12-year-old needs the causal step: *còn nước → kẹt 100 °C → chưa ngắt; hết nước → nóng quá 100 °C → tới ≈103 °C → ferit mất từ tính.* "Điểm Curie" is also never put in plain words.

**Fix.**
- Subtitle: **"hết nước → nóng vượt 100 °C"**.
- Move the caveat "nồi cơ phổ biến ≈103 °C" into the info row or onto the graph label.
- Card line: **"≈103 °C (điểm Curie): ferit thôi hút nam châm"**.

### 5. Live readouts show simulated values as if measured
Frames: 19.0–46.0 and 35.5–41.5.
- The "đáy nồi" temperatures carry one-decimal precision (100,1 · 100,9 · 101,9 · 103,5 · **106,0 °C**) with no ≈ and no "minh hoạ".
- 106 °C after the click is an overshoot estimate ([E] in research).
- The mass readouts correctly carry ≈. The temperatures and the keep-warm "73 °C" / "71 °C" do not.

**Fix.** Add "minh hoạ" under the "đáy nồi" readout (as is already done for "lực minh hoạ"), or round to whole degrees with ≈ after the trip.

### 6. The copper contact arm uses the power colour while the switch is open
Frames: 13.0–14.5, 40.0–41.5 and 50.5.
- The moving contact arm is drawn orange/copper even when the status says **MỞ**, so it reads as "current flowing".
- Orange should mean electric power or heat.

**Fix.** Draw the arm in neutral bronze or grey. Turn it orange (with the dashed current) only while the contacts are closed.

### 7. Graph kink at 90 °C suggests heating speeds up near the boil
Frames: 26.5–46.0, and 49.0–50.5 (red curve).
- The broken y-axis (20–80 compressed, 90–103 stretched) makes the ramp bend **upward** at 90 °C. Physically the ramp is straight or slightly slower near 100 °C.
- Tick labels "90" and "80" are almost touching (y≈460 / 470).

**Fix.** Use one linear scale from 20 to 110 °C; at a graph height of about 150 px, 3 °C is still visible. Alternatively, keep the break but plot the curve on a single scale and draw the break symbol across the curve too. Space the tick labels at least 14 px apart.

### 8. Transition ghosting (5.5, 19.0)
- **5.5:** the exterior cooker and the cutaway are double-exposed at about 50/50, with two lids and two lamps.
- **19.0:** three layers are visible at once: the opaque graph panel, the old zoom box (magnet and lever) and the new cutaway underneath.

**Fix.** Shorten these dissolves to ≤ 0,4 s, or fade the old layer out before the new one comes in. For 19.0, zoom out of the lens first, then slide the graph in.

### 9. Leftovers and ghosts
- **43.0–46.0:** the empty water gauge stays on the left with no label and no purpose. Fade it out after 41.5, or label it "0 g · cạn".
- **47.5–50.5:** the previous run's curve, its grey "cạch!" and the keep-warm saw-tooth stay visible (dimmed) under the new red curve. At 50.5 the grey "cạch!" sits right beside the red trip dot at about the same height, which is confusing. Clear the old curve, or dim it to ≤ 15 % and remove its "cạch!" label.
- **43.0:** after the click there is a dotted horizontal grey segment at about 107 °C across the axis break. It looks like a stray line. Draw the overshoot as a short hump that turns down, and do not draw a flat dotted run.

### 10. Small text unreadable on a phone
At full size these are about 16–20 px:
- the legend "hút" / "lò xo" (13.0–17.5, 35.5–41.5)
- "sơ đồ khối theo SGK: điện đi từ trái sang phải" (5.5–11.5). It is also jammed against the bottom of the block chips with about 2 px gap.
- graph tick labels
- "trung bình ≈30 W"

**Fix.** Use a minimum of 22 px at full size. Give the SGK caption about 8 px of clearance below the chips, or drop it: the arrows already say "left to right".

### 11. The right side of the parts diagram is crowded (10.0–11.5)
- The leaders for "Nồi nấu" (x≈396–406), "Mâm nhiệt" (x≈380) and "Điều khiển" (to x≈457) run as three near-parallel lines in a 25–60 px band.
- The "Nồi nấu" leader grazes the end of "bộ phận sinh nhiệt".

**Fix.**
- Move "Mâm nhiệt" to the left column; its target is the plate, which spans the full width.
- Or point "Mâm nhiệt" at the left half of the plate.

### 12. The rice and water fill looks too low for 2 cups (7.0–34.0)
- The water and rice occupy about 16 % of the pot's inner height (y≈840–868 of 690–868).
- 320 g rice plus 480 g water is about 0,7 L in a 1,8 L pot, which is roughly 35–40 % of the height.
- The thin layer also makes the "water level falls" beat hard to see in the pot itself; the side gauge does all the work.

**Fix.** Raise the raw fill to about 35 % so the water layer has room to visibly shrink between 28.0 and 34.0.

### 13. The end-card mini graph omits the hook to 103 °C (52.0–55.5)
- The curve goes straight from the 100 °C plateau down into keep-warm.
- It never touches the dashed "ngắt ≈103 °C" line, which is the whole point of the video.

**Fix.** Add the short rise from the plateau to the dashed line, with a small dot and "cạch" at the touch point, before the drop.

### 14. The keep-warm colour is inconsistent
- Keep-warm is **grey/orange** on the main graph (43.0–46.0) but **green** on the end-card graph (52.0).
- The đèn Ủ lamp is green throughout. Green is not one of the defined colour meanings.

**Fix.** Pick one colour. Green works if it is defined as "Ủ / giữ ấm" and used for both graphs, the lamp and the label "Tự ủ".

---

## NICE

15. **Hít! chip placement (16.0–17.5).** The chip is at the far left (x≈90–137, y≈578), next to "Tiếp điểm", while the magnet–ferrite contact is at the centre (x≈270, y≈600). Move it next to the magnet/ferrite face.
16. **"ủ (nén)" (19.0–50.5).** A child will not read "nén" as "compressed axis". Use "ủ (rút gọn)" or "ủ →".
17. **"~700 W" (1.0–4.0).** The info row uses `~` while the rest of the video uses `≈`. 700 W is a verified spec for the KSH-218, so write "700 W".
18. **"tua nhanh" with no factor (43.0–46.0).** Every other scene shows ×N. Add "tua nhanh ×N" here too.
19. **Labels flush against the safe edge.** Many labels end exactly at x = 390 (780 full) below y 840 full: "Nồi nấu", "Thanh nhiệt", "Nam châm", "Lò xo", "Khe hở", "ủ (nén)". They pass, but leave a margin of about 10 px (full size).
20. **End card (52.0–55.0).**
    - The purpose ("Dùng để: nấu chín cơm, rồi tự giữ ấm") and the result ("Tự nấu – tự ngắt – tự ủ · không cần canh, không cháy") are both present, and the card is held about 5 s. Good.
    - The white marker dot loops back to the ramp at 55.0. Freeze it at the end of the curve, or on the "cạch" point, for the last 2 s.
    - Consider adding "→ cơm chín vừa, luôn ấm" to the result.
21. **The opening finger (1.0) points at nothing.** It is beside the cooker body before it reaches the lever. Start it nearer the lever.
22. **Duplicate tags (13.0–17.5).** Both a "phóng to" tag at top right and a "phóng to ≈×7" chip appear. Keep only the "≈×7" chip.
23. **Water gauge scale.** The gauge has ticks but no numbers. Add "480 g" at the top and "0" at the bottom.

---

## Checks that passed
- **Safe area:** all text is inside y 288–1248 and x 120–888 (full), and below 840 (full) text stays ≤ 780. Below 1248 there are only drawings.
- **Titles:** exactly one title per frame throughout, including the transitions.
- **Facts:**
  - 700 W, ≈3,2 A, 1,8 L, ≈8 min to 100 °C, 5 min plateau, ≈410 g absorbed and ≈70 g steamed, hồ hoá 60–80 °C, bimetal 60/80 °C, ≈30 W average keep-warm, 5 h keep-warm, ≈15 phút: all consistent with `research.md`.
  - The SGK quote is word-for-word.
  - 103 °C is presented as "nồi cơ phổ biến ≈103 °C", never as a Sharp figure.
  - The fast-forward factors (×60, ×40, ×5) are plausible for the durations shown.
- **Colour:** yellow is used for force, blue for water and steam, and red only for the warning scene. The only exceptions are #6 and #14.
- **Proportions:** the cooker's outer ratio (≈1,1 : 1) and the inner pot (Ø : depth ≈ 1,5) are plausible, the thermostat is centred in the plate, and the pot sits on the plate.
- **Vietnamese:** no spelling or diacritic errors found, and the "-oá" style ("hồ hoá", "minh hoạ") is used consistently.
