# Review 2: hop-so-tay-hyperframes / final.mp4

I reviewed images only: the 1.5 s thumbnails, the contact sheet, 20 full-resolution frames (`review2/full_*.png`), crops (`review2/crop_*.png`), and dense 4–10 fps strips of 33.4–34.4, 35.8–37.4, 38.5–50.5 and 49.5–54 s. Safe area: text inside x 120–888 and y 288–1248, and below y 840 only up to x 780.

**Verdict: fix first, one short pass.** 12 of the 15 round 1 items are fixed and 3 are partly fixed. The physics, the colour coding and the story are now right. Two things still need fixing before ship: the explanatory notes sit outside the safe area (N1), and the settled values on the final card stay up for only about 1.2 s (N2). N3 (braking from 97 to 0 km/h in about 1 s) is quick to fix and worth doing in the same pass. Everything else is polish.

---

## Round 1 items

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Pills hide kicker diacritics | **Fixed** | The pill now sits on the kicker line, right-aligned at x 705–888, y 325–368. Every kicker reads correctly: "BƯỚC 1" (17.5 s), "BƯỚC 2" (25 s), "BƯỚC 3" (33.5 s), "KẾT QUẢ" (40 s, 43 s), "ĐẢO CHIỀU" with a full grave accent (48.2 s). |
| 2 | Impossible readouts in the reverse transition | **Fixed** (a new physics issue is N3) | The car slows down in 5th: 2.840/93 → 1.720/61 → 880/25 → 800/0 by 47.3 s, with a "phanh dừng xe" pill. Only then does the label change to "xe · số lùi". It shows 1.320 → 1.500 rpm at 0 km/h, then counts 1 → 5 → 10 → 12 km/h (47.7–48.6 s). The 5th-gear pair fades to dark silhouettes before the reverse gears fade in (47.3–47.5 s). There is no ghosted double image any more. |
| 3 | 3rd and 5th flash by | **Fixed** (5th is slightly short) | Measured at 4 fps: 1st ≈1.75 s (39.25–41.0), 2nd ≈1.0 s, 3rd ≈1.0 s, 4th ≈1.0 s, 5th ≈1.75 s (44.5–46.2). The headline "Số cao: chạy nhanh" is on screen with 5th, 97 km/h and 470 N·m, and with the small driven gear (46 s). 5th is about 0.25 s short of the requested 2 s. |
| 4 | Final card does not show the trade-off | **Fixed** (timing issue is N2) | 53.9 s: two columns under "CÙNG 3.000 VÒNG/PHÚT". Số 1 shows ≈22 km/h and ≈2.050 N·m; Số 5 shows ≈97 km/h and ≈470 N·m. Each has bars and a gear-pair icon. The `tốc độ thật` pill is gone. "Vạn vật vận hành như thế nào" has its own gap at y 1224. |
| 5 | Clash inset contradicts the diagram | **Fixed** | 34.0–35.5 s: an opaque panel with the header "Nếu không có đồng tốc:". The cutaway and readout behind it are dimmed, and there is no orange. It appears after the synchronizer has matched speeds ("BẰNG TỐC ĐỘ", 33.5 s) but before "ĐÃ GÀI" (36.6 s) and before the orange flow (37.2 s+). |
| 6 | Note boxes cover the mechanism | **Fixed** (they moved out of the safe area, see N1) | The notes now sit at x 370–780, y 1436–1525, clear of the mechanism: "xe cầu trước…" (13 s), "bánh răng luôn ăn khớp…" (17.5 s), "nhả côn → xe lăn bánh" (26.5 s), "Số 2 = 1,904 : 1…" (38.5 s). No leader crosses them. |
| 7 | Text outside the safe area | **Mostly fixed** | The sync panel now spans x 120–778 with the readout stacked (25 s, 33.5 s). The H-gate has no numerals; a ring around the knob marks the active slot. Small overshoots of about 10 px remain below y 840: "Mặt côn / ma sát" reaches x ≈790 at y 930 (33.5 s); "Trục thứ cấp / đứng yên" reaches x ≈790 at y 950 (17.5 s); "quay trơn / trên ổ bi kim" reaches x ≈785 at y 1010–1050 (13 s); "5 số tiến + số lùi" reaches x ≈790 at y 843 (2.5–5.5 s). The note band is covered in N1. |
| 8 | Reverse labels | **Fixed** | 48.2 s: the label is now "Bánh răng lùi", at x 530–695, y 895, left of the gear group. Its leader ends on the idler at (672, 962). The "Số lùi 3,250 : 1" leader is vertical at x ≈808 and crosses nothing. |
| 9 | Orange overused | **Fixed** (small leftover in N6) | Kickers are grey. Pills and notes are white. "Số 1/Số 2" in the readout is white. Torque value and bar are teal. The ratio callouts are white. Orange appears only on the power path and on the readout shaft icons while power flows (38.5 s). |
| 10 | "Bộ đồng tốc" points at the wrong part | **Fixed** | 13 s: the label is white and its leader ends on the hub/sleeve body at (400, 1127). |
| 11 | Leaders in the 1→2 close-up | **Fixed** | 32.5–36 s: every label has a single leader. "Bánh răng số 2" ends on the gear body at (741, 717). "Răng vấu" ends at (653, 845). |
| 12 | Exterior view: title overlaps engine; "Cần số" leader; "Cáp số" | **Partly fixed** | The engine now starts at y ≈555, below the subtitle (ends y ≈515). The gate numeral is gone. But at 4.0 s "Cần số" sits above the gate at (550–670, 1172) with a leader about 350 px long that crosses the drive shaft (y 1228) and the top of the gate box. The "Cáp số" leader from (735, 1110) to (895, 1330) also crosses the shaft. "Hộp số / 5 số tiến + số lùi" touches the "Ly hợp" box (x 495 against x 497). |
| 13 | Brass ring drawn inside the mesh | **Fixed** | 25 s "ĐÃ GÀI": the brass hexagons are dimmed to about 30 % and the hatched sleeve teeth reach the dog teeth directly. |
| 14 | Readouts lag; floating dot; arrowheads | **Fixed** | The readout cell shows "→ 1 / đang vào số" (20.5–23.5 s) and "→ 2 / đang vào số" (32.5–36.2 s). The "Số 4" leader dot sits on the gear rim (44 s). The rotation arrowheads are staggered, one on the left gear and one on the right. One small lag remains: at 36.4 s the readout already says "Số 2 1,904 : 1" while the panel still says "BẰNG TỐC ĐỘ" for about 0.2 s. |
| 15 | Empty space in cutaway scenes | **Partly fixed** | The band at y 1400–1560 now holds the notes, but that band is the problem in N1. The column at x 920–1080 is still empty apart from the cable bracket (13–38 s). The final card leaves y 1250–1920 empty (N4). |

