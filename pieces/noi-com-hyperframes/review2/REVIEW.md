# REVIEW 2: Nồi cơm điện (HyperFrames), independent visual review

I looked only at the 37 PNG frames in this folder (540 × 960, one every 1,5 s). Coordinates are in the **half-size frame** unless marked "full". Facts were checked against `research.md` and house rules against `channel/HYPERFRAMES.md`. The ≈2 cm real-scale fill is intentional and is not flagged.

**Overall.** This is a big improvement. Most round-1 items are fixed:
- The stacked-label leaders no longer cross.
- The lever has a fulcrum and pops up at the "cạch".
- The contact arm is neutral while the switch is open.
- Keep-warm is mint everywhere.
- The end-card graph now touches the 103 °C line.
- The warning scene starts from a clean graph.

Three problems still matter:
1. The main temperature graph still bends sharply at 90 °C. The end card repeats the bend.
2. A cursor line now runs through a label.
3. The new "Lò xo" label in the switch zoom brings back clutter.

Safe area, titles and Vietnamese all pass.

---

## A. Round-1 items: status

| # | Round-1 item | Status | Evidence (frames) |
|---|---|---|---|
| 1 | Stacked-label leaders cross other labels | **Fixed** | 20.5–34.0 (Gạo / Mực nước), 35.5–41.5 (Ferit / Tiếp điểm), 44.5–46.0 (Cơm chín / Lưỡng kim), 49.0–50.5 (Mâm nóng / Hạt cơm kẹt): no crossings. |
| 2 | Right-hand labels collide in the switch zoom | **Fixed**, with a new problem (see S2) | "Đáy nồi" moved up with a vertical leader. "Nam châm" is now on the plate, not in the water. At 37–41.5, "Lò xo" is staggered below "Nam châm" and the leaders no longer cross. |
| 3 | Lever unreadable: no pivot, no pop-up, clipped | **Fixed** | Fulcrum triangle (13.0–50.5). Push arrow gone at 17.5. At 40.0 and 50.5 the magnet end drops and the button end rises, with a yellow up arrow and an exterior inset (NẤU off, Ủ on, lever up). Nothing is clipped. |
| 4 | The "why" is not said at the trip | **Fixed** | Subtitle "hết nước → đáy nóng vượt 100 °C". Info row "điểm Curie: nóng quá mức này, ferit hết hút nam châm". The caveat moved to the graph label. |
| 5 | Simulated readouts shown as measured | **Fixed** | All temperatures carry ≈ (≈25…≈97, ≈101–103, ≈72/≈80/≈71). |
| 6 | Copper contact arm orange while open | **Fixed** | Grey/bronze at 13.0, 14.5, 40.0, 41.5, 50.5. Orange only when the status is ĐÓNG. |
| 7 | Graph kink at 90 °C (broken axis) | **Not fixed** | Tick spacing is fixed (90/80 now about 19 px apart). The scale is still about 0,8 px/°C below the break and about 3,8 px/°C above it, so the ramp still bends sharply upward at 90 °C. There is now also a visible gap in the curve (26.5–46.0, 49.0–50.5). The end-card mini graph, which has no axis, repeats the bend (52.0–55.0). See **M1**. |
| 8 | Transition double exposure (5.5, 19.0) | **Fixed** (new side effect, S4) | No ghosting. But at 5.5 the stage is empty, and at 19.0 only the graph panel shows. |
| 9 | Leftover gauge, old curve, dotted stub | **Fixed** | Gauge gone at 43.0. Old curve cleared at 47.5. No flat dotted run after the trip. |
| 10 | Small text | **Partly fixed** | The SGK caption is gone. Still about 20 px full: the legend "hút / lò xo", the sub-labels ("tiếp điểm", "đáy nồi", "trung bình ≈30 W", "lực minh hoạ") and the graph tick labels. |
| 11 | Parts diagram crowded on the right | **Fixed** (minor leftover, N1) | "Mâm nhiệt" moved to centre-left. |
| 12 | Fill looks too low | **Waived** | Intentional real-scale fill, labelled "gạo + nước cao ≈2 cm". |
| 13 | End graph skips the 103 °C hook | **Fixed** | 52.0–55.0: hook to the dashed line, with the "cạch" dot. |
| 14 | Keep-warm colour inconsistent | **Fixed** | Mint for the graph, the readout, "Lưỡng kim", "Đèn Ủ", the lamp and "Tự ủ". |
| 15 | Hít! chip far from the magnet | **Fixed** | Chip beside the ferrite and magnet face (16.0–17.5). |
| 16 | "ủ (nén)" | **Fixed** | Now "ủ (rút gọn)". |
| 17 | "~700 W" | **Fixed** | Now "700 W". |
| 18 | "tua nhanh" with no factor | **Not fixed** | 43.0–46.0 still show plain "tua nhanh". |
| 19 | Labels flush at x = 780 full | **Not fixed** | "Ổ điện 220 V", "Thanh nhiệt", "Nam châm", "Lò xo", "Đèn Ủ" and "Khe hở" still end at x≈385–390 (half). |
| 20 | End card: marker loops; add the result | **Fixed** (as far as visible) | Subtitle "không cần canh → cơm chín vừa, luôn ấm". The marker is at the end of the curve at 55.0. I cannot verify 55.0–56.5 from these frames. |
| 21 | Opening finger points at nothing | **Mostly fixed** | At 2.5 the fingertip is on the lever. At 1.0 it is still beside the body (acceptable while it moves in). |
| 22 | Duplicate "phóng to" tags | **Fixed** | 13.0–17.5 show only "phóng to ≈×7". The later zooms are inconsistent, see N5. |
| 23 | Gauge has no numbers | **Not fixed** | 20.5–34.0: ticks only. |

