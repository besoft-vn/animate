# REVIEW1 — Bộ chế hoà khí (independent, images only)

Material: frames every 1,5 s (review1/x_001…x_041) and full-size frames from renders/final.mp4 at 3, 13.5, 19.5–33, 37.5–52 (0,4 s steps in the engine), 55.5, 59, 61.8 s (review1/full_*.png). Checked against HYPERFRAMES.md §1b/§2 and research.md.

## Verdict: **FIX**

The video looks clean, reads well on a phone and follows outside → venturi → float bowl → slide/needle → circuits → cylinder → outside. Titles are ≈64 px, subtitles and labels ≈36 px, hero numbers ≈90 px. All text sits in x 120–880 and y 288–1250, and nothing important is below y 1500. The end card holds for ≈5 s. One drawing error undercuts the main message, "atmosphere pushes the fuel up", so it has to be fixed before shipping.

## MUST

| # | Time | Problem | Concrete fix |
|---|---|---|---|
| 1 | 15–48 s (scenes Áp suất giảm, Buồng phao, Con trượt, Ba chế độ ga) | **The float bowl vent goes to the wrong side.** The vent line runs from the bowl's right wall up into the **right (downstream, engine-side) end** of the air tube, with a red arrow pointing into it. Air flows left → right: the mist trails right, and in scene 7 the engine is on the right. Downstream of the throat and slide the pressure is *below* atmosphere (manifold vacuum), so a bowl vented there would not push fuel up. This contradicts the "khí quyển đẩy" story. | Move the vent to the **inlet (left, air-filter side)**, upstream of the throat. Or end it in a short open stub on top of the bowl, clearly open to the outside air, with the red arrow entering there. Keep it the same in every scene from 15 s to 48 s. |
| 2 | 15–22 s | Layperson gap: the only cue for "low pressure at the throat" is a faint dashed ellipse with a glow. Nothing on screen shows *higher pressure on the bowl vs lower pressure at the throat*, which is the whole "no pump" idea. | Tint the throat region (e.g. pale/cool, "áp thấp") and give the red push-arrows a matching "áp khí quyển" tint at the vent. Make the fuel visibly rise in the tube only once the throat goes "low". You can stay at ≤3 labels by making "khí quyển đẩy" the one label and leaving the throat to the colour plus the −0,5 % number already placed above it. |
| 3 | 16,5–22 s | The label "khí quyển đẩy" runs into the bowl's left wall: "đẩy" overlaps the hatched wall at x≈330–370, and the leader starts inside the text. | Move the label left/up (e.g. right-aligned to x≈310 at y≈1100), or put it above the bowl next to the vent where the air enters (this also fits fix 1). |
| 4 | 1,5–4 s | "vòng/phút · cầm chừng" (under 1.400) is drawn over the rider's helmet and shoulder. | Move the number block up (y≈560–640), or start the bike lower/further right until 1.400 enters, so the text sits on empty background. |
| 5 | 39–48 s (Ba chế độ ga) | Three bands (0–¼ gíc lơ phụ, ¼–¾ kim xăng, ¾–hết gíc lơ chính) get only ≈3 s each, and the scene adds two new parts at once: the pilot circuit and the main jet. That breaks the §1b rules "mỗi ý ≥ 5 s" and "one new part". On a phone you only catch the colour, not the label and the part together. | Give each band ≥4,5–5 s, letting the video grow to ≈66 s if needed. Light **only** the active path: currently the centre tube stays bright orange during 0–¼ as well, so dim it to 35 % then. |

## SHOULD

