# Review of version 2 (independent, picture only)

**Verdict: FIX FIRST** - one small must-fix. Everything else can ship.

Method: renders/upload.mp4, whole film at 1 frame/s, every-frame strips or 4-10 frames/s where something moves, frame-difference scan of all 5,024 frames, full-size frames for each finding.

## Must fix
1. **11.0-15.0 s, cabin with the roof off.** Each of the four rear firefighters has a small red blob on the bridge of the nose, like a clown nose or blood; the front one in the yellow helmet has a yellow one. It is the front end of the helmet comb sticking out under the brim (`comb` in human.js, helmet function, near line 247; cause read from the code, not tested). Full size at 13.2 s: x 408 y 730; x 603 y 766; x 845 y 812; x 1070 y 853; about 12 px each. It stays for 4 s on the faces this shot is about, against the house rule "Người cho ra người". Fix: shorten the comb at the front so it ends above the brim, then look at other shots of the helmet from above.

## Optional, most useful first
1. **139.2-140.4 s, tank empty.** "Còn ≈ 0 lít" and an empty tank, but the roof jet and pipes run at full strength, through the cut to the hydrant too. A "pump runs dry" sound is wired there. Let the jet weaken from about 139 s, or stop the count at a few hundred litres.
2. **72.1-74.3 s, switch.** The finger already rests on the red switch while the display goes from 1 to N by itself (72.87 s), so neutral seems to come from the red switch. Bring the hand in after N.
3. **20-23 s, roof jet.** The top of the arc is hidden behind the title and its dark band; the landing on the house is clear.
4. **51.0-52.7 s, scales.** Empty rack while the subtitle already says "≈ 4 chiếc ô tô con".
5. **12-15 s, cabin.** Arms of neighbours on the rear bench run into each other.
6. **154.4-157 s, "Nhường đường".** Only the truck is in the picture, nobody gives way (they do at 151.6-154.4 s).
7. **5 s and 27 s.** The sub-title touches the beacon / the top of the ladder; still readable.
8. Number boxes have more empty space on the right (also noted for version 1).

## Checked and right
- **Parts seen while named:** beacons and horns 7-10.6; seats 11-15; roof gun in frame from 16.2 (said 16.7); ladder 23.6-28.3; ladder truck 28.3-31.1; shutters, hose rolls, breathing sets, cutter, saw, axe, lamps each outlined on its own word; reel 41.5-45; tank, baffles, pump, engine, shaft, impeller, valves, hose, nozzle, foam tank, hydrant, suction hose.
- **Direction:** truck forwards at 0-3.3, 151.6-157 (road marks run backwards past it, rims blurred); right-hand traffic, also in the jam; impeller clockwise, vanes trailing, spiral opening the same way, water up the outlet; suction water runs tank to pump; hydrant water runs up into the tank; reel front goes down as the hose comes off; upper ladder section rises while the rope is pulled; braking tanks move left and the water piles up left (front); in the bend the water goes to the outside.
- **Contact:** hands on gun bar, ladder, rope, nozzle and hose; hoses joined at both ends.
- **Popping:** no single-frame jumps found apart from cuts and the intended N display and lamp.
- **Facts:** agree with research.md (5,000 l, 5 t, about 4 cars, 3,000 l/min, 50 l/s, under 2 minutes, 60 m, 6 m ladder).
- **Text:** correct Vietnamese, inside the text area.
- **Ending:** question and call to comment and follow are spoken 157.2-163.3; card up from about 160.5 to 167.5 (7 s).
- **facebook.md:** 359 characters, 5 hashtags without diacritics, facts agree, same question as the film.
- **Subtitles:** wording equals the script; starts match voice.json; ends at most 0.25 s after the last word.
- **Sound, measured only:** -15.0 LUFS, true peak -2.8 dBTP, no stretch below -40 dB for 0.5 s or longer.

## Not checked
Could not listen: voice quality, pronunciation, whether effects sound right or sit on their moment, and balance of voice and effects. renders/final.mp4 and phone-720.mp4 were not viewed.
