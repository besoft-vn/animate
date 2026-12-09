# Research: "Các hệ thống treo phổ biến" · reference car Toyota Vios 1.5G CVT (bản Việt Nam: treo trước MacPherson, treo sau dầm xoắn, lốp 185/60R15)

Tags: [V] verified (with URL) · [C] calculated (formula shown) · [E] estimate / typical value, NOT data for the reference car. Date: 2026-12-09.
Notes are in English; everything in "quotes" or **bold Vietnamese** is meant for the screen. Format: vertical 9:16, ≈ 55 s, **no narration**, 6–7 scenes (HYPERFRAMES.md §1b: one idea per scene, one hero number ≥ 64 px, ≤ 2–3 labels). Channel: "Vạn vật vận hành như thế nào".
**Do NOT name any textbook or school course on screen.** Vietnamese technical terms are fine: **hệ thống treo phụ thuộc / độc lập**, **phần tử đàn hồi**, **giảm chấn (giảm xóc)**, **thanh ổn định (thanh cân bằng)**, **bộ phận dẫn hướng** (tay đòn, càng chữ A), **rotuyn**, **nhíp lá**, **lò xo trụ**, **thanh xoắn**, **bầu hơi / lò xo khí**, **dầm xoắn**, **khối lượng được treo / không được treo**.
Fetch notes: toyota.com.vn brochure PDF read directly (pdftotext). paultan.org, kyb.com, brakeandfrontend.com returned 403; bonbanh.com figures are "search-reported" (search-engine summary of the page) unless stated.

## 0. Reference car

Choice: **Toyota Vios 1.5G CVT (bản Việt Nam, đời 2023)** — the best-selling small sedan in VN for years; it shows the two most common passenger-car layouts in one car: **MacPherson (độc lập) trước + dầm xoắn (bán phụ thuộc) sau**. Note: the VN 2023 Vios is still the 3rd-gen facelift (wheelbase 2 550 mm); the Malaysian 2023 "AC100" Vios is a different car (wheelbase 2 620 mm) — do not mix specs.

| Item | Value | Tag / source |
|---|---|---|
| Suspension | **"Độc lập Macpherson / Dầm xoắn"** (trước / sau) | [V] Toyota VN catalogue https://www.toyota.com.vn/PDFs/7998F56DE52DEC3E2F464597F5EDF92D.pdf (spec table "Hệ thống treo Trước/ Sau") |
| Tyres | **Mâm đúc 185/60R15** | [V] same |
| Dimensions | **4 425 × 1 730 × 1 475 mm**, wheelbase **2 550 mm**, ground clearance **133 mm**, turning radius 5,1 m | [V] same |
| Brakes | Đĩa thông gió 15" trước / đĩa đặc sau | [V] same |
| Engine | 1 496 cc, 79 kW (106 hp) / 6 000 rpm, 140 Nm | [V] same |
| Curb weight | **≈ 1 105 kg** (trọng lượng bản thân, 1.5G CVT 2021); gross **1 550 kg** | [V, search-reported] https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-1.5g-cvt-2021-12831 ; 2023 page lists gross 1 550 kg only https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-g-1.5-cvt-2023-15075 |
| Weight split | ≈ **61 % trước / 39 % sau** (FWD, engine in front) | [E typical FWD small sedan] |
| Track width | ≈ 1,47 m trước / sau | [E — not in VN catalogue] |
| Spring rates, damper length, wheel travel | **not published** — see §4 for estimates | [E / C] |

### Tyre geometry [C]
185/60R15: sidewall = 0,60 × 185 = **111 mm**; rim Ø = 15 × 25,4 = 381 mm → overall Ø = 381 + 2 × 111 = **603 mm**; width **185 mm**.

## 1. What a suspension does (purpose, physics)

