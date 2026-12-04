# Research: 4-stroke diesel (Công nghệ 11, "Động cơ đốt trong"), 48 s animation
Tags: [V] verified, source URL given · [C] computed, calculation shown · [E] estimate or typical value, not specific to this model.

## 0. Engine chosen: Yanmar TF120 (TF120M / TF120N), the "máy Yanmar TF120"
Horizontal single cylinder, 4-stroke, water-cooled, direct injection, Bosch-type jerk pump, hand crank start.
Yanmar Việt Nam sells it for máy cày, máy bơm and ghe. Why this one: Yanmar publishes its injection pressure and timing.
I could not find those two figures for the Vikyno RV125-2/RV165-2 or the Kubota RT140, so I did not use them.
Sources (yanmar.com returns 403 to scripts, so these values come from search-engine extracts of the pages):
- Y-VN = https://www.yanmar.com/vn/agri/products/engine/tf_ts_series/ (Vietnamese spec table, TF 120M column)
- Y-IN = https://yanmar.com/in/engine/products/diesel/h_watercooled/tf120n (TF120N spec table)
- Y-PH = https://www.yanmar.com/ph/agri/products/engine/tfseries/
- LEC  = https://www.lectura-specs.com/en/model/components/engines-yanmar/tf120-11753291
- Kubota sibling engine (ZT140Plus) = https://www.siamkubota.co.th/en/?p=22448 (cross-check)

## 1. Specifications
| Item | Value | Tag |
|---|---|---|
| Type | horizontal, 4-stroke, 1 cylinder, water-cooled, direct injection (buồng đốt phun trực tiếp) | [V] Y-VN, Y-IN |
| Bore × stroke | 92 × 96 mm | [V] Y-IN, LEC |
| Displacement | 0.638 L | [V] Y-IN; check [C]: π/4·9.2²·9.6 = 638.2 cm³ |
| Compression ratio | 17.7 (Y-IN prints "17.7/16.3" without saying what the 2nd value is) → use **ε = 17.7** | [V] Y-IN |
| Rated continuous power | 7.7 kW (10.5 PS) at 2400 rpm | [V] Y-IN, Y-VN |
| Max power | 8.8 kW (12.0 PS) at 2400 rpm | [V] Y-IN, Y-PH |
| Max torque | 4.42 kgf·m at 1800 rpm = 43.3 N·m | [V] Y-VN; [C] 4.42×9.807 |
| Torque at rated point | 7700 / (2400·2π/60) = 30.6 N·m | [C] |
| Injection pump | Bosch type (in-line plunger jerk pump, bơm cao áp piston–xi lanh) | [V] Y-VN |
| Injection pressure (nozzle opening) | 19.6 MPa = **200 kgf/cm²** ≈ 196 bar | [V] Y-IN, Y-VN, Y-PH |
| Injection timing (static, FID) | **17° BTDC** | [V] Y-IN |
| Fuel consumption | 169 g/hp·h (Y-VN unit; I assume metric hp = PS) → 169/0.7355 = **230 g/kWh** | [V] Y-VN, [C] |
| Cooling | water, radiator (két nước) on TF-M/N; older TF versions used hopper/condenser cooling | [V] Y-VN (radiator); [E] hopper |
| Starting | hand crank (khởi động bằng tay quay) + decompression lever | [V] Y-VN (hand start); [E] decompression lever (standard on hand-start singles) |
| Dry weight | about 108 kg (TF120N) | [V] Y-IN |
Cross-check with the Kubota ZT140Plus (97×96 mm, 709 cc, horizontal, water-cooled DI): ε 18.0; 10.3 kW at 2400 rpm; 49 N·m at 1600 rpm; 240 g/kWh; hand crank [V] Kubota sibling.
Kubota RT80M (84×84 mm), same source family: ε **23:1**, 270 g/kWh [V] https://www.siamkubota.co.th/en/?p=22347. This indirect-injection-class ratio is useful for contrast.

Derived timing at 2400 rpm (useful for animation pacing):
- 2400/60 = 40 rev/s; one 4-stroke cycle = 720° = 2 rev = **50 ms**; **20 power strokes per second**. [C]
- 2400·360/60000 = **14.4° of crank per ms**. [C]
- Mean piston speed = 2·0.096 m·40 = 7.68 m/s. [C]

## 2. Valve timing (no published TF120 data) [E: typical small naturally aspirated DI diesel]
- Intake opens about 15–20° BTDC; intake closes about 40–45° ABDC (≈240° total). [E]
- Exhaust opens about 45° BBDC; exhaust closes about 15° ATDC (≈240°). Overlap is about 30–35° around TDC. [E]
- For a textbook animation, ideal 180° strokes are fine. If you show overlap, show both valves slightly open at TDC between exhaust and intake.

