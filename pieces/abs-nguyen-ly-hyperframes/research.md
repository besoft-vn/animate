# Research: "Phanh dầu và ABS — xi lanh chính, áp suất Pascal, má phanh" · Công nghệ 11 KNTT bài 25 / Cánh diều (hệ thống phanh) · reference car Toyota Vios 1.5, ABS

Tags: [V] verified (with URL) · [C] calculated (formula shown) · [E] estimate / typical value, NOT Vios data. Date: 2026-12-08.
Carries over from ../vi-sai-hyperframes/research.md: tyre 185/60R15 [V], Ø 603 mm, rolling radius **0.3015 m**, circumference 1.894 m, **wheel = 880 rpm at 100 km/h** [C].
Notes are in English; everything in "quotes" or **bold Vietnamese** is meant for the screen.

## 0. Textbook (SGK) vs. the Vios (read before drawing)
- **KNTT bài 25 "Hệ thống phanh và an toàn khi tham gia giao thông"**, section "I. Hệ thống phanh thủy lực" [V] https://vietjack.com/cong-nghe-11-kn/bai-25-he-thong-phanh-va-an-toan-khi-tham-gia-giao-thong-cnck.jsp. Main parts (answer key p.130): "Cơ cấu phanh trước", "Cơ cấu phanh sau", "Cụm xilanh chính", "Các đường ống thủy lực" [V] https://loigiaihay.com/giai-bai-25-sgk-cong-nghe-co-khi-11-ket-noi-tri-thuc-a146658.html.
- KNTT Hình 25.3 (p.131): the answer key says word for word "Má phanh ép chặt vào đĩa phanh do áp suất dầu trong **xilanh công tác** tạo ra áp lực đẩy pit tông và má phanh ép chặt vào đĩa phanh", and the two pistons (3 and 4) in the **xi lanh chính** "tạo ra hai khoang dầu, mỗi khoang nối đến các cơ cấu phanh trên một số bánh xe nhất định, giúp tăng độ tin cậy và tính năng an toàn" [V] https://vietjack.com/cong-nghe-11-kn/kham-pha-trang-131-cong-nghe-11-cnck-1.jsp. → The textbook itself covers the **tandem master cylinder**, so show it.
- KNTT uses "**trống phanh**" (p.133, in the air-brake part) and "má phanh" [V same loigiaihay URL]. "Tang trống" is the term on Vietnamese spec sheets (bonbanh "Tang trống") [V, §2]. On screen use **"Trống phanh"** (SGK).
- **Cánh diều bài 25**: "Hệ thống phanh dầu gồm những bộ phận chính: Bàn đạp phanh; Xilanh phanh chính và bộ trợ lực; Cơ cấu phanh trước; Cơ cấu phanh sau; Cụm phanh dừng; Đường dầu của dẫn động phanh". Job: "Giảm vận tốc của ô tô đến một vận tốc yêu cầu hoặc cho đến khi dừng hẳn; Giữ cho ô tô đứng yên trên đường khi đỗ xe". How it works: "xilanh chính và cụm trợ lực nhận và chuyển đổi thành dầu có áp suất cao … truyền tới các xilanh phanh trên từng cơ cấu phanh … tạo lực đẩy má phanh ép vào đĩa … tạo momen phanh bánh xe" [V] https://loigiaihay.com/giai-bai-25-sgk-cong-nghe-co-khi-11-canh-dieu-a149875.html.
- **Not found in either answer key:** "bầu trợ lực", "guốc phanh", "càng phanh", "ABS". → Use **"Bộ trợ lực"** (Cánh diều) instead of "bầu trợ lực"; "Guốc phanh", "Càng phanh" and "ABS – chống bó cứng phanh" are standard Vietnamese workshop/press terms [E]. VnExpress names the ABS parts: "**bộ chấp hành** gồm có van điện tử, **bình tích áp**, motor điện và bơm dầu" and "cảm biến tốc độ" [V, search-reported] https://vnexpress.net/he-thong-chong-bo-cung-phanh-abs-2049161.html.
- Spelling: SGK writes both "xilanh" and "xi lanh", "pit tông" / "pít tông". Pick **"xi lanh"** and **"pít tông"** and use them everywhere.

