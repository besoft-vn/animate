# Research: Xăng phun vào động cơ xe máy mỗi lần là bao nhiêu?

Scope: modern port-injected small motorbikes (Honda PGM-FI on Vision / Air Blade / Future / Wave RSX FI, 110–125 cc; Yamaha FI is the same principle).

Legend: **[V]** verified (URL) · **[C]** calculated from verified inputs (calculation shown) · **[E]** estimate / assumption.

---

## 0. Short answer (for the hook)

| Condition (≈110 cc, e.g. Honda Vision) | Fuel per injection | Compared with one drop |
|---|---|---|
| Idle (chạy không tải) | **≈ 2–4 µL** (≈ 0.003 mL, ≈ 2 mg) [C] | ≈ 1/15 of a 0.05 mL drop; ≈ 1/6 of a gasoline drop [C/E] |
| Cruising 40 km/h | **≈ 4–6 µL** (≈ 0.005 mL) [C] | ≈ 1/10 of a 0.05 mL drop |
| Full throttle | **≈ 9–12 µL** (≈ 0.01 mL, ≈ 7–9 mg) [C] | ≈ 1/5 of a 0.05 mL drop; ≈ half a gasoline drop [C/E] |

1 µL = 1 mm³ = 0.001 mL. So: **a few thousandths of a millilitre each time, less than one drop, and it is sprayed as a mist of tens of thousands of tiny droplets, not as a "drop".**

---

## 1. How the system works (in order)

| # | Part (VI) | What it does | Status |
|---|---|---|---|
| 1 | Bình xăng | Holds fuel; on Honda commuters the tank sits under the seat, between luggage box and rear fender, and the pump module is mounted in it. | [V] Honda R&D Tech. Review Apr 2008, "Small Fuel Pump Module" (2008 Wave 110): https://global.honda/en/technical-review/PDF/020-1/20-1_82e.pdf |
| 2 | Bơm xăng điện + lọc xăng (in-tank) | Fuel pump module = pump motor + pressure regulator + plastic case + fuel filter + fuel level sensor, all inside the tank. Turbine pump, DC motor, ~0.95 A. Filter: non-woven, 10 µm 95% min. | [V] same 2008 paper; and Honda R&D Tech. Review Vol.17 No.2 (Oct 2005), "Integrated FI System for Small Sized Motorcycles" (2005 Wave 125i), Tables 3–4: https://global.honda/en/technical-review/PDF/017-2/017-2_1e.pdf |
| 3 | Bộ điều áp (pressure regulator) | Inside the pump module ("in-tank return-less"): keeps line pressure constant (294 kPa) and returns excess fuel straight into the tank, so only one thin hose goes to the engine. | [V] 2005 paper Table 1 ("In-tank return-less", 294 kPa); 2008 paper (diaphragm-less ball-valve regulator) |
| 4 | Ống dẫn xăng | Single feed hose; on 2005 Wave 125i a resin tube only Ø2.5 mm inner (was Ø6 rubber/FKM). | [V] 2005 paper Table 1, Fig. 15–17 |
| 5 | Kim phun (vòi phun) | Electromagnetic (solenoid) valve: coil pulls a movable valve/needle off its seat; fuel sprays through a 4-hole nozzle plate. Mounted in the intake port (cổ hút), spraying toward the back of the intake valve (port injection, outside the cylinder). | [V] 2005 paper §4.1, Table 2 (4 nozzle holes, movable valve, solenoid magnetic circuit); Bosch PFI: mixture forms "in the intake manifold, outside the combustion chamber", injector sprays upstream of the inlet valve: https://www.bosch-mobility.com/en/solutions/powertrain/gasoline/gasoline-port-fuel-injection/ |
| 6 | ECU (hộp điều khiển) | On small Hondas the ECU is integrated with the throttle body. Reads sensors, computes how long to open the injector (pulse width) and when to fire the spark. | [V] 2005 paper Fig. 4, §4.3; Honda R&D Tech. Review 18-2 (RTL250F) "PGM-FI determines optimum fuel injection quantity, injection timing and ignition timing from crank angle, engine speed, throttle opening, intake-pipe negative pressure, intake air temp, coolant temp": https://global.honda/en/technical-review/PDF/018-2/18-2_67e.pdf |

### Sensors (Honda small-bike PGM-FI)

