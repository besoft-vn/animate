**FIX FIRST**: 6 must-fix items, all local (six short stretches). Nothing in the narration, the numbers or the edit has to change.

Judged on `renders/upload.mp4` (1080×1920, 30 fps, 4083 frames). Times are film seconds.

## Must fix

1. **54.6–59.3, pump at full speed: the suction pipe is torn into shards.**
   Seen: when the vanes become a smooth brass disc, the transparent suction pipe is cut by that disc. At 55–57 s two pale spikes stick out of the inlet ring; at 57.5–59 s the pipe ends at the edge of the disc with a brown ellipse in it. This is the centre of the picture for almost 5 s.
   Why: it looks like a broken model. The pipe is in front of the impeller and must cover it.
   Fix: draw the blur disc behind the pipe (render order / no depth write on the disc, or place it no further forward than the front of the vanes), or fade the pipe out completely before the blur starts and leave only the inlet ring.

2. **41.0–42.8, "không xuống bánh xe nữa": the shaft to the wheels lights up in the power colour.**
   Seen: the engine is highlighted orange, then the gear and the drive shaft to the rear axle turn the same orange and stay so until about 42.8 s, into "mà rẽ sang". The pump shaft then gets the same orange from about 43 s.
   Why: in this shot orange means "power is here", so the picture says power goes to the wheels while the voice says it does not. The title "Bánh xe đứng yên" does not undo that. House rule: one colour, one meaning.
   Fix: show this shaft greyed or dull red, with a small ✕ or a visible gap at the gear, and keep orange for engine → power take-off → pump shaft.

3. **102.0–106.4, "trụ nước": the hydrant stands in the zone covered by the Reels interface.**
   Seen: at 105.6 s, when it is named and outlined, it runs from about y 1420 to y 1765; its outlets and the hose connection are at y 1520–1600. The camera pushes it lower during the shot.
   Why: house rule, no main object below y 1500. Channel name and caption will cover what the sentence is about.
   Fix: aim the camera lower or pull back so that the foot of the hydrant is at y ≤ 1480. The tank and truck can move up.

4. **110.6–112.0, "xe cứ thế phun tiếp": no water can be seen leaving the truck.**
   Seen: the monitor points up and left behind the title. Its jet is only a faint dark line under the title band, and both hose outlets are dry.
   Why: this is the answer to the question from the start of the film (how can it go on for hours), and the picture does not show it.
   Fix: turn the monitor to the right, or lower it, so the jet crosses the free area below y 520 and right of the title, or connect a hose line that is spraying.

5. **70.0–73.2, close view of the man with the nozzle: his breathing hose ends in the air.**
   Seen: the black hose from the mask hangs down in front of the chest and stops as an open stub, not joined to the set on his back (full size at 71.2 s, about x 680, y 790). Also visible, smaller, until 76.9 s and at 79.5–85 s.
   Why: a part that is visibly connected to nothing, in the closest view of a person in the film.
   Fix: run the hose to the shoulder strap or under the arm to the cylinder. On the second man at 69 s it reaches the strap, so the lean of the first man probably pulls it off.

6. **77.2–78.7, "Xoay đầu lăng": the nozzle head does not visibly turn.**
   Seen: in the close-up made for this word, the black ribs on the red ring and the hand on it stay in the same place from 77.2 to 78.7 s; then the jet opens by itself. (The turn exists in `index.html`, but it follows the spray curve, so nearly all of it comes after the camera has pulled back.)
   Why: voice and title both say "turn the head", and the picture does not show the cause of the fog.
   Fix: give the turn its own curve, 77.4–78.3 s, large enough to see, with one light-coloured mark on the ring, and let the spray open from it.

## Optional, most useful first

