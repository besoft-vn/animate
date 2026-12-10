# Research: the engine in a semi-truck tractor head ("Động cơ trong đầu xe kéo"), ~60 s, 9:16, no narration
Tags: [V] verified, source URL given · [C] computed, calculation shown · [E] typical/estimated, not published for this exact engine.
Do not repeat the basic 4-stroke cycle; that is in `pieces/dong-co-diesel-hyperframes/` (Yanmar TF120, 556 °C / 48 bar, jerk pump 200 kgf/cm²).
This video covers what a tractor-head engine adds: 6 cylinders in a row, a turbo, an intercooler, common rail and an engine brake.

## 0. Reference engine: Cummins ISX15 (EPA 2010–2016, "CM2250/CM2350"), 450 hp rating
Why this engine:
- It is the engine of the classic "đầu kéo Mỹ" (International ProStar, Freightliner Cascadia/Columbia, Kenworth, Peterbilt) that Vietnam imports in large numbers.
  - Vietnamese dealer overviews list Cummins, Detroit, PACCAR and MaxxForce as the usual engines in đầu kéo Mỹ. Most units come in through Hoàng Huy and Hoàng Long [V] https://coda.io/@ngocha/tong-quan-ve-xe-au-keo-tai-viet-nam-hien-nay (secondary source, dealer blog).
  - In 2017 Hoàng Huy (TCH) and Navistar (International) signed a USD 1.8 bn agreement to sell International tractors in Vietnam [V] https://vneconomy.vn/doanh-nghiep-van-tai-dat-hang-mua-xe-dau-keo-my-tang-dot-bien.htm
- It has the best public data of the candidates. The Cummins spec sheet has a full ratings table. Jacobs publishes an rpm-by-rpm engine-brake table. Holset (Cummins Turbo) publishes turbo explainers and failure guides.
  HOWO WD615/MC11, Hino E13C and Hyundai Xcient engines have much thinner English/Vietnamese data.
- Its successor, the X15 (2017–present), uses the same block: 137 × 169 mm, 14.9 L. The numbers stay valid if the artist draws a newer truck.
- Caveat: we have no registration statistics showing which engine is the most common in VN. The HOWO (Sinotruk WD615 / MC11) is probably the most numerous tractor in VN [E].
  Calling the ISX15 "a typical đầu kéo Mỹ engine" is safe. Calling it "the most common engine in VN" is not.

Main sources:
- ISX = Cummins 2013 ISX15 brochure (Bulletin 4971394), https://xr793.com/wp-content/uploads/2021/11/2013-International-Cummins-ISX15-Spec-Sheet.pdf
- INTL = International, Cummins X15 page, https://www.international.com/products/trucks/features/engines-and-powertrains/cummins-x15 (bore/stroke/CR were quoted in search extracts of the older internationaltrucks.com page)
- X15E20 = Cummins 2020 X15 Efficiency brochure, https://mart.cummins.com/imagelibrary/data/assetfiles/0032306.pdf
- X15E24 = Cummins 2024 X15 Efficiency sheet, https://mart.cummins.com/imagelibrary/data/assetfiles/0076186.pdf
- JAKE = Jacobs Intebrake for Cummins X15 sell sheet (rev E 2021), https://www.cummins.com/sites/default/files/jvs/2021-11/Intebrake_X15_Sell_Sheet_32586_Rev_E.pdf
- HOLSET = Holset Turbochargers brochure (Bulletin 5544484), https://www.cummins.com/sites/default/files/2019-06/5544484_0312.pdf
- HFAIL = Holset Turbocharger Failure Diagnosis Guidelines (Bulletin 5544148), https://www.cummins.com/sites/default/files/2019-04/5544148_0718.pdf
- WIKI-ISX = https://en.wikipedia.org/wiki/Cummins_ISX

