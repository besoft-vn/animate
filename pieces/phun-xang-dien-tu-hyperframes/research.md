# Research: Hệ thống phun xăng điện tử trên ô tô (Toyota Vios 2NR-FE)

Vertical, no-narration explainer, ≈ 60–70 s. Covers the **whole car EFI system** (tank → pump → rail → 4 injectors → sensors → ECU → O₂ closed loop). The older motorbike video (`pieces/phun-xang-hyperframes/research.md`, Honda Wave 125i / Vision) covers *one* injector's quantity; reuse its terms (§5 there) and the "giọt" comparison method.

Legend: **[V]** verified (URL) · **[C]** calculated from verified inputs (calculation shown) · **[E]** estimate / assumption / data from a *different* Toyota engine used as a stand-in. Per channel rules, do not put [E] numbers on screen as fact.

**Data situation (read first).** Toyota's 2NR-FE service-manual pages (TIS) were not reachable. Engine geometry, power and VN spec are verified. For the fuel system I used **Toyota's own technical-training document for the 1NZ-FE**, the engine the 2NR-FE replaced in the Vios (same 1.5 L, 4-cyl, 16 V, Dual-/VVT-i, port injection, returnless), plus Toyota service-data for other port-injected engines. A 1NR-FE (the 1.3 L sibling of the 2NR) repair manual confirms the MAF sensor. Items carried over from those engines are marked [E] for the 2NR.

---

## 0. Key numbers (for the storyboard)

| Number | Value | Status |
|---|---|---|
| Engine | 2NR-FE, 1.496 cm³, I4, DOHC 16 V, Dual VVT-i, port injection | [V] |
| Bore × stroke | **72,5 × 90,6 mm** | [V] |
| Power / torque (VN Vios) | 79 kW (106–107 hp) @ 6.000 v/ph · 140 N·m @ 4.200 v/ph | [V] |
| Idle / redline | ≈ 700 v/ph / 6.200 v/ph | [V-weak, Wikipedia] |
| Injectors | **4** (one per cylinder, in the intake port, aimed at the 2 intake valves) | [V] 1NZ-FE doc; [E] for 2NR |
| Injector type | Solenoid, **12 holes** (Toyota "12-hole type") | [V] 1NZ-FE; [E] for 2NR |
| Fuel pressure | **≈ 3 bar (304–343 kPa at idle)** | [V] 1NZ-FE & other Toyota PFI; [E] for 2NR |
| Fuel per injection, idle | **≈ 10 µL** (range 7–14 µL) ≈ **1/5 of a 50 µL drop** | [C] |
| Fuel per injection, full load | **≈ 36–42 µL** ≈ almost a whole drop | [C] |
| Pulse width, idle | **≈ 2–3 ms** (Toyota data lists for other engines: 1–3 ms) | [V other Toyota engines] / [C] |
| Pulse width, full load @ 6.000 v/ph | **≈ 12–14 ms**, out of a 20 ms cycle | [C] |
| Injections per second (all 4) | idle 700 v/ph: **≈ 23 /s** · 6.000 v/ph: **200 /s** | [C] |
| Target mixture | **14,7 : 1 (λ = 1)** | [V] |
| O₂ signal | rich ≈ 0,8–0,9 V, lean ≈ 0,1–0,2 V; switch point ≈ 0,45 V | [V] |
| Closed-loop oscillation | multiport: **≈ 5–7 rich/lean switches per second at 2.500 v/ph** | [V-weak] |
| Fuel use (Vios E CVT, VN) | 5,7 L/100 km combined (7,7 city, 4,6 highway) · Euro 5 | [V] |
| VN emission steps for new cars | **Euro 4 from 01/01/2017**, **Euro 5 from 01/01/2022** (not 2018) | [V] |

---

## 1. Layout of the system

