# REVIEW 1: xe trộn bê tông (renders/upload.mp4, 118.6 s)

## Verdict: FIX FIRST
The physics, all directions of rotation and the facts are right. Three drawing faults are visible at normal viewing size and hit the owner's own rules (people, trucks, concrete out of nowhere).

## Must fix
1. **101.6–104.6 s, the worker at the lever: his arm grows out of his chest.** The near shoulder is a round orange stump with no arm. The blue upper arm comes out of the middle of the vest, next to the zip and the white stripe, so it passes through the body. He is the largest thing in the frame for 3 s and the viewer is told to look at his hand. Should be: the arm starts at the shoulder and runs in front of the vest. Turn or move him, use the other arm, or bring the elbow out.
2. **0–5.7 s, 56–61.5 s, 101.6–118.6 s (fainter on the dark ground at 74–80 s): the mudguards are turned about 90° and run down to the road.** Instead of covering the top of the wheel, each black arc goes from the top, round the front, down to the ground and ends in a sharp point on the asphalt. In the opening shot it looks like a torn tyre with a black hook under every wheel; from the side (60 s) it is a black sickle in front of the wheels. Should be: an arc over the top of the tyre, ends well clear of the road. Likely source: the open half cylinders at `models.js:197` and `models-base.js:292` (start angle).
3. **68.0–69.2 s ("đưa dần lên tới miệng bồn"): concrete appears at the lip out of nothing.** Up to 68.8 s the last visible concrete ends behind the left side of the funnel and the drum wall at the mouth is bare. At 68.9 s a small grey cone hangs in the air at the lip, and 0.2 s later it is a full stream. This is the sentence the film exists for. Should be: concrete visibly climbs over the last blade turn, covers the floor up to the lip, then spills. The hook does it better (12.2–12.8 s: the level rises in the mouth first).

## Optional (in order of value)
- **70–74 s and 113–118 s, formwork:** the falling stream ends in a flat cut edge and lands beside the heap (about 60–100 px away in the first shot, on the heap's edge at the end). Put the heap under the stream and hide the cut end.
- **80–94 s and 104.7–106 s, marks in the hoses:** they move the right way, but from this camera each mark looks like a "Z", with one tip pointing with the flow and one against it. A paused frame can be read either way. Turn the pattern so one clear arrow tip faces the camera.
- **89.9–91.4 s:** title "Hộp bánh răng / Chậm lại, khoẻ hơn" stands only about 1.5 s; "Sức của động cơ xe" (77.0–78.6 s) about 1.6 s. Start them earlier or drop one.
- **21.8–23.3 s "cứng lại":** only a slight dulling, and the water stays blue and clear. It hardly reads as hardening.
- **19.8–20.8 s:** the sinking stones form two separate bands with bare mortar between, one of them seeming to float, before they merge.
- **46–56 s, mixing:** the stones do move the right way, but only about 10–20 px/s and hardly at all in the middle, so the arrows carry the message. A little more speed would help.
- **98–101 s:** small pink-grey specks flicker on the roller brackets, right beside the label's dot (looks like a bolt face showing through the plate).
- **Man with the blue helmet (70–74 s, 108–118 s):** stands with both fists up and nothing in his hands. Give him a tool or lower his arms.
- **Subtitles, awkward line breaks:** no. 9 "để đá, cát, / xi măng và nước…", no. 10 "Bây giờ, / …", no. 11 "hai cánh / thép dài", no. 33 "Phía sau, / …". No. 29 stands only 1.27 s.

## Checked and good
**Direction (worked out from the frames, not from the README)**
- Blades: on the far wall, mouth to the right, they lean like "/", so they are right-handed; same hand as the screw and the painted stripes.
- Mixing: seen from the rear the drum turns counter-clockwise (blade end on the right rises at 6–10 s; near side moves down at 3 s, 102 s and 108 s). With right-handed blades that pushes concrete to the closed end. Blades shift toward the closed end; measured stone movement is down along the floor and back toward the mouth on the surface. Arrows agree.
- Unloading: clockwise from the rear (from about 11.5 s, 64–70 s, near side moves up at 110.8 s and 116.5 s); blades and stones move toward the mouth. Matches research.md [P1].
- Screw: clockwise goes in, counter-clockwise comes out. In the side-by-side (42.4–45.6 s) screw and drum both turn clockwise, and wood and concrete both move toward the head and the mouth. Consistent.
- Gearbox: input shaft side, both planet stages carried round the same way as the drum, planets spin the opposite way. Rear roller turns opposite to the drum at 98.6 s, about 4° per frame.
- Truck wheels roll forward at 3 s and 57 s, about 10° per frame; no reverse-rotation illusion seen on wheels, drum, gears, roller or engine shaft.
- Oil: orange runs pump to motor, blue runs back; at 104.7–105.5 s colours and flow swap, the plate in the pump tilts the other way and the engine shaft keeps its direction. Correct for a closed circuit.

**Parts:** engine, power take-off shaft, piston pump with tilting plate, two hoses, motor at the closed end, two-stage planetary gearbox, drum flange, rear ring on two rollers, hopper, funnel and chute are present, joined and in the right order.

**36.8–38.5 s:** not frozen. The screw head turns about a quarter turn (red dot from the top to the right) and creeps in, with a very slow zoom. Calm, fits "Hãy tưởng tượng một chiếc đinh vít". No change needed.

**Camera and cuts:** compared every pair of consecutive frames; the only real jumps are the planned cuts. The move from engine to rear roller (79–101 s) is continuous and the subject stays in view. The quickest parts are about 82.8–83.6 s and 94–97.8 s; still followable. The drum halves and housings fade without a flash (checked 29.8–30.8, 90–90.6, 94, 111.8–112.4 s).

**Picture against words, 16 lines:** hook1, hook2, why2, cut1, screw1, mix1, tilt1, out2, drive1, fly1, fly2, fly3, end match at the word. Three with reservations: why1 (hardening weak), out1 (must-fix 3), rev1 (lever moves on "gạt", oil turns on "Dầu chảy… ngược lại", drum follows; only the arm is wrong).

**Text and safe area:** titles about 64 px, second line about 34 px; the main object stays above y 1500 and left of x 960 in the lower half in the frames viewed.

**Facts:** about 20 t (8.5 m³ × 2,350 kg/m³), a few turns per minute, about 12° (measured on the picture: about 11.9°), about 135 motor turns per drum turn: all agree with research.md and with each other.

**Files:** subtitles and voice.json text are identical to script.json; lines at most 42 characters. facebook.md: 355 characters, 5 hashtags without diacritics, #Animation included.

**Sound (measured only):** −15.0 LUFS, peak −2.8 dBFS, no silence of even 0.5 s below −40 dB. After subtracting the voice, level rises sit near the action: concrete on the funnel about 13.0 s, drum opening about 30 s, lever about 103.6 s, concrete at the lip about 69.1 s.

## Could not check
- I cannot hear: voice quality, pronunciation, whether effects sound right or music disturbs. At 69 s and 111 s the effect is weak in the measurement, so its timing there is uncertain.
- I did not open the source drawings again; parts and numbers were compared with research.md, not with the original documents.
- I watched frames (1 per second for the whole film, 5–30 per second at the key places), not real-time playback; smoothness is judged from strips and frame differences.
- Tooth-by-tooth gear meshing and the direction of the engine fan were not verified.