From Table 5 of the 2005 Honda paper (Wave 125i Thailand vs Europe scooter) [V]:

| Sensor (EN) | Cảm biến (VI) | Wave 125i | EU scooter | ECU uses it for |
|---|---|---|---|---|
| Manifold pressure (MAP) | Cảm biến áp suất đường nạp (MAP) | Yes | Yes | Main load signal → estimates air mass per cycle (speed-density) |
| Intake air temperature | Cảm biến nhiệt độ khí nạp (IAT) | Yes | Yes | Air density correction |
| Throttle position | Cảm biến vị trí bướm ga (TPS) | Yes | Yes | Load + acceleration enrichment |
| Engine (oil/coolant) temperature | Cảm biến nhiệt độ động cơ (EOT/ECT) | Yes | Yes | Cold-start / warm-up enrichment |
| Crank pulse | Cảm biến vị trí trục khuỷu (CKP) | Yes | Yes | rpm + piston position → injection & spark timing |
| Oxygen sensor | Cảm biến oxy (O2) | — | Yes | Closed loop to stoichiometric (≈14.7:1) |

- O2 sensor on current Vietnamese models (Euro 3 era Vision/Air Blade/Future): **[E]** very likely fitted (needed for closed-loop + catalyst), but I did not find an official Honda VN page stating it — say "nhiều mẫu xe đời mới có cảm biến oxy".
- Yamaha small-bike FI goes even further: it estimates air mass, acceleration and engine stroke from crank-synchronous intake-pressure sampling to drop the TPS/cam/baro sensors. [V] Yamaha Tech Review "Fuel Injection System for Smaller Motorcycles": https://global.yamaha-motor.com/design_technology/technical_review/pdf/browse/YMC-TR35_TechIntro_02E.pdf ; SAE 2003-32-0084: https://www.sae.org/publications/technical-papers/content/2003-32-0084/

