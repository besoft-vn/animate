# REVIEW1: independent review of renders/upload.mp4 (narrated version, 111.2 s, 27/12/2026)

**Verdict: SHIP.** No wrong fact, reversed motion, unreadable text or large visible defect was found. Item 1 below was found by measurement and needs a human ear before posting.

## Must-fix

None.

## Optional (most useful first)

1. **Background level drops abruptly just before some sentences.** With the voice subtracted, music and effects fall 8–12 dB within about 0.15 s while the voice is still silent, at 0.3, 10.3, 12.65, 16.4, 18.95, 22.2, 27.6, 69.2 and 101.85 s. Clearest: 22.2 s (before "Chiếc quạt lớn") and 69.2 s (before "Cứ sáu phần"), where the level is back 0.1–0.5 s later, so it may sound like a short hole. Cause: `tools/audio.mjs` lowers the background per word with 80 ms ramps (`rp`) and as far as a gain of 0.1. Fix: ramps of about 0.3 s down and 0.5 s up, joined across neighbouring words, with a smaller maximum drop. No picture render needed. Listen at 22 s and 69 s first.
2. **52.23 s and 58.70 s: gas streaks vanish in one frame.** When the front turbine (52.23) and the rear turbines (58.70) begin to fade in, still almost invisible, most streaks behind them disappear at once. The likely cause is that the fading model already hides what is behind it (depth write). Fix: no depth write until the part is nearly solid, or fade the streaks as well. The camera is moving at 52 s and a cut has just passed at 58.5 s, so few viewers will notice.
3. **76.3–77.2 s: the wing hides the engine** during "lại tạo ra khoảng tám mươi". Only the jet stays visible. From 77.7 s the 80/20 bar lies across the engine and reaches the nozzle. Fix: a slightly lower or more rearward camera, and the bar kept clear of the nozzle.
4. **96.17–96.20 s, inside the flight:** the bright lip of the casing at the top (y about 500–650) turns from near white to dark grey in one or two frames, during the title change. Brief, at the edge of attention. Fix: ease that light out over about 0.3 s.
5. **41.7–43 s:** "≈ 1.400 °C" covers the top of the fuel ring. The ring has already been explained, so this is cosmetic.
6. **3.6–6.6 s:** the jet streaks pass in front of the landing gear leg and veil it slightly. The leg, door, hose and wheels remain readable.

## What was checked

**1. Picture against words.** About 90 frames at the word times in voice.json. Every line shows its subject on its word: 70 tấn, wheel, lift-off, balloon and arrows, fan width, 24 cánh, narrowing passage, 30 lần, fuel, flame, 1.400, exhaust, turbine then shaft then compressor, rear turbines then long shaft then fan, six parcels then 5/6, 80 %, blade gap, rotor and stator rows, flame, hollow blades, cool air, exhaust, the four steps. The only weak spot is optional 3.

**2. Direction of motion.** Correct everywhere it could be judged from full-rate frames.
- Wheels: the paint mark goes top, left, bottom, right while the aircraft moves left (forward roll), about 1/8 turn per frame, so no false reversal.
- Fan, compressor, both turbines: the near side moves up, clockwise seen from behind, also from inside the engine.
- Air, balloon jet and engine exhaust: measured shift is rearward at 5, 15.5, 19, 26.5, 46.8, 74.5 and 99.6 s.
- Balloon and aircraft move away from their jets; ground and clouds pass rearward.

**3. Technical truth.** 24 blades (code, and blade-passing period in the picture gives 24.1). Front turbine drives the compressor through the outer shaft; four rear turbine rows drive fan and booster through the inner shaft. Rotor and stator rows alternate. Annular combustor with fuel ring and nozzles. Five parcels go round and one goes through the core. Gear leg with door, hose and twin wheels. Turbine blades hollow with ribs, cool air from root to tip; the open tip is an illustration and README says so. Numbers agree with research.md.

**4. Continuous flight, 78.7–100.2 s.** Every frame scanned by number; suspicious places opened frame by frame (82.9–84.3, 94.6–95.1, 95.7–97.4, then every second frame to 98.9 s). No cut and no pass through solid parts. Only optional 4 was found. The swing near 97–98.5 s is smooth, about 100 degrees per second at most, and the aircraft stays recognisable.

**5. Text.** Legible, correct Vietnamese, inside the safe box, clear of the Reels area. End card 106.7–111.2 s (4.5 s), complete from about 107.5 s. The aircraft stays below the card; the fin comes close but does not go under it.

**6. Sound, measured only. I cannot listen.** −15.0 LUFS, true peak −2.9 dBFS, no silence over 1 s at −40 dB. Voice over background, 300–4000 Hz: 17.7 dB on average. A few short syllables measure lower (3–8 dB: "ba" 34.94, "cho" 33.04, "khí" 93.2, "ra" 76.74, "bảy" 1.7); there the word window is mostly a gap or an estimated time, and the voice peak itself is 14–20 dB above the background. Pumping: see optional 1.

**7. Subtitles and post.** Subtitle text is identical to the script. Block times are within 0.25 s of the word times, no overlap, at most 42 characters a line. facebook.md: 346 characters, 5 hashtags including #Animation.

**Files and tools.** upload, final and phone-720 all have 3336 frames; upload and final have the same audio. The project's simcheck, layoutcheck and stillcheck pass.

## Not verified

- How the sound actually sounds: voice quality, pronunciation, the effect of optional 1.
- Whether voice.json's word times match the recording by ear; some are marked as estimates.
- Exhaust direction at 1.5 s and on the end card could not be measured from the picture; the project's check covers the aircraft and the engine air there.
- The film on a real phone or inside the Reels interface.
- The web sources behind research.md were not reopened.
