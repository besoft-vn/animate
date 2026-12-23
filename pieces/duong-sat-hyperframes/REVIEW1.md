# REVIEW 1 — "Băng qua đường sắt khi tàu tới" (renders/final.mp4)

Independent review, 23/12/2026. Method: frames extracted with ffmpeg (1 fps, plus 44.0–48.5 s around the collision, 39.5–42.5, 61.5–72.9, 77), full-res checks of key frames, audio analysis (ebur128, silencedetect, 10–20 ms RMS/peak/centroid envelope 44–48.5 s), `channel/stillcheck.py`, and research.md / ds-time.js / facebook.md cross-check. Frames are in `/tmp/claude-0/s/842112162524/scratchpad/rv1/c/`.

## Passed checks
- Format 1080×1920, 30 fps, 79.0 s (≤ 180 s). End card 73–79 s = 6 s (≥ 4 s).
- Loudness −15.5 LUFS integrated, true peak −1.1 dBFS. silencedetect −40 dB / 1 s: no silence. stillcheck: PASS.
- Collision sync: the white flash is on screen at 45.60 s, and the audio jumps at 45.58–45.62 s (centroid 2 kHz → 6.4 kHz, then a low boom with a 300–500 Hz centroid through 46.3 s). They line up within 1 frame. No gore: the train freezes at contact, the rider and bike are tinted red, and a "✕ Không kịp" card appears.
- Barrier timing (scene 1): the arm goes down from 1 s to 9 s (8 s, ≤ 12 s). The train reaches the crossing at ≈ 53 s on the same clock, so the arm is fully down ≈ 44 s before the train (standard: ≥ 40 s). Lamps alternate at 50/min (standard: 40–60). Half barrier on the right of each approach, stop line 3 m before the arm, right-hand traffic. All correct.
- Train direction and speed are consistent in every scene. It always comes from the rider's left (−X), and it runs at 60 km/h (16.7 m/s) in scenes 1, 2, 3, 5 and 6. Scene 4 is a ×4 time-lapse and the pill says so.
- 45° escape direction (scene 7) is geometrically correct: from the bike (1.15; 0.75) toward (−4.45; 6.35), i.e. toward −X (where the train comes from) and +Z (away from the track). The red debris zone points +X (the direction the train travels). This matches OLI/PennDOT.
- On-screen numbers match research.md. ≥ 40 s [V], ≈ 750 m [C], 17 m/s · 60 km/h "minh hoạ" [E], ≈ 280 m [C from E], xe máy ≈ 40 m [C], ≈ 9,5 m [C/model], "hàng trăm tấn" ≈ [C], 45° [V]. No accident statistics are shown. Estimates carry ≈ or "minh hoạ".
- Text ≥ 30 px (titles 64, subs 34, labels 36, bar labels 30), inside x 120–886 and y 300–1250. There is at most one object-name label per scene. No logos, numbers or brand names on the loco or coaches.
- Metre-gauge single track, concrete sleepers, ballast, crossing panels 2 m beyond the rails, alternating lamp head with bell, control cabinet. Motorbikes have mirrors, tail lights and grab rails. Riders wear helmets, keep their hands on the grips and put a foot down at a stop.
- facebook.md: Python len = 372 (≤ 400). Exactly 5 hashtags, all ASCII: #Animation #DuongSat #AnToanGiaoThong #XeMay #DuongNgang.

## MUST

**M1 — 38.0–49.0 s (scene 5 "Lách qua cần chắn"): the barrier being sneaked around cannot be seen.**
The camera at (≈21; 8.6; 10.6) looks along −X. The arm runs along X from the post (x 4.15) to its tip (x 0.25), so the camera sees it end-on: a ~30 px red/white stub behind the lamp post (see f39.5.png, f42.5.png). The scene title is about going around the barrier, yet the viewer never sees a closed arm or the rider swinging around its tip. The lower ~40 % of the frame (y 1350–1920) is empty grass, and the action is small (rider ≈ 80 px tall).
Fix: move the scene-5 camera so it sees the arm side-on. Put it on the approach side, looking diagonally across the crossing, e.g. pos ≈ (12; 7; 20) → tgt ≈ (−6; 0; 2). Then the down arm crosses the right lane in clear view, the rider's path around the tip reads, and the train still comes in from the top-left. Lower the target or tighten the FOV (≈ 48°) so the crossing sits at y 700–1400 instead of 1000–1250.

**M2 — 9.0–18.0 s (scene 2 "Vì sao chắn đóng sớm?"): no barrier and no train in frame for 9 s.**
The camera hovers over the track and looks down an empty line. The only content is the timeline bar and the "≥ 40 s" chip, which sit in separate places. The covered-title test (one idea, clear point of focus in 1 s) fails: there is nothing in the 3D to look at. The barrier, which is the subject, is behind or under the camera.
Fix: frame the closed arm in the foreground (lamps flashing) with the track receding behind it, e.g. camera pos ≈ (6; 3.2; 13) → tgt ≈ (−120; 0; 0), so arm and lamp sit at y ≈ 900–1300. Put the "≥ 40 s" number next to the 40 s segment of the bar (or drop the floating chip and label the bar segment "≥ 40 s" in large text). Optionally add a small "tàu ≈ 700 m" marker at the far end to tie in the margin idea.