## 1. Specifications
| Item | Value | Tag |
|---|---|---|
| Layout | inline 6 (6 xi lanh thẳng hàng), 4-stroke diesel, turbocharged + air-to-air charge cooled | [V] INTL ("Inline 6-Cylinder"); ISX (6 cyl) |
| Bore × stroke | 137 × 169 mm (5.39 × 6.65 in) | [V] INTL, WIKI-ISX (X15N row) |
| Displacement | 14.9 L | [V] INTL, WIKI-ISX; check [C] π/4·13.7²·16.9·6 = 14 948 cm³ |
| One cylinder | 2.49 L, i.e. one cylinder alone is bigger than a whole Vios engine (1.5 L) | [C] 14.948/6 |
| Compression ratio | 18.9 : 1 (X15 figure; ISX15 assumed the same) | [V] INTL; [E] for ISX |
| Rated power (chosen rating) | **450 hp = 336 kW** | [V] ISX ratings table |
| Rated speed | 1800 rpm | [V] JAKE ("Rated engine speed is 1800 rpm; governed speed is 2030 rpm", X15) |
| Peak torque | **1650 lb-ft = 2237 N·m at 1000 rpm** (ISX15 450) | [V] ISX ratings table |
| Flat-torque band | about 950/1000 → 1300–1400 rpm (flat-top curve; the 450 hp/1750 lb-ft X15 curve is flat from about 950 to 1400 rpm) | [V] X15E20 torque-curve chart; band edges read off the graph [E] |
| Torque at rated speed | 336 000 / (1800·2π/60) = **1783 N·m** | [C] |
| Power at peak-torque speed | 2237 · 2π·1000/60 = 234 kW (314 hp) | [C] |
| Family range | 400–600 hp (298–447 kW), 1450–2050 lb-ft (1966–2779 N·m) | [V] ISX |
| Governed speed | 1800/2000 rpm (ISX15 2013); X15 Efficiency 2024: 1700 rpm; Jacobs X15 sheet: 2030 rpm | [V] ISX, X15E24, JAKE |
| Low idle | about 600–700 rpm | [E] (not found in a Cummins source) |
| Dry weight | **1344 kg (2964 lb)**; aftertreatment adds 109 kg | [V] ISX. X15 2024: 1343 kg [V] X15E24 |
| Size | marine X15 (same block): L 1712 × W 1067 × H 1234 mm, block length 1052 mm. Truck engine with accessories: about 1.5 m long × 1.2 m tall [E] | [V] https://www.yachtbuyer.com/en/engines/model/details.htm?id=1055 (via search extract); [E] truck |
| Firing order | 1-5-3-6-2-4 (cylinder 1 at the front) | [V] secondary: Cummins service extracts on Scribd/forums (search results); also the standard I6 order [V] https://en.wikipedia.org/wiki/Straight-six_engine |
| Valves | 4 valves/cylinder = 24 valves | [V] X15 teardown https://www.ifixit.com/Guide/Cummins+X15+Engine+Component+Inspection+and+Teardown+Insights/211570 (via search extract); [E] for ISX |
| Camshafts | ISX15 2010+: single overhead cam. Pre-2010 ISX: two overhead cams (one for valves, one for cam-driven injectors). | [V] WIKI-ISX; truckinginfo "even with one overhead cam … up to 600 bhp" (search extract) |
| Fuel system | Cummins **XPI common rail** (developed with Scania), multiple injection events/cycle | [V] ISX p.5; https://www.overdriveonline.com/business/article/14874928/engine-spotlight |
| Turbo | **Holset VGT** (variable geometry, sliding-nozzle), electric actuator. ISX15 2010–16: HE451VE; X15: HE400VG | [V] ISX p.5, HOLSET; turbo model [V-secondary] https://www.dieselpowersource.com/he400vg-turbo-isx15-2882112/ |
| Engine brake | Jacobs **Intebrake** (compression release, dedicated cam lobe, 3 stages low/med/high) | [V] JAKE |
| Aftertreatment | cooled EGR + DPF + SCR (DEF/AdBlue ≈ 3–4 % of fuel) | [V] ISX p.3, WIKI-ISX |

