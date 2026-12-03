# Independent review, round 2: "Động cơ đốt trong hoạt động như thế nào?"

Based only on the frames (sheet.png and f*.png) and lines.txt. Times are frame times.

## Status of the previous MUST-FIXes

| # | Previous issue | Status |
|---|---|---|
| 1 | Plug on top of the exhaust valve train | **FIXED.** The plug now sits in the centre between the two valves. Its tip is at the apex of the roof and it touches neither spring. (A new label problem is listed below as M3.) |
| 2 | Force arrows started inside the head metal; "lực đẩy" label left floating | **FIXED on position.** The arrows are inside the gas and push on the crown, and the label is gone. **NOT fixed on magnitude.** See M2. |
| 3 | Crank-pin push shown at TDC | **Removed, not replaced.** The scene at 44.5–50 s now has no force arrow at all. The rod is highlighted at 45.5 s, but that is during an *intake* stroke. See M5. |
| 4 | Cam chain runs through the bore, piston and rod | **NOT FIXED** (51.5–55 s). See M1. The sprockets are now roughly 2:1 in size, which is good. |
| 5 | Cam lobes don't read as cams; nose not tied to valve lift | **NOT FIXED** (13–55 s). See M4. |
| 6 | Counters disagree with the drawing; text over the engine | **Partly fixed.** It now reads 0,35 instead of 0,4. But the crank shows 1 decimal and the cam 2 ("0,7 / 0,35", "2,4 / 1,20"). It still reads "0,7 vòng" while the crank is at TDC (53 s). The box now covers the piston and cylinder (53, 55 s). See M6. |

## MUST-FIX

**M1. The cam chain still runs straight through the combustion chamber, piston, rod and crank (51.5–55 s, f53 and f55).** The two dashed lines go from the cam sprocket down the bore centreline. They cross the flame, the piston crown and the rod. No real engine can work like that, and a mechanic will notice at once.
*Fix:* route the chain in its own tunnel outside the bore wall, e.g. on the left, beyond the fins, or as a hatched channel in the barrel. Drop it vertically from a cam sprocket to a small crank sprocket that sits beside the crank web. If you draw it behind the section, draw it ghosted *outside* the bore outline, never across the gas or the piston. Keep the 2:1 sprocket sizes.

**M2. The force arrows grow during the power stroke when they should shrink (32 → 35 s).** At 32 s, just after TDC, the arrows are short. At 33.5 s they are longer, and at 35 s, about 120° ATDC, they are longest. They only shrink at 36.5 s. Gas pressure, and so the force on the crown, peaks about 10–20° ATDC and then falls steadily. The current version teaches the opposite.
*Fix:* make the arrows biggest at 31.5–32.5 s, then shrink them steadily until exhaust valve opening. Convey magnitude by thickness or head size rather than length, because the gas layer is thin near TDC. Alternatively, keep the length constant and fade the colour and thickness.

**M3. The "bugi" leader line points to the exhaust valve spring, not to the plug (29–30.5 s, f30.3).** The line runs from the label down-left and ends at the top of the exhaust spring and rocker. The yellow highlight box is on the plug, but the line is not.
*Fix:* end the leader on the plug's insulator or terminal. Route it between the exhaust rocker and the plug, or put the label to the left of the plug.

**M4. The cam lobes still do not drive the valves (every engine frame).** The cam is still two overlapping blobs. At 19 s the intake valve is wide open, but the only bulge points *down*, away from both followers, which sit on top at about 10 and 2 o'clock. At 41 s the exhaust valve is open, but the bulge points down-right, again not at the exhaust follower. At 13 s, during overlap, it is equally ambiguous. Because the follower is lifted from below, the nose must be under the follower whenever that valve is open.
*Fix:* draw one base circle with two distinct noses about 100–110 cam-degrees apart. Rotate the camshaft at crank/2 in the same sense as the crank. Phase it so the intake nose is at the left follower around 90–110° ATDC of the intake stroke and the exhaust nose is at the right follower mid-exhaust. Derive the valve lift from the nose position. Then the dial needle can go.

**M5. The narration says "Thanh truyền biến cú đẩy thẳng thành vòng quay" (44.5–50 s), but there is no push in the picture.** At 45.5 s the rod highlight happens during *intake*: blue gas, piston going down, pulled by the crank. At 47 s there is a flame at TDC, but it is hidden behind the "thẳng → quay" label, and there is no arrow. At 49 s the "bánh đà" shot is again an intake stroke. A viewer gets no picture of where the straight push turns into rotation.
*Fix:* during 44.5–47.5 s, run one power stroke slowly. Put a red arrow down the rod axis onto the crank pin at about 30–90° ATDC, plus a small tangential arrow at the pin (the useful component). Hide both outside the power stroke. Move "thẳng → quay" off the head and chamber, e.g. to the lower right of the crankcase. The full-speed cycling for "bánh đà giữ đà" can follow from 47.5 s.

