# Research: "Phanh khí nén (phanh hơi) trên xe tải nặng hoạt động thế nào?"

Tags: **[V]** verified (URL given) · **[C]** calculated (formula shown) · **[E]** typical value / estimate, not data for a specific vehicle. Date: 2026-12-10.
Notes are in English; **bold Vietnamese** is meant for the screen. Format: vertical 9:16, ≈ 60 s, no narration. Channel: "Vạn vật vận hành như thế nào".
Related pieces: `phanh-abs-hyperframes` (hydraulic brakes + ABS), `dong-co-dau-keo-hyperframes` (engine brake, fade 260–315 °C, §7), `xe-tai-nhieu-banh-hyperframes` (the 6-axle 48 t rig, §4.1). Re-use that rig: **HOWO 6×4 tractor + 3-axle semi-trailer, 6 axles, 22 tyres, ≤ 48 t**.

Unit note: 1 bar = 100 kPa = 14.5 psi ≈ 1.02 kG/cm². In VN, gauges and mechanics usually say "kg" (kG/cm²) ≈ bar.

**Screen vocabulary (VN trade terms):** máy nén khí · van điều áp (governor) · bộ lọc sấy khí (air dryer) · van bảo vệ 4 dòng · bình hơi / bình khí nén · đồng hồ áp suất hơi · **tổng phanh** (foot/treadle valve) · van rơ-le (relay valve) · **bầu phanh** (brake chamber) · **bầu phanh lốc kê** (spring brake chamber; "phanh lốc kê" = spring parking brake in VN shop talk [E]) · cần đẩy · **cóc phanh** (slack adjuster [E, VN shop term]) · cam chữ S · guốc phanh / má phanh · **tang trống** (drum) · van phanh tay · dây hơi đỏ / dây hơi vàng · đầu nối hơi · van rơ-le khẩn cấp (trailer emergency relay) · phanh khí xả / phanh động cơ.

### Sources used most
- **OR-CDL** Oregon Commercial Driver Manual §5 Air Brakes (same text as the US model CDL manual): https://www.oregon.gov/odot/dmv/pages/online_cdl_manual_2/section_5.aspx
- **BENDIX** Bendix *Air Brake Handbook* (copy filed with NHTSA): https://static.nhtsa.gov/odi/inv/2020/INRD-PE20003-10834.pdf
- **CFR393** 49 CFR 393.47 (chamber sizes, stroke limits): https://www.law.cornell.edu/cfr/text/49/393.47
- **R13** UN Regulation No. 13 (heavy-vehicle braking), English/Japanese text hosted by Japan MLIT: https://www.mlit.go.jp/jidosha/un/UN_R013_01.pdf … `_02` … `_08.pdf` (I downloaded the parts and searched the text; paragraph numbers below)
- **WIKI** https://en.wikipedia.org/wiki/Air_brake_(road_vehicle)
- **QCVN09d** Draft QCVN 09:2023/BGTVT (became QCVN 09:2024/BGTVT, issued by TT 48/2024/TT-BGTVT): https://cdn.thuvienphapluat.vn/uploads/Hoidapphapluat/2024/TTTT/240613/01_dt_qcvn09_2023_bgtvt-13112023-1-.docx (draft; the issued PDF at sgtvt.hanam.gov.vn could not be downloaded, the connection was reset)

Fetch notes: unece.org PDFs returned 403, as did ontario.ca, cummins.com and kfz-tech.de (429). EUR-Lex returned empty pages. No HOWO service manual was found online, so the HOWO-specific pressures are [E].

---

## 1. Why air instead of hydraulic for a 48 t truck

| Point | Number / fact | Tag |
|---|---|---|
| Energy to remove, 48 t at 80 km/h | ½·48 000·22.2² = **11.9 MJ**. A 1.5 t car at the same speed has 0.37 MJ, so the truck has **32×** as much | [C] |
| Braking force needed at 0.5 g | 48 000 × 4.9 = **≈ 235 kN** (≈ 24 tf) spread over 12 wheel-ends, ≈ 20 kN each | [C] |
| Peak braking power, 80 km/h at 5 m/s² | 240 kN × 22.2 m/s = **≈ 5.3 MW** | [C] |
| Air is free and unlimited | "The supply of air is unlimited, so the brake system can never run out of its operating fluid, as hydraulic brakes can." | [V] WIKI |
| Leaks do not disable it | "Air brakes are effective even with considerable leakage." The compressor keeps topping up | [V] WIKI |
| Fail-safe parking/emergency | "The air pressure is actually used to take the brakes off." (spring brakes, §4) | [V] WIKI |
| Easy trailer coupling | 2 hoses with snap couplings (red + yellow), no fluid to bleed; air exhausts to atmosphere, so no return line is needed | [V] Haldex coupling-head page (§5); [E] for the reasoning |
| Where air takes over | Air brakes are considered better for "heavy vehicles (gross weight ~12 tonnes to 15 tonnes)" and up. Light and medium trucks (Hino 300, Isuzu N) use hydraulic, often with an air or vacuum booster | [V] WIKI; [E] for the VN examples |
| Hydraulic weak points at this scale | A leak drains the fluid and the circuit is gone (VN explainer: "khi rò rỉ, dầu phanh có thể chảy hết") | [V] https://tinhte.vn/thread/2703637 |
| Working pressure is LOW, areas are BIG | Air 6–8 bar vs ≈ 80–120 bar in a car's hydraulic line. Force comes from a large diaphragm: a Type 30 chamber is 30 in² = **193.5 cm²** (§3) | [V] area; [E] car pressure |

**One-line idea for the screen:** "Xe 48 tấn → cần ≈ 24 tấn lực phanh. Khí trời: miễn phí, rò rỉ vẫn phanh được, mất hơi → tự phanh."

---

