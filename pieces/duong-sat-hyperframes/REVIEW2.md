# REVIEW 2 — "Băng qua đường sắt khi tàu tới" (renders/final.mp4)

Independent round-2 review, 23/12/2026. I did not rely on the fix notes. Method:
- Frames from renders/final.mp4 into `/tmp/claude-0/s/842112162524/scratchpad/rv2/`: 1 fps for the whole video (`s/`, contact sheets `sheet0–7.png`), dense frames every 0.5–0.75 s at 9–18 s, 38–49 s and 62–73 s (`d/`, sheets `dense2/5/7.png`), 10 fps through the 41.4–43.4 s camera glide (`glide.png`), and full-res stills at 14, 27.8, 41.5, 42.5, 45.4, 66 and 70 s.
- Audio: ebur128, silencedetect, a 20 ms RMS/peak envelope over 44–48.5 s, and frame luma (signalstats) around the flash. Also `channel/stillcheck.py` and a facebook.md length check in Python.

## Round-1 MUST items: status

| # | Item | Status | Evidence |
|---|---|---|---|
| M1 | Scene 5: barrier and rider rounding the tip clearly visible | **FIXED** | 38.5–42.0 s: the camera now sees the down arm side-on across the right lane, with lamps flashing. The orange rider swings around the tip (40.0–41.5 s), clearly separated from the arm. |
| M2 | Scene 2: arm and lamps in the foreground, "≥ 40 s" on the timeline segment | **FIXED** | 9.3–18 s: the lamp head (alternating) and the down arm with its glowing lamps fill y ≈ 800–1500. The "≥ 40 s" chip sits right above the bracketed 40 s segment of the bar. The bar marker moves along it, and the bar is labelled "đèn, chuông / chắn hạ xong / tàu tới". All text is ≥ 30 px and inside x 120–760. |
| M3 | Scene 7: train visible, "tàu tới" arrow, 45° clearly toward the train, crossing active | **FIXED** | From 63 s the train headlight is visible at the far end of the track (y ≈ 690). The train is clearly a loco by 68 s and grows until 73 s. It stays below the subtitle and is never hidden. A red arrow on the track with a "tàu tới" tag gives the direction. The runner ends on the train side of the road, up-track of the bike. The yellow arc between the up-track line and the green escape arrow shows the 45°. Lamp flashing (left edge) and lit arm lamps make the crossing read as active. |
| M4 | Loco windscreens and headlights | **FIXED** | 27.8 s and 45.4 s full-res: two dark windscreen panes with a centre pillar and wipers, two lit headlights in the blue band, and the glow sits at headlight level (no longer above the roof). |

## Other checks (passed)
- **Format:** 1080×1920, 30 fps, 79.0 s (≤ 180 s). The end card runs 73.3–79 s (≈ 5.7 s, ≥ 4 s).
- **Camera:** the scene-5 glide at 41.5–43.0 s is a smooth one-way swing with no jump or reversal (10 fps check). No objects clip through each other and nothing pops. stillcheck: PASS, no frozen segments.
- **Loudness:** −15.2 LUFS integrated, true peak −1.1 dBFS. silencedetect (−40 dB, 1 s): no silence.
- **Crash punch:** the round-1 N1 suck-out was added. The bed dips to −19…−25 dB RMS at 45.52–45.58 s, then the hit lands at 45.60 s at −8…−10 dB RMS and holds through 46.5 s. That is ≈ +15 dB over the dip and +5 dB over the pre-hit bed. The white flash ramps up from 45.53 s and peaks at 45.67 s, so it is in sync within 2 frames.
- **Scene 5 → 6 cut (49 s):** the audio now ramps in over about 0.3 s instead of jumping.
- **Scene 6:** the "≈ 9,5 m" chip moved to the top (y ≈ 560) and no longer covers the passing train. The title is now "Dừng trước vạch".
- **Labels:** at most one object-name label per scene ("tàu tới" in scene 7). The rest are numbers or timeline events. No logos or brand names on the loco or coaches.
- **Text:** all titles, chips and the end card are inside x 120–888, y 288–1248. Estimates carry ≈ or "minh hoạ", and scene 4 says "tua nhanh ×4".
- **facebook.md:** Python len = 384 (≤ 400), including hashtags. Exactly 5 hashtags, all ASCII: #Animation #DuongSat #AnToanGiaoThong #XeMay #DuongNgang. It now reads "60 km/h (minh hoạ)".

## MUST
None.

## NICE
- **N1 — 68–73 s (scene 7): the abandoned bike drifts into the right column.** The slow camera pan moves the bike to x ≈ 820–1000 at y ≈ 1230–1380, so its rear wheel enters the Reels button column (x > 960, lower half) near the end of the scene. Fix: shift the scene-7 camera target ≈ 1 m toward +X, or stop the pan ~40 px earlier, so the bike stays at x ≤ 940.
- **N2 — 64–73 s: the "chéo về phía tàu, xa ray" chip has ≈ 70 px of empty dark padding on its left** (box from x ≈ 418, text from x ≈ 495). Fix: size the box to the text, or right-align the box under the "45°" chip.
- **N3 — 62.5–73 s: the flashing lamp head in scene 7 is cut off at the left frame edge** (x 0–60). The arm lamps carry the "active" cue, but a full lamp head would make it obvious. Fix: pan the scene-7 start ≈ 60 px left. This can be done together with N1 by narrowing the FOV slightly rather than panning.
- **N4 — 29–38 s (scene 4): carried over from round-1 N2.** "xe máy ≈ 40 m" is still a leader to a point, not a bar of the same width as the red 280 m strip. The 1:7 comparison does not read at a glance.
- **N5 — 9–18 s: the timeline panel's bottom-right corner overlaps the lamp post's bell cap** by ≈ 20 px. Fix: move the panel 30 px up, or shift the camera so the bell sits at y ≥ 840.
- **N6 — 43–45.6 s:** after the glide the arm is end-on again. This is acceptable because the sneak-around has already been shown, so it is noted only.

VERDICT: SHIP
