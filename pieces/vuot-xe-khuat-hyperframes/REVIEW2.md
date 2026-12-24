# REVIEW 2: "Vượt xe ở chỗ khuất" (renders/final.mp4, 76 s)

Independent re-review, 24/12/2026, from fresh frames only. I did not reuse round-1 frames.
- **Frames:** 1 fps contact sheets, plus full-res singles at 4.9–5.5 (every 0.1 s), 6.5, 7.5, 8.0, 8.5, 9.0, 14.0, 19.5–25.0 (21.0 / 21.3 / 21.4 / 21.45 / 21.6 / 22.0 / 22.5 / 23.5 / 25.0), 27.6, 30, 32, 34.5–39 (every 0.5 s), 41, and 60–69 (every 1 s), with crops of the contact, the face, the pill and the insets.
- **Audio:** ebur128 with true peak, silencedetect −40 dB / 1 s, a 20 ms RMS/peak envelope from 20.8 to 22.4 s, and a waveform plus spectrogram of 20.5–22.5 s.
- **Tools:** stillcheck and layoutcheck re-run.
- Frames are in `/tmp/claude-0/s/842112162524/scratchpad/vxr2/`.

## Passed checks
- **Format:** 1080×1920, 30 fps, 76.0 s (≤ 180 s). End card 70–76 s = 6 s.
- **Loudness:** −15.4 LUFS, true peak −1.3 dBFS. silencedetect: no silence. stillcheck: PASS. layoutcheck: PASS.
- **Impact SFX:** the bed ducks from −14 dB to −23 dB RMS over 21.30–21.40 s. The contact hit rises at 21.42–21.46 s to −8 dB RMS with a −1.5 dBFS peak. That lands within 1 frame of T.hit3 = 21.415 s and is about +6 dB over the approach bed and +15 dB over the duck. The file's second hit (21.94 s, −8.9 dB) is now slightly quieter than the contact hit. The crash audio passes.
- **M1 (crash): fixed, and it reads as a crash.** The freeze now orbits in one continuous move from the chase view (21.6 s) to a raised ¾ front-left view (22.5–27 s). The bike's front wheel and cowl are pressed into the car's front-left corner. The bike leans and the rider pitches forward onto the bonnet. The red ring sits under the contact point, with a red vignette and "✕ Không kịp tránh". On a phone you can tell at a glance that the bike hit the car. Slightly raised is acceptable given the truck. The live readout counts down "còn ≈ 50 → 25 → 10 → 5 m" and fades just before contact. "≈ 100 km/h" now has ≈, and the "minh hoạ" tag stays on.
- **M2: fixed.** The tree is gone. The rider (small but clear, ≈ 50 px), the truck and the sight fan are all visible from 10.6 s to 17.5 s.
- **M3: the inset approach is acceptable.**
  - At 13.2–17.5 s and 30.4–34.5 s a framed zoom inset (≈ 340×340 px) shows the translucent red sedan at ≈ 190–220 px. A dashed leader runs from the inset to the ghost marker at the car's true position in the main view, and the inset carries the "ô tô bị che khuất" / "ô tô khuất sau dốc" label.
  - The car reads instantly as a car, on the road and in the oncoming lane, and the link to its real position is explicit.
  - This is the standard "callout zoom" device and better than an unreadable 40 px ghost. At those distances, 140 px in the main view would distort the geometry the scenes exist to show.
  - The insets sit in the upper half (y ≈ 555–900 / 990–1290), so they are clear of the Reels zones.
- **M4: fixed, and the rider reads as a person.** He has a white helmet with a red stripe, a rim and a clear visor; a face (eyes, nose, cheeks) behind the visor at 0.8 s; two-segment arms with a visible elbow bend; dark gloves on the grips; shoes; a collar and zip. From behind (4–5 s, 21 s, 37 s) he no longer looks bald. The first-person view at 5.3–5.5 s fades the head and torso over ≈ 6 frames, and at 6.5 s both gloved hands and sleeves stay on the grips.
- **Signs:** W.201a + P.125 pass on the right at ≈ 3.2–4.8 s, and P.125 stands at the foot of the bridge ramp at 28–29 s. DP.133 at 51–52 s now ends a prohibition the viewer has actually seen.
- **Markings and traffic:** solid yellow centre line on the curve and the bridge, dashed on the straight, right-hand traffic. The overtake (signal, mirror, horn, pass on the left, return well clear at ≈ 67–68 s) is correct, and the truck driver is visible in the cab.
- **Text:** scene 6 is now a title plus one subtitle that swaps through the steps. One object-name label per scene. Text ≥ 30 px inside x 120–888 and y 300–1248. No logos.
- facebook.md is unchanged: 396 characters by Python len, 5 ASCII hashtags including #Animation.

## MUST

**M1: 7.2–18.0 s (scene 2). The "chậm lại · minh hoạ" pill covers the end of the topic line.**
The pill is right-aligned at x 886 and grows to ≈ 360 px wide. It overlaps "VƯỢT XE Ở CHỖ KHUẤT" for the whole scene (≈ 11 s): the "T" of "KHUẤT" is hidden under the pill (pill.png, f8.0, f14.0). House rule (HYPERFRAMES §2): no overlapping text. layoutcheck does not catch it.
Fix (any one):
- shorten the pill text to "chậm ×20" (≈ 175 px wide);
- or, in scene 2 only, drop the topic line, or end it at x ≤ 500 by using letter-spacing 1;
- or move this pill below the subtitle (y ≈ 520).
Re-render only that segment (e.g. `--start 7 --end 18.5`), concat it with `-c copy`, and mux `audio.wav`. Snapshot 8 s and 14 s first.

## SHOULD
- **S1: 0.4–1.2 s.** The left mirror's black disc sits right in front of the rider's new face in the opening close-up, so the face, the main M4 improvement, is hidden in the first second. Fix: nudge the opening key ≈ 0.3 m to the left, or 5° in yaw, so the mirror clears the visor.
- **S2: 7.5–8.5 s and 60.5–61.3 s.** The bike still dips below y 1500. At 61 s its tail also touches x = 1080 (rear wheel at y ≈ 1760). This is minor, because the rider's torso stays above 1500. Fix: raise the target ≈ 0.3 m at both moments.
- **S3: 14–17.5 s.** The label chip behind "ô tô bị che khuất" starts ≈ 60 px left of the text, so the box and text are misaligned (the chip uses the start anchor while the text is centred). Fix: use the same anchor for both.
- **S4: 22.5–27 s.** At the contact, the bike's cowl visibly sits slightly inside the car's front-left corner, and the car shows no damage. That works as a crash read, but a small dent and some crumple on the bumper corner, a tilted headlight, and 3–4 debris chips on the road would remove any "overlap" reading. This is optional.
- **S5: 5.45–5.55 s.** For 2–3 frames during the fade, the translucent torso shows inner geometry (a dark rod, the backs of the arm caps). Fix: fade with `depthWrite` off and draw the fading parts after the opaque ones, or cut the opacity faster over the first 2 frames.
- **S6: 63 s.** For ≈ 1 s in the side view, the truck is out of frame and the frame is mostly grass and sky, so the passing manoeuvre loses its reference. Fix: start the swing ≈ 0.5 s later so the truck's rear stays in frame.

VERDICT: FIX (one MUST, a text overlap; a segment re-render of 7–18.5 s is enough. Everything from round 1 is resolved, and the crash and the insets work.)