**M6. The 2:1 counter (51.5–55 s).** (a) It reads "trục khuỷu: 0,7 vòng" while the crank pin and needle are exactly at TDC (f53). (b) The two lines use different precision (0,7 against 0,35; 2,4 against 1,20). (c) The box sits on top of the cylinder and piston, and at 55 s it hides the piston.
*Fix:* start the count at 0 with the crank at TDC, so that 0,50 = BDC and 1,00 = TDC. Use 2 decimals on both lines (or count half-turns). Put the box outside the engine silhouette, e.g. bottom-left on the empty paper.

**M7. A half-drawn compression-ratio annotation flashes and vanishes (about 26–28 s).** Faint blue brackets and a "÷" appear to the left of the cylinder at 26–27.5 s. They never resolve into a readable statement, and they are gone by 29 s. The tall bracket also spans the cylinder while the piston is already near TDC, so it does not mark any real volume. It looks like a glitch, and the narration's "khoảng chín lần" is never shown.
*Fix:* either remove it, or show it properly. Draw a bracket for the full volume at BDC (frozen when the compression stroke starts) and a small bracket for the clearance volume at TDC, with "≈ 9 : 1", held for at least 1.5 s. Otherwise drop it.

**M8. "~2500 °C" appears at the wrong moment (about 35–38 s).** The peak-temperature label first appears around 35 s, about 120° ATDC, and stays through 36.5 s, when the exhaust valve is already opening (blowdown) and the gas has cooled a lot. Peak temperature happens just after TDC.
*Fix:* show "~2500 °C" (or "đỉnh ~2000–2500 °C") at 31.5–33 s, when the chamber is yellow, and fade it as the gas darkens to red-brown.

## NICE-TO-HAVE

- **Consistency between bike and section.** The Wave's cylinder in the street shot is nearly horizontal and points forward, but the section is vertical. Rotate the section during the 6.5 s morph (or back at 55.5 s), or accept it as a convention. A viewer comparing the two shots may notice.
- **Labels over the drawing:** "xăng + không khí" (17–20 s) sits across the intake port and the leader of "xu páp nạp". "10° trước điểm chết trên" (29–30.5 s) crosses the rod and cylinder base. "≈25 lần/giây" (3–6 s) overlaps the handlebar and fork. Move each onto empty paper.
- **Leader ends:** "xu páp nạp" (17–20 s) and "xu páp xả" (39.5–43 s) end on the spring or rocker tip, so end them on the valve stem or head instead. "thanh truyền" (49 s) ends in empty crankcase beside the rod.
- **Plug top:** the plug terminal ends at the floor of the rocker box. A sectioned plug well, or showing the terminal outside the head outline, would read as more real.
- **Valve cover** is still a thin, unhatched outline.
- **Flame:** it now starts as a kernel at the plug tip (30.3–30.5 s), which is good. Then the whole chamber turns uniform yellow in under a second. One more intermediate frame of a front spreading outward would sell it.
- **Typewriter labels:** at 8 s a lone "x  —" sits at the far left before "xi lanh" types out. It looks like debris, so fade the label in instead of typing it.
- **Ending (56–62 s):** I can't check wheel rotation from stills. Make sure the spokes turn clockwise at a speed that matches the background scroll.

## Verified OK

- **Street:** the bike faces right, and the buildings, tree and lane dashes slide left in both street segments. Rider posture, rear shock, muffler at the rear and the underbone layout all read as a Wave class bike. "≈25 lần/giây" means about 3000 rpm, which is plausible and matches "hàng chục".
- **Crank:** it turns clockwise throughout, and the counterweight is always opposite the pin. The rod/stroke ratio and the piston, rings, pin and skirt are believable. The oil level is now at the web bottom, which is better than before.
- **Piston direction:** down on intake (14–20 s), up on compression (21.5–29 s), down on power (32–37 s), up on exhaust (39.5–44 s). The direction arrows are correct.
- **Valves:** intake open on intake with slight overlap at 13 s, both closed on compression and power ("đóng kín"), and exhaust open on exhaust. Exhaust blowdown before BDC (orange exhaust port at 36.5 s) is a good, realistic touch. Intake closes late, about 45° ABDC at 55 s, which is also realistic.
- **Spark:** the plug is in the centre and the spark comes before TDC. At 30.3 s the pin is just left of top with clockwise rotation, which agrees with the "10° trước điểm chết trên" label. The flame grows from the plug tip.
- **Force arrows** are now inside the gas, push on the crown and point down, and the stray "lực đẩy" label is gone. Only their magnitude over time is wrong (M2).
- **Gas colours:** blue, then yellow, then orange, then red-brown, then grey, at the right times.
- **Narration claims:** the 4 strokes, about 9:1 compression, spark just before TDC, "cháy bùng" (correctly not "detonation"), the flywheel carrying the other 3 strokes, cam at half crank speed, and "lặp lại hàng chục lần mỗi giây". All are correct for a Wave-class engine. The cam/crank sprocket sizes are now about 2:1.

