# Nghiên cứu: Máy sấy quần áo — thông hơi · ngưng tụ · bơm nhiệt

Tags: [V] verified (URL) · [C] calculated (working shown) · [E] estimate / general knowledge, NOT verified — never put an [E] number on screen as fact.
Number style on screen: decimal comma, thousands dot ("4,8 kWh", "14.000 đ").
Researched 11/12/2026.

---

## 0. Reference machines

Every brand sold in VN publishes size, drum volume and power, but **none publishes kWh per load for its VN models** (VN has no mandatory energy label for dryers [E]; retailer pages say "inverter tiết kiệm điện" with no kWh). So:

- **Physical specs (drawing, size, power): one Electrolux 8 kg trio sold in VN**, from the official manuals.
- **Energy per load and time: official EU product fiches (Reg. 392/2012) of 8 kg twins**, the same standard test for all three types: 8 kg dry cotton, starting at 60 % moisture, "standard cotton programme, full load". The condenser and heat-pump twins are Electrolux group (Electrolux / AEG, made in Poland like the VN units). Electrolux has no 8 kg vented model in the EU, so the vented figure comes from Candy (Haier) CSE V8LF-S, the same 8 kg class C test.

| Type | VN reference model | Source |
|---|---|---|
| Thông hơi | **Electrolux UltimateCare 300 EDV804H3WC** (8 kg) | VN manual (EDV80/EDV90 series, the tech-data page names EDV804H3WC): https://www.electrolux.vn/globalassets/appliances/dryers/edv904h3ec/260130iil3.pdf |
| Ngưng tụ | **Electrolux UltimateCare EDC804P5WB** (8 kg, made in Poland, now "ngừng kinh doanh" at ĐMX) | VN manual: https://www.electrolux.vn/globalassets/appliances/accessories/dryers/edc804p5wb/edc804p5wb-vn-um-jun22.pdf ; ĐMX: https://www.dienmayxanh.com/may-say-quan-ao/may-say-ngung-tu-electrolux-8-kg-edc804p5wb |
| Bơm nhiệt | **Electrolux UltimateCare EDH804H5WB** (8 kg) | Electrolux (ID site) manual of the same model: https://www.electrolux.co.id/globalassets/appliances/dryers/edh804h5wb/edh804h5wb-en-um.pdf ; sold in VN: https://phongvu.vn/may-say-bom-nhiet-electrolux-8-kg-edh804h5wb--s220918800 |

### 0a. Spec table (VN models)
| Item | Thông hơi EDV804H3WC | Ngưng tụ EDC804P5WB | Bơm nhiệt EDH804H5WB | Tag |
|---|---|---|---|---|
| Kích thước C × R × S | **850 × 600 × 625 mm** | **850 × 596 × 630 mm** (max 659) | **850 × 596 × 638 mm** (max 662) | [V] manuals |
| Thể tích lồng | **102 L** | **118 L** | **118 L** | [V] manuals |
| Tải tối đa | 8 kg | 8 kg | 8 kg | [V] |
| Công suất | **Heater 2.100 W** (manual); retailers list 2.250 W total | **2.250 W** total | **800 W** total | [V] manuals; 2.250 W: [V] https://meta.vn/may-say-thong-hoi-electrolux-edv804h3wc-p105940 |
| Môi chất lạnh | — | — | **R290 (propane), 0,149 kg** | [V] EDH manual, tech data "Gas designation R290 / Weight 0,149 kg" |
| Ống thoát / bình | Vent kit hose **Ø100 mm, max 2 m**; can also blow out of a front grille into the room | Water container (khoang chứa nước) + optional drain kit | Water container + heat-exchanger lid/cover | [V] manuals |
| Nhiệt độ phòng cho phép | — | +5…+35 °C | +5…+35 °C, "optimal 18–25 °C" | [V] manuals |
| Khối lượng | n/a | 37,96 kg | n/a (sibling EDH803Q7WB 48,96 kg) | [V] ĐMX pages |
| Giá VN (12/2026) | **≈ 8,8–9,9 triệu đ** | discontinued (no current price) | list **22,99 triệu đ**; display units seen at 11,99 triệu đ | [V] https://phongvu.vn/may-say-thong-hoi-electrolux-8kg-ultimatecare-300-edv804h3wc-trang--s250637362 ; https://hoanghamobile.com/may-say-quan-ao/may-say-thong-hoi-electrolux-8-kg-edv804h3wc ; https://phongvu.vn/may-say-bom-nhiet-electrolux-8-kg-edh804h5wb--s220918800 ; https://dienmaycholon.com/may-say/may-say-bom-nhiet-electrolux-8-kg-edh804h5wb |

