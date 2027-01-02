# Independent review: truc-thang-hyperframes (renders/upload.mp4, 152.83 s)

**Verdict: FIX FIRST.** Four must-fix items, each limited to one shot or one word of text. The rest of the film is sound.

Method: one frame per second for the whole film, runs at 1 to 7 frame steps for the rotating parts, air flow and fast camera moves and for most dissolves, key frames at larger size. Direction and speed of the torque scene and the gear train were also computed from `tt-time.js` / `tt-geo.js`.

## Must fix

### 1. 39.5–44.8 s (q1, q2): the main rotor visibly turns BACKWARDS
- Seen: under the blue clockwise arrow the blades slow, stop at about 39.5 s, then creep anticlockwise for about 5 s. At 39.9 s a blade tip stands at "1 o'clock", at 40.3 s at 12, at 40.7 s at 11. This is exactly while the voice says that rotor and body turn opposite ways.
- Cause: the rotor turns 0.34 turns/s relative to the body, but the body spins 0.53 turns/s the other way, so the rotor does −0.19 turns/s against the ground. The camera does not turn with the body, so the viewer sees the ground-relative value. `simcheck.mjs` tests `psi` only, so it passes.
- Fix: in `GROUP.q1` raise `rps` (about 0.75; tail rotor then about 48° per picture, still under 90°) and reduce the normalised body spin from 3 whole turns to 2 (peak about 0.35). Rotor against the ground then stays at about +0.4 turns/s. Add a simcheck: rate of `psi − hd` > 0 in every shot, with a clear margin (e.g. +0.2) in q1 and q2.

### 2. 43.1–45.3 s (q2): the tail rotor is not clearly visible when it is introduced
- Seen: on "một cánh quạt nhỏ" (43.1–43.9 s) the body is still spinning at full speed. The tail rotor is a few pixels wide, then edge-on, then out of the left edge (about 43.8–44.3 s). On "đẩy gió sang ngang" (44.1–45 s) it crosses the bottom of the picture and returns at the right edge, x > 960. It is readable only from about 45.5 s, still near the edge.
- Fix: together with item 1, end most of the spin by about 42.5 s and bring the camera to the tail by 43.1 s. Keep the whole tail rotor within x 150–930 until 46.6 s. The last turning can die out slowly on "giữ cho thân đứng yên".

### 3. 93.2–95.0 s (d2): hand and helicopter go opposite ways on the screen
- Seen: in the small picture the stick moves to the viewer's RIGHT; the helicopter tilts and flies to the viewer's LEFT, with a large orange arrow to the left. Physically it is right (both are the pilot's left), but the hand is filmed from the front and the helicopter from behind, so a viewer reads "push right, goes left". In the shots before (forward, back) hand and helicopter agree on screen.
- Fix: film the helicopter from the front as well (mirror the d2 camera in x about the helicopter, for example from x ≈ −20.4 instead of +27), so that it also goes to the right of the screen. Do not flip the small picture: the pilot's hands would be swapped. Recheck the arrow.

### 4. 116.5–117.4 s (end of p1): the tail rotor is hidden when it is named
- Seen: on "để quay cánh quạt nhỏ" only a blade tip shows below the boom (116.5), then pieces at the right edge (116.8); by 117.1 the whole rotor is behind the red fin. The long camera move ends without its goal.
- Fix: end the move with hub and both blades in the picture, from further forward/left, as at 140.4–140.9 s where it reads well, and arrive by 116.5 s.

## Optional, worth doing
- **26.2–31.3 s (l1): number against picture.** "≈ 6,5 vòng mỗi giây" stands beside a rotor drawn at about 0.9 turns/s with no "chậm lại" note, although other slowed shots carry it. Add the note to the `l1` title. One word; do it with the re-render.
- **97.8–99.5 s (d3): hands and feet.** Pedals and toes are cut at the left edge and an empty blue seat fills the lower third. Turn the camera left and hide or lower the front seat.
- **82.0–82.6 s (c2):** on "ngửa ít" the yellow blade's tip is outside the right edge. The two section cards carry the meaning. Pull back about 10 %.
- **114.5–117 s:** white/green slits show through the joints of the opened tail-shaft cover and look like cracks. Close the joints or put a red strip behind them. The glowing shaft also shows no visible turning: add the white stripe that the freewheel shaft has.
- **103.9–107 s:** the last 0 of "≈ 39.000" sticks out of its dark box by a few pixels. Widen the box.
- **111.4–112.5 s:** during the fast pan turbine and engine gears are in view at 3–5 blades or teeth per picture, so their turning is not readable there. They are small and pass in under a second; not noticeable at normal speed. Keep the clock slower until they have left, if p1 is re-rendered anyway.
- **78.3–79.2 s (c2) and about 132–133.5 s (a5):** blade root / rotor disc touches or passes behind the corner of the small picture. Cosmetic.
- **Subtitles:** block 13 splits "xoay / tít"; blocks 40/41 split "gió thổi / từ dưới lên". Better line breaks only, the text is right.

## The maker's own weak points
- **Move at about 112 s:** quick, but follows the blade outwards and stays readable. Does not bother; keep.
- **Blade tip leaving left at about 113.7–114 s:** tip and yellow band are fully in the picture from 112.7 s through "đầu cánh quạt" (113.1–113.7). It leaves only when the voice has moved on. Does not bother; keep.
- **Move at about 140 s (139.5–140.3):** the strongest whip of the film, the red cowling fills the picture at about 139.7 s. Slightly abrupt, no passing through objects seen. Tail rotor is clear on "cánh quạt đuôi". Acceptable; starting 0.2 s earlier would soften it.

## Checked and good
- Directions: main rotor clockwise in all other shots; body anticlockwise without tail rotor; tail rotor's lower blade forward, air to the right, force to the left; nose left at "trái", right at "phải"; right pedal → larger force; plane, field and air agree.
- Gears: each meshing pair turns opposite ways, teeth and turbine blades advance about 0.3 pitch per picture or less in the close-ups, so no false reversal. Freewheel: outer ring stops at "tách động cơ ra", inner shaft keeps turning the same way.
- Swashplate: lower half still, upper half turns with mast and rods; rises level with the lever; tilts with the stick. Greatest pitch on the helicopter's right, smallest on its left; disc high behind, low in front; lift leans forward.
- Landing without engine: lever down, air up, nose up, lever up near the ground, skids on the pad at "đáp xuống".
- Opening: helicopter in the first frame, question as title, dotted wings at about 2 s. End: question spoken and shown, call to comment and follow; card up for about 9 s.
- Text: no spelling or accent error found; titles, numbers and card in the safe zone; numbers agree with research.md and carry ≈.
- Subtitle text equals the voice text word for word. facebook.md: 314 characters without the final line break, 5 hashtags without diacritics including #Animation, facts right.
- Sound by measurement: −15.0 LUFS, peak −3.1 dBFS, no silence over 0.7 s at −40 dB. Length 152.83 s.

## Not checked
- I cannot hear: pronunciation, music, effects, and balance of voice and music. Word timing taken from voice.json.
- Not every one of the 4,585 frames was viewed; a one-frame flash between samples could remain. Phone and final versions were checked for length only. Not tested inside the Facebook app.
- Facts compared with research.md, its sources were not reopened.