### Vios brakes by trim (check before drawing the rear)
| Trim | Front | Rear | ABS / EBD / BA | Curb mass | Source |
|---|---|---|---|---|---|
| Vios E 1.5 MT 2022 | Đĩa thông gió | **Tang trống** | ✔ / ✔ / ✔ | **1 095 kg** | [V] https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-e-1.5-mt-2022-13924 |
| Vios 1.5G CVT 2021 | Đĩa thông gió | **Đĩa đặc** | ✔ / ✔ / ✔ | **1 105 kg** (toàn tải 1 550) | [V] https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-1.5g-cvt-2021-12831 |
| Vios 1.5E 2018, 1.5G 2020 | Đĩa thông gió | Tang trống | ✔ | — | [V, search-reported] https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-1.5e-2018-6741 |
| Vios 1.5 TRD 2017 | Đĩa thông gió | Đĩa đặc | ✔ | — | [V, search-reported] https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-1.5-trd-2017-1613 |
→ **Front = ventilated disc on every trim. Rear = drum on E (base) trims, solid disc on some G/TRD trims.** The video shows the E: **front ventilated disc + rear drum**, with ABS (standard on all trims checked). Mass for calculations: **1 100 kg car + 75 kg driver ≈ 1 180 kg** [E, rounded from V].

## 1. Hydraulic brake chain (dẫn động phanh dầu)
Order on screen: **Bàn đạp phanh → Bộ trợ lực → Xi lanh chính → Đường ống dầu → Xi lanh công tác (trong càng phanh) → Pít tông → Má phanh → Đĩa phanh → Bánh xe**.

### Inputs
| Item | Value used | Tag / source |
|---|---|---|
| Pedal force (hard stop) | **200 N** (≈ 20 kgf) | chosen [E] |
| Pedal lever ratio | **4 : 1** | [V for "factory power brakes typically 4:1"] https://motionraceworks.com/pages/brake-system-setup-and-calculations ; Wilwood recommends ~4:1 with power assist, ~6:1 manual [V] https://wilwood.com/PDF/Flyers/fl640.pdf. Not Vios data. |
| Vacuum booster gain | **×3** (range ×2–4) | [E]. One patent sizes a passenger-car booster at "a boost factor of around 4" [V, search-reported] (US patent, image-ppubs 5350224). ×3 gives the realistic deceleration below; ×4 would overshoot. |
| Booster size / limit | diaphragm ≈ 9" (229 mm) → area 0.041 m² × ~0.065 MPa vacuum = **max assist ≈ 2.7 kN** ("runout") | [E] dimensions, [C] force |
| Master cylinder bore | **22.22 mm (7/8")**, area **3.88 cm²** | [E]. No Vios figure found (Toyota part 47201-0D2xx, no bore listed: https://www.megazip.net/zapchasti-dlya-avtomobilej/toyota/vios-38610/ncp93-57172/ncp93r-bemgkd-938698/brake-master-cylinder-18068427). 20.64 mm (13/16") is the other common size → p +16 % [C]. Brembo lists a 15.9 mm unit under Yaris P9 1.0, which looks like a different application; ignore. |
| Front caliper | floating, **1 piston Ø 54 mm** (some 57 mm), area **22.9 cm²** | [V for Toyota Yaris P9 (same platform as Vios NCP93), ATE/AISIN calipers 54 mm and 57 mm, rear disc calipers 34 mm] https://bremboparts.com/europe/en/catalogue/toyota-yaris-p9-1-0-gpl-ksp90/000034983-1 → [E] for Vios |
| Front disc | ventilated **Ø 255 mm × 22 mm** (min 19 mm) | [V for Yaris P9, same Brembo URL; a Meyle disc listed for Yaris/Vios is also 22 mm/min 19 mm, search-reported] → [E] Vios |
| Pad | height ≈ **50 mm** (Yaris NCP91 pad P 83 086: 123 × 50 × 19 mm) | [V] https://www.bremboparts.com/europe/en/catalogue/toyota-yaris-p9-1-5-ncp91/000049573-1 |
| Effective friction radius | (127.5 + 77.5)/2 ≈ **0.10 m** | [C on E] |
| Pad μ | **0.40** (0.35–0.45) | [E] |
| Rear drum | **Ø 200 mm**, wheel cylinder Ø 20.64 mm | [V for Yaris P9, same Brembo URL] → [E] Vios |
| Front share of braking (hard stop) | **≈ 70 %** | [E]. Weight transfer check: static 60 % front + 0.9 g × h 0.55 m / wheelbase 2.55 m = **≈ 79 % front load** [C on E] |