## 2. Supply side: compressor → dryer → 4-circuit valve → reservoirs

### 2.1 Pressures (draw these on the gauge)
| Item | US (psi) | ≈ bar | VN/EU/China-style truck [E] | Tag / source |
|---|---|---|---|---|
| Governor **cut-out** (compressor stops) | ≈ 125 (makers 120–140) | 8.6 | **≈ 8.0–8.5 bar** on HOWO-class trucks. Newer EU trucks with an electronic air unit run 10–12.5 bar | [V] OR-CDL; range [V] kaptest quick ref https://certprep.kaptest.com/static/downloads/cdl_air_brake_quick_reference.pdf ; VN/EU [E] |
| Governor **cut-in** (compressor restarts) | ≈ 100 | 6.9 | **≈ 7 bar** | [V] OR-CDL; [E] |
| Cut-out − cut-in band | 20–25 psi | 1.4–1.7 | ≈ 1–1.5 bar | [V] Ontario handbook via search summary https://www.ontario.ca/document/official-air-brake-handbook/air-supply-subsystem |
| Safety valve opens | 150 | 10.3 | ≈ 10–12 bar | [V] OR-CDL |
| **Low-pressure warning** (red lamp + buzzer) | must come on before < 55 psi (FMVSS 121: not below 60 psi) | 3.8–4.1 | **≈ 5.5 bar** is the common setting on EU/Chinese trucks [E]. R13 rule: warn while a 5th full application after 4 full strokes can still give secondary braking | [V] OR-CDL; https://www.ecfr.gov/current/title-49/subtitle-B/chapter-V/part-570/subpart-B/section-570.57 ; R13 §5.2.1.13.1 [V]; 5.5 bar [E] |
| Spring brakes start to **drag** | < ≈ 70 | 4.8 | ≈ 4.5–5 bar | [V] SGI Saskatchewan air brake manual (search summary) https://sgi.sk.ca/air-brake/-/knowledge_base/air-brake/parking-brake-system |
| Spring brakes **fully applied** | 20–45 (typically 20–30) | 1.4–3.1 | ≈ 1.5–3 bar | [V] OR-CDL |
| Pressure needed to **fully release** (cage) the spring | ≈ 60 | 4.1 | ≈ 4–5 bar | [V] Ontario handbook / Volvo VNL manual (search summaries) https://www.manualslib.com/manual/822061/Volvo-Vnl.html?page=286 |
| Spring hold-off pressure, limited by valve | 90–95 | 6.2–6.6 | ≈ 6–7 bar | [V] BENDIX p.22 (SR-1 valve) |
| Tractor-protection / parking knob pops out | 20–45 | 1.4–3.1 | — | [V] OR-CDL |
| Build-up test, dual system | 85 → 100 psi in ≤ 45 s | 5.9 → 6.9 bar | — | [V] OR-CDL (Bendix checklist: 40 s) |
| Allowed leak, engine off, combination vehicle | < 3 psi/min released; < 4 psi/min with the pedal held | 0.2–0.3 bar/min | — | [V] OR-CDL |
| Typical operating range (general) | 100–120 psi | 6.9–8.3 | — | [V] WIKI |

**Recommended "draw" values for the VN video** [E, rounded to sit inside the ranges above]: **cut-out 8.5 bar · cut-in 7 bar · warning 5.5 bar · springs begin dragging ≈ 4.5 bar · springs fully on ≈ 2 bar**. Label the gauge 0–10 bar (VN gauges often read kG/cm², same scale).

### 2.2 Components
- **Compressor (máy nén khí):** a piston compressor driven off the engine's gear train, so it turns whenever the engine runs. A governor/unloader tells it when to pump. HOWO A7 uses a **twin-cylinder 636 cc** compressor [V, parts listing https://www.fridayparts.com/air-brake-compressor-9125600080-vg1093130001-for-howo-truck-a7-636-cc]; older WD615 engines have a single-cylinder unit (displacement not found) [E ≈ 225–360 cc].
  - Output [C/E]: 636 cm³ × 2 000 rpm × volumetric efficiency ≈ 0.5 ≈ **640 L/min of free air** at high engine speed, ≈ 190 L/min at 600 rpm idle.
  - Fill from empty [C]: tractor tanks ≈ 160 L [E] × 8.5 bar ≈ 1 360 L of free air → **≈ 2–7 min** depending on rpm. That is why trucks idle "chờ đủ hơi" (wait for air) before moving.
