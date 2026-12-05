# Research: Hệ thống bôi trơn và làm mát động cơ (Công nghệ 11)

Reference engine: **Toyota 1NZ-FE**, 1.5 L (Vios/Yaris/Echo). Tags: [V] verified (with URL), [C] computed, [E] estimate.
If a 1NZ-FE figure wasn't available, the closest Toyota/small-engine figure is given and labelled.

## 0. Reference engine basics
- 1497 cm³, bore × stroke 75.0 × 84.7 mm, 79 kW @ 6000 rpm, 139 N·m @ 4200 rpm, CR 10.5:1 [V] (Toyota 1NZ-FE New Car Features, 2005–06 Yaris): https://www.slideshare.net/slideshow/engine-1nzfeengineeg21nzfeengine/196257393
- Explosions per second at 3000 rpm (4-stroke, 4 cyl. = 2 power strokes per crank rev): 3000/60 × 2 = **100 explosions/s** [C]

## 1. Lubrication (bôi trơn)
- Pump: **trochoid (gerotor) gear pump, driven directly by the crankshaft**, at the front of the block / in the chain cover [V] (same Toyota doc above; also https://toyota-club.net/files/faq/05-07-10_faq_nz_eng.htm)
- System: "fully pressurized" (forced) circuit with a full-flow oil filter [V] (Toyota doc). Filter mounted on the side of the block, angled downward [V].
- Oil path in the Toyota oil-circuit diagram [V, Toyota doc]: oil pan (sump) → strainer → oil pump (relief valve) → oil filter → main oil hole (gallery) → crankshaft main journals → crank drillings → con-rod big-end bearings; branch up to the head → camshaft journals + VVT-i (cam timing oil control valve, VVT-i controller on the intake cam) → oil drains back to the sump by gravity.
  - Timing chain lubricated by an oil jet [V]. Cylinder walls/pistons: splash and oil thrown off the con-rod bearings. Whether the 1NZ-FE has dedicated **piston-cooling jets is unclear** (the diagram labels are ambiguous). Don't show them.
  - '03 update: a new oil path feeds the lash adjusters/rockers [V] (toyota-club link).
  - The filter has a bypass valve and the pump has a relief valve. Both are standard Toyota practice, but **no 1NZ-FE opening pressures were found**.
- Oil capacity [V] (Toyota doc): dry fill 4.1 L; drain & refill **3.7 L with filter**; 3.4 L without filter.
- Oil pressure, hot:
  - 1NZ-FE: idle ≥ 29 kPa; 3000 rpm 150–550 kPa [V-weak: garbled Scribd copy of the Toyota LU section, https://www.scribd.com/doc/121517736/ΤΟΥΟ via search snippet]
  - 1NZ-FXE (Prius, same block family), read directly from the Toyota manual: idle "59 kPa (0.6 kgf/cm², 4.2 psi) or more" (the source's own units disagree: 4.2 psi = 29 kPa); **2500 rpm: 150–550 kPa** [V] https://attachments.priuschat.com/attachment-files/2024/08/254320_2nd_gen_-_Oil_Pressure_Switch.pdf
  - On-screen suggestion: "1,5–5,5 bar" ≈ 1.5–5.5 times atmospheric pressure [C: 150–550 kPa ÷ 100 kPa].
- Relief valve opening pressure: no 1NZ figure. Comparable small trochoid-pump engine (Subaru EJ25 in Saab 9-2X): **relief valve 490 kPa, filter bypass valve 160 kPa**, pump delivery 3.2 L/min @ 600 rpm and 32.6 L/min @ 5000 rpm, oil fill 4.0 L [V] https://saabwisonline.com/9-2x-9346/2005/2-engine/lubrication-2-5i/general-description/technical-data/specification
  - For 1NZ, assume ~400–550 kPa relief [E] (consistent with the 550 kPa top of the pressure spec).
- Bearing oil clearance, 1NZ-FE/2NZ-FE (Toyota RM, "CYLINDER BLOCK ASSY (1NZ-FE/2NZ-FE)") [V] https://valvulita.com/sites/default/files/armado_de_motor_toyota_1nz-fe.pdf
  - Crankshaft main: **0.010–0.023 mm** standard (max 0.07)
  - Con-rod big end: **0.016–0.040 mm** standard (max 0.06)
  - Piston pin: 0.009–0.015 mm. Piston-to-bore: 0.045–0.068 mm.
- Oil film thickness:
  - Upper bound from geometry: the film can't be thicker than the radial clearance (half the diametral clearance). Main: 5–11.5 µm. Rod: 8–20 µm [C].
  - The *minimum* film under load is much thinner. An old US patent on rod bearings gives "25 to 50 millionths of an inch" ≈ **0.6–1.3 µm** in typical vehicle use [V-weak, search snippet of USPTO 4488826/4073550]. One crank-pin study treats films below 10 µm as mixed lubrication [V-weak, search snippet, https://www.inderscience.com/filter.php?aid=144834]. Measured films in a 1.5 L 4-cyl were smaller than calculated (SAE 930694).
  - Safe on-screen claim: **"màng dầu chỉ dày vài micromet"**. Human hair ≈ 50–100 µm [E], so the film is roughly **10–50× thinner than a hair** [C/E].
- Oil circulation rate: no 1NZ pump-flow spec found. If you scale the EJ25 pump linearly (pump flow is ~linear with rpm): 32.6 × 3000/5000 ≈ 19.6 L/min @ 3000 rpm [C]. Applied to 1NZ (assumption [E]): 19.6 / 3.7 L ≈ **~5 times per minute**, i.e. the whole oil charge passes the pump about every 11–12 s [C on E]. Present as "khoảng 5 lần/phút (ước tính)".

## 2. Cooling (làm mát)
- Type: "pressurized, forced-circulation" [V]. Aluminium radiator core. One electric fan serves both the radiator and A/C [V] (Toyota doc).
- 1NZ specifics [V, Toyota doc]: **thermostat with bypass valve on the water INLET housing** (inlet-side control). Coolant makes a "U-turn in the cylinder block". The circuit also passes through the heater core and the throttle body.
- Generic/textbook path for the animation: belt-driven water pump → block water jacket → head → thermostat → upper hose → radiator (top tank → tubes → bottom tank) → lower hose → pump. While the thermostat is closed, coolant returns through the bypass straight to the pump. The heater core is a parallel loop. Note: the textbook diagram places the thermostat at the head outlet. On 1NZ it sits at the engine inlet. **Follow the textbook** for a Công nghệ 11 audience.
- Water pump drive: belt-driven from the crank pulley (standard for 1NZ; the Toyota doc shows the pump in the diagram but doesn't describe the drive) [E].
- Thermostat (1NZ family): opens **80–84 °C** [V] (Toyota doc; 1NZ-FXE RM https://attachments.priuschat.com/attachment-files/2019/11/178451_Coolant_-_Thermostat.pdf). Lift **≥ 8.5 mm at 95 °C**. Fully closed below 77 °C [V] (same 1NZ-FXE PDF). The '03-on 1NZ uses a hotter 88 °C thermostat [V] (toyota-club link).
- Radiator cap (Toyota RM, 1NZ-FXE Prius 2006): new cap **93.3–122.7 kPa** (≈0.95–1.25 bar), minimum 78.5 kPa used [V] https://attachments.priuschat.com/attachment-files/2018/02/139747_2006_PRIUS_Repair_Manual_-_Radiator_Coolant_Heat_Storage_Tank_and_Pump.pdf. This pressure raises the boiling point to ≈ 120 °C [E, water/glycol at ~1 bar gauge].
- Coolant capacity, 1NZ-FE Yaris: **4.8 L M/T, 4.7 L A/T** [V] (Toyota doc). Use Toyota SLLC (ethylene glycol), "do not use plain water alone".
- Electric fan switch-on: no 1NZ-FE value found. Toyota fan temperature switches on similar engines open at ~**93 °C** and close below 83 °C [V for 3S-GE: https://www.manualslib.com/manual/1310366/Toyota-3s-Ge.html?page=376]. For 1NZ, assume fan on ≈ 90–95 °C [E].
- Normal operating coolant temperature: ≈ 85–95 °C [E] (above the 80–84 °C thermostat opening, below the fan threshold).
- Water pump flow: no 1NZ figure. Comparable Subaru 2.2/2.5 L centrifugal pump: 20 L/min @ 760, **100 L/min @ 3000**, 200 L/min @ 6000 rpm *pump* speed, at 85 °C [V] https://raig0.planet.ee/subaru/Manuals/Legacy%201998%20repair%20manual/ENGINE%20COOLING%20SYSTEM/MSA5TCD98L20893.pdf. For 1NZ, assume ~50–100 L/min at cruise [E]. With 4.8 L, that turns the whole coolant charge over ~10–20 times per minute [C on E].

## 3. Heat numbers
- Peak combustion gas temperature in an SI engine: **≈ 2500 K ≈ 2200 °C** [V] (Lumley, *Engines*, Cambridge UP, ch. 3 "Engine cooling": "Combustion temperatures are in the neighborhood of 2,500 K in a spark-ignition engine". The same chapter gives Al melting point 933 K and iron 1808 K, plus exhaust ≈1300 K: https://www.cambridge.org/core/books/engines/engine-cooling/6FA6C217F07D150E9F30E87CFE5CDF3C, via search snippet). Techniques de l'Ingénieur BM2900 also gives ~2500 K, with material limits ~300 °C for aluminium parts and ~400 °C for cast iron [V-weak snippet]. Motor-vehicle texts quote 1500–2000 °C at full throttle [V-weak]. Safe on-screen claim: "**> 2000 °C**".
- Aluminium melting point: **660 °C** (933 K) [V] https://en.wikipedia.org/wiki/Aluminium (also the Cambridge text). The 1NZ block and head are aluminium (Toyota doc lists an aluminium block). Hook: combustion gas is ~3× hotter (in °C) than aluminium's melting point [C: 2200/660 ≈ 3.3].
- Energy split:
  - Typically about **⅓ becomes useful work**, roughly 30 % leaves in the exhaust, ~20–30 % goes to the coolant. Shares vary with load: coolant can be as low as ~7 % or as high as ~22 % across speeds in one gasoline-engine study (Springer chapter https://link.springer.com/10.1007/978-3-319-94409-8_20 and UMP thesis, [V-weak snippets]). Wikipedia "Engine efficiency" says the rejected heat splits about half exhaust, half cooling: https://en.wikipedia.org/wiki/Engine_efficiency
  - Whole vehicle: only 12–30 % of fuel energy reaches the wheels, and engine losses are 68–72 % combined [V] https://www.fueleconomy.gov/feg/atv.shtml
  - On-screen: "~⅓ công có ích · ~⅓ khí thải · ~¼–⅓ nước làm mát" (label as approximate).
- Heat to coolant at 1NZ full power: 79 kW ÷ ~0.33 efficiency ≈ 240 kW fuel power [C/E]. × ~25 % ≈ **~60 kW into the coolant** [C/E], about thirty 2 kW electric kettles.

## 4. Vietnamese textbook terms (Công nghệ 11 – Công nghệ cơ khí, Bài 20)
- KNTT: Bài 20 "Các hệ thống trong động cơ đốt trong", SGK pp. 99–108. Cánh diều: Bài 20 "Hệ thống bôi trơn và hệ thống làm mát" [V] https://loigiaihay.com/giai-bai-20-sgk-cong-nghe-co-khi-11-ket-noi-tri-thuc-a146620.html , https://loigiaihay.com/giai-bai-20-sgk-cong-nghe-co-khi-11-canh-dieu-a149801.html
- Types named: **hệ thống bôi trơn cưỡng bức** (both books). Cooling: **hệ thống làm mát tuần hoàn cưỡng bức** (by water/liquid) vs **làm mát bằng không khí** (cánh tản nhiệt cast onto thân máy/nắp máy) [V, Cánh diều solution page].
- Lubrication parts, KNTT Hình 20.2 numbering [V]:
  1. các te (cacte dầu), 2. lưới lọc, 3. bơm (bơm dầu), 4. van an toàn bơm dầu, 5. van an toàn lọc dầu, 6. lọc dầu (bầu lọc dầu), 7. **van khống chế lưu lượng dầu qua két làm mát**, 8. két làm mát (dầu), 9. đồng hồ báo áp suất dầu, 10. đường dầu chính, 11–13. các đường dầu phụ. Oil goes to "trục khuỷu, thanh truyền, pit tông, trục cam…".
  - Cánh diều lists: "cacte dầu, bơm dầu, đường dẫn dầu, bầu lọc dầu và các van" [V].
  - Principle (VietJack summary): pump draws oil from the cacte → bầu lọc → đường dầu chính → friction surfaces → back to the cacte. If pressure is too high, van an toàn bơm opens and returns oil to the pump inlet. If oil is too hot, van khống chế closes so the oil passes through két làm mát. If the filter is blocked, van an toàn lọc opens and unfiltered oil goes straight to the bearings [V] https://vietjack.com/giai-bai-tap-cong-nghe-11/ly-thuyet-bai-25-he-thong-boi-tron.jsp , https://khoahoc.vietjack.com/question/2323183/trong-he-thong-boi-tron-cuong-buc-neu-loc-dau-bi-tac-thi
- Cooling parts, KNTT Hình 20.3 numbering [V]: 1. thân máy (with **áo nước**), 2. nắp máy, 3. đường nước nóng, 4. **van hằng nhiệt**, 5. **két nước**, 6. giàn ống của két nước, 7. **quạt gió**, 8. ống nước tắt về bơm (bypass), 9. puly dẫn động quạt gió, 10. **bơm nước**, 11. ống phân phối nước lạnh.
  - Cánh diều: "két nước gồm hai bình chứa phía trên và dưới được nối thông với nhau bởi một giàn ống nhỏ". Van hằng nhiệt has 3 states: cold → bypass only; medium → part to the két; hot → all to the két [V].
  - Note: the textbook fan is belt/pulley-driven (puly). 1NZ uses an electric fan.

## 5. "Wow" on-screen figures (short, defensible)
1. "Khí cháy > 2000 °C — nhôm chảy ở 660 °C" [V]
2. "Khe hở bạc trục chính: 0,01–0,023 mm" (1NZ-FE) [V]. Alternative: "Màng dầu chỉ vài µm — mỏng hơn sợi tóc hàng chục lần" [C/E]
3. "3000 vòng/phút = 100 lần nổ mỗi giây" [C]
4. "Van hằng nhiệt mở ở 80–84 °C" [V] or "Nắp két nước giữ áp ~1 bar → nước sôi ~120 °C" [V cap / E boiling point]
5. Optional: "Chỉ ~⅓ năng lượng nhiên liệu thành công có ích" [V-weak/consensus]

Open uncertainties: 1NZ relief/bypass valve pressures, pump flow rates, fan switch temperature, piston jets: none found. Don't present these as 1NZ specs.