---

## New issues, highest priority first

### N1. The note band is outside the safe area (13–38.5 s) — must fix
The notes sit at y 1436–1540, about 190 px below the 1248 limit. On Reels, Shorts and TikTok, that band is where the caption, username and audio line appear. These notes carry the explanation ("chưa khoá thì không truyền", "nhả côn → xe lăn bánh", "Số 2 = 1,904 : 1 chạy nhanh hơn"), so losing them costs meaning. **The band is not acceptable.**

**Where the notes could go instead (pick one):**
- **(Recommended) A footer row in the readout card.** Extend the card from y 545–640 to y 545–700 and set the note as one line at y ≈655–690, x 136–870. Above y 840 that full width is allowed. Shift the cutaway down about 60 px. The part that drops further (differential and the bottom of the housing) is non-text and already outside the safe area. Shorten the two-line notes to one line, for example "luôn ăn khớp – chưa khoá thì chưa truyền" and "cầu trước: 2 trục, không trục trung gian".
- **Swap the subtitle line (y 470–520) for the note** while it is relevant, with a 0.2 s crossfade, then swap back.
- In the close-up scenes, put the note inside the sync panel above "chênh (vòng/phút)".

### N2. The final card's settled values stay up for only about 1.2 s (50–54 s) — must fix
The counters run one after another: speed first (50.0–51.5 s), then torque (51.75–52.75 s). The settled state "22 km/h · 2.050 N·m against 97 km/h · 470 N·m" therefore appears only from about 52.75 s to 54.0 s. During 51.5–52.5 s the card shows misleading pairs, for example "Số 5 ≈97 km/h · 0 N·m" (51.5 s) and "Số 1 ≈22 km/h · ≈460 N·m" (52.25 s). **Fix:** count speed and torque at the same time, in about 0.8 s. Hold the settled card for at least 2.5 s. Take the time from the reverse hold, where 12 km/h stays unchanged from 48.6 to 49.6 s, or extend the video by 1 s.

### N3. Braking from 97 to 0 km/h in about 1.1 s (46.2–47.3 s) — should fix
The readout reads 90 → 77 → 61 → 42 → 25 → 11 → 2 → 0 km/h, 0.1 s apart. That is about 24 m/s², or 2.5 g. A viewer who watches the numbers sees an impossible stop. **Fix:** either stretch the slowdown to about 2 s and drop the in-between numbers (show "97 → 0" with a quick fade), or add a "tua nhanh" tag to the `tốc độ thật` pill position for that moment. The pill currently still says "tốc độ thật" during the stop, which contradicts it.

### N4. The lower 40 % of the final card is empty (50–54 s)
Nothing appears below y 1250, and text is not allowed there. **Fix:** put non-text pictograms there that call back to the earlier scenes: the slope car under the Số 1 column and the highway car under Số 5, both at y ≈1300–1700. This makes "số thấp kéo khoẻ, số cao chạy nhanh" visible at a glance and fills the frame.

### N5. Units and terms on the final card
The columns label the N·m value "lực kéo", but everywhere else the same quantity is "mô men bánh xe". Lực kéo is a force in N, so it should not carry a torque unit. **Fix:** label it "mô men bánh xe" (or "mô men kéo"), and keep "đổi lực kéo lấy tốc độ" as the headline concept.

