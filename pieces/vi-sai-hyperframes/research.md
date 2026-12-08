# Research: "Truyền lực chính và vi sai" · Công nghệ 11 KNTT bài 22 / MĐ20 · reference car Toyota Vios 1NZ-FE, 5MT, FWD

Tags: [V] verified (with URL) · [C] calculated (formula shown) · [E] estimate / typical value, NOT Vios data. Date: 2026-12-08.
Carries over from ../hop-so-tay-hyperframes/research.md and ../ly-hop-hyperframes/research.md: engine torque 141 N·m @ 4 200 rpm [V] (this piece uses **140 N·m** for round numbers, as briefed [E]), gear ratios i1–i5 [V], tyre 185/60R15 [V] (Ø 603 mm, rolling circumference 1.894 m [C]).
Notes are in English; everything in "quotes" or **bold Vietnamese** is meant for the screen.

## 0. Textbook (SGK KNTT) vs. the Vios (read before drawing)
- SGK bài 22 "Hệ thống truyền lực" defines the functions word for word [V] https://loigiaihay.com/giai-bai-22-sgk-cong-nghe-co-khi-11-ket-noi-tri-thuc-a146648.html:
  - "Truyền lực chính: tiếp nhận và biến đổi độ lớn, đổi phương quay mô men chủ động từ hộp số và truyền đến bộ vi sai."
  - "Bộ vi sai: phân chia mô men chủ động đến các bánh xe chủ động, đồng thời cho phép các bánh xe chủ động có thể quay được với các vận tốc khác nhau."
  - Parts listed: "Bánh răng chủ động truyền lực chính", "Bánh răng bị động truyền lực chính", "Bánh răng bán trục", "Bánh răng hành tinh", "Bán trục". "Chi tiết quyết định tỉ số truyền của truyền lực chính là bánh răng chủ động và bánh răng bị động." [V same URL]
- **KNTT calls the spider gears "bánh răng hành tinh"** (not "bánh răng vi sai"). The Cánh diều book lists "Các bánh răng vi sai - Bánh răng bán trục - Trục vi sai - Vỏ vi sai" [V] https://vietjack.com/cong-nghe-11-cd/cau-hoi-1-trang-114-cong-nghe-11-cnck.jsp. → Use the KNTT names on screen, and "Trục vi sai" (Cánh diều) for the cross pin because KNTT gives no name for it.
- The SGK drawing is a **rear-wheel-drive** layout: a bevel final drive that "đổi phương quay" (turns the drive 90°). On the Vios (FWD transaxle) the engine is transverse, so the output shaft is already parallel to the half shafts: **the final drive is a helical spur pair, with no 90° turn**. Suggested small note: "Xe cầu trước: không cần đổi phương 90°".
- On the Vios the final drive and the differential sit **inside the gearbox case** (transaxle), between the gearbox and the two half shafts. Each half shaft has CV joints (khớp đồng tốc) and goes out to a front wheel. Shafts of unequal length are typical for transverse FWD [E].

## 1. Final drive (truyền lực chính)
**Layout on the Vios (FWD):** the drive pinion is cut into the end of the **output shaft (trục thứ cấp)** of the gearbox and meshes with a large **helical ring gear (vành răng / bánh răng bị động)** that is **bolted to the flange of the differential case** (typically 8–10 bolts [E]). Ring-gear axis = half-shaft axis = parallel to the output shaft. See the previous piece §1 [V, search-reported] https://www.slideshare.net/tercelchile/manual-tranaxle.
**RWD (one line only):** a **hypoid bevel** pair: a small pinion on the propeller shaft drives a crown-shaped ring gear, turning the drive 90° from lengthwise to crosswise. The pinion axis sits below the ring-gear centre (hypoid offset), so the propeller shaft can sit lower [E: standard design].
**Job:** a second, fixed speed reduction and torque multiplication after the gearbox. It is always engaged, in every gear.