### 1.1 Reference car
- **Toyota Vios XP150 (3rd generation), NSP151, 2NR-FE 1.5 L**, sold 2016–present; Vietnam-market Vios E CVT 2025/2026 still lists the 2NR-FE. [V] https://en.wikipedia.org/wiki/Toyota_Yaris_(XP150) ; https://en.wikipedia.org/wiki/Toyota_NR_engine ; VN spec: https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-e-cvt-2025-17263
- Note: the first VN 3rd-gen Vios (2014–2016) used the **1NZ-FE** 1.5 L. The 2NR-FE came with the 2016 update. The 1NZ-FE data below are therefore from the Vios's own predecessor engine. [V-weak] (Wikipedia XP150: NSP151 2016–present)
- VN spec sheet (Vios E CVT): 2NR-FE, I4, 1.496 cc, 79 kW @ 6.000 v/ph, 140 N·m @ 4.200 v/ph, **EFI (phun xăng điện tử)**, no turbo, **42 L tank**, Euro 5, 5,7 / 7,7 / 4,6 L/100 km. [V] bonbanh link above. (Toyota VN's own page https://www.toyota.com.vn/vios shows no engine table in its text.)

### 1.2 The path of the fuel (Toyota returnless port injection)

| # | Part (EN) | VI on screen | What it does | Status / source |
|---|---|---|---|---|
| 1 | Fuel tank | **bình xăng** (42 L) | Holds fuel; the pump module sits inside it | [V] 42 L bonbanh |
| 2 | In-tank electric pump module | **bơm xăng** (bơm điện trong bình) | 12 V pump. Toyota integrates **fuel filter, pressure regulator, fuel sender gauge and fuel cut-off valve into the pump module** in the tank | [V] 1NZ-FE Toyota training doc EG-18: "integrating the fuel filter, pressure regulator, fuel sender gauge, and fuel cutoff valve with module fuel pump assembly enables to discontinue the return of fuel from the engine area and prevent temperature rise inside the fuel tank." https://s9045f0bb4ba2ab1c.jimcontent.com/download/version/1749826229/module/10832194671/name/1nzfe.pdf (mirror of Toyota "ENGINE – 1NZ-FE ENGINE" new-car-features chapter) |
| 3 | Filter + regulator (in tank) | lọc xăng · **bộ điều áp** | Regulator holds the line at ≈ 3 bar; extra fuel spills straight back into the tank, so there is **no return line** from the engine | [V] same doc ("fuel returnless system is used to reduce evaporative emissions") |
| 4 | One feed line | **ống xăng** (một đường, không hồi) | Single line to the engine bay | [V] same |
| 5 | Fuel rail ("delivery pipe") with pulsation damper | **ống phân phối** (dàn kim phun) | Common rail feeding the 4 injectors; the damper smooths pressure pulses from injectors opening | [V] same doc diagram ("Pulsation Damper", "Delivery Pipe") |
| 6 | 4 injectors | **kim phun** ×4 | Mounted **in the cylinder head**, close to the intake valves, "to reduce the distance from injector to intake valve, thus it prevents the fuel from adhering to the intake port walls, and reduce exhaust emissions" | [V] 1NZ-FE doc, "Engine Proper – Cylinder Head" |
| 7 | ECU (Toyota: ECM) | **ECU (hộp điều khiển)** | 32-bit CPU; reads sensors, computes injection time and timing, spark, throttle | [V] 1NZ-FE doc EG-31 |
| (8) | Airbag-linked pump cut | — | ECM stops the pump when the airbag deploys | [V] 1NZ-FE doc ("fuel cut control is used to stop the fuel pump when the SRS airbag is deployed") — nice detail, not needed in the video |

### 1.3 Pressure, pump flow
- **Fuel pressure ≈ 304–343 kPa (3,1–3,5 kgf/cm², 44–50 psi) at idle** on Toyota port-injected engines including the **1NZ-FE** and 2AZ-FE/1ZZ-FE/2GR-FE; residual pressure ≥ 147 kPa after shut-off (2GR-FE). [V for those engines] 1NZ-FE service spec (Probox/1NZ): https://www.scribd.com/document/704897710/service-specifications-toyota-probox ; 2AZ-FE Camry: https://workshop-manuals.com/toyota/camry/l4-2.4l_(2az-fe)/powertrain_management/tune-up_and_engine_performance_checks/fuel_pressure/system_information/specifications/page_2151 ; 2GR-FE: https://www.manualslib.com/manual/1088026/Toyota-2gr-Fe.html?page=722
- **2NR-FE exact figure: not found [E].** Say "khoảng 3 bar" on screen (≈ 3× atmospheric, like a car tyre). This matches the motorbike video's 294 kPa, so both videos say "≈ 3 bar".
- (Some Toyota engines differ: 2TR-FE 263–344 / 300–389 kPa; 2UZ-FE 265–304 kPa — the range is always ≈ 3 bar.) [V] Toyota Australia bulletin https://toyotamanuals.gitlab.io/RM26T6E/xmlweb/SB/19020301.pdf (from search snippet)
- Bosch describes modern PFI systems as running up to "approx. 6 bar" — that's the class upper bound, not Toyota's value. [V] https://www.bosch-mobility.com/en/solutions/powertrain/gasoline/gasoline-port-fuel-injection/
- **Pump flow: no Toyota figure found [E].** Need at max power: ≈ 79 kW × ~0,30 kg/kWh ≈ 24 kg/h ≈ **32 L/h** [C, BSFC is E]; in-tank pumps for this class are typically sized ≈ 80–120 L/h at 3 bar [E], the surplus spilling back through the regulator. Don't show a pump-flow number.

---

## 2. The injector

### 2.1 How it works
- **Electromagnetic (solenoid) valve**: ECU grounds the coil → magnetic force lifts the needle/armature off its seat against a spring → fuel at ≈ 3 bar sprays through the nozzle plate; current off → spring closes the needle. Toyota: "The injector is an electromagnetically-operated nozzle which injects fuel in accordance with signals from the ECM." [V] 1NZ-FE doc EG-31
- **Spray holes: 12** ("A compact 12-hole type injector is used to ensure the atomization of fuel."). [V] 1NZ-FE doc EG-18. For the 2NR-FE: [E] (Toyota/Denso 12-hole injectors are standard on its 2000s–2010s port-injection engines; Denso introduced the 12-hole design in 1999 [V-weak, search snippet]).
- **Two spray cones** (one at each of the 2 intake valves) are typical for 4-valve heads: Bosch sells the EV14 port injector in "C (conical) or E (2-spray)" versions. [V] Bosch EV14 data sheet https://www.bosch-motorsport.com/content/downloads/Raceparts/Resources/pdf/Data%20Sheet_67797771_Injection_Valve_EV_14.pdf . For Toyota 2NR: [E] — drawing two cones aimed at the two intake valve heads is a safe, realistic choice.
- **"Opening time ≈ 1–2 ms"** — clarify: the *mechanical* needle opening/closing takes only a fraction of a millisecond (dead time ≈ 0,5–1 ms at 12–14 V [E, general injector data]); what lasts milliseconds is the **pulse width** (how long the ECU keeps it open).

### 2.2 Pulse width and quantity (Vios 2NR-FE)

Inputs:
- Displacement per cylinder: 1.496 / 4 = **374 cm³** [C]
- Air density at 30 °C: 1,164 kg/m³ [V] https://www.engineeringtoolbox.com/air-density-specific-weight-d_600.html
- Gasoline density 0,74 g/mL [V-range 0,715–0,78] https://www.engineeringtoolbox.com/fuels-densities-specific-volumes-d_166.html
- Idle manifold pressure: Toyota data lists show **20–40 kPa** warm idle (A25A-FKS RAV4) and 22–32 kPa (1AZ-FSE). Use 30 kPa. [V other engines] https://estimateca.mymitchell.com/t3Portal/document/rm/RM3510U/xhtml/RM100000002045R.html
- Volumetric efficiency: 0,8 at idle, 0,9 at full load [E]
- AFR: 14,7 idle/cruise; ≈ 12,5–13 at full-load enrichment [E] (as in carburetor research)

| Case | Air per cylinder per cycle | Fuel mass | Fuel volume | Status |
|---|---|---|---|---|
| Idle (MAP 30 kPa, VE 0,8, AFR 14,7) | 374e-6 × 1,164 × 0,296 × 0,8 = **103 mg** | 7,0 mg | **≈ 9,5 µL** | [C] |
| Idle range (MAP 25–40 kPa, VE 0,7–0,9) | 75–155 mg | 5,1–10,5 mg | **7–14 µL** | [C] |
| Full load (VE 0,9, AFR 14,7) | 374e-6 × 1,164 × 0,9 = **392 mg** | 26,7 mg | **36 µL** | [C] |
| Full load, enriched (AFR 12,5) | 392 mg | 31,3 mg | **42 µL** | [C] |

Cross-checks [C]:
- **Idle consumption**: 700 v/ph → each cylinder 350 cycles/min → 4 × 350 = 1.400 injections/min = 84.000 /h. × 9,5 µL = **0,80 L/h**. Typical 1,5 L car idles at ≈ 0,6–0,9 L/h [E]. ✔
- **Highway**: 4,6 L/100 km [V] at 90 km/h = 4,14 L/h. CVT at ≈ 2.000 v/ph [E] → 240.000 injections/h → **≈ 17 µL per injection**, between idle and full load. ✔
- "Giọt": a pharmacy drop = 0,05 mL = 50 µL [V-weak] https://en.wikipedia.org/wiki/Drop_(unit). Idle 10 µL ≈ **1/5 giọt**; full load ≈ 40 µL ≈ **gần 1 giọt**. (Motorbike video: 3 µL ≈ 1/16 giọt — the car cylinder is ≈ 3,4× bigger: 374 vs 109,5 cm³.)

Pulse width:
- **Toyota data lists ("Injector" / injection period of No. 1 cylinder) at warm idle: 2AZ-FE 1,0–3,0 ms; 2GR-FE 1,2–2,4 ms; 1NZ-FE (Prius) 1–3 ms.** [V other engines] https://www.manualslib.com/manual/1088026/Toyota-2gr-Fe.html?page=214 ; Prius: https://share.qclt.com/%E4%B8%B0%E7%94%B0%E6%99%AE%E7%91%9E%E6%96%AF%E5%8E%9F%E5%8E%82%E8%8B%B1%E6%96%87%E6%89%8B%E5%86%8Cpdf%E6%A0%BC%E5%BC%8F/repair%20manual/04pruisr/05/2054m/cidlitac.pdf
- 2NR-FE injector flow: **not found [E]**. Small-car port injectors are ≈ 170–220 cm³/min at 3 bar (e.g. Bosch EV14 ES 0280.158.200: 170 cm³/min, 2-spray, 12 Ω, installation length 48,65 mm [V Bosch data sheet]). Take 200 cm³/min = 3,3 µL/ms [E].
- Idle: 9,5 µL ÷ 3,3 µL/ms ≈ 2,9 ms [C] — consistent with Toyota's 1–3 ms band. **Use "≈ 2–3 ms" for idle; hero "≈ 2,5 ms" is OK labelled "khoảng".**
- Full load @ 6.000 v/ph: 42 µL ÷ 3,3 ≈ **12,6 ms** (+ dead time) ≈ **13 ms** [C]; a 4-stroke cycle at 6.000 v/ph lasts 2 × 60/6.000 = **20 ms** [C] → injector open ≈ 2/3 of the time. At idle the cycle lasts 171 ms → open ≈ 1,5 % of the time [C].
- Toyota data-list display range 0–32,64 ms (just the scale). [V] same manuals

### 2.3 Sequential injection timing
- **Independent (sequential) injection: "fuel is injected once into each intake port for each 2 revolutions of the crankshaft"**, synchronised to the firing order. [V] Toyota 1UR-FE SFI component functions (search snippet): https://clublexus.com/forums/attachments/gx-2nd-gen-2010-2023/478115d1558982726-1ur-fe-technical-info-1ur-fe-sfi-component-functions.pdf
- **Cold start: group injection, then independent injection once the engine has started.** [V] Toyota 1GR-FE doc (search snippet; same search). Used for scene 8 detail only if needed.
- **When in the cycle**: most port systems inject onto the **closed intake valve** (end of exhaust stroke, finishing before/around intake-valve opening); the hot valve evaporates the film, and the mist is swept in when the valve opens. Bosch distinguishes this from "open-valve injection". [V principle] Bosch PFI page above; Yamaha TR44 (start of injection 240° BTDC-compression in their PFI test) https://global.yamaha-motor.com/design_technology/technical_review/pdf/browse/YMC-TR44_TechPaper_02E.pdf . **Exact 2NR crank angle: not published [E].** Animate: spray finishes just as the intake valve starts to open; label "phun trước khi xu páp mở".
- Firing order of the 2NR-FE (and all Toyota inline-4s): **1-3-4-2** [E — standard for Toyota I4; not found in a 2NR document]. Injections follow the same order.
- Injections per second [C]: per injector = rpm/120 → idle 700 v/ph: 5,8 /s per injector, **23 /s total**; 6.000 v/ph: 50 /s per injector, **200 /s total**.

---

## 3. Sensors the ECU uses

**MAF, not MAP.** Toyota's 1NZ-FE uses "An L-type EFI system [that] detects the intake air mass with a hot-wire type air flow meter" (with built-in intake-air temperature sensor). [V] 1NZ-FE doc EG-25/EG-31. The **1NR-FE** (2NR's 1,3 L sibling, Scion iQ) repair manual has DTC **P0102 "Mass or Volume Air Flow Circuit Low Input"** with the fix ending in "replace mass air flow meter". [V, search snippet] https://manuals.autorepairshq.com/Scion/2012/iQ%20L4-1.3L%20%281NR-FE%29/Repair%20and%20Diagnosis/A%20L%20L%20%20Diagnostic%20Trouble%20Codes%20%28%20DTC%20%29/Testing%20and%20Inspection/P%20Code%20Charts/P0102 . Parts catalogues list MAF sensors for Vios/Yaris XP150 (NCP151). [V-weak] https://m.buycarparts.co.uk/toyota/vios-yaris-saloon-ncp15/127166/12906/mass-airflow-sensor-airflow-meter . → **2NR-FE uses a hot-wire MAF in the air-filter outlet duct** [V-strong inference; final confirmation would need the 2NR TIS page].

