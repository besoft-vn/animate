# Research — "Hệ thống khởi động" (máy đề) · Công nghệ 11 / MĐ19 · reference engine Toyota 1NZ-FE (Vios)

Tags: [V] verified, with source · [C] calculated (arithmetic shown) · [E] estimate / generic, NOT 1NZ-specific. Researched 2026-12-07.
Main source: DENSO "Starter & Alternator Manual" (EN), cited below as **DENSO-M**: https://assets.denso-am.eu/production/attachments/Starter-Alternator-Manual-English.pdf

## 1. Which starter does the 1NZ-FE use?
- Toyota EPC lists 1NZ-FE starters as **12 V 0.8 kW** (28100-21020/-21021/-21022) and **12 V 1.0 kW** (28100-21030, cold-region spec, "寒冷地仕様"). [V] https://www.megazip.net/zapchasti-dlya-avtomobilej/toyota/auris-corolla-42429/nze151-53780/nze151h-bhxnk-901896/starter-17649514 (search-reported; this is the NZE15 Corolla/Auris with 1NZ-FE, not a Vios page)
- Planetary-reduction type: the Toyota 1NZ-FE starter inspection says to "check the gear teeth of the **planetary gear** and starter center bearing clutch". [V] https://manuals.autorepairshq.com/Toyota/2012/Yaris%20Hatchback%20L4-1.5L%20%281NZ-FE%29/Repair%20and%20Diagnosis/Starting%20and%20Charging/Starting%20System/Starter%20Motor/Testing%20and%20Inspection/Hatchback%20for%20Cold%20Area%20Specification%20Vehicles (search-reported; the site returned 503)
  - Design: the solenoid sits on top and moves the pinion through a **drive lever (càng gạt)**, like a pinion-shift starter. A planetary gear set sits between the armature and the overrunning clutch. [V] DENSO-M p.17
- Pinion: **9 teeth** in most aftermarket 1NZ/2NZ listings (13 mm pinion at rest, Ø29 mm). One listing gives 10 teeth. [V] https://www.aveska.com.au/starter-motor-12v-1.0kw-9th-cw-toyota-echo-yaris-1 · https://alliedautoonline.com.au/products/bsm1248 → **use 9 teeth (Z_p = 9)**
- Field: DENSO says some P/PA starters use field coils, while **PS/PSW and some PA starters use ferrite magnets**. [V] DENSO-M "Yoke". Whether the 1NZ unit has coils or magnets is not confirmed [E]. The Toyota test text says "field coil lead wire from terminal C". The textbook (CN11/MĐ19) draws a **series DC motor with field coils**, so draw it that way and label it "Cuộn kích từ".
- Brushes (Yaris 1NZ): standard 14.4 mm, minimum 9.0 mm (cold-area unit). The other unit has a 7.6 mm minimum. [V] autorepairshq pages above (search-reported)

## 2. Parts and layout (labels VN/EN)
| Part | EN | Note |
|---|---|---|
| Ắc quy 12 V | battery | feeds terminal 30 through a thick cable |
| Khoá điện – nấc START (ST) | ignition switch START | spring-returns to ON |
| Rơ le đề | starter (ST) relay | Toyota circuits use an ST relay plus a P/N switch (AT) or clutch start switch (MT). Not verified for the Vios [E] |
| Rơ le gài (công tắc từ) | solenoid / magnetic switch | terminals **30** (battery), **50** (from key), **C** (to motor). [V] the Toyota test uses "terminal 30/50/C" (autorepairshq above) |
| Cuộn hút / Cuộn giữ | pull-in / hold-in (holding) coil | **same number of turns, wound in opposite directions** [V] DENSO-M p.12 |
| Lõi thép (pít tông) | plunger | pulls the lever and pushes the contact plate |
| Đĩa tiếp điện | contact plate (main contacts) | joins 30 to C |
| Lò xo hồi vị | return spring | |
| Càng gạt | drive lever / shift fork | |
| Khớp một chiều (con lăn) | overrunning (roller) clutch | outer, inner, rollers, springs [V] DENSO-M p.11 |
| Bánh răng đề | pinion | 9 teeth |
| Vành răng bánh đà | flywheel (MT) / drive-plate (AT) ring gear | |
| Bộ truyền hành tinh | planetary reduction | sun gear on armature, 3 planets, fixed internal gear [V] DENSO-M p.18 |
| Cuộn kích từ / Phần ứng / Cổ góp / Chổi than | field / armature / commutator / brushes | series DC motor |