### 1.1 Jobs
1. **Nối bánh xe với thân xe** and guide the wheel (bộ phận dẫn hướng: tay đòn, rotuyn) — the wheel may move up/down but not wander forward/sideways.
2. **Đỡ trọng lượng xe** (phần tử đàn hồi: lò xo / nhíp / thanh xoắn / bầu hơi).
3. **Hấp thụ va đập**: the spring stores the bump energy, the **giảm chấn** turns the oscillation into heat.
4. **Giữ lốp bám đường** (tyre contact force must not drop to zero → steering + braking).
5. **Thanh ổn định** limits body roll in corners.
Comfort (soft) vs handling/bám đường (firm) is always a compromise: "a high or firm damping rate is desirable to reduce the effect of wheel hop on driving stability … while a low or soft damping rate is desirable to dampen the relatively lower frequency of the body" [V, search-reported, damper-control patent US11052720 https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11052720].

### 1.2 Sprung vs unsprung mass (khối lượng được treo / không được treo)
- **Được treo:** body, engine, people — everything above the springs.
- **Không được treo:** wheel, tyre, brake disc/caliper, hub, part of arms/springs. Small = better (the wheel can follow the road without dragging the body).
- Textbook quarter-car example for a large saloon: **sprung M = 300 kg, unsprung m = 30 kg, Ks = 20 000 N/m, tyre Kt = 160 000 N/m, Cs = 1 500 Ns/m** [V] https://bamason2.github.io/ttc066-module/notes/Section_5.html (Oxford Brookes vehicle dynamics notes). Ratio ≈ **10 : 1**.

### 1.3 Two natural frequencies
- **Thân xe (body bounce): ≈ 1–1,5 Hz** for comfort; patents cite "basic ride frequency of approximately 1–2 Hz" and 0,8–2 Hz [V, search-reported, US5392882 https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5392882]. Why ≈ 1 Hz: close to the rhythm of walking (≈ 1–2 steps/s) — the body is used to it; 4–8 Hz is where humans are most sensitive to vertical vibration (organs resonate; ISO 2631 weighting) [E, general knowledge — ISO 2631 not fetched], so the body must sit far below that.
- **Bánh xe nảy (wheel hop): ≈ 10–15 Hz**; "Expected in the range 11 – 13 Hz" [V Brookes notes]; "approximately 12–14 Hz" [V, search-reported, US8452552 https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8452552].
- The **≈ 10× gap** is the whole trick: a fast bump (wheel side, ~10 Hz) passes almost unfelt through a slow body (~1,3 Hz).