| Sensor | VI | Type (1NZ-FE, [E] same idea on 2NR) | Effect on pulse width |
|---|---|---|---|
| Mass air flow meter (+ intake air temp) | **cảm biến lưu lượng khí nạp (MAF)** | hot-wire; measures air **mass** directly | **Main input**: base pulse ∝ air mass per cycle. More air (foot down) → longer pulse |
| Crankshaft position | **cảm biến vị trí trục khuỷu** | pickup coil, **36-2 teeth** | rpm (with MAF → air per cycle) and **when** to fire each injector |
| Camshaft position | cảm biến trục cam | pickup coil, 3 teeth | which cylinder is on intake (for sequential) |
| Engine coolant temp | **cảm biến nhiệt độ nước làm mát** | thermistor | Cold → longer pulse (warm-up enrichment) |
| Throttle position (+ accelerator pedal) | **cảm biến vị trí bướm ga** | non-contact, electronic throttle (ETCS-i) | Fast opening → brief acceleration enrichment; closed + high rpm → **fuel cut** |
| A/F sensor (before cat) / O₂ sensor (after cat) | **cảm biến oxy** (khí thải) | A/F: planar, heated, linear; O₂: cup type, heated, switching | **Trim**: rich → shorten, lean → lengthen (closed loop) |
| Knock sensor | cảm biến kích nổ | — | Ignition only (skip in video) |