---

## B. MUST-FIX

### M1. The heat-up curve still bends at 90 °C, and the end card repeats it (26.5–50.5, 52.0–55.0)
This is round-1 #7, still open. It is the hero visual, so it is now a must-fix.
- **Main graph:** below the break the ramp climbs at about 0,8 px/°C; above it, at about 3,8 px/°C.
  - At 26.5 the line runs shallow up to ≈88 °C, stops, then restarts at 90 °C almost 5× steeper.
  - A child reads this as "the water heats faster just before boiling", which is wrong. The heating rate is constant or slightly slower near 100 °C.
  - The new gap in the curve at the break also looks like missing data.
- **Red curve (49.0–50.5):** the same bend and gap.
- **End-card mini graph (52.0–55.0):** it has no axis break at all, but the ramp still has a corner at the marker dot (x≈138–148, y≈455–460) and then rises steeply into the plateau. Here the bend has no excuse.

**Fix.** Use a single linear y scale from 20 to 110 °C over the graph height. That is about 1,6 px/°C at half size, so the 3 °C hook is about 5 px: still visible, especially with the dot and the dashed line. Draw the end-card ramp as one straight line from the start to the plateau corner. If the break must stay, plot the curve with a constant slope through the break and draw the "//" symbol across the curve, so there is no gap and no change of slope.

### M2. The graph cursor line cuts through the "còn nước" label (29.5–32.5)
The vertical blue cursor drops from the moving dot to the time axis. The "còn nước" label stays fixed at x≈236–284, y≈430.
- At 29.5 the cursor (x≈245) cuts through "còn".
- At 31.0 (x≈260) and 32.5 (x≈275) it cuts through "nước".

This breaks the rule that no line may cross a label.

**Fix.** Any one of these works:
- Put "còn nước" **above** the plateau line (y≈408 half sits under the dashed 103 line, so use y≈410 to the left of the plateau start), or to the left of the plateau at x≈170–215.
- Or stop the cursor at the plateau (y≈418) instead of running it to the axis.
- Or move the label with the dot so it stays to the left of the cursor.

---

## C. SHOULD-FIX

### S1. The "hút" force arrow is in the wrong place, and leaders run through it (14.5–17.5, 35.5–38.5)
- The big yellow **up** arrow, which goes with the "hút" legend, sits on the hatched plate at x≈150–170. That is left of the cup wall and about 100 px from the magnet and ferrite interface (x≈215–305). It points at nothing.
- The "**Lò xo**" leader passes straight through it (14.5, 16.0, 17.5).
- The "**Tiếp điểm**" leader passes through or grazes it (35.5, 37.0).
- The spring's **down** arrow (x≈295) is bright yellow, the same as "hút". The legend shows "lò xo" in olive.