Derived (useful for animation):
- Mean piston speed at 1800 rpm = 2 · 0.169 m · 30 rev/s = **10.1 m/s** (TF120: 7.7 m/s). [C]
- Firing frequency = 6 cylinders × rpm / 120:
  - idle 600 rpm → 30 power strokes/s
  - 1000 rpm → 50/s
  - **1400 rpm (highway) → 70/s**
  - 1800 rpm → 90/s
  - [C]
- Firing interval = 720° / 6 = **120°** of crank. [C]
- BMEP at peak torque = 4π·T/V = 4π·2237/0.014948 = **18.8 bar**. Vios: 4π·140/0.001496 = 11.8 bar. [C]
- Fuel per injection at rated power, BSFC 195 g/kWh [E]: 65.5 kg/h ÷ (6·900·60 = 324 000 inj/h) = **202 mg ≈ 240 mm³** per shot.
  That is about 8× the TF120's 29 mm³. [C]

## 2. Context numbers
**Gross combination weight in VN** (Thông tư 39/2024/TT-BGTVT, Điều 15 khoản 2, in force 01/01/2025; same values as the old TT 46/2015 Điều 17):
- 6+ axles, kingpin-to-first-trailer-axle distance > 6.5 m: **≤ 48 t**
- 6+ axles, > 4.5–6.5 m: ≤ 44 t
- 5 axles, > 4.5 m: ≤ 42 t
- 3 axles: ≤ 26 t
- [V] https://hoatieu.vn/phap-luat/thong-tu-39-2024-tt-bgtvt-227332 ; https://hoatieu.vn/phap-luat/thong-tu-46-2015-tt-bgtvt-quy-dinh-tai-trong-kho-gioi-han-xe-qua-tai-trong-tren-duong-bo-102000
- Use "**tới 48 tấn**" on screen. A 40 t container rig is the everyday case [E].

