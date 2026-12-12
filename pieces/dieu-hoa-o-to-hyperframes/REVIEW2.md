# REVIEW2: Điều hoà ô tô (frames review2/x_001–x_059, video 88.6 s)

VERDICT: FIX (one small must-fix: the clutch-state chip text spills out of its box. Everything else is ready to ship.)

## Timing caveat: review2 frames run about 1 s ahead of the render
The frame at the 82.5 s slot, x_056, already shows "ĐIỀU HOÀ Ô TÔ". The render does not match that time. I pulled frames straight from `renders/final.mp4` (88.6 s, same build):

| Time in render | What is on screen |
|---|---|
| 82.0 s | "Gió mát ra cửa" scene |
| 82.3 s | "Gió mát ra cửa" scene |
| 82.5 s | "Gió mát ra cửa" scene |
| 82.8 s | "Chúc mừng!" starts to fade in |
| 83.0 s | the name starts to fade in |
| 83.4 s | the name is solid |

So the review2 PNGs are not at exactly (N−1)×1.5 s, and the **rendered video is correct**. Whoever exports the review frames should check that offset. Timing notes below were judged against the render where it mattered.

## Status of the REVIEW1 must-fixes

1. **Belt wraps around the wheel hub. FIXED.** The crank pulley, compressor pulley and belt are now inside the engine bay, above the arch (x_015–x_023, x_037–x_038). The wheel is dimmed in those scenes. In x_018 a red ✕ on the belt also acts out "tháo dây đai" (removing the belt).
2. **Liquid line and drier through the wheel. FIXED.** The liquid line now runs from the condenser bottom, up the front, and along the top of the engine bay to the valve (x_027–x_033). The drier sits on that top run, well clear of the wheel (x_032–x_033). The order is still correct: condenser → drier → pressure switch → valve.
3. **Labels on the hood, cowl and windshield lines. FIXED.** Every label and number now sits on an opaque dark pill in the y ≈ 640–700 band, or below the part:
   - x_010–x_013: "quạt gió" / "dàn lạnh", and "≈0 °C" beside the evaporator.
   - x_021–x_023: "≈80 °C".
   - x_031: "hơi ẩm" / "băng" / "axít" are now three separate pills, and the valve is not covered.
   - x_032–x_033: "bình lọc ga".
   - x_035: "≈3 °C", "băng", "cảm biến".
   - x_045–x_046: "lọc gió", "hộc đựng đồ".
   - x_049: "két sưởi".
   - x_052–x_053: "ống xả nước" is now white on a pill, below the floor, with its leader no longer crossing the evaporator.
4. **Dust scene with no focal point and no smoke. FIXED.** The particles are now about 10 px full res, and grey smoke puffs appear (x_041). The "bụi", "phấn hoa" and "khói xe" chips appear one at a time, each on its word.
5. **Mould barely visible. FIXED.** x_043 shows clear green and brown patches on the evaporator fins, a solid green "mùi mốc" pill, and smell squiggles at the vent.
6. **Reveal held under 4 s. FIXED.** In the render, "ĐIỀU HOÀ Ô TÔ" fades in at about 83.0 s, after the line starts at 82.76 s. It stays to 88.6 s, about 5.5 s. It is about 80 px and readable.

**Name check.** No "điều hoà", "máy lạnh", A/C text or snowflake appears in any frame before the final card.

## New MUST-FIX

1. **The clutch-state chip text spills out of its box** (x_019 "ĐÓNG", x_020 "NHẢ"). The word sits low in the chip and runs past the right border: the "G" of ĐÓNG and the hook on "Ả" cross the outline. This is the only text in the video that breaks its own box.
   **Fix:** Widen the chip, or auto-size it to the text plus about 14 px padding each side. Centre the text vertically. Raise the green ĐÓNG text slightly in brightness for contrast on navy.

## NICE-TO-HAVE
- **x_028:** The "≈ 15 bar" and "≈ 2 bar" gauge captions are the only numbers without a pill. "≈ 2 bar" sits close to the hood and windshield line. Put them on the same dark pill.
- **x_039–x_046:** The front wheel is back to full brightness in the cabin scenes (dust, mould, filter), although it is not the subject. Keep it at the dimmed level used in x_014–x_033.
- **x_044–x_046:** The glovebox is still drawn over the blower, inside the HVAC box. Draw it slightly to the right (cabin side), or make it more transparent.
- **x_035:** The "băng" leader runs diagonally across the blower to the ice. Start it from the top of the evaporator instead.
- **x_037:** "Áp quá cao" (53.5–54.4 s) should show the gauge needle in the red for about 1 s before it swings to "mất ga". Check this in the render.
- **"chậm lại" chip:** It is still on during scenes that run at normal speed. This is optional cleanup.