### 0b. Energy twins (EU fiches, same test: 8 kg, 60 % initial moisture, full load)
| Type | Model (fiche) | Class (old label 392/2012) | **E_dry full load** | Time, full load | Condensation eff. | Tag / URL |
|---|---|---|---|---|---|---|
| Thông hơi | Candy CSE V8LF-S, 8 kg vented | C | **4,81 kWh** | **145 min** | — | [V] https://edb-static.exembit.com/doc/7a3fe99a-bd04-4a27-a73e-c40cbaaf3e3f-energy-card.pdf (EPREL 1133322: https://eprel.ec.europa.eu/qr/1133322). Cross-check: Candy CSOV8DF vented 8 kg C, 580 kWh/yr, 147 min https://media.ao.com/en-GB/energyrating/productdatasheet/csov8df_wh.pdf ; Beko DV8120N 4,84 kWh [search-reported] |
| Ngưng tụ | **Electrolux EW6C538P1**, 8 kg condenser | B | **4,81 kWh** | **154 min** | **81 %** | [V] https://www.elgiganten.se/document/dv_doc_D1800012661936/825624/electrolux-serie-600-torktumlare-ew6c538p1-8kg.PDF (EPREL 1507295). Same platform AEG T6DBG821N: 4,81 kWh, 145 min https://eprel.ec.europa.eu/fiches/tumbledriers/Fiche_989217_EN.pdf ; Beko DTLCE80121W 4,75 kWh / 142 min https://eprel.ec.europa.eu/fiches/tumbledriers/Fiche_762668_EN.pdf |
| Bơm nhiệt (typical) | **AEG TR718L4B**, 8 kg heat pump | A++ | **1,93 kWh** | **178 min** | 81 % | [V] https://eprel.ec.europa.eu/fiches/tumbledriers/Fiche_2208402_EN.pdf (Electrolux EW8H4864IB / EW8H5842GB: A++, 1,99 kWh, search-reported) |
| Bơm nhiệt (best) | **AEG TR848A4B2**, 8 kg heat pump | **A+++** | **1,28 kWh** | **179 min** | 91 % | [V] https://eprel.ec.europa.eu/fiches/tumbledriers/Fiche_2058349_EN.pdf |

**Numbers to use in the video:** vented **4,8 kWh**, condenser **4,8 kWh**, heat pump **≈ 1,9 kWh** (A++), best **1,3 kWh** (A+++). The VN EDH804H5WB's own class is not published, so use "≈ 2 kWh" (conservative A++), not 1,3.

**Label note:** "A+++" is the OLD EU scale (Reg. 392/2012). Since **1 July 2025** the EU uses a rescaled A–G label (Reg. 2023/2534). Ecodesign Reg. 2023/2533 now allows only heat-pump dryers on the EU market ("only tumble dryers featuring the most efficient heat pump technology … will be allowed"), and condenser dryers must reach ≥ 80 % condensation efficiency [V] https://energy-efficient-products.ec.europa.eu/product-list/tumble-dryers_en ; https://eur-lex.europa.eu/eli/reg/2023/2533/oj/eng. Good optional end chip: **"Châu Âu: từ 2025 chỉ còn bơm nhiệt"**.

---

## 1. Common parts (same in all 3)