**Highway cruise rpm:**
- Tyre 295/75R22.5 ≈ 512 rev/mile (508–518 for Michelin 295/75R22.5 tyres [V] https://tireagent.com/products/michelin-x-line-energy-t2-41669 , https://tires.goodsam.com/catalogue/45779/michelin-x-line-energy-z-29575r225).
- 80 km/h → 424 wheel rpm. With axle ratio 3.36 in direct top gear → **≈ 1430 rpm**; with 3.08 → 1310 rpm. [C] (axle ratios [E])
- Use "**~1.400 v/ph ở 80 km/h**", which is right inside the flat-torque band.

**Fuel consumption:**
- US tractor-trailer fleet average ≈ 39 L/100 km (6 mpg); newest models 33–36 L/100 km [V] https://theicct.org/sites/default/files/publications/ICCT_HDV_FC_lit-review_20150209.pdf
- Loaded VN container rigs: **~35–40 L/100 km** [E].
- Vios: ≈ 6 L/100 km [E] → about 6–7× more fuel, carrying about 30× the mass.

**Compared with a Toyota Vios 1.5 (2NR-FE, inline-4, 1496 cc):** 79 kW (107 hp) at 6000 rpm, 140 N·m at 4200 rpm, kerb weight 1075 kg [V] https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-1.5e-2018-6741

| | ISX15 450 | Vios 1.5 | Ratio |
|---|---|---|---|
| Displacement | 14.9 L | 1.5 L | 10× |
| Power | 336 kW @ 1800 | 79 kW @ 6000 | 4.3× |
| **Power per litre** | **22.5 kW/L** | **52.8 kW/L** | **0.43×: the truck engine makes LESS per litre** [C] |
| Peak torque | **2237 N·m @ 1000** | 140 N·m @ 4200 | **16×**, at ¼ of the rpm [C] |
| Torque per litre | 150 N·m/L | 94 N·m/L | 1.6× (turbo boost → BMEP 18.8 vs 11.8 bar) [C] |
| Engine mass | 1344 kg | (whole car) 1075 kg | The engine alone is heavier than an entire Vios [C] |
| Power per tonne moved | 336 kW / 48 t = 7 kW/t | 79 kW / 1.55 t gross = 51 kW/t | [C] |

Correction to the brief: the truck engine does not have "about the same power per litre". It has less than half, because it turns slowly (1800 vs 6000 rpm).
Its advantage is huge torque at low rpm, plus durability (oil-drain intervals of 30 000–60 000 mi [V] ISX/X15E24; valve adjustment every 800 000 km [V] ISX).
A suggested one-liner: "**Mô-men gấp 16 lần Vios, ở 1/4 số vòng quay.**"

## 3. Why inline-6
- With firing order 1-5-3-6-2-4 a straight-six has **perfect primary and secondary balance** [V] https://en.wikipedia.org/wiki/Straight-six_engine
  - The front three and rear three cylinders are mirror images: cylinder 1 moves with 6, 2 with 5, and 3 with 4. The rocking couples cancel, so no balance shafts are needed.
  - Simple explanation for the screen: "piston 1 và 6 luôn đi cùng nhau; nửa trước và nửa sau cân nhau như bập bênh."
- 4-stroke six: one firing every **120°**. That gives a power-stroke overlap (each power stroke lasts about 180°) and continuous torque, with no gaps.
  A 4-cylinder fires every 180° with no overlap, and a single-cylinder TF120 every 720°. [C]
- Wikipedia: straight-sixes are "a common power source for trucks and buses" and "a preferred configuration for large truck and industrial engines". Reason: reciprocating forces grow with the cube of bore, so cancelling them matters more as bore grows [V] same page.
- Other practical reasons [E]:
  - One cylinder head and one camshaft.
  - A long, narrow engine fits between truck frame rails.
  - Exhaust from all 6 cylinders feeds one turbo in two groups of 3 (split/twin-entry manifold, front 3 / rear 3). Their pulses don't interfere because each group fires every 240°.
- Visual hint: draw the crank with throws at 0°/120°/240°, mirrored front-to-back.

## 4. Turbocharger: recommended HERO part
Why the turbo is the hero:
- It is the single part that turns a "big diesel" into a tractor-head engine (torque/L 1.6× the Vios).
- It is visual: hot orange exhaust spins a wheel, which spins a blue-air wheel on the same shaft.
- It links naturally to the next parts: the hot compressed air needs the intercooler, more air allows more fuel (common rail), and the VGT also helps the engine brake.
- Alternative hero considered: the engine brake. It is the most surprising part (brake power > engine power, section 7), but without the turbo you cannot explain where the 2237 N·m comes from. Keep the brake as the late "twist" scene.

How it works [V] HOLSET:
- There are two wheels on one forged steel shaft.
- Exhaust gas guided by the turbine housing turns the **turbine wheel**.
- The **compressor wheel** draws in air and compresses it. The housing then converts the high-velocity air into high-pressure air by **diffusion**.
- "When air is compressed the oxygen molecules are packed closer together … more fuel can be added for the same size … engine."

Numbers:
| Item | Value | Tag |
|---|---|---|
| Shaft speed | **≈ 100 000 rpm** at full load. Truck-size MHI TD08 (8–12 L engines): max **114 000 rpm**. Check: 480 m/s tip speed [E] / (π·0.09 m wheel [E]) = 102 000 rpm | [V] https://www.mhi.com/business/products-services/mobility/turbochargers-air-compressors/turbochargers-for-vehicles/technical-information ; [C] |
| vs engine | 100 000 / 1400 ≈ **70× faster than the crankshaft** | [C] |
| Max pressure ratio (truck-size turbo) | 3.2 | [V] MHI table (TD07S/TD08) |
| Boost at full load | ≈ 2 bar gauge (pressure ratio ≈ 3; about 29 psi). No official ISX15 figure found; a forum reports 22–24 psi at cruise | [E]; forum (weak) |
| Air mass vs naturally aspirated | ×2.0 without intercooler, **×2.8 with intercooler** (PR 3, see §5) | [C] |
| Exhaust temp before turbine | about 550–700 °C at full load. TD08-class turbos are rated to **700 °C** max gas temperature; Holset warns the turbo surface can reach 700 °C | [E]; [V] MHI; HE341VE manual (search extract) https://manualmachine.com/holset/he341ve/21219839-service-manual |
| Control | **VGT, not a wastegate**. The Holset VGT uses a nozzle ring that **slides axially** to change the turbine nozzle area (other makes pivot vanes) | [V] HOLSET p.7; ISX p.5 ("Electric actuation") |

VGT benefits listed by Holset: transient response, fuel economy, wider useful speed range, "enhanced compression brake capability", EGR control [V] HOLSET p.8.
- At low rpm the ring closes. The narrow nozzle speeds up the gas, so boost comes early and the torque peak sits at 1000 rpm.
- At high rpm the ring opens to stop overspeed. A wastegate turbo would instead bleed exhaust past the turbine [V] HOLSET p.6.

Turbo lag:
- When you press the pedal, fuel can be added instantly, but the rotor must accelerate before the boost arrives.
- Typical spool-up of a heavy-truck turbo is about 1–2 s [E]. The VGT cuts this by closing the nozzle.
- The ECU limits fuel until boost arrives (smoke limiter) [E]. This is why old trucks puff black smoke on pull-away.

## 5. Charge air cooler (két làm mát khí nạp / intercooler)
- Compressor outlet (isentropic efficiency 0.75 [E], T_in 30 °C):
  - PR 2.5 → 151 °C
  - **PR 3.0 → 179 °C**
  - PR 3.2 → 189 °C
  - Formula: T₂ = T₁·[1 + (PR^0.286 − 1)/η]. [C]
  - Parts-catalogue rule of thumb: about 475 °F (246 °C) into the CAC and about 150 °F (66 °C) out [V] https://www.fleetpride.com/content/air-intake-for-optimal-engine (via search extract)
- After the air-to-air cooler (mounted in front of the radiator): **≈ 45–60 °C** [E]
- Density (ρ ∝ p/T, relative to 30 °C ambient air):
  - turbo without cooler: 3 × 303/452 = **2.0×**
  - with cooler at 50 °C: 3 × 303/323 = **2.8×**
  - → the cooler alone adds about **40 % more air** in the same cylinder [C]
- Why it matters: more oxygen allows more fuel to burn without smoke. Cooler intake air also lowers peak combustion temperature, which means less NOx and less thermal stress on pistons and valves [E, standard].
- On-screen: "180 °C → 50 °C: thêm ~40 % không khí."

## 6. Common rail (XPI)
| Item | Value | Tag |
|---|---|---|
| Rail pressure | "up to **35 000 psi**" = **2410 bar**; CCJ: "more than 30 000 psi" (2070 bar) | [V] WIKI-ISX; https://www.ccjdigital.com/business/article/14915999/in-focus-diesel-injection-systems ; [C] conversion |
| Newer Cummins HD XPI / CRFI | rated up to 2600 bar | [V] Cummins common-rail page (search extract) https://www.cummins.com/components/electronics-fuel-systems/fuel-systems/common-rail-systems |
| vs jerk pump TF120 | 196 bar → **~12×** higher pressure | [C] 2413/196 |
| Pump | gear-driven high-pressure pump keeps one shared rail (ống chung) pressurised all the time | [V] CCJ ("crankshaft-driven pump") |
| Injectors | electronically controlled (solenoid) valves, opened/closed by the ECM; no injector cam any more (pre-2010 ISX used cam-driven HPI injectors) | [V] WIKI-ISX; overdrive |
| Injections per cycle | "multiple injection events per cycle", typically pilot (1–2 small shots) + main + post | [V] ISX p.5 (multiple); [E] count/names |
| Why | Pressure no longer depends on rpm, so the spray is fine even at 1000 rpm (higher pressure → finer droplets → faster, cleaner burn). Pilot shots soften the "knock"; post shots help the DPF/emissions | [V] ISX p.5 ("superior performance regardless of engine rpm … smoother, quieter operation"); [E] mechanism |

## 7. Engine brake: Jacobs Intebrake (compression release, "Jake brake")
How it works [V] https://www.fleetequipmentmag.com/jacobs-optimized-engine-brake-system-cummins-x15/ (via search extract) + JAKE:
- Fuel is off. The engine still compresses air on the compression stroke, which absorbs work.
- Near **TDC of compression**, an extra **dedicated cam lobe** (via the brake rocker) briefly opens the exhaust valve, and the compressed air is dumped into the exhaust.
- The energy stored in that air is thrown away instead of pushing the piston back down. So every compression stroke is pure braking.
- The engine becomes an air compressor driven by the wheels.

Braking power, Jacobs table, ISX15 2010 "X1" (450 hp rating) [V] JAKE:
| rpm | 1100 | 1300 | 1500 | 1700 | **1900** | 2100 | 2300 |
|---|---|---|---|---|---|---|---|
| braking hp | 122 | 283 | 403 | 490 | **540** | 591 | 616 |
- 540 hp = **403 kW of braking at 1900 rpm, MORE than the engine's own 336 kW (450 hp)** [C]. Up to 600 hp at 2100 rpm (X15 Performance) [V] JAKE.
- Three stages: low/med/high, i.e. 2/4/6 cylinders [E for the cylinder split]. 6 brake rocker units per engine [V] JAKE.
- The driver downshifts to raise rpm and get more braking [V] JAKE ("With a simple downshift to increase the engine speed").
- The VGT also contributes to braking power [V] ISX p.5, HOLSET p.8.

Why trucks need it:
- Rolling down a long 5 % grade at 60 km/h, gravity delivers power = m·g·v·sinθ:
  - 40 t: 40 000·9.81·16.67·0.05 = **327 kW (≈ 440 hp)**
  - 48 t: 392 kW (≈ 530 hp)
  - [C] (sinθ ≈ 0.05)
- The service brakes would have to turn all of that into heat, continuously. Drum brakes **fade**: the hot drum expands away from the shoes and the lining glazes or outgasses, so friction drops.
  - Fade becomes severe around 500–600 °F (260–315 °C) drum temperature [V-secondary] https://www.fleetequipmentmag.com/truck-brake-fade-why-how-minimize/ ; https://en.wikipedia.org/wiki/Brake_fade
- The engine brake absorbs roughly the same ~400 kW indefinitely, without heating the wheel brakes [C, from the two numbers above]. Good VN example: đèo Bảo Lộc, đèo Hải Vân.
- Note: many VN Chinese tractors (HOWO) use an **exhaust brake** instead: a butterfly valve in the exhaust pipe that builds back-pressure. It is weaker [E].

Sound:
- Rapid popping/"bắn liên thanh". Each pop is one cylinder releasing compressed air near TDC: at 1900 rpm that is 6·1900/120 = **95 pops/s**, which you hear as a rasping roar [C].
- Jacobs: with a muffler about 80–83 dBA at 50 ft; without a muffler (straight pipe) about 96–101 dBA [V] Jacobs noise brochure via https://legislature.vermont.gov/Documents/2026/Workgroups/Senate%20Transportation/Bills/S.66/Public%20Comment/S.66~Mark%20Bevis~Jacob's%20Noise%20Brochure~2-27-2025.pdf (search extract).
- Many US towns post "no engine brake" signs [V] https://www.mtas.tennessee.edu/reference/regulating-jake-brakes
- Channel audio rule (pitched sounds only): a pitched "tạch" pulse train at 95 Hz works; no noise bursts.

## 8. Aftertreatment (probably out of scope)
- **Cooled EGR**: part of the exhaust is cooled and fed back into the intake, which lowers combustion temperature and NOx [V] WIKI-ISX (cooled EGR since 2002).
- **DPF**: traps soot and is burned clean ("regeneration"). Ash cleaning every 200 000 mi/320 000 km on ISX15 [V] ISX p.4.
- **SCR + DEF (AdBlue, urea)**: DEF is sprayed at about **3–4 % of fuel use** and converts NOx to N₂ + H₂O [V] ISX p.3.
- VN context: many imported used US trucks run on 0.05S diesel, and some owners remove the DPF/SCR (illegal; avoid on screen) [E].

## 9. Warnings and myths for a "lưu ý" beat
1. **Idle 2–3 minutes before shutting off after hard running.**
   - Holset: "It is recommended that you idle the engine for two to three minutes to cool the bearing system before shutting down."
   - Reason: "Turbine end heat soak into the bearing housing results in oil carbonisation" (coking). Damage hits the shaft seal ring, the turbine-end bearing, and the oil drain.
   - [V] HFAIL
   - Mechanism for the screen: shutting off stops the oil pump, but the turbine housing is still ~600 °C and the rotor is still spinning down. The stagnant oil in the bearing bakes into carbon [E wording, V cause].
2. **Don't rev a cold engine.** Holset: "Do not exceed idle conditions until oil pressure is established" [V] HFAIL. The turbo's bearings float on an oil film at ~100 000 rpm.
3. **Dirty oil or infrequent oil changes kill turbos** (scored bearings, carbon) [V] HFAIL.
4. Myth: "long idling is good". Beyond the 2–3 min cool-down, extended idling wastes fuel and can glaze the cylinders/load the DPF. Cummins counts idle+PTO > 40 % as a heavier service category [V] X15E24 footnote; [E] the rest.
5. Myth: "the engine brake damages the engine". Jacobs and Cummins rate it to the engine's own warranty and it is factory-installed [V] JAKE. The real danger is using it on slippery roads with an empty trailer (jack-knife). It is ABS-integrated on the X15 [V] JAKE.
6. Altitude: at more than 5000 ft the turbo spins faster and can overspeed unless fuel is derated [V] https://sdda.semadata.org/Standard/BD%20Diesel/(I-00521)%201045880%20Install%20Manual.pdf (search extract). Not relevant in VN; skip.

## 10. Storyboard (6–7 scenes, ~60 s), following HYPERFRAMES §1b
| # | Time | Title (≤ 28) | Subtitle (≤ 36) | Hero number | New part introduced |
|---|---|---|---|---|---|
| 1 | 0–7 s | Đầu kéo kéo 48 tấn | Bằng một động cơ 15 lít | **48 tấn** (or 15 lít) | none: truck from outside, cab tilts forward to reveal the red engine block (whole engine only, no labels except "ISX15 · 1.344 kg") |
| 2 | 7–15 s | 6 xi lanh thẳng hàng | Cứ 120° lại có một kỳ nổ | **120°** (secondary: 70 lần nổ/giây at 1400 rpm) | cylinder row + crankshaft only (cut-away; pistons 1&6, 2&5, 3&4 move in pairs; firing 1-5-3-6-2-4 lights up in sequence) |
| 3 | 15–25 s | Tua-bin tăng áp | Khí xả quay tua-bin ~100.000 v/ph | **100.000 v/ph** | **turbo (hero)**: orange exhaust from manifold → turbine wheel → shaft → compressor wheel → blue air. Slow-motion label "chậm lại" |
| 4 | 25–33 s | Nén gấp 3 lần không khí | Nhiều khí hơn → đốt nhiều dầu hơn | **2 bar** boost (or ×3 áp suất) | none new: same turbo, now show air particles packing into one cylinder (NA vs boosted), plus VGT ring sliding closed at low rpm |
| 5 | 33–41 s | Làm mát khí nạp | 180 °C xuống 50 °C: thêm ~40 % khí | **180 → 50 °C** | **intercooler** (pipe from compressor → front cooler → intake manifold) |
| 6 | 41–50 s | Phanh bằng động cơ | Xả khí nén ở điểm chết trên | **540 mã lực phanh** (> 450 mã lực máy) | **engine brake** (extra cam lobe/rocker opens exhaust valve at TDC; puff of compressed air; truck on a 5 % downhill) |
| 7 | 50–60 s | Mô-men gấp 16 lần Vios | 2.237 N·m chỉ ở 1.000 v/ph | **2.237 N·m** | none: back outside at real speed. Truck pulls 48 t from rest, tachometer ~1000→1400 rpm, end card "Ít vòng quay, lực kéo khổng lồ" |

Common rail could replace scene 4 if the director prefers a part over a concept: "Phun dầu 2.400 bar", subtitle "Gấp 12 lần bơm cao áp cũ", hero 2.400 bar.
Recommendation: keep it out and mention it only in the end card, because the turbo-to-cooler-to-brake chain is clearer. Optional 8th beat (only if time allows): "Tắt máy chờ 2–3 phút", subtitle "Để turbo nguội, dầu không cháy cặn".

Leave OUT to keep one idea per scene:
- Scene 1: no spec card, no turbo/cooler labels, no brand comparison.
- Scene 2: no valves, camshaft, injectors or turbo; don't re-explain the 4 strokes (reference the earlier video).
- Scene 3: no VGT vanes yet, no boost number (scene 4), no intercooler, no oil/bearing detail.
- Scene 4: no temperature numbers (scene 5), no fuel injection detail.
- Scene 5: no radiator/coolant circuit (show only the charge-air path), no EGR.
- Scene 6: no exhaust brake vs Jake comparison, no dB/noise law, no ABS.
- Scene 7: no fuel consumption, no Vios power numbers (only the torque comparison), no aftertreatment.
- Whole video: no EGR, DPF, SCR/AdBlue, no common rail detail (unless swapped in), no oil/cooling system, no gearbox ratios.

## Summary of key numbers
- Cummins ISX15 (450 hp rating):
  - inline-6, 137 × 169 mm, 14.9 L, CR 18.9
  - 336 kW at 1800 rpm; **2237 N·m at 1000 rpm**
  - governed 1800–2030 rpm, dry 1344 kg
  - firing order 1-5-3-6-2-4, 120° firing interval, 24 valves
- Turbo: Holset VGT, ~100 000 rpm [E, bounded by MHI 114 000 V], boost ≈ 2 bar gauge [E], pre-turbine ≤ 700 °C.
- Intercooler: ~180 °C → ~50 °C [C/E], air mass ×2.8 vs NA [C].
- XPI common rail: up to 35 000 psi ≈ 2400 bar [V], multiple injections.
- Intebrake (2010 ISX15 450): 540 hp at 1900 rpm [V], more than engine power. 600 hp at 2100 rpm on X15 [V].
- Context:
  - VN combination limit up to 48 t [V]
  - ~1400 rpm at 80 km/h [C]
  - 33–39 L/100 km [V US data]
  - vs Vios: 16× torque, 0.43× power per litre [C]

Uncertainty:
- No official ISX15 boost, turbo speed, exhaust temperature, idle rpm, or truck-installation dimensions were found; those are [E].
- CR 18.9 and 4 valves/cylinder are published for the X15, not explicitly for the ISX15.
- Firing order comes from secondary service-manual extracts.
- "Most common engine in VN" is not established.
