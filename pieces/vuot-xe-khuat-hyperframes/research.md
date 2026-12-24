# Research notes: "Vượt xe ở chỗ khuất"

Sources first, then the numbers the film uses and how each one was got. Values marked [E] are my estimates or
illustration values, not from a source. On screen every such number has "≈" and the scene carries the "minh hoạ" pill.

## 1. Law: where overtaking is forbidden

**Luật Trật tự, an toàn giao thông đường bộ 2024, số 36/2024/QH15, Điều 14** ("Vượt xe và nhường đường cho xe xin vượt").
Text read from Công báo số 977 + 978, 24-8-2024 (PDF: https://songoaivu.hatinh.gov.vn/imagess/seoworld/36-2024-qh15.pdf;
thuvienphapluat.vn returned 403 to the fetcher).
- Khoản 3: you may overtake only "khi không có chướng ngại vật phía trước, không có xe chạy ngược chiều trong đoạn đường định vượt,
  xe chạy trước không có tín hiệu vượt xe khác, đã có tín hiệu rẽ phải và tránh về bên phải".
- Khoản 5: the overtaking vehicle must signal with flashing headlights or the horn, use its direction indicator, and keep a safe
  distance to the vehicles ahead and behind for the whole overtake. In towns from 22:00 to 05:00, lights only.
- Khoản 6: overtaking is forbidden (a) when khoản 3 is not met; (b) "Trên cầu hẹp có một làn đường"; (c) "Đường cong có tầm nhìn bị
  hạn chế"; (d) "Trên đường hai chiều tại khu vực đỉnh dốc có tầm nhìn bị hạn chế"; (đ) at intersections and level crossings;
  (e) in unsafe weather or road conditions; (g) when meeting priority vehicles; (h)(i) at pedestrian crossings and when pedestrians
  or wheelchairs are crossing; (k) in tunnels.
→ Film: scene 3 shows (c), scene 4 shows (d) (a two-lane bridge, so it is the crest rule, not the narrow-bridge rule (b)),
  and scenes 5–6 show khoản 3 + khoản 5 (horn, indicator, mirror, no oncoming vehicle in the section). End card: "Luật TTATGTĐB 2024, Điều 14".

**Speed limits outside built-up areas: Thông tư 38/2024/TT-BGTVT** (secondary sources: luatvietnam.vn, baoquocte.vn).
On a two-way road with one lane each way: cars ≤ 28 seats and trucks ≤ 3,5 t: 80 km/h; xe mô tô: 60 km/h; xe gắn máy (≤ 50 cc): 40 km/h.
→ The film's speeds stay below these: truck 40 / 30 km/h (loaded, climbing), rider 40→50 km/h (58 km/h in the correct overtake),
  cars 50–55 km/h. All of them are illustration values.

## 2. Road markings and signs: QCVN 41:2024/BGTVT (Thông tư 51/2024/TT-BGTVT, in force 1-1-2025)
- Vạch 1.1: single broken yellow centre line, separating the two directions; vehicles may cross it to overtake.
- Vạch 1.2: single solid yellow centre line; vehicles must not cross or straddle it. It is used where overtaking is unsafe (curves, crests).
- Edge lines: solid white.
- P.125 "Cấm vượt" (red ring, a red car beside a black car), DP.133 "Hết cấm vượt" (grey cars, black diagonal bar),
  W.201a "Chỗ ngoặt nguy hiểm vòng bên trái" (yellow triangle, red border).
  The pictograms are drawn in simplified form. I did not check them against the official sheet online.
- Dash and gap lengths of vạch 1.1 are [E]: 3 m dash, 6 m gap. The QCVN lengths depend on the design speed.
- A draft QCVN 41:2026/BXD exists. The film follows the 2024 edition.
- Guide posts (cọc tiêu) on the outside of the curve: white with a red top band, every 5 m [E spacing].

## 3. Sight distance (TCVN 4054:2005 "Đường ô tô – Yêu cầu thiết kế", Bảng 10, via atld.vn)
| design speed | S1 (stopping, one car) | S2 (two cars meeting) | Sxv (overtaking) |
|---|---|---|---|
| 40 km/h | 40 m | 80 m | 200 m |
| 60 km/h | 75 m | 150 m | 350 m |
| 80 km/h | 100 m | 200 m | 550 m |
The design eye height is 1,00 m. Crest vertical-curve minimum radii at 40 km/h are 700 m (limit) and 1 000 m (normal).
→ Scene 6: "Cần thấy ≈ 350 m" = Sxv at 60 km/h, the speed of the overtake, and is shown as a green strip 350 m long in the oncoming lane.
→ For comparison: "two vehicles meeting" needs S2 = 80 m at 40 km/h and 150 m at 60 km/h. The ≈ 55–65 m the rider sees in scenes 2–4 is less than that.

## 4. Numbers the film computes (vx-time.js, same clock as picture and sound)
**Curve (scenes 1–3).** Left curve, R = 60 m, two lanes of 3,5 m. A cut hillside inside the curve (foot at r = 53 m from the centre)
and the truck (5,9 × 1,95 m) block the view. Visibility is a 2D line-of-sight test against the hill circle and the truck box,
from the rider's eye.
- From his lane, 6 m behind the truck at w = 12 s: he sees the oncoming lane **≈ 59 m** ahead (SIGHT2) → on screen "≈ 60 m".
- After he pulls out, the car first becomes visible at a gap of **55,7 m** (VIS1), **2,23 s** before contact → "còn ≈ 55 m",
  "chỉ ≈ 2 giây để tránh".