| Part | Fact | Tag / source |
|---|---|---|
| Lồng (drum) | 102 L (vented) / 118 L (condenser, heat pump) | [V] manuals |
| Drum size for drawing | Ø ≈ 560 mm × depth ≈ 480 mm gives 118 L (0,118 / (π·0,28²) = 0,48 m) | [C on E Ø] |
| Tốc độ lồng | **≈ 50 vòng/phút** (range 38–60; a patent suggests 45–54 rpm; Fagor manual: nominal 46, max 51 rpm) | [V, secondary] https://inthewash.co.uk/?p=12734 ; https://www.manualslib.de/manual/555766/Fagor-Sr-11.html?page=109 |
| Đảo chiều | Electrolux "Reverse Tumbling / Reverse Plus" changes direction to cut tangling. Example cadence: Fisher & Paykel reverses every ~5 min (others reverse more often) | [V] EDH manual §6.2 ; https://automaticwasher.org/threads/fisher-paykel-dh9060fs1-9kg-heat-pump-tumble-dryer-review-truly-innovative-technology.88882/ ; show "đổi chiều" every few turns = stylised |
| Motor + dây curoa | one motor turns the drum by a belt around the drum's rim and also drives the fan(s). Motor ~2.800 rpm, belt ratio ~50:1 | [E] general construction; EDC804 is listed with an inverter motor [V] https://meta.vn/may-say-ngung-tu-electrolux-8kg-edc804cewa-p64986 |
| Quạt | process fan pulls air through the drum. Condenser and heat-pump models have a second air path for cooling (condenser: room air through the heat exchanger; heat pump: compressor cooling fan) | [V] Padua thesis (below) ch. 1, 7 |
| Lọc xơ vải | in the door opening; clean after every cycle | [V] all 3 manuals |
| Cửa | front door, door opening width 958 mm max with door open | [V] manuals |
| Cảm biến (auto dry) | **conductivity probe**: two metal strips touched by the wet laundry, so resistance rises as it dries and the cycle stops at the set dryness. NTC thermistors control air temperature (heater cut-off, end of cooling when drum outlet < 40 °C) | [V] Cervato, Univ. Padova PhD thesis: https://www.research.unipd.it/bitstream/11577/3424302/1/Cervato_Andrea_tesi.pdf (ch. 1.5, 6, 7) |
| Process air flow | heat pump: **≈ 100–200 Nm³/h** (test-rig range, 140–200 kg/h in plots). Condenser: **"about half" of the heat-pump flow** | [V] Padua thesis ch. 3, 7 |

---

## 2. THÔNG HƠI (vented) · 1/3

Open loop: room air → heater → drum → fan → hose out of the house.

| Item | Value | Tag / source |
|---|---|---|
| Heater | **2.100 W** (EDV804H3WC manual) | [V] |
| Air temperature | brands/retailers: **≈ 70–80 °C** max drying temperature (EDV804H3WC retailer); UK guide: "70–75 °C used by a vented or condenser dryer" | [V, retailer/marketing] https://fptshop.com.vn/may-say-quan-ao/electrolux-ultimatecare-8-kg-edv804h3wc (search-reported) ; https://www.currys.co.uk/techtalk/kitchen-and-home/laundry-advice/heat-pump-vs-condenser-tumble-dryers.html |
| ⚠ Caveat | air right after the heater is much hotter. Padua thesis, a big 5,4 kW vented machine: heater outlet up to ~250 °C, drum inlet ~170 °C, drum outlet ~50 °C. For a 2,1 kW compact dryer at ≈100 m³/h the rise is 2.100 / (0,032 kg/s × 1.005) ≈ 65 K, so ≈ 90 °C into the drum | [V thesis] ; [C on E flow] |
| Energy / load | **4,81 kWh** (class C, old label) | [V] Candy fiche |
| Time | **145 min** (standard cotton, full load) | [V] |
| Air flow | **≈ 100–150 m³/h** for a compact 8 kg vented dryer: consistent with 2,1 kW heating air by 45–65 K. Large US dryers: ≥ 105 CFM at max vent length, up to 230 CFM (≈ 180–390 m³/h) | [C/E] ; US: [V, search-reported] https://whirlpool.com/content/dam/global/documents/202205/dryer-venting-w11222085-revA.pdf |
| Air pushed out per load | 100–150 m³/h × ≈ 2,4 h ≈ **240–360 m³**, i.e. a 15 m² × 3 m room (45 m³) emptied ≈ 5–8 times | [C on E] — **don't show as fact; if used, "≈ 5 lần thể tích phòng" with ≈** |
| Drawback | needs a hole or window to outdoors (hose Ø100 mm, ≤ 2 m). The exhaust carries away almost all the heat **and** the moisture. Without the hose, the moist air goes into the room (manual: needs "adequate ventilation, open window"). Pushed-out air is replaced by outside air, so an air-conditioned room loses cool air | [V] EDV manual install section ; Padua: "most of the supplied energy is transported out … as well as the water vapor" |
| VN plus | cheapest (≈ 9 triệu), fastest, no tank, works fine in hot rooms; can be wall-mounted upside down (EDV80 series "Inverted Mounting Mode") | [V] manual, prices |

