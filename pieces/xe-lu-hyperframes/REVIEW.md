# Independent review: xe-lu-hyperframes (renders/upload.mp4, 128.63 s)

**Verdict: FIX FIRST.** Five must-fix items, in four shots (g, r3, t1, a1/a2). No wrong direction of motion was found anywhere. The rest of the film is sound.

Method: one frame per second for the whole film, runs at 1 to 15 frame steps for rotating parts, oil, grains, fast camera moves and several dissolves, key frames at larger size. Cause looked up in the scene files; grain movement also computed from `grain-data.js` with the clock in `xl-time.js`.

## Must fix

### 1. 65.2-69.5 s (g2): nothing shakes while the voice says it shakes
- Seen: on "Khi rung, các hạt cát, hạt đá xê dịch được. Hạt nhỏ lọt xuống khe hở..." the grains stand still. At 67.7 s and 69.6 s the yellow grains sit in the same places. The drum is not in the picture until about 68 s. All the settling happens at about 70-71.5 s, under "phần lớn không khí bị đẩy ra ngoài".
- Measured: average movement of the grains in the middle since the start of the pass is 1 mm at 67.6 s, 8 mm at 69.5 s, 35 mm at 71 s.
- Cause: in `GR` (`xl-time.js`) film time T.shakeG + 0.2 → 4.3, T.small → 5.3, T.out → 6.3. In the grain film the drum reaches the middle only at about 5.9-7.1.
- Fix: run through the approach quickly, for example 65.0 → about 4.6, 65.7 → 5.7, T.small (67.6) → 6.0, 69.9 → 7.0, T.out → 7.3, then on as now. The drum is then over the grains during "rung" and the small grains fall on "hạt nhỏ lọt xuống". Check the drum's travel speed and the camera keys (close view now ends at T.out), and move the air streaks if needed.

### 2. 59.0-64.7 s (g1, "Chỉ đè thôi"): the picture does not show "lớp trên chặt, dưới sâu vẫn hở"
- Seen: after the drum has passed, the soil looks the same as before. When the gaps light up (62-65 s) they light up at the top as well, and some of the widest bright gaps are in the top third (63.8 s, about y 1000-1200). A viewer sees the opposite of the title, or no difference.
- Cause: the computed change is real but small (surface 15 mm lower, top layer about 74 → 82 % filled, deep layer unchanged), and the light panel `back` shines through the whole height.
- Fix: on "dưới sâu" light only the deep part (limit the panel and the pale back layer to about y < 0.40 m, soft edge) and keep the top band dark. Add the same dotted "old surface" line and small arrow as in g2. A slightly stronger press in `grains.c` would also help.

### 3. 101.5-105.6 s (t1): the joint is never visible
- Seen: on "Thân xe có một khớp nối ở giữa" (102.4 s) the camera looks straight down and the cab roof and the frame cover the joint completely. No glow appears anywhere. The bending itself is clear from 104 s.
- Cause: `g.joint` lights up as planned (`simcheck` passes), but the part lies under the cab.
- Fix: from about 101.5 s make cab, roof and floor see-through (as in p1), or start the shot low from the side/rear at the gap between cab and drum frame, show the glowing pin and cylinders, and rise to the top view by "muốn rẽ" (103.6 s). Confirm on the rendered picture, not on the glow value.

### 4. 95.2-97 s (r3): the cushion under the cab floor is below the safe area
- Seen: on "Dưới sàn lái" the only visible floor mount is a small yellow stub at about y 1820-1880, x 400-540. That is where Facebook puts name and caption, so most viewers see only the seat cushion. House rule: nothing that is spoken of below y 1500.
- Fix: lower and pull back the camera (or aim about 0.5 m lower) so that floor edge and at least one mount stand above y 1500, larger, on "dưới sàn"; then rise to the seat on "ghế ngồi".

### 5. 109-113.5 s (a1 end, a2): a hard curved edge slides along the wet drum
- Seen: the front drum is split by a sharp arc into a dark left part and a pale right part; strongest at 112.4-113.4 s. The edge also cuts the blue pipe and the yellow beam. It reads as half wet, half dry, exactly while the voice says "phun đều".
- Cause: the steam pictures (`steamAt` in `sets.js`) are flat sprites across z −2.2 to +2.2 and cut through drum, pipe and beam.
- Fix: keep steam sprites out of the space of the machine (for example hide or fade them within about 0.9 m in x of each drum axle when |z| < 1.1), or let it rise only behind and beside the machine. In a2 little or no steam in front of the drum is needed.

## Optional, worth doing
- **42-45.8 s (f1):** at full speed the weight becomes a smooth, solid orange drum that looks as if it stood still, and its one-sided shape is lost, while the title says "Trục quay một vòng, nện một lần". The drum shakes only about 10 px. Make the blur half transparent with a soft lighter/darker sector that goes round, or keep the slow speed until "nện xuống đất". A larger bounce would help too.
- **46.5-50.8 s (f2):** the stack is 25 cubes, but the left end faces also say "1 tấn", so 30 labels can be counted. Remove the text from the end faces.
- **18.5-19.8 s (s1):** the beam tilts only slightly and the nearer right-hand pan is lower on the screen than the left one, so "hơn cả hai chiếc" is carried by text and voice. Increase the final tilt (0.055 → about 0.09).
- **118.5-128.6 s:** title, line below and card ask the same question twice. Shorter title, e.g. only "Bạn đã thấy chưa?" without the second line.
- **Subtitles:** blocks 7/8 split "lấy gì / để nén đất", block 14 ends with "Lúc mạnh nhất,". Line breaks only; the text is right.

## Checked and good
- Directions: machine always drives drum first; drum and tyres roll forwards against the ground; eccentric shaft, arrow and weight agree and turn the same way in e1, f2, p1; clothes, arrow and lean of the washing machine agree. Against the machine, orange oil runs from pump to motor and blue oil back (at about 80 s the camera pan makes both drift right on the screen). Steering: front part turns left, rear follows, tracks curve with it.
- Hollow drum: cut, lid lifts, two plates, ≈ 3 cm between two arrows. Shaft lights up on "chiếc trục". Power path in one camera move: engine, pumps, hoses, travel motor on one end, vibration motor on the other. Rubber blocks glow and visibly deform.
- Numbers agree in voice, picture, post and research.md: 3 cm, 30 tấn, 30 per second, 25 tấn. Slow motion, enlargement, comparison and illustration are labelled.
- First 3 s: machine and question from the first frame, voice at 0.8 s. End: question, call to comment and follow spoken and shown; card complete for about 9.5 s.
- Titles, numbers and card are inside the safe zone; no spelling or accent error found.
- Dissolves that were looked at frame by frame: no holes or flashes.
- Subtitle text equals the script word for word (483 words), at most 2 lines of 42 characters. facebook.md: 339 characters, 5 hashtags without diacritics, #Animation included.
- Sound by measurement: −15.0 LUFS, peak −2.7 dBFS, no silence of 0.2 s or more at −40 dB.

## Not checked
- I cannot hear: pronunciation, music, effects, balance. Word timing taken from voice.json.
- Not every one of the 3,859 frames was viewed. final.mp4 and phone-720.mp4 were not opened. Not tested inside the Facebook app.
- Facts compared with research.md and claims.md; their sources were not reopened.
