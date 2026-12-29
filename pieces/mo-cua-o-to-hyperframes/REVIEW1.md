# Review 1: Mở cửa ô tô (renders/upload.mp4, 107.6 s)

**Verdict: FIX FIRST.** Story, facts, directions and timing are sound. Four picture faults would be noticed.

## Must fix
1. **44.0–48.2 s, swerve: the rider never falls; he floats.** The bike tips to roughly 60° and stays there about 3 s. The rider keeps his riding pose, both hands on the bars, head up, nothing touching the road. At 44.8–45.4 there is a clear gap between tyre and shadow. The narration says "ngã ra giữa đường" at 43.8–44.6.
   Should be: bike down on its side on the road, rider down too (hip, shoulder, arm on the asphalt, at least one hand off the bars), sliding to a stop, contact shadow under both. No gore needed.
2. **Shadows cut off or appear with a straight edge.**
   - 45.4–46.3 s: the fallen rider's shadow is sliced away and is gone by 46.3, which makes him float even more.
   - 89.1–92.0 s: the followed motorbike has no shadow; at 92.03–92.33 s one wipes in under it within about 0.3 s.
   Should be: a complete shadow throughout. It looks like the edge of the shadow area (my guess; code not checked).
3. **95.8–97.8 s, "Nếu thấy có người ngồi trong xe": the yellow ring shows no person.** In all frames sampled every 0.2 s it circles the rear pillar and a grey seat/headrest. The driver cannot be recognised.
   Should be: driver's head and shoulder clearly visible in the ring by "người ngồi" (95.7–96.0 s), through the rear or side window, or from another camera angle.
4. **Top of the picture pulses bright between two titles in the same shot.** The dark title band fades out and straight back in. Clearest at 36.9–37.6 s: mean brightness of the top quarter goes 52 → 136 → 54 (of 255) in about 0.6 s while nothing else changes. Same at 32.7–33.6 s and 50.7–51.6 s.
   Should be: band stays dark while only the text cross-fades.

## Optional
- 46.6–48.2 s: the braking white car drifts out of frame on the right (half cut, x > 960) while "còn nguy hiểm hơn" is spoken. Keep it and the rider both in view.
- 48.5–55.2 and 61.8–63.9 s: the driver's right hand lies flat with spread fingers across the wheel rim instead of gripping it.
- 64.6–68.1 s: only the fingertips of the left hand show between the thighs; looks odd. 86.3–89.0 s: the passenger's left hand shows as fingers sticking out under her right forearm; it may be resting there or merging, I am not sure.
- 53.8–55.2 s: the yellow sight cone starts in the air ahead of the face, not at the eyes, and lies over the hand on the lever.
- 39.0–41.2 s: a white car drives through the measuring scene, along the red bracket and behind the "> 20 m" label, just as the 8 m bracket grows. It draws the eye away.
- 25.6–31.5 s: one second is stretched to about 6 s. The stopwatch shows true time, but nothing says "chậm lại" (house rule).
- 4.2–6.0, 9.0–9.7 and 11.2–12.1 s: fastest parts of the opening move. No jump, but the last dive through the window is quick for a phone.
- 84.2–84.7 s: the foot reaches the ground mostly hidden behind the door, and the cut comes about 0.2 s later.
- "Minh hoạ" is small and grey (crash and swerve).
- Subtitle 10/11 breaks inside a phrase: "…để nhận ra | và bóp phanh. Trong một giây ấy,". Better: start a new subtitle at "Trong một giây ấy".
- "Chỉ mất hai giây" has no source (claims.md says so too). The text is approved, so this is only a note.

## Line by line
| line | result |
|---|---|
| hook1, hook2 | match; car stationary at the right kerb, rider comes from behind, hand on the lever at 11.6–12.3 s |
| hit1 | door swings from 12.4 s ("bật ra"), contact between 13.80 and 13.93 s ("không kịp phanh"), front stops, rear lifts; the threat reads clearly, no gore |
| why1, why2 | match; ≈ 11 m strip grows 23.4–24.4 s |
| why3, why4 | match; 1.0 s, ≈ 11 m, ≈ 10 m, > 20 m and 8 m appear with their words |
| swerve1 | order right, **fall wrong (must fix 1, 2)** |
| blind1, blind2 | match; near hand, face forward; bike seen in the mirror first, hidden only when alongside |
| reach1, reach2 | match; right hand crosses to the lever, eyes to the mirror, then head turns back at 73.8–74.5 s |
| reach3, reach4 | match; door stays shut until the rider has passed, opens a little, second look, then wide |
| pass1 | match; far hand on the rear lever, looks back, rider passes 87.3–88.3 s |
| rider1 | distance part matches; **shadow and driver ring wrong (must fix 2, 3)** |
| end | match; rider passes at 102.8–103.8 s with the door shut, door opens afterwards |

## Checked and good
- Direction: right-hand traffic, left-hand driver, car at the right kerb, left door to the traffic. No vehicle seen moving backwards. Motorbike wheel read frame by frame at 8.27–8.50 s: turns forwards.
- Contact at the crash: tyre and fork stop at the door edge in both angles; I saw no clear pass-through.
- Frame-difference scan of all 3228 frames: no single-frame flash apart from normal cuts; no frozen second. The red crash glow fades within about 0.7 s.
- Titles and numbers are readable and inside the safe area; no number or label below y 1500.
- Numbers agree across voice, picture, research.md and facebook.md (40 km/h, ≈ 11 m/s, 1 s, ≈ 10 m, > 20 m, 8 m, > 1 m).
- Subtitle text equals script.json word for word; voice.json text equals it too. No overlaps, no line over 42 characters, no reading speed over 20 characters/s.
- facebook.md: 330 characters with hashtags; exactly 5 hashtags, no diacritics, #Animation included.
- Sound measured: −15.1 LUFS, true peak −2.4 dB, no silence over 0.6 s at −40 dB. audio.mjs ties the crash, skid, horn and lever sounds to the picture's clock.

## Could not check
- I cannot hear: voice quality, pronunciation, whether effects sound natural, and whether they are audible under the voice. Effect timing was read from the code; the level curve of the mix cannot separate effects from speech.
- Car wheel rotation: the teal car's plain hubcaps show no readable turn, and at 0–2 s I could not tell its last roll (if any) from the camera move. The white car's wheels, and the motorbike's in other shots, were too small or too oblique to read.
- Motion was judged from still frames, not from playback. Sources were compared with research.md and claims.md, not opened again.