### Worked example: 200 N on the pedal [all C unless marked]
1. **Bàn đạp (lever 4:1):** 200 N × 4 = **800 N** on the push rod.
2. **Bộ trợ lực (×3):** 800 × 3 = **2 400 N** on the master piston (booster adds 1 600 N, below its ~2.7 kN limit).
3. **Xi lanh chính:** p = F / A = 2 400 N / 3.88 cm² = **6.19 MPa ≈ 62 bar** (≈ 63 kgf/cm²; 60 times atmospheric pressure).
4. **Pascal:** the same 62 bar reaches every wheel cylinder (one circuit or both), whatever the pipe length or shape.
5. **Xi lanh công tác / càng phanh:** F = p × A = 6.19 MPa × 22.9 cm² = **14.2 kN clamp** (≈ 1.4 tonne-force). Area ratio 22.9 / 3.88 = **×5.9** ("lever of liquid"). With a 57 mm piston: ×6.6, 15.8 kN.
   - Floating caliper: the piston pushes the inner pad; the reaction slides the caliper body on its guide pins and pulls the outer pad in. Both pads get the **same 14.2 kN**.
6. **Má phanh → ma sát:** friction = 2 faces × μ × clamp = 2 × 0.40 × 14.2 = **11.3 kN** per front disc (μ 0.35 → 9.9 kN; 0.45 → 12.8 kN).
7. **Mô men phanh:** T = 11.3 kN × 0.10 m = **1 130 N·m per front wheel**.
8. **Lực phanh ở mặt đường:** 2 × 1 134 / 0.3015 = **7.5 kN** from the two fronts. If the fronts do 70 %, total ≈ **10.7 kN**.
9. **Gia tốc:** a = 10.7 kN / 1 180 kg = **9.1 m/s² = 0.93 g**. ✓ within the 0.8–1 g target.
10. **Stopping distance from 100 km/h** at 0.93 g: v²/(2a) = 27.8² / 18.2 = **42 m**, about **3.1 s**. Cross-check: a published test of the **2021 Vios 1.5 G: 100–0 km/h = 43.1 m** [V, search-reported; page returned 403 to fetch] https://www.wapcar.my/news/ratings-2021-toyota-vios-15l-g--the-best-value-for-money-bsegment-sedan-24049 → 0.91 g [C]. The chain example matches the real car within 2 %.
- **Overall force gain, foot → one pad clamp:** 200 N → 14.2 kN = **×71** (4 lever × 3 booster × 5.9 hydraulic).
- Pressure vs. pedal force for this setup: gentle stop 0.3 g ≈ **20 bar**, 65 N pedal; firm 0.8 g ≈ **53 bar**, 170 N; 1 g ≈ **67 bar**, 215 N. Above ~1 g the tyre, not the brake, is the limit → wheels lock without ABS. Typical passenger-car line pressure is quoted at roughly 10–30 bar in normal braking and 80–120+ bar in a panic stop [E, general figure, not verified].

