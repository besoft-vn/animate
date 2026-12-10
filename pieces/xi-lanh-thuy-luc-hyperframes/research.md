# Research: Xi lanh khí nén – thuỷ lực (nghề cơ điện tử), ~60 s vertical, anchored on a 20 t excavator
Tags: [V] verified, source URL given · [C] computed, calculation shown · [E] typical value or estimate, not specific to this machine.
Decimal comma goes on screen (VN): 422 kN → "422 kN", 37,3 MPa, 0,97 m³.

## 0. Reference machine: Komatsu PC200-8M0 ("máy xúc PC200", "máy cuốc 20 tấn")
Why this one: the PC200 family (-6/-7/-8) is the 20 t excavator Vietnamese operators know best. It is sold new and imported used in large numbers [E].
The official Komatsu catalogue also prints the **bore × stroke × rod of every cylinder**, which is rare. -8 and -8M0 share the same hydraulics; -8M0 is the current market version.
Sources:
- KB = Komatsu catalogue PC200-8M0 / PC200LC-8M0 (English, dealer copy): https://s3.amazonaws.com/webklat/wp-content/uploads/2016/09/05224021/Cat%C3%A1logo-PC200-8M0-PC200LC-8M0-ingl%C3%A9s-digital.pdf (spec page 19 + dimension table; read with pdftotext)
- KAU = Komatsu Australia, PC200LC-8M0 page: https://www.komatsu.com/en-au/products/equipment/excavators/crawler-excavators/pc200lc-8m0
- Cylinder cross-check (aftermarket seal kit, boom 85 × 120 mm): https://hwpartstore.com/products/komatsu-pc200lc-8-excavator-boom-cylinder-seal-kit