### What the ECU computes (simplified, [E] generic description consistent with sources above)
1. **Air mass this cycle** from MAP + rpm + IAT (speed-density).
2. **Base fuel** = air mass ÷ target AFR (14.7:1 stoichiometric for gasoline [V] https://www.faasafety.gov/files/events/WP/WP25/2026/WP25143284/Air_fuel_ratio_definition_(1).pdf ; Heywood quotes 14.6 — use "≈14.7").
3. **Base pulse width** = base fuel ÷ injector flow + injector dead time (battery-voltage dependent).
4. **Corrections**: cold engine (richer), acceleration (TPS change), full load (richer, ~12.5–13:1 [E]), deceleration fuel cut.
5. **Closed loop** (if O2 sensor): trims the pulse up/down so exhaust oscillates around 14.7:1.

### When the injector fires
- **Once per 4-stroke cycle (= once every 2 crank revolutions / 720°)** on single-cylinder PGM-FI. [V] Honda RTL250F paper (calculation and injection once per 720° cycle in conventional control): https://global.honda/en/technical-review/PDF/018-2/18-2_67e.pdf
- Typically timed so fuel is sprayed onto the **closed intake valve** (late exhaust stroke / around intake valve opening), then swept in during the intake stroke. Bosch names the alternative "open valve injection" (intake-synchronous). Yamaha's 250 cc PFI test used start of injection at 240° before compression TDC and studied both "spray passing the intake valve slit directly" and "when the intake valve is closed". [V] Bosch page above; Yamaha Tech Review 44 "Influence of Port Fuel Injection on Combustion Stability": https://global.yamaha-motor.com/design_technology/technical_review/pdf/browse/YMC-TR44_TechPaper_02E.pdf
- Exact crank angle on Vision/Wave: **[E]** not published; say "thường phun khi xu páp nạp sắp mở / đang đóng, trước kỳ nạp".

---

## 2. Hardware numbers

| Item | Value | Status / source |
|---|---|---|
| Fuel pressure, Honda small FI | **294 kPa (3.0 kgf/cm², 43 psi) ≈ 3 bar** | [V] 2005 Wave 125i (Table 1, Table 3); [V] Honda NHX110 (Lead 110) service manual p.6-3: https://www.bike-parts-honda.be/thumbs/pdf_url/img/sav/SAV_NHX110WH8_9_A/2500_2500/0112.pdf (older 2003 Wave 125i: 250 kPa) |
| Car PFI for comparison | ~6 bar (Bosch "approx. 6 bar") | [V] Bosch PFI page |
| Direct injection (not on these bikes) | up to 350 bar | [V] https://bosch-mobility.com/en/solutions/powertrain/gasoline/gasoline-direct-injection/ |
| Fuel pump flow | 16.5 L/h at 294 kPa (2005 Wave 125i pump); service check ≥ 98 cm³ per 10 s at 12 V (NHX110) | [V] 2005 paper Table 3; NHX110 manual |
| Injector type | Keihin "type 7", solenoid, movable valve, **4 nozzle holes**, 1-jet 15° spray; body Ø14 × 44 mm ("among the world's smallest") | [V] 2005 paper Table 1, Table 2, Fig. 5 |
| Injector static flow | **78.8 cm³/min** (= 1.31 mm³ per ms fully open) | [V] 2005 paper Table 2; [C] 78.8/60 = 1.313 mm³/ms |
| Injector dynamic flow | **2.12 mm³ per stroke at 2 ms pulse** | [V] 2005 paper Table 2 |
| Spray droplet size | **SMD 72 µm** (2005 injector); 120 µm (2003 injector) | [V] 2005 paper Table 2. Yamaha conventional PFI injectors: SMD 120–130 µm at 0.3 MPa; fine-atomizing 7 MPa injector 30 µm [V] Yamaha TR44 |
| Injector coil resistance | 9–12 Ω at 20 °C (NHX110) | [V] NHX110 manual |
| Idle speed | **1,700 ± 100 rpm** (Honda NHX110 110 cc scooter) | [V] NHX110 manual. Vision/Air Blade similar [E]; manual-gear Wave/Future ~1,400–1,500 rpm [E] |
| Pulse width at idle | **≈ 2–3 ms** | [C] from fuel need (§3) ÷ injector flow: 3 µL ÷ 1.31 mm³/ms ≈ 2.3 ms + ~0.5–1 ms dead time; consistent with the 2.12 mm³ @ 2 ms rating. No official Honda figure found. |
| Pulse width at full load | **≈ 8–9 ms** | [C] 10–11 µL ÷ 1.31 ≈ 7.6–8.6 ms + dead time [E] |

Engine data used below:

| Model | Displacement | Bore × stroke | CR | Power | Fuel cons. (Honda VN official) | Source |
|---|---|---|---|---|---|---|
| Honda Vision (VN) | 109.5 cm³ | 47.0 × 63.1 mm | 10:1 | 6.59 kW @ 7,500 rpm | **1.82 L/100 km** | [V] https://www.honda.com.vn/xe-may/san-pham/vision |
| Honda Future 125 FI (VN) | 124.9 cm³ | 52.4 × 57.9 mm | 9.3:1 | 6.83 kW @ 7,500 rpm | **1.47 L/100 km** | [V] https://www.honda.com.vn/xe-may/san-pham/future-125-fi |

Note: **Wave Alpha 110 is carbureted (chế hòa khí), not FI** — don't use it as the FI example; Wave RSX FI is the FI Wave. [V] (press, e.g. https://vnexpress.net/wave-rsx-fi-net-pha-cach-cua-honda-2963351.html ; Chợ Tốt comparison) — the official figures are lab test-cycle values, not real-world.

---

## 3. Core calculation (Honda Vision, 109.5 cm³)

Inputs:
- Displacement V_d = 109.5 cm³ = 109.5 × 10⁻⁶ m³ [V]
- Air density at 30 °C, 1 atm: ρ_air = 1.164 kg/m³ [V] https://www.engineeringtoolbox.com/air-density-specific-weight-d_600.html
- Volumetric efficiency (VE, hiệu suất nạp): 0.85 at wide-open throttle near torque peak [E]; 0.65–0.85 at idle [E]
- Idle manifold pressure (MAP): 30–40 kPa [E] (typical small-engine idle vacuum; no Honda spec found)
- AFR: 14.7 (idle/cruise, closed loop) [V]; ~13 at full load [E]
- Gasoline density: 715–780 kg/m³ at 15 °C [V] https://www.engineeringtoolbox.com/fuels-densities-specific-volumes-d_166.html → use 0.74 g/mL

Formula [C]: m_air = V_d × ρ_air × (MAP / 101.3 kPa) × VE ; m_fuel = m_air / AFR ; V_fuel = m_fuel / 0.74

| Case | m_air per cycle | m_fuel | V_fuel per injection | Status |
|---|---|---|---|---|
| Full throttle, VE 0.85, AFR 14.7 | 109.5e-6 × 1.164 × 1 × 0.85 = **108 mg** | 108/14.7 = **7.4 mg** | 7.4/0.74 = **10.0 µL** | [C] |
| Full throttle, AFR 13 (rich) | 108 mg | 8.3 mg | **11.3 µL** | [C] |
| Full throttle range (VE 0.75–0.90, AFR 13–14.7) | 96–115 mg | 6.5–8.8 mg | **8.8–11.9 µL** | [C] |
| Idle, MAP 35 kPa, VE 0.75 | 109.5e-6 × 1.164 × 0.345 × 0.75 = **33 mg** | **2.2 mg** | **3.0 µL** | [C] |
| Idle range (MAP 30–40 kPa, VE 0.65–0.85) | 25–43 mg | 1.7–2.9 mg | **2.3–3.9 µL** | [C] |

### Cross-check with real fuel consumption [C]
- Vision official 1.82 L/100 km [V]. At a steady 40 km/h: 1.82 × 0.40 = 0.728 L/h = 728,000 µL/h.
- Engine speed at 40 km/h for the CVT Vision: ~4,500–5,000 rpm [E] (not published).
- Injections per hour at 5,000 rpm = 5,000/2 × 60 = 150,000.
- Fuel per injection = 728,000 / 150,000 = **4.9 µL** (range 4.4–6.1 µL for 4,000–5,500 rpm). [C]
- Sanity: 4.9 µL ≈ 3.6 mg fuel → 53 mg air → equivalent to MAP ≈ 55 kPa at VE 0.8, a plausible part-throttle value. It sits neatly between the idle (≈3 µL) and full-throttle (≈10 µL) numbers. ✔
- Also sanity vs injector: 2.12 mm³ per 2 ms pulse [V] means the injector is designed for exactly this few-µL range.

### "Một giọt" comparison
- Pharmacy/medical drop convention: **0.05 mL = 50 µL** (20 drops/mL). [V-start] https://en.wikipedia.org/wiki/Drop_(unit) (Wikipedia; convention, not a physical constant)
- A gasoline drop is smaller than a water drop: drop volume from a given tip ∝ surface tension / density (Tate's law). Gasoline components: heptane 20.1, octane 21.6 mN/m vs water 72 mN/m [V] https://en.wikipedia.org/wiki/Surface-tension_values. Ratio ≈ (21/72)/0.74 ≈ 0.39 → **gasoline drop ≈ 0.02 mL ≈ 20 µL** [E] (physics estimate, no measured source found).
- So: idle injection ≈ 3 µL ≈ **1/16 of a 50 µL drop** or **≈ 1/6–1/7 of a gasoline drop**; full throttle ≈ 10 µL ≈ **1/5 of a 50 µL drop** or **≈ half a gasoline drop**. [C/E]

---

## 4. Fun comparisons (all true within stated assumptions)

| Fact | Value | Status |
|---|---|---|
| Injections per second at idle (1,700 rpm) | 1,700 / 2 / 60 ≈ **14 per second** | [C] |
| Injections per second cruising (5,000 rpm) | ≈ **42 per second** | [C] (rpm [E]) |
| Injections per second at max power (7,500 rpm) | ≈ **62 per second** | [C] |
| Injections in 1 L of fuel | 1,000,000 µL ÷ 3 µL ≈ **330,000** (idle); ÷ 5 µL ≈ **200,000** (cruise); ÷ 10 µL ≈ **100,000** (full throttle) | [C] |
| Idle fuel consumption | 3 µL × 850 injections/min × 60 ≈ **150 mL per hour** | [C] |
| Distance per injection at 40 km/h | 40 km/h ÷ 150,000 injections/h ≈ **0.27 m per injection** (≈ every 27 cm) | [C] |
| Cycle time vs injector open time, idle | 2 revs at 1,700 rpm = **70.6 ms** per cycle; injector open ≈ 2.5–3 ms → **≈ 4%** of the time | [C] |
| Cycle time vs injector open time, full power | 2 revs at 7,500 rpm = **16 ms**; open ≈ 8–9 ms → **≈ half** of the time | [C] |
| Spray droplet size | **72 µm** SMD ≈ the thickness of a human hair (hair ≈ 50–100 µm [E]) | [V] Honda 2005 Table 2 |
| How many droplets per injection (illustrative) | One 72 µm sphere = π/6 × 0.072³ ≈ 0.000195 mm³ → 3 µL ≈ **15,000** droplets; 10 µL ≈ **50,000** | [C] (SMD is a mean-by-volume/surface, so the count is order-of-magnitude [E]) |
| Fuel filter fineness | catches particles down to **10 µm** (95% min) | [V] Honda 2005 Table 4 |
| Fuel hose bore | **2.5 mm** inside diameter (resin) | [V] Honda 2005 Table 1 |
| Pressure | 294 kPa ≈ **3× atmospheric**, ~ a car tyre at 2.9–3 bar (car-tyre comparison [E]) | [V] |

---

## 5. Vietnamese terms

| EN | VI (dùng trong video) |
|---|---|
| Fuel injector | **kim phun** (vòi phun xăng) |
| Electric fuel pump (in-tank) | **bơm xăng** (bơm xăng điện đặt trong bình) |
| Fuel filter | lọc xăng |
| Pressure regulator | **bộ điều áp** (van điều áp) |
| Fuel line | ống dẫn xăng |
| ECU | **ECU / hộp điều khiển** (hộp đen) |
| Sensors | **cảm biến** |
| MAP sensor | cảm biến áp suất đường nạp (MAP) |
| Intake air temperature sensor | cảm biến nhiệt độ khí nạp |
| Throttle position sensor | cảm biến vị trí bướm ga |
| Engine temperature sensor | cảm biến nhiệt độ động cơ (nhiệt độ dầu máy / nước làm mát) |
| Crank position sensor | cảm biến vị trí trục khuỷu |
| Oxygen sensor | cảm biến oxy (cảm biến khí thải) |
| Throttle valve / throttle body | **bướm ga** / họng ga (cụm bướm ga) |
| Intake port / manifold | **cổ hút** (đường nạp) |
| Intake valve | **xu páp nạp** |
| Pulse width | thời gian mở kim phun (độ rộng xung, mili-giây) |
| Air-fuel ratio | tỉ lệ không khí / nhiên liệu (14,7 : 1) |
| Port fuel injection | phun xăng đường nạp (phun gián tiếp) |
| Direct injection | phun xăng trực tiếp (GDI) |
| Carburetor | bộ chế hòa khí (bình xăng con) |
| 4 strokes | nạp – nén – nổ – xả |

## 6. Misconceptions to address

| Myth | Reality |
|---|---|
| "Xăng phun thẳng vào xi lanh." | No — on Vision/Air Blade/Future/Wave FI/Yamaha FI the injector sits in the **cổ hút**, spraying at the back of the **xu páp nạp**; fuel enters the cylinder with the air when the valve opens. Direct injection (into the cylinder, up to 350 bar) is a car technology, not used on these bikes. [V] Bosch PFI/GDI pages; Honda 2005 paper. |
| "Mỗi lần phun một giọt." | Far less: ≈ 3 µL at idle to ≈ 10 µL full throttle — 1/16 to 1/5 of a 0.05 mL drop — and it leaves as a mist of ~70 µm droplets, not a drop. [C] |
| "Phun xăng = áp suất cực cao." | Only ≈ 3 bar (294 kPa) on Honda small bikes. [V] |
| "Vặn ga là mở kim phun." | The throttle (bướm ga) only lets air in; the ECU decides how long the injector opens based on sensors. [V] Honda RTL250F paper / 2005 paper |
| "Kim phun phun liên tục." | It pulses once every 2 crank revolutions (once per cycle), open only a few ms. [V]/[C] |
| "Wave Alpha phun xăng điện tử." | Wave Alpha 110 uses a carburetor; the FI Wave is Wave RSX FI. [V] press |

## Caveats
- No official Honda/Yamaha published values for: Vision idle MAP, injection pulse width, exact injection crank angle, rpm at 40 km/h. These are marked [E]/[C].
- Honda VN fuel-consumption figures are test-cycle values; real-world use is usually higher, which would raise the cross-check µL slightly — the "few µL" conclusion is robust.
- The Keihin injector data (78.8 cm³/min, 2.12 mm³ @ 2 ms, 72 µm) are for the 2005 Wave 125i system; current models use evolutions of the same small-bike system — treat as representative.
