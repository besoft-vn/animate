# REVIEW 3: Máy gặt đập liên hợp, bagging version (renders/final.mp4, 189 s)

Independent round-3 review. Sources:
- gd5/ frames every 1.5 s and sheet0–3;
- extra full-res frames and crops in scratchpad `rv1/`: `A_hook.png`, `B_bag.png`, `C_rev.png`, `D_crop.png`, `E_drop.png`, `J.png`, `G0/G1.png`, `H.png`, `K.png`;
- voice.json, script.json, srt, facebook.md, house rules.

VERDICT: FIX

## Owner requests: status
1. **Bagging type, no ghe/tank/pipe.** Met in every frame. I found no boat, boatman, unloading auger or 1-tonne tank in any sheet, including hook 0–9.2 s, lift/unload 115–130 s, sink, track, real and reveal. The lift scene calls the box "phễu" with "≈ 300 kg". Sacks lie in rows on the stubble in pour, real, reveal and card. The voice, srt and facebook.md never mention ghe or bồn. The only "tank" left is in code identifiers and comments, which a viewer never sees.
2. **Ending.** Met. Voice: "Đây chính là máy gặt đập liên hợp…". "Đây là…" is on screen at 177.5 s. The name fades in at ≈ 178.0 s, which is the word "máy" (177.98). The card runs 183.1–189 s (≈ 5.9 s, ≥ 4 ✓). "bạn vừa làm" and "Hoá ra" appear nowhere: not on screen, not in the voice, srt or post.
3. **"Người cho ra người" and refined models.** Mostly met. The machine, cab/canopy, header, tracks, kid and safety worker read well. The **bagging worker** still clips and breaks when he bends, the dropped sack passes through the railing, and the farmers' faces read as masks. These are M1–M4.

## MUST

**M1. The red lever grip sticks out through the bagging worker's back.** Times: 5.9–7.6 s (hook "pour") and 127.3–129.1 s (unload, on "buộc"/"thả"). See `D_crop.png`, `J.png` 127.4/127.8/128.2.
- What's wrong: the red cylinder at the end of the bagging lever (`models.js` l.600, `knobRed` at `[-0.33,0.13,0]` in the lever group) comes out of his shoulder blade. It happens whenever he bends over the outlets in tie/push mode. It's bright red on a light-blue shirt, so it's the most visible defect in the video, and it's in the hook.
- Fix (any one):
  - (a) Mirror the lever so that after the switch to slot 1 the grip points away from the worker, toward the rail side (+x / away from `wk` x), not toward him.
  - (b) Move the worker's tie/push stance (`MC.bag.wk`) ≈ 0.15–0.2 m further from the lever pivot.
  - (c) Return the lever to the neutral, upright pose once `wk.mode` leaves 'lever'.

  Re-snapshot 6.5, 127.6, 128.2 and 128.8 s.

**M2. The bagging worker's pose breaks at the hip and clips into the machine when he bends.** Times: 5.9–7.6 s and 127.3–129.2 s.
- What's wrong:
  - The torso folds almost horizontal, with a jack-knife at the hips.
  - A light-blue lump of the shirt/torso mesh pokes out under the dark trousers at the seat (127.4, 127.8, 129.0).
  - His back/left side sinks into the white body wall at the left.
  - From behind it reads as a squatting doll, not a man tying a sack. The owner explicitly asked for realistic people.
- Fix:
  - Cap the hip flexion at ≈ 40–45° and take the rest of the reach from the knees (a slight squat) and the shoulders.
  - Add a belt/pelvis piece, or extend the trouser waist, so the torso–pants seam can't open.
  - Keep the torso ≥ 0.1 m off the body wall by shifting the IK root along +x when bending.
  - The hands should end at the sack mouth (just under the ring), not at knee height (128.2: hand at knee).

**M3. The dropped sack passes through the yellow railing and lands in the Reels overlay zone.** Times: 128.6–129.6 s. See `E_drop.png`.
- What's wrong:
  - The falling sack is a straight lerp from `p0` (x = `sx` 0.98) to `p1` (x + `land` 1.32). The platform railing sits at x ≈ 1.24, so at 128.7–128.8 the sack is drawn **through the rail bars**.
  - It then lands at ≈ (900, 1540–1600) px in the full frame, below y 1500 and near the right-hand button column. "thả xuống ruộng", the key action of the line, happens in the area the house rules reserve for background.
- Fix:
  - Leave a gap/gate in the rail where the sack is pushed out (real bagging platforms have an open drop edge), or arc the path over the top rail (y above rail top until x > 1.3).
  - Move the land point and/or the unload camera so the sack hits the ground at y ≤ 1450 and x ≤ 900.
  - Re-check that the label "thả xuống ruộng" leader ends on the sack, not on the rail post.

