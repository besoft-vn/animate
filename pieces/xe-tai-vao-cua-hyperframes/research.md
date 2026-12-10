# Research: "Xe tải nặng vào cua — vẽ đường đi của từng bánh xe"

Vertical, ~60 s, no narration. Same reference rig as `../xe-tai-nhieu-banh-hyperframes` (đầu kéo 6×4 + sơ mi rơ moóc THACO 3 trục, 6 trục / 22 lốp, ≈ 48 t).

Tags: **[V]** verified in a source (URL given) · **[C]** my calculation from [V]/[E] inputs · **[E]** estimate / typical value / not confirmed in a primary source.
Turn direction for all examples: **rẽ phải** (Vietnam drives on the right, so the dangerous inside of the corner is the right-hand kerb, where motorbikes wait).

Terms for the screen: **bán kính quay vòng**, **tâm quay tức thời**, **chênh lệch bánh xe khi vào cua** (Japanese 内輪差 "naiwasa" = inner-wheel difference; English *off-tracking*), **hành lang quét** (swept path), **lết lốp / mài lốp** (tyre scrub), **trục ảo** (effective axle), **điểm mù**, **mở rộng phần xe chạy trên đường cong**.

---

## 0. Key numbers (one-screen summary)

Worked example: right turn 90°, **outer front wheel on a 12,5 m arc**, low speed (≤ 10 km/h).

| Item | Value | Tag |
|---|---|---|
| Steer angles (Ackermann) | inner **21,7°**, outer **18,2°** | [C] |
| Inner front wheel arc | **R 10,5 m** | [C] |
| Tractor inner rear duals | R 9,8 m → cut **0,8 m** inside the front wheel | [C] |
| Trailer inner rear duals, 90° turn (real, not yet steady) | R ≈ **7,0 m** → cut **≈ 3,6 m** inside the front wheel | [C, simulation] |
| Same, if the turn keeps going (180° / steady circle) | 4,8 m / **5,5 m** cut | [C] |
| Swept path (hành lang quét), 90° | ≈ **6,4 m** wide for a **2,5 m** wide truck (≈ 2,6×, about 2 lanes) | [C] |
| Swept path, steady circle | 13,2 m outer bumper → 4,9 m inner trailer side = **8,3 m** | [C] |
| Tyre scrub: slip angle of first/last trailer axle | **≈ 6° (90° turn) → 12° (steady)**; middle axle ≈ 0° | [C] |
| Sideways drag of each outer tridem tyre per 90° turn | 1,31 m × π/2 ≈ **2,1 m** (tractor tandem 0,675 × π/2 ≈ 1,1 m) | [C] (upper bound) |
| Tyre wear vs slip angle | ∝ **α²** at high load → tridem end axles (2× angle) ≈ **4×** the wear of a tandem's | [V] Lepine/Cebon + [C] |
| High-speed off-tracking (outward) | 0,15–0,25 m (0,5–0,8 ft) on a 183 m curve at 88 km/h | [V] FHWA |

---

## 1. Reference vehicle — top-down drawing table (true scale)

Convention identical to the previous video's `xt-time.js`: **x in mm, 0 = steer axle, + forward**; y = lateral, + to the left (driver's side is left in VN, so for a right turn the inside is −y). All tyres 11.00R20 / 12R22.5: **Ø 1 080 mm, section width 290 mm** [V, see previous research §4.1]; in top view a tyre is a 290 × ~1 080 mm rectangle (its footprint on the road is only ≈ 180–200 mm long).

### 1.1 Longitudinal positions