## 3. NGƯNG TỤ (condenser) · 2/3

Closed air loop: heater → drum (air picks up water) → **air-to-air heat exchanger** cooled by a second stream of room air → water condenses → tank → back to heater.

| Item | Value | Tag / source |
|---|---|---|
| Power | 2.250 W total (EDC804P5WB). The Padua condenser dryer used ≈ 2.600 W at start, cycled on an NTC, then ≈ 900 W near the end | [V] manual ; [V] thesis ch. 7 |
| Energy / load | **4,81 kWh** (class B) | [V] Electrolux EW6C538P1 fiche |
| Time | **154 min** (EW6C538P1); 145 min (AEG twin) | [V] |
| Condensation efficiency | **81 %**, so of 4,8 L about **3,9 L goes into the tank and ≈ 0,9 L escapes into the room as vapour** | [V] 81 % ; [C] 4,8 × 0,81 |
| Tank volume | Electrolux-group 8 kg condensers: **≈ 5,3 L** (Zanussi ZDC82B4PW 5,32 L official spec; Zanussi ZS8252DC 5,28 L retailer). EDC804P5WB's own figure is not published (the manual shows only the "khoang chứa nước" and its indicator) | [V sibling] https://hbh-woolacotts.co.uk/media/rpfiles/ZDC82B4PW-DS.pdf ; https://letzshop.lu/en/products/zs8252dc-condensation-seche-linge-8kg-livraison-a-la-demande-ca0631 |
| Drawback 1 | uses about as much electricity as vented (4,81 = 4,81 kWh): the heat is still made by a resistor and then **thrown into the room** through the heat exchanger. The whole ≈ 4,8 kWh ends up as heat in the room, ≈ 17 MJ per load | [V] fiches ; [C] 4,81 × 3,6 |
| Drawback 2 | needs cool room air to condense well. Padua: "this air must not be too hot … one reason why this type of dryer is rarely found in warmer countries". Manuals: optimal room 18–25 °C, max 35 °C. **In a 32–35 °C VN laundry room, expect longer cycles and lower condensation** | [V] thesis ch. 1.2 ; manuals ; VN effect size [E] |
| Maintenance | clean the lint filter every cycle, rinse the heat exchanger (EDC manual: "Lưới/Nắp bộ trao đổi nhiệt", indicator "Bộ trao đổi nhiệt bị tắc") | [V] |

## 4. BƠM NHIỆT (heat pump) · 3/3

Closed air loop + a refrigerant loop: **the same vapour-compression cycle as the air-conditioner video** (máy nén → dàn nóng/ngưng → van/ống mao tiết lưu → dàn lạnh/bay hơi), see `pieces/dieu-hoa-hyperframes/research.md`. In the dryer **both coils sit in the same air duct, one after the other**: moist air first crosses the **evaporator (dàn lạnh)**, is cooled below its dew point so water drips out, then crosses the **condenser (dàn nóng)**, is reheated, and goes back into the drum. The heat taken out on the evaporator (including the latent heat released by the condensing water) is pumped back into the air on the condenser.

