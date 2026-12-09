# Independent visual review — v3 (renders/final.mp4, 55 s)

Reviewed from the 36 frames in `review-v3-1/` plus about 30 extra full-res frames pulled from `renders/final.mp4` (scene boundaries, the click, the rice-grain scene). Compared with v2 frames in `review3/`. Checked against HYPERFRAMES.md §1b and the other house rules, and against research.md. No code was read.

## Verdict on clarity

**v3 fixes the viewer's complaint ("khá rối, không biết chú ý vào đâu").** The difference from v2 is big:

| | v2 (review3) | v3 |
|---|---|---|
| Zones competing per frame | 5–6: kicker + title + subtitle + 3-number card + note line + chart + inset + cutaway | 2: title + one main visual |
| Numbers on screen | 3–6 at once, all changing | one hero number (≥ 64 px) near its subject |
| Labels | 4–6, ~22 px, all at once | 2–3, about 30 px, shown only while relevant |
| Chart | stacked on top of the cutaway all the time | its own scene (21.5–28.5 s) in place of the cutaway |
| Spotlight | none, everything equally bright | active part bright, the rest dimmed to about 35 % |

Every scene now has one short sentence title and one picture. Titles appear first on an empty stage, then the picture comes in. In most scenes you can find the point of attention in one second. 8 scenes, each 6–7.5 s, so pacing is calm.

There are three remaining clarity weak points. (1) The story never asks or answers its central question ("sao nồi biết cơm đã chín?") and never says that *water gone = rice done*. (2) The rice-grain scene (42.5–48.5 s) fails the 1-second test and makes 8 scenes. (3) The click scene has no "Ferit" label, so the title word is not tied to the picture.

### Per-scene 1-second test (title covered)

| # | Time | Title | Eye lands on | Right thing? | Competing elements | Title shown by visual? |
|---|---|---|---|---|---|---|
| 1 | 0–6 s | Ấn cần gạt: nồi bắt đầu nấu | finger on lever → orange lamp → "700 W" | Yes | 2 labels + 1 number + finger: fine | Yes |
| 2 | 6.5–13.5 s | Nam châm giữ công tắc đóng | yellow arrow on lever (right edge) and the orange lamp glow, *then* the magnet (left edge) | Partly: two focal points 700 px apart, and the magnet/ferrite meeting is small (~120 px) | 3 labels + arrow + lamp | Mostly. Magnet rises to ferrite and the lever stays down after the arrow leaves, but "giữ" is subtle |
| 3 | 14–21 s | Còn nước → kẹt ở 100 °C | big blue "100 °C", bubbles, steam | Yes | 2 labels + 1 number | Yes. Water visibly drains by 21 s |
| 4 | 21.5–28.5 s | Cạn nước → đáy vượt 100 °C | orange rising curve + "≈10x °C" counter + glow | Yes, strongest scene | chart + 1 number | Yes ("đáy" only from the title, see S-5) |
| 5 | 29–36 s | ≈103 °C: ferit hết hút → cạch! | orange "≈103 °C" over the glowing ferrite, then magnet drop, lever pops up, green lamp | Yes | number + 2 labels + arrow | Yes, but "ferit" is never labelled in this scene (M-3) |
| 6 | 36.5–42 s | Tự giữ ấm 60–80 °C | big green "60–80 °C" | Number yes. The mechanism (small on/off heat pulses) is not readable | number + sub-line + 2 labels | Partly. Title and hero number say the same thing |
| 7 | 42.5–48.5 s | Kẹt hạt cơm → ngắt sớm | red title area, blue water | **No.** The grain is a thin red line plus a dot; you cannot tell what jammed or why it trips | 2–3 labels | Weakly (M-2) |
| 8 | 48.5–55 s | Tự nấu → tự ngắt → tự ủ | closed silver cooker, green lamp, steam | Yes | 1 visual + 2 text lines | The cycle yes; the result (cooked rice) is never shown (S-4) |

### Story chain without narration