| Point | x (mm) | Source / note |
|---|---|---|
| Tractor front bumper | **+1 500** | [E] HOWO 6×4 overall 6 800–6 850 mm − wheelbase 4 575 → 2 275 mm of overhangs; split ≈ 1 500 front / 775 rear |
| Steer axle (trục lái) | **0** | |
| Drive axle 1 | **−3 225** | [E] HOWO 6×4 tractor listings: "3225 + 1350 mm" (also 3200+1350, 3200+1400): https://naxintruck.en.made-in-china.com/product/QdYtNZxOfcUs/China-Sinotruck-6X4-Used-HOWO-Tractor-Truck-with-Lowest-Price-for-Sale.html , https://dctxtruck.en.made-in-china.com/product/qJnrgXMPTfYT/China-Sinotruk-HOWO-Tx-6X4-Road-Tractor-Truck.html |
| Drive tandem centre = **tractor virtual axle** | **−3 900** | [C] → tractor effective wheelbase **L₁ = 3,90 m** |
| Drive axle 2 | **−4 575** | tandem spacing **1 350** [E] |
| **Kingpin (chốt kéo / mâm kéo)** | **−3 900** (previous video) | Fifth-wheel "lead" in practice is **0 to ≈ 0,6 m ahead** of the tandem centre [E]: MIL-T-62735 only says the fifth wheel "shall be located forward of the centerline of the bogie" https://mil-spec.tpub.com/MIL-T/MIL-T-62735/MIL-T-6273500032.htm ; drivers report "near bang on between the drives". Effect on all radii below: **< 0,02 m** (it enters as +e²), so keep −3 900 for consistency. |
| Tractor frame end | ≈ −5 350 | [E] |
| Trailer front face | **−2 980** | kingpin set back **920 mm** [E — dimension on the THACO drawing, most likely kingpin → front] |
| Trailer axle 1 | **−11 520** | kingpin → axle 1 **7 620** [V] THACO leaflet https://thacoindustries.com/wp-content/uploads/2025/03/Leaflet-San-3-truc-12-khoa-40-Q345.pdf |
| Trailer axle 2 = **trailer virtual axle** | **−12 830** | spacing **1 310** [V] → kingpin → tridem centre **L₂ = 8,93 m** |
| Trailer axle 3 | **−14 140** | spacing 1 310 [V] |
| Trailer rear | **−15 390** | trailer length **12 410** [V]; overall rig **16,89 m** [C] (= previous video's 16,9 m) |
| 40-ft container on it | 12 192 × 2 438 mm; twist-locks 11 986 × 2 260 mm apart | ISO; the THACO drawing shows 11 986 / 5 853 / 2 260 mm = twist-lock spacings [V drawing, ISO interpretation C] |

Check against the Vietnamese road-design vehicle: TCVN 4054:2005 Bảng 1 "**Xe moóc tỳ**" = **16,50 × 2,50 m, nhô trước 1,20, nhô sau 2,00, khoảng cách trục 4,00 + 8,80 m** [V] https://thayrevanlang.yolasite.com/resources/tcvn4054-2005%20duong%20o%20to-yeu%20cau%20thiet%20ke.pdf — our rig (3,90 + 8,93 m, 16,9 m) is almost exactly the standard design semitrailer. Good argument that the drawing is "the truck roads are designed for".

### 1.2 Lateral positions (y, mm, centre line = 0)

| Part | y (mm) | Source |
|---|---|---|
| Overall width (body, trailer, cab) | **±1 250** (2 500; cab 2 490) | [V] THACO 2 500; Hyundai Xcient tractor 2 490 https://www.hyundai.com/ccontents/carmng/CP00000006/xcient-2025-spec.pdf |
| Steer track (vết bánh trước, tyre centres) | **±1 040** (2 080) | [V] Hyundai Xcient tractor (Korean spec sheet, 윤거 전륜 2 080) same URL; HOWO ≈ 2 020–2 040 [E] |
| Drive track (centre of each dual pair) | **±922** (1 845) | [V] Xcient tractor 윤거 후륜 1 845 |
| Drive dual tyres (inner / outer tyre centres) | **±752 / ±1 092** | [E] dual spacing ≈ 340 mm centre-to-centre for 11.00R20; outer tyre edge 1 092 + 145 = 1 237 ≤ 1 250 ✔ |
| Trailer track (centre of dual pair) | **±920** (1 840) | [V, supplier catalogues] 13 t trailer axle (FUWA/BPW type, THACO uses "Fuwa 13 tấn") "track 1840 mm": https://uttrailerparts.en.made-in-china.com/product/BXpEYHgcHKUW/China-Semi-Trailer-BPW-Fuwa-Axle.html |
| Trailer dual tyres | **±750 / ±1 090** | [E] as above |

---

## 2. One turning centre, every wheel on its own circle; Ackermann

**Principle (low speed, no tyre sideslip):** every wheel rolls perpendicular to the line joining it to one point, the **instantaneous centre of rotation (tâm quay tức thời)**. For a rigid unit the centre lies on the extension of its (virtual) rear axle; the steer wheels are turned so their axes also point at it. Because the inner front wheel is closer to the centre, it must steer more: **Ackermann geometry** — tan δᵢ = L₁/(R − T/2), tan δₒ = L₁/(R + T/2). https://en.wikipedia.org/wiki/Ackermann_steering_geometry

For an articulated rig there are **two** rigid bodies, so two centres that coincide only in a steady circle; during a 90° turn the trailer's centre lags behind (§3.3). For drawing a single frozen moment, one shared centre is fine (steady-state).

Worked example [C], outer front wheel R = 12,5 m, L₁ = 3,90 m, T = 2,08 m:
- Tractor virtual-axle centre radius Rₜ = √(12,5² − 3,9²) − 1,04 = **10,84 m**; steer-axle centre 11,52 m.
- **δ inner = 21,7°, δ outer = 18,2°** (difference 3,5°; "bicycle" angle 19,8°).
- Real trucks have only approximate Ackermann and a maximum lock of roughly **45–50° (inner)** [E], so a 12,5 m turn uses less than half the lock.

### 2.1 Radii of every wheel, steady-state, same turn [C]
(radius from the turning centre to the tyre centre; inner = right side)

| Wheel | Inner tyre R (m) | Outer tyre R (m) | Notes |
|---|---|---|---|
| Steer axle | **10,54** | **12,50** | single tyres, steered 21,7° / 18,2° |
| Drive axle 1 | 9,77 (inner-inner dual) | 11,95 (outer-outer dual) | axle slips **3,6°** |
| Drive axle 2 | 9,77 | 11,95 | slips 3,6° the other way |
| Trailer axle 1 | **5,22** | 7,35 | slips **12,0°** |
| Trailer axle 2 (virtual axle) | **5,05** | 7,23 | ≈ 0° |
| Trailer axle 3 | 5,22 | 7,35 | slips 12,0° the other way |
| Body: tractor front outer corner | — | **13,24** | outermost point of the whole rig |
| Body: trailer inner side (closest point) | **4,89** | — | innermost point of the whole rig |
| Body: trailer rear outer corner | — | 7,82 | tail swing beyond the approach line ≈ **0,05 m** only (rear overhang 2,56 m behind tridem centre) |

So in a steady circle the **front outer corner sweeps 13,2 m and the trailer side 4,9 m: hành lang quét 8,3 m ≈ 3,3 × the vehicle width**.

---

## 3. Off-tracking (low speed): the rear wheels cut inside

### 3.1 Formula
Steady state, rigid units, bicycle model [V] (formula: https://calculator.academy/trailer-offtracking-calculator/ ; concept and definition, FHWA: "Offtracking simply measures the maximum distance between the paths of the steering axle and the axle of the most rearward wheels" https://www.fhwa.dot.gov/reports/tswstudy/TSWwp5.pdf):

  R_rear = √(R_f² − L₁² + e² − L₂²)  and  off-tracking OT = R_f − R_rear

R_f = steer-axle-centre radius, L₁ = tractor wheelbase (to tandem centre), e = kingpin lead ahead of the tandem centre (subtract, since a forward kingpin slightly reduces OT), L₂ = kingpin → trailer tridem centre. "Sum of squares of the wheelbases."

Our rig [C]: R_f = 11,52 → R_rear = √(132,6 − 15,2 − 79,7) = **6,14 m** → **OT = 5,38 m** (axle centres). Tyre-to-tyre (inner front wheel 10,54 vs trailer innermost dual 5,05): **5,5 m**.
TCVN design semitrailer (4,0 + 8,8 m) with the same outer-front-wheel 12,5 m: OT = **5,25 m** [C] — same class.

FHWA caution: "these simple algorithms underestimate the amount of offtracking from vehicles with rear tandem axles or tridem axles" (tyre friction) — real cut-in can be slightly larger [V] same FHWA URL.

### 3.2 But a 90° intersection is not a steady circle — simulation [C]
The trailer follows a "tractrix" and never reaches steady state in a 90° turn. I integrated the exact low-speed kinematics (steer-axle centre: straight → 90° arc R_f 11,52 m → straight; algorithm in §8):

| Turn | Trailer innermost tyre, min R | Cut inside the inner front wheel (10,54 m) | Trailer body min R | Max OT of axle centres |
|---|---|---|---|---|
| **90°** | **6,95 m** | **3,6 m** | 6,79 m | 3,47 m |
| 180° | 5,73 | 4,8 | 5,57 | 4,70 |
| 360° (≈ steady) | 5,13 | 5,4 | 4,97 | 5,29 |

Swept path for the 90° turn: 13,2 m (front outer corner) − 6,8 m (trailer side) ≈ **6,4 m** for a **2,5 m** truck [C]. The tightest point of the trailer path occurs **just after** the cab has finished the turn (the trailer inner wheel reaches R 7,0 m when the cab is ≈ 8 m into the exit road) — i.e. the trailer wheels arrive at the kerb corner when the driver is already looking ahead.

Sensitivity, 90° turn [C]:

| Outer front wheel R | 10 m | 11 m | **12,5 m** | 15 m | 20 m |
|---|---|---|---|---|---|
| Inner front wheel R | 8,13 | 9,09 | **10,54** | 13,00 | 17,96 |
| Trailer innermost tyre R | 4,01 | 5,19 | **6,95** | 9,84 | 15,46 |
| Cut-in | 4,1 | 3,9 | **3,6** | 3,2 | 2,5 m |

Kingpin lead e = 0 / 0,2 / 0,4 / 0,6 m changes the 90° cut-in by ≤ 0,01 m [C] — ignore it in the drawing.

### 3.3 Standards to quote
- **EU (Directive 96/53/EC, Annex I 1.6):** "Any motor vehicle or vehicle combination which is in motion must be able to turn within a swept circle having an outer radius of 12,50 m and an inner radius of 5,30 m" [V] https://legislation.gov.uk/eudr/1996/53/annex/I/data.pdf ; https://eur-lex.europa.eu/eli/dir/1996/53/eng
  - Check [C]: with the outermost body corner on 12,5 m, our rig's trailer side comes to **3,3 m < 5,3 m** → the THACO 40-ft trailer (L₂ 8,93 m) would **not** pass the EU circle; EU trailers keep L₂ ≈ 7,7 m (→ 5,2 m inner). Nice fact but optional.
- **AASHTO Green Book design vehicles** (US): WB-62 (WB-19) and WB-67 (WB-20): minimum design turning radius **45 ft (13,7 m)**, minimum inside radius **7,9 ft (2,4 m)** and **4,4 ft (1,3 m)** respectively (2004 table) [V, secondary] https://chescoplanning.org/MuniCorner/MultiModal/28-Vehicle.cfm ; WB-67 centreline turning radius 41 ft (12,5 m) [V] https://iowadot.gov/design-manual/chapter-6-geometric-design/6a-2-intersection-design-vehicle ; WB-19 kingpin→rear tandem 12,3 m (40,5 ft) [V] https://nap.nationalacademies.org/read/23379/chapter/16 . US trailers are longer (L₂ ≈ 12,3–12,5 m) than VN/EU ones, so they off-track more.
- **Vietnam, TCVN 4054:2005 §5.4 "Độ mở rộng phần xe chạy trong đường cong"** [V] (PDF above): applies when **R ≤ 250 m**; widening on both sides (inside and outside), or one side if difficult; each extra lane beyond two adds ½ of the table value; transition 1 m per ≥ 10 m.

  Bảng 12 — widening for a **two-lane** carriageway (m; the table header says "milimét", clearly a typo):

  | R (m) | 250÷200 | <200÷150 | <150÷100 | <100÷70 | <70÷50 | <50÷30 | <30÷25 | <25÷15 |
  |---|---|---|---|---|---|---|---|---|
  | Xe con | 0,4 | 0,6 | 0,8 | 1,0 | 1,2 | 1,4 | 1,8 | 2,2 |
  | Xe tải | 0,6 | 0,7 | 0,9 | 1,2 | 1,5 | 2,0 | − | − |
  | **Xe moóc tỳ** | **0,8** | **1,0** | **1,5** | **2,0** | **2,5** | − | − | − |

  Sanity check [C]: steady OT of our rig at R 50 m = 0,96 m per vehicle → two lanes ≈ 1,9 m + speed allowance ≈ 2,5 m ✔. Also §11.3.2.1: at junctions "Khi lượng xe kéo moóc trên 20 % dùng xe kéo moóc làm xe thiết kế" [V]. Intersection kerb radii in the urban standard TCVN 13592:2022 could not be fetched (host unreachable) — the 12,5 m example is a reasonable tight urban corner [E].

---

## 4. Tandem / tridem: the axles cannot all roll — tyre scrub (lết lốp)

**Why:** a rigid group of parallel axles has only one line that can pass through the turning centre. The group behaves as if it had one **virtual axle (trục ảo)** near the middle (exactly the middle if loads are equal); the axles in front and behind are forced to roll at a **slip angle α ≈ atan(d / R)**, d = distance from the virtual axle [V concept]: "For an unsteered axle group, the slip angle increases proportionally with the distance between the axle and the 'effective' axle position … more severe abrasive wear on the tyres position at the extremities (first and last axle)" — Lepine, Burgess, Cebon (Cambridge), HVTT 2018 https://hvttforum.org/wp-content/uploads/2019/11/Lepine-EMPIRICAL-ESTIMATION-OF-HEAVY-GOODS-VEHICLE-TYRE-WEAR.pdf

Our rig [C]:

| Group | d of end axles | α, 90° turn (trailer path min R ≈ 11,8 m) | α, steady (R 6,15 m) |
|---|---|---|---|
| Tractor drive tandem (1,35 m) | ±0,675 m | 3,6° | 3,6° |
| Trailer tridem (1,31 m) | ±1,31 m | **≈ 6°** | **≈ 12°** |
| (same trailer if it were a tandem 1,31 m) | ±0,655 m | ≈ 3° | ≈ 6° |

- Lepine et al. simulated a semitrailer in roundabouts (Ø 6–24 m, 5 km/h, 100 kN/axle): slip angles up to about **±10–15°** in a 12 m roundabout; "The front axle of the semi-trailer has the most wear followed by the rear axle"; "for high normal load, the wear increases proportionally the square slip angle" [V] same URL.
- **Direction of drag (for drawing arrows) [C]:** right turn → the **front** axle of the group is dragged **toward the inside** of the corner, the **rear** axle **toward the outside**, the middle axle rolls cleanly. The road pushes back the opposite way → a yaw couple that **resists the turn** (the trailer "doesn't want to turn"; drivers feel it; it also adds off-tracking).
- **How far each end tyre is dragged sideways** [C]: lateral slide ≈ d × (change of trailer heading). For a 90° turn: 1,31 × π/2 ≈ **2,1 m** per tyre on axles 1 and 3 (tractor tandem 1,1 m). Upper bound — the first few cm are absorbed by tyre-tread deflection. A great visual: "mỗi lốp trục đầu và trục cuối bị lết ngang ≈ 2 m mỗi lần rẽ".
- **Lateral force [E]:** above ≈ 5–6° a loaded truck tyre is close to full sliding, so the force approaches μ × load: axle 7,7 t (23 t / 3) × μ 0,6–0,7 → **≈ 45–55 kN per end axle**, in opposite directions 2,62 m apart → resisting moment ≈ 120–140 kN·m.
- **Why tridem is worse than tandem:** end axles twice as far from the virtual axle → 2× slip angle → ≈ **4× wear per end tyre** (wear ∝ α²) [C from V]; and 2 of 3 axles scrub. FHWA: "Adding axles to an axle group (going from tandem axles to tridem axles, for example) has an even greater effect on tire scrub than it has on offtracking. Tire scrub occurs on all tandem, tridem, and other multiple-axle sets whenever a vehicle turns, unless the tires or axles are mounted in a way to allow rotation about a vertical axis" [V] FHWA URL above. "Replacing standard tandem axles with permanent tridem axles … increasing vehicle offtracking and minimum turning radii" [V].
- **Road damage:** NZ Transport Agency research report 347: where tight low-speed turns are made, non-steering axle groups cause **transverse shear forces at the tyre–pavement interface**; more such groups → more pavement wear near intersections and roundabouts [V, search summary; host not reachable for direct reading] https://nzta2.cwp.govt.nz/assets/resources/research/reports/347/docs/347.pdf . FHWA: off-tracking at urban corners "has led to the loss of roadway elements such as guardrail, curbing, lighting fixtures" [V]. Honest framing: the asphalt shoving/ravelling seen at VN intersections also comes from braking/accelerating and heat; scrub is one cause, not the only one.

---

## 5. Solutions

| Solution | How it helps | Numbers [C] | Use in Vietnam |
|---|---|---|---|
| **Trục nâng hạ (lift axle)** | Raise one axle when empty/light → group becomes a tandem → scrub angle halves, wear ≈ ¼. Lifting the **rear** axle also reduces off-tracking; lifting the **front** one increases it. | Lift axle 3: L₂ 8,93 → 8,28 m, steady R_rear 6,15 → **7,01 m** (0,9 m less cut-in), end-axle α 12° → 5,3°. Lift axle 1: R_rear → 5,07 m (worse cut-in), α 7,4°. | Common on Korean trucks (Hyundai Xcient spec lists a "리프팅축" lifting axle, 9 000 kgf, 385/65R22.5 [V] Xcient spec PDF above); seen on some VN 4–5-axle trucks and imported trailers [E]. No VN source found describing them on standard container semitrailers — THACO leaflets list plain leaf-spring Fuwa axles [V THACO]. |
| **Trục tự lựa / tự dẫn hướng (self-steering, caster axle)** | The axle's wheels pivot like a shopping-trolley caster, so it stops scrubbing; usually the last axle of a tridem. Locked when reversing/at speed. | Self-steer axle 3 → virtual axle between axles 1–2: R_rear 7,01 m, α on 1–2 ≈ 5° instead of 12°. | Common in EU/Australia [E]; patents/SAE describe the problem and solution: rigid tandems "tend to keep heading straight in a turn, which causes tyre wear and can damage roads" https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9981689 ; SAE 2011-01-2153 steer laws "to minimize tire scrub" https://saemobilus.sae.org/content/2011-01-2153 . In VN mainly on special lowbed / heavy-haul trailers [E — not confirmed]. |
| **Trục dẫn hướng cưỡng bức (command / forced steer)** | Trailer axles steered by a linkage or hydraulics from the articulation angle; can make the trailer follow the tractor's path almost exactly (near-zero off-tracking) and remove scrub. | Off-tracking → ≈ 0 m possible | Very rare in VN (special transport only) [E]. Lepine's test trailer was exactly this (hydraulic steering) [V]. |
| Driver technique | Turn late and wide, use the adjacent lane, go slowly, check the right mirror for the trailer wheels | FHWA: a semitrailer with a 41-ft kingpin-to-axle "requires use of the adjacent lane on both the approach and destination legs at virtually all 90-degree intersections" [V] | VN press: container trucks "cần tới 2 làn đường để vào cua" [V, search summary] https://oto.com.vn/kinh-nghiem-lai-xe/nho-nhanh-nhung-dieu-quan-trong-khi-di-gan-container-articleid-3clv2wv |

---

## 6. Safety: cut-in, blind spot, swing-out

- **The crescent "vùng chết":** in the 90° example, everything between the inner front wheel's arc (R 10,5 m) and the trailer inner wheels' path (R 7,0 m) is a **≈ 3,6 m-wide crescent** that the front of the truck never touches but the trailer wheels sweep [C]. A motorbike or pedestrian waiting there sees the cab pass safely and is then hit by the trailer wheels. At 10 km/h (2,8 m/s) the trailer's inner wheels reach the corner ≈ **4–5 s after the cab** [C, from the simulation travel ≈ 12–14 m].
- **Blind spot:** the area beside the cab and along the right side of the trailer is hard to see; HCMC traffic police (PC08) after a truck pulled a motorbike under it on Dương Thị Mười, killing a mother and child (3/9/2025): riders should not turn alongside or at the same time as a truck, not pass a truck that has signalled a turn, not stop beside its side at red lights; drivers should use wide-angle mirrors, front convex mirrors, 360° cameras [V] https://tuoitre.vn/canh-sat-giao-thong-tp-hcm-canh-bao-diem-mu-cua-xe-tai-trong-lon-xe-may-de-bi-nuot-chung-20250904170725021.htm . Đắk Lắk police warning after a woman was dragged under a container (3/2026) [V, search summary] https://tuoitre.vn/csgt-dak-lak-khuyen-cao-ve-diem-mu-sau-vu-nguoi-phu-nu-bi-cuon-vao-gam-container-20260302103429231.htm . PLO: "Tránh xa điểm mù của xe tải" https://plo.vn/nhung-dieu-it-biet-ve-tngt-bai-1-tranh-xa-diem-mu-cua-xe-tai-post230436.html
  - **Gap:** I found **no Vietnamese article or statistic that explains the wheel cut-in mechanism** itself ("chênh lệch bán kính bánh xe"); VN warnings talk about "điểm mù" and "cuốn vào gầm". That is a good reason for the video. Japan uses the term 内輪差 and MLIT accident reports on tractor-semitrailers list failure to deal with inner-wheel difference [V] https://www.mlit.go.jp/report/press/content/001751439.pdf (rule of thumb for cars ≈ ⅓ wheelbase [V] https://www.asahi-kasei.co.jp/akcreate/data/news/202509_monthly_report.pdf ). For our rig the cut is ≈ 3,6 m ≈ 0,28 × the 12,8 m (3,9 + 8,93) total wheelbase.
- **Swing-out before the turn:** to keep the trailer wheels off the kerb, drivers first move **left** (away from the corner) or enter the junction further before steering right. That opens a gap on the right which motorbikes fill — exactly into the crescent. Message for the screen: "Xe tải đánh lái rộng sang trái = sắp rẽ phải — đừng chen vào bên phải." [E, standard defensive-driving advice; consistent with FHWA lane-use statement].
- **Front swing:** the outer front corner sweeps 13,2 m, ≈ 0,7 m outside the outer front wheel [C]; tail swing of this trailer only ≈ 0,05 m [C].
- **High-speed off-tracking (outward), briefly:** at speed the trailer drifts **outward** relative to the tractor because the tyres need slip angles for the lateral acceleration. Simulations: **0,5–0,8 ft (0,15–0,25 m)** net outward for semitrailers on a 600-ft (183 m) curve at 55 mph (88 km/h); drivers can eliminate it by slowing down; it matters on ramps taken above design speed (kerb strikes, rollover) [V] FHWA URL above.

---

## 7. What the tyre marks look like (vệt bánh xe)

- **Steer wheels and middle trailer axle:** roll cleanly — normally **no visible mark**; on dusty/wet surfaces a thin clean arc. Draw as thin dashed arcs.
- **End axles of the tridem (and both drive axles, weaker):** **scuff / scrub marks** — curved dark bands of smeared rubber, often with **striations** (fine stripes) running **diagonally across the band**, at roughly the slip angle (≈ 6–12° to the arc here), plus rubber crumbs collected at the inside of the corner. Accident-reconstruction terminology: yaw/scuff marks are made by a tyre "rotating and sliding sideways" [V, general] https://pinow.com/articles/2399/tire-marks-their-role-in-accident-reconstruction-investigations ; striation direction relates to tyre forces https://www.jsheld.com/uploads/The-Relationship-Between-Tire-Mark-Striations-and-Tire-Forces.pdf . (I found no source describing tandem turning marks specifically — the description is inferred [E].)
- **At the kerb corner:** black rubber smears on the kerb face, chipped kerb tops, broken bollards/signs [V FHWA: loss of "curbing, lighting fixtures"].
- Drawing suggestion: steer wheels — white thin arcs; trailer axle 2 — thin arc; axles 1 & 3 — wider grey band with short diagonal hatch lines and small arrows (axle 1 hatch leaning inward, axle 3 outward).

---

## 8. Path coordinates for the 90° example (true scale) and how to compute them

World frame (m): **x to the right (exit direction), y forward (approach direction)**. Steer-axle centre drives up the line x = 0, starts the arc at (0, 0), turns right on a circle of **R 11,516 m around C = (11,516; 0)**, ends heading +x at (11,52; 11,52). Outer front wheel = left wheel (R 12,50), inner front wheel = right wheel (R 10,54). [C]

| Steer-axle progress | Outer front wheel | Inner front wheel | Tractor inner rear dual (axle 2) | Trailer axle 1 inner dual | Trailer axle 3 inner dual (dist. to C) | Articulation angle |
|---|---|---|---|---|---|---|
| 0° | (−1,04; 0,00) | (1,04; 0,00) | (1,09; −4,58) | (1,09; −11,52) | (1,09; −14,14) 17,57 | 0,0° |
| 15° | (−0,64; 3,06) | (1,43; 2,90) | (1,12; −1,67) | (1,11; −8,54) | (1,09; −11,16) 15,27 | 4,0° |
| 30° | (0,54; 6,02) | (2,55; 5,50) | (1,44; 1,06) | (1,24; −5,68) | (1,10; −8,30) 13,31 | 11,6° |
| 45° | (2,45; 8,62) | (4,30; 7,67) | (2,24; 3,58) | (1,60; −3,02) | (1,24; −5,61) 11,71 | 19,4° |
| 60° | (4,98; 10,66) | (6,54; 9,29) | (3,57; 5,81) | (2,25; −0,60) | (1,57; −3,13) 10,43 | 26,1° |
| 75° | (7,95; 11,98) | (9,12; 10,27) | (5,37; 7,64) | (3,21; 1,52) | (2,15; −0,87) 9,41 | 31,7° |
| 90° (arc ends) | (11,17; 12,50) | (11,86; 10,54) | (7,57; 8,96) | (4,46; 3,30) | (2,99; 1,13) 8,60 | 36,3° (max) |
| +4 m straight | (15,39; 12,55) | (15,64; 10,48) | (11,11; 9,87) | (6,62; 5,21) | (4,64; 3,49) 7,71 | 34,0° |
| +8 m | (19,47; 12,56) | (19,56; 10,48) | (14,99; 10,22) | (9,43; 6,77) | (7,12; 5,53) **7,07 (closest)** | 25,7° |
| +12 m | (23,50; 12,56) | (23,53; 10,48) | (18,96; 10,35) | (12,76; 7,97) | (10,28; 7,12) 7,23 | 17,9° |
| +16 m | (27,51; 12,56) | (27,52; 10,48) | (22,95; 10,40) | (16,40; 8,81) | (13,84; 8,25) 8,57 | 12,0° |
| +20 m | (31,51; 12,56) | (31,52; 10,48) | (26,94; 10,41) | (20,22; 9,38) | (17,62; 9,02) 10,89 | 7,8° |

(The overall closest approach of any trailer inner tyre to C is 6,95 m, slightly before the +8 m row.)

**Algorithm (exact low-speed kinematics, deterministic, cheap — put it in `render(t)`)** [C]:
```
P = steer-axle centre (follows the prescribed path, step ds ≈ 2–5 mm)
Q = tractor virtual axle (tandem centre), |P−Q| = L1 = 3.90
T = trailer virtual axle (axle 2),        |K−T| = L2 = 8.93,  K = kingpin = Q (+ e·u, e = 0)
each step:  u = normalize(P − Q);  Q = P − L1·u      // tractor heading u
            K = Q;  v = normalize(K − T);  T = K − L2·v  // trailer heading v
wheel = axleCentre ± along·heading + side·rightNormal(heading)   // rightNormal(h) = (h.y, −h.x)
```
Start with the rig straight on the approach line. Precompute the path once and index by time.

---

## 9. Uncertain numbers (flag list)

1. **Tractor**: HOWO 6×4 wheelbase 3 225 + 1 350 mm is from export listings (variants 3 200 + 1 350, 3 200 + 1 400, 3 400 + 1 350); front overhang 1,5 m estimated. Track widths are from the **Hyundai Xcient** Korean spec (6×2 tractor), used as representative. [E]
2. **Kingpin lead** e: 0 used (as in the previous video); real 0–0,6 m. Effect on radii ≤ 0,02 m.
3. **920 mm** on the THACO drawing taken as kingpin → trailer front. [E]
4. Trailer track 1 840 mm from supplier catalogues of 13 t axles, not from THACO. Dual spacing 340 mm [E].
5. All radii use the rigid bicycle model; FHWA notes it **underestimates** off-tracking of tandem/tridem rigs — real cut-in may be a few tens of cm larger.
6. Lateral forces (45–55 kN per end axle) and "≈ 2 m sideways drag" are upper-bound estimates assuming full sliding.
7. AASHTO numbers come from secondary pages (2004/2011 editions), not the current Green Book.
8. TCVN 4054:2005 text read from a non-official PDF copy (personal site), matches the snippet on atld.vn/thuvienphapluat; Bảng 12 header unit "milimét" is a typo for metres.
9. No VN statistic on right-turn "cut-in" crashes found; VN sources only discuss "điểm mù". Use of self-steering/lift axles in VN is not documented in sources found.
10. Not reachable this session: NZTA report 347 (host blocked), TCVN 13592:2022 PDF (proxy 502), QCVN 11 draft (TLS chain).

## Sources (all accessed 10/12/2026)
- THACO 3 trục 40' 12 khóa leaflet: https://thacoindustries.com/wp-content/uploads/2025/03/Leaflet-San-3-truc-12-khoa-40-Q345.pdf
- Hyundai Xcient 2025 spec (Korean): https://www.hyundai.com/ccontents/carmng/CP00000006/xcient-2025-spec.pdf
- HOWO 6×4 listings: https://naxintruck.en.made-in-china.com/product/QdYtNZxOfcUs/China-Sinotruck-6X4-Used-HOWO-Tractor-Truck-with-Lowest-Price-for-Sale.html , https://dctxtruck.en.made-in-china.com/product/qJnrgXMPTfYT/China-Sinotruk-HOWO-Tx-6X4-Road-Tractor-Truck.html
- 13 t trailer axle track 1 840: https://uttrailerparts.en.made-in-china.com/product/BXpEYHgcHKUW/China-Semi-Trailer-BPW-Fuwa-Axle.html
- MIL-T-62735 fifth-wheel location: https://mil-spec.tpub.com/MIL-T/MIL-T-62735/MIL-T-6273500032.htm
- TCVN 4054:2005 (PDF copy): https://thayrevanlang.yolasite.com/resources/tcvn4054-2005%20duong%20o%20to-yeu%20cau%20thiet%20ke.pdf ; listing: https://thuvienphapluat.vn/TCVN/giao-thong/tcvn-4054-2005-duong-oto-yeu-cau-thiet-ke-901834.aspx
- FHWA/Battelle TS&W Working Paper 5 (1998): https://www.fhwa.dot.gov/reports/tswstudy/TSWwp5.pdf
- Off-tracking formula: https://calculator.academy/trailer-offtracking-calculator/
- EU Directive 96/53/EC Annex I: https://legislation.gov.uk/eudr/1996/53/annex/I/data.pdf , https://eur-lex.europa.eu/eli/dir/1996/53/eng
- AASHTO design vehicles (secondary): https://chescoplanning.org/MuniCorner/MultiModal/28-Vehicle.cfm , https://iowadot.gov/design-manual/chapter-6-geometric-design/6a-2-intersection-design-vehicle , https://nap.nationalacademies.org/read/23379/chapter/16
- Ackermann: https://en.wikipedia.org/wiki/Ackermann_steering_geometry
- Lepine, Burgess, Cebon, tyre wear vs slip angle: https://hvttforum.org/wp-content/uploads/2019/11/Lepine-EMPIRICAL-ESTIMATION-OF-HEAVY-GOODS-VEHICLE-TYRE-WEAR.pdf
- NZTA research report 347 (search summary): https://nzta2.cwp.govt.nz/assets/resources/research/reports/347/docs/347.pdf
- Self-steering bogie patent: https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9981689 ; SAE 2011-01-2153: https://saemobilus.sae.org/content/2011-01-2153
- Tuổi Trẻ 4/9/2025 (CSGT TP.HCM, điểm mù): https://tuoitre.vn/canh-sat-giao-thong-tp-hcm-canh-bao-diem-mu-cua-xe-tai-trong-lon-xe-may-de-bi-nuot-chung-20250904170725021.htm
- Tuổi Trẻ 2/3/2026 (CSGT Đắk Lắk): https://tuoitre.vn/csgt-dak-lak-khuyen-cao-ve-diem-mu-sau-vu-nguoi-phu-nu-bi-cuon-vao-gam-container-20260302103429231.htm
- PLO, điểm mù xe tải: https://plo.vn/nhung-dieu-it-biet-ve-tngt-bai-1-tranh-xa-diem-mu-cua-xe-tai-post230436.html
- oto.com.vn, container needs 2 lanes: https://oto.com.vn/kinh-nghiem-lai-xe/nho-nhanh-nhung-dieu-quan-trong-khi-di-gan-container-articleid-3clv2wv
- MLIT (Japan) accident report, 内輪差: https://www.mlit.go.jp/report/press/content/001751439.pdf ; Asahi Kasei note: https://www.asahi-kasei.co.jp/akcreate/data/news/202509_monthly_report.pdf
- Tyre-mark terminology: https://pinow.com/articles/2399/tire-marks-their-role-in-accident-reconstruction-investigations , https://www.jsheld.com/uploads/The-Relationship-Between-Tire-Mark-Striations-and-Tire-Forces.pdf
