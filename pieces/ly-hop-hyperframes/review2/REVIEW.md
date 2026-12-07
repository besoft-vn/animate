# Review 2: "Ly hợp (côn) hoạt động thế nào?" (final.mp4)

I judged this from the frames only. Coordinates are in the 540 px frames unless they are marked @1080.

## Review 1 items

| # | Item | Verdict | Notes |
|---|---|---|---|
| 1 | Pedal looked like a gear lever | FIXED | There is a real pedal inside a "khoang lái" box behind a firewall. "Xi lanh chính" is labelled at 4.0 s. |
| 2 | "Hộp số" label collided with the pedal leader | FIXED | "Hộp số" now sits on the gearbox body. Nothing crosses it. |
| 3 | "Trục sơ cấp" covered the bearing; long "Càng cắt" leader | FIXED | At 7.6 s "Trục sơ cấp" points past the gearbox wall. "Bi tì" and "Càng cắt" have short leaders. |
| 4 | "Lò xo đĩa" pointed at the wrong part | FIXED | The leader ends on the slanted spring strip. |
| 5 | "Vỏ ly hợp" meant two different things | FIXED | The inner part is now "Nắp ly hợp". The bell housing is "Ly hợp trong vỏ này". |
| 6 | Fork did not visibly touch the bearing | FIXED | A sleeve is drawn where the fork tip meets it. Yellow arrows sit on the bearing and on the sleeve (22 s). |
| 7 | Retract arrow sat on the cover | FIXED | The arrow is on the pressure plate and points away from the flywheel (25 s). |
| 8 | Pedal inset covered the main drawing | FIXED | The inset is top-right and covers only the bell-housing wall. Torque dots no longer pass under it. |
| 9 | Blue used outside hydraulics | FIXED | The engine square, cylinder walls, "Đĩa ma sát dừng dần", the "BƯỚC 2" kicker and the slowing-shaft icon are now neutral. |
| 10 | Gear change was only text | FIXED | The gap opens, the input shaft drops from 1.880 to 1.020 rpm, the gears swap to "Số 2 1,904 : 1" and the engine rpm comes down to match. One new problem is listed below (MUST-FIX 1). |
| 11 | "Không có ly hợp?" had no description; car kept rolling; card too big | FIXED | There is now a description line, the car stands still, the gauge goes from 700 to 0 with "chết máy", and the card ends at y 403. One new problem is listed below (MUST-FIX 2). |
| 12 | Stat captions too small | FIXED | They are about 22–24 px @1080 (grey, low contrast but legible). |
| 13 | Empty lower half in zoomed shots | FIXED | The lower half is darkened. It is still empty space but no longer distracting. |
| 14 | Torque path skipped the pressure plate; leaders met at one point | FIXED | The pressure plate and cover are tinted orange. The "Bánh đà" and "Đĩa ma sát" leaders end on separate parts. |
| 15 | Small detail fixes | PARTLY FIXED | "Bàn đạp côn" now ends at about x 768 @1080, which is fine. The "Then hoa" leader ends on the splines. But the "Then hoa / 21 răng" box (12.2 s, about 318–395, 588–622) still clips the lower-right edge of the facing ring. |
| 16 | Text could be clearer | FIXED | The card says "bánh xe ghìm máy về 0 → máy tắt". The ratio label says "× vi sai ≈4,31", and the numbers check out: 1.000 rpm gives about 7 km/h in 1st, and 1.150 rpm gives about 16 km/h in 2nd. The tag now reads "quay chậm". |

## New MUST-FIX

1. **46.0–46.6 s: during "nhả côn" the torque arrow points backwards and nothing shows slip.**
   - What happens:
     - The "nhả côn" chip lights at about 46.0 s, but the "hở" gap stays open until about 46.5 s.
     - Meanwhile the arrow between the gear and the clutch points left (◀), toward the clutch. It is grey at 45.6 s and turns orange at 46.2 s.
     - At 46.6 s both arrows point into the clutch (▶ ◀).
     - Orange means torque, so viewers read this as the wheels driving the engine. The engine is at 1.250 rpm, above the shaft's 1.020, so the torque really flows engine → wheel.
     - Unlike Bước 3, nothing shows the slip.
   - **Fix:**
     - Start closing the gap the moment "nhả côn" lights.
     - Keep every orange arrow pointing engine → wheel. Hide the arrow between the clutch and the gear while the clutch is open, or keep it grey and pointing right.
     - Show slip as in Bước 3: a short orange glow on the disc, or a small "trượt" pill. Then switch to "bám chặt" once the rpm values match at about 46.8 s.