### Ratio: i0 = 4.312 is now [V] for the same powertrain
- Indonesian **Toyota Yaris 1.5 J/E/S M/T** (NCP91, the same platform and powertrain as Vios NCP93): engine "1 NZ – FE", 5MT 3.545 / 1.904 / 1.310 / 0.969 / 0.815 / R 3.250, **"Final gear ratio 4.312"**, tyre 185/60 R15, front/rear tread 1 470 / 1 460 mm [V] https://spesifikasimobildaihatsu.blogspot.com/2013/03/toyota-yaris-specification.html (a dealer-spec blog, not a Toyota page; the gear ratios match the [V] conceptcarz/arithmophobia values exactly).
- The C-series table gives C50 (Scion xA/xB, Yaris US 1NZ-FE) final drive = "3.722 / 4.312" and C56 (Vios turbo) = 4.312 [V] https://arithmophobia.squarespace.com/information/c-series-ratios. C154 (1NZ-FE sedan, some regions) = 3.526 [V same URL].
- No Toyota page found that says "Vios NCP93 5MT final = 4.312". → **Use 4.312 [V for Yaris NCP91 1NZ-FE 5MT, E for Vios]**. Upgrade from [E] in the previous research. On screen, round it to "×4,3".

### Tooth counts 16 / 69: still [E], but strongly supported
- 69/16 = **4.3125** [C], which matches 4.312 to 3 decimal places. No other small pair is that close (73/17 = 4.294, 82/19 = 4.316) [C].
- Toyota's published C-series finals all fall on tooth ratios with 67 or 69 ring teeth: 3.722 = 67/18, 3.526 = 67/19, 3.941 = 67/17, 4.058 = 69/17, 4.312 = 69/16 [C]. This is a pattern argument, not a source. → **Pinion 16, ring 69 [E, consistent with every C-series final]**. Fine for drawing; don't put the tooth counts on screen as fact.
- Mesh frequency of the final drive at 100 km/h in 5th: 3 794 / 60 × 16 = **1 012 Hz** [C on E].

### Numbers (5th gear, 140 N·m, tyre 185/60R15)
- Tyre: Ø = 15 × 25.4 + 2 × 0.60 × 185 = 381 + 222 = **603 mm**; **rolling circumference = π × 0.603 = 1.894 m** [C] (actual rolling radius ~3% smaller under load [E]; ignored). Vios 1.5E MT on 185/60R15 [V] https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-1.5e-mt-2019-8947 (also the Yaris 1NZ M/T spec above).
- **Wheel rpm at 100 km/h** = 100 000 / 60 / 1.894 = **880 rpm** [C] (= differential case rpm when driving straight).
- Output shaft (final-drive pinion) = 880 × 4.312 = **3 794 rpm** [C]. Engine in 5th = 3 794 × 0.815 = **3 092 rpm** [C] (matches "97 km/h @ 3 000" in the previous piece).
- Torque: gearbox output in 5th = 140 × 0.815 = **114 N·m** [C] → after the final drive = 114.1 × 4.312 = **492 N·m** at the axle (total) [C] → **246 N·m per wheel** (50/50) [C]. With 0.95 drivetrain efficiency [E]: 467 N·m total [C].
- Final drive alone: **speed ÷ 4.3, torque × 4.3** ("3 794 → 880 v/ph", "114 → 492 N·m").
- For comparison, 1st gear: 140 × 3.545 × 4.312 = **2 140 N·m** total [C] (no efficiency).