---

# Round 3 re-check of M1–M8 (frames in rv2/fix/, sheet-26-55.png)

| # | Verdict | What I saw |
|---|---|---|
| M1 cam chain | **PASS** | The chain is gone from the section. The "nhìn bên hông" inset shows a cam sprocket about 2× the crank sprocket (about 16 against 8 teeth), a chain on the outside tangents, and both turning the same way. |
| M2 pressure arrows | **PASS** (note) | Arrows are fattest at TDC to about 40° ATDC (31.4, 32.2 s), then thinner and fainter (34 s, 46.4 s). None after blowdown (47 s). *Note:* the arrows still get *longer* as the gas column grows (34 s), so a viewer who reads length as force sees growth. Optional: cap the length, or shorten it as the thickness falls. |
| M3 bugi leader | **PASS** (note) | It now ends on the plug insulator (29.6 s). *Note:* the line crosses the exhaust rocker arm and spring on the way. Routing it above the rocker would be cleaner. |
| M4 cam lobes | **PASS** (note) | Every frame checked agrees. 19 s: the blue nose is at about 11 o'clock under the intake follower, intake open, grey nose down. 41 s and 52 s: the grey nose is at about 1 o'clock under the exhaust follower, exhaust open, blue nose down. 31.4, 45.8 and 46.4 s: both noses are away from their followers, both valves closed. 47 s: the grey nose arrives at the exhaust follower just as blowdown starts (red exhaust port). 54.5 s: grey at about 2 o'clock with the exhaust open, blue coming round at about 7. The cam turns clockwise at roughly crank/2. *Notes:* (a) at 34 and 46.4 s the grey (exhaust) nose sits right under the *intake* rocker. It's correct because the lobes are in different planes, but it is easy to misread. A slightly thinner or more transparent rear lobe would help. (b) At 19 s the exhaust follower appears to rest on the flank of the blue intake lobe, above the base-circle radius. Keep each follower on its own lobe's base circle. (c) The lobes are still egg-shaped blobs rather than a base circle with a clear nose. That is acceptable. |
| M5 crank push | **PASS** (leftover) | One slowed-down power stroke. At 45.8 s (about 37° ATDC) a red arrow runs down the rod onto the pin, plus a turning arrow at the pin pointing correctly down and right for clockwise rotation. At 46.4 s (about 90° ATDC) the turning arrow points straight down, which is correct, and both fade. There are no arrows outside the power stroke. *Leftover:* the "thẳng → quay" label still covers the intake port, intake valve and part of the head for the whole beat (45.5–49 s). Move it to an empty corner. The "thanh truyền" leader at 47 s ends on the crank disc, not the rod. |
| M6 counters | **PASS** | They show 2 decimals on both lines, in the inset, clear of the engine. They run steadily at 0.41 → 1.08 → 1.77 → 2.48 and are always exactly 2:1. Extrapolating back, they start at a TDC (the exhaust-to-intake one). They agree with the section: at 0.41 intake/blue, at 1.08 firing TDC/orange, at 1.77 exhaust/grey, at 2.48 intake. At 1.77 the inset crank mark is at about 9 o'clock, matching the section crank pin, and the cam mark is at about 10:40 (0.89 turns). |
| M7 "≈ 9 : 1" | **PASS** | There are two brackets, from about 27.5 to 29.0 s. The tall bracket ends about one stroke below the TDC crown (it matches the BDC crown position). The small one marks the clearance volume. The label is readable and stays until just before the spark beat. |
| M8 "~2500 °C" | **PASS** | It appears at about 32 s, right after the slam, while the chamber is yellow and orange. It fades by about 34 s as the gas darkens, and it is gone before blowdown. |

**Newly broken:** nothing serious. Minor items: the label covering the head in the crank beat (above), and two leader-line ends (bugi crossing the rocker; "thanh truyền" at 47 s).