2. **38.5–40.6 s: "Không có ly hợp?" still shows a clutch disc, with a "hở" gap.**
   - The title says there is no clutch. Yet the drawing shows the brown clutch disc between the engine and the gears, and at 38.5 s a labelled gap that then closes.
   - Viewers will see a clutch in the "no clutch" scene. It reads as "dropping the clutch" rather than "no clutch".
   - **Fix:** For this beat, replace the disc with a plain grey solid coupling (a shaft or bolted flange, with no gap and no "hở" label). Or grey the disc out with a strike-through and a short label "nối cứng". Bring the disc back when "Xe lăn bánh êm" starts.

## NICE-TO-HAVE

3. **42.6–44.6 s: the key payoff pill "không chết máy · không giật" is legible for only about 1.2 s (43.1–44.3 s).** It also overlaps the bottom of the engine flywheel. Hold it 0.5–1 s longer and move it about 20 px lower, clear of the engine circle.

4. **44.6–48 s: the "cắt côn" chip overlaps the engine flywheel's bottom arc.** The chip row is at y 575–600 and the engine circle reaches about y 600. Drop the chip row about 15 px, or shrink the engine drawing slightly.

5. **Colour discipline (minor):**
   - Yellow (reserved for force) is also used for:
     - the "Khe hở phóng đại" and "Điểm tựa" labels and the dashed gap boxes (25–27 s);
     - the dashed "hở" box;
     - the "Số 1 / Số 2" ratio text and its leader;
     - the "đổi số" chip.
   - Orange is used for the subtitle "để xe lăn bánh, đổi số không chết máy" and for the kickers.
   - **Fix:** use white or neutral for labels that are not force or torque. If "hở" is meant to be readable, it also needs more contrast; it is dim olive at about 24 px @1080.

6. **19–20.5 s: the "Đĩa ép" label sits on the crankshaft hub.** Its leader runs about 230 px diagonally across the flywheel and the torque dots. Use a shorter leader, or place the label in the darker lower area nearer the plate.

7. **32.5–35.5 s: the "ma sát → nóng" label sits on top of the hatched flywheel block (x 55–100).** It has a dark chip, so it stays readable. It would be cleaner just right of the flywheel.

8. **22.0 s: the light-blue "→" under the slave cylinder can be misread as fluid flowing right.** The fluid actually flows left into the cylinder. If the arrow means "piston/pushrod moves", make it white or yellow and put it on the pushrod.

9. **16.0 s: "Bánh đà 141 N·m" appears while the engine shows 700 rpm.** 141 N·m is the 1NZ-FE peak (around 4.200 rpm). Write "tối đa 141 N·m".

10. **7–13 s: the "quay chậm" tag on the static cutaway and exploded view adds nothing**, because nothing rotates there. You could drop it for this scene.

11. **37.0 s: the "BÁM CHẶT" pill sits on the bell-housing top line.** Lift it about 6 px.

12. **38–52 s: the car and road are entirely below the safe area (y about 1300–1800 @1080).** On TikTok or Reels, captions and UI will cover the car. This is acceptable because the speed readout carries the same information in the safe area. You could raise the car about 60 px if the layout allows.

## Checks that passed

- **Motion direction:** pedal down → the slave pushrod moves right → the fork's lower end moves right, so its tip moves left → the bearing pushes the diaphragm fingers toward the engine → the rim swings away around "Điểm tựa" → the pressure plate retracts. This is correct at 22–27 s. The release reverses it (31–35.5 s).
- **The car** faces right and the scenery scrolls left. The "Bánh xe" leader goes to the front wheel, which is correct for the front-drive Vios. The car stands still during "Không có ly hợp?" and gives a small lurch at the stall.
- **Text safe area:** checked @1080. The label edges ("Xi lanh con", "Đĩa ép", "Hộp số", "Bàn đạp côn") start at x 120 or later and end by x 780 below y 840. No text is above y 288.
- **Vietnamese spelling:** no errors found. "Vios 1.5" uses a dot, but that is the model name, so it is acceptable.
- **The ending explains the purpose clearly:**
  - "Không có ly hợp?" shows the stall ("chết máy", gauge 700 → 0).
  - "Xe lăn bánh êm" shows the car moving off: 0 → about 7 km/h, rpm matched at 1.000.
  - "Đổi số" shows a gear change without stalling.
  - The final card sums it up: "Ly hợp: nối – cắt – nối êm / để xe lăn bánh, đổi số không chết máy".

## Overall verdict: FIX FIRST

Every review-1 item is resolved except one small leftover in item 15. The two must-fix items are both in the new ending and both are quick:
- the reversed orange torque arrow and the late gap closing during "nhả côn" (46.0–46.6 s);
- the clutch disc drawn in the "no clutch" scene (38.5–40.6 s).

After those, it is ready to ship.