| Item | Value | Tag / source |
|---|---|---|
| Air temperatures (R407C dryer, steady phase) | **drum inlet ≈ 60 °C, drum outlet ≈ 40 °C** | [V] Padua thesis ch. 1.5 |
| Refrigerant temperatures (R134a example) | condensing **≈ 65 °C**, evaporating **≈ 25 °C** (superheat 15 K, subcool 5 K). R407C example: compressor outlet 85 °C, condenser outlet 55 °C, suction 35 °C, 26 bar / 9 bar | [V] Padua thesis ch. 1.4–1.5 |
| Why evaporator at only ~25 °C works | air leaving the drum is ≈ 40 °C and very humid (dew point near 35 °C [E]), so a 25 °C coil is cold enough to condense the water. **It is "cold" relative to the air, not icy** | [C/E] |
| Brand claims on temperature | UK guide: heat pump "usually … max 50 °C"; Xiaomi: heat pump ≈ 40–60 °C vs condenser ≈ 60–70 °C | [V, marketing] https://www.currys.co.uk/techtalk/kitchen-and-home/laundry-advice/heat-pump-vs-condenser-tumble-dryers.html ; https://www.mi.com/global/support/faq/details/KA-621666/ |
| Compressor | Electrolux EDH804H5WB **800 W total** (compressor + motor + fans). Padua test: compressor energy **1,3 kWh** of ≈ 2 kWh total per 8 kg cycle (165 min), so average compressor power ≈ **0,47 kW**. Small rolling-piston rotary type | [V] manual ; [V] thesis ; [C] 1,3 / 2,75 h |
| Refrigerant | **R290 propane, 149 g** (EDH804H5WB) | [V] manual |
| Energy / load | **1,93 kWh (A++)**; best **1,28 kWh (A+++)**. The brief's "1,5–2 vs 4–5 kWh" is confirmed: 1,3–2,0 vs 4,8 | [V] AEG fiches |
| Time | **178–179 min** vs 145–154 min, so ≈ **+30 phút** | [V] fiches ; Currys also says "20–30 minutes extra" |
| Price | VN: **≈ 12–23 triệu đ** vs vented ≈ 9 triệu đ | [V] retailer pages, see 0a |
| Maintenance | two filters (door filter + heat-exchanger filter/sponge in the plinth); EDH manual has a "check Heat Exchanger" indicator and §11.3 "Cleaning the Heat Exchanger" | [V] manual |
| Room effect | almost no heat or moisture into the room (closed loop, A+++ condensation 91 %, only ≈ 1,3–1,9 kWh total heat released) | [V/C] |

---

## 5. Water to remove and the honest efficiency story

| Step | Value | Tag |
|---|---|---|
| Spun 8 kg cotton, residual moisture | EU dryer test starts at **60 %** of dry weight (≈ washer spin at 1.000 rpm). Spin classes (EU washer label): A < 45 %, B 45–54 %, C 54–63 %; a 1.400 rpm washer ≈ B ≈ 50 % | [V] 60 %: Reg. 392/2012 test, also used in the Padua tests ("8 kg … moistened at 60 %"); classes: Reg. 1061/2010 https://eur-lex.europa.eu/eli/reg_del/2010/1061/oj ; 1.400 rpm ≈ 50 % [E] |
| Water in the load | 8 kg × 0,60 = **4,8 kg ≈ 4,8 L** (at 50 %: 4,0 L) | [C] |
| Energy to evaporate it | 4,8 kg × 2.260 kJ/kg = 10.850 kJ = **3,0 kWh**. More accurate at drum temperature 40–60 °C, h_fg ≈ 2.380–2.410 kJ/kg, giving **3,2 kWh**. Warming water and fabric adds ≈ 0,2 kWh | [C]; h_fg steam tables [V] https://www.engineeringtoolbox.com/water-properties-d_1573.html |
| **Physics floor without heat recovery** | **≈ 3,2–3,4 kWh** | [C] |
| Vented 4,81 kWh | ≈ 2/3 does the evaporating (3,2 / 4,81 = 0,67), the rest is lost as hot exhaust, warm cabinet and motor. Padua cites Deans: ≈ 16 % of input leaves as sensible heat in the exhaust. SMER = 4,81 / 4,8 = **1,0 kWh per litre** | [C] ; [V] thesis ch. 6 |
| Condenser 4,81 kWh | same ≈ 1,0 kWh/L; the latent heat is recovered in the heat exchanger but **dumped into the room**, not reused | [C] |
| Heat pump 1,93 / 1,28 kWh | **less electricity than the evaporation energy itself** (3,2 kWh). Ratio 3,2 / 1,93 ≈ **1,7×** (A+++: 2,5×). Possible because the latent heat released when vapour condenses on the evaporator is pumped back to the condenser and reused; the electricity only "lifts" the heat. SMER 0,40 kWh/L (Padua: ≈ 0,4) | [C] ; [V] thesis |

One-line truth for the video: **"Làm bay hơi 4,8 L nước cần ≈ 3,2 kWh. Máy điện trở tốn 4,8 kWh; bơm nhiệt chỉ ≈ 1,9 kWh vì tái dùng nhiệt."**