## 3. Compression physics [C] (polytropic, n = 1.35, T₁ = 30 °C = 303.15 K, p₁ = 1 bar)
- T₂ = T₁·ε^(n−1) = 303.15 · 17.7^0.35 = 303.15 · 2.734 = **829 K ≈ 556 °C**. [C]
- p₂ = p₁·ε^n = 17.7^1.35 = **48.4 bar** (≈ 49 kgf/cm²). [C]
- (With ε = 16.3: 805 K ≈ 532 °C, 43.3 bar.) [C]
- Diesel autoignition temperature is **210 °C** (fuel oil No.2: 256 °C). Gasoline is 246–280 °C. [V] https://www.engineeringtoolbox.com/fuels-ignition-temperatures-d_171.html
  → The air at the end of compression (≈556 °C) is about 2.6× hotter (in °C) than diesel's autoignition temperature. Fuel sprayed into it ignites by itself, so the engine **needs no spark plug**. [C]
- Gasoline engine, ε ≈ 9.5 (it compresses a fuel–air mixture, not pure air): T₂ = 303.15·9.5^0.35 = 667 K ≈ 393 °C and p₂ = 20.9 bar. [C]
  Honest caveat: this crude figure is also above the autoignition temperatures in the table. Those were measured at 1 atm over a long time. What matters in an engine is the ignition *delay*.
  Gasoline (high octane) is made to resist self-ignition for the few ms available, so a spark plug sets the moment of ignition. If it self-ignites anyway, that is knock, which is a fault.
  Diesel (high cetane) is made to ignite quickly. That is why ε must be about 15–23 for diesel [V] https://en.wikipedia.org/wiki/Diesel_engine, compared with about 7–11 for gasoline [V] same page/search consensus; [E] 9–10 typical.
  Suggested on-screen line: "Diesel: nén ~49 bar → không khí ~550 °C > 210 °C → tự cháy."

## 4. Combustion
- Ignition delay = time from start of injection to start of combustion. Typical value at this size and speed is about **1 ms** [E] (0.5–2 ms range [E]).
  At 2400 rpm that is ≈ **14° of crank** [C: 1 ms × 14.4°/ms]. Injection starts at 17° BTDC, so burning starts about 3° BTDC and the pressure peak comes about 5–10° ATDC [E].
  In ms the delay shrinks slightly with rpm, but in crank degrees it grows almost linearly with speed [V] https://fr.slideshare.net/tigersk/ci-engine.
- Peak cylinder pressure, naturally aspirated small DI: about **60–80 bar** [E] (≈1.3–1.7× the 48 bar compression pressure). I found no published TF120 figure.
- Diesel knock ("tiếng gõ máy dầu"): fuel injected during the delay vaporises and mixes, then ignites all at once. That gives a sudden pressure rise above the piston and the characteristic knocking sound [V] https://en.wikipedia.org/wiki/Diesel_engine.
  A longer delay means more pre-mixed fuel, a harder rise and louder knock. A higher-cetane fuel shortens the delay [V] slideshare above.
- Fuel per injection at rated power [C]: 169 g/hp·h × 10.5 hp = 1775 g/h; there are 1200 injections/min = 72 000/h → **≈ 24.6 mg ≈ 29 mm³ per stroke** (ρ 0.84 g/cm³ [E]). That is roughly one small water droplet.

## 5. Fuel-injection system (jerk pump + nozzle)
- Path: fuel tank → filter → **bơm cao áp** (plunger in barrel, driven by a camshaft lobe; 1 stroke per 2 crank revolutions) → **delivery valve** → high-pressure steel pipe → **vòi phun** → cylinder. [V] https://savree.com/en/encyclopedia/helix-fuel-injection-pump
- Helix metering: the plunger has a slanted groove (helix, rãnh xoắn) and turns only a few degrees. The **control rack** (thanh răng) rotates it through a pinion or quadrant [V] Wikipedia (Diesel engine) + savree.
  Pressure delivery starts when the plunger top closes the spill (inlet) port. It ends when the helix edge uncovers the spill port, because fuel then escapes down the vertical slot.
  Rotating the plunger changes the **effective stroke** and therefore the fuel quantity. In the "stop" position the vertical slot lines up with the port, so no fuel is delivered. [V] savree; [E] wording
