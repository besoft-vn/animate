# REVIEW 1: "Vượt xe ở chỗ khuất" (renders/final.mp4)

Independent review, 24/12/2026. Method: ffmpeg frames at 1 fps (contact sheets) plus full-res singles at 0.8, 5.25–5.55 (every frame), 7.5, 8.0, 8.5, 13.5, 14, 19.2–22.6 (19.2 / 20.0 / 20.8 / 21.2 / 21.35 / 21.42 / 21.5 / 21.7 / 22.6), 28.5–42.5 (every 0.5 s around 34.5–38.5, crops at 37.2–37.8), 50, 54.5, 55.5, 60.5, 62, 64–70.5 (every 0.5–1 s), 75. Audio: ebur128 (true peak), silencedetect −40 dB / 1 s, a 10 ms RMS/peak/centroid envelope from 20.9 to 22.2 s, a waveform and spectrogram of 20.5–22.5 s, and an envelope of `sfx/crash.f32`. I also ran `channel/stillcheck.py` and `tools/layoutcheck.mjs 0.05`, and cross-checked research.md, vx-time.js (T, S, VIS1, VIS2, RA, RB), index.html and facebook.md. Frames are in `/tmp/claude-0/s/842112162524/scratchpad/vxr1/`.

## Passed checks
- Format: 1080×1920, 30 fps, 79.0 s (≤ 180 s). End card 73–79 s = 6 s (≥ 4 s).
- Loudness: −15.5 LUFS integrated, true peak −1.0 dBFS. silencedetect: no silence. stillcheck: PASS. layoutcheck: PASS.
- **Impact sync:** contact is at T.hit3 = 21.415 s. The first crash transient shows on the waveform and spectrogram at ≈ 21.45 s (centroid 1.5 → 3.6 kHz, broadband vertical line), within 1 frame of contact and the white flash. The approach layers are cut 40 ms after contact (a −13 dB notch at 21.42–21.44 s). The crash, skid, horn and pass-by are real recorded-style SFX (ElevenLabs), not synth. They do not sound synthetic.
- **Law and markings:** Luật TTATGTĐB 2024 (36/2024/QH15) Điều 14 is cited correctly (k.3, k.5, k.6 c/d) in research.md, on the end card and in the FB post. The centre line is solid yellow on the curve (0–27 s, 45–53 s) and on the bridge (28–45 s), and dashed yellow on the straight (from 56 s, T.dash6 55.98). Edge lines are solid white. Traffic is right-hand throughout, and oncoming cars stay in the left lane. DP.133 at 54–56 s is drawn correctly (grey cars, black diagonal bar).
- **Numbers:** ≈ 60 m (SIGHT2 59 m), ≈ 55 m (VIS1 55.7 m, 2.23 s before contact), 50 + 50 ≈ 28 m/s, ≈ 65 m (SIGHTB 64 m; VIS2 64 m), ≈ 20 m, ≈ 350 m (TCVN 4054 Sxv at 60 km/h) all match research.md. The speeds (truck 30–40, bike 40–58, cars 50–55 km/h) are under the TT 38/2024 limits, and every hero number has ≈.
- **Text:** title 64, subtitle 34, labels 36, chips 34–40, footnote 30 px. All text sits in x 120–888 and y 300–1248. There is at most 1 object-name label per scene ("xe tải nhỏ", "ô tô bị che khuất", "ô tô: còn ≈ 55 m", "ô tô khuất sau dốc", "vạch liền vàng"). No logos, brands or plate numbers.
- **Truck** (cab-over, mirrors, grille, dual rear wheels, tarp, under-run bar, driver in the cab at 68 s) and **bike** (spoked wheels, mudguard, headlight, indicators, mirrors, rack, exhaust) read as real vehicles. The overtake (61.7–69.9 s) is correct: signal, mirror, two beeps, pass on the left, and return only when well clear (70.5 s). The near miss on the bridge reads well at 37.5–38.5 s.
- facebook.md: Python len = 396 (≤ 400). Exactly 5 ASCII hashtags: #Animation #AnToanGiaoThong #VuotXe #XeMay #VanVatVanHanh. The claims match the film (≈ 60 m, ≈ 28 m/s, ≈ 2 s, Luật 2024 curve/crest ban).