## 3. Sequence (DENSO-M pp.10–13, 16) and on-screen timing
1. **Key to START**: current goes to 50, then through **both** the pull-in and hold-in coils. Their forces add and beat the return spring. [V]
   - The pull-in coil connects to C, so a small current trickles through the motor and turns it slowly. That helps the pinion find a gap [E standard textbook].
2. **Plunger moves**: the lever pushes the clutch and pinion out along the **spiral (helical) spline**. The spline also screws the pinion in once it touches. [V] DENSO-M p.10
   - **Tooth-on-tooth**: the drive spring (meshing spring) compresses. The contacts still close, the armature turns, and the pinion slips into the next gap. [V] DENSO-M p.13; Bosch poster https://www.boschaftermarket.com/xrm/media/images/parts/starters_and_alternators/pdf_43/en/poster_bosch_starter.pdf (search-reported)
3. **Contact plate closes 30 to C**: the pull-in coil now has battery voltage on both ends, so it is shorted and carries no current. **Only the hold-in coil** keeps the plunger in. [V] DENSO-M p.12
4. **Motor cranks** the engine at about **200–250 rpm**. [V] DENSO-M p.30
5. **Engine fires**: the ring gear now drives the pinion faster than the motor. The clutch **freewheels** (§5). [V] DENSO-M p.11
6. **Key released**: for an instant, current flows from C back through the pull-in coil in **reverse**, and its force cancels the hold-in coil. The return spring pulls the plunger back, the contacts open, the pinion retracts and the motor stops. [V] DENSO-M p.12
- Timing (no published Toyota figures):
  - Solenoid travel and pinion engagement **~20–50 ms** [E].
  - Inrush spike **~20–30 ms** (§4).
  - Crank time before firing on a warm EFI engine **~0.5–1.5 s** [E].
  - For the video, slow-motion is needed: real events 0 → ~0.05 s → ~1 s.

## 4. Numbers
- **Cranking speed**: **≈200–250 rpm** [V] DENSO-M p.30. Generic range **150–250 rpm** [V] (open-exam-prep ASE A6 guide, search-reported). → use **200 rpm**
- **Battery voltage while cranking**: spec is usually **≥ 9.6 V** at 20–25 °C [V] DENSO-M p.30. Toyota: <9.6 V with low current points to the battery [V] https://static.nhtsa.gov/odi/inv/2021/INRD-PE21005-17157.pdf. A healthy car shows **~10–10.5 V** [E].
- **Toyota no-load test**: **≤ 50 A** at 11 V for 0.8 kW, **≤ 90 A** for 1.0 kW. [V] Toyota Carina T170 spec https://www.toyotaman.ru/en/Carina/T170/electrics/power/tablicy-razmerov-i-regulirovok-elektrooborudovanie. Toyota 1KR-FE: 50 A / 90 A at 11.5 V (search-reported). No 1NZ page was found [E: same class].
- **Cranking current**: typical 4-cylinder **80–180 A** [V] Pico, search-reported. → use **~150 A**
  - Check: 0.8 kW ÷ 10 V = 80 A output current; at η ≈ 50 % [E] the input is ≈ **160 A** [C on E].
- **Inrush spike**: one 4-cylinder (Honda Civic) measured **584 A for 20–30 ms** (iATN/diag forum, search-reported). Pico advises a ≥600 A scope range [V search-reported]. → say **"vài trăm A"**, ~400–600 A [E]
- **Planetary ratio**: i = (Z_sun + Z_internal) / Z_sun.
  - DENSO example: 11 + 45 teeth → 56/11 = **5.09 ≈ 1/5** [V] DENSO-M p.18.
  - Planetary starters reduce speed by **1/5 to 1/8**. The PS type raised the ratio from **4.4 to 7.9** [V] DENSO-M p.17–18.
  - The 1NZ unit's ratio is unknown → use **i_pl ≈ 5.1** [E].
  - (Offset/idle-gear "R/RA" reduction types reduce 1/3 to 1/4 [V] DENSO-M p.14. They are not used on the 1NZ.)
- **Ring gear teeth**: no 1NZ figure was found. Toyota-replacement ring gears list 107/115/120/131 teeth [V] ATP ZA-516 = 115 T https://www.carid.com/atp/product-mpn-za-516.html. → use **Z_r ≈ 115** [E]
- **Pinion to ring ratio**: 115 / 9 = **12.8 : 1** [C on E]. Generic range 12–20 : 1 [V search-reported].
- **Total ratio**: 12.8 × 5.1 ≈ **65 : 1** [C on E]
- **Speeds at 200 rpm crank** [C on E]:
  - pinion = 200 × 12.8 = **2,560 rpm**
  - armature = 2,560 × 5.1 ≈ **13,000 rpm** (a "compact high-speed motor" [V] DENSO-M)