**Fix.**
- Put the "hút" arrow at the magnet, pointing up into the ferrite, or draw a pair of arrows facing each other at the magnet–ferrite gap.
- Colour the spring arrow olive to match its legend bar.
- Re-check that no leader crosses an arrow.

### S2. "Nam châm" sits on the cup wall; "Nam châm" and "Cần gạt" are jammed together (14.5–17.5)
- "Nam châm" starts right on the vertical cup-wall line (x≈318–322). The wall runs through the "N".
- Its leader is only a stub of about 10 px.
- "Cần gạt" sits right under it (line gap about 4 px).
- At 16.0–17.5 the "Hít!" chip is about 8 px above "Nam châm" and also sits on the wall.

**Fix.**
- Move "Nam châm" right to x≈340, with a proper 25–30 px leader.
- Move "Cần gạt" down beside the lever (for example y≈690, right of x≈370, with the leader going down-left to the lever). That avoids the stack entirely.

### S3. The temperature falls right after the trip; research expects an overshoot (40.0–43.0)
- The readout goes ≈103 °C (40.0) → **≈101 °C** (41.5).
- The graph puts a short downward stub straight after "cạch!" (41.5, 43.0).
- `research.md` §3: the plate's stored heat **overshoots** the bottom to about 110–130 °C after the click [E], which is why a light crust forms.
- Showing an immediate cool-down is physically backwards, even though "≈" is present.