### Volume / travel trade-off (the "lever of liquid")
- Oil is (almost) incompressible, so volume out = volume in: A_master × x_master = A_caliper × x_caliper.
- Front caliper piston only needs to take up the pad clearance plus caliper flex: **≈ 0.3 mm** [E]. Volume = 22.9 cm² × 0.03 cm = **0.69 cm³** [C].
- Master piston travel to feed that one caliper: 0.69 / 3.88 = **1.8 mm** [C], i.e. **5.9× more travel, 5.9× less force**. At the pedal (×4): **7 mm** of pedal for 0.3 mm at the pad: **≈ 24 : 1 travel ratio** [C].
- Real master travel is larger (≈ 10–20 mm, pedal ≈ 40–80 mm hard stop [E]) because it also feeds the other calipers/drum cylinders, hose swell and the drum shoe clearance.
- Energy check: force × travel is the same on both sides (ignoring losses): 2 400 N × 1.8 mm ≈ 14.2 kN × 0.3 mm ≈ 4.3 J [C]. Nothing is free: **small force, long stroke → large force, tiny stroke.**
- Animation idea: a liquid "seesaw" — a thin syringe (Ø 22) pushed far, a fat syringe (Ø 54) moving a hair; label "×5,9 lực · ÷5,9 hành trình".

### Safety and fluid
- **Tandem master cylinder (xi lanh chính kép, 2 pít tông, 2 khoang dầu):** two independent circuits. If one leaks, the other still brakes about half the wheels (pedal goes further down). KNTT states the purpose [V, §0]. Split on small FWD cars is usually **diagonal (X): front-left + rear-right / front-right + rear-left**, so each circuit keeps one front brake [E: typical for Toyota small FWD cars; not verified for Vios]. Alternative: front/rear (II) split, mostly RWD.
- **Brake fluid (dầu phanh) DOT 3 / DOT 4**, glycol-ether based, hygroscopic. FMVSS 116 minimum boiling points: DOT 3 **205 °C dry / 140 °C wet**, DOT 4 **230 °C / 155 °C** [V] https://www.law.cornell.edu/cfr/text/49/571.116 ("wet" = with ≈ 3.7 % water). Toyota fills DOT 3 or DOT 4 depending on market [E]; check the reservoir cap.
- **Incompressible:** bulk modulus ≈ 1.5–2 GPa [E] → at 62 bar the fluid shrinks only **≈ 0.4 %** [C].
- **Air bubble → spongy pedal (bàn đạp bị "lún, hẫng"):** air compresses: at 62 bar (63 bar absolute) a bubble shrinks to **1/63** of its size [C, isothermal]. The pedal travel goes into squeezing air instead of moving pads. Boiled (water-laden) fluid makes vapour bubbles the same way ("vapour lock", brake fade on long descents) [E].

## 2. Disc and drum details (brief)
- **Đĩa thông gió (ventilated disc):** two friction faces joined by radial vanes; air is pumped out through the vanes as it turns → cools better. Vios front ≈ Ø 255 × 22 mm [E, Yaris V].
- **Càng phanh trượt (floating caliper), 1 pít tông**, two guide pins with rubber boots; piston seal pulls the piston back a little when pressure drops ("roll-back"), keeping a small pad gap; the self-adjusting idea [E: standard].
- **Má phanh:** friction material bonded to a steel backing plate; ~10–12 mm new, replace at ~2–3 mm [E].
- **Speeds:** at 100 km/h the disc turns at **880 rpm** (92 rad/s); the pad rubs at 92 × 0.10 = **9.2 m/s** [C].
- **Heat (KE → nhiệt):** KE = ½ × 1 180 × 27.8² = **455 kJ** [C] from one stop from 100 km/h. 70 % to the fronts → **≈ 160 kJ per front disc** [C]. Disc mass ≈ 4.5 kg cast iron (c = 460 J/kg·K) [E] → **ΔT ≈ +77 °C** per stop if the disc takes it all [C on E]; pads/air take some, so **≈ +60–80 °C** [E]. Repeated hard stops or a mountain descent: 300–500 °C, discs can glow [E]. Visual: disc goes from grey to orange tint with a "+70 °C" chip.
- (455 kJ ≈ lifting the car **39 m** straight up [C: 455 000 / (1 180 × 9.81)].)
- **Rear drum (trống phanh / tang trống):** Ø ≈ 200 mm [E, Yaris V]. One **xi lanh bánh xe** with two pistons (Ø ≈ 20.6 mm [E, Yaris V]) pushes two **guốc phanh** (shoes, with linings = má phanh) outward against the inside of the drum; return springs pull them back; an automatic adjuster keeps the gap; the drum also carries the parking brake (cụm phanh dừng) [E: standard leading/trailing design]. Keep to ~2 s on screen.