[V] all types/teeth from 1NZ-FE doc EG-31 "Main components of Engine Control System" table (link in §1.2).

Upstream sensor type on the 2NR-FE Vios: Toyota uses an **air-fuel ratio (wide-band) sensor before the catalyst and a switching heated O₂ sensor after it** on the 1NZ-FE ('06 model) [V]; Yaris 1.5 L 2012–17 uses an upstream A/F sensor (89467-xxxxx) [V-weak, parts listing https://www.ebay.com/itm/175342529555]. **Whether the Asian-market Vios 2NR-FE has an A/F or a switching O₂ upstream: not confirmed [E].** For the animation: draw one "cảm biến oxy" before the catalyst and show the **mixture swinging around 14,7 : 1** (that's true for either type); if a voltage graph is shown, label it as the classic switching O₂ signal (0,1–0,9 V), not as "the Vios's sensor".

How the ECU computes [V principle, E detail; same as motorbike research §1]:
1. Air mass per cycle = MAF (g/s) ÷ (cycles per second).
2. Base fuel = air ÷ 14,7 → base pulse = fuel ÷ injector flow + dead time (battery-voltage correction).
3. × corrections: coolant temp (cold), after-start, acceleration (TPS), full-load enrichment.
4. × closed-loop trim from the oxygen sensor.

