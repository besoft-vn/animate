# Research: "Phanh động cơ trên xe tải hoạt động thế nào, và vì sao xe tải cần nó?"

Vertical 1080×1920 video, ≈ 75–85 s, **with narration**, explanatory style (not the "bạn là nhà phát minh" format). Channel: "Vạn vật vận hành như thế nào". Date: 2026-12-12.
Tags: **[V]** verified, source given · **[C]** calculated, formula shown · **[E]** estimate / typical value. Do not put [E] numbers on screen as facts.

Reused, not redone:
- **DK** = `pieces/dong-co-dau-keo-hyperframes/research.md`: Cummins ISX15/X15 (inline-6, 137 × 169 mm, 14.9 L, 450 hp = 336 kW rating, firing order 1-5-3-6-2-4), Jacobs Intebrake table, 5 % grade power, fade 260–315 °C, noise.
- **PK** = `pieces/phanh-khi-nen-hyperframes/research.md`: S-cam drum brakes, Ø 410 mm drum, 12 drums ≈ 520 kg, drum expansion, Bảo Lộc 10 km / energy, water spraying, VnExpress "về số thấp".
- **6X** = `pieces/sau-xi-lanh-dau-keo-hyperframes/research.md`: crank/valve timing (EVO ≈ 50° BBDC [E]), cam at ½ crank speed, real-speed strobe table.

Reference truck for the picture: the same 6-axle rig as the earlier truck videos (tractor + 3-axle semi-trailer), **40 t** in the narration (everyday container load [E]; legal limit up to 48 t [V] DK §2). Engine drawn as the X15 (DK), because Jacobs publishes its brake curve.

---

## 1. Why a truck needs it

### 1.1 The pass: đèo Bảo Lộc (QL20)
| Item | Value | Tag |
|---|---|---|
| Length | **≈ 10 km**, 2 lanes, steep, many hairpins | [V] https://www.vietnamplus.vn/lam-dong-khan-truong-khac-phuc-tinh-trang-xuong-cap-tren-deo-bao-loc-post1139660.vnp ; PK §7.2 |
| Curves | "108 khúc cua" | [V-weak, travel site] https://mia.vn/cam-nang-du-lich/deo-bao-loc-lam-dong-15371 |
| Elevation | top ≈ 980 m, bottom ≈ 415 m → drop ≈ **565 m** | [V-weak, travel site, same page; the page is inconsistent about which end is which] |
| Average grade | 565 / 10 000 ≈ **5.6 %**; steeper hairpin sections ≈ 6–8 % | [C] average; [E] local |
| Accidents | tractor-trailer brake failure → chain crash, VTC News 26/12/2025 | [V title] https://www.vtcnews.vn/xe-dau-keo-mat-phanh-gay-tai-nan-lien-hoan-tren-deo-bao-loc-ar995194.html (PK) |

