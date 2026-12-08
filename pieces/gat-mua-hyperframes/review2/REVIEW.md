# Review 2: gat-mua-hyperframes / final.mp4 (57 s, 1080×1920)

I reviewed images only: the contact sheet, the 1.5 s frames, the full-resolution frames `full_*.png` (1.0, 8.5, 11.5, 20.0, 23.0, 25.0, 26.5, 29.5, 31.0, 32.5, 37.0, 40.5, 44.5, 47.5, 50.5, 52.5, 56.0) and these crops and strips:
- `crop_tr_{5,14,28,34,42,53}.png`: transitions, ±0.6 s.
- `crop_park_strip.png` (18.5–22 s), `crop_park_21.2.png`, `crop_int_strip.png` (21.2–25.2 s): park return and intermittent mode.
- `crop_sweep_strip.png` (15.2–19.2 s), `crop_172_congtac.png`: the sweep against the labels.
- `crop_ped_strip.png` (38–41.8 s), `crop_410_ped.png`: the pedestrian.
- `crop_310_inset.png`: the blade inset.
- `crop_panels.png` (14.6 / 16 / 22 s): the stat panels.

Coordinates are full-frame pixels.

## Round 1 items

| # | Item | Status | Evidence |
|---|------|--------|----------|
| 1 | Dishonest MS2 claims | **Fixed** | At 47.5 the heading is "Bền hơn cao su". The bar chart is gone and a qualitative visual replaces it: the rubber lip is cracked and chipped, the silicone lip is intact. "≈2 lần" appears only in the footnote (y 1213), as the coordinator allowed. Keeping "hiệu ứng nano" is intended. At 52.5 the footnote "hiệu quả tuỳ điều kiện sử dụng" adds a hedge. |
| 2 | Tandem link rod not drawn | **Fixed** | At 11.5 a light-grey link rod runs from lever tip (113,1125) to lever tip (578,1125), with pin dots. "Thanh nối" has two leaders, one to the link rod and one to the crank rod. On the final card (56.0) the link rod runs (147,958)→(546,958), with pins. |
| 3 | MS2 inset: wiped area vs blade | **Fixed in the MS2 inset** | The inset is now a tandem windscreen with teal blades. On the left blade at 44.5, the teal blade runs from r≈147 to r≈505 from the hub (262,1880), and the wiped band runs from r≈150 to r≈505. They match. The same fault remains in the 24–34 s blade inset; see new issue N1. |
| 4 | Pedestrian, and the stop | **Partly fixed** | The figure is now neutral grey/white and the leader lands on it (41.0). It still has no head, and it is a block on a single dark bar, so it reads as a post or a mailbox (`crop_410_ped.png`). For the stop, the gauge needles only drift from about 11 o'clock to about 10 o'clock between 38 and 41.8 s. There are no brake lights or dash glow. See N2. |
| 5 | Worn lip drawn as healthy | **Fixed** | At 32.5 the lip is stiff and upright, with a rounded tip and chatter marks. The motion is to the right, the bead is on the leading (right) side, and the "Vệt nước" streak is behind it. |
| 6 | Water on the trailing side | **Fixed** | At 31.0 the blade moves left, the lip trails right, and the water bank is wedged under the lip on the leading side. Only the thin film line is behind the contact. |
| 7 | Park cam wrong and too fast | **Fixed** | The return runs at "quay chậm" from about 19.3 to 20.8 s (about 1.5 s), with the ring lit and "đóng". At 21.1–21.2 the notch is under the contact, the wire is grey and the panel reads "mở" (`crop_park_21.2.png`). |
| 8 | Transitions have no title; scenes superimposed | **Fixed** | Every transition I checked (5, 14, 24, 28, 34, 42, 53 s) keeps a header visible, and the crossfades are short. Labels fade out before the overlap. |
| 9 | Stat panel covers the gearbox | **Fixed** | At 8.5 the panels end at y 700 and the worm wheel starts at about y 880. The duplicate banner is now "trục vít 1 mối · bánh vít ≈ 60 răng". |
| 10 | Long labels | **Fixed** | The labels now read "Trục gạt", "Cam", "Cổ mềm", "Bánh vít" and "Thép lò xo". The extra facts moved to the panels. |
| 11 | Raindrops over the UI | **Fixed (minor residue)** | At 14.6 and 16 the drops sit behind the semi-transparent panels, and at 40.5 they sit behind the "Người đi bộ" pill. At 22.0 two crisp drops still sit on the panel's left edge (≈110,935). |
| 12 | Sweep crosses labels | **Mostly fixed** | The "Cam" pill moved to y 850–890, and the blades never reach it (15.2–19.2 s). At the top of the sweep (15.6, 17.2, 18.3) the left blade grazes the right edge of the "Công tắc" pill (x≈285); the pill stays on top and readable. The leaders still cross the swept area, which is acceptable. |
| 13 | Force-view problems | **Fixed** | At 25.0 the big arrow is yellow. At 26.5 the distributed arrows end at the lip/glass line (y≈1000–1045). The spring sits on the arm, inside x≈960. |
| 14 | Bead, footnote and thermometer slips | **Fixed** | At 44.5 the bead sits on the slab. At 50.5 there are about 48 px between the slab (bottom 1165) and the footnote (1213), and the thermometer is white. |
| 15 | "…" rate; card worm and colour | **Fixed** | At 22–23 s the rate reads "≈1 lần / 2–10 s". On the card the worm has a thread, and the wheel, worm and motor outline are orange. |

