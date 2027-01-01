# Review 1: Xe tay ga tự sang số (renders/upload.mp4, 137.667 s)

**Verdict: FIX FIRST.** The mechanics, directions, facts and sync are sound. Four modelling faults (parts floating or passing through each other) are large on screen, two of them in the first six seconds.

## Must fix
1. **The rider's left shoe goes through the leg shield: 5.3–7.4, 78.1–80.0, 87.6–89.7 and 130.5–137.7 s.** The white toe cap sticks out on the outside of the green shield while the rest of the shoe is behind it. It is in every riding shot, including the closing one.
   Why: solid parts intersect, on a light shoe against dark green.
   Fix: move the left foot back about 5–8 cm, or inwards behind the shield (`scooter.js`, `ride()`, left `foot` z −0.165). Check the right foot too; its toe shows at the other edge at 88.5 s.
2. **A black curved blade floats beside the geared bike's rear wheel: 0–about 2.5 s.** It hangs in the air at lower right (x 880–1080, y 1320–1520), joined to neither wheel nor frame, with road visible all round it.
   Why: it is in the opening shot and reads as a broken model.
   Fix: remove it, or join it to the mudguard. It looks like a loose piece of a rear mudguard (a guess; I did not trace it in the code).
3. **A fingertip comes out of the throttle grip: 3.0–5.3 s.** In the hand close-up a detached lump of skin sits on the grip, cut off by its surface; the finger passes through the rubber. The yellow glow from 4.7 s makes it plainer.
   Why: the hand is the subject of this shot.
   Fix: wrap the fingers round the outside of the grip (wider fist or thinner grip), with no finger inside it.
4. **The rear shock absorber is attached to nothing at the top: 125.0–126.0 s**, the end of the long move. The rod and the last coils stand in front of the side panel and the rod ends in the air.
   Why: it is centre frame, beside the wheel the line is about.
   Fix: end the rod in a visible mount on the body, or tuck it under the panel. Give the lower end a mount as well; it also hangs free at 11.0 s.

## Should fix
1. **114.5–117 s, "Pít tông đẩy trục khuỷu quay": the piston is not pushing.** When "Pít tông" is spoken it is at the end of its stroke. It then moves away from the crank from about 115.2 to 116.1 s, so the crank is pushing it. The firing strokes fall at 111.0–112.3 s (during "Bây giờ, hãy đi theo…") and after about 116.1 s, when the camera is leaving. Fix: shift the crank phase so that the lit power stroke runs from about 114.5 to 115.6 s.
2. **103.3–104.4 and 120.9–122.3 s: the bell cannot be seen when it is named.** "Chiếc chuông thép bọc bên ngoài" and "chuông quay mấy chiếc bánh răng" are spoken over a nearly invisible glass ring; in the second case only a yellow mark seems to fly round. Fix: a clear steel rim, or a strong glow on the bell edge, at "chuông" in both places.
3. **102.5–104.4 s, label "khe hở":** the yellow arcs lie on the brown linings instead of in the gap, and the pointer ends on a shoe as the shoes turn. Fix: draw the arcs between lining and bell, and let the pointer follow the gap.
4. **54.8–56.4 s, "nằm trong các rãnh dốc phía sau puly": no grooves are visible.** The rollers lie loose in a smooth bowl with three ribs. Fix: give the movable half six roller channels and light them at "rãnh dốc" (54.8 s).
5. **122.0–124.0 s, reduction gears:** the two visible gears are almost the same size and seem to mesh directly with each other. The small pinions that do the reducing are hidden, so "Quay chậm lại" is not shown. In the code the gear train is correct. Fix: make the pulley transparent here, or move the camera so that one small gear driving a large one can be seen.
6. **18.7–27.9 s, bicycle:** chain and sprockets are on the left side of the bicycle; on ordinary bicycles they are on the right. Directions are correct. Fix: show it from the right, or accept it as "minh hoạ".
7. **89.7–91.8 s, red light:** the trouser leg of the foot on the ground comes down on the instep and the ankle stands free behind it. Fix: bring the shin over the ankle.
8. **46.5–47.9, 56.5–63.6 and 80.0–81.8 s:** the belt bends round empty space because the rear pulley is hidden. Fix: a faint ghost of the rear pulley, or a tighter frame.
9. **3.0–4.6 s:** the subtitle "Không có cần sang số" touches the hand and cuff, and a mirror stem runs through the title. Readable. Fix: lower the subject a little.