**M4. The farmers' faces read as black sunglasses/masks.** Times: 2.45–4.2 s. See `H.png`.
- What's wrong: under each nón a solid black hair band runs right across the eye line, so the eyes merge into it. At phone size all three look like they wear wrap-around shades. This is the first people shot, and the owner asked for "người cho ra người".
- Fix: keep the hair at the back and sides only, or raise its lower edge above the brows. Leave skin between the brim and the eyes, and put the eyes/brows on skin (as on the kid and the bagging worker, who read fine).

**M5. facebook.md is over length.** `len()` of the whole post, including the hashtag line, is **409**. `channel/DAILY.md` §74 says "tối đa 400 ký tự, tính cả dòng hashtag".
- Fix: trim ≥ 10 characters. For example, change "(người đứng sàn đổi bao, buộc rồi thả xuống ruộng)" to "(người đứng sàn đổi bao)". That saves ≈ 28.
- Keep: the 5 hashtags (OK, diacritic-free, includes #Animation), no ghe/tank, no "bạn vừa làm".

## SHOULD

- **S1. The lever action is ahead of "gạt".** Times: 125.6–126.6 s.
  - Grain already flows into the second ring at ≈ 125.9 s, and the worker's hand has left the lever by 126.0. The "cần gạt" label appears ≈ 126.4 s, after the action, so the viewer sees the label on a lever nobody is touching.
  - Word times in voice.json are estimates (`est:true`), but the order is still visibly off.
  - Fix: shift `T.flip` +0.3–0.4 s so the throw happens on "gạt" (126.16–126.4). Make the lever rotation larger (≈ 60°) so the throw reads, and fade the label in at the start of the throw.
- **S2. "buộc" is not visible.** Times: 127.4–128.1 s. The sack mouth being tied is hidden behind the worker's body. There's no visible string/pinch and no label. Either lift the camera a little / swing it toward +z for that second so the pinched mouth shows, or give the tie a small light-coloured string loop.
- **S3. The "hai cửa" leader is on the wrong part.** Times: 122–125.6 s. The leader ends on the side of the divider box, not on the two outlet rings. Point it between the two rings, or use two short leaders.
- **S4. The hook voice and picture don't match for the first beat.** Times: 0.8–2.45 s. The voice says "Một công lúa, bốn người cắt bằng tay…" while the screen shows the machine and "Cỗ máy gì đây?". The farmers appear only at 2.45 s, mid-sentence. This is acceptable as a cold-open hook. Cleaner: start the farm shot on "bốn người" (≈ 1.4 s), or hold the machine and start the farm shot no later than the word "người".
- **S5. The belt scene reads as spaghetti.** Times: 150.4–161.5 s. See `K.png`.
  - Long straight belts cross the whole frame, including one from the bottom-left reel pulley straight into the camera.
  - The "bơm dầu" leader ends on a pulley, not on a pump body.
  - Fix: shorten or route the belts along the body side wall; draw a small pump block at the hydraulic drive and point the label at it.
- **S6. The reel model is a bare frame.** Times: 42.8–51 s. Side view. A background coconut tree lines up right on top of the reel frame at 46 s and looks attached. Nudge the camera or tree.

## NICE

- **N1.** "4 người · 1 ngày", but only 3 farmers are visible (2.45–4.2 s). Add a 4th in the back row.
- **N2.** The card background rect starts at x = 104 (text at 140 is fine). Use x ≥ 120 for neatness.
- **N3.** Code comments still say "tank" (`models.js` l.536/542, `gd-time.js` ORDER). Rename them to hopper so future edits don't reintroduce a tank.

## Passed checks
- Reveal: "Đây là…" lands at ≈ 177.3 s. The name appears on "máy". The cắt/đập/làm sạch labels appear in voice order, and đập/làm sạch now sit on the threshing body, not the cab. The card is 5.9 s.
- House rules elsewhere:
  - one title (64 px) + one subtitle per scene;
  - ≤ 2 labels on screen at once in unload, ≤ 3 elsewhere;
  - text inside x 120–888, y 288–1248;
  - ≈ on the estimates ("≈ 15 phút", "≈ 300 kg", "≈ 70 mã lực", "≈ 34");
  - "minh hoạ"/"chậm lại"/"tốc độ thật" pills present;
  - no logos or brands.
- Voice/visual sync elsewhere is good. Each line's scene matches its content: drum speed shown on the number, sink/track/engine/belts/safe ✕→✓, real speed.