Lever pressed → magnet holds the switch → water keeps the bottom at 100 °C → water gone → bottom goes above 100 °C → ≈103 °C, ferrite lets go → click → keep warm. A viewer with no narration can follow this chain. That is much better than v2. Two links are missing:
- the **why**: no opening question, and no "cạn nước = cơm đã chín" (M-1);
- the click scene does not name the ferrite (M-3).

The heat-up / gelatinisation phase from v2 was dropped. That is a good cut, and nothing breaks without it.

## Facts and number honesty

All on-screen numbers check out against research.md:
- **700 W** [V] for the KSH-218.
- **100 °C** plateau.
- **"ngắt ≈103 °C — nồi cơ phổ biến"**: correctly hedged as typical, not model-specific.
- **"≈100 → 103 °C"** counter at **tua nhanh ×5**: about 25 s real time; research gives 10–30 s.
- **tua nhanh ×40** over about 7 s: about 4.7 min of boiling; research gives about 5 min.
- **làm chậm ×4** on the drop.
- **60–80 °C** is the bimetal on/off range [V].
- **≈2–3 cm** of rice + water [C on E].
- Early trip from a jammed grain gives **cơm sống** [V, Sharp manual + dienmayxanh].

The only [E] figure on screen is **"trung bình ≈30 W"** (S-3).

Speed tags are present on every scene and are correct. No textbook names appear anywhere. The topic kicker "ĐỒ DÙNG ĐIỆN" follows §6.

Safe area:
- All text is inside y 288–1248.
- Labels below y 840 end at x ≤ about 760.
- Nothing but drawings sits below y 1248.
- Speed tag right edge is at about x 888, right on the limit.

Colour is consistent:
- orange = heat / current / cooking lamp
- blue = water / steam
- green = keep-warm
- yellow = mechanical push
- red = fault

---

## MUST-FIX

1. **The story has no question and no "water gone = rice done" link (0–6 s, 21.5–28.5 s).** The video is meant to answer "sao nồi biết cơm chín mà không cần hẹn giờ?". v2 had that as its subtitle; v3 opens with an operating step instead. Scene 4 says "Cạn nước → đáy vượt 100 °C" but never says that running out of free water *means* the rice has absorbed it and is cooked. Without that, the click looks like a dry-pot safety cut-off, not a "rice is done" sensor.
   - Fix: make the scene 1 title the question, e.g. **"Không hẹn giờ — sao nồi biết cơm chín?"**, and move "Ấn cần gạt" into the lever label.
   - Fix: retitle scene 4 **"Gạo hút hết nước → đáy vượt 100 °C"**, or add one label "cạn nước = cơm chín" on the orange segment.
   - Keep one idea per scene.

2. **The rice-grain scene fails the 1-second test and is the 8th scene (42.5–48.5 s).** §1b asks for 6–7 scenes. The "grain" is a 4 px red line plus a dot under the pot. Covering the title, you cannot see what jammed. The cause (the plate/ferrite gets hotter than the water) is not shown, and there is no hero number. The label "Hạt cơm kẹt" also overlaps the thermostat cup walls (44.8 s and 46 s full-res), which breaks the no-overlap rule.
   - Preferred fix: **cut the scene.** It is a usage tip, not part of the "how it knows" chain. Give its 6 s to scenes 2, 5 and 8.
   - If it stays: draw a visible grain (≥ 40 px, rice-white) lifting one side of the pot so there is a clear air gap. Put a hero number on the ferrite (e.g. orange **"≈103 °C"**) next to blue **"nước 100 °C"**. Move the label clear of the cup.

3. **The click scene never labels the ferrite (29–36 s).** The title says "ferit hết hút", but the only time "Ferit" was labelled was 20 s earlier. The orange block is the hero, yet it is tagged only by the number's leader.
   - Fix: add a "Ferit" label (≥ 30 px) on the orange block at 30–33 s. Swap it for "Cạch! nam châm rơi" at the drop so there are still ≤ 3 labels. Alternatively, make the hero line read **"Ferit ≈103 °C"**.

