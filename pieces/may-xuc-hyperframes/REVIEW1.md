# REVIEW1: Máy xúc thuỷ lực (final.mp4, 95,5 s)

## Verdict: FIX (one item, on-screen text only)
No reversed motion found. No flash, freeze, or visible clipping found. Scene 2 needs its number corrected, then the film can ship.

## Must-fix
1. **15.0–19.3 s (number first appears ≈ 12.6 s): "≈ 40 tấn / nặng bằng 2 chiếc máy này" is wrong while the rod retracts.**
   - Visible: the subtitle changes to "Dầu vào bên kia, pít tông lùi về" and the oil colours swap, but "≈ 40 tấn" stays at full brightness.
   - Why it is wrong: 40 t is the extending force on the full Ø120 bore (π/4 × 0,12² × 35 MPa ≈ 396 kN). When retracting, oil acts only on the ring around the Ø85 rod: π/4 × (0,12² − 0,085²) × 35 MPa ≈ 197 kN ≈ 20 t, half as much.
   - The caption also never says this is a force. "nặng bằng 2 chiếc máy này" can be read as the cylinder's own weight.
   - Fix: fade the number out before the subtitle changes (≈ 14.4 s), and caption it as force, e.g. "lực đẩy, bằng 2 chiếc máy này". It now appears at 12.6 s, so bring it in earlier (≈ 11 s) to keep about 3 s of reading time.

## Optional
1. **54–57.8 s, "Máy diesel chỉ làm đúng việc này"; 90 s card, "Động cơ chỉ quay bơm dầu".** The cooling fan is turning on the same engine in the same shot. Fair simplification, but a mechanic may comment. Suggest "Việc chính của máy diesel".
2. **78.9–82 s, "Mô tơ dầu quay xích".** The picture shows the planetary gears; the motor is hidden behind them. Suggest a subtitle such as "Mô tơ quay bánh răng, bánh răng quay xích", or one label on the gold sun gear.
3. **30–34.9 s, "Cần gạt nhẹ, con trượt dịch sang".** "Cần" is also the word for the boom later. "Gạt nhẹ tay, con trượt dịch sang" is clearer.
4. **≈ 54.7–55.1 s.** While the body fades out, the red tail lamp shows over the engine block for under half a second. Fade the lamp earlier.
5. **0–2.1 s.** The hook has no text until about 2.1 s. The digging close-up works alone; the question could come in at about 1 s.
6. **75–77 s.** The swing motor passes behind the title and subtitle. Still readable, a little busy.

## Checked and correct
Method: strips of frames 1–3 apart, pixel-shift measurement on the track, and reading `mx-time.js` / `models.js` where pixels were not decisive.

- **Engine and fan:** counter-clockwise from the flywheel end, so clockwise from the front. Blade pitch pushes air from the radiator to the engine. The fan steps 6.3° per frame, so no frame-rate reversal.
- **Pump:** near pistons move down, are pushed in, and their oil is orange; suction side is blue. More tilt gives a longer stroke. Outlet bands leave the pump, inlet bands enter it. The installed pump feeds the valve.
- **Cylinder and valve:** the pressurised chamber is always the growing one; return oil leaves the other end. The spool moves away from the green pilot end and compresses the far spring; ports connect correctly both ways.
- **Boom, stick, bucket:** all three extend with oil in the base end; stick comes in, bucket curls. Boom hoses: orange goes to the bucket, blue comes back.
- **Swing:** pinion inside the ring gear, spinning opposite to the body, 0.30 tooth per frame. Swivel stays central.
- **Final drive and track:** sprocket at the rear. At 81 s the pads climb at the rear, the top run goes forward and the bottom run stays with the ground. Sun gear opposite to ring. In scene 8 the machine backs up and the front pads climb, as they should.
- **Continuous shot 54–71 s:** no cut, pop or duplicate frame; I saw no clipping through solid parts in the sampled frames.
- **Facts:** 440 l/min (source 439) is right for the pump pair and marked ≈; four functions together are shown at 84–87 s; 9 pistons is normal for this pump type, although research.md says it has no official source.
- **Text:** spelling correct; smallest size 30 px; inside the safe area. No label or number below y 1500.
- **Technical:** 1080×1920, 30 fps, 95.5 s; −15.3 LUFS, peak −1.3 dBFS; no silence of 0.3 s or more at −40 dB; card fully shown for about 4.5 s (starts 90 s).
- **upload.mp4 against final.mp4:** same 2865 frames, same loudness, SSIM 0.995 average and 0.982 at worst (≈ 72.4 s, body fade). No visible difference in the one frame pair viewed (72.3 s).

## Could not verify
- Sound by ear. Only levels, a spectrogram and the cue times in `tools/audio.mjs` were checked, so the character of the effects and fine sync are unconfirmed.
- The source links in research.md were not opened; numbers were checked against the file and general knowledge.
- Ring gear (96) and pinion (15) tooth counts, and the real machine's hose routing. None is stated on screen.
- Not watched on a phone inside the Reels interface.
- Some direction checks rest partly on the film's own code (fan pitch, pinion spin, sun gear), because the pixels alone were less clear there.