- **Air dryer (bộ lọc sấy khí):** a desiccant cartridge that removes water and oil. Each time the governor cuts out it **purges** with a loud "xì!" blast. Noise: "95–115 dB … air dryer purges resulting in levels closer to 115–120 dB" [V] WIKI.
- **Four-circuit protection valve (van bảo vệ 4 dòng):** splits the air into 4 circuits: front service, rear service, spring-brake + trailer supply, auxiliaries (horn, seats, suspension). If one circuit bursts, the valve closes and the others keep their pressure [V, generic description, e.g. https://www.truckstops.co.nz/wp-content/uploads/catalogue/brakes/13-brake-valves.pdf and the HOWO part WG9000360523 listing]. Opening/closing pressures are not published for HOWO [E ≈ 6–7 bar].
  - Law: the service brake must be "**từ 2 dòng trở lên**" (2 or more circuits) [V] QCVN09d §2.5.2.
- **Reservoirs (bình hơi):** EU-style trucks use 20, 30 or 40 L tanks. A WABCO 40 L tank is code "AL276", meaning Ø 276 mm [V-listing https://www.fixparts-online.com/en/brakes/air-brake-systems/air-reservoir/wabco-air-reservoir-40l-al276-8900343020] → length ≈ 40 L / (π·0.138²) ≈ 0.67 m + domed ends ≈ **0.75 m** [C].
  - Tractor: typically 4–6 tanks (wet tank + front + rear + parking/trailer), **≈ 120–160 L total**; semi-trailer: 1–2 tanks of 40–80 L [E].
  - Sizing rule (US): service + supply reservoirs ≥ **12×** the combined volume of the service brake chambers (trailers ≥ 8×) [V] https://www.law.cornell.edu/cfr/text/49/571.121 (S5.1.2.1). R13: after **8 full-stroke** applications the tank must still give secondary braking [V] R13 Annex 7 A §1.2.1.
  - QCVN09d §2.5.7: after 8 full-stroke applications "độ giảm áp suất trong bình chứa khí nén không được quá 392 kPa (… 4 kG/cm²)" [V, draft wording]. ⚠ As worded this looks very strict: my estimate for 8 full applications with 160 L of tanks is a drop of about 2 bar. Check the issued text before putting it on screen.
- **Drain valves:** water collects in the tanks (§7.1). Each tank has a drain cock or an automatic drain valve.

---

## 3. Service brake: pedal → relay valve → chamber → slack adjuster → S-cam → shoes → drum

### 3.1 Signal path
1. **Tổng phanh (dual foot brake valve / treadle):** the delivered pressure is **proportional to pedal travel**. Light pedal ≈ 0.5–1.5 bar, emergency stop = full tank pressure [E for the numbers; proportionality is standard, BENDIX]. It has two sections, one per circuit (primary = rear, secondary = front) [V] BENDIX.
2. **Relay valve (van rơ-le) near the rear axles:** the pedal sends only a small "signal" volume down a long line. The relay valve, fed from a nearby reservoir, then fills the big chambers through short pipes. It works "as a relay station to speed" application, and also exhausts the chambers right at the axle on release. Output is within ≈ 1 psi of the control pressure [V] BENDIX pp. 20–30.
3. **Brake chamber (bầu phanh):** air on a rubber diaphragm pushes the push-rod (cần đẩy). Force = pressure × effective area [V] BENDIX: "A Type 30 brake chamber has 30 square inches effective area". Bendix example: 60 psi in a Type 30 gives ≈ 1 800 lbf (8.0 kN).
4. **Slack adjuster (cóc phanh):** a lever, 5–6 in (127–152 mm) long, that turns the push-rod force into camshaft torque. With the same 1 000 lbf chamber force, a 6" arm gives 6 000 lb·in instead of 4 000 lb·in with a 4" arm [V] BENDIX p.~50. Since 1994 (US) it is **automatic**: it takes up lining wear by itself [V] OR-CDL.
5. **S-cam (cam chữ S)** at the end of the camshaft turns ≈ 15–25° and spreads two rollers. Each roller pushes one shoe (guốc) against the drum (tang trống) [V mechanism, BENDIX; angle C below].
6. **Return springs** pull the shoes back when the air exhausts.

### 3.2 Chamber sizes (true scale) [V] CFR393 table
| Type | Effective area | Outside Ø (clamp ring) | Readjust limit, standard stroke | Long stroke | Typical use |
|---|---|---|---|---|---|
| 16 | 16 in² = 103 cm² | 6 3/8 in = **162 mm** | 1 3/4 in (44 mm) | 2 in | light steer axles |
| 20 | 20 in² = 129 cm² | 6 25/32 in = **172 mm** | 1 3/4 in (44 mm) | 2 in (2.5 in for 3" rated) | steer axle |
| 24 | 24 in² = 155 cm² | 7 7/32 in = **184 mm** | 1 3/4 in (44 mm) | 2 in (2.5 in for 3" rated) | steer axle, light drive |
| **30** | **30 in² = 193.5 cm²** | 8 3/32 in = **206 mm** | **2 in (51 mm)** | 2 1/2 in (64 mm) | **drive axles + trailer axles (as 30/30 spring brake)** |
| 36 | 36 in² = 232 cm² | 9 in = **229 mm** | 2 1/2 in (64 mm) | — | heavy rear |

- Rated (maximum) stroke of a standard Type 30: **2.5 in = 64 mm**. Readjust limit = 2 in. A normal working stroke when well adjusted is ≈ 1.5–1.75 in (38–44 mm) [V for limits, MGM listing "TR3030T … 2.50" stroke" https://www.finditparts.com/products/394031/mgm-3431051 ; working stroke E].
- If the slack adjuster moves more than ≈ 1 in (25 mm) when pulled by hand at the push-rod, the brake needs adjusting [V] OR-CDL.
- Areas in cm² = in² × 6.4516 [C].
- For our rig [E]: steer axle **Type 20 or 24 single** chambers; 2 drive axles + 3 trailer axles **Type 30/30 spring-brake** chambers → **2 + 10 = 12 chambers**.

### 3.3 Force chain at 6 bar (HOWO-class drive axle) — draw as a row of growing arrows
| Step | Formula | Result | Tag |
|---|---|---|---|
| Air in chamber | p = 6 bar = 0.6 MPa | — | [E] hard stop with 8 bar tanks |
| Push-rod force | 0.6 MPa × 193.5 cm² | **≈ 11.6 kN** (≈ 1.2 tf); at 8 bar ≈ 15.5 kN. Minus ≈ 0.3–0.5 kN return spring | [C]; spring [E] |
| Camshaft torque | 11.6 kN × 0.150 m (6 in slack) | **≈ 1.7 kN·m** | [C] |
| Roller (shoe-tip) force | T / (2 × r_cam), effective cam lever r ≈ 12.7 mm | **≈ 68 kN per shoe** (≈ 7 tf; ≈ 58 kN after ≈ 15 % cam/roller friction loss) | [C]; r_cam [E] ⚠ |
| Drum drag force | brake factor C* ≈ 0.8 (both shoes, S-cam, µ ≈ 0.4) × 58 kN | ≈ 46 kN at the drum surface | [C]; C* [E] ⚠ |
| Brake torque | 46 kN × 0.205 m (Ø 410 drum) | **≈ 9.5 kN·m per wheel-end** | [C] |
| Force at the road | 9.5 kN·m / 0.52 m tyre radius | ≈ 18 kN per wheel-end | [C] |
| Whole rig check | 10 × 18 kN + 2 steer × ≈ 10 kN ≈ 200 kN, then 200 kN / 48 t | **≈ 4.2 m/s²** at 6 bar (≈ 5.5 m/s² at 8 bar) | [C] — consistent with R13 Type-0 ≈ 5 m/s² (§8) ✔ |

Ratios for a "force grows" graphic [C]: chamber 11.6 kN → each shoe ≈ 60–70 kN, so **×5–6**. The pressure–area step itself is a gain of 193.5 cm² × 6 bar.
⚠ Uncertain: the effective S-cam lever (≈ 0.5 in) and the brake factor are textbook-typical, not HOWO data. Present the last three rows as "≈".
Bendix rating cross-check: a "type 20" slack adjuster is rated 20 000 lb·in = **2.26 kN·m** max torque [V] BENDIX, so 1.7 kN·m at 6 bar fits.

### 3.4 Geometry [C]
- Camshaft rotation = stroke ÷ slack length: 40 mm / 150 mm = 0.27 rad ≈ **15°** (normal); 64 mm / 150 mm ≈ **24°** (max stroke).
- Roller lift ≈ r_cam × θ ≈ 12.7 mm × 0.27 ≈ **3.4 mm** per side. This covers the lining clearance (≈ 0.5–1 mm [E]) plus deflection of the shoes, drum and linkage.

---

## 4. Spring brake (bầu phanh lốc kê): parking + emergency, fail-safe
- **Construction:** a "piggyback" chamber bolted behind the service chamber, for example a **Type 30/30** (30 in² service + 30 in² spring side), Ø 206 mm. A very strong coil spring sits in the rear housing [V] BENDIX; MGM TR3030 listings.
- **Spring force:** **≈ 1 500–2 500 lbf = 6.7–11 kN** [E, third-party training text https://open-exam-prep.com/study-guides/ase-t4/parking-emergency-brakes/spring-brake-chambers-operation]. This equals a Type 30 service chamber at ≈ 3.5–5.7 bar [C]. MGM heavy-duty option: +145–160 lb extra at 1.25 in stroke [V-listing].
- **Held OFF by air:** in normal driving ≈ 6–8 bar in the spring chamber compresses (cages) the spring. Full release needs **≥ ≈ 4.1 bar (60 psi)** [V]. The spring pushes the **same push-rod → same slack adjuster → same S-cam** [V] Newfoundland manual: "operate the brakes through the same linkage" https://www.gov.nl.ca/airbrakemanual/how-the-basic-system-works/parking-brakes/
- **Parking:** the **hand valve (van phanh tay)** exhausts the spring chamber → spring applies the brake. In the US the knob is "usually a square, yellow button" [V] Newfoundland manual; on EU/Chinese trucks it is a lever with "P" [E]. The exhaust makes the big "PSSSHH" [E].
- **Air lost on the road:** pressure falls → red lamp/buzzer at ≈ 5.5 bar [E] → springs start dragging at ≈ 4.5–5 bar → fully applied by ≈ 1.5–3 bar [V US ranges, §2.1]. "A sudden loss of air pressure would result in full spring brake pressure immediately." [V] WIKI
- **R13 rules:** springs may start to act only below **80 %** of the minimum normal pressure (R13 Annex 8 §2.5); a warning must sound when the springs begin to move (§2.6); when the system is recharged from zero, springs stay applied until the service brake can give secondary braking (§2.3.3); applying the tractor's springs must also brake the trailer (§2.7) [V] R13 part 02/03.
- **Law (VN):** parking brake must hold the empty vehicle on a **20 % slope** both ways (or total parking force ≥ 16 % of unladen weight on a roller tester) [V] QCVN09d §2.5.9. R13: laden vehicle on **18 %**; tractor holding the whole combination on **12 %** [V] R13 Annex 4 §2.3.1–2.3.2.
- **Mechanical release ("caging bolt"):** to tow a truck with no air, the mechanic screws the **release bolt** (stored in a pocket on the chamber side) into the spring housing and winds the spring back [V MGM "externally stored release bolt"; R13 Annex 8 §3: an auxiliary release must exist, and any tool must be kept on the vehicle]. ⚠ The spring holds 7–11 kN. Never open (disassemble) a spring chamber [E, standard safety warning].

---

## 5. Trailer: two lines and automatic braking
| Line | EU/ISO (VN uses EU/Chinese style [E]) | US | Function |
|---|---|---|---|
| **Supply / emergency** | **RED** coupling head | red | Constantly charges the trailer reservoirs (≈ 7–8.5 bar). **Loss of pressure = trailer brakes itself.** |
| **Control / service** | **YELLOW** coupling head | blue | Carries the brake signal; 0 when not braking, equal to the tractor's chamber pressure when braking. |
- Colours / ISO 1728: red supply, yellow brake/control; stop lugs prevent cross-coupling red to yellow [V] https://www.haldex.com/en/europe/trailer-application-guide/brakecomponents/coupling-head/ ; heads rated **10 bar** max, M16/M22 threads [V] https://kramp.com/shop-us/en/vp/quick-coupler-air-brake-2-pipe--ticItemGroup-47661349
- **Trailer emergency relay valve (van rơ-le khẩn cấp):** while the red line is pressurised it relays yellow-line signals. If the red line pressure drops (hose ripped, trailer breaks away), it dumps trailer reservoir air into the trailer chambers, so **the trailer brakes itself** [V] Haldex coupling-head page ("the emergency valve applies the trailer brakes").
- **R13 numbers [V]:**
  - When the supply line is vented at ≥ 100 kPa/s, the trailer's automatic braking must start **before the pressure falls to 200 kPa (2 bar)** (§5.2.1.18.4.2).
  - Automatic braking (breakaway) performance ≥ **13.5 %** of max stationary wheel load from 40 km/h (Annex 4 §3.3).
  - Semi-trailer service brake reference braking rate **45 %** (§5.1.4.6.3).
  - A trailer reservoir must survive **8 full applications** and still give ≥ ½ of the first application, tested from 850 kPa with a 750 kPa control line (Annex 7 A §1.3).
  - An uncoupled trailer must be releasable 3 times (§2.4 Annex 8).
- US: the tractor-protection valve closes at 20–45 psi and the trailer brakes apply [V] OR-CDL.

---

## 6. Brake lag and the "psssh" sound
| Item | Value | Tag |
|---|---|---|
| R13 vehicle limit | Pedal stroked in 0.2 s → the **least favourable chamber** must reach **75 %** of its final pressure within **0.6 s** of pedal start | [V] R13 Annex 6 §2.4 |
| R13 tractor at the trailer coupling | ≤ 0.4 s to 75 % at the end of a 2.5 m × Ø 13 mm test hose + 385 cm³ volume | [V] R13 Annex 6 §2.5 & EU 71/320 Annex III https://legislation.gov.uk/eudr/1971/320/annex/III/2007-01-01?view=plain |
| R13 trailer | ≤ 0.4 s from 65 kPa at the coupling to 75 % in the trailer chamber | [V] R13 Annex 6 §3.5.1 |
| Brake lag (US driver manual) | "**one-half second or more**"; at 55 mph it adds ≈ 32 ft (≈ 10 m) | [V] OR-CDL |
| Lag distance, 48 t rig | 0.5 s × 16.7 m/s (60 km/h) = **8.3 m**; at 80 km/h **11 m** | [C] |
| Draw timing [E] | pedal 0 s → front chambers rise 0.1–0.4 s → drive axles (via relay) 0.15–0.45 s → trailer axles 0.3–0.7 s. Pressure curves are S-shaped and reach ≈ 75 % at those times | [E] built from the R13 limits |
| Why a relay valve | Without it, all the chamber air would have to travel from the pedal valve at the cab through ≈ 5–8 m of pipe (the tractor) and ≈ 10–14 m more (the trailer). The relay sits next to the axle with its own tank, so only a tiny signal travels | [V] BENDIX ("relay station to speed"); lengths [E] |
| Air used per full stop [C] | Type 30 at 64 mm stroke ≈ 193.5 cm² × 6.35 cm ≈ **1.2 L**; 12 chambers ≈ 14 L. At 6 bar that is **≈ 85 L of free air** per hard stop (+ lines) | [C] |
| The "PSSSH" sound | On pedal release, the relay valve / quick-release valves exhaust chamber air to atmosphere right at the axle. Setting the parking brake dumps all spring chambers at once (loudest). The dryer purge at cut-out is a separate periodic blast, 115–120 dB | [V] WIKI dB; mechanism [V] BENDIX |

---

## 7. Faults, safety, Vietnamese context

### 7.1 Water in the tanks (VN is hot and humid)
- Physics [C]: air at 30 °C, 80 % RH holds ≈ 24 g/m³ of water (saturation 30.4 g/m³). Compressed to ≈ 9.5 bar abs and cooled back to 30 °C, it can only hold 30.4 / 9.5 ≈ 3.2 g per original m³. **≈ 21 g of water condenses per m³ of air the compressor pumps.**
- A working day using ≈ 20–50 m³ of free air [E] gives **≈ 0.4–1 L of water per day** [C] if the dryer is worn or missing. Water corrodes valves, washes out grease, and in cold climates freezes. → **Drain the tanks daily** (US manuals require draining tanks; the dryer reduces this need) [V] OR-CDL §5.1.
- Oil carry-over from a worn compressor loads up the dryer [E].

### 7.2 Brake fade on long descents
- Drum fade becomes severe at ≈ **260–315 °C** [V] (from `dong-co-dau-keo` research) https://www.fleetequipmentmag.com/truck-brake-fade-why-how-minimize/
- **Mechanical fade from drum expansion [C]:** cast iron α ≈ 11·10⁻⁶ /K. A Ø 410 mm drum heated +300 K grows by 410 × 11·10⁻⁶ × 300 ≈ **1.35 mm in diameter**, so each shoe must travel ≈ 0.7 mm further. Through the cam ratio (150 / 12.7) that is ≈ **8 mm more push-rod stroke**. A brake already at 44 mm of a 51 mm limit then "runs out of stroke": the pedal goes down, but the brake gives less. **Out-of-adjustment slack adjusters + hot drums = no brakes.**
- Linings lose friction (µ drops) when overheated: "Khói xuất hiện kèm mùi khét, lực ma sát giảm" (smoke and a burnt smell, friction falls) [V] https://vnexpress.net/nhiet-do-ke-thu-cua-he-thong-phanh-2820216.html
- **Đèo Bảo Lộc** (QL20): ≈ **10 km**, Km98 → Km108, 2 lanes, steep with many hairpins [V] https://www.vietnamplus.vn/lam-dong-khan-truong-khac-phuc-tinh-trang-xuong-cap-tren-deo-bao-loc-post1139660.vnp ; vertical drop ≈ **500–700 m** [E, not verified].
  - Energy [C]: 48 000 kg × 9.81 × 600 m ≈ **280 MJ**, which equals ≈ **24 emergency stops from 80 km/h** (11.9 MJ each).
  - At 30 km/h, 10 km takes 20 min → ≈ **235 kW** of continuous heat [C].
  - 12 drums ≈ 520 kg of cast iron [E: 45 kg per 420×220 drum, V-listing https://partao.com/unbranded-199100150140n-brake-drum-199100150140n.html], c ≈ 460 J/kg·K → 0.24 MJ/K. Absorbing 280 MJ with no cooling would mean +**1 100 °C** [C]. The service brakes alone cannot do it; they need help.
  - Accidents: tractor-trailer brake failure causing a chain crash on Bảo Lộc pass (VTC News, 26/12/2025) [V title] https://www.vtcnews.vn/xe-dau-keo-mat-phanh-gay-tai-nan-lien-hoan-tren-deo-bao-loc-ar995194.html ; container truck brake failure at ≈ Km99 [V search summary, PLO].
- **Correct technique:** choose a low gear before the descent and use the **engine brake / exhaust brake / retarder** [V] VnExpress "về số thấp từ trước khi xuống dốc" https://vnexpress.net/ky-thuat-do-deo-de-khong-mat-phanh-3810691.html. US method: brake firmly down to ≈ 5 mph below the safe speed, release, repeat (≈ 3 s) — not continuous light braking [V] OR-CDL §5.4.6. Many VN HOWOs have an **exhaust brake (phanh khí xả)**, which is weaker than a Jake brake; it only works above ≈ 20 km/h [V tinhte.vn; E for "weaker"]. R13 Type-II test = energy of a laden truck at 30 km/h down **6 % for 6 km** using the endurance brake (§1.6.1 Annex 4); Type-IIA: 7 %, 6 km, endurance brake alone [V] R13.
  - Check [C]: R13 Type II for 48 t = 48 000 × 9.81 × 360 m ≈ 170 MJ over 12 min ≈ **235 kW** — the same order as Bảo Lộc.

### 7.3 "Tưới nước phanh" (water spraying on drums)
- Practice: many heavy trucks carry an extra water tank and spray water onto the drums on long descents. SAE: "most medium- or heavy-duty vehicles are equipped with an extra water tank, using a water-spraying cooling system to maintain the temperature of the brake drum" — and spraying "may harm the safety of other vehicles, especially passenger cars" [V] SAE 2020-01-1639 https://saemobilus.sae.org/papers/design-active-water-cooled-drum-brake-system-heavy-duty-truck-2020-01-1639 (China context).
- Why it "works" [C]: 1 kg of water heated from 30 °C and boiled absorbs ≈ 0.3 + 2.26 ≈ **2.6 MJ**. Absorbing all 280 MJ of Bảo Lộc would take **≈ 110 L** of water.
- Why it is risky:
  - **Thermal shock**: spraying a drum at 300 °C+ causes heat-check cracks and distortion. VnExpress: "Lưu ý không phun nước để làm mát đĩa phanh, vì thay đổi nhiệt độ đột ngột có thể khiến đĩa phanh cong vênh" (do not spray water on brakes; sudden temperature change warps them) [V] https://vnexpress.net/mat-phanh-va-cach-phong-tranh-4878302.html
  - Cracked drums are a defect: cracks must not exceed half the width of the friction area [V] OR-CDL §5.3.2.
  - Wet, slippery road for the vehicles behind [V] SAE above.
  - When the tank runs dry mid-descent, the brakes are suddenly hot [E].
  - It hides the real problem (wrong gear, no auxiliary brake, maladjusted brakes) [E].
- ⚠ No VN regulation text found that bans or allows spray systems. Say "nguy hiểm, không khuyến khích" (dangerous, not recommended), not "illegal".

### 7.4 Other faults
- **Low air on the road** → red lamp → springs apply, often at an inconvenient spot. That is the fail-safe; it beats having no brakes [V §4].
- **Out-of-adjustment slack adjusters**: stroke beyond the 2 in (Type 30) limit means a weak brake. US roadside inspections (CVSA Operation Airbrake) focus on this [V] https://cvsa.org/programs/operation-airbrake/air-brake-chamber-pushrod-stroke/
- **Unequal L/R braking**: chamber sizes and slack lengths must match on both ends of an axle [V] CFR393 (b),(c). VN inspection: L/R braking force difference KSL ≤ **25 %** [V] QCVN09d §2.5.8.1.
- **Lining limits** (US, non-steer drum): ≥ 6.4 mm at shoe centre [V] CFR393 (d).

---

## 8. Regulations
- **VN: QCVN 09:2024/BGTVT** (safety & environment for automobiles), issued by TT 48/2024/TT-BGTVT (15/11/2024), replacing QCVN 09:2015 [V search summary of the issued PDF https://sgtvt.hanam.gov.vn/PublishingImages/Pages/01-11-2025/11-00-28/QCVN%2009.2024%20BGTVT.pdf]. Brake clauses from the **draft** [V QCVN09d, wording may have changed]:
  - Service + parking brakes required, independently actuated; service brake ≥ 2 circuits and on **all wheels** (§2.5.1–2.5.2).
  - "Dầu phanh hoặc khí nén … không được rò rỉ" (no fluid/air leaks) (§2.5.3).
  - Air brakes: 8 full-stroke actuations, then the tank pressure drop ≤ 392 kPa (§2.5.7; see ⚠ §2.2).
  - Road test, laden, heavy vehicles: from **30 km/h, stopping distance ≤ 10 m or peak decel ≥ 5.0 m/s²**, within a 3.0 m lane. **The laden test does not apply to tractor-semitrailer combinations** (Table 6, note 1). Unladen: ≤ 9 m / ≥ 5.4 m/s² (Table 5).
  - Roller tester: total braking ≥ **50 %** of unladen weight; parking ≥ 16 % / holds on a 20 % slope (§2.5.8–2.5.9).
  - Sleeper coaches must have ABS (§2.5.10).
  - Effective date: not confirmed ⚠.
- **UN R13** (heavy vehicles M, N, O) [V] R13 parts on mlit.go.jp:
  - Response time 0.6 s (Annex 6).
  - Energy reserve: 8 strokes (Annex 7).
  - Warning device: "5th application" rule (§5.2.1.13).
  - Secondary braking, category N: s ≤ 0.15 v + 2v²/115, dm ≥ 2.2 m/s², N3 from 40 km/h (Annex 4 §2.2).
  - Parking: 18 % slope / combination 12 % (Annex 4 §2.3).
  - Type-II 6 % × 6 km at 30 km/h (Annex 4 §1.6).
  - Trailer automatic braking ≥ 13.5 % (Annex 4 §3.3).
  - Spring brakes (Annex 8).
  - **Service brake N3 Type-0:** from 60 km/h; the table cells for s and dm did not extract from the PDF. From memory of R13: s ≤ 0.15 v + v²/130 → **≈ 36.7 m at 60 km/h, dm ≥ 5.0 m/s²** [E, recalled, not re-verified ⚠].
  - Check for our rig [C]: lag 8.3 m + 60²/(2·3.6²·5.0) = 27.8 m → ≈ 36 m.
- US equivalents (for comparison only): FMVSS 121, 49 CFR 393.47.

---

## 9. Our rig: brakes per axle (HOWO 6×4 + 3-axle semi-trailer, 48 t)
| Axle | Brake | Chamber | Drum (Ø × lining width) | Tag |
|---|---|---|---|---|
| 1 Steer (tractor) | S-cam drum, service only (some models have no spring brake on steer) | Type 20/24 single | **Ø 410 × ≈ 156–160 mm** | Hyundai Xcient (QZ) cargo spec sheet: front "ø410 × 156 × 19", rear "ø410 × 220 × 19", "Dual circuit fixed S cam with spring loaded chambers" [V-secondary] https://www.scribd.com/document/520836338/Products-Truck-Qz-Cargo-Spec |
| 2–3 Drive tandem | S-cam drum + spring brake | Type 30/30 | **Ø 410 × 220** (Hyundai) / **Ø 420 × 220**, 45 kg (Sinotruk part 199100150140N, HOWO) | [V-listing] partao.com (above) |
| 4–6 Trailer tridem (Fuwa-type 13 t axles) | S-cam drum + spring brake | Type 30/30 | **Ø 420 × 180** | [V-listing] Fuwa-style 13 t axle "420 X 180", track 1 840 mm https://www.goldsupplier.com/provide/p140170446.html |
- Lining thickness ≈ 19 mm new [V Xcient sheet]; legal minimum (US) 6.4 mm [V CFR393].
- Meritor/Cummins "410 G" EU drum brake: shoe width 180/220 mm [V search summary of https://www.cummins.com/en-eu/components/products/drivetrain-systems/brakes/410-g].
- **Discs (mention):** Air disc brakes (phanh đĩa khí nén) use the same chamber pushing a lever inside a caliper. They do not suffer drum expansion fade and respond faster; drawbacks are cost and weight [E]. Trailer disc axles are ≈ Ø 430 × 45 mm rotors [V-listing LEAO 13 t https://bestsuppliers.com/products/iaegsboqnsak/leao-fuwa-trailer-axles-air-suspension-lifting-axle-disc-brake-axle-for-truck-trailer]. Hyundai's 2025 Korean Xcient spec lists "브레이크 마찰재 형식: 디스크" (disc) [V] https://www.hyundai.com/ccontents/carmng/CP00000006/xcient-2025-spec.pdf. "Most types of truck air brakes are drum brakes, though there is an increasing trend towards the use of disc brakes" [V] WIKI. On VN roads, drums dominate the HOWO/Chinese fleet [E].

---

## 10. Dimensions table for drawing (true scale)
| Part | Size | Tag |
|---|---|---|
| Drum, tractor drive / HOWO | **Ø 420 mm inside × 220 mm** braking width; outside with fins ≈ Ø 460–480 mm; wall ≈ 18–22 mm; ≈ 45 kg | [V-listing] Ø/width/mass; outside/wall [E] |
| Drum, Hyundai / EU size | Ø 410 × 220 (rear), Ø 410 × 156 (front) | [V-secondary] |
| Drum, trailer | Ø 420 × 180 | [V-listing] |
| Wheel / tyre (for scale) | 11.00R20 / 12R22.5, Ø ≈ 1 080 mm; drum sits inside the 20"/22.5" rim (rim Ø ≈ 508/572 mm) | [V] previous rig research |
| Brake shoe | arc ≈ 2 × 110–120° each, lining 19 mm thick, width = drum width minus a few mm | [E]; 19 mm [V] |
| S-cam head | ≈ 60–70 mm across the "S", effective lever ≈ 12–13 mm, rotation 15° (normal) – 24° (max) | [E]; angles [C] |
| Camshaft | Ø ≈ 38–41 mm (1.5 in spline), length ≈ 300–500 mm (from bracket to cam) | [E] |
| Slack adjuster (cóc phanh) | **150 mm** centre-to-centre (5.5–6 in = 140–152 mm), body ≈ 60 mm wide | [V] Bendix 4"/6" example; lengths [E] |
| Service chamber Type 30 | **Ø 206 mm**, body depth ≈ 110–130 mm | [V] Ø; depth [E] |
| Spring brake Type 30/30 | **Ø 206 mm**, total length ≈ 300–360 mm (without push-rod) | [V] Ø; length [E] ⚠ |
| Steer chamber Type 24 / 20 | Ø 184 / 172 mm | [V] |
| Push-rod | Ø 16 mm (5/8 in thread), stroke 40 mm working / 51 mm limit / 64 mm max | [V] thread/limits (MGM listing, CFR393); working [E] |
| Reservoir 40 L | **Ø 276 × ≈ 750 mm**; 20 L ≈ Ø 246 × 500 mm | [V] 276 code; lengths [C/E] |
| Tractor tanks total | 4–6 tanks, ≈ 120–160 L | [E] |
| Compressor (HOWO A7) | twin-cylinder, 636 cc, ≈ 250 × 200 × 250 mm block on the engine's side, gear-driven | [V] 636 cc; size [E] |
| Air dryer | cartridge Ø ≈ 135 mm × 160 mm on a valve body; total ≈ 300 mm tall | [E] |
| Coupling heads | palm-sized, ≈ 100 mm long; red + yellow; hose Ø ≈ 12–13 mm in coils | [V] colours; R13 13 mm ID test hose; size [E] |
| Gauge | Ø ≈ 52 mm dial, 0–10 bar, two needles (circuit 1 / 2) | [E] |

---

## 11. State table for the key scenes (draw values, bar) [E based on §2–§5]
| Scene | Tanks | Foot valve | Service chamber (bầu phanh) | Spring chamber (lốc kê) | Spring | Red line (supply) | Yellow line (control) | Brake shoes | Sound / lamp |
|---|---|---|---|---|---|---|---|---|---|
| **0. Start-up, empty** | 0 → 8.5 (2–7 min) | closed | 0 | 0 → 6+ | **applied** until ≈ 4–5 bar | 0 → charging | 0 | on (parked) | red lamp + buzzer until > 5.5 bar; dryer "xì" at cut-out |
| **1. Driving** | 7–8.5 (compressor cycles) | closed | **0** | **≈ 6–8** (caged) | compressed | ≈ 7–8.5 | 0 | off, gap ≈ 0.5–1 mm | quiet |
| **2. Light braking** | 7–8.5 → drops ≈ 0.1–0.3/stop | partly open | ≈ 1 | 6–8 | compressed | 7–8.5 | ≈ 1 | light contact | — |
| **3. Hard braking** | drops ≈ 0.3–0.5 | fully open | **≈ 6** (≈ 11.6 kN push-rod) | 6–8 | compressed | 7–8.5 | ≈ 6 | ≈ 60–70 kN per shoe | — |
| **4. Pedal released** | 7–8.5 | exhaust | 6 → 0 in ≈ 0.3–0.5 s | 6–8 | compressed | 7–8.5 | → 0 | spring back | **"PSSH"** at relay valves |
| **5. Parked** (hand valve "P") | 7–8.5 (engine off: leaks < 0.2 bar/min) | closed | 0 | **0** (exhausted) | **extended → brake on** (7–11 kN) | 7–8.5 (trailer springs or service applied via the trailer valve [E]) | 0 / trailer-check | on | loud **"PSSSHH"** |
| **6. Air lost** (hose bursts) | falling: 8 → 5.5 (warn) → 4.5 (drag) → 2 (full) | — | ≈ 0 (no supply) | falls with tank | **extends automatically** | falls; trailer automatic braking must start before 2 bar | 0 | **on automatically (fail-safe)** | red lamp + buzzer |
| **7. Trailer breaks away** | tractor: four-circuit valve keeps its own circuits | — | tractor normal | tractor normal | — | **ripped → 0** | ripped | **trailer: emergency relay dumps trailer tank → trailer brakes ≥ 13.5 %** | hiss from the hose ends |

---

## 12. Suggested scene skeleton (60 s, one idea per scene)
1. **Hook (0–6 s):** 48 t rig descending a pass; hero number **"48 tấn → cần ≈ 24 tấn lực phanh"**.
2. **Supply (6–15 s):** compressor → dryer → 4-circuit valve → tanks. Gauge needle climbs to **8,5 bar**; dryer "xì".
3. **Force chain (15–28 s):** pedal → relay → **bầu phanh Ø 206 mm: 6 bar × 193 cm² = 11,6 kN** → cóc phanh 150 mm → cam S turns 15° → shoes **≈ 6–7 tấn lực mỗi guốc** → drum Ø 420.
4. **Release (28–32 s):** "PSSH": air dumped at the axle (relay), lag ≈ 0,5 s = 8 m at 60 km/h.
5. **Spring brake (32–42 s):** cutaway 30/30: air holds the spring back (≥ 4 bar). Hose bursts → gauge falls 8 → 5,5 (lamp) → 2 bar → spring slams on. **"Mất hơi = tự phanh"**.
6. **Trailer (42–50 s):** red + yellow lines; breakaway → trailer brakes itself.
7. **Pass warning (50–60 s):** Bảo Lộc ≈ 280 MJ ≈ 24 emergency stops → drums +1 100 °C if brakes alone → use số thấp + phanh khí xả. Water spray = sốc nhiệt, nứt tang trống → nguy hiểm.

---

## 13. Uncertainty flags (do not overstate on screen)
- HOWO-specific governor, warning and four-circuit-valve pressures were **not found**; the VN/EU "draw values" are [E].
- S-cam effective lever (12.7 mm) and brake factor (0.8) are textbook-typical, so the shoe force (≈ 60–70 kN) and wheel torque are ±30 % estimates. The final 4–5 m/s² check suggests the order of magnitude is right.
- Spring force 6.7–11 kN comes from a third-party training source, not a datasheet.
- Bảo Lộc vertical drop (500–700 m) is an estimate.
- R13 N3 service-brake formula (v²/130, 5.0 m/s²) is recalled, because the table cell did not extract.
- QCVN 09:2024 clauses come from the **draft**; the "≤ 392 kPa drop after 8 strokes" clause seems physically strict, so check the issued text.
- Red/yellow (EU) vs red/blue (US) on VN trailers: VN Chinese/EU-style rigs mostly use red/yellow [E]; some imported US-style kit may use blue.
- Chamber depth and spring-brake overall length are estimates; Ø values are regulatory [V].