## SHOULD-FIX

1. **Scene 2 has two focal points (9.5–12 s).** The yellow push arrow sits at the far-right lever end, and the orange lamp glows at the right wall, while the action (magnet rising onto the ferrite) happens at the far-left edge and is small.
   - Fix: frame the camera on the thermostat (magnet ≥ 200 px wide), dim the lamp to the 35 % level while the magnet moves, and let the lamp light only after contact.
   - Fix: to make "giữ" readable, show the finger/arrow leaving and hold for about 1 s with a tiny "hút" glow between magnet and ferrite.

2. **The "Nước sôi" label outlives the water (20.5–21.3 s).** By 21.0 s the blue layer is gone, but "Nước sôi" and "100 °C" still point at it.
   - Fix: fade the label as the water drains, or change it to "hết nước" for the last 0.7 s. That also bridges into scene 4.

3. **Sub-lines are below 30 px and add secondary numbers.** These lines are about 24–26 px: "gạo + nước ≈2–3 cm" (14–21 s), "đáy nồi", "nồi cơ phổ biến" (21.5–28.5 s), "trung bình ≈30 W" (37–42 s), and "thời gian →".
   - Fix: raise them to ≥ 30 px or drop them. Drop "≈2–3 cm" (not needed for the idea).
   - Fix: drop **"trung bình ≈30 W"**. It is an [E] value borrowed from other Sharp models, not data for the KSH-218, and it is a second number in that scene.

4. **The ending shows no result (48.5–55 s).** House rule: the ending must show the result. "Cơm chín vừa, luôn ấm" is only text on a closed lid.
   - Fix: open the lid, or fade in a cut-away for about 2 s, to show fluffy white rice with gentle steam. Then close on the card.

5. **The chart is not tied to the pot (21.5–28.5 s).** It has only a "100" tick, no unit and no subject; "đáy" appears only in the title.
   - Fix: put a small pot-bottom icon or the label "đáy nồi" at the y-axis, and a "°C" unit. The hero number already has °C.

6. **Scene 6 title repeats the hero number, and the mechanism is unreadable (36.5–42 s).** Title "Tự giữ ấm 60–80 °C" and hero "60–80 °C" say the same thing. The heat pulses (orange dashed circuit on/off) and the tiny "Lưỡng kim" strip are not what the eye sees.
   - Fix: change the title to **"Sau cạch: nhiệt nhỏ giữ ấm"**. Keep 60–80 °C as the hero.
   - Fix: pulse the heater glow visibly 2–3 times, and rename the label to the plainer **"Công tắc nhiệt"**.

## NICE

1. **Exterior continuity.** Scene 1 shows a dark charcoal cooker with a power cord; the ending shows a bright silver cooker with no cord. If the dark look is meant as spotlight dimming, start scene 1 at full brightness for about 0.5 s before dimming, and keep the cord in the ending.
2. **Lamp layout.** On the exterior the lamps sit side by side on the front panel (NẤU left, Ủ right). In the cutaway they are stacked on the right wall. Acceptable for a side section, but matching order (NẤU above = left) would help.
3. **Gaps between scenes.** Each scene opens with about 0.6–0.8 s of title on an empty stage (6.6, 14.0, 21.4, 29.0, 36.6, 42.4, 48.6 s). That is good sequential reveal, but eight of these feel like hiccups. Start the drawing fading in after about 0.3 s.
4. **Title over drawing during the zoom (8.5 s).** The lid outline passes behind "Nam châm giữ". Dim it more or keep it below y 520 during the zoom.
5. **Lever leader crosses the finger (2.5 s).** Move the "Cần gạt" label anchor to the free end of the lever, or show it after the finger leaves.
6. **Vietnamese wording.** "ferit hết hút" is understandable. "ferit hết hút nam châm" (research wording) or "ferit hết từ tính" is a bit more precise if it fits on two lines.
