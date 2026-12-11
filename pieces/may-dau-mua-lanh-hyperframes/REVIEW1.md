# REVIEW1: "Máy dầu mùa lạnh" (independent review, from images only)

Inputs: review1/x_001–x_042 (every 1,5 s) plus full-size frames review1/full_24, full_33, full_40.5, full_43.5, full_50, full_61.
Rules: channel/HYPERFRAMES.md §1b, §2. Facts: research.md.

## Verdict: **FIX**

The story structure is good: outside, then the cylinder, then why it fails, then each added part, then outside again. The honesty point is handled correctly. Scene 2 says "vẫn trên 210 °C, nhưng còn mất nhiệt" next to 556 / ≈460 °C, and scene 3 shows the further drop as **≈200 °C "minh hoạ"** caused by cold walls and blow-by. Nothing on screen claims that cold intake air alone drops below autoignition. The Reels zone and the ending hold pass.

Four fixes are needed before shipping. Two are overlapping text and graphics, one is a misleading wax number, and one is a fix that the video never shows.

## MUST

| # | Time | Problem | Concrete fix |
|---|---|---|---|
| 1 | ≈21–26 s (scene "Mất nhiệt khi đề") | The label "dầu không cháy → khói trắng" (y≈628) sits on the injector's top cap and yellow fuel line. "khói trắng" collides with the valve stem and spring, and its leader runs straight down through the valve stem (full_24.png). | Move the label left/down into clear space, for example left of the cylinder at y≈1250 under the thermometer, or above the head at y≈560 with the cylinder clear. Run the leader at an angle to the white bubbles in the chamber or to the exhaust port, not along the valve stem. |
| 2 | ≈30–37 s (scene "Bugi sấy") | The hero "≈1.000 °C" overlaps the injector cap: "1." is drawn over the injector top. Its dashed leader crosses the valve spring and the injector before it reaches the glow-plug tip (full_33.png). The number reads as if it belongs to the injector or valve. | Put "≈1.000 °C" on the glow-plug side, left of the plug, for example x 120–400, y≈820–900 under the "bugi sấy" label. Alternatively, put it inside the chamber next to the glowing tip with a short leader that crosses no other part. The countdown icon then moves a little lower. |
| 3 | ≈37–42 s (scene "Dầu đóng sáp") | The hero "+3 °C / điểm đông đặc cho phép (mùa đông)" is unclear and nearly misleading. A layperson who has just seen −5 °C reads "+3 °C" with no context. "cho phép" does not say that this is the legal *maximum* pour point, which means that compliant fuel may already gel at +3 °C. | Rephrase per research §3b: "dầu đạt chuẩn vẫn có thể đặc ở +3 °C" or "Quy chuẩn VN: điểm đông đặc ≤ +3 °C (mùa đông)". Optionally pair it with a small thermometer at −5 °C so the comparison (−5 is below +3) reads in 1 s. |
| 4 | 46–52,5 s battery scene, and end card 55–62,5 s | The battery problem is shown (99 → 65 %, slow cranking), but no fix is ever given. The end card says only "→ sấy nóng, dầu không đóng sáp", so a layperson learns why the battery hurts but not what to do. | Add the third fix to the end card, following the research plan: "→ bugi sấy, dầu không đóng sáp, ắc quy khoẻ" (or "sạc đầy ắc quy"). Keep it on 1–2 lines inside x 120–888. Alternatively, add one line in the battery scene: "→ sạc đầy / thay ắc quy". |

## SHOULD