| Item | Value | Tag |
|---|---|---|
| Operating weight | 19 800–20 500 kg (PC200-8M0); 20 700–21 700 kg (LC). KAU lists 21 960 kg for one LC configuration | [V] KB, KAU |
| Engine | Komatsu SAA6D107E-1, 6 cylinders, 107 × 124 mm, 6,69 L, turbo diesel | [V] KB |
| Engine power | 103 kW (138 hp) net at 2 000 rpm; 110 kW gross | [V] KB |
| Bucket capacity | 0,50–1,20 m³ range; 0,80 m³ in the weight spec; KAU standard bucket 0,97 m³ | [V] KB, KAU |
| Main pump | variable-displacement piston pump (2 pumps, independent control), closed-center load-sensing ("HydrauMind") | [V] KB |
| Max pump flow | **439 L/min** (≈ 7,3 L/s) | [V] KB, KAU |
| Relief valve: implement circuits (boom/arm/bucket) | **37,3 MPa = 380 kgf/cm² ≈ 373 bar** | [V] KB, KAU |
| Relief valve: travel / swing / pilot | 37,3 / 28,9 / **3,2 MPa (33 kgf/cm²)** | [V] KB |
| Normal vs "Power Max" pressure | 34,3 MPa (350 kgf/cm²) normal, 37,3 MPa with the one-touch Power Max button (lasts 8,5 s, +7–8 % force). The 8,5 s and +7/8 % are [V] KB. The 34,3 MPa normal value appears in Komatsu pump test pairs "37,3 / 34,3 MPa {380}/{350}" (https://www.scribd.com/document/386403545/Komatsu-Piston-Pump-Test-Method), but I did not see a clean spec sheet line for it | [E] |
| Max bucket digging force (ISO 6015, 2,925 m arm) | 138 kN normal → **149 kN (15,2 t) with Power Max** | [V] KB, KAU (15 200 kgf) |
| Max arm crowd force (ISO 6015, 2,925 m arm) | 101 kN → **108 kN (11,0 t)** Power Max | [V] KB |
| Same, short 1,84 m arm | bucket 177 kN (18,0 t), arm 145 kN (14,8 t), Power Max | [V] KB |
| Swing speed | 12,4 rpm | [V] KB |
| Travel speed | 3,0 / 4,1 / 5,5 km/h | [V] KB |
| Hydraulic tank | 135 L | [V] KB |
| Drawbar pull | 178 kN (18 200 kg) | [V] KB |

**Cylinders (number – bore × stroke × rod), [V] KB:**
| Cylinder | Count | Bore | Stroke | Rod |
|---|---|---|---|---|
| Boom (xi lanh cần / "ben cần") | **2** | 120 mm | 1 334 mm | 85 mm |
| Arm (xi lanh tay gầu / "ben tay") | 1 | 135 mm | 1 490 mm | 95 mm |
| Bucket (xi lanh gầu / "ben gầu"), 2,93 m or 2,41 m arm | 1 | 115 mm | 1 120 mm | 80 mm |
| Bucket, 1,84 m arm | 1 | 125 mm | 1 110 mm | 85 mm |
→ **4 linear work cylinders** (2 boom + 1 arm + 1 bucket) [V]. Plus hydraulic motors: 2 travel (axial piston) + 1 swing [V] KB. Track adjusters are grease cylinders, not part of the work circuit [E].
Note: VN workshop slang calls a hydraulic cylinder "ben" / "ty ben" (from French *vérin*?) — "xi lanh thuỷ lực" is the textbook term [E]. Use the textbook term on screen.

Cross-check, same class: Kobelco SK210 main relief 34,3 MPa, power boost 37,8 MPa [V] https://www.kobelco.com.au/wp-content/uploads/2021/06/20201123040935HI_8P_SK210_260_300_350LC_HW_ANZ_all-web.pdf (search extract). So "≈ 34–38 MPa" is the class norm.

## 1. F = p × A on the real cylinders [C]
A_cap = π/4·D²; A_rod-side (annulus) = π/4·(D² − d²). 1 MPa × 1 cm² = 100 N. 1 tf = 9,807 kN.

| Cylinder | A_cap | A_annulus | Extend force @37,3 MPa | Retract @37,3 MPa | @34,3 MPa extend / retract |
|---|---|---|---|---|---|
| Boom 120/85 | 113,1 cm² | 56,4 cm² (50 %) | **422 kN ≈ 43,0 tf** | 210 kN ≈ 21,4 tf | 388 kN (39,6 tf) / 193 kN |
| Arm 135/95 | 143,1 cm² | 72,3 cm² (50 %) | 534 kN ≈ 54,4 tf | 270 kN ≈ 27,5 tf | 491 kN (50,1 tf) / 248 kN |
| Bucket 115/80 | 103,9 cm² | 53,6 cm² (52 %) | 387 kN ≈ 39,5 tf | 200 kN ≈ 20,4 tf | 356 kN (36,3 tf) / 184 kN |

Worked example for the screen (boom): 37,3 MPa = 37,3 N/mm². A = π/4·120² = 11 310 mm². F = 37,3 × 11 310 = 421 900 N ≈ **422 kN ≈ 43 tấn lực** per cylinder. Both boom cylinders together give 844 kN ≈ **86 tf**. [C]
- **Hero number suggestion:** "≈ 43 tấn" (one boom cylinder, size of a fist-to-forearm bore, 12 cm). A 20 t machine pushes with 2× its own weight from one cylinder.
- Extend vs retract: the rod takes up half the piston face (85² / 120² = 0,50), so **retract force ≈ ½ extend force** and, at equal flow, **retract speed ≈ 2× extend speed** [C]. The design puts the push (lifting the boom, curling the bucket) on the cap side.
- Why the bucket only digs with 149 kN when its cylinder pushes 387 kN: the bucket linkage and the long tooth radius trade force for travel. The cylinder moves ~1,1 m while the tooth tip sweeps a much longer arc [C ratio 149/387 ≈ 0,39; E explanation]. **Do not put the cylinder force and the bucket digging force side by side without saying this.** Safer on screen: show the cylinder force only, and use the 15,2 t bucket force in the last scene.

### Pascal's multiplier (small piston → big piston) [C/E]
- Pascal: pressure applied to a confined liquid is transmitted equally everywhere, so F₂/F₁ = A₂/A₁.
- Bottle jack style example: hand pump plunger Ø 20 mm vs ram Ø 120 mm → area ratio (120/20)² = **36×** [C]. Push 10 kgf → lifts 360 kgf (plus the lever on the handle, typically ×10–20, so a 20 t jack needs only ~30–50 kgf at the handle) [E].
- Price of the multiplication: volume is conserved, so the small piston must travel 36× further (36 strokes of 10 mm to raise the ram 10 mm) [C]. That is a good 1-second visual: tiny piston bobbing many times, big piston rising slowly.
- On the excavator the "small piston" is the pump: 9 pistons in a rotating block (axial piston pump) [E: typical 7–9], driven at 2 000 rpm.

## 2. Anatomy of a double-acting cylinder (xi lanh tác động kép)
Parts, from outside in [E, standard textbook / vocational curriculum]:
1. **Vỏ xi lanh (barrel)**: honed steel tube, inside finish Ra ≈ 0,2–0,4 µm [E].
2. **Nắp đáy / đầu cán (cap end)** with the clevis or pin eye; **port A** (cửa A, cap side).
3. **Piston** with **piston seals** (phớt piston) + **wear ring** (vòng dẫn hướng); it splits the barrel into 2 chambers.
4. **Cần piston (rod)**: chrome-plated steel; chrome layer ≈ 20–30 µm [E].
5. **Nắp đầu / đầu dẫn hướng (gland / rod head)** with **rod seal**, **wiper (phớt chắn bụi)**, bushing; **port B** (cửa B, rod side).
6. Hydraulic oil (dầu thuỷ lực ISO VG 46 is typical for excavators in hot climates [E]).
Excavator boom cylinders usually also have **cushioning** at the stroke ends (a spear/collar choking the outlet so the piston does not slam) [E].

Working (double acting): oil into A + B to tank → extend. Oil into B + A to tank → retract. Both blocked → hold.

### Directional control valve (van phân phối 4/3, con trượt)
- 4 ports: **P** (from pump), **T** (to tank), **A**, **B**. 3 positions [E standard ISO 1219 symbol].
- Left position: P→A, B→T → **extend (nâng cần)**. Centre: A and B blocked → **hold (giữ)**. Right position: P→B, A→T → **retract (hạ cần)**.
- Centre type on excavators: **closed centre** for the PC200 (load-sensing, pump destrokes when spools centred) [V] KB "closed-center system". Simple trainer circuits use open-centre or tandem centre (P→T in neutral so the pump idles); both fine for a schematic. Show the simplest: centre position blocks A and B.
- Spool shifted by **pilot pressure** (áp suất điều khiển) from the joystick: the joystick is a small pressure-reducing valve. Tilt more → more pilot pressure (up to the 3,2 MPa pilot supply [V] KB) → spool moves further → more flow → faster cylinder (proportional control) [E mechanism; V pilot value].
- **Load holding**: there is also a check valve, plus on newer machines a boom holding valve / anti-drift valve on the boom circuit. Keep it out of the video [E].

### The rest of the circuit, added one at a time
- **Pump (bơm piston)**: engine-driven, 439 L/min max [V]. A pump makes **flow**, not pressure; pressure rises only as the load resists [E, standard teaching point].
- **Tank (thùng dầu)**: 135 L [V] KB; return line through filter and oil cooler [E].
- **Relief valve (van an toàn)**: opens at 37,3 MPa [V] and dumps oil to tank, so a stalled bucket does not burst a hose. That sets the max force above.
- Lines: hoses rated ~4× working pressure burst safety factor (SAE J517/ISO 18752) [E].

### Typical speeds [C/E]
- Boom raise, both pumps merged: Q = 439 L/min = 7,32 L/s; area of 2 boom cylinders = 2 × 113,1 cm² = 226 cm² → v = 7,32 / 2,26 dm² = 3,2 dm/s ≈ **0,32 m/s**; full stroke 1,334 m in **≈ 4,1 s** [C, upper bound: real flow is split with other functions and lowered by engine mode]. One pump only: 0,16 m/s, 8,2 s [C].
- Oil swallowed by a full boom raise: 2 × 113,1 cm² × 133,4 cm = **30,2 L** [C] (about 22 % of the 135 L tank).
- Typical digging cycle of a 20 t excavator: dig → swing 90° → dump → return ≈ **15–20 s** [E].
- Mobile hydraulic cylinders generally ≈ 0,1–0,5 m/s; pneumatic cylinders ≈ 0,1–1,5 m/s, special up to ~3 m/s [E].

## 3. Pneumatic vs hydraulic
| | Khí nén (pneumatic) | Thuỷ lực (hydraulic) |
|---|---|---|
| Working pressure | **6 bar = 0,6 MPa** typical factory air (cylinders rated to 10–12 bar) | 200–350 bar; PC200 **373 bar (37,3 MPa)** |
| Medium | air: very compressible | oil: almost incompressible |
| Bulk modulus | isothermal K = p_abs: 0,1 MPa at 1 atm; ≈ 0,7 MPa at 6 bar gauge (adiabatic 1,4×) | **1,4–2,1 GPa** mineral oil (use 1,5 GPa) |
| Squeeze at working pressure | 1 → 7 bar abs: volume falls to **1/7 (−86 %)** | 34,3 MPa / 1 500 MPa = **−2,3 %** |
| Speed | fast, ~0,1–1,5 m/s | slower, ~0,1–0,5 m/s |
| Holds a position under load? | poorly: springy, drifts/bounces | yes, stiff and precise |
| Return line | exhaust to atmosphere | back to tank |
| Uses | factory grippers & pick-and-place, bus doors, nail guns, packing lines, air brakes on trucks | excavators, presses, dump-truck tipping, forklifts, car brake lines, jacks |
Sources: Festo DSBC-100 datasheet, 100 mm bore, theoretical force at 0,6 MPa: **4 712 N advance, 4 418 N return**; operating range 0,04–1,2 MPa [V] https://ftp.festo.com/public/pneumatic/SOFTWARE_SERVICE/DataSheet/EN_GB/8165649.pdf
Oil bulk modulus 1,4–2,1 GPa [V] https://core.ac.uk/download/357363813.pdf (search extract). Air K = p (isothermal ideal gas) [C/physics]. Speeds [E].

### Same bore, two pressures [C]
- 100 mm bore: 6 bar → π/4·0,1² × 0,6 MPa = **4,71 kN (≈ 0,48 tf)** (matches Festo [V]); 343 bar → **269 kN (≈ 27,5 tf)**; ratio 343/6 = **57×**.
- Boom bore 120 mm: 6 bar → **6,79 kN (0,69 tf)**; 373 bar → **422 kN (43 tf)**; ratio **62×** [C]. Same tube, same size → "0,7 tấn vs 43 tấn" reads in 1 s.
- Stiffness ratio at 6 bar: 1 500 MPa / 0,7 MPa ≈ **2 000×** stiffer [C].
- Suggested 1-second visual: two identical syringes/cylinders, a weight dropped on each. Air column visibly shortens and bounces; oil column does not move (–2 % is invisible at screen scale → show "≈ 0").

## 4. Fault / warning beat
**Option A, seal leak → boom drifts down (best fit to the story):**
- Worn piston seal lets oil pass from cap side to rod side inside the cylinder (internal leak). Rod seal wear gives an external leak (oil on the rod, dust sticks). The loaded boom sinks slowly with the joystick in neutral ("tụt ben", "cần tự hạ") [E: standard troubleshooting].
- Komatsu shop manual has a "hydraulic drift of work equipment" test: rated load in bucket, engine stopped, measure how far the cylinder rod retracts over time; to find whether cylinder or valve leaks, raise lever is held to the RAISE position [V procedure, extract] https://Manualslib.com/manual/1665308/Komatsu-Pc200-8m0.html?page=404 . I did not find the PC200 limit value; a sister model table gives a normal internal leakage of **15 cc/min** [V] https://manualslib.com/manual/1626257/Komatsu-Pc130-8.html?page=764 (search extract). Do not show a drift number.
**Option B, pinhole leak → injection injury (strong safety message for vocational viewers):**
- Fluid from a pinhole at high pressure penetrates skin; the wound looks like a small puncture but is a surgical emergency. Amputation rates reported **up to 50–80 %** with solvents (MSD/Merck) and **20–40 %** with hydraulic fluid/grease (case-series figures, rough) [V] https://www.msdmanuals.com/professional/special-subjects/occupational-and-environmental-medicine/high-pressure-injection-injuries ; https://mdedge.com/content/case-report-high-pressure-injection-hand-injury
- **Never feel for a leak with your hand; use cardboard or wood** [V] https://www.thesafetymag.com/ca/topics/safety-and-ppe/minings-latest-safety-concern-fluid-injection-injuries/183789 ("never check for it with their hands"); cardboard method [E, standard OEM manual instruction].
- Risk of amputation rises with treatment delay ≥ 6 h [V] https://www.healthlinkbc.ca/healthwise/high-pressure-injection-wounds
- On screen: "Rò rỉ nhỏ ≠ an toàn" / "Không dò rỉ bằng tay". Treat blood/wound visuals with care; a stylised hose + cardboard + red X on the hand is enough.
**Option C, air in the oil → spongy, jerky movement:** just **1 % entrained air** can drop oil's bulk modulus to as low as **25 %** of normal [V] https://www.hydraulicspneumatics.com/hydraulic-fluids/what-bulk-modulus-and-when-it-important (search extract). Ties nicely to the pneumatic comparison, but it is a second idea about compressibility; use only if scene 4 is Pascal not pneumatic.
Recommendation: Option A as a short beat folded into the final scene, or skip a fault beat entirely; ~60 s is tight. If you include one, A is the most visual (the boom sinking, the seal glowing red).

## 5. Storyboard (7 scenes, ≈ 60 s)
Topic line above titles: **"XI LANH THUỶ LỰC"** (or "THUỶ LỰC – KHÍ NÉN"). Colour code: amber/gold = high-pressure oil, dark brown/olive = return oil to tank, light blue = air, red arrow = force, steel grey = metal.

| # | t | Title (≤ 28) | Subtitle (≤ 36) | Hero number | New part | Visual |
|---|---|---|---|---|---|---|
| 1 | 0–7 s | Máy xúc 20 tấn nhấc gì? | Nâng cả gầu đất nặng gần 2 tấn | **≈ 1,7 t** in bucket [C: 0,97 m³ × 1,8 t/m³] | the excavator (outside) | PC200-style side view, real speed, boom raises a full bucket. Real proportions: boom 5,7 m, arm 2,925 m [V] KB; transport length ≈ 9,4 m [E], cylinders visible on the boom |
| 2 | 7–14 s | Bí mật: xi lanh cần | Ống thép Ø12 cm đẩy cả cần lên | **Ø 120 mm** | boom cylinder only (rest dims to 35 %) | camera zooms to the 2 boom cylinders, rod sliding out 1,334 m stroke |
| 3 | 14–23 s | Dầu ép lên mặt piston | Lực = áp suất × diện tích | **422 kN ≈ 43 tấn** | cutaway: barrel, piston, rod, port A | amber oil fills cap side, red arrow grows; small text "373 bar × 113 cm²". Show oil leaving port B (rod side) to hint double-acting |
| 4 | 23–31 s | Khí nén hay dầu? | Khí bị nén, dầu gần như không | **6 bar → 0,7 t / 373 bar → 43 t** (one hero: "62×") | comparison only | two identical cylinders side by side, same frame, held 2 s: air column squashes & bounces, oil column stays put; force arrows 1× vs 62×. Alternative: Pascal small/big piston "36×" |
| 5 | 31–40 s | Cần điều khiển → van | Đẩy, giữ, rút: một con trượt | **3 vị trí** (or pilot 3,2 MPa) | 4/3 spool valve + joystick | joystick tilts → pilot pressure → spool slides: P→A extend, centre hold (boom freezes mid-air), P→B retract |
| 6 | 40–50 s | Bơm, thùng dầu, van an toàn | Bơm 439 lít/phút cho 4 xi lanh | **439 L/min** | pump + tank + relief, then the whole machine | add pump (piston block spinning), tank, relief; then pull back: all 4 cylinders (2 boom, arm, bucket) moving in sync during a dig, oil colours flowing in hoses |
| 7 | 50–60 s | Kết quả: gầu xúc 15 tấn lực | Dầu biến 103 kW thành lực đào | **149 kN ≈ 15,2 t** | none (outside, real speed) | full digging cycle: dig → lift → swing → dump, ~15–20 s compressed; end card "Xi lanh thuỷ lực: biến áp suất dầu thành lực đẩy thẳng" |
Optional fault beat (replace part of 7 or add 5 s): "Phớt mòn → cần tự tụt" + "Không dò rỉ dầu bằng tay".

Notes for the build:
- One hero per scene; scene 4 hero should be the ratio ("62×"), the two forces as labels at most.
- Scene 3: label only 2–3 parts (piston, cần piston, cửa dầu). Seals, wiper, gland, cushioning: leave out.
- Scene 6 is the "whole system in sync" moment the channel wants; keep it at least 4 s with all cylinders moving.
- Keep cylinder proportions real: boom cylinder retracted length ≈ stroke + ~0,5 m (≈ 1,9 m), bore 120 mm → L/D ≈ 16 [E]; rod 85 mm is visibly thick (71 % of bore).
- Leave out: load sensing, pressure compensators, regeneration valve, boom holding valve, pump regulator, swing/travel motors' internals, ISO symbol drawings (one simple 4/3 picture is enough), bucket linkage leverage maths.

## 6. Summary of key numbers
| Number | Value | Tag |
|---|---|---|
| Implement relief pressure | 37,3 MPa = 380 kgf/cm² ≈ 373 bar | [V] KB |
| Normal pressure (no Power Max) | 34,3 MPa | [E] |
| Pump max flow | 439 L/min | [V] |
| Engine | 103 kW net @ 2 000 rpm | [V] |
| Operating weight | ≈ 20 t (19,8–21,7 t) | [V] |
| Boom cylinders | 2 × Ø120 × 1 334 × rod 85 mm | [V] |
| Arm cylinder | Ø135 × 1 490 × rod 95 mm | [V] |
| Bucket cylinder | Ø115 × 1 120 × rod 80 mm | [V] |
| One boom cylinder force, extend | 422 kN ≈ 43 tf (388 kN at 34,3 MPa) | [C] |
| Retract/extend force ratio | ≈ 0,50 | [C] |
| Bucket digging / arm crowd force | 149 kN (15,2 t) / 108 kN (11,0 t), ISO, Power Max | [V] |
| Same 120 mm bore at 6 bar | 6,8 kN ≈ 0,7 tf → hydraulic 62× more | [C] |
| 100 mm bore 6 bar vs 343 bar | 4,71 kN vs 269 kN (57×) | [V]/[C] |
| Oil vs air stiffness | 1,5 GPa vs ≈ 0,7 MPa → ≈ 2 000× | [V]/[C] |
| Oil squeeze at 34,3 MPa | −2,3 % | [C] |
| Boom full raise | ≈ 4 s at 0,32 m/s (upper-bound speed) | [C] |
| Pilot pressure | 3,2 MPa | [V] |

## 7. Uncertainties
1. The 34,3 MPa "normal" pressure is inferred from Komatsu pump-test values, not printed on the spec sheet. **Use 37,3 MPa (verified) for the hero force** and call it "áp suất tối đa".
2. Cylinder forces are theoretical (no friction or back-pressure); real force is a few % lower. Say "≈".
3. Bucket digging force (149 kN) is far below the bucket cylinder force (387 kN) because of the linkage leverage. Don't compare them on screen without explaining it.
4. Boom speed 0,32 m/s assumes all 439 L/min go to the boom; real raise times are longer, ≈ 3–5 s [E].
5. Pneumatic/hydraulic speeds, hose safety factor, seal details, digging cycle time and hand-jack lever ratio are typical values [E].
6. Injection-injury amputation rates come from small case series; quote them only as "có thể phải cắt cụt", without a percentage.
7. PC200-8 (older) vs PC200-8M0: same cylinders and pressures per the catalogue tables and search extracts. PC200-10 data was not checked.
