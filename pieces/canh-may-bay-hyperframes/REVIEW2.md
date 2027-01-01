# Review 2 (independent) – renders/upload.mp4, 136.4 s, 4093 frames

**Verdict: SHIP.** Both must-fixes of REVIEW1 are fixed on screen. No new must-fix found. One small new-looking lighting flicker (optional 1) is worth fixing if that segment is ever rendered again.

Method: all 4093 frames extracted at 540×960; contact sheets of the whole film at 2 frames/s; two frame-difference scans over every frame (whole picture, and 120 px blocks for steps and one-frame flashes); five consecutive frames at each of the 13 segment joins; about 470 frames at 1080×1920 for the changed and airflow shots. Code was read only to find the cause and other possible places of optional 1. Sound was not heard.

## Points asked about
1. **Air lines – FIXED.**
   - **Flap section 50.0–52.6 s:** every line stays wholly above or below wing and flap at every flap position; the line next to the surface follows the flap to its rear edge; air leaves clearly downward. The corners above the nose are gone. A tiny wiggle remains just behind the flap's rear edge, 51.2–52.5 s (optional 2).
   - **Wing section and pressure 26.5–41 s:** clean, smooth, air turned down.
   - **Hand 17–24.5 s:** no line through the hand. The line that changes side fades out below (19.8 s) and in above (20.2 s). Lines over the forearm pass in front of it.
   - **Tailplane 65.9–68.5, ailerons 84.9–88.5, fin 106.4–109.1 s:** no line ends or disappears in a panel; air is turned the same way as the panel. Lines drawn over the orange panels are the air behind the panel, nearer to the camera.
   - **Uncut wing piece at the left edge:** one line crosses it for about 60–70 px. It lies evenly over the metal without a break, so it reads as passing in front, not through. Acceptable.
   - Bright pulses on the lines run from front to rear in all these shots (8 consecutive frames each).
2. **59.3–62.3 s – FIXED.** The left elevator fills most of the picture width, tilts up 59.7–60.0 s and is held until the camera pulls back at 60.7 s (still up afterwards). The nose then rises clearly, 61.2–62.3 s. Direction correct, no reversal.
3. **Smaller points – FIXED.**
   - 25.0–25.9 s: red sliver gone; the wing is now seen from above and is large.
   - 87.9–88.6 s: no fragment at the right aileron.
   - Left aileron fully up 85.9–86.5 s; right aileron fully down 87.8–88.5 s; nose left about 107.0–107.6 s; nose right 108.4–109.1 s. Short but readable.
   - End card: all lines readable from 132.3 s to the end, 4.1 s.
4. **82–83 s and 124–125.3 s – nothing odd.** The pilot's face is gone from the left edge; hands stay on the wheel. The engine is now the same orange as the other parts, and the camera move is smooth.

## Must fix
None.

## Optional
1. **58.63–58.80 s and 60.97–61.00 s: pale band on the fin.** A lighter area with a hard vertical edge (about 16 of 255 brightness steps) grows over the rear half of the fin for 6 frames and snaps away at 58.83 s; it shows again for 2 frames at 60.97 s. Full-size frames 1764 and 1829. At normal speed it is a faint flicker during fast camera moves, so not a must-fix. Cause: the edge of the shadow area (`index.html`, line with `dist < 24 ? c.tgt : …`) crosses the fin and then jumps. Keep the shadow area wide enough to hold the whole tail in scene `pa`. The other three places where the same switch happens (25.23, 114.27, 116.53 s) show nothing.
2. **51.2–52.5 s:** small wiggle in the nearest line just behind the flap's rear edge; the same at the right aileron's rear edge, 88.1–88.5 s.
3. **20.5–24.5 s:** the two or three lines nearest the hand bunch together and touch below the wrist.
4. **20.4–24.5 s:** the top lines still rise well above the fan's rim (from REVIEW1).
5. **58.0–58.4 s:** sweep from wing to tail still very fast (from REVIEW1).

## Whole film
- **Joins** (frames 253, 488, 734, 1310, 1578, 1965, 2248, 2452, 2804, 3013, 3129, 3312, 3411): no jump, flash or repeated picture.
- **Scans:** the remaining steps are centre-line dashes, runway edge line and marker lights entering the picture, arrows appearing, and fast camera moves. Optional 1 is the only lighting fault found.
- **Backwards motion:** none seen. Ground, clouds and dashes move toward the tail; crosswind goes left to right; wheels roll the right way.
- **Left and right, up and down:** picture agrees with the words throughout (wheel left, left aileron up, left wing low, lift arrow left; then right; left pedal, rudder left, nose left; then right).
- **Text:** inside x 120–888 and y 288–1248, spelling correct, nothing important covered. (The box of the end card starts at x ≈ 104; its text at 134.)

## Not checked
Sound cannot be heard, so voice, music and sync are unchecked; picture timing was compared only with the times in voice.json. Not viewed as a playing video or on a real phone: speed and flicker are judged from single frames. Subtitles and Facebook post were not read again.