## New issues (priority order)

**N1. 24–34 s, blade-scene inset (y 1290–1890): the wiped band is about twice as wide as the blade.**
This is the round 1 #3 fault, still present in the blade scenes. In `crop_310_inset.png` (31.0 s) the hub is at about (300,1878). The thick black blade covers only r≈360–560, and the inner thinner segment is the arm. The dark wiped fan, however, runs from r≈160 to r≈560. The 32.5 s streak inset and the 25–29.5 s frames have the same geometry.
*Fix:* set the fan's inner radius to the blade's inner end (≈360), or lengthen the thick blade down to r≈160. It would also help to reuse the tandem inset from the MS2 segment, in plain black, so the blade scenes do not switch to a single-pivot layout.

**N2. 38–41.8 s: the pedestrian still does not read as a person, and the car's stop is not shown.**
The figure is a light block on one dark bar. It has no head and no second leg, and the glow above it reads as a street lamp. The gauge needles drift only slightly, and nothing reads as braking.
*Fix:* draw a simple figure: a head circle, a torso, two legs mid-stride, and optionally an umbrella. To show the stop, add red brake glow reflected on the wet road or the dash, drop both needles clearly to their rest position over about 0.5 s, and hold the crosswalk static for the last second. At 41.8 the right blade also lies across the figure; end the sweep with the blade clear of it.

**N3. 29.5–31 s: the "Cổ mềm" leader looks as if it points at the "≈ 45°" tag.**
The leader runs from (190,873) through the "≈ 45°" pill (380–488, 922–972) to the neck dot (535,958). The pill sits on top of the line, so the line looks like it ends at the angle tag. The "lật" tag (680–760, 720–772) also floats with no anchor.
*Fix:* move "≈ 45°" to the right of the dashed arc, around (560–640, 1010), or under it. Route "Cổ mềm" so that it reaches the neck without crossing another pill. Either give "lật" a small curved arrow at the lip, or drop it, since the title already says "Môi gạt lật".

**N4. 47.5 s: the footnote states the ≈2× figure as fact.**
The footnote reads "lưỡi silicone thường bền ≈2 lần cao su". The number in a footnote is allowed, but it still carries no attribution.
*Fix:* change it to "nhà sản xuất công bố: bền ≈2 lần cao su". Optionally, the 44.5 s footnote "lớp chống bám nước hình thành sau nhiều lần gạt" could add "(theo nhà sản xuất)".

