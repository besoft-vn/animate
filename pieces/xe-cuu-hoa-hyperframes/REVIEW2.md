**FIX FIRST**: 1 must-fix item, a model error that round 1 missed. All six round 1 must-fixes are done. Narration, numbers, edit and sound can stay.

Judged on `renders/upload.mp4` (1080×1920, 30 fps, 4083 frames). Times are film seconds.

## Must fix

1. **62.5–66 and 94–97.6: the pipe to the roof monitor and the right-hand outlet is not joined to the pump.**
   Seen: the riser and the right-hand pipe meet in a round, open pipe end that hangs in the air beside the pump's outlet bend. Dark background shows through the gap. Water runs inside it, so it comes from nowhere. Clearest at 64.5 s (about x 510, y 610) and 96.9 s (about x 850, y 790). Smaller at 103 s and 124.7 s, ghosted at 30–33 s.
   Why: unattached part, in the very shot that says "qua cụm van chia nước". Anyone comparing with a drawing sees that two of the three outlets have no supply.
   Cause: in `pump.js` the right-hand pipe (`o2`) is drawn only from arc length NK + 0.34. That point is x −0.08, while the nearest point of the left pipe's centre line is 0.155 m away (calculated from `ch-time.js`).
   Fix: start that pipe at the pump's outlet bend so the three pipes form a closed tee, with the water joined too. Check stills at 62.5, 64.5, 65.5, 96.9, 103 and 124.7 s, then render again every shot that shows these pipes.

## Round 1 must-fixes, checked on the film

1. Pump at full speed (54.6–59.3): **fixed**. Clear pipe is gone before the blurred disc; clean inlet ring, no shards.
2. Shaft to the wheels (41–42.8): **fixed**. Shaft dark, gear out of mesh, red ✕; only the pump shaft turns orange. The ✕ sits half on the frame rail; on the shaft itself it would be clearer.
3. Hydrant (102–106.4): **fixed**. Foot at about y 1380–1440.
4. Water leaving the truck (110.6–112): **fixed**. Jet crosses below the title to the right edge.
5. Breathing hose (69–85): **fixed**. Runs over the shoulder to the cylinder on both men.
6. Nozzle turn (77.2–78.7): **fixed**. Ring, white mark and hand turn from about 77.7 s and the spray opens with them.

## Optional, most useful first

- **30–33, pump introduced (left from round 1):** a cut-off orange foam pipe floats beside the pump, and the orange tank is larger and as bright as the highlighted pump. Hide the pipe and dim the tank. Easy to do together with the must-fix.
- **102–106.4:** the hydrant hose still has a hard knob where it crosses the kerb (105 s, about x 755, y 1310). It is now in the clear part of the picture.
- **68.9–69.1:** when the second man comes into view, the hose is fat at his hip and hand but thin before, between and after, for about 0.2 s. Let the filling front pass once.
- **48–53:** the clear inlet pipe is so faint that its water dots seem to fly out of the right side of the casing into the centre. A slightly stronger pipe edge would help.
- **78.1–79:** "tia nước thẳng và xa" is spoken while the jet is already opening. Start the turn about 0.4 s later.
- **106.5–109:** nobody holds the suction hose while it lowers itself into the pond.
- **92–93:** the fuel running over the edge is a flat sheet with straight sides.
- **23.6–28.4:** "vào cua" is spoken, only braking is shown.
- Number boxes still have more empty space on the right than on the left.

## Checked and in order

- **Directions:** impeller clockwise, vanes trail, volute opens that way, no backward strobing in consecutive frames (48.0 and 53.9 s). Truck wheels blurred at 1 s and 133 s; road marks pass the right way. In the braking tanks the water surges forward.
- **Order:** N before the switch, lamp after the switch; tank → pump → valve → hose; suction hose fills from the pond upwards.
- **Giving way (127–130.5):** cars indicate, move right and are straight before the truck passes; it no longer looks like a scrape.
- **Foam:** now a few thin yellow streaks, which fits "vài phần trăm".
- **Flashes:** every frame compared with its neighbours; the large jumps are planned cuts, cars landing on the scale or fast camera moves. No one-frame flash found.
- **Text:** correct Vietnamese, inside the area, no text over text. Numbers equal the spoken ones and research.md.
- **Opening and end:** truck, title and 5.000 lít from the first frame; the closing picture runs 130.5–136.1 s, 4.2 s after the last word.
- **Sound (measured):** −15.0 LUFS, true peak −3.0 dBFS, range 1.3 LU, no silence of 0.4 s or more at −40 dB.

## Not checked

Listening (voice, effects, music), a real phone or the Facebook app, `phone-720.mp4`, the subtitle file, and the sources behind `research.md`.