---

## 4. Closed loop and the catalyst

- Stoichiometric AFR for gasoline **14,7 : 1 (λ = 1)** [V] https://www.faasafety.gov/files/events/WP/WP25/2026/WP25143284/Air_fuel_ratio_definition_(1).pdf
- Narrow-band zirconia O₂ sensor: "up to about 0.9 volts when the fuel mixture is rich"; Wikipedia's zirconia section gives 0,8 V rich, 0,2 V lean; most sensitive at λ = 1; works from ≈ 316 °C, so it has a heater; located after the exhaust manifold, before the catalytic converter, and newer cars also have one after the converter. [V] https://en.wikipedia.org/wiki/Oxygen_sensor . The 1NZ-FE doc graph shows the heated O₂ sensor swinging **0,1 ↔ 1 V**, and states "The ECM uses this output voltage to determine whether the present air-fuel ratio is richer or leaner than the stoichiometric air-fuel ratio." [V]
- Switch point ≈ **0,45 V**. Switching rate at 2.500 v/ph: ≈ 1 /s feedback carburettor, 2–3 /s throttle-body injection, **≈ 5–7 /s multiport injection**. [V-weak, garage-tech source] https://www.aa1car.com/library/o2sensor.htm → on screen: "vài lần mỗi giây" (several times per second). Avoid an exact Hz.
- Why 14,7 matters: the **three-way catalyst** removes CO, HC and NOx together only "within a narrow band of air-fuel ratios near the stoichiometric point"; control "oscillates slightly around the stoichiometric point": slightly rich → NOx reduced, oxygen store used; slightly lean → CO, HC oxidised, store refilled; "Total conversion efficiency falls very rapidly when the engine is operated outside of this band." [V] https://en.wikipedia.org/wiki/Catalytic_converter . The window is defined between 50 % CO conversion (rich edge) and 50 % NOx conversion (lean edge). [V] patent text, e.g. https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4197217 . Exact window width (often quoted ≈ ±0,5 % λ) **not verified [E]** → don't show a width number.
- Picture: rich → too much fuel → CO/HC through; lean → too much O₂ → NOx through; at λ = 1 all three converted. Arrow from O₂ sensor to ECU, pulse bar shrinks/grows a little, needle on an A/F dial wiggles around 14,7.

---

## 5. Special modes

| Mode | What happens | Status |
|---|---|---|
| **Cold start enrichment** | Cold port and chamber walls: part of the fuel condenses as a liquid film and doesn't burn at first, so the ECU injects more (longer pulse) based on coolant temperature, then pulls back as the walls warm. Toyota also uses group injection at cold start, then sequential. | [V principle] patent text (e.g. https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7311094); [V] Toyota 1GR-FE group→independent (search snippet, §2.3). No % found — don't show a number. |
| **Deceleration fuel cut** | Throttle closed + engine speed well above idle at operating temperature → ECU stops injecting (cuts fuel use and decel HC). Injection resumes ("fuel return speed") as rpm falls toward idle or the pedal is pressed. Toyota examples: fuel return speed 1.500 v/ph (5S-FE), 1.800 v/ph (1FZ-FE). | [V] Motor magazine https://www.motor.com/magazine/pdfs/012000_07.pdf ; Toyota manuals via search; cars-data glossary https://cars-data.com/en/car-glossary/fuel-cutoff . 2NR value: [E] — show "0 µL" while coasting, no rpm number. |
| **Rev limiter (high-speed fuel cut)** | Above the limit the ECU skips injections so rpm can't rise further. 2NR-FE redline ≈ 6.200 v/ph [V-weak Wikipedia]; exact cut rpm [E]. | [E] |
| (Limp mode) | If the throttle sensor fails, ECM regulates output by intermittent fuel cut. | [V] 1NZ-FE doc EG-40 (not needed) |