## 2. Open differential (vi sai)
### Parts (FWD transaxle, Toyota C-series type)
| Part (EN) | On-screen VN | Notes |
|---|---|---|
| Differential case | **Vỏ vi sai** | one-piece cage, turns with the ring gear; carried on 2 taper-roller bearings in the transaxle case [E] |
| Ring gear (final-drive driven gear) | **Vành răng** (SGK: "Bánh răng bị động truyền lực chính") | helical, bolted to the case flange; on FWD it sits off to one side of the case |
| Cross pin (pinion shaft) | **Trục vi sai** | one straight pin through the case, held by a lock pin/bolt [E] |
| 2 spider gears | **Bánh răng hành tinh** (KNTT) | straight bevel, turn freely on the pin; spherical thrust washers behind them [E] |
| 2 side gears | **Bánh răng bán trục** | straight bevel, splined bore takes the half shaft; flat thrust washers behind them (Toyota sets clearance by selective washers [V for E153 transaxle] https://www.manualslib.com/manual/1584608/Toyota-Camry.html?page=2412) |
| Half shafts | **Bán trục** | splined into the side gears, out through oil seals to CV joints and wheels |
- Typical tooth counts: **spider 10, side 14–16 [E]**. Use **10 / 14** for drawing and for the calculations below (10/16 alternative given in brackets). Small cars use 2 spiders; trucks use 4 on a cross-shaped pin [E].
- Backlash between spider and side gears: standard 0.05–0.20 mm on a Toyota manual transaxle (E153, not C-series) [V same manualslib URL]. Not needed on screen.
- The case is the "planet carrier": in effect the open differential is a bevel epicyclic gear set (KNTT's name "bánh răng hành tinh" comes from this).

### Kinematics, the one equation
**n_left + n_right = 2 × n_case** [C, standard for an open bevel differential with equal side gears]. Relative to the case the two side gears always turn equally and in opposite directions: n_L − n_case = −(n_R − n_case).
Spider spin on its pin (relative to the case): n_spider = (n_R − n_case) × z_side / z_spider [C].

### A. Straight line
- n_L = n_R = n_case. The whole assembly (case + pin + spiders + side gears) turns as **one solid block**. The spiders **do not spin** on the pin; they act only as "keys" that push both side gears forward.
- At 100 km/h: case = both wheels = **880 rpm** [C].

### B. Cornering (worked example)
Inputs: front track **t = 1.47 m** [V for Yaris NCP91 1NZ M/T, link above; Vios NCP93 lists show 1 470 or 1 480 mm front, e.g. https://cararac.com/spec/toyota/vios/sedan-2007/ → treat as V/E]; turn radius at the car's centreline **R = 10 m**; speed at the centreline **20 km/h** [E: chosen].
Simplification: we treat the front axle as a rigid axle on a 10 m circle (we ignore steering and Ackermann geometry, and the fact that the front wheels sit on a slightly larger radius than the rear) [E].
- Yaw rate ω = v / R = 5.556 / 10 = 0.556 rad/s = 31.8 °/s [C]; a 90° corner takes **2.8 s** [C].
- Inner wheel radius = 10 − 0.735 = **9.265 m**; outer = 10 + 0.735 = **10.735 m** [C].
| | Radius | Speed | Wheel rpm (÷ 1.894 m) |
|---|---|---|---|
| Inner wheel | 9.265 m | **18.5 km/h** | **163 rpm** |
| Case (centre) | 10 m | 20.0 km/h | **176 rpm** |
| Outer wheel | 10.735 m | **21.5 km/h** | **189 rpm** |
[all C]
- Outer vs inner: 10.735 / 9.265 = **1.159 → outer turns 15.9% faster than inner** [C]; each wheel is **±7.35%** from the case (0.735 / 10) [C]. With t = 1.48 m: 16.0% [C], which doesn't change the story.
- Check: 163.0 + 188.9 = 351.9 = 2 × 176.0 ✓ [C].
- Spider spin relative to the case: (188.9 − 176.0) × 14/10 = **18 rpm** [C] (10/16 teeth: 21 rpm). Slow: about 1 turn every 3.3 s. **On screen, the spiders turn slowly; the case turns fast.**
- Arc length over a 90° corner: inner 14.55 m, centre 15.71 m, outer **16.86 m** → the outer wheel rolls **2.31 m farther** [C] (= t × π/2).
- Upstream at 20 km/h: final-drive pinion 176 × 4.312 = 759 rpm [C]; engine in 2nd = **1 445 rpm**, in 1st = 2 690 rpm [C].

### C. Without a differential (solid axle, "trục liền")
- Both wheels are forced to the same rpm (≈ 176). The outer wheel has to cover 16.86 m and the inner 14.55 m with the same number of turns → each tyre **scrubs ≈ 1.15 m** sideways or lengthwise over the 90° corner (±7.35% slip) [C].
- Result: **tyre scrub (lốp bị kéo lết, mòn)**, **axle wind-up** (torsion builds up in the shaft until a tyre breaks loose and "hops"), the car **resists turning** and pushes straight on (understeer), and there is extra load on the shafts and bearings [E: standard explanation]. Karts and some race cars use solid axles on purpose and lift the inner rear wheel [E].
- Visual idea: two tyre tracks; with the solid axle the inner track shows short skid dashes or smoke puffs and a twist arrow on the shaft.

### D. Torque split
- Open differential: **T_left = T_right = ½ × T_case** always (ignoring the small internal friction of ≈ a few %) [E: standard]. The spider is a balance beam: it pushes on both side gears with equal force at equal radius.
- Speeds may differ, **torques stay equal**. 5th at 100 km/h: 246 + 246 N·m [C].
- Power still splits unequally when cornering (P = T·ω, so the outer wheel gets slightly more), but the total is conserved [C].

### E. Drawback: one wheel on ice or mud
- Because torque is equal, **both wheels get only as much torque as the low-grip wheel can take**: T_max per wheel = μ_low × N × r.
- Example: car ≈ 1 100 kg + driver 75 kg = 1 175 kg [E], 60% on the front axle [E] → N ≈ 3 460 N per front wheel [C]. Wet ice μ ≈ 0.05 [E]: T = 0.05 × 3 460 × 0.3015 = **52 N·m** on each wheel [C] → total drive force only **346 N** [C]. On a 3% slope the car needs 1 175 × 9.81 × (0.03 + 0.012 rolling) ≈ **484 N** [C] → **it doesn't move**.
- Speeds: the dry wheel stands still (n = 0), so the ice wheel turns at **2 × n_case**. Engine 2 000 rpm in 1st: case = 2 000 / 3.545 / 4.312 = **131 rpm** → ice wheel **262 rpm** (≈ 30 km/h "on the speedo" while the car doesn't move) [C].
- One line only: **LSD (vi sai chống trượt)** locks the two sides together partly; **electronic traction control** (TRC / kiểm soát lực kéo) brakes the spinning wheel, so torque goes back to the wheel that has grip (braking one side = raising its reaction torque) [E: standard].

## 3. Rotation directions & how to draw it
Setup: car driving forward. Seen from the car's **right side**, the wheels turn clockwise. Use the case frame (an observer riding on the case) for the gears' relative motion, and the ground frame for the wheels.

**Straight line:** nothing moves relative to the case. Draw the spiders with **no spin**, and rotate everything else together.

**One wheel held (left wheel stopped, e.g. on dry ground with the right one on ice, or a lifted car with one wheel held by hand):**
- Ground frame: case turns forward at n_case; **left side gear = 0**; **right side gear = 2 × n_case, in the same (forward) direction as the case**.
- Case frame: left side gear turns **backward** at n_case; right side gear turns **forward** at n_case (equal and opposite).
- The spiders **roll around the stopped left side gear** like a planet, spinning on the pin at n_case × z_side / z_spider (= 1.4 × n_case for 14/10) relative to the case [C].
- **The two spiders turn in opposite senses about the shared pin axis** in a fixed view (one goes CW, the other CCW when both are looked at from the same end of the pin). Equivalently, **each one turns the same way when viewed from its own outer end looking toward the centre**. They have to, because each one meshes with both side gears, on opposite sides [C: vector check, top spider ω ∥ −y, bottom spider ω ∥ +y with the pin along y and the half shafts along x].
- Quick check for animators: at the mesh point the teeth of both gears move with **the same velocity**. Top spider: its right edge moves with the right side gear's top tooth, its left edge with the left side gear's top tooth.

**Cornering left (left = inner):** left side gear slows by Δ, right side gear speeds up by Δ (Δ = 12.9 rpm in the example). The spiders spin slowly (18 rpm); the directions are the same as above but small.

**Gearbox chain direction (FWD):** each external gear mesh reverses direction. Engine/input shaft → (mesh) → output shaft turns opposite to the engine → (mesh) → ring gear/case turns the same way as the engine [C]. Transverse engine: the crank turns clockwise seen from the timing-belt end (typical, [E]), and the wheels roll forward. For the animation just make the ring gear turn "forward" (same as the wheels) and the pinion opposite.

**Drawing bevel gears in cutaway:**
- Spider and side-gear axes cross at **90° at one point = the centre of the case** (where the half-shaft axis meets the pin axis). All pitch cones share that apex.
- Pitch-cone half-angles: spider tan⁻¹(10/14) = **35.5°**, side gear **54.5°** (sum = 90°) [C]. (10/16: 32.0° / 58.0°.)
- In a section through the half-shaft axis and the pin: draw the 4 bevel gears as **trapezoids (cone frustums)** whose sides point at the centre, in a "+" pattern: spiders top and bottom on the pin, side gears left and right on the half shafts. The teeth taper and get smaller toward the centre. Each spider overlaps both side gears at its corners.
- Spiders: plain bore on the pin, a curved (spherical) washer behind. Side gears: a splined bore (draw short internal teeth), a hub extending outward with the half shaft inside, a flat washer behind.
- Case: a hollow shell around the 4 gears, with windows (cut-outs) so you can see the gears. **Ring gear on a flange on one side** of the case (FWD: a helical spur gear, teeth on its outer rim parallel-ish to the axis, drawn with slanted lines). The pinion on the output shaft sits above or behind it.
- RWD (if shown at all): the ring gear is a crown/bevel with teeth on its face, and the pinion comes in at 90° below centre (hypoid).
- Speed contrast: case/ring ~ 176 rpm at 20 km/h, which is far too fast to read → slow it down for the video; keep the **ratios** (outer : case : inner = 1.074 : 1 : 0.927; spider = 1.4 × Δ).

## 4. Story beats (≈ 54 s, vertical, no narration)
Labels are 1–2 words; the title and subtitle are the per-beat headline (top) and a smaller line under it.
| # | Time | Visual | Label(s) | Title / Subtitle |
|---|---|---|---|---|
| 1 | 0–6 s | Top view: Vios turns through a 90° corner, two front-wheel trails in different colours, arc lengths appear | **Vào cua** · "16,9 m" / "14,6 m" | **"Vì sao hai bánh quay khác nhau?"** / "Bánh ngoài đi xa hơn 2,3 m" |
| 2 | 6–13 s | Zoom into the transaxle: output shaft pinion (16) drives the helical ring gear (69); rpm counters | **Truyền lực chính** · "×4,3" | **"Truyền lực chính"** / "Giảm tốc lần 2 · mô men ×4,3" ("114 → 492 N·m") |
| 3 | 13–21 s | Exploded view: case, ring gear, pin, 2 spiders, 2 side gears, half shafts assemble into the case | **Vỏ vi sai** · **Trục vi sai** · **Bánh răng hành tinh** · **Bánh răng bán trục** · **Bán trục** | **"Bên trong bộ vi sai"** / "4 bánh răng côn trong một vỏ" |
| 4 | 21–28 s | Straight line: everything rotates as one block; the spiders are highlighted, "đứng yên" on the pin | **Đi thẳng** · "176 = 176" | **"Đi thẳng: quay như một khối"** / "Bánh răng hành tinh không tự quay" |
| 5 | 28–37 s | Cornering: the outer side gear speeds up, the inner slows down, the spiders spin slowly; counters 163 / 176 / 189 v/ph; the formula appears | **Vào cua** · "+7%" / "−7%" | **"Vào cua: hành tinh tự quay"** / "n trái + n phải = 2 × n vỏ" |
| 6 | 37–46 s | Split screen: solid axle (inner tyre skids, shaft twist arrow, "Kít!") vs. the differential (smooth). Then a short aside: one wheel on ice spins at 2×, the car stays put; small chips "LSD · TRC" | **Trục liền** · **Lết lốp** · **Băng** · "2×" | **"Không có vi sai?"** / "Lốp bị kéo lết, khó đánh lái" → (ice) "Mô men chia đều 50/50: bánh trơn quyết định" |
| 7 | 46–54 s | Payoff: the car corners smoothly, both front wheels push (arrows 246 + 246 N·m). The chain bar from the earlier videos extends to: Động cơ → Li hợp → Hộp số → Truyền lực chính → Vi sai → Bánh xe | **Êm** · **Đủ lực** | **"Vào cua êm, lốp không mòn"** / "Lực máy tới cả hai bánh" |
- Beat 6 is the densest. If the timing is tight, keep the ice drawback to ~3 s (one spinning wheel + "2×" + "Xe đứng yên").
- Video title card (beat 1 or thumbnail): **"Truyền lực chính và vi sai"**; subtitle "Toyota Vios 1.5 · 5 số sàn · cầu trước". Spell it "li hợp" (SGK), as in the previous videos.

## 5. Vietnamese labels (1–2 words) & states
Parts: **Truyền lực chính** · **Bánh răng chủ động** · **Vành răng** (or "Bánh răng bị động") · **Vi sai** · **Vỏ vi sai** · **Trục vi sai** · **Bánh răng hành tinh** (short: "Hành tinh") · **Bánh răng bán trục** (short: "Bán trục" for the gear is ambiguous, so use "BR bán trục") · **Bán trục** · **Khớp đồng tốc** · **Trục thứ cấp** · **Hộp số**.
States / numbers: **Đi thẳng** · **Vào cua** · **Bánh trong** · **Bánh ngoài** · **Trục liền** · **Lết lốp** · **Xoắn trục** · **Băng / Bùn** · **Xe đứng yên** · "×4,3" · "880 v/ph" · "163 / 176 / 189 v/ph" · "18,5 / 21,5 km/h" · "+16%" · "50/50" · "2×" · "246 N·m".
Formula card: **"n trái + n phải = 2 × n vỏ"**.
One-liners: **"Vi sai chống trượt (LSD)"** · **"Kiểm soát lực kéo"**.
Use Vietnamese decimal commas on screen (4,312 · 18,5 km/h).

## 6. Sound (pitched tones only, same approach as the previous piece)
- Final-drive mesh f = 16 × n_output / 60: at 20 km/h (759 rpm) **202 Hz**; at 100 km/h in 5th **1 012 Hz** [C on E].
- Spider/side-gear mesh in a corner: 10 × 18 / 60 = **3 Hz**, which is not audible → for the spider spin use a soft tick per tooth or nothing [C].
- Tyre scrub on the solid axle: a short pitched squeal, sine ~1.5–2.5 kHz with vibrato [E]. Ice wheel spin: engine tone rising (f = 2 × n/60, 2 000 rpm → 67 Hz, rising) [C].

## Unverified / caveats
- **i0 = 4.312** is verified for the Indonesian Yaris NCP91 1NZ-FE 5MT (a dealer-spec blog) and is listed for C50/C56 in a community table. No Toyota document found for the Vios NCP93 specifically. If the real value were 3.722, all wheel torques would be ×0.863 and road speeds ×1.159 [C].
- **Tooth counts** 16/69 (final drive) and 10/14–16 (spider/side): [E]. 69/16 fits 4.312 exactly and matches the C-series 67/69-tooth pattern.
- **Track**: 1 470 mm (Yaris NCP91 spec, Vios III listings) vs 1 480 mm (some Vios NCP93 listings). The difference changes the % by 0.1 point.
- The cornering example ignores steering/Ackermann (in reality the front wheels steer and sit on slightly different radii), tyre slip angles and the rolling-radius change [E].
- Curb weight, axle load split, μ on ice: [E].