- **129.45–129.7, giving way:** the truck's bumper covers the blue car's rear wheel while the car still stands at a sharp angle, tail on the lane line. It reads as a scrape. The project's own check gives 0.47 m of clearance, so it is only the view and the timing; let the car finish and straighten about 0.5 s earlier.
- **66.5–67.9, hose filling:** seen from above, the flat hose ahead of the water is wider than the filled hose behind it, so a child sees the water making the hose thinner. Correct physically, and the side view from 68.2 s is clear. Go to the low side view earlier.
- **96.5–97.5, "vài phần trăm":** about half of the water in the pipe turns yellow. A few thin streaks would fit "a few percent".
- **124.5–125.2, "trạm bơm":** the pump is tiny and half hidden behind the filling pipe; its highlight is hard to find. Tint pump and pipes together, or go closer.
- **16.1–18.35, scales:** empty rack and almost no motion for 2.3 s, the dullest stretch, while the subtitle already says "≈ 4 chiếc ô tô con". Start the cars at "nặng" (17.6).
- **30–33, pump introduced:** the orange foam tank is much bigger than the pump and has almost the same colour as the highlight. Dim it here. A cut-off piece of orange pipe also floats beside the pump.
- **106.5–108.5, "thả ống hút xuống":** the hose is already in the water. A short downward movement would match the verb. The thin yellow rope next to it breaks up on the bank and is tied to nothing.
- **23.6–28.4:** the sentence also says "vào cua"; the picture shows braking twice, no turn.
- **102–106.4:** the hose has a sharp kink where it crosses the kerb (105 s, about x 840, y 1650). The firefighter and spanner do not move for 4 s.
- **0–3 s and 126.6–130.5:** the driver's right hand is off the wheel, on the switch panel.
- **117.5–120:** the jaws of the cutter are light grey on light grey; only the outline shows.
- Number boxes ("Còn ≈ … lít", "≈ 50 lít mỗi giây") have much more empty space on the right than on the left.

## Checked and in order

- **Words and picture:** apart from the items above, named parts appear or light up on their word (tank, baffles, rear pump, engine, switch, valves, nozzle, foam tank, tools one by one).
- **Mechanics:** impeller turns clockwise, vanes trail, volute opens in that direction, water enters at the centre and leaves up the outlet. Neutral (1 → N) comes before the switch. The road wheels stand still while the pump runs.
- **Water, fuel, foam:** tank → pump → valves → hose in the right order, fronts only go forward. Water sinks under the fuel, the fuel overflows and burns outside; the foam closes the surface and the fire goes out.
- **Driving:** wheels are blurred at road speed, no backward strobing seen. Road marks pass in the right direction; right-hand traffic, cars indicate right and move right.
- **Flashes:** every frame compared with its neighbours: no one-frame flash or pop; large jumps are only the planned cuts. `stillcheck.py`: PASS.
- **Text:** correct Vietnamese, inside the text area, no overlapping text. 5.000 lít, chưa đầy 2 phút, 5 tấn, ≈ 4 xe, ≈ 3.000 lít mỗi phút and ≈ 50 lít mỗi giây equal the spoken numbers.
- **Hook:** truck, title and 5.000 lít are on screen from the first frame; the tank empties on "cạn sạch". Clear, though the first 3 s are only a truck driving.

## Sound (measured, not heard)

- −15.0 LUFS, true peak −3.0 dBFS, loudness range 1.3 LU: inside the target.
- Estimated by subtracting the voice file from the mix: everything else is 16–21 dB below the voice in every line. In 300–4000 Hz the median per line is 16–25 dB. Speech should be clear; the effects are very quiet while he speaks.
- No silence of 0.5 s or more at −40 dB. The lowest spot is 61.1–61.5 s (down to about −60 dB) just before "Từ bồn": listen whether the background seems to drop out.
- Shutter noise peaks at 115.1 s, when the shutters reach the top. Other effect times were only compared in the sound script, not confirmed in the mix.

## Not checked

Listening: voice quality, character of the effects, music. The film on a real phone or inside the Facebook app. `phone-720.mp4`. The sources behind `research.md` were not opened again.
