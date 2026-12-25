# REVIEW3 — Hộp số tự động (round 3)

Render: `renders/final.mp4` (97.6 s, rendered 2026-12-25 13:49 UTC, tree clean at 47125b5).
Frames used: `/tmp/claude-0/s/842112162524/scratchpad/atr3/`
- `g11.png`: scene 11, one zoomed crop per gear at 62.3, 64.6, 66.9, 69.2, 71.5, 73.8 and 76.1 s;
- `t01.jpg`, `t02.jpg`: the take, every 0.5 s from 45 to 61 s;
- `q01.jpg`–`q04.jpg`: every 2 s over the whole film;
- `h.png`: half-resolution frames at 5.5, 32, 42, 57, 60.3 and 95.5 s.

## Verdict: **SHIP**

The REVIEW2 MUST is fixed: in scene 11 the two engaged packs now light up in every gear, and the open packs are dimmed and no longer orange. All automated checks pass. What is left is SHOULD-level polish.

## REVIEW2 MUST: verified

Scene 11 (61–77.5 s), checked against the zoomed crop for each gear:

| Gear | Table | Lit on screen | Ratio shown |
|---|---|---|---|
| 1 | A+D | A cyan (top row), D red (lower brake), chips A and D | 4,17 |
| 2 | A+C | A cyan, C red (upper brake) | 2,34 |
| 3 | A+B | A and B cyan (both leaders go to the concentric top pack) | 1,52 |
| 4 | A+E | A cyan, E cyan inside the green drum (leader runs down the left) | 1,14 |
| 5 | B+E | B cyan, E cyan | 0,87 |
| 6 | C+E | C red, E cyan | 0,69 |
| R | B+D | B cyan, D red | −3,40 |

- In every gear exactly 2 packs and 2 chips are lit, and both match the table.
- The open packs are grey or dimmed. None is orange any more.

## REVIEW2 SHOULDs

| # | Status | Evidence |
|---|---|---|
| S1: take 55–60 s red-heavy, 4,17 box over the parts | **Mostly done** | The red is softer but still dominates the frame at 55–58 s. That is justified, because brake D is the element being held. From 59.4 s the box sits at the lower left (≈ y 1100) over the green drum, inside the safe zone. |
| S2: scene 2 dark, wheel under the title | **Half done** (as the builder said) | Brighter now. At 4.5–6 s the steering-wheel rim still runs behind "Chỉ có ga và phanh", but the text stays readable. |
| S3: scene 7 label and legend | **Done** | At 30–33 s, "bộ hành tinh" is at the left (≈ y 1210) with a leader line, and the legend clears the ring. |
| S4: end-card car too low | **Done** | At 95.5 s the car sits at ≈ y 1240–1480, so the wheels are above 1500. |
| S5: E leader crosses the drawing | **Done** | In 4th, 5th and 6th gear the leader runs down the left side and into the drum. |
| S6: scene 9 suns hard to tell apart | **Done** | At 40–43 s the small sun is gold and the large sun light blue. "85 răng" sits above the part with clear space. |

## Checks (rerun)

- Duration 97.6 s. End card is readable from ≈ 93.5 s, so ≈ 4.1 s.
- Loudness −15.1 LUFS integrated. No silence of 1 s or more (−50 dB).
- No scene cuts in 45–61 s (`scene > 0.12`: 0 hits).
- `stillcheck`: PASS. `layoutcheck`: PASS.
- `facebook.md`: 360 characters, 5 hashtags including #Animation.
- No regressions in the 2 s pass: titles and subtitles are consistent, there is one name label per scene, the scene 13 shift sequence D1→D6 works, the speed badges are correct, and "minh hoạ" appears on scene 13 and the end card.

## MUST

None.

## SHOULD (optional polish)

1. **4.5–6.5 s, scene 2.** The steering-wheel rim still runs behind the title block.
   - Fix: tilt the cabin camera down about 4° or move it back about 0.1, so the rim's top edge sits under y ≈ 420.
   - Or add a 60 % dark gradient behind the title band, as in the gearbox scenes.
2. **55–58 s, take.** The red brake-D housing fills about 40 % of the frame.
   - Fix: drop the emissive on the outer D housing to about 0.6 and keep full red only on the friction plates, so the held element reads as a pack and not as a red wall.
3. **94–97.6 s, end card.** A tree trunk and canopy appear at the right edge of the card (x ≈ 1020–1080), behind its upper right.
   - It does not overlap text. Moving that tree 3–4 m further along the road would clean up the frame.
4. **Pacing.** At 97.6 s the length is fine for Reels.
   - If one more cut is wanted, trim 0.5 s off each of the stator and lock-up scenes (18–28 s). They are the most static.
