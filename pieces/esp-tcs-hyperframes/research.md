# Research: "Cân bằng điện tử ESP (VSC/ESC) và kiểm soát lực kéo TCS (TRC)" · reference car Toyota Vios 1.5

Tags: [V] verified (with URL) · [C] calculated (formula shown) · [E] estimate / typical value, NOT Vios data. "search-reported" = seen in a search snippet, page not opened. Date: 2026-12-11.
Carries over from ../abs-nguyen-ly-hyperframes/research.md and ../vi-sai-hyperframes/research.md: tyre 185/60R15 [V], rolling radius **0.3015 m**, circumference 1.894 m [C]; car + driver **≈ 1 180 kg** [E] (vi sai used 1 175 kg); front axle load 60 % → **N ≈ 3 460 N per front wheel** [C on E]; 1st gear 3.545, final drive 4.312 (MT) [V in vi-sai research]; front brake **1 130 N·m at 62 bar** (≈ 18 N·m per bar) [C on E, ABS research].
Notes are in English; everything in "quotes" or **bold Vietnamese** is meant for the screen.

## 0. Reference car: Vios has VSC + TRC on every current trim
- **Toyota Việt Nam catalogue (current Vios, 3 trims 1.5G-CVT / 1.5E-CVT / 1.5E-MT):** "Hệ thống cân bằng điện tử (VSC)" **O O O**, "Hệ thống kiểm soát lực kéo (TRC)" **O O O**, "Hệ thống hỗ trợ khởi hành ngang dốc (HAC)" O O O, ABS/BA/EBD O O O [V] https://www.toyota.com.vn/PDFs/7998F56DE52DEC3E2F464597F5EDF92D.pdf (downloaded and text-extracted, p.14). Same sheet: tyre **185/60R15** on all trims, wheelbase 2 550 mm, 106 hp / 140 N·m @ 4 200, brakes "**Đĩa thông gió 15" / Đĩa đặc**" (front ventilated / **rear solid disc on all three trims**).
- Catalogue's own wording for TRC (p.11): "**Tự động điều khiển động cơ và hệ thống phanh nhằm tối ưu hóa lực kéo giúp xe dễ dàng khởi hành và tăng tốc trên đường trơn trượt.**" [V same PDF] → Toyota VN uses exactly the two TCS actions (engine + brake).
- Older Vios: VSC/TRC reported standard from the 2021 model [V, search-reported] https://doanhnhanplus.vn/nhan-qua-lon-cung-cam-hung-lai-bat-tan-voi-vios-the-he-moi-cua-toyota-550570.html. Earlier base trims may not have had it → do not claim "every Vios ever".
- ⚠ Consistency with the ABS video: that video drew an older **E trim with rear drums**. The current Vios (the one with VSC/TRC on all trims) has **rear solid discs**. For ESP the braked rear wheel (understeer case) should be drawn as a **disc**, or keep wheels generic. Don't write the car's name on screen (channel rule in ABS README).
- Toyota names: **VSC** = Vehicle Stability Control, **TRC** (TRAC on US cars) = Traction Control [V, Toyota handbook URL in §1]. Hyundai VN: **ESC** + **TCS** (Accent 2024 launch list "ABS, BA, EBD, ESC, HAC, TCS, VSM") [V, search-reported] https://mekongasean.vn/can-canh-hyundai-accent-2024-tran-ngap-cong-nghe-rong-nhat-phan-khuc-post35195.html. Bosch: **ESP®** (registered name; "comprises the functions of ABS and the traction control system") [V] https://www.bosch-mobility.com/en/solutions/driving-safety/electronic-stability-program/. ESC is the regulatory generic name (FMVSS 126, UN R140).
- Vietnamese common names: "**cân bằng điện tử**" (= ESC/ESP/VSC; Toyota VN catalogue) and "**kiểm soát lực kéo**" (= TCS/TRC) [V Toyota PDF]. Press also uses "chống trượt", "kiểm soát ổn định thân xe" [E]. **Thiếu lái** = understeer, **thừa lái** = oversteer (VietnamNet uses "đầu xe trượt ra ngoài … thiếu lái", "đuôi xe trượt ra ngoài … thừa lái") [V, search-reported] https://vietnamnet.vn/he-thong-can-bang-dien-tu-va-kiem-soat-luc-keo-co-gi-khac-biet-2233917.html.