---

## 6. Running cost in Vietnam

**Tariff:** from **1/11/2026** the household tariff has **5 tiers** (Quyết định 2892/QĐ-BCT), prices excl. VAT [V] https://cafef.vn/thong-tin-moi-nhat-ve-gia-ban-le-dien-sinh-hoat-theo-5-bac-188261104132000865.chn ; https://baophapluat.vn/tu-1-11-gia-dien-sinh-hoat-con-5-bac-cao-nhat-3-844-dong-kwh.html ; https://www.sggp.org.vn/chi-tiet-gia-ban-le-dien-ap-dung-tu-ngay-1-11-2026-post880092.html

| Bậc | kWh/tháng | đ/kWh |
|---|---|---|
| 1 | 0–100 | 1.901 |
| 2 | 101–200 | 2.289 |
| 3 | 201–400 | **2.894** |
| 4 | 401–700 | **3.456** |
| 5 | ≥ 701 | 3.844 |

The brief's "tier 4–5 ≈ 2.900–3.300" was the old 6-tier tariff (QĐ 1279/2025: 2.998 / 3.350 / 3.460). A dryer is extra load on top of normal use, so price it at the **marginal tier: bậc 3 (2.894) for a typical family, bậc 4 (3.456) for heavy users**. Prices exclude VAT (+8–10 %, rate in force not checked [E]).

| Type | kWh / mẻ | đ / mẻ (bậc 3 → bậc 4) | kWh / năm (150 mẻ) | đ / năm (bậc 3 → bậc 4) | Tag |
|---|---|---|---|---|---|
| Thông hơi | 4,81 | **≈ 13.900 → 16.600** | 722 | **≈ 2,09 → 2,49 triệu** | [C] |
| Ngưng tụ | 4,81 | **≈ 13.900 → 16.600** | 722 | **≈ 2,09 → 2,49 triệu** | [C] |
| Bơm nhiệt A++ | 1,93 | **≈ 5.600 → 6.700** | 290 | **≈ 0,84 → 1,00 triệu** | [C] |
| Bơm nhiệt A+++ | 1,28 | ≈ 3.700 → 4.400 | 192 | ≈ 0,56 → 0,66 triệu | [C] |

- Heat pump vs vented saves **≈ 430 kWh ≈ 1,25–1,5 triệu đ/năm** at 150 loads [C]. The price gap is ≈ 3–14 triệu (12–23 vs 9 triệu), so payback ≈ **2–10 năm** depending on the price paid [C]. Show nothing about payback on screen, or show it with "≈".
- 722 kWh/year ≈ +60 kWh per month, which by itself can push a family up one tier [C].
- Caveats: the EU test is a full load at 60 % moisture in a ~23 °C room. Half loads cost more per kg, a 1.400 rpm spin costs less, and hot VN rooms hurt condenser dryers most [E].

**On-screen ending (round, honest):** thông hơi **4,8 kWh ≈ 14.000 đ** · ngưng tụ **4,8 kWh ≈ 14.000 đ** · bơm nhiệt **1,9 kWh ≈ 5.600 đ** (bậc 3, chưa VAT). Chip: "×2,5 ít điện hơn".

---

## 7. Typical mistakes (use one, optional)

| Mistake | Effect | Tag / source |
|---|---|---|
| Lint filter not cleaned (all types) | longer cycles, more energy (manual: "clogged filter lead to longer cycles and energy consumption increase"). **Fire:** in US data "failure to clean" was the leading factor in home dryer fires (**34 %**, USFA 2008–2010; NFPA later 31–33 %). Lint packed near the heater (vented: heater in the open air path) ignites | [V] EDH manual §11.1 ; https://www.govinfo.gov/content/pkg/GOVPUB-HS5_200-PURL-gpo634/pdf/GOVPUB-HS5_200-PURL-gpo634.pdf ; https://www.energy.gov/sites/default/files/2016/06/f32/NFPA_DryerFactSheet.pdf |
| Water tank full (condenser and heat pump) | the dryer **stops** mid-cycle (EDH manual troubleshooting: "The appliance stops during operation → make sure the water container is empty"); empty it after every programme, or fit the drain kit | [V] EDH / EDC manuals |
| Heat exchanger / evaporator not cleaned | condenser dryer: rinse the air-to-air exchanger; heat pump: clean the plinth filter or sponge and the coil (indicator "check Heat Exchanger"). Clogging means less air flow and long cycles; manuals list "Bộ trao đổi nhiệt bị tắc" as a cause of poor drying | [V] manuals |
| Vented without a hose, or a long or crushed hose | moist air fills the room, the hose is limited to 2 m Ø100 mm, back-pressure overheats the dryer | [V] EDV manual |