---

## 6. Versus the carburetor (channel's previous video)

- A carburetor meters fuel by the air's suction (venturi) — it can only approximate 14,7 : 1 and can't correct itself from the exhaust; EFI measures air mass, computes fuel per cylinder per cycle and corrects with the O₂ sensor → a three-way catalyst can work properly. [V principle] che-hoa-khi research; Wikipedia catalytic converter.
- Fuel economy: no clean car figure found. A 2012 SAE study on **125 cc motorcycles** found the carbureted engine used **12–17 % more fuel cold**; the authors put the real-world benefit of port injection at **≈ 7–18 %**. [V abstract] https://saemobilus.sae.org/papers/experimental-numerical-comparison-fuel-economy-125cc-motorcycles-carburetor-electronic-port-fuel-injection-based-different-drive-cycles-2012-32-0067 . Earlier SAE work: lower CO and HC with EFI vs carburetor (utility engines; 3-cyl car engine). [V abstracts] https://saemobilus.sae.org/papers/emission-comparison-a-carburetor-electronic-fuel-injection-system-utility-engines-911806 . → on screen use qualitative words ("ít xăng hơn, sạch hơn"), or "≈ 7–18 % (xe máy)" only if labelled.
- **Vietnam emission roadmap for new cars (produced, assembled, imported): mức 4 ≈ Euro 4 from 01/01/2017; mức 5 ≈ Euro 5 from 01/01/2022** under Quyết định 49/2011/QĐ-TTg. [V] https://vbpl.vn:443/FileData/TW/Lists/vbpq/Attachments/26788/VanBanGoc_49_2011_QĐ-TTg.pdf ; Transport Policy summary ("As of January 1, 2022, 4-wheeled light-duty vehicles in Vietnam are regulated under the Euro 5 standard"; Euro 5 gasoline limits CO 1 g/km, HC 0,1, NOx 0,06): https://www.transportpolicy.net/standard/vietnam-light-duty-emissions/
  - **Correction to brief: Euro 4 started 2017, not 2018.**
  - QĐ 49/2011 was later repealed by QĐ 19/2024/QĐ-TTg (which deals with the roadmap for *vehicles in circulation*); the 2017/2022 new-vehicle steps remain historical fact. [V-weak, search snippet from MAE draft] — say "từ 2017… từ 2022", not "theo QĐ 49".
  - Euro 2 for new cars from 2007 (QĐ 249/2005) [E — not re-checked here].
- Honest line: in practice no new petrol car sold in VN under Euro 4/5 uses a carburetor; EFI + O₂ sensor + three-way catalyst is how they pass. [E — strong, general]

---

## 7. Typical faults

| Fault | Symptom | Status |
|---|---|---|
| **Dirty / clogged injector** (deposits on the 12 holes) | Spray pattern becomes streaky, less fuel → that cylinder runs lean → rough idle, misfire, hesitation, higher consumption, check-engine light with lean / misfire codes (P0171, P030x). Fix: injector cleaner for mild cases; removal and ultrasonic cleaning/flow test for bad ones. | [V-weak, garage sources] https://www.slashgear.com/1979083/clogged-fuel-injector-symptoms-can-cleaner-help ; https://www.vehicleservicepros.com/home/article/20987190/tech-tip-how-to-spot-and-clean-a-dirty-fuel-injector ; https://www.yourmechanic.com/article/symptoms-of-a-bad-or-failing-fuel-injector |
| **Bad oxygen sensor → check-engine light** | Wrong rich/lean reading → ECU mis-trims, often over-fuels → worse fuel economy, possibly catalyst-efficiency code P0420 (but P0420 can also be leaks, misfire, ageing catalyst). Misfires can overheat and melt the catalyst. | [V-weak] https://knowhow.napaonline.com/5-symptoms-of-a-bad-oxygen-sensor/ ; https://www.identifix.com/blogs/p0420-code-the-guide-to-diagnosis-and-fast-fixes/ ; no reliable % for the economy loss. |

Video suggestion: one short visual only if time allows (spray turning from fine mist to a streaky jet). Not required for the 7–8 scenes.

---

## 8. Dimensions for drawing to scale