- Closing speed: the rider is at 44–50 km/h and the car at 50 km/h → **50 + 50 = 100 km/h ≈ 27,8 m/s** → "100 km/h · ≈ 28 m mỗi giây".
- Why 2 s is not enough [E]: with a reaction time ≈ 1 s, each vehicle covers ≈ 14 m before braking even starts. Braking from
  50 km/h at ≈ 6,5–7 m/s² then takes another ≈ 14–15 m each. That adds up to ≈ 57 m needed against ≈ 55 m available.
  In the film both vehicles brake (bike 6,5 m/s², car 7 m/s²) and still touch. The picture freezes at contact.
**Bridge (scene 4).** River bridge on a 2-lane road. Ramps are +6 %, the crest is a vertical curve with Rv = 300 m (L = 36 m), the crest
is 5,0 m above the plain, and the deck spans |u| < 26 m. **Rv = 300 m is [E]**, sharper than TCVN's new-road minimum. It stands for
an older humped bridge. Sight test: a line from the eye (1,52 m) to a car roof (1,30 m) must stay above the road.
- While climbing, the rider sees an oncoming car roof only **≈ 63–64 m** ahead (SIGHTB) → "≈ 65 m". The textbook S > L formula with
  h1 1,5 / h2 1,3 / A 0,12 gives the same ≈ 65 m.
- The car comes over the crest at 50 km/h and is first visible to the rider at a gap of **64 m** (VIS2) while he is already
  in the oncoming lane. He reacts in ≈ 1 s: brakes at 6,5 m/s² and swerves back behind the truck. The car brakes at 6 m/s² and edges right.
  The lateral clearance when they are abreast is ≈ 2,6 m. A near miss, not a crash.
**Correct overtake (scenes 5–6).** The rider keeps ≈ 20 m behind the truck (GAP3 23,9 m between centres) through the solid line,
waits for the oncoming car (55 km/h) to pass, closes to ≈ 9 m once the line is dashed, then signals, checks the mirror, gives two horn beeps,
pulls out at 61,7 s and accelerates (1,5 m/s², max 58 km/h). He returns when his rear is ≥ 8 m ahead of the truck's front (69,9 s).
- "≈ 20 m": distance to keep [E]. Several secondary sources cite 35 m at 60 km/h for cars (TT 38/2024 safe-distance table, scope not verified).
  For a motorbike at 40 km/h, 20 m ≈ 1,8 s.

## 5. Vehicles (per-model reference notes)
- **Small truck (xe tải nhỏ, thùng mui bạt).** Built from the Isuzu QKR-H class: 5 915 × 1 860 × 2 240 mm (cab), wheelbase 3 360 mm
  (bonbanh.com), tarp body inside ≈ 4 380 × 1 860 × 1 900 mm (chotot listings), tyres 7.00-15 (Ø ≈ 0,72 m),
  dual rear wheels, cab-over, two-arm mirrors with a wide-angle lower glass. Modelled: white cab with tinted glass, grille band,
  corner headlights + indicators, bumper, steps, door seams, handles, driver at the left-hand wheel, chassis rails, fuel tank, battery box,
  spare wheel, side under-run rails, blue drop-side body with posts, blue-grey tarp over the frame with seams and tie-down ropes,
  rear lights, red/white under-run bar, mud flaps, blank yellow plate. No logo.
- **Car (ô tô con).** Built from the Toyota Vios class (VN): 4 425 × 1 730 × 1 475 mm, wheelbase 2 550 mm, tyres 185/60 R15 (Ø ≈ 0,60 m).
  Modelled: extruded side profile with wheel arches, dark glass greenhouse, roof, A/B/C pillars, belt moulding, door seams, handles,
  mirrors, swept headlights, grille, intake, fog lamps, tail lights, alloy 5-spoke wheels (blurred above ≈ 25° per frame), blank plates. No logo.
- **Motorbike + rider.** Underbone ≈ 110 cc class (Wave α size, wheelbase 1,23 m), from the channel's earlier 3D films:
  spoked/alloy wheels, front mudguard, headlight, front/rear indicators (blink at 1,5 Hz), tail/brake light, mirrors, footrests.
  Rider in an orange jacket with an orange half-face helmet and visor, hands on the grips, feet on the pegs. The rider leans in lane changes.
- **Roads.** Lanes 2 × 3,5 m, earth/gravel shoulders 1,1 m, white edge lines, yellow centre line (solid on the curve and the bridge,
  dashed on the straights), asphalt with wheel-track polish. The curve has a laterite cut slope with grass on top and trees. The bridge has
  embankments with grass slopes, a W-beam guard rail on the ramps, a concrete deck with fascia, curbs and a two-rail concrete parapet,
  piers and abutments, a river with banks, rice paddies, roadside houses and trees.

## 6. Sound
All effects are ElevenLabs text-to-sound (eleven_text_to_sound_v3, 9 generations): motorbike cruise loop and rev,
small diesel truck loop, car pass-by, car horn, tyre skid, car–motorbike crash, motorbike horn, indicator relay ticks.
Only the soft music bed (pad, bass, plucks) is synthesized. The crash file's main impact (0,665 s) is placed on the contact frame.

## 7. Uncertainties
- The P.125 / DP.133 / W.201a pictograms are simplified, and their exact proportions were not checked against the QCVN sheet.
- The vạch 1.1 dash length, the guide-post spacing and Rv = 300 m are [E].
- Speeds and distances are illustrative. The sight distances are geometric results of the model, not measurements of a real road.
