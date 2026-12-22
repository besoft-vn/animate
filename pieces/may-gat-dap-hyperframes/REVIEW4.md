# REVIEW 4: Máy gặt đập liên hợp, bagging version (renders/final.mp4, 189 s), round 2

Independent round-2 check of the REVIEW3 fixes. Sources:
- gd6/ frames;
- new frames in scratchpad `rv2/`:
  - `sheetA.jpg` (2.6–9.1 s), `far.png` (3.5 s farmers), `pour.jpg` (6.2–7.9 s);
  - `sheetB.jpg` (120.2–129.9 s), `lever.jpg` (126.0–127.5 s at 10 fps), `drop.jpg` (127.7–128.8 s at 10 fps);
  - `drop129.png`, `lev126.png`, `h68.png`;
  - `seams.jpg` (each splice point ±0.1 s), `sheetC.jpg` (131–187.5 s), `sheetD.jpg` (hook, reel, belts), `real.jpg` (crops at 171, 175.5 and 180 s);
- also `layoutcheck` (PASS), facebook.md len(), voice.json.

VERDICT: SHIP

## Owner requests
- **Bagging type, no ghe/tank/pipe:** met. Hook, pour, unload, real, reveal and card show sacks, the platform and the bagging worker. There's no boat, tank or unloading pipe anywhere. The bagging worker is also visible on the platform in real (171, 175.5 s) and reveal (180 s), so "2 người" (driver + bagger) matches the picture.
- **Realistic people/machine:** met at the level asked. The farmers now read as people, and the bagging worker no longer breaks or clips.
- **Ending:** unchanged. "Đây là … máy gặt đập liên hợp" lands on "máy", the card runs ≈ 5.9 s, and "bạn vừa làm"/"Hoá ra" appear nowhere.

## REVIEW3 MUSTs: status
| # | Status | Evidence |
|---|---|---|
| M1 red lever grip through the worker's back | **Fixed** | 5.5–9.1 s and 125.8–129.1 s: the grip folds outward (+x) and never touches the worker (`pour.jpg`, `lever.jpg`, `drop.jpg`). |
| M2 hip jack-knife / shirt lump / sinking into the wall | **Fixed** | The bend is now hip ≈ 40° plus bent knees. The belt covers the seam, so no blue lump shows. The torso stays clear of the body wall. Hands are at the sack mouth or the sack body. It reads as a man working. |
| M3 sack through the rail, landing in the Reels zone | **Fixed** | 128.2–128.4 s: the sack leaves through the open outer edge and touches no rail bar. It rests at x ≈ 430–880, y ≈ 1100–1340 (`drop129.png`), and the "thả xuống ruộng" label sits on the sack. |
| M4 farmers' sunglasses/mask look | **Fixed** | 2.45–4.2 s: skin between the brim and the eyes, with visible eyes and brows. There are 4 farmers, which also clears N1. |
| M5 facebook.md over 400 | **Fixed** | `len()` = **384** including the hashtag line. 5 hashtags, all diacritic-free, including #Animation. No ghe/bồn and no "bạn vừa làm". |

## New problems from the fixes
- **Splice seams** (9.2, 42.8, 51.2, 120.3, 129.8, 150.3, 161.5, 169.3 s): every one lands on an existing scene cut with the usual dip. I found no mid-shot camera jump and no frame repeat or skip. The 150.3 seam is 0.1 s before the 150.4 scene cut, inside the fade-out of the engine scene, and isn't visible.
- **Labels/text:** `layoutcheck 0.05` passes. All chips seen are inside x 120–888 and y 288–1248. The smallest text is the 30 px pill and card note. No clipping was found.
- **Rail inconsistency (task 3):** in lift (115–120 s) the machine is a ghosted cutaway. In sink/track/real/reveal the platform is small, at the far end of the machine, and seen from the side or front. The outer rail is a few thin yellow bars that a viewer can't compare with the unload close-up. **Not noticeable. No action needed.**

## MUST
None.

## SHOULD
- **S1. Leader line crosses the worker's face.** Times: 126.1–127.0 s (`lev126.png`).
  - The "cần gạt" chip sits on the worker's hat brim. Its leader runs diagonally across his face and shoulder to the grip.
  - Fix: put the chip to the right of the divider box (≈ x 640, y 760) so the leader comes in from the right/top and stays off the body.
- **S2. "buộc" is still not really seen.** Times: 127.0–127.7 s.
  - The raised camera now looks down mostly at the nón. The tied sack mouth is hidden under the hat and arms.
  - Acceptable, because the action is implied and the sack comes off tied. If touched, show the tie with either a short "buộc miệng bao" chip on the ring or a slightly more side-on angle.
- **S3. The unload camera whips fast.** Times: 127.7–128.6 s.
  - About 90° of orbit happens in ≈ 0.9 s. It's continuous, not a jump, but it's quick on a phone and briefly crops the worker out.
  - The sack also touches the ground at ≈ 128.4 s, slightly before "thả" (128.6). Word times are estimates, so this is within tolerance.
  - Fix if re-rendering: ease the orbit over 1.3 s starting ≈ 127.6.
- **S4. Belt scene is still busy.** Times: 150.4–161.5 s.
  - Better than before: side-on, and "bơm dầu" points at a real pump block. Long dark belts still run off the left frame edge (151.5, 160.8 s).
  - Fix: shorten or hide the belts whose far pulley is off-screen.
- **S5. Number chip near the worker's head.** Times: ≈ 7.4–8.0 s. When the worker straightens up, his hat sits right under or behind the "≈ 15 phút / cho một công lúa" chip. Minor. You could nudge the pour camera ≈ 40 px down.

## NICE
- **N1.** At 129.0 s the red lever grip peeks out behind the "Đóng bao" title, at the top left. It's harmless.
- **N2.** In the reel scene, the white sack rows in the background read as white blobs. They're fine, but could be hidden like the palms were.