---

## 8. Storyboard (≈ 66 s, 8 scenes, 9:16, no narration)

Topic line above the title: **"MÁY SẤY QUẦN ÁO"**. Colours (meaning, kept constant): **orange = thông hơi / điện trở nóng**, **teal-blue = ngưng tụ / làm mát bằng gió phòng**, **green = bơm nhiệt**; air: **red-orange = hot dry, blue-grey with dots = moist**, water drops = blue. Catalogue cards use the same 3 colours. Each detail scene carries the small tag "THÔNG HƠI · 1/3" (etc.) in its colour above the title. Titles ≥ 64 px, one subtitle ≤ 36 characters, one hero number ≥ 64 px next to what it describes, ≤ 3 labels, all text in y 288–1248, main object in y 300–1500.

| # | Time | One main picture (what moves) | Tag | Title | Subtitle (≤ 36 ch) | Hero number | Labels (≤ 3) | Speed tag |
|---|---|---|---|---|---|---|---|---|
| 1 | 0–7 s | Front-loader door opens, an 8 kg pile of spun clothes drops into a basket; drips; a 4,8 L water jug fills beside it as a "where does it go?" ghost | — | **Nước đi đâu?** | 8 kg đồ vắt xong vẫn ngậm nước | **4,8 L** | Đồ vắt 1.000 v/ph | tốc độ thật |
| 2 | 7–15 s | Cut-away front view: only the drum (Ø 560) turning, clothes lifting and falling, short reverse; hot air arrow in, moist air arrow out; motor/belt/fan ghosted 35 % | — | **Lồng quay, gió nóng thổi qua** | Đảo chiều cho đồ không bị rối | **≈ 50 vòng/phút** | Lồng · Gió nóng · Hơi ẩm | tốc độ thật |
| 3 | 15–21 s | **Catalogue:** 3 cards in a column, each a tiny icon of its air path: open arrow out of a window / closed loop + water drop / closed loop + compressor snowflake-flame pair | — | **3 cách xử lý hơi ẩm** | Cùng lồng quay, khác đường gió | **3** | THÔNG HƠI · NGƯNG TỤ · BƠM NHIỆT (card names, not labels) | — |
| 4 | 21–30 s | Side section: room air → orange heater glows → drum → hose out through the wall, puffs of moist air leaving; room-air arrows being drawn in from the door | **THÔNG HƠI · 1/3** | **Thổi hơi ẩm ra ngoài** | Điện trở nung gió ≈ 70–80 °C | **2.100 W** | Điện trở · Ống thoát | gió chậm lại ×4 |
| 5 | 30–39 s | Same box, hose gone: the loop closes; moist air enters a cross-flow heat exchanger, cool room air crosses it; drops run into the tank, the tank level rises; a faint warm haze leaves the cabinet into the room | **NGƯNG TỤ · 2/3** | **Làm nguội cho nước đọng lại** | Gió phòng làm mát, nước vào bình | **≈ 3,9 L vào bình** | Bộ trao đổi nhiệt · Bình nước | gió chậm lại ×4 |
| 6 | 39–48 s | Heat exchanger slides out, **evaporator coil** slides in (blue frost-free fins, R290 tubes); moist 40 °C air crosses it, drops form and drip; small inset of the AC indoor unit fades in for 1 s ("giống dàn lạnh điều hòa") | **BƠM NHIỆT · 3/3** | **Dàn lạnh vắt hơi nước** | Như dàn lạnh của máy điều hòa | **≈ 25 °C** (coil) | Dàn lạnh · Nước | chậm lại |
| 7 | 48–57 s | Add **compressor + condenser coil** right after the evaporator in the same duct; refrigerant dots circulate (blue → compressor → red); air leaves the condenser red at ≈ 60 °C and re-enters the drum; loop arrow closes | **BƠM NHIỆT · 3/3** | **Nhiệt lấy lại, sấy tiếp** | Gió chỉ ≈ 60 °C, êm cho vải | **800 W** (vs 2.100 W ghost) | Máy nén · Dàn nóng | chậm lại |
| 8 | 57–66 s | **Back to catalogue:** the 3 cards become 3 horizontal bars, lengths ∝ kWh: 4,8 · 4,8 · 1,9; under each "≈ 14.000 đ · ≈ 14.000 đ · ≈ 5.600 đ". Freeze for 2 s at full length, then end card | — | **Bơm nhiệt tốn ít điện nhất** | kWh và tiền điện mỗi mẻ 8 kg | **÷ 2,5** | — | — |

