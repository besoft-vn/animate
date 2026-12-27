# REVIEW2: Máy xúc thuỷ lực, narrow recheck

## Verdict: SHIP
Checked from rendered frames of `renders/upload.mp4`; joins, flashes and levels on `final.mp4` too.

## Items from REVIEW1
- **Must-fix, "≈ 40 tấn": resolved.** The number appears at 11.0 s with "lực đẩy, bằng 2 chiếc máy này" and is gone by 14.3 s. The retract subtitle and the colour swap come after that, at about 14.6 s. It is on screen only while the rod extends, about 3 s at full brightness.
- **Optional 1, engine wording: resolved.** 54 s "Việc chính của máy diesel"; end card "Động cơ quay bơm dầu."
- **Optional 2, travel motor: resolved.** "Qua bộ bánh răng, quay chậm mà khoẻ" matches the gears shown and is correct.
- **Optional 3, valve wording: resolved.** "Gạt nhẹ tay, con trượt dịch sang".
- **Optional 4, tail lamp: resolved.** It fades with the body and no longer shows over the engine.
- **Optional 5, title timing: resolved.** Fades in from 0.9 s, readable by about 1.2 s.

Optional 6 (swing motor behind the title, 75–77 s) was not part of this round.

## New problems: none found
- **Text:** all new lines fit and are spelled correctly. The title at 0.9–2.4 s crosses the moving stick and boom, but the dark band keeps it legible.
- **Joins:** no duplicate frames and no single-frame flashes in either file; every scene change falls inside its dark dip.
- **Sound near 11 s:** the pluck starts at 11.0 s, with the number. No leftover cue at the old 12.6 s position.
- **Levels:** −15.3 LUFS, peak −1.3 dBFS, no silence of 0.5 s or more at −40 dB.
- **upload against final:** 2865 frames each, SSIM 0.995 average, 0.982 at worst (≈ 72.4 s).

## Could not verify
- Sound by ear; the cue at 11 s was measured from the audio track.
- Appearance inside the Reels interface on a phone.
- Mechanics were not re-examined in this round; `tools/simcheck.mjs` still reports no failures.
