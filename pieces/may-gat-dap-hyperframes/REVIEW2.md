# REVIEW 2: Máy gặt đập liên hợp (renders/final.mp4, 189 s)

Independent round-2 review. Sources: gd2/ frames every 1.5 s and contact sheets, extra full-res frames and strips (scratchpad rv2/), voice.json word timings, README, REVIEW1.md, house rules.

## Verdict: **FIX (one scene, splice only, no full re-render)**

Nine of the ten round-1 MUSTs are fixed. M9 (reveal labels) is not: the "đập" and "làm sạch" labels, and now their glows too, sit on the **cab**. A partial fix is possible: re-capture only the reveal scene (177.17–184.15 s, ≈ 210 frames) with `snapshot --at` and splice it in, the same way axial was done. Both ends of the reveal are dip-to-dark minima (Y≈44 at 177.17 and 184.13), so the seams will not show. The card (184.15–189) can stay as it is, because a cut at a dip is fine.

### Technical checks
- ebur128: **−15.0 LUFS** integrated, LRA 1.4 LU. Same as round 1.
- silencedetect n=−40 dB d=1: **no silence**.
- stillcheck: **PASS** (0 segments > 1.5 s).
- Duration 189.000 s, 5670 frames at 30 fps. Audio is untouched by the splice.
- **Splice seams at 82.9 and 91.0 s: clean.** Both seams fall at the darkest frame of the scene dip transitions (Y 45.8 at 82.87 and 41.1 at 91.0). There's no luma or chroma jump on either side: per-frame U/V is steady before and after. Motion inside the spliced axial scene is continuous (frame-diff ≈ 1.6–2.5 all the way through, with no frozen run). Label timing in the spliced part matches the voice: "rơm ra sau" appears around the word "rơm" at 89.66. No A/V desync.
- Name gate: the "Hoá ra đó là…" title fades out at 178.7–179.0 s, the frame is blank for about one frame, and "MÁY GẶT ĐẬP LIÊN HỢP" fades in from ≈ 179.1 s (word "máy" at 179.03). No earlier text, subtitle or speech gives the name. ✓
- End card text is on screen 184.2–189 s (4.8 s). ✓

---

## Round-1 MUST status

| # | Item | Status | Evidence |
|---|---|---|---|
| M1 | Cutaway floating over field (71–122 s) | **Fixed** | Dark-grey floor, back wall and orange cut edges are visible in drum, knock, axial, mix, sieve, fan, return and lift. Grain lands on the pan (73.0, 84.5, 93.5 s). The ghost skin reads clearly. Wind arrows show only in fan and return. In lift (117–121 s) the arrows are gone. The lower frame is mostly housing or floor. Below about y 1400 some stubble still shows in sieve and fan, which is acceptable. |
| M2 | Axial drum length | **Fixed** | 84.5 and 86.5 s: the whole drum is in frame, both ends are visible, the feeder inlet is at the left, and the dimension line has both end dots on screen. "lúa vào" and "rơm ra sau" are timed to the words. |
| M3 | Lift tank slab | **Fixed** | 117–121.5 s: the ghost tank has edges, the grain mound rises inside it, and the elevator with flights is the subject. The drum is hidden. |
| M4 | Scissor mechanism hidden | **Fixed** | 30–37 s: a low close-up behind the bar. Guards and white triangle sections fill y 650–980, the section moves, there are few stalks, and the divider is out of frame. (The leader end-points are a SHOULD, see below.) |
| M5 | Fall problem not visible | **Mostly fixed** | 39–42.5 s: the camera is above and behind the bar, and the red-tinted stalks lean and spread in front of the bar. The ✕ chip appears from ≈ 39.6 s with a leader to a red stalk at 40.6 s. Toppling is mild, and at 41.6 s the leader end lands on a yellow stalk (see SHOULD S-b). A viewer will still read it as "some stalks go wrong". |
| M6 | Reel side view | **Fixed** | 44–50 s: the camera is on the header's side axis with the side panel ghosted. The reel, tines, knife and the stalks being laid on the table are visible in y 550–1350. |
| M7 | Track framing | **Fixed** | 136–144.5 s: a low side camera, and the track spans ≈ 80 % of the width at y 950–1150. The green contact band and the "mặt tiếp đất" label are clear. The 19 kPa hero appears at 143.5 s. The cab is still large at the top right, but it no longer competes with the track. There's no "≈ 2 m" or "nửa mét" visual (it was optional). |
| M8 | Farmers look like sausages | **Fixed** | 2.6–4.1 s: slimmer bent torsos, faces visible under the nón, hands and a sickle. They read as people. Only 3 of the "4 người" are visible (NICE). |
| M9 | Reveal labels on wrong part | **NOT fixed** | See NEW MUST N1. |
| M10 | Safety ✕ consequence, floating key, head under title | **Fixed** | 162.5–164 s: the reel and knife flash red, the red ✕ is at the hand, and the chips say "✕ Đừng thò tay khi máy chạy" and "dao vẫn đang chạy!". 165–167 s: ✓ chip with a 2D key icon beside it, nothing floating in 3D. 167.5–169 s: ✓ "Dừng hẳn mới gỡ" with the parts stopped and grey. The worker's head is at y ≈ 660–800, inside x 120–960. |