## 3. Wheel lock and why it is bad (bó cứng bánh xe)
- **Slip ratio** s = (v_car − v_wheel) / v_car. 0 % = free rolling, 100 % = locked (sliding).
- Toyota's own technician handbook: "The most efficient braking occurs at slip ratios of **10 to 30%** … once the tires lose traction braking efficiency is reduced, stopping distance is increased, and directional control is compromised" [V] Toyota Technician Handbook 553 Brake Systems §9, in NHTSA file https://static.nhtsa.gov/odi/inv/2021/INRD-PE21005-16988.pdf. A brake-by-wire patent gives "about 10% to 20%" [V, search-reported] (US 6450588). → On screen: **peak at ~15 % slip** ("Trượt 10–20 %").
- Curve shape for the chart (dry asphalt, [E] typical): μ rises steeply to **μ_peak ≈ 0.9–1.0 at 10–20 %**, then falls to **μ_lock ≈ 0.7–0.8 at 100 %**. Wet: peak ≈ 0.6, locked ≈ 0.45. Side (cornering) grip falls toward **≈ 0 at 100 %**: a locked tyre has no grip left for steering, so the car goes **straight on, even with the wheel turned** [E: standard; Toyota handbook says "directional control is compromised", V].
- At 100 km/h a wheel at 15 % slip turns at **748 rpm** instead of 880 [C]; a locked wheel = **0 rpm** while the car still does 100 km/h.
- **Stopping distance from 100 km/h (braking only, no reaction time)** — d = v² / (2 μ g) = 39.3 m / μ [C]:
| Surface | ABS (near μ_peak) | Locked wheels (μ_lock) |
|---|---|---|
| Dry asphalt | μ ≈ 0.9 → **≈ 44 m** (real Vios test 43.1 m [V, search-reported]) | μ ≈ 0.75 → **≈ 52 m** |
| Wet asphalt | μ ≈ 0.6 → **≈ 66 m** | μ ≈ 0.45 → **≈ 87 m** |
All μ values [E]; distances [C on E]. **Treat the "locked" column as illustrative.** NHTSA ran 648 stops (wet/dry, ABS on/off) and found ABS had a statistically significant effect, larger on wet [V, abstract] https://rosap.ntl.bts.gov/view/dot/15666, and "tentatively concluded that ABS generally improves stopping distance performance" [V, search-reported, Federal Register 2001] https://www.govinfo.gov/content/pkg/FR-2001-07-17/pdf/01-17801.pdf, but I could not open the tables. On loose gravel or deep snow a locked wheel can stop **shorter** (it ploughs a wedge) [E].
- Toyota's handbook is careful: "Under some conditions limiting wheel slip can decrease stopping distance, but its real advantage lies in improved directional control during heavy braking" [V, Toyota/NHTSA URL above]. VnExpress makes the same point [V, search-reported]. → **Make steering the hero, and a shorter stop the bonus.** Use "ngắn hơn" carefully: say "giữ được lái, quãng phanh ngắn" rather than a hard "−20 m" claim.