Why Bảo Lộc: it is the one VN pass with a usable length + drop pair, and it is already in PK. Khánh Lê is longer (**33 km**, QL27C [V] https://vinwonders.com/vi/wonderpedia/news/deo-khanh-le-check-in-cung-duong-phuot-nha-trang-da-lat-tuyet-dep/) but I found no elevation figures, and it is in the news for landslides (6 dead, 11/2025), which would distract. Hải Vân / Lò Xo: no verified length+drop found.

### 1.2 Power that must be removed (40 t, 40 km/h = 11.1 m/s)
P = (m·g·sinθ − rolling − air)·v, rolling Crr 0.006 [E], Cd·A ≈ 6 m² [E]. Rolling + air ≈ 2.8 kN at 40 km/h. [C]

| Grade | Gravity alone | Net, must go into brakes | In mã lực |
|---|---|---|---|
| 5.6 % (Bảo Lộc average) | 244 kW | **213 kW** | 285 hp |
| **6 %** | 261 kW | **230 kW** | **≈ 310 hp** |
| 7 % | 304 kW | 273 kW | 367 hp |
| 8 % | 348 kW | 317 kW | 425 hp |
| 6 %, 48 t | — | 277 kW | 370 hp |

- Screen/narration: "**trọng lực đẩy xe mạnh chừng ba trăm mã lực**" (40 t, 6 %, 40 km/h). [C]
- Whole pass: 40 000 · 9.81 · 565 = **222 MJ** of potential energy; minus ≈ 28 MJ lost to rolling + air over 10 km → **≈ 194 MJ** to be braked away in ≈ 15 min at 40 km/h. [C] (PK used 48 t × 600 m ≈ 280 MJ; same order.)
- Check against the EU test for endurance brakes: R13 Type II-A = laden vehicle, **7 % for 6 km at 30 km/h on the endurance (engine/retarder) brake alone** [V] PK §7.2. The law itself assumes heavy trucks need a non-friction brake for long descents.

### 1.3 What the drum (service) brakes can take
- Heat capacity: 12 drums ≈ 520 kg cast iron × 460 J/kg·K ≈ **0.24 MJ per °C** [C/E] (PK §7.2).
- 230 kW with no cooling → +230 °C in 0.24 × 230 / 0.23 ≈ **240 s ≈ 4 min** [C]. With some cooling, ≈ 5–8 min [E]. → narration "**vài phút**", screen "**> 260 °C**".
- The whole 194 MJ into the drums with no cooling would mean **+800 °C** [C] (impossible: they fail long before).
- Continuous cooling capacity (order of magnitude): per drum ≈ 0.5 m² outside area, convection h ≈ 30–60 W/m²K at 40 km/h + radiation, at ≈ 280 °C → ≈ 5–10 kW per drum → **≈ 60–120 kW for 12 drums** [E/C]. So drum brakes can hold perhaps a **third to a half** of the 230 kW indefinitely; the rest keeps raising their temperature. (No published heavy-truck figure found; keep off screen.)
- Temperatures:
  - "Most brake linings operate best at around **250 °C** and should not exceed **425 °C**" [V] Newfoundland & Labrador Air Brake Manual https://www.gov.nl.ca/airbrakemanual/brakes-and-braking/heat-energy-traction-friction/
  - Fade becomes severe ≈ **260–315 °C** (500–600 °F) drum temperature [V-secondary] https://www.fleetequipmentmag.com/truck-brake-fade-why-how-minimize/ (DK §7). Note: some sources call ≈ 260 °C (500 °F) "normal operating" (same article), so the honest wording is "**quá 260 độ là bắt đầu đuối**".
  - Poor-quality linings "may lose up to a third of their effectiveness at temperatures above 600 °F" (315 °C) [V] same fleetequipmentmag article (via search extract).
- Fade mechanisms (two):
  1. **Lining friction drops** when hot (resin binder outgasses / glazes) [V] https://en.wikipedia.org/wiki/Brake_fade
  2. **Drum expands away from the shoes**: Ø 410 mm drum +300 °C → +1.35 mm diameter [C] (PK §7.2); "for every 0.020 in the drum expands, the push-rod has to travel an additional ¼ in" [V] fleetequipmentmag (search extract). Push-rod runs out of stroke → pedal goes down, little brake.
  - Screen: "**Trống nở ra, má phanh trơn đi**" = both mechanisms in one line.
- VN press: rà phanh liên tục "có thể làm nóng má phanh lên tới vài trăm độ C"; "Bạn phải về số thấp từ trước khi xuống dốc"; "Lực hãm của động cơ ở số thấp tốt hơn nhiều so với phanh" [V] VnExpress 20/9/2018 (reader article) https://vnexpress.net/ky-thuat-do-deo-de-khong-mat-phanh-3810691.html

### 1.4 Runaway-truck lanes (đường cứu nạn / làn thoát hiểm)
- VN design standard: **TCVN 8810:2025 "Đường cứu nạn ô tô – Yêu cầu thiết kế"** (replaces TCVN 8810:2011): built where there are long, steep downgrades; parts = approach (đoạn dẫn), arrester bed of loose gravel (đệm giảm tốc), service lane [V title + search summary] https://thuvienphapluat.vn/TCVN/Giao-thong/TCVN-8810-2025-Duong-cuu-nan-o-to-Yeu-cau-thiet-ke-921882.aspx (page 403 to bot; 2011 PDF: https://static.luatvietnam.vn/tai-file-tieu-chuan-tcvn-8810-2011-yeu-cau-thiet-ke-duong-cuu-nan-o-to-161812-d3/uploaded/VIETLAWFILE/2018/4/TCVN8810_2011_160418115454.pdf.aspx)
- Example: đèo Đá Trắng, "hốc cứu nạn … rải sỏi dày" [V search summary] https://vietbao.vn/kinh-nghiem-lai-xe-sau-vu-o-to-tai-bat-ngo-mat-phanh-tren-deo-da-trang-580883.html
- ⚠ I did **not** verify whether Bảo Lộc has an escape lane. Do not draw one on Bảo Lộc in the video (or leave it unnamed).

### 1.5 Law / practice
- **No clause found** in Luật Trật tự, an toàn giao thông đường bộ 36/2024/QH15 (in force 01/01/2025) requiring "về số thấp / phanh động cơ" on descents [searched, not found]. The rule exists as **driver training practice** (VnExpress above; Báo Văn Hoá https://baovanhoa.vn/xe/mat-phanh-khi-xuong-doc-dai-ky-nang-song-con-ban-can-biet-189488.html). → Narrate as what drivers do ("Tài xế về số thấp…"), never as "luật quy định".
- The 600-question licence bank (Công văn 2262/CSGT-P5, from 01/6/2025) may contain such a question; the PDF could not be downloaded here (proxy reset). Unverified.
- **Water spraying (tưới nước phanh)**: common on VN/Chinese heavy trucks; SAE 2020-01-1639 confirms extra water tanks are common and that spray "may harm the safety of other vehicles" [V] (PK §7.3). Risks: thermal shock → heat-check cracks and warping [V VnExpress https://vnexpress.net/mat-phanh-va-cach-phong-tranh-4878302.html], wet road behind, tank runs dry mid-descent [E]. No VN text bans it: say "**nguy hiểm, không nên**", not "phạm luật". Kept **out** of the main script (one idea per scene); optional line in §6.

---

## 2. How the compression-release brake ("Jake brake") works

### 2.1 Step by step (one cylinder)
1. **Driver lifts off the throttle, switch on** → the ECU **cuts fuel** (no injection) [V] https://www.truckinginfo.com/10202809/engine-brakes-101-part-i-how-engine-brakes-work ("At the top of the compression stroke, no fuel is injected").
2. The wheels, through the gearbox, **keep turning the crankshaft** (the truck drives the engine).
3. **Intake**: air (still boosted by the turbo) fills the cylinder.
4. **Compression**: the piston rises and squeezes the air (CR 18.9 on the X15 [V] DK). This takes work from the crankshaft = braking. Feels "like pumping up a tight ball".
5. **Without the brake**, the squeezed air acts like a spring and **pushes the piston back down**, returning almost all that work → little net braking [V] https://en.wikipedia.org/wiki/Compression_release_engine_brake ("compressed air pushes the piston back down…").
6. **With the brake**, **near TDC of compression** the exhaust valve is **opened briefly** [V] truckinginfo; Wikipedia ("right before the compression stroke ends"). On the X15 Intebrake this is done by a **dedicated cam lobe + brake rocker** (cò mổ phụ) [V] DK §7; on older Jacobs units by an **oil-hydraulic piston** driven from the injector rocker [V] Wikipedia.
7. The compressed air **escapes into the exhaust** ("phụt ra") → the "pop" you hear [V] truckinginfo ("The loud popping sound … is the sound of the compressed air escaping").
8. **Power stroke now has nothing to push** → the piston goes down "empty-handed". Net: the compression work is thrown away as heat in the exhaust/air, not in the wheel brakes.
9. Repeats every cycle in every active cylinder; with 6 cylinders, one event every 120° of crank.

### 2.2 Pressure–volume intuition (for one picture)
- Normal motoring: up the compression curve, then down the **same** curve → loop area ≈ 0 → no braking.
- Jake: up the compression curve, then at TDC the pressure **drops to almost nothing**, and the piston goes down at low pressure → big enclosed area = energy taken per cycle.
- Size check [C]: 403 kW at 1900 rpm ÷ 95 events/s ≈ **4.2 kJ per release**. Adiabatic compression of 2.49 L from ≈ 3 bar abs (boost) at CR 18.9: W = p₁V₁/(γ−1)·(r^(γ−1) − 1) ≈ 3·10⁵ · 2.49·10⁻³ / 0.4 · (3.24 − 1) ≈ **4.2 kJ**. So the numbers agree: the braking really is "one squeezed cylinder of air thrown away, 95 times a second". (Boost in braking mode is [E]; Holset says the VGT gives "enhanced compression brake capability" [V] DK §4.) Not for screen.
- Picture: a simple pressure bar/needle beside the cylinder: climbs while the piston rises (red, "nặng"), collapses at TDC when the valve opens, stays low on the way down.

### 2.3 Power vs rpm and stages
Jacobs table, ISX15 2010 450-hp rating [V] DK §7 (Jacobs Intebrake X15 sell sheet):

| rpm | 1100 | 1300 | 1500 | 1700 | **1900** | 2100 | 2300 |
|---|---|---|---|---|---|---|---|
| braking hp | 122 | 283 | 403 | 490 | **540** | 591 | 616 |

- **540 hp (403 kW) at 1900 rpm > the engine's own 450 hp** [V/C]. Wikipedia: brake power "can be around the same as the engine power" [V].
- Per litre: ≈ 12 kW/L at 1200 rpm, ≈ 31 kW/L at 2200 rpm for a 15 L engine (≈ 630 hp) [V] truckinginfo. Strongly rpm-dependent → **lower gear = higher rpm = more braking** [V] Jacobs ("With a simple downshift to increase the engine speed", DK). Standard brakes work best at 1900–2100 rpm [V] truckinginfo.
- Compare with the need: 230 kW (6 %, 40 t, 40 km/h) needs ≈ 1500 rpm (300 kW available) [C]. So on a 6 % grade the Jake alone can hold 40 km/h with margin; at 8 % / 48 t (≈ 370–425 hp) it needs ≈ 1700–1900 rpm. [C]
- **Stages**: 3-position switch, **Low = 2 cylinders ≈ ⅓, Medium = 4 ≈ ⅔, High = all 6**; some 2-position switches = 3 / 6 cylinders [V-secondary, Jacobs manual text via search extract] https://hawthornecat.com/wp-content/uploads/2022/12/Jacobs-Engine-Brake.pdf ; X15 Intebrake: low/med/high [V] DK §7.
- Newer "HPD" (two releases per revolution, 2-stroke braking) nearly doubles power at cruise rpm [V] truckinginfo — not in script.

### 2.4 Sound
- At 1900 rpm: 6 × 1900 / 120 = **95 pops per second** → "bành bạch / liên thanh" [C] (DK §7).
- With muffler ≈ 80–83 dBA at 50 ft; straight pipe ≈ 96–101 dBA [V] Jacobs brochure (DK §7). Many towns post "**No Engine Brake / No Jake Brakes**" signs [V] Wikipedia. The DPF muffles it a lot on new trucks [V] truckinginfo.
- Audio rule (HYPERFRAMES §4): pitched "tạch" pulse train at the real pop rate (slowed scenes: a few pops/s; real speed 95 Hz buzz), not noise.

### 2.5 Fuel
- No fuel is injected while braking ("There is NO fuel economy penalty to running the engine at 2,200 rpm") [V] truckinginfo.

---

## 3. Exhaust brake (phanh khí xả, "cúp pô")
- **What**: a butterfly valve (van bướm) in the exhaust pipe; closing it raises back-pressure; the pistons must push exhaust out against it on the exhaust stroke → negative torque [V] https://en.wikipedia.org/wiki/Exhaust_brake . The flap has a small hole / slight offset so the pipe is never fully blocked (otherwise valve float) [V search summary of tinhte/patent US5676110].
- **Back-pressure**: up to ≈ **60 psi (≈ 4 atm, 410 kPa)** [V] Wikipedia; Cummins N-11 max 65 psi [V] FleetOwner.
- **Strength vs Jake**: "Compression brakes also provide **twice** the retarding power of exhaust brakes"; "heavy-duty diesels with 10-liter displacements and higher require compression brakes" [V] FleetOwner (2002) https://www.fleetowner.com/news/article/21679565/whats-new-in-engine-retarders . Cummins describes its exhaust brake as "light retarding … light- and medium-duty" [V search extract]. Wikipedia's "60–80 % of engine power" is unsourced and contradicts the others → not used.
  - → Narration "**chỉ khoẻ chừng một nửa**" [V order of magnitude]. For a 12–13 L truck that is ≈ 150–250 hp [E]; no on-screen hp figure, show "≈ ½".
- VN: very common on Japanese/Korean/Chinese trucks (Hino, Isuzu, Hyundai, HOWO): dashboard switch "phanh khí xả"; works only above ≈ 20 km/h [V-weak] https://tinhte.vn/thread/2703637 (PK). "Cúp pô" as a driver slang name [E; not verified in print] — safer to say **phanh khí xả** on screen.
- Many trucks combine both (exhaust flap + compression release); VGT-based "exhaust brakes" on modern engines close the turbo vanes instead of a separate flap [E].

## 4. Retarder (one line)
- **Hydraulic (thuỷ lực)**: Voith retarder on the gearbox/prop-shaft, up to ≈ 3200–3500 N·m, ≈ 600–800 kW with engine brake [V] https://www.voith.com/corp-de/VT_Retarder115CT_18_vvk_VT2316_en.pdf ; Volvo fact sheet https://stpi.it.volvo.com/STPIFiles/Volvo/FactSheet/RET-TH_Eng_09_338533602.pdf
- **Electromagnetic (phanh từ / phanh điện từ, Telma)**: eddy-current discs on the prop-shaft, energy → heat in the rotors; < 60 kg; common on coaches/buses [V] Commercial Motor archive https://archive.commercialmotor.com/article/11th-may-2000/35/-engine-brakes-and-retarders-used-to-be-seen-as
- Script: **not used** (one idea per scene). If needed: "Xe khách lớn còn có phanh từ, hãm ngay trên trục các-đăng."

## 5. Driver controls
- **Switch on the dash** (on/off + low/med/high) or a stalk on the column (Volvo/Scania-style); on HOWO/Hino a rocker switch marked with the exhaust-brake symbol [E for each brand]. Brake engages automatically when the throttle is released and the clutch engaged [V Jacobs manuals, via DK].
- **Gear before the descent**: "về số thấp từ trước khi xuống dốc" [V] VnExpress. Shifting down **during** a steep descent is hard on a manual box and can leave the truck in neutral → classic runaway cause [E, standard CDL teaching].
- Lower gear → engine turns faster at the same road speed → more braking (table 2.3).
- Service brakes: only for corners/adjusting; US CDL method = brake firmly to ≈ 5 mph below safe speed, release, repeat [V] PK (OR-CDL §5.4.6). Narration simplifies to "chỉ dùng trước khúc cua".
- **Slippery road / empty trailer**: the engine brake acts only on the drive axles → can lock them → jackknife. Turn it off on ice/wet; X15 Intebrake is **ABS-integrated** (ABS cuts the engine brake when wheels slip) [V] DK §9.5 (JAKE). Not in script.
- Myth "it damages the engine": factory-fitted, same warranty [V] DK §9.5.

---

## 6. Script (narration) — 20 sentences, ≈ 260 syllables, ≈ 79 s at 3.3 âm tiết/s (+ pauses → ≈ 82–85 s)
Story order (HYPERFRAMES §1b): outside (truck at the top) → problem (drum heat) → key part: one cylinder, compression-release step by step → add one part: exhaust brake → driver: low gear + switch, drums cool → back outside, safe → end line.
Colours: blue = cool air / cool drum, orange-red = heat / compressed hot air, yellow = braking force/energy taken. Syllable counts include "xi lanh", "pít tông" as 2.

| # | Narration | Syl. | Scene picture (one focal point) | Hero number on screen |
|---|---|---|---|---|
| 1 | Xe tải bốn mươi tấn trên đỉnh đèo Bảo Lộc, trước mặt là mười cây số dốc. | 17 | Outside: the loaded rig at the pass top, road dropping in hairpins below (road surface in y 1500–1920 band only as background). Slow one-way push-in. | **40 tấn** (small: "10 km") |
| 2 | Xuống dốc, trọng lực đẩy xe mạnh chừng ba trăm mã lực. | 12 | Truck starts rolling down; one big yellow arrow (gravity component along the road) at the cab. Grade tag "6 %". | **≈ 300 mã lực** |
| 3 | Chỉ đạp phanh thì sức đẩy ấy dồn hết thành nhiệt trong tang trống. | 14 | Cut to ONE wheel drum (cut-away): S-cam shoes press, drum begins to glow; arrow from the yellow force into the drum. | (none; thermometer appears) |
| 4 | Vài phút sau, tang trống nóng quá hai trăm sáu mươi độ. | 12 | Same drum, colour ramps blue → orange; thermometer climbs. | **260 °C** |
| 5 | Trống nở ra, má phanh trơn đi, phanh yếu dần. | 10 | Drum ring grows (exaggerated, label "phóng đại"), gap opens between lining and drum; braking arrow shrinks. | (none) |
| 6 | Vì thế, xe tải còn một cái phanh giấu trong động cơ. | 12 | Back to the truck; cab tilts / ghost view reveals the engine block only (glows). | (none) |
| 7 | Nhìn vào một xi lanh: dầu ngừng phun, bánh xe kéo máy quay. | 13 | Cut-away of ONE cylinder (X15 proportions 137 × 169 mm), others hidden. Injector greys out with "✕"; crank turned by an arrow coming from the wheels. Label "chậm lại". | (none) |
| 8 | Pít tông đi lên ép không khí, nặng như bơm quả bóng căng. | 13 | Piston rises, blue air particles crowd together and turn orange; pressure bar beside the cylinder rises; yellow "work" arrow pulls on the crank. | pressure bar only (no unit) |
| 9 | Bình thường, khí nén bật pít tông xuống như lò xo, trả lại công. | 14 | Ghost/inset replay (same cylinder, desaturated, tag "không phanh"): air spring pushes piston back down; yellow arrow goes back into the crank. Net ≈ 0. | **≈ 0** hãm |
| 10 | Nhưng sát điểm chết trên, một cò mổ phụ mở hé xu páp xả. | 14 | Zoom on the head: the extra brake rocker (highlighted) tips the exhaust valve open a few mm at TDC. Only this part moves. | (label "điểm chết trên") |
| 11 | Khí nén phụt ra, kêu bành bạch, pít tông đi xuống tay không. | 13 | Orange puff escapes into the exhaust port; pressure bar collapses; piston descends with no push. Sound: one pitched "tạch". | (none) |
| 12 | Mỗi lần nén thành một lần hãm, sáu xi lanh thay nhau hãm. | 13 | Pull back to the 6-cylinder cut-away (house rule: whole block in sync), releases light up in firing order 1-5-3-6-2-4, slowed then speeding to real speed with blur. | **95 lần/giây** (real speed, 1900 v/ph) |
| 13 | Ở vòng quay cao, máy hãm tới năm trăm bốn mươi mã lực, hơn cả sức kéo. | 17 | Tachometer needle to 1900; two bars side by side: "kéo 450" vs "hãm 540" (hold 2 s, big difference visible). | **540 mã lực** |
| 14 | Nhiều xe dùng cách đơn giản hơn: van bướm đóng bớt ống xả. | 13 | New part, alone: exhaust pipe cut-away with a butterfly flap rotating closed (small leak hole visible). | (none) |
| 15 | Phanh khí xả này cũng ghìm máy lại, nhưng chỉ khoẻ chừng một nửa. | 14 | Gas crowds behind the flap (orange, pressure arrow back toward the engine); a bar half the length of the Jake bar. | **≈ ½** |
| 16 | Tài xế về số thấp trước dốc, rồi gạt công tắc phanh động cơ. | 14 | Cab interior: hand shifts to a low gear, then flips the 3-position switch (Low/Med/High). One hand, one switch. | (switch: "THẤP · VỪA · CAO") |
| 17 | Số càng thấp, máy quay càng nhanh, hãm càng mạnh. | 10 | Tachometer + one braking bar growing as the needle rises (1100 → 1900 v/ph). | **1.900 v/ph** |
| 18 | Phanh chân chỉ dùng trước khúc cua, nên tang trống vẫn mát. | 12 | The same wheel drum as scene 3–5, now blue; short brake tap at a hairpin, thermometer stays low. | **≈ 100 °C** [E — or omit the number, keep "mát"] |
| 19 | Mười cây số đèo, xe xuống đều và an toàn. | 10 | Back outside, real speed: truck descends the hairpins steadily; faint pitched brake pops; reaches the foot of the pass. | (small: "10 km") |
| 20 | Xuống dốc dài, hãy để động cơ hãm, đừng bắt phanh gánh một mình. | 14 | End card: truck silhouette + one line "Động cơ hãm, phanh chân nghỉ". | (none) |
| | **Total** | **≈ 260** | ≈ 79 s speech at 3.3 syl/s; with ≈ 0.2 s gaps ≈ 83 s | |

Plain text for TTS:
```
Xe tải bốn mươi tấn trên đỉnh đèo Bảo Lộc, trước mặt là mười cây số dốc.
Xuống dốc, trọng lực đẩy xe mạnh chừng ba trăm mã lực.
Chỉ đạp phanh thì sức đẩy ấy dồn hết thành nhiệt trong tang trống.
Vài phút sau, tang trống nóng quá hai trăm sáu mươi độ.
Trống nở ra, má phanh trơn đi, phanh yếu dần.
Vì thế, xe tải còn một cái phanh giấu trong động cơ.
Nhìn vào một xi lanh: dầu ngừng phun, bánh xe kéo máy quay.
Pít tông đi lên ép không khí, nặng như bơm quả bóng căng.
Bình thường, khí nén bật pít tông xuống như lò xo, trả lại công.
Nhưng sát điểm chết trên, một cò mổ phụ mở hé xu páp xả.
Khí nén phụt ra, kêu bành bạch, pít tông đi xuống tay không.
Mỗi lần nén thành một lần hãm, sáu xi lanh thay nhau hãm.
Ở vòng quay cao, máy hãm tới năm trăm bốn mươi mã lực, hơn cả sức kéo.
Nhiều xe dùng cách đơn giản hơn: van bướm đóng bớt ống xả.
Phanh khí xả này cũng ghìm máy lại, nhưng chỉ khoẻ chừng một nửa.
Tài xế về số thấp trước dốc, rồi gạt công tắc phanh động cơ.
Số càng thấp, máy quay càng nhanh, hãm càng mạnh.
Phanh chân chỉ dùng trước khúc cua, nên tang trống vẫn mát.
Mười cây số đèo, xe xuống đều và an toàn.
Xuống dốc dài, hãy để động cơ hãm, đừng bắt phanh gánh một mình.
```

TTS / wording notes:
- No units the voice may misread: no "kW", "bar", "km/h", "%" in the narration (the grade "6 %" is only on screen). Numbers spelled out.
- "pít tông" written with a space (TTS sometimes reads "piston" in English). "xu páp", "cò mổ", "tang trống" are standard VN workshop words.
- "hơn cả sức kéo" refers to the **450 hp** rating of the reference engine (Jacobs table is for that rating). For a 565–600 hp rating, braking ≈ engine power; keep the on-screen pair "450 / 540" so the claim is tied to that engine.
- Optional extra line (+12 syl) if the director wants the water habit, after #18: "Còn tưới nước lên tang trống nóng dễ làm nó nứt." Keep tone "nguy hiểm", not "phạm luật".
- To shorten to ≈ 72 s: drop #9 (keep the "không phanh" ghost as a 1-s visual only) and #17 (merge the tachometer into #16) → ≈ 236 syllables.

Picture/accuracy notes for the animator:
- One-cylinder scenes (7–11) are **slowed** (×60 or more; 6X table) with the label "chậm lại". Real valve lift for the brake event is small (≈ 2–3 mm [E]); exaggerate slightly and say so if needed.
- Brake release timing: opens just before TDC of compression (≈ 10–30° BTDC [E]), closes during the following downstroke [E]; normal exhaust event still happens later.
- In #12 the 6-cylinder sequence follows 1-5-3-6-2-4 [V] DK; releases 120° apart; 95/s at 1900 rpm [C].
- Drum in #3–5/#18 = the same drum as PK (S-cam, Ø 410 mm).

---

## 7. Key numbers (summary)
| Number | Value | Tag |
|---|---|---|
| Truck | 40 t (VN legal max 48 t) | [E] / [V] |
| Bảo Lộc | ≈ 10 km, drop ≈ 565 m, average ≈ 5.6 % | [V] length; [V-weak] heights; [C] grade |
| Gravity push, 40 t, 6 %, 40 km/h | 261 kW gross, **230 kW ≈ 310 hp** to brake | [C] |
| Energy, whole pass | ≈ 194–222 MJ | [C] |
| Drums heat capacity | ≈ 0.24 MJ/°C; +230 °C in ≈ 4 min at 230 kW | [C/E] |
| Drum continuous cooling | ≈ 60–120 kW (all 12) | [E] |
| Fade | ≈ 260–315 °C; lining max ≈ 425 °C | [V] |
| Jake brake | 540 hp @ 1900 rpm (> 450 hp engine), 122 hp @ 1100 | [V] Jacobs |
| Stages | 2 / 4 / 6 cylinders ≈ ⅓ / ⅔ / full | [V-secondary] |
| Pops | 95 per second @ 1900 rpm | [C] |
| Energy per release | ≈ 4.2 kJ (both by power and by p-V) | [C] |
| Exhaust brake | ≈ ½ of a compression brake; back-pressure ≤ 60 psi | [V] FleetOwner, Wikipedia |
| Retarder | ≈ 3200–3500 N·m (Voith) | [V] |

## 8. Uncertain points
1. **Bảo Lộc heights (980 / 415 m)** come from a travel site that contradicts itself; the 5.6 % average is therefore soft. The script avoids the grade and height in narration (only "mười cây số dốc"); the on-screen "6 %" is a typical steep-section figure [E].
2. **"Chừng ba trăm mã lực"** depends on the chosen 40 t / 6 % / 40 km/h scenario and on rolling/air assumptions (±15 %).
3. **"Vài phút → 260 °C"** is a no-cooling heat-capacity calculation; real time depends on drum mass, airflow, and how hard the driver brakes.
4. **Continuous dissipation of drum brakes (60–120 kW)** is my own convection/radiation estimate; no published figure found.
5. **Exhaust brake "≈ half"** rests on a 2002 FleetOwner article + Cummins wording; Wikipedia's 60–80 % of engine power contradicts it. No Hino/HOWO datasheet found.
6. **"Cúp pô"** as the drivers' name for the exhaust brake is not verified in print.
7. **Stage split 2/4/6** is from Jacobs manual text seen only in a search extract; cylinder grouping varies by engine.
8. **No legal clause** found requiring low gear/engine brake on descents (Luật 36/2024 not fully read; the 600-question PDF could not be downloaded). Do not say "luật bắt buộc".
9. Escape lane on Bảo Lộc not verified — don't draw one there.
10. Brake-event valve timing and lift are [E] (not published for the X15).

## 9. Sources
- Jacobs Intebrake X15 sell sheet (via DK): https://www.cummins.com/sites/default/files/jvs/2021-11/Intebrake_X15_Sell_Sheet_32586_Rev_E.pdf
- Truckinginfo, "Engine Brakes 101, Part I": https://www.truckinginfo.com/10202809/engine-brakes-101-part-i-how-engine-brakes-work
- Wikipedia, Compression release engine brake: https://en.wikipedia.org/wiki/Compression_release_engine_brake
- Wikipedia, Exhaust brake: https://en.wikipedia.org/wiki/Exhaust_brake
- FleetOwner, "What's new in engine retarders" (2002): https://www.fleetowner.com/news/article/21679565/whats-new-in-engine-retarders
- Jacobs engine brake manual (stages, search extract): https://hawthornecat.com/wp-content/uploads/2022/12/Jacobs-Engine-Brake.pdf
- Fleet Equipment, truck brake fade: https://www.fleetequipmentmag.com/truck-brake-fade-why-how-minimize/
- Wikipedia, Brake fade: https://en.wikipedia.org/wiki/Brake_fade
- NL Air Brake Manual, heat/friction: https://www.gov.nl.ca/airbrakemanual/brakes-and-braking/heat-energy-traction-friction/
- Voith retarder 115 CT: https://www.voith.com/corp-de/VT_Retarder115CT_18_vvk_VT2316_en.pdf ; Volvo RET-TH fact sheet: https://stpi.it.volvo.com/STPIFiles/Volvo/FactSheet/RET-TH_Eng_09_338533602.pdf
- Commercial Motor (Telma): https://archive.commercialmotor.com/article/11th-may-2000/35/-engine-brakes-and-retarders-used-to-be-seen-as
- VnExpress, Kỹ thuật đổ đèo để không mất phanh: https://vnexpress.net/ky-thuat-do-deo-de-khong-mat-phanh-3810691.html
- VnExpress, Mất phanh và cách phòng tránh: https://vnexpress.net/mat-phanh-va-cach-phong-tranh-4878302.html
- Báo Văn Hoá, Mất phanh khi xuống dốc dài: https://baovanhoa.vn/xe/mat-phanh-khi-xuong-doc-dai-ky-nang-song-con-ban-can-biet-189488.html
- VietnamPlus, đèo Bảo Lộc: https://www.vietnamplus.vn/lam-dong-khan-truong-khac-phuc-tinh-trang-xuong-cap-tren-deo-bao-loc-post1139660.vnp
- mia.vn, đèo Bảo Lộc (heights, weak): https://mia.vn/cam-nang-du-lich/deo-bao-loc-lam-dong-15371
- VTC News, xe đầu kéo mất phanh trên đèo Bảo Lộc: https://www.vtcnews.vn/xe-dau-keo-mat-phanh-gay-tai-nan-lien-hoan-tren-deo-bao-loc-ar995194.html
- TCVN 8810:2025 Đường cứu nạn ô tô: https://thuvienphapluat.vn/TCVN/Giao-thong/TCVN-8810-2025-Duong-cuu-nan-o-to-Yeu-cau-thiet-ke-921882.aspx
- Vietbao, đèo Đá Trắng: https://vietbao.vn/kinh-nghiem-lai-xe-sau-vu-o-to-tai-bat-ngo-mat-phanh-tren-deo-da-trang-580883.html
- tinhte.vn, phanh khí xả: https://tinhte.vn/thread/2703637
- Vinwonders, đèo Khánh Lê 33 km: https://vinwonders.com/vi/wonderpedia/news/deo-khanh-le-check-in-cung-duong-phuot-nha-trang-da-lat-tuyet-dep/
- SAE 2020-01-1639 (water-cooled drums): https://saemobilus.sae.org/papers/design-active-water-cooled-drum-brake-system-heavy-duty-truck-2020-01-1639