- **4,5–15 s (compare 30 °C vs −5 °C):** the two cylinders are small (≈280 px wide) and y≈1250–1900 is empty. Scale both cylinders up about 1,4× and move them down, staying above y 1500, so the hot/cold chamber colours read on a phone. The 30 °C (warm) cylinder also has the same light-blue "cold" walls as the −5 °C one. Make its walls neutral or warm, so that blue walls mean "cold walls" consistently in scene 3.
- **4,5–15 s:** the pistons sit at TDC holding 556 / ≈460 for about 4,5 s. That is fine for the "hold ≈2 s" comparison rule, but check stillcheck passes.
- **16,5–27 s:** the "vách lạnh hút nhiệt" leader drops vertically through the cylinder head and exhaust port to reach the wall. Route it from outside the cylinder (right side) to the wall. The crankcase and sump bottom reach y≈1660, below the 1500 Reels line. Shift the whole engine up about 150 px or dim the sump as background.
- **37–46 s:** "hoặc: phụ gia chống đông, dầu mùa đông" implies a winter grade is available. Research §3b says Vietnam sells none, and additives must be added *before* the cold (above cloud point); they do not dissolve wax that has already formed. Suggested text: "hoặc: pha phụ gia chống đông trước khi lạnh". Drop "dầu mùa đông", or say "dầu −10# (TQ)". This scene also shows up to 5 text items (title, subtitle, "+3 °C" plus its caption, "hoặc…" line, warning, 2 labels). Make sure "+3 °C" is fully gone, not just dimmed, when the fix lines appear (at 43,5 s the warning fades in on top of the faded hero area).
- **46–52,5 s:** the subtitle says "nhớt đặc", but nothing shows thick oil. Either add a thick-oil drip or sump detail, or drop "nhớt đặc" from the subtitle. The battery uses 0 °C (65 %) while the story is set at −5 °C. That is honest (sourced point), but a caption "ở 0 °C" near the number, or a note that it is lower at −5 °C, would help. Start the gauge at 100 %, not 99 %. The battery has no ground (−) cable; add one to the engine or starter.
- **27–37 s:** the glow plug enters at an angle that runs right beside the head's coolant passage. It reads acceptably, but leave a few px gap so it does not look as if it pierces the water jacket.
- **Scene 2 to scene 3 link:** consider one word in scene 3, for example "đề chậm → lâu → mất nhiệt", so the 150 v/ph reads as the cause. The battery scene could then call back to it ("→ đề chậm hơn nữa"), closing the loop.

## Per-scene notes

| Scene | Time | 1-second test | Notes |
|---|---|---|---|
| 1. Đề mãi không nổ | 0–4,5 | Pass: truck, white puff, big "−5 °C" | Title/subtitle within 288–1248. Truck at y≈1040–1360, front end x≈930 (just under 960). Below 1500 is only road and snow. Good opener. |
| 2. Nén ít nóng hơn | 4,5–16 | Pass: 556 vs ≈460 big, two colours | Honesty subtitle is correct and concise. Pistons compress in sync, numbers count up. Cylinders are too small (see SHOULD). Injector, exhaust valve and port, coolant passage are drawn correctly for DI. |
| 3. Mất nhiệt khi đề | 16,5–27 | Pass: thermometer below the 210 line | Labels appear one at a time (wall, blow-by at the rings, unburned fuel), ≤3. "≈200 °C minh hoạ" is properly flagged as illustrative. The white-smoke step is a nice link to scene 1. Overlap at 21–26 s (MUST 1). Sump below 1500. |
| 4. Bugi sấy | 27–37 | Pass: glowing tip plus "≈1.000 °C" | Plug position is correct: angled, tip in the chamber near the spray. Dash coil icon with countdown 5 → 1 s, then "đề!", then combustion with force arrows: clear cause → fix → result. Crank dimmed. Hero overlap (MUST 2). |
| 5. Dầu đóng sáp | 37–46 | Mostly: the wax on the filter is clear, "+3 °C" is confusing | Wax builds on the outer face of the pleated element, flow dashes stop, then heater band plus up-arrows melt it and flow resumes. Technically sound. The "Không đốt lửa, không pha xăng" safety line is good. Wording issues (MUST 3, SHOULD). |
| 6. Ắc quy yếu đi | 46–52,5 | Pass: bars drop green → amber, 65 % | Starter pinion on the flywheel ring gear is correct. No fix shown (MUST 4). Missing ground cable, "nhớt đặc" not visualised. |
| 7. Nổ máy! | 52,5–62,5 | Pass | Back outside at real speed. Glow light, then the start: white puff that thins to clear, road posts moving. Summary is fully on screen by ≈57 s, so the **hold is ≈5,5 s (≥4 s OK)**. Text within x 120–888, y ≤ 720. Add the battery fix (MUST 4). |

Global checks: titles ≥64 px and subtitles/labels ≈30–34 px are legible at phone size. "tốc độ thật / chậm lại / tua nhanh" tags are present in every scene. No text below y 1500. No text clipped at the frame edges. Colour meaning is consistent (orange = heat, blue = cold, yellow = fuel).
