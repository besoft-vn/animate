# Research: "Quạt điện — động cơ 1 pha có tụ, cơ cấu tuốc năng quay đầu" · reference fan Panasonic F-409K (quạt đứng, sải cánh 40 cm, ≈ 50 W, 3 tốc độ)

Tags: [V] verified (with URL) · [C] calculated (formula shown) · [E] estimate / typical value, NOT data for the reference fan. Date: 2026-12-09.
Notes are in English; everything in "quotes" or **bold Vietnamese** is meant for the screen. Format: vertical 9:16, ≈ 55 s, **no narration** → all meaning must come from labels, numbers and the animation. Channel: "Vạn vật vận hành như thế nào".
**Do NOT name any textbook or school course on screen.** Terms taken from Vietnamese teaching material (stato, rôto, dây quấn chính/phụ, tụ điện, từ trường quay, từ trường đập mạch, rôto lồng sóc, tốc độ đồng bộ, hệ số trượt) are fine to use.
Several manufacturer pages (panasonic.com, its PDF manuals) returned HTTP 403 to the fetcher; where a number comes only from a search engine summary of such a page it is marked "search-reported".

## 0. Terms source (read before labelling)
- Vietnamese college motor text (Cao Thắng, "Động cơ không đồng bộ"), used only for terminology [V] https://dcn.caothang.edu.vn/images/files/4%20C3%20Dong%20co%20khong%20dong%20bo.pdf :
  - Uses: "Động cơ điện không đồng bộ một pha được sử dụng rất rộng rãi trong dân dụng … máy bơm nước, **quạt**".
  - Construction: "Động cơ không đồng bộ một pha cũng gồm có **stator** và **rotor**"; rotor "dạng **rotor lồng sóc**".
  - One winding: the field "có phương không đổi nhưng có độ lớn thay đổi theo thời gian, gọi là **từ trường đập mạch**".
  - No starting torque: "lúc mở máy (n = 0, s = 1), M1 = M2 và ngược chiều nhau nên **M = 0**, vì vậy động cơ không thể tự quay được. Nếu ta quay rotor theo một chiều nào đó … động cơ sẽ tiếp tục quay theo chiều đó." ← this is exactly the "dead capacitor, push by hand" fault.
  - PSC motor = "**Động cơ một pha dùng tụ điện thường trực**": "Cuộn dây phụ và tụ điện làm việc vận hành song song với pha chính khi động cơ làm việc bình thường"; "**Tụ làm việc (tụ ngậm)** có cấu tạo từ film polypropylene cho phép làm việc liên tục"; "Mmm = 0,5 Mđm" (low starting torque, fine for a fan); "sử dụng nhiều trong các loại máy bơm nước **quạt gió**".
  - Windings: "**dây quấn chính** Nc (dây quấn làm việc), **dây quấn phụ** Np (dây quấn mở máy). Hai cuộn dây này đặt **lệch nhau 90° điện** trong không gian". Workshop slang: **cuộn chạy** (main) / **cuộn đề** (aux) — "Đặc điểm pha đề: Cuộn đề có tương đối nhiều vòng dây" [V same].
  - The same text notes the **shaded-pole** type ("vòng ngắn mạch", < 300 W) is also used in "quạt bàn, quạt trần" — small cheap desk fans may be shaded-pole; 40 cm stand fans are capacitor type (see §2).
- Synchronous speed and slip wording (HNUE lecture) [V] https://staff.hnue.edu.vn/Portals/0/TeachingSubject/tungpk/918e952c-16a3-4d98-b546-407d6b784672MD---C7---MDKDB---Cau-tao-va-nguyen-ly.pdf : "từ trường quay với tốc độ **n1 = 60f1 / p**"; rotor currents "tác dụng với từ thông khe hở sinh ra **mômen**"; "**Hệ số trượt** s = (n1 − n)/n1"; rotor lồng sóc "gồm các thanh đồng hoặc thanh nhôm đặt trong rãnh và bị ngắn mạch bởi hai **vành ngắn mạch** ở hai đầu" (small motors: cast in one piece).
- Retail/repair word for the oscillation unit: **tuốc năng** (also "túp năng"; from French *tourner*). "Bộ phận này được gắn ở phía sau của động cơ quạt"; gears inside a die-cast aluminium shell; "tay quay" drives "cơ chế **4 khâu bản lề**"; "nhấn cho túp năng hướng xuống là quạt sẽ quay", pull it up to stop [V] https://meta.vn/hotro/tuoc-nang-quat-la-gi-21025
- Vietnamese engineering terms for the gearing: **trục vít – bánh vít** (worm – worm wheel), **tay quay** (crank), **thanh truyền / tay biên** (connecting link), **cơ cấu bốn khâu** (four-bar linkage) [E: standard VN mechanical terms].