## 4. ABS (hệ thống chống bó cứng phanh)
All points below follow the Toyota Technician Handbook 553 §9 [V] https://static.nhtsa.gov/odi/inv/2021/INRD-PE21005-16988.pdf unless tagged.
- **Parts:** 4 **cảm biến tốc độ bánh xe** (one per wheel) · **ECU** (Toyota: "Skid Control ECU") · **bộ chấp hành** (actuator / hydraulic modulator) between the master cylinder and the wheel cylinders · stop-light switch · ABS warning light. On current Toyotas the ECU and actuator are one block in the engine bay.
- **Wheel speed sensor:** a toothed **rotor (tone ring / vòng răng)** turns past the sensor.
  - Passive / pick-up coil type: magnet + coil, makes an AC voltage whose frequency rises with speed; too weak below ~5 mph (8 km/h).
  - Active / **MRE** (magnetoresistive) type: a multi-pole magnetic ring (often in the hub bearing seal), needs power, outputs a digital square wave, works below 1 mph and senses direction. Hall-effect sensors are the other active type [V] https://www.wikipedia.org/wiki/Wheel_speed_sensor.
  - Which type the Vios uses: not verified [E: active on newer models]. For drawing: a toothed ring + a small sensor tip with a 0.5–1 mm gap [E].
  - Signal: with e.g. 48 teeth [E], at 100 km/h the pulse rate is 880/60 × 48 ≈ **700 Hz** [C on E].