- **Crank torque if rated power is reached at 200 rpm**: T = 800 W ÷ (2π·200/60) = 800 ÷ 20.9 ≈ **38 N·m** [C on V/E]
- **Idle after start**: 550–650 rpm (MT), 650–750 rpm (AT) [V] 1NZ-FE manual (see ../danh-lua-hyperframes/research.md). → use **~700 rpm**. Briefly flares to ~1,000–1,200 rpm on start [E].
- **Overspeed without the one-way clutch** [C on E ratios]:
  - At 700 rpm idle: pinion 700 × 12.8 = 8,960 rpm; armature × 5.1 ≈ **45,700 rpm** (≈3.5× its cranking speed)
  - At 3,000 rpm: pinion 38,400 rpm; armature ≈ **196,000 rpm**. The armature would throw its windings out (armature overrun, DENSO-M p.11).
- **Crank-time limits**:
  - DENSO: **≤ 10 s** per attempt, then **wait ≥ 60 s** [V] DENSO-M p.30
  - Toyota owner's manual (Yaris 2011): **do not crank > 30 s at a time** [V] https://www.manualsdir.com/manuals/746429/toyota-2011-yaris-sedan.html?page=128 (search-reported)
  - Toyota bench test of the solenoid: finish within **3–5 s** [V] autorepairshq
  - Starters are short-time rated at **30 s** [V] DENSO-M intro "Overview"
  - → on screen: **"≤ 10 s, nghỉ 1 phút"**

## 5. Roller one-way clutch (DENSO-M p.11)
- Parts: the **outer** race is driven by the motor and has tapered (wedge-shaped) pockets. The **inner** race is part of the pinion. **Rollers** sit in the pockets, and **springs** push them toward the narrow end. [V]
- **Cranking**: the outer race turns faster than the inner. The rollers roll into the **narrow** end and wedge, which locks outer and inner together, so torque reaches the pinion. [V]
- **After firing**: the inner race (pinion) turns faster than the outer. The rollers are pushed against the springs toward the **wide** end, so the races unlock. The pinion spins idly and no torque goes back to the armature. [V]
- Animation tip: draw 4–5 rollers. The outer turns clockwise and the rollers move to the narrow end (lock icon). When the pinion overtakes, the rollers slide to the wide end and the springs compress (freewheel icon).

## 6. Sounds (pitch them to real events) [C on E inputs]
- **Solenoid "clack"**: a single metallic impact at t≈0 (plunger hits its stop and the contacts close). A second softer "clunk" plays on release.
- **Compression rhythm ("rừ-rừ-rừ")**: 4-cyl four-stroke = 2 compressions/rev.
  - 200 rpm → 2 × 200/60 = **6.7 Hz** amplitude modulation (8.3 Hz at 250 rpm). Current peaks follow each compression [V Pico, search-reported].
- **Pinion/ring gear mesh whine**: f = Z_r × n_engine/60 = 115 × 200/60 ≈ **383 Hz** (≈ G4).
  - Check: 9 × 2,560/60 = 384 Hz ✓
- **Planetary mesh**: f = Z_internal × n_carrier/60 = 45 × 2,560/60 ≈ **1.9 kHz** (Z_int = 45 is the DENSO example)
- **Commutator / brush buzz**: segments not published, assume ~24 [E] → 24 × 13,000/60 ≈ **5.2 kHz** (keep it faint, a high hiss).
- **Engine fires**: the whine falls away as the pinion overruns. A short "zing" rises to 115 × 700/60 ≈ 1.3 kHz while still meshed, and lasts only as long as the key is held. Then the engine idle tone takes over: firing frequency = 2 × 700/60 ≈ **23 Hz** (4-cyl).

## 7. Vietnamese title and labels
- Title: **"Máy đề hoạt động thế nào?"**. Alternatives: "Hệ thống khởi động" / "Bên trong máy đề".
- Labels: Ắc quy 12 V · Khoá điện (START) · Rơ le gài · Cuộn hút · Cuộn giữ · Lõi thép · Đĩa tiếp điện · Lò xo hồi vị · Càng gạt · Khớp một chiều · Con lăn · Bánh răng đề · Vành răng bánh đà · Bộ hành tinh · Cuộn kích từ · Phần ứng · Cổ góp · Chổi than · Cực 30 / 50 / C
- Captions: "Đề: ~200 vòng/phút" · "Dòng đề ~150 A" · "Ắc quy tụt ≥ 9,6 V" · "Tỉ số ≈ 65 : 1" · "Không có khớp một chiều: ~45 000 vòng/phút!" · "Đề ≤ 10 s, nghỉ 1 phút"
