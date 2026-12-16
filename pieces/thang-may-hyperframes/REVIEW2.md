# REVIEW 2: "Thang máy đứt cáp không rơi" (re-check of the render after the REVIEW1 fixes)

I judged from the frames only: 112 new frames in `tmr2/`, one every 1.5 s (frame N ≈ (N−1)×1.5 s), each 540 px wide. Coordinates below are full-size (1080×1920).

## Verdict: **SHIP**

All 9 MUST items from REVIEW1 are fixed, and I found no new MUST-level problems. Two cosmetic SHOULD items are still open (listed below); they don't block release.

## MUST items from REVIEW1

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Car vanishes or falls through the pit at the end of the fall scene | **fixed** | In f041 the car is still mid-shaft, with the ↓ arrow inside the shaft. The car stays visible through the cut. |
| 2 | Clipped orange arrow at y > 1500 in the zoomed f022 | **fixed** | f022 has nothing below the car. The arrow only appears after the zoom-out (f023), inside the safe zone. |
| 3 | Gauge shows "quá nhanh" while the car is parked | **fixed** | Across f042–f044 the car moves down the shaft while the bar goes from blue to red. |
| 4 | No visible link between the car and the governor loop | **fixed** | A link arm and marker connect the car to the loop. The "vòng cáp nhỏ" label rides with the car: y ≈ 1065 in f048, ≈ 995 in f049, ≈ 500 in f050. |
| 5 | Lever and wedges not the focal point; car dominates and runs into the title | **fixed** | **Lever (f067–f071):** the car is dimmed and its roof sits below the title band. The lever is bright orange, bolted to a bracket under the car, and labelled from f068. **Wedges (f077–f080):** the camera zooms right in on the rail and wedge block. The wedges turn green and clearly straddle the rail. |
| 6 | "≥ 115 %" box hides the clamp jaw | **fixed** | In f065–f066 the box sits low on the slab. The orange jaw and the "cái kẹp" label are fully visible. |
| 7 | "Dừng cho êm" comparison held < 2 s, and the headers dim | **fixed** | The ✕ and ✓ are both on screen from f084 (≈124.5 s) through f085, and the scene runs to ≈127.3 s, so the pair is held about 3 s. The headers stay bright and fixed, clear of the subtitle. A height bracket now shows the longer stop. |
| 8 | Otis paragraph drawn over the shaft and rails | **fixed** | f105–f106 now show one pill: "Otis, 1854: cắt dây, buồng đứng yên", sitting under the subtitle and clear of the drawing. |
| 9 | "40–50 %" box covers the motor | **fixed** | In f018–f020 the box sits at the top-left, away from the motor. The motor is fully visible and pulses red. |

## SHOULD items from REVIEW1

| Item | Status |
|---|---|
| Both arrows pointed down in the counterweight scenes | **fixed**: ↑ car and ↓ counterweight (f015–f019) |
| "khối sắt" leader crossed the car | **fixed**: the label now sits right beside the counterweight (f015–f016) |
| "× 12" box over the passengers; broken strand still taut on the counterweight side | **fixed**: the box is on the ceiling slab, and the broken strand shows only short red stubs (f030–f032) |
| "Ngắt điện": governor small, motor clipped at the frame edge | **fixed**: the scene opens zoomed on the governor and switch (f059–f060), then pulls back with the motor fully in frame (f061–f062) |
| Bicycle-wheel inset on top of the car | **fixed**: it now sits in empty space under the wedge (f080) |
| "ống dầu" label over the tension pulley | **fixed**, mostly: the label sits above-left of the pulley and only the leader passes close to it (f093) |
| End-card name label on top of the traction sheave | **fixed**: moved left, over the governor (f108–f112) |
| End-card small lines ("quy chuẩn VN…", "thợ gọi…") at about 28 px | **not fixed**: they still look about 28 px. Bumping them to at least 30 px would be nice. |
| "chậm lại" / "minh hoạ" tag at x ≈ 894 | **fixed**: its right edge is now at about 880 |
| Red ✕ in the door scene at x ≈ 890–920 | **fixed**: now at about 860 (f096–f097) |
| Opening was ≈ 3 s of an empty building | **partly fixed**: the car is visible from f001. There is still no snapping-cable hook. Optional. |

## New problems

- I found none at MUST level.
- **Name leak:** none. "Hoá ra đó là" appears alone at f107. The name, the labels and "governor / thắng cơ / bộ hãm" first appear at f108 (≈160.5 s).
- **Banned words:** "phát minh / sáng chế / chúc mừng" appear nowhere.
- **End card:** held about 8 s.
- **Safe zone:** no text or focal part below y 1500. All labels sit within x 120–888.
- **Comparisons:** "Dừng cho êm" is held about 3 s and "Nếu bị kẹt" about 3 s or more, both above the 2 s minimum.
- **Minor, not blocking:** the "40–50 % / của tải + buồng" caption reads a bit ambiguously. It means the counterweight equals the car plus 40–50 % of the rated load. Consider "buồng + 40–50 % tải".