## Builder's self-reported weak points: verification
| claim | verdict |
|---|---|
| collision reads as near-overlap from the freeze angle | **Confirmed, blocking** (M1) |
| camera passes behind the rider's head ≈ 5.4 s | **Confirmed.** Worse than a pass: the rider's body pops out in one frame (5.40 → 5.43) and the POV shows empty grips (no hands) until ≈ 7 s (M4 / S5) |
| bike below frame ≈ 7–8.5 s | **Confirmed.** It sits only in the bottom-right corner (x 820–1080, y 1480–1920, i.e. under the Reels overlay), and there is no title 7.0–8.2 s (S4) |
| bike touches right edge ≈ 65.5 s | **Confirmed**, 64–65.6 s; the rear wheel also goes below y 1500 at x > 960 (S6) |
| hidden-car ghosts are small | **Confirmed, blocking.** ≈ 50×20 px in scene 2 (a red smear on a treetop) and ≈ 60×40 px in scene 4. Neither reads as a car (M3) |
| rider looks stylized | **Confirmed, blocking** given "người cho ra người" and how long he is in close-up (M4) |
| several labels under the timing floor | **Confirmed** for 2.2–2.8 s windows (S9) |
| low contrast on "xe tải nhỏ" over the sky | **Not confirmed.** The label has a dark chip (0.82) and a halo, and is readable at 3.0–5.4 s. No action |

## MUST

**M1: 21.2–27.5 s (scene 3 crash and freeze). You cannot see the contact. It reads as the bike overlapping the car.**
The chase camera sits directly behind the rider and stays there for the whole 6 s freeze, with only a small push-in and rise. The rider's torso hides the bike's front wheel and the car's bumper. Only the car's left half shows, beside the bike, so at 21.42 / 21.5 / 22.6 s it looks as if the bike is sliding past or into the car's right-front corner, with no visible point where they meet. Nothing shows the force of a crash: the bike stays upright, the rider sits perfectly still, and the car has no nose dip. The red ring sits around the bike, not on the contact point. This is the key scene of the film, and the user asked for a cinematic, no-clipping crash that raises the sense of danger.
Fix:
(a) During the freeze (T.hit3 → S[3]), orbit the camera continuously from the chase position round to a low ¾-front-side view from the outside of the curve, roughly perpendicular to the impact line: ≈ 5–7 m from the contact, eye height ≈ 1.0–1.3 m, contact at screen y ≈ 900–1250. Then the car bumper, the bike's front wheel and the zero gap between them are all visible. Keep it one move, as in the other takes. Run `tools/cam-clip.mjs` on the new keys.
(b) Pose the contact frame: front wheel steered ≈ 10° and compressed, bike leaned ≈ 8°, rider pitched forward ≈ 15° with arms braced, car nose dipped ≈ 1.5° under braking. Check in a snapshot that no mesh interpenetrates.
(c) Centre the red ring (or a red burst) on the contact point.
(d) Re-snapshot 21.42, 22.6, 25 and 27 s.