| Item | Value | Status |
|---|---|---|
| Bore × stroke | **72,5 × 90,6 mm** (long-stroke, S/B = 1,25) | [V] https://en.wikipedia.org/wiki/Toyota_NR_engine ; https://toyota-club.net/files/faq/13-01-01_faq_nr-engine_eng.htm |
| Displacement | 1.496 cm³ (374 cm³ per cylinder) | [V] / [C] |
| Compression ratio | 11,5 : 1 (Dual VVT-i); 10,5 : 1 Indonesian Euro 4 version | [V] Wikipedia; VN version [E] (107 hp ⇒ Dual VVT-i version) |
| Valves | 4 per cylinder (2 intake + 2 exhaust), DOHC, chain; exhaust manifold integrated in head | [V] Wikipedia |
| Intake valve head Ø | ≈ 27–28 mm [E] (≈ 0,38 × bore, typical 4-valve) | [E] |
| Intake port Ø at injector | ≈ 28–32 mm per runner, splitting to 2 valves [E] | [E] |
| Cylinder pitch (bore spacing) | ≈ 80 mm [E] (bore 72,5 + ≈ 7–8 mm wall) | [E] |
| Fuel rail length | ≈ 3 × pitch + ends ≈ **300 mm** [E]; tube Ø ≈ 20–25 mm [E] | [E] |
| Injector | top-feed; Bosch EV14 class installation length **48,65 mm** (also 33,6 / 60,65 mm versions), O-ring Ø **14 mm**, weight ≤ 30 g; Denso/Toyota injectors are the same class [E] | [V] Bosch EV14 data sheet (link §2.1); O-ring 14 mm [V-weak, sellers] |
| Injector angle | ≈ 15–30° to the port axis, tip ≈ 50–80 mm from the valve heads [E]; spray cone ≈ 15–25° each, 2 cones [V Bosch range 15–85°] | [E]/[V] |
| Spray droplets | ≈ 70–100 µm class for 3 bar PFI (Honda small injector SMD 72 µm; Yamaha 120–130 µm at 0,3 MPa) | [V] old research; 12-hole Toyota value [E] |
| Fuel tank | 42 L | [V] |
| Crank trigger wheel | 36-2 teeth | [V] 1NZ-FE ([E] 2NR) |

Scale hint for a 1080-wide frame: if the cylinder bore = 290 px (4 px/mm), the stroke is 362 px, the injector body ≈ 195 px long, a 14 mm O-ring ≈ 56 px, intake valve head ≈ 110 px.

---

## 9. Vietnamese terms (additions to the motorbike list)

| EN | VI |
|---|---|
| Electronic fuel injection (EFI) | **phun xăng điện tử** |
| Multi-point port injection | phun đa điểm (phun vào cổ hút) |
| Sequential injection | phun tuần tự (từng xi lanh, theo thứ tự nổ) |
| Fuel rail / delivery pipe | **ống phân phối xăng** (giàn kim phun) |
| Returnless fuel system | hệ thống không có đường hồi |
| Pulsation damper | bộ giảm rung áp |
| Mass air flow sensor | **cảm biến lưu lượng khí nạp (MAF)** |
| Coolant temperature sensor | **cảm biến nhiệt độ nước làm mát** |
| A/F sensor / O₂ sensor | cảm biến tỉ lệ khí–nhiên liệu / **cảm biến oxy** |
| Three-way catalytic converter | **bộ xúc tác ba thành phần** |
| Closed loop | vòng kín (tự hiệu chỉnh) |
| Rich / lean | **giàu xăng / nghèo xăng** (đậm / loãng) |
| Fuel cut | **ngắt xăng** |
| Rev limiter | giới hạn vòng tua |
| Check-engine light | **đèn check engine** (đèn báo lỗi động cơ) |
| Electronic throttle | bướm ga điện tử |

---

## 10. Proposed storyboard (≈ 66 s, 8 scenes, follows HYPERFRAMES.md §1b)

Colours (keep consistent with earlier videos): **xanh lá/xanh ngọc = xăng**, xanh dương nhạt = không khí, cam = lửa/khí nóng, xám = khí thải, vàng = tín hiệu điện (dây cảm biến → ECU), đỏ = giàu xăng, tím/xanh dương = nghèo xăng.