- **ECU logic:** compares each wheel's speed with the car's speed → slip ratio for each wheel → if one wheel decelerates too fast (about to lock), it acts on **that wheel only**.
- **Actuator (per wheel):** a **pressure-holding valve** (van giữ áp, normally **open**) and a **pressure-reduction valve** (van giảm áp, normally **closed**), both solenoid; plus a **reservoir/accumulator (bình tích áp)** and an electric **pump (bơm, motor điện)** that returns the dumped fluid to the master side.
- **Three phases (+ normal):**
| Phase | Holding valve | Reduction valve | Pump | Effect |
|---|---|---|---|---|
| Normal (bình thường) | open | closed | off | master pressure goes straight to the caliper |
| **Giữ áp (hold)** | **closed** | closed | — | pressure frozen even if the driver pushes harder |
| **Giảm áp (release / dump)** | closed | **open** | on | fluid vents to the reservoir, wheel speeds up again |
| **Tăng áp (reapply)** | **open** | closed | on | pressure rebuilds (Toyota: alternating hold/increase) |
- **Rate:** "ABS can adjust brake pressure to each wheel **up to 15 times per second**" [V, Toyota handbook]. Study guides give 15–20 Hz [V, lower-authority] https://open-exam-prep.com/study-guides/ase-a5/electronic-brake-control-systems/abs-fundamentals-control-cycles. → On screen **"~15 lần/giây"**. Over a 3 s stop that is up to ~45 cycles per wheel [C].
- **Fail-safe:** with power off, holding valves are open and reduction valves closed → ordinary brakes still work, only the anti-lock function is lost (ABS light on) [V, Toyota handbook].
- **Pedal pulsation:** when ABS works the driver feels the pedal kick/buzz and hears the pump grind; that is normal → **keep pressing hard and steer** ("Đạp mạnh – giữ chân – đánh lái") [E: standard owner's-manual advice]. Don't pump the pedal yourself.
- **EBD (phân phối lực phanh điện tử)**, one line: the same actuator trims **rear** pressure as load shifts forward, so the rear wheels don't lock first (they would spin the car); it replaces the old mechanical proportioning valve [E: standard; EBD fitted on all Vios trims checked, V §0]. **BA** (hỗ trợ phanh khẩn cấp) adds pressure when the driver stabs the pedal fast [E].
- Link to the previous video: the **TRC (kiểm soát lực kéo)** mentioned in the vi sai piece uses this same actuator with the pump to brake a spinning wheel [V, Toyota handbook: ABS, BA, VSC, EBD, TRC "use the same components however with different logic"].

## 5. Story beats (≈ 55 s, vertical, no narration)
Labels are 1–2 words; the title and subtitle are the per-beat headline (top) and a smaller line under it.
| # | Time | Visual | Label(s) | Title / Subtitle |
|---|---|---|---|---|
| 1 | 0–6 s | Vios at 100 km/h, an obstacle (child's ball / stopped car) appears; a foot hits the pedal; "200 N" chip on the foot, "1 180 kg · 100 km/h" on the car | **Bàn đạp phanh** · "200 N" | **"Phanh dầu và ABS"** / "Một bàn chân dừng 1,2 tấn — bằng cách nào?" |
| 2 | 6–13 s | Cutaway: pedal lever (×4) → booster drum (×3) → push rod → tandem master cylinder (2 pistons, 2 chambers, reservoir on top); force counter 200 → 800 → 2 400 N | **Đòn bẩy** · **Bộ trợ lực** · **Xi lanh chính** | **"Bàn đạp → xi lanh chính"** / "200 N ×4 ×3 = 2 400 N" |
| 3 | 13–21 s | Oil turns blue-to-orange as pressure fills the lines; a gauge shows "62 bar"; arrows of equal length at every wheel (Pascal); then the liquid seesaw: thin piston moves far (1,8 mm), fat piston moves a hair (0,3 mm) | **Áp suất** · "62 bar" · "×5,9" | **"Pascal: áp suất như nhau mọi nơi"** / "p = F/S · pít tông to → lực lớn" |
| 4 | 21–29 s | Front corner: floating caliper, piston pushes inner pad, body slides, outer pad closes; "14 200 N" clamp chip; sparks/friction arrows on both faces; torque arc "1 130 N·m"; disc warms "+70 °C". 2 s flash of the rear drum: wheel cylinder pushes two shoes out | **Càng phanh** · **Má phanh** · **Đĩa phanh** · **Trống phanh** | **"Má phanh kẹp đĩa"** / "200 N ở chân → 14 200 N ở má phanh" |
| 5 | 29–37 s | Replay without ABS: wheel counter 880 → 0 v/ph instantly, tyre smoke, steering wheel turns but the car slides straight into the obstacle; inset μ–slip chart: dot runs past the peak to 100 % | **Bó cứng** · "0 v/ph" · **Mất lái** | **"Không ABS: bánh bó cứng"** / "Trượt 100 % → bám kém, không đánh lái được" |
| 6 | 37–47 s | ABS on: sensor + tone ring blink, ECU chip, actuator cutaway with two valves; pressure graph saw-tooths **Giữ → Giảm → Tăng**, "~15 lần/giây"; the pedal icon buzzes; chart dot oscillates around the peak (10–20 %) | **Cảm biến** · **ECU** · **Bộ chấp hành** · **Giữ / Giảm / Tăng** | **"ABS: nhả – nhấp 15 lần/giây"** / "Giữ bánh xe quanh đỉnh bám ~15 % trượt" |
| 7 | 47–55 s | Payoff: split top view, both from 100 km/h: no ABS slides straight (wet: ~87 m, dashed, labelled "minh hoạ"), ABS steers around the obstacle and stops (dry ~43 m). End chain bar from the series: **Động cơ → Li hợp → Hộp số → Vi sai → Bánh xe ← Phanh + ABS** | **Dừng an toàn** · **Vẫn lái được** · "43 m" | **"Lực nhỏ → lực kẹp lớn → xe dừng"** / "ABS giữ bánh lăn: vừa phanh vừa lái" |
- Beat 7 must state the purpose (SGK: "giảm vận tốc … hoặc dừng hẳn") and the result: ×71 force gain stops the car in ~43 m; ABS keeps the wheels turning so the driver can still steer.
- If time is tight: drop the rear drum flash in beat 4 and the distance numbers in beat 7 (keep "Vẫn lái được").
- Series link: the end chain bar is the same one as in ../vi-sai-hyperframes (Động cơ → Li hợp → Hộp số → Truyền lực chính → Vi sai → Bánh xe); this video adds the reverse arrow "← Phanh" to the wheels. Optional chip "TRC dùng chung bộ chấp hành" as a call-back to the vi sai video's ice example.
- Video title card: **"Phanh dầu và ABS"**; subtitle "Toyota Vios 1.5 · đĩa trước, trống sau · ABS/EBD".

## 6. Vietnamese labels (1–2 words) & states
Parts: **Bàn đạp phanh** · **Bộ trợ lực** (chân không) · **Xi lanh chính** · **Bình dầu** · **Đường ống dầu** · **Xi lanh công tác** (front caliper) / **Xi lanh bánh xe** (rear drum) · **Càng phanh** · **Pít tông** · **Má phanh** · **Đĩa phanh** (**Đĩa thông gió**) · **Trống phanh** · **Guốc phanh** · **Dầu phanh** · **Cảm biến tốc độ** · **Vòng răng** · **ECU** · **Bộ chấp hành** · **Van điện từ** · **Bơm** · **Bình tích áp**.
States / numbers: **Phanh gấp** · **Bó cứng** · **Trượt** · **Mất lái** · **Giữ áp / Giảm áp / Tăng áp** · **Rung bàn đạp** · **Vẫn lái được** · "200 N" · "×4" · "×3" · "2 400 N" · "62 bar" · "×5,9" · "14 200 N" · "1 130 N·m" · "0,93 g" · "43 m" · "+70 °C" · "15 %" · "~15 lần/giây" · "880 → 0 v/ph".
Formula cards: **"p = F / S"** · **"F₂ = p × S₂"** · **"S₂/S₁ = 5,9"**.
One-liners: **"Hai khoang dầu: hỏng một, còn một"** · **"Có bọt khí → bàn đạp bị hẫng"** · **"EBD: chia lực phanh trước – sau"**.
Use Vietnamese decimal commas on screen (0,93 g · 1,8 mm · 5,9).

## 7. Sound (pitched tones only, same approach as earlier pieces)
- Pad hiss/rub: filtered noise, or a low sine falling with speed: disc 880 rpm → 14.7 Hz rotation, use a 147 Hz (×10) tone falling to 0 over 3 s [C, artistic].
- Locked-tyre squeal: sine ~1.5–2.5 kHz with vibrato [E] (same as the vi sai piece).
- ABS pulse: **15 Hz** clicks/pulses (amplitude-modulated low tone ~80–120 Hz at 15 Hz) = the real modulation rate [V rate, E sound]; plus a soft pump whine ~200–300 Hz [E].

## Unverified / caveats
- **Master cylinder bore, booster gain, pedal ratio are not Vios data.** 22.22 mm / ×3 / 4:1 are typical values chosen so the chain matches the measured Vios stop (43.1 m ≈ 0.91 g). With a 20.64 mm master: 72 bar, clamp ×6.8 instead of ×5.9 [C].
- Caliper 54 mm, disc 255 × 22 mm, drum 200 mm, wheel cylinder 20.64 mm are Brembo catalogue data for the **Toyota Yaris P9** (same platform as Vios NCP93); not confirmed for the current Vios.
- The 43.1 m Vios test is search-reported (the page returned 403); method (from exactly 100 km/h, surface) unknown.
- The with/without-ABS distances (52 m / 66 m / 87 m) use textbook μ values [E]; I could not open NHTSA's result tables. Present them as "minh hoạ".
- Front 70 % share, disc mass 4.5 kg, pad μ 0.40, 0.3 mm piston travel, diagonal split, sensor type on the Vios: [E].
- Slip peak: Toyota says 10–30 %, other sources 10–20 %; ABS often targets ~10–15 % to keep some side grip [E].
