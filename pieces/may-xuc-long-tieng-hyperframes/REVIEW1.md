# REVIEW1 - narrated excavator film (renders/upload.mp4, 129.2 s)

## Verdict: SHIP

## Must fix
None found.

## Optional
1. **90.2-91.5 s (also 69.2 s and 73.0-73.4 s): a highlighted cylinder turns solid orange.** At 90.05 s the bucket cylinder correctly shows orange on the base side and blue on the rod side. Over about 8 frames the highlight then covers the whole barrel in the same saturated orange, while the hose at the rod end stays blue. The film uses orange for oil under pressure, so for about a second the barrel reads as pressurised on both sides. The stick cylinder and the bucket cylinder get the same highlight before they move. Not a must-fix: the correct split is shown just before and just after, and the engine, valve block and ring gear use a similar highlight. Suggested fix: leave the barrel see-through and highlight only the end cap or outline, or use a colour that is neither orange nor blue. This is the change most worth making.
2. **112.8-114.7 s: floating parts in the pull-back.** The valve block hangs in the air beside the slew motor against bright sky until the body fades in at about 114.9 s. It is smooth and nothing pops, but it looks odd. Suggested fix: start the body fade about 1 s earlier.
3. **Subtitles:** some cues break inside a phrase ("pít / tông", "khối / van"). Timing and wording are correct.

## Checked, by request item
1. **Picture against voice.** 80 frames taken at the middle of key words in voice.json. Every one showed what was being said, including "một động cơ" 5.75 s (engine lit), "khoảng" 22.9 s (≈ 40 tấn appears), "thùng" 31.0 s (tank labelled), "hút" 43.7 s and "thụt" 44.7 s (gold piston on the suction, then the delivery side), "dịch" 54.1 s, "lắp" 63.7 s, "vành" 99.2 s, "bánh" 111.2 s (cover open), "kéo" 115.3 s (whole machine rolls).
2. **Direction of motion.** Strips of consecutive or every-second frames:
   - Fan turns counter-clockwise seen from the flywheel end, correct, with no strobing reversal.
   - Boom hoses at 87.6 s, measured against a fixed clamp over 8 frames: orange moves towards the bucket, blue moves back.
   - Cylinder: orange enters the base while extending. When retracting, orange enters the rod end, blue runs to the tank and the tank level rises.
   - Slew pinion turns counter-clockwise from above while the body goes clockwise, correct for an internal ring gear.
   - Pads climb at the rear sprocket. At 115.6 s, relative to the body, the top run moves +3 px/frame forward and the bottom run -3 px/frame, as in forward travel. The ground moves back too.
3. **Technical truth.** Cylinder (piston, seals, gland, both ports), swash-plate pump, spool valve (spool moves away from the pressurised pilot end, both directions), bucket linkage, internal slew ring, centre joint (upper hoses turn, lower ones stay) and planetary final drive are consistent with real layouts.
4. **Continuous shot 77.1-94.8 s and pull-back 113-115 s.** Smooth. No cut, pop or camera clipping seen in samples 0.4-0.5 s apart, plus denser strips around 78.6, 87.6 and 90 s. The frame-difference scan of all 3876 frames found no spikes, flashes or duplicates.
5. **Text.** Readable and inside the safe area in the frames viewed at full size (24 s, 127 s). ≈ 40 tấn is gone by 25.7 s, before the rod retracts at about 26 s. The end card starts at 124.6 s, is complete by about 125.3 s, and stays to 129.2 s.
6. **Sound, by measurement only.** -15.0 LUFS, peak -1.5 dBFS, no silence over 0.5 s at -40 dB. Voice is 14-21 dB above music and effects on every line. The worst 0.4 s window is 8.6 dB, at 2.2 s. Voice lag against voice.wav is 0.
7. **Subtitles and post.** All 469 words match voice.json in order. All 34 cues start within 0.25 s of the first word, with no overlap and no line over 42 characters. facebook.md is 301 characters with 5 hashtags, including #Animation.

The builder's simcheck reports no failures. Frame-to-frame change is nearly identical in upload.mp4 and final.mp4, and both have 3876 frames.

## Could not verify
- I cannot listen. Pronunciation, tone, naturalness of the voice, and whether effects sound right are not judged. Someone should listen once in full.
- Direction inside the engine and pump was judged from what is visible, not from every frame of the film.
- How the Reels interface covers the picture on a real phone.
- Figures were checked against research.md and hand calculation, not against the manufacturers' original documents.