**M3 — 62.5–73.0 s (scene 7 "Xe chết máy trên ray?"): the oncoming train cannot be seen while the "chạy chéo về phía tàu" lesson is taught.**
During the run (64.1–66.6 s) the train is at x ≈ −170…−130 m. With the current camera it sits under the title band and the dark gradient (y 300–500), so it is effectively invisible (f66top.png). It only shows at ≈ 72–73 s, half hidden behind the subtitle and already fading. Because of perspective, the 45° arrow also reads on screen as almost sideways (~15° above horizontal). A viewer cannot tell which way "về phía tàu" is, and this is the one piece of advice where getting the direction wrong is dangerous.
Fix (one or both):
(a) Lower the camera target or raise the pitch so the far track and the train sit at y ≈ 560–800, below the subtitle. Or start the train closer (X7 ≈ −150) so it is clearly visible from 64 s.
(b) Add a direction cue on the track: an arrow along the rails pointing at the crossing from the train side, with a "tàu tới" tag. This counts as the scene's one object label; "an toàn" can be merged into the 45° caption.
Also show the crossing as active (lamp head in frame, flashing). Right now the near arm, seen end-on, looks raised.

**M4 — every scene with the locomotive (25–28, 39–46, 49–56 s): the D19E-like loco has no visible windscreens.**
In the front views (f45crop.png at 45.4 s, f27.8.png) the cab front is a plain white panel with two dark slot rows, then the blue/red bands and headlights. There is no dark glass. The windscreen planes exist in models.js (line ≈ 574, `glassCab`, `PlaneGeometry(1.18, 0.78)` at y 3.08, z zf + 0.165), but in the render they are hidden inside the nose or culled. A loco without windscreens looks like a toy and breaks "xe cho ra xe" and "mô phỏng khớp thực tế".
Fix: move the windscreen planes out to the nose surface (z = zf − 0.01, flush with the raked front face). Check the rotation sign so the normal faces −Z, use `side: THREE.DoubleSide` on that material, and add a thin silver/black frame and a centre pillar like the D19E's two-pane screen. Snapshot at 27.8 s and 45.4 s to verify. While there, move the headlight glow sprite from above the roof down to the headlight positions (it currently sits above the cab roof at 27.8 s and 45.4 s).

## NICE

- **N1 — 45.6 s, crash loudness contrast.** Before the hit, horn + brake squeal + bell already run at ≈ −9 dB RMS (20 ms) with peaks at full scale, and the crash only raises RMS to ≈ −4…−6 dB (+4–5 dB). The sync and timbre are right, but the hit does not "punch" on a phone speaker. Fix: in `tools/audio.mjs`, dip horn, squeal and bell by ≈ 8 dB over the last 120 ms before `T.hit5` (a pre-impact "suck-out") and/or lower the horn level in 41.8–45.6 by 4 dB. That leaves headroom so the boom and clang sit ≥ 10 dB above the bed. Re-check the true peak (≤ −1 dBFS) after the limiter.
- **N2 — 29–38 s (scene 4): the motorbike comparison strip "xe máy ≈ 40 m" is a ~15 px yellow dash** at the far end of the red 280 m strip (f33.png), so you cannot compare the two at a glance. Fix: make the 40 m strip the same width as the red one and put it on the other side of the track, starting at the same brake point, so 40 vs 280 reads as a ≈ 1:7 bar comparison. Optionally write "tua nhanh ×4" instead of "minh hoạ · ×4".
- **N3 — research.md §7 is wrong.** It says that in scene 7 "Tàu phanh và dừng trước chỗ kẹt ≈ 44 m". In ds-time.js the train brakes at 69.8 s from x ≈ −93 m and is still at ≈ 14.8 m/s (≈ 53 km/h) at x ≈ −43 m when the scene ends. It would hit the bike about 3 s later. Nothing on screen claims it stops, so this is a documentation fix. Correct the note to say the train cannot stop and the bike is lost, and that this is why the rider leaves it.
- **N4 — 49–62.5 s (scene 6): the "≈ 9,5 m / từ vạch dừng tới ray" chip sits on top of the passing loco**, and its leader crosses the train body. It is readable but cluttered. Move the chip to y ≈ 1450 below the riders (still < 1500), or to the right of the riders (x ≤ 888), with a short leader to the yellow measure line. The title "Dừng trước vạch dừng" repeats "dừng". Use "Dừng trước vạch" or "Dừng ở vạch dừng".
- **N5 — 0–9 s (scene 1): the lamps are already flashing at 0 s and the arm starts moving at 1.0 s.** The standard says the arm starts 7–8 s after the lamps and bell. Scene 2's bar shows the correct order, so this only matters to a careful viewer. Either start the lamps "before" the video (keep as is, but have scene 2's bar make clear that 0 s is not "đèn bắt đầu"), or begin scene 1's arm motion at ≈ 7 s and shorten it to the allowed ≥ 7 s span later in the scene.
- **N6 — 45.85–49.0 s:** the post-hit freeze (train pinned against the bike) is fine stylistically. The scene-5 → scene-6 cut at 49.0 s jumps from −30 dB to −13 dB at once. Add a 150 ms fade-in on the scene-6 bed.
- **N7 — scene 7:** the abandoned bike stands upright with no side-stand. Add a lean of ≈ 8–10° onto a side-stand, or have the front wheel visibly wedged in the flangeway.
- **N8 — facebook.md** is fine. Consider adding "(minh hoạ)" after "60 km/h" to match the on-screen wording.

VERDICT: FIX