| # | t (s) | Story step | Title (≤ 4 words) | Subtitle (≤ 36 ký tự) | One hero number | What moves / what is highlighted |
|---|---|---|---|---|---|---|
| 1 | 0–7 | **Outside** | Phun xăng điện tử | Ai quyết định bao nhiêu xăng? | **1,5 L** | Vios side view rolling, real speed, wheels blurred. Bonnet becomes semi-transparent, showing the 4-cyl engine (rest dim). Slow push-in, one direction. |
| 2 | 7–15 | **Key part: injector into the port** | Kim phun | Phun vào cổ hút, sát xu páp | **12 lỗ** | Section through ONE cylinder head: intake port, 2 intake valves, injector at 48,65 mm scale. Spray (2 mist cones) lands on the closed valves, then valves open and the mist is drawn in with air (blue). Slowed, label "chậm lại". Only injector, port, valves lit. |
| 3 | 15–23 | **How it works: needle + how long** | Mở bao lâu? | Nam châm điện nhấc kim | **≈ 2,5 ms** | Zoom inside injector: coil glows yellow, needle lifts, 12 holes atomise. Small pulse bar beside it: short at idle (≈ 2,5 ms)… then stretches to ≈ 13 ms (full load) as a second bar — no second big number, just the bar length. |
| 4 | 23–31 | **Multi-cylinder sync scene (rule)** | Lần lượt từng xi lanh | Mỗi kim phun 1 lần / 2 vòng | **1-3-4-2** | Cutaway of all 4 cylinders on one crank: injectors fire in order 1-3-4-2, each just before its intake stroke; slow → ramps to real idle speed (≈ 23 lần/giây as tiny caption-free tick sound). [Firing order marked E in research — acceptable visually; if wanted, hero can be "≈ 10 µL" instead → see note] |
| 5 | 31–39 | **Add part 1: pump + rail** | Bơm và ống phân phối | Xăng luôn sẵn ở ≈ 3 bar | **≈ 3 bar** | Camera pulls back: tank (42 L) at rear, in-tank pump module lights, fuel flows (green) through ONE line forward into the rail, rail feeds the 4 injectors. Regulator spill back into tank shown inside the tank (no return line). Only the fuel path lit. |
| 6 | 39–48 | **Add part 2: sensors + ECU** | ECU tính lượng xăng | Đo khí, nhiệt, vòng tua | **≈ 10 µL** (mỗi lần phun, chạy không tải) | ECU box appears; ONE sensor at a time sends a yellow pulse along its wire: MAF (air flow, main), then crank wheel 36-2, then coolant thermometer. Each time, the injector pulse bar beside the ECU changes (more air → longer; cold → longer). Hero "≈ 10 µL ≈ 1/5 giọt" next to a drop icon. |
| 7 | 48–58 | **Add part 3: O₂ closed loop + catalyst** | Tự hiệu chỉnh | Giữ đúng 14,7 phần khí : 1 xăng | **14,7 : 1** | Exhaust (grey) → O₂ sensor before catalyst → signal back to ECU (loop arrow). A/F needle swings rich (red) ↔ lean (blue) around 14,7 several times per second; pulse bar trims ±. Catalyst brick: CO/HC/NOx dots go in, clean dots out only while needle stays in the narrow band. |
| 8 | 58–66 | **Back outside, result** | Kết quả | Ít xăng hơn, khí thải sạch hơn | **Euro 5** (VN từ 2022) | Vios at real speed: accelerate (pulses lengthen, injector flicker fast), lift off → injectors stop ("ngắt xăng", 0 µL) then resume near idle. End card one line: "Máy tính đo gió, đong từng giọt xăng — thay cho bộ chế hòa khí." Small reference to the carburetor video. |

Notes on the storyboard:
- Each scene adds exactly ONE new part: S2 injector → S3 its inside → S4 the other 3 injectors (same part, sync rule) → S5 pump+rail (fuel supply as one unit) → S6 ECU+sensors (sensors shown one by one) → S7 O₂ sensor+catalyst → S8 outside.
- Scene 4 is required by §1b ("Động cơ nhiều xi lanh: phải có cảnh mặt cắt cả khối đang chạy đồng bộ") and placed before the system build-up; it can also go right after scene 1 if the editor prefers "outside → whole block → key part".
- Cold-start enrichment fits as a 2-second beat inside scene 6 (coolant sensor blue = cold → longer bar) rather than a scene of its own.
- Hero numbers on screen are all [V] or [C]: 1,5 L [V], 12 lỗ [V 1NZ / E 2NR — if strict, replace with "4 kim phun" [V]], ≈ 2,5 ms [C, consistent with Toyota data lists], 1-3-4-2 [E — or swap to "1 lần / 2 vòng" [V]], ≈ 3 bar [V Toyota PFI / E 2NR, written "≈"], ≈ 10 µL [C], 14,7 : 1 [V], Euro 5 2022 [V].
- Speed labels: "chậm lại" on S2–S4 slow parts, "tốc độ thật" on S1, S4 end and S8.
- Sounds (pitched, per §4): injector "tích" on each open (sin click) — at idle 23 /s is fine as a fast tick; pump hum with pitch; O₂ swing as soft up/down tone; no hiss.

---

## 11. Uncertain / not found

1. **2NR-FE fuel pressure** — not found; Toyota PFI incl. 1NZ-FE = 304–343 kPa. Say "≈ 3 bar".
2. **2NR-FE injector hole count and flow** — 12-hole is verified for the 1NZ-FE (Vios predecessor), not for the 2NR. Flow assumed 200 cm³/min [E].
3. **Upstream A/F vs switching O₂ sensor on the VN Vios 2NR-FE** — not confirmed; animate a generic "cảm biến oxy" and λ swinging around 14,7.
4. **MAF vs MAP** — MAF (hot-wire) is very likely: verified on 1NZ-FE and 1NR-FE; Vios/Yaris XP150 parts listings show MAFs. Not seen in a 2NR document itself.
5. Exact injection crank angle, firing order (1-3-4-2 assumed), fuel-cut and fuel-return rpm, rev-limit rpm, pump flow, intake port/valve/rail dimensions — all [E].
6. Euro 4 date: **2017** (brief said 2018).
7. Fuel-economy gain vs carburetor: only a motorcycle study (7–18 %); no car figure → keep qualitative.
8. Pulse width: Toyota's 1–3 ms idle data are from 2AZ/2GR/1NZ, consistent with my 2NR calculation (≈ 2,9 ms).