**M2: 12.4–17.5 s (scene 2 "Bạn thấy được bao xa?"). The main character is hidden behind a foreground tree for ≈ 5 s.**
At 13.5 / 14 / 15 / 16 / 17 s the round tree in the foreground (≈ x 650–810, y 1270–1590) covers the rider completely. Only a sliver of his bike shows at x ≈ 648, y ≈ 1360. The scene is about what *he* can see from *his* eye, but the viewer cannot find him. This breaks "nothing important hidden" and the covered-title test.
Fix: remove that tree from world A (models.js tree list; it is near the outside of the bend at the bike's s ≈ −9 m), or move the crane's end keyframe ≈ 8–10 m toward the inside of the bend so the tree drops out of frame below. The rider (≥ 60 px tall), the truck and the fan's apex must all be clear from 10.6 s to 17.5 s. Snapshot 12, 14 and 17 s.

**M3: 13.2–17.5 s and 30.4–35.4 s. The hidden-car ghosts are too small to read as cars.**
Scene 2: the "ô tô bị che khuất" ghost is a flat red blob ≈ 50×20 px on a treetop (g14.png). Scene 4: the ghost beyond the crest is ≈ 60×40 px (g32.png). These ghosts are the whole point of both scenes: something real is there and you cannot see it. HYPERFRAMES-3D §2 requires that hidden objects stay visible to the viewer as a ghost.
Fix: draw the ghost as the full sedan silhouette (reuse `buildCar()` with a translucent orange/red ghost material, `depthTest:false` in the ghostPass, plus a 3–4 px outline), not a marker disc. Make it ≥ 140 px wide on screen. Do that by moving the hidden car closer, to just outside the sight fan (still hidden), and/or by tightening those two cameras: FOV −20 % for scene 2 from 13 s, and a crane toward the crest for scene 4 at 30–34 s. Optionally add a slow pulse (opacity 0.45 ↔ 0.7) so the eye finds it.

**M4: 0–7 s, 21–27 s, 36–41 s, 59–66 s (all close-ups of the rider). The rider reads as a faceless mannequin, not a person ("người cho ra người").**
He has a head, a helmet, a torso, arms, legs, hands on the grips and feet on the pegs, so he meets the minimum checklist. But in close-up: there is no face under the visor at 0.8 s (a skin blob behind the mirror stalk); the arms are straight capsules with no elbow bend, gloves or cuffs; the neck is a plain cylinder; the feet are blocks; there is no jacket collar, zip or seam. From behind (5.3 s, 21.4 s, 37.5 s) the **orange helmet is almost skin-coloured and reads as a bald head**, which in a road-safety film is the wrong message. In the POV (5.43–7.0 s) the body is hidden, so the grips are empty: no hands on the bars.
Fix (models.js rider):
- Helmet in a colour clearly unlike skin (white or red), with a visible shell rim, a dark visor with a highlight, a chin strap and a small vent or stripe.
- A face under the visor: nose, chin and cheeks in skin tone, recessed.
- Upper and lower arm as two segments with a ≈ 25–35° elbow bend, dark gloves around the grips, sleeve cuffs.
- Shoes with sole and toe shape, jacket collar and centre zip line, trouser hem.
- In the POV take, keep both gloved hands and forearms visible on the grips, i.e. hide only the head and torso. Fade the body out over ≈ 4 frames instead of popping it at 5.40 s.
Re-snapshot 0.8, 5.5, 22.6, 38 and 65 s.

## SHOULD

- **S1: 19.2–21.37 s. The "ô tô: còn ≈ 55 m" label stays fixed while the gap closes to ≈ 3 m** (21.2 s still says 55 m). That is a factual mismatch at the critical moment. Fix: show it only 19.2–20.2 s, or make it a live readout `còn ≈ ${round5(gap)} m` from `state(t)` that stops at contact.
- **S2: 20.9–22.0 s. The crash lacks punch.** In the 10 ms envelope, the skid, horn and pass-by already run at −7…−9 dB RMS with peaks at full scale before contact. The contact hit (21.45 s) only reaches ≈ −6 dB, about +2 dB over that bed. The file's second hit (`crash.f32` at 1.20 s → 21.94 s, −4.8 dB) is louder than the contact hit, so on a phone the biggest bang lands 0.5 s after contact, on the frozen frame. Fix in `tools/audio.mjs`: (a) lower the scene-3 skid gain to 0.85 → 0.5 and the horn to 0.75 → 0.45; (b) add a pre-impact "suck-out": ramp the skid, horn and pass-by by −10 dB over the last 150 ms before T.hit3; (c) raise the first crash hit, or attenuate the file's 1.15–1.35 s region by ≈ 6 dB, so the contact hit is the loudest event; (d) optionally layer a short low thump (60–120 Hz body) from the same crash file on the contact. Re-check that the true peak is ≤ −1 dBFS and that integrated loudness stays at −16…−14 LUFS.
- **S3: 21.6–27.5 s. "100 km/h" has no "≈" and the "minh hoạ" pill disappears with the title at T.x3.** The number comes from illustrative speeds (and the rider is at 44–50 km/h). Fix: "≈ 100 km/h", and keep the "minh hoạ" pill on screen next to "✕ Không kịp tránh" (the same applies to scene 4 after T.x4).
- **S4: 7.0–8.6 s. The bike is only in the bottom-right corner, under the Reels overlay, and no title is on screen 7.0–8.2 s.** Fix: as the crane starts, raise the target by ≈ 0.5 m or start the crane ≈ 0.6 s earlier so the rider is at y ≤ 1450, x ≤ 900. Start "Bạn thấy được bao xa?" at ≈ 7.2 s.
- **S5: 5.40 s. The camera's move into the eye goes through the rider's head position, and the body pops off in a single frame.** This is covered by M4 (fade instead of pop, keep hands). If M4 is deferred, at least fade the body over 4 frames.
- **S6: 64.0–65.6 s.** The bike's tail touches x = 1080, and the rear wheel is at y ≈ 1680–1880 (below 1500, x > 960). Fix: pull that key back ≈ 1 m or pan the target ≈ 0.4 m toward the bike's rear so the whole bike sits in x 140–940, y ≤ 1500.
- **S7: 8.2–18 s. Scene 2 runs at ×0.05 (vehicles almost frozen), but the only pill is "minh hoạ".** House rule (HYPERFRAMES §3): always label "chậm lại". Fix: pill "chậm lại · minh hoạ" during the slowed part, and switch back to "minh hoạ" when real time resumes in scene 3.
- **S8: the prohibition signs are never on screen.** P.125 + W.201a stand at s = −130 m, but the bike is already at s = −96 m at t = 0 and the camera never looks back. Scene 5 starts at s = 28. The bridge P.125 signs (u0 + 12) are also out of frame at 28–30 s. So the viewer sees DP.133 "Hết cấm vượt" at 54 s without ever having seen the "Cấm vượt" it ends. Fix: move `RA.signA` to s ≈ −80…−70 so that W.201a + P.125 pass on the right in the side-on part of the opening take (≈ 1.5–3 s), and widen the 28–29.5 s bridge shot (or move the sign to u0 − 5) so the ramp's P.125 is visible. This is the cheapest way to make the QCVN 41:2024 detail land.
- **S9: text windows shorter than ≈ 4 s:** "xe tải nhỏ" 2.8–5.4 s (2.6 s), "ô tô: còn ≈ 55 m" (2.2 s, see S1), "≈ 65 m" 31.2–33.9 s (2.7 s), "Cần thấy ≈ 350 m" 59.9–62.7 s (2.8 s, the scene's key number), and the last check item 69.9–72.55 s (2.6 s). Fix: extend the heroes to ≥ 4 s (e.g. hero4 until T.vis4, hero6 until T.po6 + 2.5) and start "Vượt nhanh, xi nhan, về làn" at T.po6 + 3.
- **S10: 56–73 s. Scene 6 has too much text.** It carries a title, a subtitle, four check chips and a hero number, against the house rule of a title plus one subtitle. Fix: show one check line at a time in the subtitle slot (each replaces the last, ≥ 3 s each), and drop the stacked chips. The end card already repeats the summary.
- **S11: 38.0–45.0 s.** After the near miss there are 7 s of plain following on the deck under "✕ Suýt đâm trực diện". Also, at 28.5–30 s ≈ 40 % of the frame is empty sky and haze, and the hump and river barely read as a bridge. Fix: trim scene 4 by ≈ 3 s (end the follow at ≈ 42 s and give the time to S9's longer windows), and lower the 28–30 s camera target so the parapets, the river and the 6 % hump fill y 600–1400.
- **S12: the car model is serviceable but boxy.** It has a flat bonnet, one slot grille and wheels mostly hidden. Since the car fills a third of the frame during the freeze, add a bumper lip, a number-plate recess, wiper arms, visible tyres with alloy faces, and a slight bonnet crown. This is cheap and helps "xe cho ra xe" in M1's new side view.

VERDICT: FIX
