# REVIEW 2: "Cân bằng điện tử ESP và kiểm soát lực kéo TCS" (renders/final.mp4, 69 s)

Independent round-2 review. I judged only from the frames: review2/x_001…x_046 and full-size frames extracted into review2/full_*.png, plus crops at 51.5–54.5 s, 35 s and 56 s. I checked them against channel/HYPERFRAMES.md, research.md and REVIEW1.md. I did not read index.html or the README.

## Verdict: **FIX** (one small MUST. Everything else is shippable.)

### Round-1 MUSTs

**MUST 1 (TCS payoff): FIXED ✓**
- **31–33 s:** The labels "giảm ga", "phanh" and "bánh bám" and the cut-away fade out while the car is still on the mud.
- **33.2–37 s:** The view is the plain car on the road at "tốc độ thật". The car rolls up off the mud, about one car length per second, and leaves the frame at the top by about 36.5 s. The mud blob stays behind with tyre tracks. That gives about 3.5 s at real speed with no labels, so it meets the ≥ 2.5 s target.
- **"xe: 0 → chạy":** It sits under ≈3× (about 32 px). It answers "xe: 0 km/h" from 6–13 s.

**MUST 2 (ESP outer-front wheel): mostly fixed, but "only that tyre glows" is not met**
- **What is fixed:**
  - All four tyres are drawn.
  - The label now reads "bánh trước ngoài", with a leader line to the right-front tyre.
  - The blue arrow starts at that tyre and points backward.
  - The clockwise yaw arc now fades out as the car realigns (54–55 s).
  - "≈28 → 19 °/s" now appears above ≈2.200 N·m (Round-1 SHOULD 1 done).
- **What is still wrong, from crops at 53 s:**
  - **(a) The blue glow is hidden.** The arrow's tail and the leader line's end dot sit right on top of the braked tyre. The tyre shows only as a faint pale-blue blob under the arrow, not as a glowing tyre.
  - **(b) Two other tyres are highlighted in red.** Both rear tyres carry a bright red outline (left over from "đuôi văng") for the whole braking scene, 51–55 s.
  - **Result:** at phone size there are three highlighted tyres (red, red, blue), and the one that matters is the least visible. The 1-second read "only the outer front is braked" fails.

### Other rule checks

| Item | Result | Detail |
|---|---|---|
| Catalogue rule (§1b) | ✓ | Opens the video. Position lines "TCS · 1/2" and "ESP · 2/2". The end card returns to the catalogue with "ABS phanh không bó cứng / TCS tăng tốc không quay trơn / ESP vào cua không văng đuôi". |
| Ending | ✓ | The end card is fully up from about 64 s to 69 s (about 5 s ≥ 4 s). The hero is "25 lần/giây" with "ESP kiểm tra hướng xe" (Round-1 SHOULD 6 done). |
| Reels zone (§2) | ✓ | No text below y 1500. All text is inside x 120–888. Only the dimmed rear half of the 26–33 s cut-away car goes below y 1500; it has no labels and is unchanged from round 1. |
| Text size | ✓ | Titles about 64 px. Secondary lines ("xe: 0 → chạy", "≈28 → 19 °/s") about 32 px. |
| Clipping | ✓ | No clipped text. |
| Overlaps | ✓ | None, apart from fade-out ghosts. |
| Facts | ✓ | All numbers match research.md. |
| Round-1 SHOULD 2 | ✓ | Van hút is now shown ĐÓNG first (21–22.5 s), then MỞ. |
| Round-1 SHOULD 4 | ✓ | The slip-indicator chip is larger. The "Xe đi đúng đường cua" scene is now about 5 s (57–62 s). |

## MUST

| Time | Problem | Concrete fix |
|---|---|---|
| 51–55 s | The braked outer-front tyre does not visibly glow, and other tyres compete with it: (a) the arrow tail and the leader line's end dot cover the blue-glowing right-front tyre; (b) both rear tyres keep a bright red outline through the braking scene. The viewer sees two red tyres and one hidden blue one. | (a) Start the arrow just behind the tyre, about 10–15 px past its rear edge, so the whole tyre shows. End the leader line at the tyre's outer edge, without a dot on top of it. Make the glow a solid blue tyre fill plus a soft halo about 1.5× the tyre size, clearly brighter than the pale blob now. (b) Fade the red rear-tyre outline to the normal black tyre style by the time the brake starts (≈51.5 s), so during 51.5–55 s the **only** coloured tyre is the blue outer front. Optional: also fade the red no-ESP ghost path before the brake starts, because it runs right past the braked tyre. |

## SHOULD

1. **33–37 s:** "lực kéo" was replaced by "xe: 0 → chạy", so "≈3×" no longer has a unit and could be read as "the car goes 3× faster". Use "lực kéo ≈3×" as the hero (or keep "lực kéo" in the hero line) with "xe: 0 → chạy" below it.
2. **52–54 s:** The "mô men xoay" leader line runs diagonally across the road from the far left to the arc. Put the label just outside the arc, top-left of the car, so the leader line is short.
3. **5–13 s (carried over from round 1):** The spinning mud wheel is still hidden under the mud blob, so only the spray shows that it spins. Nothing shows that the driver is on the gas either.
4. **36–37 s:** As the car leaves at the top, it slides under the title scrim. That is harmless, but cutting about 0.3 s earlier, or letting the car exit before reaching y 300, would look cleaner.