## 1. Same hardware as ABS + a few extra parts
Toyota Technician Handbook 553 Brake Systems (in NHTSA file) [V] https://static.nhtsa.gov/odi/inv/2021/INRD-PE21005-16988.pdf (PDF text extracted, pp.124–133):
- "other vehicle stability and control systems will use the **same components however with different logic**. These systems include ABS, BA, VSC, EBD, HAC, DAC…" [V].
- Sensors: stop light switch, **four wheel speed sensors**, "**A Yaw Rate and Deceleration Sensor located in the console**" [V]. On current models the Skid Control ECU and actuator are one block in the engine bay [V].
- Indicators: ABS light, "**The VSC OFF and slip indicator lights**" [V].
- Basic ABS needs only one **holding valve** + one **reduction valve** per wheel [V]. For TRC/VSC (pressure **without the pedal**) the actuator adds:
  - **Master Cut Solenoid Valve** (van cắt xi lanh chính, normally **open**): ON = "blocking the brake circuit to the master cylinder" [V].
  - **Reservoir Cut Solenoid Valve** (van cắt bình dầu / van hút, normally **closed**): ON = "opening the master cylinder [reservoir] to the pump" [V]. Bosch/other makers call the same pair **switching valve (van chuyển mạch)** + **high-pressure / suction valve (van hút)** [E: standard terminology].
  - The **pump** "generating pressure and sending it through the Pressure Holding Valve and on to the wheel cylinders" [V].
- TRAC modes (Toyota, verbatim logic) [V]:
| Mode | Master cut | Reservoir cut | Holding valve (that wheel) | Reduction valve | Pump | Wheel pressure |
|---|---|---|---|---|---|---|
| Normal | open (OFF) | closed (OFF) | open | closed | off | = master cylinder |
| **Increase** | **closed (ON)** | **open (ON)** | open | closed | **ON** | **rises (pump-made)** |
| Hold | closed | closed | **closed** | closed | ON | held |
| Reduction | closed | closed | closed | **open** | ON | falls (to reservoir) |
- Other wheels' holding valves stay closed during TRC so only the spinning wheel is braked [E: implied by per-wheel valves].
- Rate: ABS "up to 15 times per second" [V Toyota]; Bosch ESP "**25 times per second** the ESP® control unit compares the actual movement of the vehicle with the desired direction of travel" [V Bosch URL §0] → one check every **40 ms** [C].

## 2. TCS / TRC — kiểm soát lực kéo
### Situation (reuse the vi sai video's drawback)
- Open differential: both front half-shafts get the **same torque**; the wheel with less grip sets it [V-logic from vi-sai research, E standard]. One wheel on slippery mud, other on concrete → the slippery wheel spins, the car stays put.
- Numbers (Vios MT, 1st gear, start on a muddy ramp) [all C on E]:
  - Mud μ ≈ **0.1** (wet clay / mud) [E]; concrete μ ≈ 0.8 [E]. Ramp **6 %** [E].
  - Max torque the mud wheel can take: 0.1 × 3 460 × 0.3015 = **104 N·m** → open diff gives the grip wheel also 104 N·m → total drive force 2 × 346 = **692 N** [C].
  - Needed on 6 % (+1.2 % rolling): 1 175 × 9.81 × 0.072 = **830 N** → **car does not move** [C]. (On 3 % it needs 484 N and would creep; use 6 % for a clean "stuck".)
  - Engine 2 000 rpm, 1st: diff case 2 000 / 3.545 / 4.312 = 131 rpm; grip wheel 0 → spinning wheel **262 rpm ≈ 30 km/h** at the tyre while the car does **0 km/h** [C, same as vi-sai].