- Delivery valve: a spring-loaded check valve on top of the barrel. Pump pressure opens it. At end of delivery its retraction collar drops the pipe pressure fast, so the nozzle snaps shut without dribbling or after-injection [V] https://patents.google.com/patent/US4439116A/en (delivery-valve collar).
- Nozzle (vòi phun): a **spring-loaded needle valve**. Fuel pressure acts on the needle's pressure shoulder. When the force exceeds the spring preload (set to **200 kgf/cm²** on the TF120 [V] Y-IN), the needle lifts and fuel sprays. When pressure drops, the spring closes it [V] savree ("spring loaded needle valve").
  Needle lift is about 0.2–0.3 mm [E].
- Spray: DI engines use multi-hole orifice nozzles; IDI engines use pintle nozzles [V] https://en.wikipedia.org/wiki/Diesel_engine.
  Assumed for a small mechanical DI single cylinder like this one: **4 holes × ≈0.25–0.30 mm**, cone angle ≈150° [E]. Modern engines use 4–9 holes and finer holes of about 0.1 mm [V/E] https://www.intechopen.com/chapters/81548.
  Show the jets aimed into a toroidal bowl (ω-shaped cavity) in the piston crown [E: standard DI layout].

## 6. Power control: no throttle (không có bướm ga)
- Diesel torque "is regulated solely by controlling the amount of injected fuel" [V] https://en.wikipedia.org/wiki/Diesel_engine. Air intake is unthrottled; the full cylinder of air enters every cycle.
- Throttle lever (cần ga) → mechanical centrifugal governor (rotating flyweights balanced by a spring) → moves the control rack, which rotates the plunger and changes fuel per stroke [V] Wikipedia (governor = "weights rotating at engine speed" + springs/lever).
- Lean mixture: diesel runs at overall air–fuel ratios far leaner than stoichiometric [V] Wikipedia.
  Full load [C]: air per cycle ≈ 0.638 L × 1.164 g/L (air at 30 °C, ρ = p/RT) × 0.85 volumetric efficiency [E] = 0.63 g. AFR = 0.63 g / 0.0246 g ≈ **26:1 → λ ≈ 1.8** (stoichiometric 14.5:1 [E]).
  At idle λ can exceed 5 [E]. A gasoline engine stays near λ = 1 (14.7:1) and controls load with the throttle [E].

## 7. Efficiency
- TF120 brake efficiency at 230 g/kWh with LHV 42.8 MJ/kg [E]: η = 3600 / (0.230 × 42 800) ≈ **36–37%** [C].
- Diesel: up to 43% (cars), 45% (trucks), 55% (large 2-stroke marine) [V] https://en.wikipedia.org/wiki/Diesel_engine.
- Gasoline road cars: about 20–40% in practice [V] https://www.wikiwand.com/en/Engine_efficiency. Typical pair cited: about 42% diesel vs 25–30% gasoline [V/E] (patent background text, USPTO 10941362).
- Simple on-screen comparison: **diesel ~35–45% vs xăng ~25–30%** [E, consistent with the sources above].

## 8. Verified facts for on-screen text
1. Rudolf Diesel was born 18 March 1858 in Paris [V] https://en.wikipedia.org/wiki/Rudolf_Diesel
2. Patent DRP 67207 was granted in 1892 and published **23 Feb 1893** [V] same page; https://www.dpma.de/fileadmin/user_upload/Dokumente/Entdecken/Postergalerie/08_dieselmotor.pdf
3. The first successful engine, "Motor 250/400", was officially tested in **1897** at Maschinenfabrik Augsburg (now MAN). It had 1 vertical cylinder, 4 strokes, 13.1 kW (~18 hp), and **26.2 %** effective efficiency [V] https://en.wikipedia.org/wiki/Diesel_engine.
   The Rudolf Diesel article says "25 horsepower", which conflicts with this; use 26.2 % and avoid quoting hp.
4. Steam engines of that era managed only about 10 % [V] Wikipedia Rudolf Diesel.
5. Diesel disappeared from the steamer SS Dresden on 29 Sep 1913; his death is unsolved [V] Wikipedia Rudolf Diesel.
6. Engine-specific facts: "Kim phun mở ở 200 kg/cm²" [V]; "~29 mm³ dầu mỗi lần phun" [C]; "20 lần nổ mỗi giây ở 2400 v/ph" [C].

## Uncertainties
- ε: use 17.7 as published. I could not interpret Yanmar's second value (16.3).
- "169 g/hp·h" could mean imperial hp. In that case: 169/0.7457 = 227 g/kWh, a negligible difference.
- Valve timing, needle lift, hole count and size, peak pressure and ignition delay are all [E]. Present them as "điển hình" (typical).