### N6. Orange shown with no power flowing (46.3–48.0 s)
While the readout says 0 N·m and "phanh dừng xe", the orange arrowheads (engine → clutch → gears) and the orange dotted line to the wheel stay at full strength. **Fix:** dim them to grey from the moment wheel torque reaches 0. Bring them back when reverse torque starts (≈48.0 s, 370 N·m).

### N7. The title collides with the readout while sliding in (47.4–47.6 s)
At 47.5 s the reverse title block is about 26 px low. "ĐẢO CHIỀU" sits at y 372 while the pill stays at y 347, and the subtitle "thêm bánh răng trung gian → đảo chiều" sits on the readout's top border (baseline ≈535, card top 545). At 47.4 s the outgoing and incoming titles overlap faintly. **Fix:** fade the title in place without the vertical slide, or start the slide from above. Finish fading the old title out before the new one starts.

### N8. Ghosted frames during transitions (low priority)
- **37.2 s:** during the zoom-out, the orange cutaway is drawn over the close-up stripes for about 0.3 s. Cut or fade the close-up fully before the orange appears.
- **49.75–49.8 s:** the titles and labels have already left but the readout and gears remain, so the top band is empty. The new title "Hộp số:" fades in over the old readout. Exit the whole reverse scene together, then bring in the card.
- **33.65 s:** one bare close-up frame between the sync panel and the inset. This is acceptable.

### N9. Remaining leader and label overlaps (low priority)
- **4.0 s:** fix "Cần số" and "Cáp số" as described in item 12. Put "Cần số" at x 600–760, y ≈1190, to the right of the gate, with a short leader to the knob that does not cross the shaft. Route the "Cáp số" leader above the shaft or end it on the cable above y 1200.
- **11.5–13 s:** "Ống trượt" has no leader and its box sits on top of the 3–4 sleeve hub and fork. Lift it to y ≈760 and add a short leader.
- **13 s:** the "quay trơn / trên ổ bi kim" dot sits on the bearing–gear seam. Move it to the centre of the needle-bearing block.
- **10 s:** the "Bánh răng lùi" box covers part of the 1st gear pair at x 290–330. Move it left onto the empty area in front of the clutch, or below the shaft.
- **43–49 s:** the "Bánh xe" leader and the orange dotted line run side by side into the front wheel, about 25 px apart, and end at slightly different points (x 775 and x 800 at 46.5 s). End both at the hub centre, or route the leader in from the left.
- **40 s and 48.2 s:** the pills "lên dốc · lực kéo lớn" and "xe chạy lùi" (y 1195–1245) touch the bottom of the flywheel. Raise the flywheel graphic by about 15 px, or move the pill right of the flywheel.
- Pull in the four labels that run about 10 px past x 780 below y 840 (listed under item 7).

### N10. Speed and torque colours are close (40–54 s)
Speed is mint green and torque is teal. On a phone the two hues are hard to tell apart, especially as bars. Teal is reserved for wheel torque, so change speed instead: use white, or a clearly different hue such as light blue.

### N11. Busy background behind the close-up titles (22–37 s)
In the zoomed sync scenes, the diagonal white gear stripes run behind the subtitle and the readout card (x 100–250 and x 600–680, y 470–540). For example, "đồng tốc trước, gài sau" at 25 s and "đồng tốc hãm trục sơ cấp" at 33.5 s. **Fix:** add a dark gradient scrim over y 0–560 in the close-up scenes, about 70 % at the top fading to 0.

---

## Other checks (OK)

- **Diacritics.** I checked every visible string and all are correct, including ĐẢO CHIỀU, BƯỚC, KẾT QUẢ, "khoẻ" (used consistently), "chênh ≈730 vòng/phút", "cạch!", "răng va, bật ra", "trên ổ bi kim", "BẰNG TỐC ĐỘ", "ĐÃ GÀI", "BỊ CHẶN", "đỡ tốn xăng khi chạy đường dài" and "Vạn vật vận hành như thế nào".
- **Physics.**
  - Upshift: 2.440 / 1.280 / 850 with a difference of 430 (2.440 / 1,904 ≈ 1.281), landing at 1.610 / 850.
  - Gear-by-gear road speeds and wheel torques match 140 N·m × ratio × 4,31.
  - Reverse: 1.500 rpm gives ≈12 km/h and ≈1.880 N·m.
  - Final card: 22 against 97 km/h and 2.050 against 470 N·m at 3.000 rpm.
  - Rotation directions are correct: the forward pair turns in opposite directions; in reverse, input and output turn the same way through the idler (49.8 s).
- **Colour meaning.**
  - Orange: only the engaged power path (26.5 s, 38.5 s).
  - Yellow: the force arrow on the sleeve (25 s, 32.5 s).
  - Teal: wheel torque.
  - Brass: only the blocker rings, the "vành" column and the "Vành đồng tốc" label.
- **The ending shows what the gearbox is for.** "Số thấp: kéo khoẻ" plays with the car on the slope (39–41 s). "Số cao: chạy nhanh" holds with 5th and 97 km/h (44.5–46.2 s). The final card compares both gears at the same rpm. Once N2 and N4 are done, the message is clear.