### Detection
- FWD Vios: **driven fronts vs non-driven rears**. Rear wheel speeds ≈ true car speed; a front wheel much faster = spin. Toyota: "if the drive wheels start to slip the ABS & TRAC ECU causes the actuator to go into pressure increase mode" [V handbook]; ECU monitors each wheel's speed vs vehicle speed [V].
- Drive slip s = (v_wheel − v_car) / v_wheel. Here: (262 − 0)/262 = **100 %** [C]. Typical TCS target band: a few % to ~15–20 % (peak traction region, same μ–slip curve as braking) [E]; one patent cites a threshold "about 3 % to 8 %" of driving wheel speed [V, search-reported] (US patent via image-ppubs.uspto.gov, traction control patents 5519617 / 5213178 family). No production Toyota figure found.
### Actions
1. **Cut engine torque**: throttle closing (electronic throttle), ignition retard, injector cut. Patents: spark retard is fastest, fuel cut as a second stage, throttle/airflow slower [V, search-reported, US 5213178 "Traction control system with fuel and spark control"]. Toyota VN catalogue: "tự động điều khiển động cơ và hệ thống phanh" [V]. Vios throttle-by-wire (ETCS-i) [E, not verified for this engine].
2. **Brake the spinning wheel** with pump pressure (table §1). Open diff: torque on each side T = brake torque + road torque on the spinning side, and the grip wheel gets the same T.
   - Brake torque chosen **400 N·m** [E] → T = 104 + 400 = **504 N·m** per side [C].
   - Grip wheel force 504 / 0.3015 = **1 670 N** (< its limit 0.8 × 3 460 = 2 770 N ✓) + mud wheel 346 N = **2 020 N** total [C] → **≈ ×3** the 692 N without TCS [C].
   - Net 2 020 − 830 = 1 190 N → **a ≈ 1.0 m/s²** up the 6 % ramp [C]. The car pulls away.
   - Brake pressure for 400 N·m: 400/1 130 × 62 ≈ **22 bar** [C on E] — made by the pump, driver's foot is on the **gas**, not the brake.
   - Engine torque actually usable: 2 × 504 / (3.545 × 4.312) ≈ **66 N·m** of the 140 N·m available [C] → that's why the ECU trims torque: extra torque only spins the mud wheel.
- **Link to vi sai video**: "phanh bánh trơn → vi sai đẩy mô men sang bánh bám" (braking one side raises its reaction torque).
- Response time: no authoritative production figure. One patent mentions a ~300 ms window for slip measure-process-respond in a RWD case [V, search-reported]. Use "trong tích tắc" not a number. Bosch's 40 ms loop [C from V] is ESP's sampling, OK to imply "kiểm tra 25 lần/giây".
- Pedal: TCS braking happens with the foot on the throttle; the brake pedal does not move (master cut valve isolates it) [V-logic from handbook].