### 1.4 Spring alone vs spring + damper
- Damping ratio of road cars: "**Typically, a damping ratio of between 0.2 and 0.4 is achieved**" [V Brookes notes]; their saloon example gives ζ ≈ 0,32.
- Damper principle: "All hydraulic shock absorbers work by the principle of converting kinetic energy (movement) into thermal energy (heat). Fluid is forced through restricted outlets and valve systems" [V, search-reported, Tire Review https://www.tirereview.com/twin-tube-advantage/].
- Decay numbers [C], logarithmic decrement Λ = 2πζ / √(1 − ζ²), amplitude after each full cycle × e^(−Λ); first overshoot after release = e^(−πζ/√(1−ζ²)):

| Case | ζ | Amplitude left after 1 cycle | First overshoot | Cycles to fall below 10 % |
|---|---|---|---|---|
| Good damper | 0,3 | e^(−1,98) = **14 %** | **37 %** (one visible rebound) | **≈ 1,2** |
| Worn damper (hết dầu) | 0,05 | e^(−0,315) = **73 %** | 85 % | ln 0,1 / −0,315 ≈ **7** |
| No damper (only tyre/bushing friction) | ≈ 0,02 [E] | 88 % | 94 % | ≈ **18** |
→ On screen: **"Chỉ lò xo: nhún ≈ 18 lần"** vs **"Có giảm chấn: ≈ 1 lần"** (label the 18 as ước tính if used; the ζ = 0,3 → ~1 rebound is solid).

## 2. Core parts (cấu tạo)

### 2.1 Phần tử đàn hồi
| Part | Where | Notes |
|---|---|---|
| **Lò xo trụ** (coil) | Almost all cars (Vios front strut + rear beam; Ranger/Hilux front) | Only carries vertical load; needs arms to locate the wheel. |
| **Nhíp lá** (leaf spring) | Pickups' rear (Hilux "nhíp lá", 6 lá per a dealer), trucks | Spring **and** locator in one: the leaf pack bolts the axle to the frame; leaves rub → some inherent friction damping; strong, cheap, carries big loads; stiff/bumpy when empty. Hilux "lá nhíp 6 lá" [V, search-reported, dealer https://toyotatancang.com.vn/?p=2770]. |
| **Thanh xoắn** (torsion bar) | Old pickups' front (e.g. older Hilux/D-Max), some vans; the **cross-beam of a dầm xoắn** also works as a torsion spring | A steel bar twisted by an arm. |
| **Bầu hơi / lò xo khí** (air spring) | Buses (Thaco Garden 79s: "treo khí nén 6 bầu (2 trước, 4 sau)"; Thaco Cruizer 6 bầu hơi), luxury cars | Rubber bellows of compressed air; height kept constant at any load by adding/releasing air [V, search-reported, znews https://znews.vn/truong-hai-ra-mat-xe-bus-the-he-moi-thaco-garden-79s-post874825.html ; sggp https://www.sggp.org.vn/thaco-cruizer-lua-chon-moi-trong-dong-xe-bus-ghe-ngoi-cao-cap-post795886.html]. |

### 2.2 Giảm chấn (giảm xóc, "phuộc")
- **Ống thuỷ lực:** a rod + piston with small holes/shim valves moves in oil. Oil squeezed through tiny passages → resistance ∝ speed → heat.
- **Twin-tube (hai lớp vỏ):** inner tube with piston, outer tube = reservoir; on compression oil goes through a **base valve** into the outer tube; gas charge low (≈ 35–150 psi); cheaper; must be mounted roughly upright. **Mono-tube (một lớp vỏ):** single tube, **floating piston** separates oil from high-pressure gas (Bilstein ≈ 360 psi); resists foaming, any orientation, costlier [V, search-reported, Tire Review + Tire Rack https://www.tirerack.com/suspension/includes/brand_page/koni_choosing.jsp]. Most economy cars (Vios-class) use twin-tube [E].
- **Nén (compression) vs trả (rebound):** car dampers are tuned **firmer in rebound** — rebound controls the body (sprung mass); hard compression makes the ride jerky [V, search-reported, Grassroots Motorsports https://grassrootsmotorsports.com/articles/how-shocks-work ; eng-tips thread]. A fixed "2:1 / 70:30" ratio is a rule of thumb, not verified [E].
- Visual: two one-way valve symbols on the piston — big opening when nén (oil flows easily), small when trả (oil forced through a narrow hole). Oil arrows + colour shift blue → orange (heat).

### 2.3 Others
- **Thanh ổn định (thanh cân bằng):** a U-shaped torsion bar linking left and right; "When the left and right wheels move together the bar simply rotates … When the wheels move relative to each other, torsion forces cause the bar to twist"; on a one-wheel bump it passes part of the force to the other wheel [V] https://en.wikipedia.org/wiki/Anti-roll_bar .
- **Tay đòn / càng chữ A, rotuyn (khớp cầu), cao su (bạc lót) giảm chấn:** locate the wheel; rubber bushings isolate small vibrations/noise.
- **Ụ cao su hạn chế hành trình** (bump stop) at end of travel [E general].

## 3. Common types (with VN-market examples)

| Type | Class | Example (VN) | Source | One-wheel bump behaviour | Pros | Cons |
|---|---|---|---|---|---|---|
| **Cầu cứng + nhíp lá** | Phụ thuộc | **Rear of Toyota Hilux 2024** ("Tay đòn kép / Nhíp lá"), **rear of Ford Ranger** XLS/Wildtrak 2023 ("nhíp lá"), trucks | [V, search-reported] https://bonbanh.com/thong-so-ky-thuat-xe-toyota-hilux-nam-2024 ; https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-ford-ranger-xls-2.0l-4x2-mt-2023-14758 | One rigid axle tube: wheel A rises → whole axle tilts → **wheel B tilts too** (camber of both changes), body rocks sideways | Very strong, cheap, carries ≈ 1 tấn cargo, ground clearance stays constant | Heavy unsprung mass, bouncy when empty, worse comfort/bám đường on bumps |
| **Dầm xoắn** (thanh xoắn / "thanh cân bằng CTBA") | **Bán phụ thuộc** | **Rear of Toyota Vios** [V Toyota VN]; **Hyundai Accent 2024** ("Thanh cân bằng (CTBA)") [V, search-reported https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-hyundai-accent-1.4-mt-tieu-chuan-2024-15839]; **Kia Morning** ("Thanh xoắn") [V, search-reported https://bonbanh.com/thong-so-ky-thuat-xe-kia-morning-nam-2024]; **Mazda3 since 2019** (switched from multi-link) [V, search-reported https://www.carsguide.com.au/car-news/2019-mazda-3-to-adopt-torsion-beam-rear-suspension-for-refinement-58696] | H/C-shaped beam; "the cross beam … twisting as the arms move up and down relative to each other"; "the two wheels can move relative to each other, but their motion is still somewhat inter-linked" [V https://en.wikipedia.org/wiki/Twist-beam_rear_suspension] → wheel B **feels part** of the bump | Cheap, simple, light, compact (more boot / rear seat space), no separate anti-roll bar needed [V Wikipedia] | Limited camber control, harsher on sharp bumps, alignment not adjustable [V Wikipedia] |
| **MacPherson** | Độc lập | **Front of Vios** [V], Accent, Morning, Mazda3, Civic, CR-V… nearly all small/mid FWD cars | [V] Toyota VN; bonbanh | Strut = coil spring wrapped around the damper, top mount to body, **one lower arm + rotuyn**; wheel B unaffected (except via anti-roll bar); **camber changes as wheel moves** ("vertical wheel movement inevitably changes camber, sideways movement, or both") | Cheap, compact, leaves width for a transverse engine; "almost ubiquitous" [V https://en.wikipedia.org/wiki/MacPherson_strut]; first production car 1950 Ford Consul, inventor Earle S. MacPherson [V same] | Less camber control than double wishbone; tall (needs high strut tower) |
| **Tay đòn kép** (double wishbone, 2 càng A) | Độc lập | **Front of Ford Ranger** ("tay đòn kép, lò xo trụ, thanh cân bằng") and **front of Hilux** | [V, search-reported] bonbanh Ranger 2023 / Hilux 2024 | Upper + lower arm (upper shorter) → wheel stays nearly upright; can hold ≈ 0 camber in one-wheel bump [V, search-reported, patent US4854603 https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4854603] | Best tyre contact, strong (pickups, SUVs, sports cars) | More parts, more space, costlier |
| **Đa liên kết** (multi-link, 4–5 links) | Độc lập | **Rear of Honda Civic 2022/2024** ("Đa liên kết" / "Liên kết đa điểm") | [V, search-reported] https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-honda-civic-g-1.5-at-2024-15833 | Each link controls one direction → engineers tune camber/toe separately; wheel B unaffected | Comfort + handling, quiet | Expensive, many bushings |
| **Treo khí nén (bầu hơi)** | Usually độc lập or cầu cứng with air springs | **Xe khách** (Thaco Garden 79s 6 bầu, Thaco Cruizer 6 bầu hơi); luxury cars (Mercedes S-Class Airmatic [E general]) | [V, search-reported] znews, sggp above | Depends on linkage; air spring keeps ride height constant with load | Comfort, height control, constant frequency with load | Compressor, leaks, cost |

Uncertain: CR-V 2024 VN rear layout not confirmed by a fetched source (multi-link is almost certain [E]). Honda Accord older double-wishbone front not checked → don't use. Ranger Raptor uses coil-spring Watts-link rear, not leaf — don't use Raptor as the leaf example.

**Best teaching pair:** **Ford Ranger / Hilux** = **độc lập (tay đòn kép) trước + phụ thuộc (nhíp lá) sau** in one car → perfect for the "phụ thuộc vs độc lập" scene. **Vios** = MacPherson + dầm xoắn → the "xe con phổ biến" scene.

### 3b. Geometry numbers computed for the video [C] (added after review 1)
All three are illustrative geometry, not measured on a real car; on screen they carry "≈" and, where the geometry itself is assumed, "minh hoạ".
- **Twist-beam twist ≈ 10°** [C]: trailing arm length body bush → hub L ≈ 470 mm [E, illustrative], one wheel rises h = 80 mm, the other stays. Arm rotation = asin(h / L) = asin(80 / 470) ≈ 9,8° (exact solver with the bush 38 mm above the hub: 9,9°). The beam is welded to both arms, so its two ends are rotated 9,8° relative to each other → **"xoắn ≈ 10°"**, caption "bánh lên 8 cm (minh hoạ)".
- **Camber in a 4° body roll, front view** [C, 2-D linkage solver in index.html (`linkage()`), illustrative geometry in mm, x outboard, y up, wheel centre (0; 301,5), roll centre (−735; 250), the arm angle is solved so the tyre still touches the road]:
  - MacPherson: lower arm pivot (−420; 190) → ball joint (−50; 150), strut top fixed in the body at (−200; 900). Body rolls 4° → wheel camber vs road = **+3,06°** (leans with the body; the strut only recovers ≈ 1°) → **"≈ 3°"**.
  - Double wishbone: lower arm (−420; 170) → (−40; 140), short upper arm (−250; 450) → (−40; 540) (upright vertical, upper arm 228 mm vs lower 381 mm). Body rolls 4° → camber vs road = **−0,04°** → **"≈ 0°"**, caption "bánh gần như thẳng" (not "luôn": it depends on the arm lengths; real cars keep a small change).
- **Steering angle ±25°** shown on the MacPherson strut is illustrative (typical road-wheel lock is ≈ 30–38° [E]); caption "minh hoạ".
- Ending (scene 7) pothole 80 cm × 12 cm at 30 km/h, same quarter-car model as §4: Vios front wheel −92…+37 mm, body point ≤ 27 mm; Ranger front wheel −85…+29 mm, body ≤ 26 mm [C, simulation in ht-time.js].

### Rigid axle tilt [C]
Pickup rear track ≈ 1,55 m [E]. One wheel rises 80 mm → axle tilts atan(0,08 / 1,55) = **≈ 3°** → both wheels lean 3°; body rocks. Independent: the other wheel stays at 0°. On screen: **"≈ 3°"** (mark ≈; geometry, not a measured figure).

## 4. Vios corner — numbers for drawing at true proportion

| Item | Value | Tag |
|---|---|---|
| Front axle load | 1 105 × 0,61 ≈ 674 kg → **≈ 337 kg / bánh** | [C on E split] |
| Front unsprung | ≈ 35–40 kg (wheel+tyre ≈ 17 kg, disc/caliper/hub/knuckle ≈ 15 kg, ½ arm/strut) | [E] |
| Front sprung per corner | **≈ 300 kg** | [C/E] |
| Rear corner | 1 105 × 0,39 / 2 ≈ 215 kg, unsprung ≈ 30 kg → sprung ≈ 185 kg | [C/E] |
| Target body frequency | front ≈ 1,3 Hz, rear ≈ 1,4 Hz (rear usually a bit higher) | [E within 1–1,5 Hz V range] |
| Front wheel rate | k = m(2πf)² = 300 × (2π·1,3)² = 300 × 66,7 ≈ **20 000 N/m = 20 N/mm (≈ 2 kg/mm)** | [C] |
| Front spring rate | MacPherson motion ratio ≈ 0,9–1 → spring ≈ **20–25 N/mm** | [C/E]. Sanity: aftermarket coilovers for Vios are stiffer — BC Racing (old NCP10/12) 4 kg/mm F / 3 kg/mm R [V, search-reported https://www.springrates.com/products/bc-racing-ds-series-coilovers-2000-2005-toyota-vios-fwd-ncp10-ncp12]; MaXpeedingRods 2013+ kit 6 kg/mm F — stock must be softer ✔ |
| Check | f = (1/2π)√(k/m) = (1/6,283) × √(20 000/300) = 8,16/6,283 = **1,30 Hz**; with k = 25 N/mm → 1,45 Hz; tyre in series (≈ 200 N/mm) lowers 20 N/mm → 18,2 N/mm → **1,24 Hz** | [C] |
| Rear wheel rate | 185 × (2π·1,4)² = 185 × 77,4 ≈ **14 N/mm** | [C] |
| Body period | 1 / 1,3 ≈ **0,77 s** per bounce | [C] |
| Tyre vertical stiffness | ≈ 180–220 N/mm for 185/60R15 | [E] |
| Wheel-hop frequency | f = (1/2π)√((k_t + k_s)/m_u) = (1/6,283)√(220 000 / 37) = **≈ 12 Hz** ✔ matches 11–13 Hz | [C on E] |
| Critical damping | c_c = 2√(k·m) = 2√(20 000 × 300) ≈ **4 900 Ns/m**; ζ = 0,3 → **c ≈ 1 470 Ns/m** (≈ Brookes 1 500 ✔); at 0,5 m/s → ≈ 735 N | [C] |
| "Static deflection" (linear equivalent) | δ = g/ω² = 9,81 / 66,7 ≈ **147 mm** — this is from the spring's free length incl. preload; the visible squat from full droop to ride height is less, ≈ 50–80 mm | [C / E] |
| Wheel travel | total ≈ **150–200 mm** (≈ 80–100 nén + 70–100 trả) | [E] — no Vios figure found. Rule of thumb: road car needs ≥ 50, preferably 100 mm jounce; large sedan ≈ 100 mm jounce + 120–135 mm rebound [V, search-reported, eng-tips https://www.eng-tips.com/viewthread.cfm?qid=21552]; simulations use ±100 mm [search-reported] |
| Front strut | length ≈ 500–550 mm extended, damper stroke ≈ 150–180 mm, coil Ø ≈ 140–160 mm | [E] — draw strut ≈ 0,85–0,9 × tyre Ø (603 mm) tall |
| Strut angle | ≈ 10–15° from vertical (top leaning inward) | [E] |

Drawing note (front view of Vios front-left corner): tyre Ø 603, width 185; strut from knuckle top up to the strut tower under the bonnet; lower arm (càng chữ A) ≈ 350–400 mm long to the subframe [E]; rotuyn at the outer end of the arm; thanh ổn định link to the strut. Ground clearance 133 mm [V].

## 5. Pothole & comfort numbers [C]
- Ổ gà 40 cm long at **30 km/h** (8,33 m/s): crossing time = 0,40 / 8,33 ≈ **0,05 s** — far shorter than the body's 0,77 s period → body can't follow; the wheel does the moving.
- Transmissibility of a base excitation to the body, T = √(1 + (2ζr)²) / √((1 − r²)² + (2ζr)²). For a 10 Hz input (e.g. 1 m bump spacing at 36 km/h) and f_n = 1,3 Hz: r = 7,7, ζ = 0,3 → T = 4,72 / 58,5 ≈ **0,08 → thân xe chỉ nhận ≈ 8 %** of the wheel's movement. (With no damper T would be ≈ 1,7 % — dampers slightly worsen high-frequency isolation; that's why they're a compromise. Don't show this nuance on screen.) → hero **"≈ 1/12"** or **"≈ 8 %"**.
- At the body's own 1,3 Hz (long wavy road), T with ζ = 0,3 = √(1+0,36)/√(0+0,36) = 1,17/0,6 ≈ **1,9×** (amplified) — without damping it would grow without bound → the damper's main job.

## 6. Common fault (one scene): giảm xóc hết dầu / yếu
- Bounce test ("ấn đầu xe"): oto.com.vn: press the front down hard, let go, count oscillations; "**Nếu nó nảy hơn ba lần thì nhiều khả năng xe gặp vấn đề với bộ giảm xóc hoặc thanh cân bằng**" [V] https://oto.com.vn/cham-soc-va-bao-duong-o-to/6-dau-hieu-pho-bien-chung-he-thong-treo-dang-gap-van-de-articleid-g1nzo8v . Good car: ≈ 1 rebound then stop (matches ζ ≈ 0,3, §1.4 [C]).
- Other symptoms [V, search-reported, oto.com.vn same + "Các dấu hiệu… thay phuộc" https://oto.com.vn/cham-soc-va-bao-duong-o-to/cac-dau-hieu-canh-xe-cua-ban-can-thay-phuoc-som-articleid-mmoq0ez]: chảy dầu on the damper body, tiếng lộc cộc dưới gầm, đầu xe chúi mạnh khi phanh, nghiêng nhiều khi vào cua, **lốp mòn gợn sóng** (cupping) / mòn vai trong; if one corner sits low, the cause is usually the spring, not the damper; replace dampers in pairs.
- Braking: manufacturer (Monroe/Tenneco) test — worn shocks: "increase in braking distance of **6 metres – a 20.1 % increase**" from 50 mph (80 km/h); another Monroe figure +10 ft from 60 mph; trade press "15–20 %" [V, search-reported — original Tenneco page now empty; manufacturer-run, not peer-reviewed]. On screen only as **"Phanh dài hơn tới ≈ 20 %"** with small "thử nghiệm của hãng giảm xóc" — or drop and use the bounce count as the hero number (safer).
- Why: lốp nảy khỏi mặt đường (wheel hop undamped) → contact force drops → less grip.
- Alternative fault (not chosen): **chở quá tải trên nhíp lá** → nhíp duỗi thẳng / gãy lá, tì ụ cao su.

## 7. Ending payoff
- Suspension gives: **êm** (thân xe chỉ nhận ≈ 8 % rung động nhanh [C]), **bám đường** (lốp luôn ép xuống đường), **an toàn** (phanh, lái chính xác).
- End card one-liner: **"Lò xo đỡ, giảm chấn dập — bánh xe nảy, người ngồi êm"**.

## 8. Storyboard (≈ 55 s, 7 scenes; title = short sentence ≥ 64 px; ONE hero number; ≤ 3 labels)
Topic line above title: **"HỆ THỐNG TREO"**. Opening comment-box question: **"Xe đi qua ổ gà, sao người ngồi trong không bị xóc?"**

| # | Time | Visual (one main picture) | Title | Hero number | Labels (≤ 3) | Speed tag |
|---|---|---|---|---|---|---|
| 1 | 0–7 s | Side view, white Vios at 30 km/h drives over a ổ gà; front wheel drops & pops up, body line nearly flat (dashed reference line) | **"Bánh nảy, thân xe gần như yên"** | **"0,05 s"** (time over a 40 cm ổ gà at 30 km/h) | Ổ gà · Bánh xe | tốc độ thật → replay **làm chậm ×10** |
| 2 | 7–15 s | Zoom into front-left corner, body ghosted 35 %: wheel (unsprung) + lò xo + giảm chấn up to body (sprung); then remove damper → body bounces on spring, trace keeps oscillating | **"Chỉ có lò xo → nhún mãi"** | **"1,3 lần/giây"** | Lò xo · Thân xe · Bánh xe | tốc độ thật (1,3 Hz is watchable) |
| 3 | 15–23 s | Cutaway of the damper: piston with valve holes pumping oil; oil turns from blue to orange; trace beside it dies after one rebound | **"Giảm chấn ép dầu qua lỗ nhỏ"** | **"Nảy 1 lần là dừng"** (or "còn 14 %" after 1 cycle) | Piston · Dầu · Van | làm chậm ×4 (oil flow) |
| 4 | 23–31 s | Rear view of a Ranger: left rear wheel hits a bump → whole cầu cứng + nhíp tilts, right wheel leans **≈ 3°**; then front (tay đòn kép) same bump → other wheel stays upright | **"Cầu cứng: một bánh xóc, cả trục nghiêng"** | **"≈ 3°"** | Nhíp lá · Cầu cứng · Tay đòn kép | làm chậm ×5 |
| 5 | 31–39 s | Vios underbody, x-ray: front MacPherson strut highlighted, then rear dầm xoắn — the beam twists when one wheel rises | **"Xe con: MacPherson trước, dầm xoắn sau"** | **"≈ 300 kg / bánh"** (sprung load on one front spring) | MacPherson · Dầm xoắn | tốc độ thật |
| 6 | 39–47 s | Hand presses Vios bonnet: good car → 1 rebound; worn damper (oil streak on strut) → 4–7 bounces, counter ticks | **"Giảm xóc hết dầu → nảy mãi"** | **"> 3 lần = hỏng"** | Chảy dầu · Giảm xóc | tốc độ thật |
| 7 | 47–55 s | Back outside: Vios over a rough road at real speed, tyres stay glued (contact patches lit), passenger cup of water barely ripples; end card | **"Êm – bám đường – an toàn"** | **"≈ 8 %"** (body feels ≈ 8 % of fast bumps) | — | tốc độ thật |

Scene 5 hero number: no verified market-share figure for MacPherson; prefer **"≈ 300 kg / bánh"** (sprung load one spring carries, [C/E] → show with "≈") or move "185/60R15" to a small tag. If tight, merge 5 into 4 (Ranger front tay đòn kép vs Vios MacPherson) and give scene 6 the extra time.
Optional chip in scene 4 or 5: **"Đa liên kết: sau Civic"**, **"Bầu hơi: xe khách"** — only if it doesn't break the ≤ 3 label rule.

### Speed tags
| Motion | Real | Shown | Tag |
|---|---|---|---|
| Wheel crossing 40 cm ổ gà at 30 km/h | 0,05 s | 0,5 s | **"làm chậm ×10"** |
| Wheel hop | ≈ 12 Hz | ≈ 1,2 Hz | **"làm chậm ×10"** |
| Body bounce | 1,3 Hz | 1,3 Hz | **"tốc độ thật"** |
| Oil through valve | ≈ 0,5 m/s rod speed | ×¼ | **"làm chậm ×4"** |
| Axle tilt / beam twist | ≈ 0,1 s | 0,5 s | **"làm chậm ×5"** |
| Bounce test | ≈ 1,3 Hz | real | **"tốc độ thật"** |

## 9. Labels & colours
Parts: **Lò xo** · **Giảm chấn** · **Thanh ổn định** · **Tay đòn** · **Rotuyn** · **Nhíp lá** · **Cầu cứng** · **Dầm xoắn** · **MacPherson** · **Tay đòn kép** · **Đa liên kết** · **Bầu hơi** · **Thân xe (được treo)** · **Bánh xe (không được treo)**.
Colours: spring = steel blue; damper oil = blue → orange as it heats; body = muted grey; tyre contact patch = green when pressed / red when unloaded; force arrows red; motion trace = white line.
Formula card (optional): **"f = ½π·√(k/m) ≈ 1,3 Hz"**. Decimal commas.

## 10. Sound (pitched only)
- Driving bed: soft low tone ≈ 55 Hz whose amplitude follows the body bounce (1,3 Hz) → "breathing" feel.
- Pothole hit: short pitched thump (sine 80 Hz, fast decay); wheel hop as 3–4 decaying ticks (sine 220 Hz) at the shown (slowed) 1,2 Hz.
- Spring-only scene: gentle "boing" = sine glide 300 ↔ 260 Hz each bounce, not decaying (unsettling); damper scene: same glide decaying after 1 cycle + a low pitched "glug" (sine 120 → 90 Hz) as oil passes the valve.
- Rigid axle tilt: two-note clunk (left wheel 200 Hz, right wheel answering 180 Hz) to show coupling.
- Bounce test: a pitched creak (triangle 400 Hz, short) on each bounce; good car 1–2 creaks, worn 6–7; a counter "tick" per bounce.
- Ending: bright resolved chord.

## Unverified / caveats
- **Spring rates, damper dimensions, wheel travel, unsprung mass and weight split for the Vios are not published** — all derived from typical values; 20 N/mm comes from assuming f = 1,3 Hz, not from a Toyota spec. Show only rounded "≈" numbers.
- Curb weight 1 105 kg is from bonbanh for the 2021 1.5G CVT (search-reported); Toyota's 2023 VN catalogue does not list it.
- Suspension layouts for Hilux, Ranger, Accent, Morning, Civic are from bonbanh/dealer pages (search-reported), consistent across several sources; Vios layout verified on Toyota VN's own PDF.
- ζ = 0,02 for "no damper" is an assumption (tyre + bushing hysteresis); the 18-bounce figure is illustrative.
- Braking +20 % is a manufacturer test (Monroe/Tenneco), original page no longer available.
- Body frequency comfort reasoning (walking rhythm, 4–8 Hz human sensitivity) is general knowledge; ISO 2631 itself was not fetched.
- Rigid-axle 3° tilt is geometry on an assumed track width and bump height.