**N5. 8.5 s and 11.5 s: two labels sit on rods.**
- At 8.5 the "Bánh vít" pill (150–310, 828–870) sits on the left rod at y≈880.
- At 11.5 the "Tay quay" pill (635–790, 980–1020) covers the right arm, which passes x≈725 at y 1000.

*Fix:* move "Bánh vít" to about y 790, or below the rod at about y 950. Move "Tay quay" left or down, for example to (560–700, 1180), clear of the arm. Its leader to the crank stays the same.

**N6. 22.8–23.0 s: in intermittent mode the blades are already at rest while the contact still reads "đóng".**
The ring is still lit and the notch is about 60° short of the contact. The panel switches to "mở" only at about 23.2 s.
*Fix:* sync the notch arrival with the blades reaching park, by advancing the cam by about 0.2–0.3 s.

**N7. Car scenes (1–4 s, 34–42 s): the gauge needles are orange.**
Orange is reserved for drive and power.
*Fix:* use white or light-grey needles. If a cue for the stop is needed, briefly turn them red.

**N8. 53.0–53.3 s: on the final card the MS2 inset is still visible under the new title during the crossfade.**
The title is legible, so this is cosmetic.
*Fix:* fade the inset out about 0.2 s earlier.

**N9 (cosmetic). Small drop and leader overlaps.**
- At 22.0 the drops on the panel edge (see #11).
- At 1.0 the "Mưa" leader ends at (932,757), between drops; end it on a drop.
- At 29.5 the "Màng nước" pill overlaps the glass slab bottom by about 20 px, and the motion-arrow tail tucks under it.

## Checks that pass

- **Physics:**
  - The tandem levers are parallel and both are driven.
  - The crank turns full circles while the arms rock about 90°.
  - At park, the notch is under the contact.
  - The lip trails the motion, and the bank stays on the leading side and mirrors at reversal.
  - The contact angle is low on plain glass and high on coated glass.
  - The MS2 tandem wiped bands match the teal blades.
  - "15–20 N/m" and "≈ 2,3 µm" are plausible orders of magnitude.
- **Colours:** orange is used for the motor, wire, worm, wheel and crank. Yellow is used for every force arrow, including at 25.0. Blue is used for water. Teal appears only in the MS2 segment. The thermometer is now white. The only slip is the gauge needles (N7).
- **Diacritics:** every string I checked is correct. Examples: Ngắt quãng, rơ le cấp 1 xung, nhịp gạt, tiếp điểm cam, tắt giữa chừng → về chỗ nghỉ, chai cứng, vẫn mềm dẻo, hiệu quả tuỳ điều kiện sử dụng, giữ tầm nhìn rõ khi trời mưa, Vạn vật vận hành như thế nào.
- **Safe area:** all text sits within y 288–1248 and x 120–888. Below y 840, the furthest-right text ends at about x 778 ("Tay quay", "Cam", "Môi gạt", "Màng nước").
- **Empty areas:** nothing new beyond the intended top band. The bottom of the 5–9 s gearbox scene is ground, which is acceptable.
- **Ending:**
  - "Nhìn rõ trong mưa / lái xe an toàn hơn" contrasts "không gạt: gần như không thấy gì" with "thấy sớm → kịp dừng xe".
  - The final card reads "Cần gạt mưa: quay tròn → quét sạch / giữ tầm nhìn rõ khi trời mưa", with a correct tandem linkage and an orange drive path.
  - Together these state the purpose and the result clearly.
- **MS2 honesty:** acceptable. The visuals are qualitative, there is a hedge footnote, and the number appears only in a footnote. N4 adds attribution.

## Verdict

**Fix first, but only briefly.** Thirteen of the 15 round 1 items are fixed or mostly fixed. #3 is fixed in the MS2 inset but still present in the blade inset, and #4 is partly fixed. Before shipping, fix **N1**, the blade inset band, because it is a physics error that runs for 10 s, and **N2**, the pedestrian figure and the stop cue. N3 and N4 are quick text and layout edits and should go in the same pass. N5–N9 are optional polish.