**Fix.** Keep the readout at "≈103 °C" or let it rise slightly (for example "≈105 °C", with "minh hoạ"). Draw a small hump after the dot before the keep-warm drop. Do not draw a flat dotted run (round-1 #9).

### S4. Empty stage during transitions (5.5, and 19.0)
- At 5.5, nothing is drawn under the info panel: the exterior has faded out and the cutaway has not come in.
- At 19.0 only the graph panel is visible.

Sampling every 1,5 s cannot show how long these gaps last.

**Fix.** Check 5.0–6.0 and 18.5–19.5 at 0,1 s steps. The empty-stage gap should be ≤ 0,3 s (house rule "không đơ"). The simplest option is a 0,3–0,4 s cross-fade that overlaps, where the old layer is already below 30 % when the new one appears.

### S5. The red curve climbs above 100 °C "while water remains", with no label (49.0–50.5)
- The main lesson (28.0–34.0) is "Còn nước: kẹt ở 100 °C". In the warning scene the red curve rises from 100 to 103 °C while the info row says water is still there.
- The plotted quantity has actually changed to the plate/ferrite temperature, but nothing says so. A 12-year-old will see a contradiction.

**Fix.** Put a small red label on the curve: "**nhiệt ở ferit**" (or "mâm"). Optionally add a faint blue 100 °C line marked "nước".

### S6. The ending does not return to the outside view (52.0–55.0)
House rules (§1) and research beat 7 call for the ending to go back **outside** at real speed: closed cooker, lever up, đèn Ủ lit, or the lid opening on rice. The end card shows the cutaway again, so the viewer never sees the familiar object in its finished state.

**Fix.** Replace the end-card cutaway with the exterior from 1.0–4.0. Show the lever **up**, NẤU dark and Ủ mint, plus a soft steam curl from the vent. Optionally add a 1 s lid-lift onto white rice. The text block can stay as it is.

### S7. Small text (carry-over from round-1 #10)
These are still about 20 px at full size:
- the legend "hút / lò xo" (13.0–17.5, 35.5–41.5);
- all the readout sub-labels ("tiếp điểm", "đáy nồi", "nước còn tự do", "trung bình ≈30 W", "lực minh hoạ");
- the graph tick labels and "ủ (rút gọn)".

**Fix.** Use a minimum of 22–24 px at full size.

---

## D. NICE

- **N1. Parts diagram (10.0–11.5).** The "Điều khiển" and "Nồi nấu" leaders start about 10 px apart at x≈395–405 and run almost parallel for about 60 px. Start the "Điều khiển" leader from the label's right end (x≈392) and angle it right sooner, or nudge "Nồi nấu" left by 15 px.
- **N2. Numbers that disagree within the video.**
  - The end card says "700 W, **≈15 phút**", but the main graph trips at about 13,3 min (dot just past "12 phút"). Write "≈13 phút", or "≈15 phút" only if the graph agrees.
  - The warning row says "ngắt sớm ≈9 phút (minh hoạ)", but the red trip dot sits at about 10 min on the axis (x≈250, between 8 and 12). Make them match.
- **N3. "≈0,0 phút" (19.0).** A clock reading with ≈ and a decimal looks odd. Show "0 phút" at the start, or drop ≈ from the time readout (the ×60 tag already says it is sped up).
- **N4. Lever ratio (13.0–17.5).** The push point is only about 17 px right of the fulcrum, while the magnet arm is about 160 px long. A finger would have to beat about 10× the spring force. Move the push arrow further right (towards the button, outside the zoom if needed), or move the fulcrum left, so the push arm is at least ⅓ of the magnet arm.
- **N5. "phóng to" without a factor (35.5–41.5, 47.5–50.5).** Earlier the tag is "phóng to ≈×7". Give these the factor too.
- **N6. End-card mini graph scale (52.0–55.0).** The 60–80 °C keep-warm band sits only about 30–40 px below 100 °C, while 100→103 °C is 7 px. With a linear scale (M1), keep-warm will sit lower and read correctly.
- **N7. Water gauge numbers (20.5–34.0).** Carry-over #23: add "480 g" at the top and "0" at the bottom.
- **N8. Labels flush against x = 780 full.** Carry-over #19: leave about 10 px of margin.
- **N9. "tua nhanh" (43.0–46.0).** Carry-over #18: add ×N (or "rút gọn" to match the axis).
- **N10. "nước còn tự do" (19.0–34.0).** For a 12-year-old, "nước chưa ngấm" or "nước còn lại" is clearer.

---

## E. Checks that passed

- **Safe area:**
  - All text is inside y 288–1248 and x 120–888 (full).
  - Below y 840 (full), text stays at x ≤ 780; several labels are flush, see N8.
  - Below y 1248 there are only drawings (cutaways, zoom boxes, the exterior inset).
- **Titles:** exactly one title per frame. No double titles at the transitions. Category lines use topic names (ĐỒ DÙNG ĐIỆN, CẤU TẠO, CÔNG TẮC TỪ, ĐUN NÓNG, SÔI, TỰ NGẮT, GIỮ ẤM, LỖI THƯỜNG GẶP, KẾT QUẢ).
- **Facts:**
  - 700 W, ≈3,2 A, 1,8 L, ≈8 min to 100 °C, ≈410 g absorbed and ≈70 g steamed, hồ hoá 60–80 °C, bimetal 60/80 °C, ≈60 W heating and ≈30 W average keep-warm, up to 5 h: all match `research.md`.
  - 103 °C appears only as "nồi cơ phổ biến ≈103 °C" or "ngưỡng ngắt ≈103 °C", never as a Sharp figure.
  - The SGK quote on the end card is word-for-word.
  - The warning scene is tagged "minh hoạ", and "≈9 phút (minh hoạ)" is marked.
- **Colour:**
  - Orange = power or heat (đèn NẤU, current, thanh nhiệt, Mâm nóng).
  - Yellow = force; see S1 for the shade.
  - Blue = water and steam.
  - Red only in the warning scene.
  - Mint = keep-warm, consistent everywhere.
- **Physics:**
  - Pressing the lever raises the magnet to the cold ferrite and closes the contacts.
  - Releasing it keeps the switch closed (17.5).
  - At ≈103 °C the ferrite turns orange, the magnet drops, the spring extends, the lever's button end rises, and the contacts open (40.0).
- **Ending:** the end card runs from before 52.0 to the end (≥ 4,5 s). It shows the purpose ("Dùng để: nấu chín cơm, rồi tự giữ ấm") and the result ("không cần canh → cơm chín vừa, luôn ấm"; Tự nấu → Tự ngắt đúng lúc → Tự ủ).
- **Vietnamese:** no spelling or diacritic errors found. The "-oá" style (hồ hoá, minh hoạ) is consistent, and decimal commas are used.