- **22,5–31 s, float bowl:** The float/needle cycle is right: the level drops, the float drops, the needle opens, fuel drips, the float rises and the needle shuts. But the needle gap is only a few pixels and the bowl fills just ≈480×300 px of the frame. Push the camera in on the bowl, or enlarge the needle-valve area, so "phao lên → kim đóng" reads in 1 s.
- **28–31 s:** The "≈10,7 mm mức phao" double-arrow spans bowl top → fuel surface. 10,7 mm is the float *height* spec (measured from the gasket face, CRF110F proxy), not the fuel depth. Drop the arrow and keep the number as a spec, or swap in the toilet-cistern analogy as the hero. The number is also shown only ≈3 s.
- **Float bowl drawing:** The floats are joined by a bar that rides on the centre jet tube, with no hinge pin or tang. A small pivot with an arm pushing the needle would match the real PB carb better.
- **7,5–15 s, venturi:** The tube takes only y≈560–800 and the lower 60 % of the frame is empty. Scale the tube up ≈1,4× and add an inflow arrow "gió →" at the left inlet so the flow direction reads in a still frame.
- **40–42 s:** The "gíc lơ phụ" leader points at the outlet in the venturi floor, not at the jet. That is acceptable, but if it is meant as the jet, point at the small jet at the bottom of the pilot tube.
- **≈51 s:** The badge still reads "chậm lại" while the crank is already motion-blurred at real speed. Switch the badge to "tốc độ thật" when the speed-up starts.
- **48–54 s:** The oil at the bottom of the crankcase is orange, the same colour the video uses for combustion. Use grey-brown for the oil. In this scene the small carb bowl floats unconnected below the tube, so add a short jet line.
- **54–57 s:** "Gió hút xăng" lasts only ≈3 s before the end card dims it. That is acceptable since the bike stays behind the end card, but a hint of a throttle blip (cable/arrow) or wheel speed-up would show the *result* more strongly.
- **14,7 : 1** appears first at 55 s with no visual of "ratio". As the closing number that is acceptable, but a tiny 1 : 14,7 block pair would help.
- **Scene 1:** At 4–6 s the zoom pushes the front wheel to x≈1080 in the lower half. It is only the wheel, so not a blocker, but keep the carb circle where it is.

## Per-scene notes

1. **0–7 s Bộ chế hoà khí (outside, tốc độ thật):** The 1-second read is good: the dashed circle on the carb, the "vặn ga" cable from grip to carb, and the "bình xăng con" label. There is one hero number (1.400) and 2 labels. See MUST 4.
2. **7,5–15 s Họng khuếch tán:** Single idea and clear. ≈30 m/s fits research (24–31 m/s at WOT). Small and empty below (SHOULD).
3. **15–22 s Áp suất giảm:** The idea is clear: arrows push on the fuel surface, fuel rises and breaks into mist downstream. −0,5 % is within research (0,3–1 %). The vent location is wrong (MUST 1), the pressure contrast is weak (MUST 2) and the label overlaps the wall (MUST 3).
4. **22,5–31 s Buồng phao:** The rest of the carb is dimmed correctly and only the bowl is lit. The needle valve closes when the float rises, which is correct. The action is too small (SHOULD); 10,7 mm needs its arrow fixed (SHOULD).
5. **31,5–39 s Con trượt & kim xăng:** Good. The slide rises with the spring compressing, and the tapered needle (thin end down) lifts out of the jet, so the gap gets bigger. The mist grows together with the airflow. ≈15 mm "họng mở hết" fits research. Bowl and floats are dimmed. 2 labels.
6. **39–48 s Ba chế độ ga:** Bands and colours match research (green 0–¼ pilot, yellow ¼–¾ needle, orange ¾–full main jet). The pilot outlet is placed just downstream of the slide, which is correct. Too fast and too many new parts (MUST 5).
7. **48–54 s Vào xi lanh:** Valve timing checked at 0,4 s steps. The intake (carb-side) valve is open while the piston goes down and the cylinder fills blue with yellow dots. Both valves are closed on compression, there is a spark/flame at TDC, orange on the power stroke, and grey gas leaves through the exhaust valve, then intake again. Correct order. Real speed with blur and 3.000 vòng/phút.
8. **54–57 s Gió hút xăng (outside, tốc độ thật):** "Không bơm xăng, không điện tử" answers the hook. 14,7 : 1.
9. **57–62 s end card:** The bike is dimmed behind the end card. Title, subtitle "Sức gió hút xăng, pha đúng tỉ lệ", 14,7 : 1 and a "Đời mới: phun xăng điện tử ▶" pill, held ≈5 s (≥4 s OK). Nothing below y 1500 matters.
