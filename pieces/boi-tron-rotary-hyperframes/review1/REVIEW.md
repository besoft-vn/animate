# REVIEW 1: "Rotary bôi trơn thế nào?" (52 s, 1080×1920)

I judged this from the images only: the 1.5 s frames plus extra grabs at 13.4–13.8 s, 25.5, 34.5 and 44.0 s.

Two things check out:
- **Rotor and eccentric shaft.** The 1.5 s frames *look* frozen in Job 1 and Job 2 seals. That is aliasing: the rotor turns 120° and the shaft turns 360° every 1.5 s. The 0.1 s grabs show both turn **clockwise**, with the rotor at about 1/3 of the shaft speed, and the apex lines up with the eccentric at the major axis.
- **Vietnamese text.** I found no spelling or diacritic errors.

## MUST-FIX

1. **17.5–22 s: the main gallery runs through the combustion chamber.** The dotted oil line climbs from the bottom of the housing (x≈270) straight up through the orange combustion chamber to the rotor edge. Then the shaft "lights up" with no visible link to it. This breaks "oil path continuous" and suggests oil enters the chamber in Job 1.
   *Fix:* stop the solid line at the outer edge of the housing. Continue it as a dashed, "behind" segment (inside the side housing) that turns into the shaft centre and ends at the main bearing. Or ghost the chambers to about 30% while the oil travels.

2. **25–27.4 s: the drain line ("Dầu nóng về cacte") is routed wrong.** The second vertical dotted line also crosses the combustion chamber, and it ends on top of the trochoid pump instead of dropping into the sump oil.
   *Fix:* draw the drain as a dashed line in the side housing, beside the pressure line. End it in the oil surface of the pan, away from the pump, with the arrows pointing down.

3. **13.0–17.5 s: the "Cacte" label points at the wrong part.** Its leader ends at the strainer, the same spot as "Lưới lọc", so two labels share one target.
   *Fix:* point "Cacte" at the pan wall or the oil body, e.g. the left side of the pan at about y 790 in the 540 px frame.

4. **38.5–41 s: "Ra ống xả" has nothing to point at.** The leader ends on the bare left housing wall. No exhaust port is drawn, and the grey burned droplets never leave. The claim "leaves through the exhaust" is not shown.
   *Fix:* draw the RENESIS side exhaust port, a dark port shape on the side housing in the exhaust-phase chamber, plus a short exhaust stub. Animate the grey particles out through it.

5. **47.5–52 s: "dầu khoáng 5W-20 (RX-8)" reads as a universal rule.** Mineral 5W-20 only applies to the later RX-8 manual (about 2010–11). The early RX-8 specified 5W-30 / 10W-30.
   *Fix:* change it to "dầu theo sổ tay xe (RX-8 đời sau: 5W-20 khoáng)", or simply "dầu khoáng, đúng cấp sổ tay".

6. **44–47 s: the "Mất nén" contrast is too small to read and does not change the engine.** The inset is about 135×70 px in the 540 px frame, and "nén" / "nạp" are about 6 px tall, so it is unreadable on a phone. The big engine below keeps running healthily, and the stats row still shows 155 ml / 350 kPa. The eyebrow "NẾU THIẾU DẦU" (low oil) also doesn't match the question "Nếu không có bơm định lượng?" (no metering pump).
   *Fix:* use the main engine for the contrast. Turn off the metering-pump droplets, flash the apex seals red-grey, and show a blue-grey leak arrow across an apex from the compression chamber into the next chamber. Hide the stats row. Change the eyebrow to "KHÔNG CHÂM DẦU" and drop the inset, or scale it up at least 2×.

7. **49–52 s: the final card breaks the title rule.** The title runs to two lines and 8 words ("Rotary: dầu vừa / bôi trơn, làm mát, bị đốt"). It is followed by a description line plus a box that repeats it ("nên phải châm dầu thường xuyên" next to "Kiểm tra dầu thường xuyên").
   *Fix:* title "Rotary ăn dầu", with ONE line "dầu vừa bôi trơn, làm mát, vừa bị đốt". Keep the box only for the oil-check note from item 5.

8. **4.0–5.5 s: the metering pump is not labelled in the outside view.** Cacte, filter and cooler get labels; the metering pump (top right) does not. It is the key part for Job 3.
   *Fix:* add "Bơm định lượng" with a leader to the box at top right. Drop "Trục lệch tâm" if there isn't room.

9. **7.0–8.5 and 19–22 s: labels overlap parts and each other.**
   - At 7.0 s, the "Phớt cạnh / trên mặt bên rotor" box sits over the metering pump. Its leader crosses the whole rotor.
   - At 19.0 s, "Ổ rotor" touches the metering pump.
   - At 20.5 s, the "Ổ trục chính" and "Ổ rotor" leaders cross in an X, so you can't tell which bearing is which. The pressure card also covers the top of the housing.

   *Fix:* use non-crossing leaders, with the label for the left part on the left and the right part on the right. Put "Ổ rotor" on the rotor boss at the eccentric lobe and "Ổ trục chính" on the stationary centre journal. Move the labels clear of the pump. At 20.5 s, either zoom less or hide the pressure card.

## NICE-TO-HAVE

10. **23.5–27 s, colour.** The hollow rotor interior is brown and the spray droplets are orange, which reads as combustion heat. Keep the droplets amber/gold. Show heat pickup with a separate orange glow on the rotor wall, and make the droplets darker amber on the drain side.
11. **13–22 and 44–47 s, colour.** "van xả mở 441–490" and the "Mất nén" warning use red, which the channel reserves for combustion heat. Use white or a neutral grey for "van xả", and add "kPa" after 441–490.
12. **Framing jumps.** The engine is about 270 px wide at 13–19 s, jumps to about 470 px (cropping the pump and cooler) at 20.5–22 s, then shrinks again. Several scenes (7–12, 20–31 s) cut the pan and cooler off at the bottom and left frame edges. Use one or two consistent zoom levels.
13. **Ending scale (41–52 s).** The engine is about 245 px wide, and its real-speed motion blur turns it into a grey smear. There is also an empty band of about 90 px between the box (y≈375) and the housing (y≈465). This is acceptable for the checklist, but scale the drawing about 1.15× and lift it to close the gap. Consider slowing the final card to show a crisp rotor with the three oil circuits glowing in sequence, so the ending *shows* what the system does.
14. **1–4 s.** The "tốc độ thật" tag on a static outside view means nothing. Drop it, or start the shaft pulley turning.

## 3 STRONGEST MOMENTS

1. **13–19 s, pressure build-up.** The gauge climbs 0 → 50 → 200 → 320 → 350 kPa while the oil dots trace sump → strainer → pump → filter → cooler → gallery. Cause and effect are very clear, and the rotor and shaft turn correctly (same direction, 1/3 speed).
2. **23.5 s, check-ball inset.** "bi một chiều / đủ áp suất → mở" opens, and the jets spray into the cut-away hollow rotor with its ribs visible. It is an excellent micro-explanation.
3. **32.5–37 s, metering pump.** The stepper-motor pump feeds 2 nozzles. The amber droplets land in the blue intake chamber, coat the apex seal ("Dầu bám phớt đỉnh") and are carried into the orange combustion chamber. The colour coding works exactly as intended. The 155 ml / 1,000 km card at 38.5 s follows it well.