---

## NEW MUST

**N1 (= M9 carried over). The reveal's "đập" and "làm sạch" point at the cab (179.4–184.2 s).**
Problem: the reveal camera (`gd-time.js` `cams` → `case 'reveal'`: `L([6.0+0.6u, 7.1+0.9u, -10.0-0.7u])`) sits on the machine's **+x side**, where the cab and tank are (`MC.cab.x0..x1 = 0.28..1.12`). The threshing body is on the −x side (`MC.body.x0..x1 = −1.12..0.18`), so the cab hides it. The two problems:
- The "đập" anchor `L([MC.drum.x, MC.drum.y, 0.4])` projects to the top edge of the cab windshield (≈ 452, 857).
- `glowParts(['sieve','fan'])` draws a yellow glowing slatted block *inside the cab glass* (182.6 s), and the "làm sạch" leader ends there (≈ 480, 950).

On a phone this reads as "the cab threshes and cleans". This is the payoff scene, and the round-1 MUST is still open.

Fix (code level, reveal scene only):
1. Mirror the reveal camera to the body side:
   `case 'reveal': return C(L([-6.0 - 0.6*u, 7.1 + 0.9*u, -10.0 - 0.7*u]), L([-0.35, 1.1, -0.4]), 44);`
   The cab and tank then sit behind the body. The visible side wall at x = −1.12 has the drum and sieve directly behind it.
2. Put the anchors on that wall, not deep inside:
   - "đập": `L([MC.body.x0, MC.drum.y, 0.4])`
   - "làm sạch": `L([MC.body.x0, MC.sieve.y, 0.7])`
   - Keep "cắt" at `L([-0.6, 0.2, -2.35])`.
3. Re-place the chips in `index.html` ~l.274–276 to match the new screen positions. The body will likely be left of centre, so try chips at x≈150 for "đập" (y≈700) and "làm sạch" (y≈980), and move "cắt" to the right (x≈640, y≈1200). Keep all chips inside x 120–888 and y 288–1248, and keep the leaders from crossing.
4. Snapshot 179.6, 180.9 and 182.3 s. Check that each glow sits on the body side wall and that each leader ends inside its glow.
5. Re-capture frames 177.17–184.15 s with `snapshot --at` and splice them in at the dip minima (177.17 / 184.13), as was done for axial. Don't re-encode the audio. The card camera (still +x) is fine after a dip cut. Mirror it too only if you re-capture the card as well.

Cost: about 210 SwiftShader frames, not a 2 h render.

---

## SHOULD (do only if you're already in the code; none needs a full re-render)

- **S-a. Scissor leaders (33–37.5 s).** At 33.0 s the "lưỡi dao" leader ends on a grey guard, not a white section. The "ngón chắn" leader (≈ 34.5–37.5 s) leaves the frame at the top right (x≈1080, y≈760), so its end point is off-screen. Anchor "lưỡi dao" on the moving section's tip, and anchor "ngón chắn" on a guard tip inside x ≤ 900.
- **S-b. Fall leader drifts (41–42.5 s).** The ✕ leader's end stays fixed while the red stalk moves away, so at 41.6 s it points at a yellow stalk. Anchor it to the tracked red stalk's world position each frame. Stronger toppling and some stalks dropping in front of the bar would also make "ngã lung tung" clearer. The table (y 1350–1650) is empty in this scene.
- **S-c. Axial: crossed yellow lines (85.5–90.5 s).** The 1,65 m dimension line and the "lúa vào" leader cross in an X over the drum. Route "lúa vào" from a chip at the lower left (e.g. x≈150, y≈1180) to the inlet end, or draw the dimension line in white or grey.
- **S-d. "≈ 1 tấn" is on screen only ≈ 0.6 s (121.6–122.2 s)** before the lift fade. Start its fade-in at "khoảng" (120.95), or hold the scene cut ≈ 0.3 s.
- **S-e. Reel (44–50 s).** A background palm tree stands exactly on top of the header frame (x≈700), so it looks like it grows out of the machine. Move the camera slightly, or hide the tree in this scene.
- **S-f. Hook (0.8–2.4 s): round-1 S1 still open.** The standing rice in front of the header turns semi-transparent and banded from ≈ 1.0 s (an LOD or CLEAR glitch), and the approach is still gentle.
- **S-g. Delivery file size.** final.mp4 is 628 MB (≈ 26 Mb/s after the crf-16 re-encode). For upload, export a copy at crf 18–20 (or −b:v 12M) with `-c:a copy`, and keep this master.
- Round-1 SHOULDs S2–S7 (subtitle band contrast, pour and unload stream, sink mud, auger and pile, belts spaghetti, real-speed straw at the rear) are unchanged. They're fine to leave.

## NICE
- Farm (2.45–4.2 s): "4 người" but only 3 farmers are on screen, and the sun icon still sits among the hats.
- Safety ✓ "Tắt máy · rút chìa khoá": the operator is still seated in the cab while the key is "pulled". You could hide him or show him climbing down.

## Regressions found
None that matter. The splice is clean, and the inside scenes, labels, sizes and safe areas are all fine. The only new visual problem is that the reveal glow now shows through the cab glass (part of N1).
