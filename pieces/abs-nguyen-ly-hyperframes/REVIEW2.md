# REVIEW 2: "Nguyên lý hệ thống phanh ABS" (renders/final.mp4, 63 s)

This review worked only from the frames (review2/x_*.png, plus full-size frames in review2/full_*.png and a 10 fps strip of 39,5–41,7 s) and checked them against HYPERFRAMES.md §1b/§2 and research.md §3–4. Index.html and the README were not read.

## Verdict: **FIX** (one small fix, then SHIP)

All four round-1 MUSTs are fixed. One new contradiction came in with the new ĐÓNG/MỞ labels, and it breaks the "readable in 1 s" goal that MUST 3 was about.

### Round-1 MUSTs

| # | Status | Evidence |
|---|---|---|
| 1. Locked car drives through the stopped car | **Fixed** | From 11,5 to 14,5 s the locked car stops with a clear gap of about 15 px behind the hazard car's rear bumper, and the bodies never overlap. The dashed "hướng lái" curve goes round the obstacle on the left while the red straight path ends at it, which tells the story well. |
| 2. Slip warning vs the 10–20 % band | **Fixed** | Sensor scene: ≈9 % → ≈18 % "trượt" (white) → **≈30 % "sắp bó cứng!"** (red, with a short red "bánh" bar and slow pulses). The cycle scene shades 10–20 % green. The numbers now agree (research §3 gives 10–30 % as efficient, 10–20 % as the target). |
| 3. Valve state readable, ĐÓNG/MỞ labels, upstream higher pressure in hold | **Fixed** (but see new MUST) | Hold, 26–30 s: "van giữ áp: **ĐÓNG**" in red, with a white gate block that cuts the channel. The master-side line is bright and thick, the caliper side darker and thinner, and the gauge has a dashed "frozen" ring. Release, 31–36 s: "van giảm áp: **MỞ**" in green, with flow dots into the accumulator. Reapply, 37–40 s: "van giữ áp: **MỞ**" in green, with a full-width bright channel. Each state can be read in under 1 s. |
| 4. Readable ending with a takeaway card held ≥4 s | **Fixed** | The card "Bánh không bó cứng → vừa phanh, vừa lái / cảm biến → ECU → van, ≈15 lần/giây" is fully visible from about 56,5 to 63 s (≈6 s). The zoom-out stopped: the stopped ABS car, its tyre marks, the obstacle with blinking hazard lights and the ≈44 m "từ 100 km/h" bracket all stay readable. |

## MUST

1. **≈40,5–41,6 s: "Bước 3: tăng áp" shows "van giữ áp: ĐÓNG".** For the last ~1 s of the reapply scene, the label flips to red **ĐÓNG** and the gate closes, at full opacity, under the title "Bước 3: tăng áp" and the subtitle "van giữ áp **mở**, áp suất lên lại". A viewer reading the frame sees the subtitle and the label say opposite things, in the one scene whose job is to teach "đóng/mở". (Toyota does alternate hold and increase during reapply, but this scene does not explain that, and the cycle graph after it already shows the repeating pattern.)
   *Fix:* keep the holding valve **MỞ** (green, open channel) until the scene has faded out. Let the next scene ("Lặp lại cả 3 bước", the sawtooth graph) show the return to hold. If you want to keep the re-close, start the fade before the flip, so the ĐÓNG state is never seen at more than about 30 % opacity.

## SHOULD

- **56,5–63 s, ending drift:** the slow one-way camera move keeps carrying the ABS car up toward the card. By 62,5 s the car's roof and the top dashed tick of the 44 m bracket are only about 10 px below the card's bottom edge (y ≈ 612). Stop the drift at about 57 s, or move the road scene about 80–100 px down, so the car stays clear of the card with at least 40 px to spare. The card's border also reaches x ≈ 900, past the 888 limit. The text inside is fine, but bring the box in to x ≤ 888.
- **Reels zone (still open from round 1):** a passed-by obstacle car still sits below y 1500: about 1520 at 4,5 s, about 1760 at 6 s, and about 1520 at 52,5 s. It is not the focus at those moments, but moving the road scene up about 150 px in the outside shots would clear it.
- **22,5–25,5 s:** the hold scene's subtitle "van đóng, áp suất không tăng thêm" is already showing while the valve is still drawn open (the normal-flow intro). Use a neutral subtitle for the intro beat, or show the subtitle when ĐÓNG appears.
- **39–40 s, reapply:** the pump and accumulator are only half dimmed, and the upstream line is dotted and dim while the downstream line is bright. That is fine, but dimming the release branch to ~35 % would keep the single focus on the holding valve.
- **Car scale outside (0–7,5 s, 48–57 s):** the car is still small (about 50×120 px). The swerve reads, but a 1,2–1,5× tighter framing during the swerve would help on a phone.

## New-problem sweep

- No overlapping labels and no clipped text were found. All text stays within x 120–888 and y 288–1248, and no number or label sits below y 1500.
- Valve states match research §4 in every step (hold: holding valve closed, release valve closed; release: release valve open, pump on, return to the master side between the master cylinder and the holding valve; reapply: holding valve open, release valve closed). The only exception is the late flip described in the MUST.
- There is one focal point per scene. The highlight box, the coloured state word and the dimming of other parts work together.
- The ECU card's right edge is now at x ≈ 876 (it was ≈890). The "xe"/"bánh" words were added to the ECU bars. The opening now shows a red brake glow when the car brakes. The cycle scene is renamed "Lặp lại cả 3 bước" and has giữ/giảm/tăng ticks. These were all round-1 SHOULDs.