## 3. ESP / ESC / VSC — cân bằng điện tử
### Extra sensors
- **Cảm biến góc lái** (steering angle sensor) on the column: angle + angle rate [V Bosch URL]; Bosch units are Hall-effect non-contact [V, search-reported via clemson/motor.com].
- **Cảm biến tốc độ xoay thân xe (yaw rate)** + **gia tốc ngang**: often one combined MEMS unit in the console or inside the ECU [V Toyota handbook: "Yaw Rate and Deceleration Sensor located in the console"; V, search-reported: newer MEMS in ECU]. Vios location: not verified [E].
- Plus the 4 wheel speed sensors (car speed). Wikipedia lists steering wheel angle, yaw rate, lateral acceleration, wheel speed (+ optional roll rate) [V] https://en.wikipedia.org/wiki/Electronic_stability_control; Clemson CVEL: yaw + lateral acceleration give the actual path, compared with the intended path from steering angle and speed [V] https://cecas.clemson.edu/cvel/auto/systems/stability_control.html.
### Logic
- Intended yaw (from steering + speed) vs actual yaw (sensor). Bosch: if they diverge, "ESP® reduces engine torque and brakes individual wheels" [V, search-reported press release https://www.bosch-presse.de/pressportal/us/en/press-release-10688.html; product page says engine power first, then individual wheels, V].
- **Oversteer (thừa lái, đuôi văng)**: actual yaw > intended → brake the **outer front wheel**. **Understeer (thiếu lái, đầu xe trượt thẳng)**: actual yaw < intended → brake the **inner rear wheel** (often both inner wheels) + reduce engine torque [V Wikipedia: "outer front wheel to counter oversteer", inner rear for understeer]. Toyota 1995 VSC release: "braking on the **outward wheel** … adds rotational power in the opposite direction to the skidding"; for a car pushing wide "braking power is applied on each wheel and engine output is reduced" [V] https://global.toyota/en/detail/7887576. Honda VSA: rear slips → brake outer front, "generating outward moment" [V, search-reported] https://global.honda/en/tech/Vehicle_Stability_Assist_VSA/.
### Computed example (Vios, 60 km/h, wet curve R = 50 m) [all C unless marked]
- v = 60 / 3.6 = 16.7 m/s. **Expected yaw rate r = v / R = 0.333 rad/s = 19.1 °/s** → on screen **"≈19 °/s"**.
  - R = 80 m: 11.9 °/s, 0.35 g (less dramatic).
- Lateral acceleration a = v²/R = 5.56 m/s² = **0.57 g** → near the wet-road grip limit (μ ≈ 0.6 [E, ABS research]). ESC also caps the target: r_max ≈ μg / v = 0.6 × 9.81 / 16.7 = 0.35 rad/s = **20 °/s** — the car physically can't do more than ~20 °/s here [C on E].
- Road-wheel angle (low-speed geometry) δ ≈ L/R = 2.55/50 = 0.051 rad = **2.9°**; with a steering ratio ≈ 15 : 1 [E] → **≈ 44° at the steering wheel** [C on E].
- Oversteer moment (illustrative): rear lets go, measured yaw **28 °/s** [E, chosen] vs intended 19 °/s → error **+9 °/s**.
- Corrective yaw moment from braking the outer front: brake force ≈ **3 000 N** [E] × half-track 1.475/2 m [E: Vios track ≈ 1.47–1.48 m, not verified] = **≈ 2 200 N·m** [C on E].
  - Pressure needed: 3 000 × 0.3015 = 905 N·m brake torque → ≈ **50 bar** [C on E] (pump-made).
  - Yaw inertia I_z ≈ m·a·b = 1 180 × 1.02 × 1.53 ≈ **1 840 kg·m²** [E, common approximation] → angular deceleration 2 200 / 1 840 = 1.2 rad/s² = **69 °/s²** → cancels 9 °/s in **≈ 0.13 s** [C on E; ignores tyre-force changes, illustrative only]. ≈ 3 ESP checks at 25/s [C].
  - Side effect: car slows by 3 000 / 1 180 = **2.5 m/s²** while braked [C] — ESP also scrubs speed.
- Simple physics picture: a brake force at the outer front acts **backward**, offset sideways from the centre of mass by half a track → torque = F × d that turns the car **out of** the spin. Understeer: backward force at the inner rear → torque turning the nose **into** the curve.
- Why the outer front for oversteer: it carries the most load in a turn (biggest available brake force) and braking it also trims its side force, both of which reduce the nose-in rotation [E: standard explanation].

## 4. Effectiveness and regulation
### Studies
- **IIHS (1 Sep 2016)**: ESC "reduces fatal single-vehicle crash risk by **about half**", fatal multi-vehicle crash risk by 20 %, fatal single-vehicle **rollover** risk by **75 % (SUVs) / 72 % (cars)**; NHTSA: ESC saved an estimated **4 100 lives in 2010–14** (1 580 in 2014) [V] https://www.iihs.org/news/detail/life-saving-benefits-of-esc-continue-to-accrue.
- **NHTSA 2007 evaluation (DOT HS 810 794)**: fatal rollover involvements −70 % cars / −88 % LTVs; police-reported single-vehicle crashes −26 % cars / −48 % LTVs [V, search-reported] https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/810794. Later NHTSA update: fatal single-vehicle crashes −38 % cars / −56 % SUVs [V via IIHS page].
- **NHTSA Oct 2025 update (DOT HS 813 749)**: first-event single-vehicle rollover risk −47.7 % (adjusted RRR) [V, search-reported] https://rosap.ntl.bts.gov/view/dot/88351.
- **Bosch**: "up to **80 %** of all skidding accidents could be prevented" [V Bosch URL §0] (manufacturer claim).
- Safe on-screen version: "**≈ ½** tai nạn chết người do một xe tự gây ra" (IIHS) or "lật xe ↓ ~70 %". Never mix study numbers.
### Regulation
- **USA**: FMVSS 126, final rule April 2007; phase-in from 1 Sep 2008 (55 % of MY2009), **100 % from 1 Sep 2011 (model year 2012)** [V] https://www.govinfo.gov/content/pkg/FR-2007-04-06/pdf/07-1649.pdf, https://www.law.cornell.edu/cfr/text/49/571.126; phase-in table [V, search-reported] https://www.wikipedia.org/wiki/FMVSS_126.
- **EU**: Regulation (EC) 661/2009 (General Safety Regulation); ESC for **new types from 1 Nov 2011, all new vehicles from 1 Nov 2014** [V, search-reported European Commission vehicle safety page https://transport.ec.europa.eu/transport-themes/smart-mobility/road/application-areas/vehicle-safety-systems_de; Wikipedia ESC gives the same dates, V]. Others: Canada 1 Sep 2011, Australia 1 Nov 2011, NZ 1 Jul 2015, Brazil 1 Jan 2024 [V Wikipedia ESC].
- **Vietnam — NO general ESC mandate found for passenger cars.**
  - QCVN 09:2024/BGTVT (current car safety regulation, via Thông tư 48/2024/TT-BGTVT): could not open the full text to confirm; search found no ESC requirement for M1 [unverified]. Careful: "ESC" in QCVN 109 is an **emission test cycle**, not stability control.
  - Draft **QCVN XXX:2026/BXD** (to replace QCVN 09:2024; Cục Đăng kiểm drafting, public comment) requires ESC "**riêng xe khách giường nằm**" (sleeper coaches only) [V] https://tienphong.vn/xe-khach-giuong-nam-sap-toi-phai-co-he-thong-giam-nguy-co-lat-xe-mat-lai-post1860302.tpo (article 18/07/2026; no effective date, status = draft).
  - Market evidence that it is not mandatory: Hyundai Accent 2024 "1.4 MT Tiêu chuẩn" listed **without** ESC/TCS on bonbanh [V, search-reported] https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-hyundai-accent-1.4-mt-tieu-chuan-2024-15839.
  - → On screen: say nothing about Vietnam law, or at most "Mỹ: bắt buộc từ 2012 · EU: 2014". Do **not** claim "Việt Nam bắt buộc từ 2022/2025".

## 5. Dashboard light and OFF button
- Symbol: car with two wavy skid lines (ISO/FMVSS 126 ESC telltale) [E: standard; FMVSS 126 specifies the ESC malfunction telltale and "ESC OFF" telltale, V Cornell URL above]. Toyota calls it the **slip indicator** [V handbook].
- **Flashing = system working** (normal): Toyota Yaris 2010 manual: "the indicator flashes to indicate that VSC/TRAC have been engaged"; "**A buzzer (intermittent) sounds** to indicate that VSC is operating" [V] https://www.manualsdir.com/manuals/746448/toyota-2010-yaris.html?page=174. Tundra manual: "The slip indicator light will flash while the TRAC/VSC… systems are operating" [V, search-reported]. **Steady light = fault** (with ABS light) [E: standard; handbook says VSC OFF / slip lights "may also illuminate when a malfunction is detected", V].
- **OFF button**: Yaris 2010: "If the vehicle gets stuck in fresh snow or mud, TRAC or VSC may reduce power from the engine to the wheels" → press the **VSC OFF** switch briefly → "TRAC off and VSC on mode", **TRAC OFF** indicator comes on; press again to restore [V same URL]. Hilux manual: turn off to rock the vehicle free [V, search-reported]. Many Toyotas: long press (≈3 s) turns VSC off too; the Vios VN button behaviour **not verified** [E]. Sand: same logic as mud [E].
- Rule for viewers: **leave it on**; switch TRC off only to rock out of mud/sand/deep snow, then switch back on (many cars re-enable at restart) [E].

## 6. Story beats (≈ 64 s, vertical, no narration) — comparison video → catalogue first
HYPERFRAMES.md §1b: two systems = comparison video → **catalogue scene** first, every detail scene carries a position line (e.g. "TCS · 1/2", same colour), and the end card returns to the catalogue. One idea, one viewpoint, one hero number, ≤ 3 labels, title + one subtitle ≤ 36 chars. Each scene adds exactly one new part.
Colours (proposal, keep ABS video's meanings): **blue** = brake fluid/pressure (as ABS); **amber** = engine torque / TCS group; **violet** = ESP group / yaw; **red** = spin, slide, danger; **mint** = grip OK / back on path.

| # | Time | Position line | Title / Subtitle (chars) | Hero number | Visual (one viewpoint) · new part | Labels (≤3) |
|---|---|---|---|---|---|---|
| 1 | 0–5 s | HỆ THỐNG PHANH | **"ABS · TCS · ESP"** / "Chung một bộ chấp hành" (22) | "3 việc" | Catalogue: top-view car, actuator block in the engine bay glows; three chips light up in turn under it: **ABS** (blue, "khi phanh", small "đã xem" tick → links the previous video), **TCS** (amber, "khi tăng tốc"), **ESP** (violet, "khi vào cua"). New part: the shared actuator | "bộ chấp hành" |
| 2 | 5–12 s | TCS · 1/2 | **"Bánh quay trơn"** / "Xe đứng im dù đạp ga" (20) | "30 km/h" at the spinning tyre (car "0 km/h" small) | Outside, real speed: car on a 6 % ramp, front-left wheel on mud spins with mud spray, front-right on concrete still; tachometer up, car doesn't move. New part: none (whole car) | "bùn trơn", "bánh bám" |
| 3 | 12–19 s | TCS · 1/2 | **"Bánh trước nhanh hơn sau"** / "ECU so tốc độ bánh trước – sau" (30) | "262 / 0 v/ph" | Slowed side diagram: front-left tone ring + sensor pulses fast, rear sensor no pulses; two bars in ECU box ("trước" amber, "sau" white) → red "quay trơn!". New part: comparing front vs rear sensor | "cảm biến", "ECU" |
| 4 | 19–29 s | TCS · 1/2 | **"Phanh bánh quay trơn"** / "Mô men dồn sang bánh còn bám" (28) | "×3 lực kéo" (692 → 2 020 N) | Actuator cut-away (same drawing as ABS video): **van cắt** closes, **van hút** opens, pump spins → blue pressure only to the front-left caliper (≈22 bar, unlabelled or small); rpm needle dips (engine torque cut, amber arrow shrinks). Then the torque arrow on the grip-wheel side grows; camera pulls back one-way and the car climbs away; slip light blinks in a corner chip. New part: the two extra valves | "van cắt", "bơm", "bánh bám" |
| 5 | 29–37 s | ESP · 2/2 | **"Vào cua gấp: văng đuôi"** / "Đường ướt, 60 km/h" (18) | "60 km/h" | Outside top view, real speed: wet curve R 50 m, dashed white "hướng lái"; rear steps out, red ghost path spins off (no-ESP). Freeze/hold ≈1.5 s at max slip angle. New part: none (whole car) | "hướng lái", "đuôi văng" |
| 6 | 37–45 s | ESP · 2/2 | **"Tay lái muốn 19, xe quay 28"** / "So góc lái với tốc độ quay xe" (29) | "28 °/s" red (target "19 °/s" mint, small) | Slowed: steering wheel at 44° with angle sensor ring → "muốn 19 °/s"; yaw sensor chip in the console with a rotating arrow → "thật 28 °/s"; two arcs side by side, gap in red. New part: steering-angle + yaw sensors | "cảm biến góc lái", "cảm biến xoay" |
| 7 | 45–54 s | ESP · 2/2 | **"Phanh bánh trước phía ngoài"** / "Mô men kéo đuôi xe về" (21) | "≈2 200 N·m" | Slowed top view: only the outer-front wheel glows blue, backward force arrow, violet curved arrow (yaw moment) opposite the slide; yaw arc falls 28 → 19 °/s, car realigns with dashed path. Optional 2 s mirror inset: understeer → inner rear wheel braked. New part: one-wheel braking as a yaw moment | "phanh 1 bánh", "mô men xoay" |
| 8 | 54–64 s | HỆ THỐNG PHANH | **"Xe đi đúng đường cua"** / "TCS khi tăng tốc · ESP khi vào cua" (34) | "25 lần/giây" (Bosch check rate) — or "≈½" (IIHS) as alternative | Outside real speed: car stays on the curve, slip light flashes (+ intermittent buzzer). End card = back to the catalogue: ABS "không bó khi phanh" · TCS "không quay trơn khi tăng tốc" · ESP "không văng khi vào cua"; small line "đèn nháy = hệ thống đang làm việc". New part: none | — |

- Result rule (§1 "dùng để làm gì"): scene 4 ends with the car **climbing away**, scene 8 with the car **holding the curve**.
- If long, drop in this order: (1) the understeer mirror inset in 7; (2) engine-torque cut as a visual (keep only as rpm sound + needle dip); (3) the slip-light chip in 4 (keep it in 8); (4) the effectiveness number (end card without a number); (5) merge 2 + 3 by zooming into the spinning wheel (saves ~3 s).
- If more time is allowed (~70 s): split 4 into 4a "Bơm tự tạo áp suất" (valves + pump, hero "≈22 bar") and 4b "Vi sai đẩy mô men sang" (hero "×3").
- Title alternatives: scene 3 "Trước nhanh, sau đứng" (21); scene 6 "Xe quay nhanh hơn tay lái" (25).
- The 60 km/h / 19 °/s / 28 °/s and the mud-ramp numbers are model values — use "≈" where tagged [E].

## 7. Vietnamese labels
Systems: **Cân bằng điện tử (ESP / ESC / VSC)** · **Kiểm soát lực kéo (TCS / TRC)** · **Chống bó cứng phanh (ABS)** · **Bộ chấp hành** · **ECU**.
Parts: **Cảm biến tốc độ bánh** · **Vòng răng** · **Cảm biến góc lái** · **Cảm biến xoay** (yaw; long form "cảm biến tốc độ xoay thân xe") · **Cảm biến gia tốc ngang** · **Van cắt** (master cut) · **Van hút** (reservoir/suction) · **Van giữ áp** · **Van giảm áp** · **Bơm** · **Bình tích áp** · **Càng phanh** · **Vi sai** · **Bướm ga** · **Đèn báo trượt** · **Nút TRC OFF / VSC OFF**.
States: **Quay trơn** · **Bánh bám** · **Bùn trơn** · **Đứng im** · **Giảm ga** · **Phanh 1 bánh** · **Thiếu lái** (đầu xe trượt) · **Thừa lái** (đuôi văng) · **Hướng lái** · **Mô men xoay** · **Đúng đường** · **Đèn nháy = đang làm việc**.
Numbers: "30 km/h" · "262 / 0 v/ph" · "×3 lực kéo" · "≈22 bar" · "60 km/h" · "R 50 m" · "≈19 °/s" · "28 °/s" · "44°" (vô lăng) · "0,57 g" · "≈2 200 N·m" · "25 lần/giây" · "≈½".
Formula cards: **"ω = v / R"** (16,7 m/s ÷ 50 m = 0,33 rad/s ≈ 19 °/s) · **"M = F × d"** (3 000 N × 0,74 m ≈ 2 200 N·m).
One-liners: "Phanh bánh trơn → vi sai đẩy lực sang bánh bám" · "Đuôi văng → phanh bánh trước phía ngoài" · "Đầu xe trượt → phanh bánh sau phía trong" · "Sa lầy: tắt TRC để lắc xe ra, rồi bật lại".
Vietnamese decimal commas on screen (0,57 g · 0,33 rad/s).

## 8. Sound ideas (pitched + short real characteristic sounds, ≤ 1 s each, per HYPERFRAMES §4)
- **Engine**: 4-cylinder firing frequency f = 2 × n / 60 → 2 000 rpm = **67 Hz**, 4 000 rpm = 133 Hz [C]. Wheelspin: pitch climbing (driver on gas); **TCS bog**: quick drop 133 → 67 Hz with a slight stutter (ignition retard/cut) — the characteristic "engine bogging" [E sound].
- **Spinning tyre on mud**: tyre rotation 262 rpm = 4.4 Hz; tread slap ≈ 4.4 × ~60 blocks ≈ 260 Hz buzz [C on E] + a short real "mud spray/whirr" if wanted (≤ 1 s).
- **Actuator pump**: short real ABS/ESP pump buzz (a "grrr" ~200–300 Hz motor whine [E]) when the pump starts in scenes 4 and 7; valve "tách" clicks (sine decays, like the ABS video) for van cắt / van hút.
- **Tyre squeal** (scene 5): real short squeal or sine ~1.5–2.5 kHz with vibrato (same as ABS/vi sai) [E], cut off as ESP brakes in scene 7.
- **ESP intervention**: one 25 Hz pulse train (25 checks/s, Bosch) under a low tone [C/E]; **slip-indicator buzzer**: intermittent beep (Toyota manuals mention an intermittent buzzer when VSC operates [V Yaris 2010]) e.g. 2 kHz, 0.1 s on/0.1 s off.
- Sensor ticks: front-left tone ring pulses fast (e.g. 48 teeth [E] × 4.4 rps ≈ 210 Hz ticks, play at slowed rate), rear sensor silent — audible "front vs rear" comparison.
- Background music as previous pieces; pitched swooshes at scene changes; final chord on the end card.

## 9. Caveats / unverified
- Vios VSC/TRC on all 3 trims is from the **current** Toyota VN catalogue; older E trims may lack it. The current car has **rear discs**, not drums like the ABS video.
- Vios-specific: yaw sensor location/type, steering ratio (15 : 1 used), track width (1.475 m used), throttle-by-wire, whether the OFF button disables VSC with a long press — all [E].
- Toyota's valve names (master cut / reservoir cut) are from a **2014 Avalon** diagram in the handbook; the Vios actuator layout is assumed similar [E]. Other makers: "switching valve + suction/high-pressure valve" [E].
- TCS slip target and response time: no authoritative production data; patents only (3–8 % threshold, ~300 ms window) — keep off screen.
- Mud μ 0.1, ramp 6 %, brake torque 400 N·m, ESP brake force 3 000 N, actual yaw 28 °/s, I_z ≈ 1 840 kg·m² are chosen model values [E]; results "×3 lực kéo", "≈22 bar", "≈2 200 N·m", "0,13 s" are [C on E] → show with "≈" or as "minh hoạ".
- Wikipedia states ESC brakes the inner rear for understeer; several real systems brake both inner wheels or the inner front too; Toyota's 1995 release says "each wheel" + engine output for pushing wide. Keep the understeer case as a simple optional inset.
- Effectiveness numbers differ by study, year and vehicle type (IIHS ~½ single-vehicle fatal; NHTSA 26–56 %; rollovers 47–88 %). Quote one source per number.
- EU dates are from the Commission page/Wikipedia (search-reported); US dates from the FMVSS 126 final rule.
- **Vietnam: no confirmed ESC mandate for cars.** Only a 2026 draft for sleeper coaches. QCVN 09:2024 full text not read.
- Bosch "25 times per second" is a manufacturer statement; Toyota VSC loop rate unknown.