## Small, optional
- 2.0–3.0 s: the sole presses the lever's arm, not the rubber pad in front of it.
- 59.5 and 63.0 s: a thin vertical line flickers below the cut fan blades.
- 66–71.5 s: the mark on the rear pulley shows as a short black bar at the rim only.
- 111–115 s: a thin line and a white speck in the red cylinder-head section.
- 5.3–7.4 s: the front tyre reaches about y 1745, below the y 1500 line. Nothing that is being explained is there.
- Subtitle 17 runs at 21.3 characters per second, a little fast.

## Line by line
| line | result |
|---|---|
| hook1 | matches; lever pressed at 2.0 s, grip opens the right way from 4.7 s, **must fix 1–3** |
| hook2, open1 | match; cover lights at 10.8 s, comes off from 12.3 s; pulleys, then belt, light with their words |
| idea1, idea2 | match; same pedalling, lower wheel clearly faster; should fix 6 |
| front1 | matches; halves close, belt rises; halves open, belt sinks |
| front2 | rollers are cylinders, label in time; should fix 4 |
| front3 | matches; rollers go out as speed rises and push the half |
| rear1, rear2 | match; front circle grows, rear shrinks, rear pulley speeds up |
| hill1 | matches; rollers come in, spring, slots, halves close; **must fix 1** |
| idle1, clutch1 | match; belt turns, wheel and bell stand still, shoes clear of the bell; should fix 2, 3, 7 |
| clutch2 | matches; shoes swing out, touch at 108.5 s, bell starts about 109.2 s |
| fly1, fly2 | order and path match; **must fix 4**, should fix 1, 2, 5 |
| end | matches; **must fix 1** |

## Verified
- **Sampling:** whole film every 0.5 s, five consecutive frames at each of 22 shot changes, closer strips of the moving parts, and a frame-difference scan of all 4130 frames. No frozen frame. The only sudden jumps are the intended cuts; no part was seen popping in or out.
- **Direction:** belt mark, fan, rollers, shoes, bell and wheel all turn forwards. In the gear shot the upper (counter) gear turns the opposite way, as it should. Bicycle pedals, wheels and road strip agree. Rear wheel read on 10 consecutive frames at 125.3–125.6 s: forwards, about 20° per frame. Faster wheels are blurred to a plain disc, with no backward flicker.
- **Belt and ratio:** the belt stays on both pulleys; one radius grows as the other shrinks. The code solves both radii for one fixed belt length.
- **Torque cam:** under load the outer half turns ahead of the hub as it closes, which is the correct sense.
- **Long move, 111.0–126.0 s:** no cut and no passage through a solid part; piston, crank, front pulley, belt, rear pulley, clutch, gears, wheel in that order.
- **Layout against research.md:** fan half fixed and outside, roller half inside; rear spring half outside; clutch outside the rear pulley; three shoes, six rollers; CVT on the left.
- **Text:** spelling correct. Titles 62 px, second line 36 px, labels 42 px, small texts 32 px; all inside the safe area. One object label at a time. No logos. The film shows no figures, so no "≈" is needed.
- **Facts:** on-screen text and post agree with research.md; no wrong narration line found.
- **Sound, measured:** −15.1 LUFS, true peak −2.4 dBFS, longest stretch below −40 dB is 0.46 s (94.3–94.7 s). The voice in the film matches voice.wav within 2 ms at seven places.
- **Subtitles:** identical to script.json, no overlaps, no line over 42 characters, times agree with voice.json.
- **Post:** 340 characters, exactly 5 hashtags, #Animation included.

## Inferred or not checked
- **I could not listen.** Voice quality, pronunciation and whether the effects sound natural are unchecked.
- Effect timing was read from `tools/audio.mjs`, which uses the picture's clock. In the mix only the cover coming off (12.5 s) stood out clearly in my measurement; lever, rollers, spring and clutch grip are masked by voice and background, so I cannot say whether they are audible.
- Motion was judged from still frames, not from playback.
- At full riding speed the wheels are blurred, so their direction there comes from the code only.
- Sources were compared through research.md and claims.md, not opened again.