### Reference fan
| Item | Value | Tag / source |
|---|---|---|
| Model | **Panasonic F-409K** quạt đứng, made in Vietnam | [V] https://dienmaycholon.com/quat/quat-dung-panasonic-f409k |
| Blade diameter (sải cánh) | **40 cm**, **3 cánh** clear plastic; cage Ø 45,8 cm | [V] https://meta.vn/quat-dung-panasonic-f-409k-p33306 |
| Power | **45,9–56,1 W** (dienmaycholon) · **51 W** (meta.vn) · official Panasonic VN page "51,0–57,5 W" (search-reported) | [V] dienmaycholon + meta URLs above; [V, search-reported] https://www.panasonic.com/vn/consumer/air-solutions/fan/electric-fan/f-409k.html → on screen **"≈ 50 W"** |
| Speed (rpm) | **764–1 172 vòng/phút** (speed 1 → 3) | [V, retailer] meta.vn URL above (not on Panasonic's own page) |
| Airflow | **63 m³/phút** | [V] dienmaycholon + meta.vn (meta's FAQ also writes "m³/giờ" — a typo; m³/min matches the IS 555 class, §4) |
| Air velocity | **228 m/phút** | [V] dienmaycholon + meta.vn → 228 / 60 = **3,8 m/s** [C] |
| Speeds | **3 tốc độ**, remote, "gió theo nhịp" | [V, search-reported] Panasonic VN page |
| Height | 128–143 cm | [V] dienmaycholon |
| Oscillation angle | Manual text "Góc quay là 90 độ" (search-reported snippet) · meta.vn says "180°" (retail fluff, ignore) | [V, search-reported] https://www.panasonic.com/content/dam/pim/vn/en/F-/F-409K/F-409K-SPP/F-409K_OperatingInstructions.pdf → use **≈ 90°** |
| Bearing | bạc đạn (ball bearing), enclosed motor | [V] meta.vn |
| Run capacitor | **not published.** A Panasonic fan motor capacitor in a repair thread: "**1.5uF 430V**" (model not named) | [V, weak] https://forum.allaboutcircuits.com/threads/panasonic-fan-capacitor-rating-question.152989/ → **≈ 1,5 µF, 400–450 V** [E for F-409K] |
| Supply | 220 V – 50 Hz | [E: VN mains] |
| Current | 51 W / (220 V × cos φ ≈ 0,9) ≈ **0,26 A** | [C on E cos φ; Cao Thắng gives cos φ > 0,8 for PSC] |

Cross-checks (other VN 40 cm stand fans):
| Model | Power | rpm | Airflow | Other | Source |
|---|---|---|---|---|---|
| Senko DH1600 | **47 W** | **900–1 200** | 64,4 m³/phút | sải cánh 39 cm, bạc thau, 4 phím 0-1-2-3 | [V] https://meta.vn/quat-dung-senko-dh1600-p102574 |
| Asia D16019 | 50–55 W (page inconsistent) | — | 74,7 m³/phút | "cầu chì tự động ngắt khi quá tải" | [V, search-reported] https://meta.vn/quat-dung-remote-asia-d16019-p60783 |
| Vinawind QĐM400 (quạt lửng) | 46 W | 1 200 | — | "Góc quay: **87 độ**"; nhấn tuốc năng xuống để quay | [V] https://meta.vn/quat-lung-vinawind-canh-400-qdm400-dk-p58740 |
→ 400 mm VN stand fans cluster at **45–57 W, ≈ 750–1 200 rpm max 1 200, 60–75 m³/min**.

## 1. Construction (cấu tạo)
Outside → inside, top to bottom, for the exploded view:
- **Đế quạt** (base, often with the **phím bấm tốc độ** "0 · 1 · 2 · 3" piano keys and a **hẹn giờ** dial; Senko DH1600 has 4 push buttons + a 20–120 min timer [V, meta.vn Senko URL]). F-409K has buttons/remote on the body.
- **Trụ quạt / thân quạt** (telescopic pole, height adjust 128–143 cm on F-409K [V]).
- **Khớp gật gù** (tilt joint) + **cổ quạt** — the vertical pivot the head swings around.
- **Bầu quạt / bầu động cơ** (motor housing) holding the **động cơ** (stato + rôto + **tụ điện** usually inside the housing or the base).
- **Tuốc năng / hộp số** at the back of the motor, with the **núm tuốc năng** sticking up on top.
- **Cánh quạt** (usually **3 cánh**; also 5–7 on some models) on the front shaft, locked by a **chụp/ốc cánh**.
- **Lồng quạt** (front + rear guard cage, clipped by a ring), Ø ≈ 46 cm [V meta.vn F-409K].
- **Ổ trục**: **bạc thau** (sintered bronze sleeve, cheaper, needs oil) or **bạc đạn** (ball bearing) [V meta.vn Senko/Panasonic].
- Wire bundle: 5 wires from the motor is common for a 3-speed PSC (chung, số 1, số 2, số 3, tụ) [E; 4 leads "one common and three speed taps" + capacitor, V forum summary https://forum.allaboutcircuits.com/threads/how-do-i-connect-this-fan-motor-to-a-stand-fan.197995/].

## 2. The capacitor-run single-phase induction motor (động cơ 1 pha có tụ thường trực, PSC)
### 2.1 Parts
- **Stato:** laminated steel ring (**lõi thép** kỹ thuật điện) with slots; two copper windings:
  - **Dây quấn chính (cuộn chạy)** — straight across the mains.
  - **Dây quấn phụ (cuộn đề)** — placed **90° điện** from the main winding, in series with the **tụ điện**; it stays connected all the time (that is the "thường trực / permanent split" part) [V, Cao Thắng; All About Circuits: "The auxiliary winding of a permanent split capacitor motor has a capacitor in series with it during starting and running", https://www.allaboutcircuits.com/textbook/alternating-current/chpt-13/single-phase-induction-motors/].
  - Drawing note: in a **4-pole** motor 90° điện = **45° cơ** around the stator (mechanical angle = electrical / pole pairs) [C]. For the simplified principle shot, draw a 2-pole version (two coil pairs at a right angle) and do not label it "4 cực".
- **Tụ điện (tụ ngậm / tụ quạt):** CBB61 polypropylene film can, ≈ **1–2,5 µF, 400–450 V AC** [E; 1,5 µF 430 V Panasonic thread above; "oscillating desk fans and wall-mounted fans in the 12–16 inch blade size commonly use 2.5 mfd", V search-reported https://pcbsync.com/fan-capacitor/]. Value is printed on the can; replace like for like [V] https://hoanghamobile.com/tin-tuc/tu-quat/
- Capacitor reactance at 50 Hz: X = 1 / (2π · 50 · 1,5 × 10⁻⁶) ≈ **2 100 Ω** [C] → aux current is small (≈ 0,1 A) [E].
- **Rôto lồng sóc:** stack of steel laminations with skewed **aluminium bars** cast into slots and short-circuited by two **vành ngắn mạch** — "a squirrel cage" [V, HNUE]. No brushes, no wires to the rotor.

### 2.2 Why one winding is not enough (simple version)
- One coil on AC: the field points along **one fixed line** and just grows, shrinks, flips — **từ trường đập mạch** [V, Cao Thắng]. It can be seen as two equal fields spinning opposite ways; at standstill their torques cancel: **M = 0** → the rotor only **hums at 100 Hz** (2 × 50 Hz) and vibrates [V M = 0, Cao Thắng; 100 Hz hum E].
- Push it by hand → one direction wins → it runs that way [V, Cao Thắng; AAC "It may be hand started in either direction"].
- Screen line: **"1 cuộn dây: từ trường chỉ đập mạch → không tự quay"**.

### 2.3 How the capacitor makes a rotating field
- The capacitor makes the current in the aux winding **lead** the main-winding current by close to **90°** (at the design speed) [V, AAC: "fed with two phases of current displaced 90° in time"]. Two coils at 90° in space + currents 90° apart in time = a field vector of nearly **constant length that turns** — **từ trường quay** [E: standard derivation: Bx = B·cos ωt, By = B·sin ωt → |B| = B, angle = ωt].
- In practice the shift is a compromise (exactly 90° only at one speed) → the field is slightly elliptical [E].
- Field speed = **tốc độ đồng bộ**: n1 = 60·f / p = 60 × 50 / 2 = **1 500 vòng/phút** for a 4-pole (p = 2 pairs) motor [C, formula V HNUE]. The field turns **25 vòng mỗi giây**.
- Why the reference fan must be 4-pole: its top speed 1 172 rpm is above the 6-pole limit (1 000 rpm) and far below 2-pole (3 000) [C].
- Reverse the capacitor to the other winding → field turns the other way → fan runs backward (common miswiring) [E; VN repair articles on "quạt quay ngược", e.g. https://fptshop.com.vn/tin-tuc/dien-may/tai-sao-quat-quay-nguoc-161397, not opened].

### 2.4 Squirrel cage: induced current → torque
- The rotating field sweeps past the aluminium bars → voltage induced → large currents in the closed cage ("even a small slip induces a large current in the rotor", [V] https://en.wikipedia.org/wiki/Induction_motor) → current × field = force on each bar → **mômen** [V, HNUE].
- The rotor can never catch the field: at 1 500 rpm the bars would see no change and no current. So it always lags — **hệ số trượt s**.
- Slip of the reference fan [C]:
  - Speed 3: s = (1 500 − 1 172) / 1 500 = **22 %**.
  - Speed 1: s = (1 500 − 764) / 1 500 = **49 %**.
  - Fan motors run at much higher slip than industrial motors (0,5–5 % for standard motors, ">5 % for small or special purpose motors", [V Wikipedia Induction motor]) because the rotor is high-resistance on purpose so the speed can be pulled down [E].
- Brief's "1 000–1 300 rpm" → real 400 mm VN fans: **≈ 750–1 200 rpm** (F-409K 764–1 172 [V retailer]; Senko 900–1 200 [V]; Vinawind 1 200 [V]). India's fan standard uses "maximum speed 1 200 rev/min and minimum 840 rev/min" as its worked example [V] https://www.services.bis.gov.in/php/BIS_2.0/trainings/assets/uploads/64757_19052022112907_1.pdf (draft IS 555, cl. 8.7.2). On screen: **"≈ 1 200 vòng/phút"**, **"đồng bộ 1 500"**.
- Blade tip speed at 1 172 rpm: π × 0,40 m × 1 172 / 60 = **24,5 m/s ≈ 88 km/h** [C] (why the cage matters).

### 2.5 Speed control (số 1 / 2 / 3)
- Two documented ways for PSC motors: (a) **tapped winding** — "vary the volts per turn (and hence the flux, slip, and speed) by changing the number of series conductors in the main winding"; (b) an **external reactor (cuộn kháng / chấn lưu)** in series with the main winding [V, search-reported] https://patents.google.com/patent/US4737701 ; "The PSC motor … can have either tapped or alternated windings" [V, search-reported] https://aerovent.com/wp-content/uploads/2018/12/Speed-Control-for-Fractional-Horsepower-Motors-FE-1000.pdf
- **Typical for VN/Asian push-button stand fans: the tapped winding** — an extra **cuộn số** wound into the stator slots in series with the main winding; the piano key picks the tap. Evidence: repair measurement of a fan motor, common-to-speed-wire resistances **769 / 656 / 542 Ω** for speed 1 / 2 / 3 — "lower Ohm value … speed 3" [V] https://jestineyong.com/how-to-easily-locate-the-different-speed-wires-of-fan-motor/ (more turns in series = less flux = more slip = slower). → **[E] for the F-409K** (its circuit is not published; remote models switch the same taps with relays/triacs). Older fans and Indian ceiling fans used a separate choke regulator ("cuộn dây bộ đổi tốc độ" appears in the old Vietnamese table-fan standard TCVN 1445-1973, search-reported https://thuvienphapluat.vn/TCVN/Dien-dien-tu/TCVN-1445-1973-quat-ban-906044.aspx).
- How it looks on screen: more turns lit in series → field weaker → rotor slips more → slower. Labels **"Số 1: nhiều vòng dây – chậm"**, **"Số 3: ít vòng – nhanh"**.
- Standard requirement: regulator must cut speed by **≥ 30 %** [V, IS 555 draft cl. 8.7.1]; F-409K: (1 172 − 764) / 1 172 = **35 %** [C].

### 2.6 Common fault: dead capacitor (hỏng tụ)
- Symptoms in a VN retailer guide: blades "quay lờ đờ"; the fan "phát ra tiếng kêu nhưng không chạy"; "phải dùng tay tác động lực thì cánh mới bắt đầu quay" [V] https://dienmaycholon.com/kinh-nghiem-mua-sam/tu-dien-trong-quat-co-tac-dung-gi
- Why: with no aux current, only the pulsating field is left → M = 0 at standstill → hum; a push gives it a direction → runs (weakly) — and it runs **whichever way you push**, even backward [C from Cao Thắng quote §0].
- Check: measure µF and compare with the label; a cap that reads well below rating is worn out [V, search-reported, FPT Shop https://fptshop.com.vn/tin-tuc/dien-may/tu-dien-trong-quat-la-gi-178042]. Unplug first; a cap can hold charge [same].
- Screen: **"Tụ chết → chỉ kêu ù"** · **"Đẩy tay → quay"**.

## 3. Oscillation (tuốc năng)
- Chain: **trục vít** cut on the rear end of the rotor shaft → **bánh vít** (plastic worm wheel) → one more spur stage (small gear → big gear) → **tay quay** (crank disc / pin) → **thanh truyền** whose far end is pinned to the fixed neck/stand → the whole head swings about the vertical pivot. Fixed neck + gearbox body + crank + link = **cơ cấu bốn khâu** [V: UT Austin teardown "The shaft is driving a worm gear which has a smaller gear connected below it. This smaller gear is meshed with a bigger gear and a link is connected to the outer radius of the bigger gear … connected to the frame of the fan and will drive the oscillation" https://cloud.wikis.utexas.edu/wiki/spaces/RMD/pages/51064653/4+Mechanical+Advantage ; VN "tay quay … 4 khâu bản lề" meta.vn tuốc năng URL; worm on armature shaft driving a worm gear, US1767060 https://patents.google.com/patent/US1767060].
- **Reduction ratio:** measured on one fan: worm stage **44 : 1** × spur stage **40 : 12** = **≈ 147 : 1** [V, UT Austin page, one sample, fan not named].
- **Cycle time** [C on that ratio, crank turn = one full left-right-left cycle]:
  - Speed 3: 1 172 / 147 = 8,0 vòng/phút at the crank → **7,5 s per cycle**.
  - Speed 1: 764 / 147 = 5,2 vòng/phút → **11,5 s per cycle**.
  - Standard: "number of oscillations (complete to-and-fro movements) per minute at full speed shall be **not less than four**" → **≤ 15 s per cycle** [V, IS 555 draft cl. 8.10.1].
  - → brief's "10–20 s" is too slow at speed 3. On screen use **"≈ 8–12 giây / lượt"** [C/E]. Note: one cycle period depends on fan speed (the oscillation is driven by the same motor).
- **Swing angle:** **≈ 90°** (F-409K manual snippet, search-reported) · **87°** (Vinawind, [V]) · 70–90° on 16" US fans [V, search summary of retailer listings] · standard minimum "**not less than 60°**" [V, IS 555 draft cl. 8.10.2]. On screen **"≈ 90°"**. Retail "180°" claims are wrong.
- **Clutch (núm tuốc năng):** push the knob **down** → gears engaged → head swings; pull **up** → the worm wheel is released from its output (slips/declutches), blades keep spinning, head stays put [V: "nhấn tuốc năng xuống … rút nút tuốc năng lên", meta.vn Vinawind URL; UT Austin: "When the pin isn't pressed down, the gears aren't in contact … only the shaft is rotating"]. Standard asks for exactly this: "A device shall be provided to render the oscillating mechanism inoperative" and the fan must not stall or tip if the swing is blocked [V, IS 555 draft cl. 8.10.3] → many units have a slip clutch so a blocked head does not strip the gears [E].
- Swing shape: a crank + link gives a smooth sine-like swing that slows and pauses at each end [E: four-bar kinematics] → animate with ease-in-out, not linear.
- Swing angle set by geometry: crank radius r and link length → the head swings ± ≈ arcsin-ish of r / (distance pivot→link pin) [E]; for 90° total the crank pin radius is ≈ 0,7 × the arm on the head [C: 2·asin(r/a) = 90° → r/a = sin 45° = 0,71, simplified slider geometry].

## 4. Airflow and energy numbers
| Item | Value | Tag / source |
|---|---|---|
| Airflow (F-409K) | **63 m³/phút** = 1,05 m³/s | [V] dienmaycholon/meta; [C] |
| Minimum for a 400 mm capacitor table fan | **65 m³/min**, service value ≥ **1,08 m³/min/W**, max input **61 W** | [V] IS 555 draft, Table 3 (BIS URL §2.4). Air delivery is measured with oscillation off. |
| F-409K service value | 63 / 51 = **1,24 m³/phút/W** | [C] |
| Air velocity | **228 m/phút = 3,8 m/s** (rated; measuring distance not stated) | [V] retailer; [C] → brief's "3–4 m/s at 1 m" fits [E for distance] |
| Room air change | a 4 × 4 × 3 m room = 48 m³ → 48 / 63 ≈ **0,8 min** of fan airflow (air recirculates; this is "moving", not "replacing") | [C] |
| Kinetic power of the jet | ½ · ρ · Q · v² = 0,5 × 1,2 × 1,05 × 3,8² ≈ **9 W** → ≈ **18 %** of the 51 W input | [C on rated v; rough] |
| Energy | 51 W × 1 h = **0,051 kWh** | [C] |
| Cost per hour | 0,051 × 1 901 đ (bậc 1) … 2 289 đ (bậc 2) ≈ **97–117 đ** → **"≈ 100 đ / giờ"** | [C]; tariff from MOIT Decision 2892, effective 1/11/2026: bậc 1 = 1 901 đ/kWh, average 2 159,90 đ/kWh (bậc 2 derived) [V, search-reported] https://24hmoney.vn/news/gia-dien-sinh-hoat-theo-5-bac-cao-nhat-3-844-dong-mot-kwh-c25a2854185.html |
| One night (8 h) | 0,41 kWh ≈ **800–950 đ** | [C] |
| vs. a 1 HP air conditioner (≈ 800 W) | ≈ **16 ×** the fan's power | [C on E AC power] |
- The fan does **not** cool the air: all 51 W ends up as heat in the room (≈ the heat of half a person at rest) [E]. It cools **people**, not rooms.

### Wind chill (cảm giác mát)
- Moving air speeds up heat loss from skin "via **convection and evaporation**" [V] https://cbe-berkeley.gitbook.io/fans-guidebook/practitioner-summary/elevated-air-speed-and-thermal-comfort
- Size of the effect: "fans … producing **1 m/s** air movement near each occupant are capable of offsetting a **6 °F (3 K)** increase in indoor air temperature" [V, search-reported, California ARB report 10-308] https://ww2.arb.ca.gov/sites/default/files/classic/research/apr/past/10-308.pdf . ASHRAE 55 allows a higher comfort temperature limit at elevated air speed above 0,2 m/s (method exists, table not retrieved) [V] https://en.wikipedia.org/wiki/ASHRAE_55
- → brief's "≈ 2–3 °C cooler" is supported: on screen **"cảm giác mát hơn ≈ 2–3 °C"** [V/E]. Caveats: the effect shrinks in very humid air and when the air is near/above skin temperature (≈ 35 °C); "air speeds up to 2,0 m/s cannot eliminate discomfort in extremely hot-humid environments" [V, search-reported, escholarship qt0q03g71s].
- Mechanism for the visual: (1) still air → a warm, humid **lớp không khí sát da** (boundary layer) clings to the skin; (2) fan blows it away → fresh air touches skin → more heat leaves by convection; (3) sweat (**mồ hôi**) evaporates faster, each gram taking ≈ 2,4 kJ from the skin [E: latent heat at skin temperature].

## 5. Safety notes (1–2 lines on screen)
- **Cầu chì nhiệt** (thermal fuse) tucked in the winding: one-shot; opens if the motor overheats (stalled rotor, dried-out sleeve bearing, dead capacitor left humming). Typical fan protector ≈ **120 °C** (Oriental Motor: ≈ 130 °C AC motors, ≈ 120 °C AC fans) [V, search-reported] https://www.orientalmotor.eu/es/products/safety/overheating-protection ; fuse parts offered at 115 / 130 °C [V, search-reported, NTE datasheet]. VN listing: "cầu chì tự động ngắt khi quá tải" (Asia D16019) [V, search-reported]. F-409K value unknown → on screen just **"Cầu chì nhiệt"**, no number, or "≈ 115–130 °C" [E].
- **Không thò tay vào lồng quạt:** blade tips at ≈ 24,5 m/s (≈ 88 km/h) [C]. Standard: no accidental contact with live/moving parts; capacitors "easily replaceable and placed at sufficient distance from the windings" [V, IS 555 draft cl. 3.16].
- Bonus usage notes: a humming fan that won't start → **unplug at once** (stalled = overheating), oil the bạc thau, check the tụ [E + V dienmaycholon]. Don't leave the oscillation blocked (curtain, wall) [E].
- Screen line: **"Không thò tay vào lồng quạt"** · **"Kêu ù không quay → rút điện"**.

## 6. Story beats (≈ 55 s, vertical, no narration)
Labels 1–2 words; title = headline at top, subtitle = smaller line under it. Persistent element through beats 4–5: a small **phasor/field dial** in a corner (two coloured arrows for the two currents + one white field arrow).
| # | Time | Visual | Label(s) | Title / Subtitle |
|---|---|---|---|---|
| 1 | 0–6 s | Hot room, a stand fan (40 cm, 3 cánh) stands still; a finger presses key **"3"**; blades spin up to a blur, head starts to swing. Chips "≈ 50 W", "40 cm" | **Quạt đứng** · "≈ 50 W" | **"Quạt điện"** / "Bấm một nút — gió đến khắp phòng. Bên trong có gì?" |
| 2 | 6–13 s | Camera dollies in; guard cage and blades lift off; exploded view drops down the pole: đế + phím số, trụ, bầu động cơ, tuốc năng, cánh, lồng | **Cánh** · **Lồng quạt** · **Bầu động cơ** · **Tuốc năng** · **Phím số** | **"Mở quạt ra"** / "Động cơ, cánh và bộ quay đầu" |
| 3 | 13–21 s | Motor housing goes transparent: stato ring with two windings (cuộn chạy blue, cuộn đề orange), the small tụ can wired to the orange one, rôto lồng sóc in the middle (bars visible). Then the **fault demo**: tụ greyed out → field arrow only stretches back and forth on one line, rotor shudders, "ù…" squiggle | **Stato** · **Rôto lồng sóc** · **Tụ điện** · **Đập mạch** | **"Chỉ 1 cuộn dây: không tự quay"** / "Từ trường chỉ đập mạch — động cơ kêu ù" |
| 4 | 21–30 s | **Hero shot:** tụ lights up; two coils at right angles with sine waves under them, orange wave **¼ cycle ahead** of blue; the white field vector (sum) sweeps round a circle at constant length; trail of arrow tips draws the circle. Counter "1 500 vòng/phút" | **Lệch 90°** · **Từ trường quay** · "1 500 v/ph" | **"Tụ điện làm lệch pha 90°"** / "Hai dòng điện lệch nhau → từ trường quay tròn" |
| 5 | 30–38 s | Rotor bars light up as the field sweeps past them (induced current, small yellow arrows) → force arrows → rotor turns, always a bit behind the field marker; gauges "từ trường 1 500" vs "rôto ≈ 1 170". Quick side panel: key 1/2/3 → number of lit winding turns changes → rotor speed 760 / 960 / 1 170 | **Dòng cảm ứng** · **Trượt** · **Số 1 · 2 · 3** | **"Rôto đuổi theo từ trường"** / "Luôn chậm hơn một chút: ≈ 1 200 vòng/phút" |
| 6 | 38–46 s | Back of the motor cut open: trục vít on the shaft spins fast, bánh vít turns slowly, gear → tay quay → thanh truyền pinned to the neck; ghost overlay shows the 4 links; head swings ±45°. Ratio chip "≈ 1 : 150"; finger pulls the **núm** up → swing stops, blades keep turning; push down → swing resumes | **Trục vít** · **Bánh vít** · **Tay quay** · **Thanh truyền** · **Núm tuốc năng** | **"Tuốc năng: quay đầu 90°"** / "Giảm tốc ≈ 150 lần → ≈ 8–12 giây một lượt" |
| 7 | 46–55 s | Pull back to the outside view at real speed: fan swinging in a room seen from above, a translucent **wind fan-shape** sweeping across a bed, a desk, a sofa (whole room covered); cut to a forearm: sweat beads shrink/evaporate, tiny heat wisps leave the skin; thermometer stays at 32 °C while a "cảm giác" chip shows "≈ 29 °C". End chips "63 m³/phút", "≈ 100 đ/giờ", safety line | **Gió khắp phòng** · **Bay hơi** · **Mát hơn ≈ 3 °C** · "≈ 100 đ/giờ" | **"Gió mát khắp phòng"** / "Quạt không làm lạnh không khí — nó làm da bạn mát hơn ≈ 2–3 °C" |
- **Beat 7 must state purpose + result:** the fan's job is to move air across people, everywhere in the room (oscillation spreads the jet over ≈ 90°); the result is a felt cooling of ≈ 2–3 °C from faster convection + sweat evaporation, for about 100 đ an hour — while the air temperature itself does not drop.
- Optional 2 s safety flash before the end chips (drop if tight): finger near the cage → red ✕, "24 m/s"; **"Không thò tay vào lồng quạt"**. Or the "tụ chết" repair tip: **"Kêu ù, đẩy tay mới quay → thay tụ"** (fits naturally as a callback at the end of beat 3).
- If time is tight: drop the 1/2/3 side panel in beat 5 and the clutch demo in beat 6.

### Rotating-field visual ideas (beat 4)
- **Two coils, two waves:** coil A (horizontal axis, blue) and coil B (vertical axis, orange). Under each, its current wave scrolls; B's peak arrives **¼ period earlier** (90° lead). Each coil shows its own arrow growing/shrinking/flipping along its axis; their sum (white) is the field. Freeze-frame 4 moments (0°, 90°, 180°, 270°): A max → B max → A −max → B −max → the white arrow points E → N → W → S. [C: Bx = cos ωt, By = sin ωt]
- **Compare panel:** left "1 cuộn" — arrow only pulses on one line (đập mạch); right "2 cuộn + tụ" — arrow goes round (quay). Same 50 Hz.
- **Slow-motion honesty:** real field turns 25 rev/s (4-pole) — show a speed chip "×1/50 chậm" while animating at ≈ 0,5 rev/s.
- **Compass needle / iron rotor:** a small magnetized needle at the centre follows the white arrow; then swap it for the cage rotor that lags (shows slip).
- **Optional "phasor clock":** two hands at 90° to each other rotating — a quick way to show "lệch pha 90°".

### Video title card
**"Quạt điện"**; subtitle **"Động cơ 1 pha có tụ · tuốc năng quay đầu"**.

## 7. Vietnamese labels (1–2 words) & states
Parts: **Đế quạt** · **Trụ quạt** · **Phím số** · **Bầu động cơ** · **Cánh quạt** · **Lồng quạt** · **Núm tuốc năng** · **Tuốc năng / Hộp số** · **Stato** · **Rôto lồng sóc** · **Lõi thép** · **Cuộn chạy** (dây quấn chính) · **Cuộn đề** (dây quấn phụ) · **Cuộn số** · **Tụ điện** · **Cầu chì nhiệt** · **Trục vít** · **Bánh vít** · **Tay quay** · **Thanh truyền** · **Bạc đạn / Bạc thau**.
States / concepts: **Đập mạch** · **Lệch pha 90°** · **Từ trường quay** · **Dòng cảm ứng** · **Mômen** · **Trượt** · **Kêu ù** · **Quay đầu** · **Bay hơi** · **Cảm giác mát**.
Numbers: "≈ 50 W" · "40 cm" · "3 cánh" · "220 V – 50 Hz" · "1,5 µF" · "1 500 vòng/phút" · "≈ 1 200 vòng/phút" · "760 · 960 · 1 170" · "90°" · "≈ 1 : 150" · "≈ 8–12 s / lượt" · "63 m³/phút" · "3,8 m/s" · "≈ 100 đ/giờ" · "≈ 2–3 °C".
Formula cards (optional): **"n₁ = 60·f / p = 1 500 vòng/phút"** · **"s = (n₁ − n) / n₁ ≈ 22 %"**.
One-liners: **"Tụ điện biến 1 pha thành từ trường quay"** · **"Rôto luôn đuổi theo, không bao giờ bắt kịp"** · **"Quạt làm mát người, không làm mát phòng"** · **"Không thò tay vào lồng quạt"**.
Vietnamese decimal commas on screen (3,8 m/s · 1,5 µF · 0,05 kWh); thin space before units ("90 °" → write "90°", "3 °C").

## 8. Sound (pitched tones only, same approach as earlier pieces)
- Motor: 100 Hz hum (2 × 50 Hz magnetostriction) under everything, low level [E].
- Blade-pass tone: 3 blades × 1 172 rpm / 60 = **58,6 Hz** at speed 3; 38 Hz at speed 1 [C] → a soft whoosh pulse that rises when the speed key is pressed.
- Dead-capacitor shot: louder, rougher 100 Hz buzz with no whoosh; when the hand pushes the blade, the whoosh fades in [E].
- Oscillation: a slow pan of the whoosh left ↔ right in the stereo field every ≈ 8–12 s; faint plastic gear tick [E].
- End: airy pad, the hum fades out.

## Unverified / caveats
- Panasonic's own pages and PDF manual could not be opened (HTTP 403). The F-409K's 51,0–57,5 W and "Góc quay là 90 độ" are search-reported from those pages; rpm (764–1 172), airflow (63 m³/min) and velocity (228 m/min) are from VN retailers only. The measuring distance for 228 m/min is not stated.
- F-409K capacitor value not published; 1,5 µF 430 V is from an unnamed Panasonic fan. 1–2,5 µF is the typical range [E].
- Speed control by tapped winding (cuộn số) is typical for Asian push-button stand fans but not confirmed for the F-409K (remote model; switching method unknown).
- Gear ratio 44:1 × 40:12 ≈ 147 comes from one student teardown of an unnamed fan; oscillation cycle times (7,5–11,5 s) are calculated from it. IS 555 (Indian draft standard, not Vietnamese) gives ≥ 4 cycles/min and ≥ 60°. No VN or manufacturer figure for cycle time was found.
- The "3 K offset at 1 m/s" is from a California ARB report (search-reported, personal low-power fans); applies to moderate humidity. "2–3 °C" is a reasonable on-screen claim but varies with humidity and temperature.
- Thermal-fuse temperature for VN stand fans not found; 115–130 °C is a generic fan/motor protector range.
- Electricity tariff: bậc 1 = 1 901 đ/kWh and average 2 159,90 đ/kWh from a news report on MOIT Decision 2892 (search/fetch of a news site, not the decision text).
- Kinetic jet power (≈ 9 W) is crude: it treats the rated velocity as uniform across the whole airflow.