End card (after the 2 s hold): "Thông hơi rẻ – nhanh · Ngưng tụ không cần ống · Bơm nhiệt tiết kiệm, sấy lâu hơn ≈ 30 phút". Optional tiny footnote "giá điện bậc 3, chưa VAT".

**Comparison rules (scene 8):** bars all start from the same left edge, same thickness, numbers ≥ 64 px at the bar ends; the heat-pump bar is visibly ~40 % of the others. Read in 1 s, hold ≈ 2 s before the end card. Scene 7 can flash a 1 s ghost "2.100 W" bar next to "800 W" for the same 1-second reading.

**Optional swap (if a mistake scene is wanted, as in other videos):** fold scenes 6 and 7 into one 12 s scene, and add **"Lọc xơ vải bẩn → sấy lâu, dễ cháy"** (hero "34 %" of US dryer fires, [V]) before scene 8. The arc as proposed keeps exactly one new part per scene, so this is not recommended unless the video runs short.

**Real speed vs slowed:** drum 50 rpm can be shown at real speed (≈ 0,83 rev/s). Air speed in the duct is a few m/s [E], so air particles must be slowed (×4 tag). Refrigerant flow is stylised (tag "chậm lại"). Drying itself takes 145–179 min, so show a small clock compressed ("2 h 25 → 3 h") only if needed.

**Sound (pitched only):** drum hum at a low sine whose amplitude pulses at the tumble rate (≈ 0,8 Hz) + a soft pitched "thud" each time the clothes fall; heater = rising triangle tone when it glows; condenser water = pitched "drip" sines (≈ 900 Hz, fast decay) per drop; compressor = steady 50 Hz-family hum (sine 100 Hz + 150 Hz) starting with a short ramp; transitions = pitched glides. No hiss for air.

---

## Unverified / caveats
- **VN models have no published kWh per load.** Energy numbers come from EU fiches of 8 kg twins (Electrolux/AEG condenser and heat pump; Candy vented). This is the same standardised test, but not the exact VN SKU. Say "máy 8 kg" on screen, not "EDV804H3WC dùng 4,8 kWh".
- EDH804H5WB energy class is unknown. Its 800 W power is consistent with an A+/A++ heat pump, so 1,9 kWh is used; 1,3 kWh is the best-in-class A+++.
- "A+++" exists only on the pre-July-2025 EU label; today's EU label is rescaled A–G.
- Vented **air temperature 70–80 °C is a retailer/marketing figure**. Heater outlet air can be far hotter (thesis machine: 170 °C at the drum inlet). On screen: "≈ 70–80 °C" in the subtitle only, no hero.
- Vented **air flow 100–150 m³/h** is a calculation from heater power and assumed ΔT, not a published spec. Don't put it on screen.
- Heat-pump coil temperatures (25 °C evaporating, 65 °C condensing; air 60/40 °C) come from one industrial PhD thesis (R134a/R407C prototypes), not from Electrolux R290 data. Use "≈" on screen.
- Tank ≈ 5,3 L comes from sibling Electrolux-group models; EDC804P5WB's own tank volume is unpublished.
- Drum rpm ≈ 50 comes from secondary sources and other brands; Electrolux does not publish it. Belt ratio and motor rpm are [E].
- VAT rate on electricity in 12/2026 (8 % or 10 %) not checked; costs are shown excl. VAT.
- Retail prices change weekly (12/2026 snapshot); EDC804P5WB is discontinued.
