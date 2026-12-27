# REVIEW2: second independent review of renders/upload.mp4 (narrated version, build of commit 9803091, 27/12/2026)

**Verdict: SHIP.** The four fixed items are resolved. The changes brought no new visible defect.

## Must-fix

None.

## Optional (neither blocks posting)

1. **Subtitles, two breaks still split a phrase.** Block 3 (6.74 s): "Vậy cái gì đẩy cả khối nặng / ấy lao tới…" separates "khối nặng ấy". Better: "Vậy cái gì đẩy cả khối nặng ấy / lao tới rồi bay lên trời?". Block 28 (82.56 s): "…nơi một hàng cánh / quay lại xen kẽ…" separates "hàng cánh quay" and invites the misreading "quay lại" (turn back). Better: "rồi chui vào máy nén, / nơi một hàng cánh quay lại xen kẽ một hàng cánh đứng yên" as two blocks, or break after "quay". Only the .srt changes.
2. **76.3–77.2 s:** the wing still hides the engine, and from 77.7 s the 80/20 bar still lies across it (REVIEW1 optional 3, not changed in this build).

## REVIEW1 items

| Item | Status | Evidence |
|---|---|---|
| 1. Background drops before sentences | Resolved | Falls are now gradual. At 22.2 s −37 → −43 dBFS over about 0.3 s (was −31 → −48 in 0.1 s). At 69.2 s −36 → −43 over 0.4 s (was −27 → −45 in 0.15 s). The quick return under the next words is gone at both. |
| 2. Gas streaks vanish at 52.23 and 58.70 s | Resolved | Frame by frame, streaks stay and dim as the turbines become solid. The one-frame block steps at both times are gone from the scan. |
| 3. Wing hides the engine | Unchanged | See optional 2. |
| 4. Casing lip, 96.17–96.20 s | Resolved | The lip is now a dim band. The one-frame brightness step there fell from about 50–59 to about 13 grey levels and is no longer noticeable. |
| 5. Temperature text over the fuel ring | Resolved | "≈ 1.400 °C" now sits right of the ring, inside the safe box, clear of ring and combustor. |
| 6. Jet streaks over the gear leg | Unchanged | Still cosmetic. |

## New checks

- **Draw order, 52.1–56 s and 58.5–61 s.** While the turbines are half transparent, streaks show through them more and more faintly. Once solid, only streaks on the viewer's side remain in front. No flame or streak shows through a solid shaft, disc or blade. No jump when the parts become solid.
- **Range seams.** 35.77, 42.97, 47.63, 58.47, 66.07 and 100.2 s are normal dips to dark at scene changes. 55.97 and 95.33 s lie inside a shot: brightness (92.8 → 92.9; 56.2 → 57.6) and frame difference run on smoothly. No colour step.
- **Compared with the previous build**, the picture differs only inside the changed ranges, apart from encoding noise.
- **Exhaust cone, 95.4–97 s.** Smooth dark grey with a soft edge, no banding or flicker, and it leaves the frame cleanly. The view is darker than before but blades, cone and streaks stay clear.
- **One-frame spikes, whole film.** Only known causes: scene dips, the stator blade passing the camera at 83.4 s, the last turbine blades leaving the view at 95.87 s, the casing edge passing at 96.67–96.77 s, and text or label changes.
- **Sound, measured only. I cannot listen.** −15.0 LUFS, true peak −3.0 dBFS, no silence over 1 s at −40 dB. Voice over background, 300–4000 Hz: 17.2 dB on average (17.7 before). The same short syllables as before measure lowest (3–8 dB: "ba" 34.94, "cho" 33.04, "khí" 93.2, "bảy" 1.7, "ra" 76.74), mostly because their word window is a gap or an estimate. The last line keeps 15–20 dB despite the louder fly-by.
- **Falls at the listed times.** 0.3, 10.3, 12.65, 16.4, 18.95, 22.2, 27.6, 69.2 and 101.85 s are now ramps of about 0.25–0.4 s. At 58.4 s the level falls about 9 dB in 0.2 s, on a scene cut, from a short rise in the effects; not a hole.
- **Near 12.99 s.** The background sits at −46 dBFS, then the clip snap and air burst bring it to −27 in one 50 ms step. That is the balloon being released, in sync with the picture. The voice at "phụt" (13.18 s) is about 25 dB above the background.
- **Subtitles.** 35 blocks, words identical to the script. Starts match the word times exactly, ends within 0.25 s. No overlap, at most two lines and 42 characters a line. Fastest blocks: 26 (20 characters/s) and 19 (19.6), both readable. Numbers now stay on one line.
- **Files and tools.** upload, final and phone-720 have 3336 frames; upload and final carry the same audio. simcheck, layoutcheck and stillcheck pass.

## Not verified

- How the sound actually sounds.
- The film on a real phone or inside the Reels interface.
- Unchanged ranges were compared with the previous build by number, not watched again.
