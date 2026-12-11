# Research: sáu xi lanh của động cơ đầu kéo chuyển động cùng nhau (~66 s, 9:16, no narration)
Tags: [V] verified, source URL given · [C] computed, calculation shown (scripts in §10) · [E] estimate / typical, not published for this engine.
Builds on `pieces/dong-co-dau-keo-hyperframes/research.md` (called **DK** below). Reference engine, numbers and sources are the same:
**Cummins ISX15/X15, inline 6, 137 × 169 mm, 14,9 L, CR 18,9, 450 hp = 336 kW @ 1800 rpm, 2237 N·m @ 1000 rpm, firing order 1-5-3-6-2-4, cruise ≈1400 rpm, dry mass 1344 kg** (all tagged and sourced in DK §1–2).
Do not repeat what DK covers (turbo, intercooler, common-rail pressure, engine brake). This piece is only about the **motion**: pistons, rods, crankshaft, camshaft, valves.

**Overlap with the earlier video:** DK scene 3 already showed "6 xi lanh nổ lần lượt, 1-5-3-6-2-4, cách nhau 120°" (slowed ×40 → real speed, "≈70 lần nổ/giây").
This video must go deeper (crank geometry, pairs, phase colours, power-stroke overlap, camshaft), not replay that scene. See the hero-number note in §9.

**Correction to the brief:** 1400 rpm is **23,3 crankshaft rev/s**, not 11,7. 11,7 rev/s is the **camshaft** speed (= 1400/120), which is also the number of complete 4-stroke cycles per cylinder per second. [C]

New sources used here:
- IPD = IPD Tech Bulletin IPDTB-0025, "Reusability of Cummins ISX & QSX Connecting Rods" (Feb 2011), https://www.ipdparts.com/wp-content/uploads/2024/09/IPDTB0025-0211-Final.pdf
- WIKI-I6 = https://en.wikipedia.org/wiki/Straight-six_engine
- WIKI-BAL = https://en.wikipedia.org/wiki/Engine_balance
- WIKI-ISX = https://en.wikipedia.org/wiki/Cummins_ISX
- IFIXIT = https://www.ifixit.com/Guide/Cummins+X15+Engine+Component+Inspection+and+Teardown+Insights/211570
- JAKE = Jacobs Intebrake for X15 sell sheet, https://www.cummins.com/sites/default/files/jvs/2021-11/Intebrake_X15_Sell_Sheet_32586_Rev_E.pdf
- NREL-ISX = Cummins/Westport, "Development of the HPDI ultra-low-NOx natural gas engine" (ISX-based), NREL/SR-540-35911, 2004, https://www.afdc.energy.gov/pdfs/35911.pdf
- Parts listings (secondary, retail): crankshaft weight https://highwayandheavyparts.com/product/3691444-cummins-isx-crankshaft-assembly-new-4330732 ; flywheel https://www.heavytruckparts.net/item/Cummins/X15/Flywheel/1652479/1/760118 ; cam gear diameter (search extract of ISX15 camshaft-gear listings, OEM 3680522) https://heavytruckparts.net/search/Cummins/Isx15/Timing-Gears
- SAE flywheel housing table (secondary): https://static.pjpower.com/document_library/SAE-Housing-Flywheel-Specifications.pdf ; https://www.wpowerproducts.com/power-generation-resources/sae-housing-flywheel-sizing-guide/

---

## 1. Crankshaft geometry and piston motion

### 1a. Layout
| Item | Value | Tag |
|---|---|---|
| Crank throws | 6 throws (crankpins) in **3 planes 120° apart** | [V] WIKI-I6 ("crank throws arranged in three planes offset at 120°") |
| Mirror symmetry | front half and rear half mirror each other: **1 & 6 share a crankpin angle, 2 & 5 share one, 3 & 4 share one** | [V] WIKI-I6 ("front and rear groups of three cylinders moving in pairs"); [C] from firing order, see §2 |
| Throw angles (cylinder 1 at the front) | 1 & 6: 0° · 5 & 2: 120° behind · 3 & 4: 240° behind (i.e. they reach TDC 120° and 240° after cylinder 1) | [C] from firing order 1-5-3-6-2-4 |
| End view | seen along the shaft you see only **3 crankpin directions, like a "Y" / Mercedes star**, because each pair hides one pin behind the other | [C] |
| Main bearings | **7** (one between every pair of cylinders + both ends). Standard for large and diesel straight-sixes | [V] WIKI-I6 ("seven-bearing crankshafts are used for large and diesel engines"); ISX/X15 main bearing kits are sold as 7-shell sets [V-secondary, retail] https://highwayandheavyparts.com/product/5406110-cummins-isx-isx-15-std-main-bearing-kit-new-3800298/ |
| Counterweights | present (cast/forged on the crank webs). **Count for the X15 not found.** Heavy-duty I6 cranks commonly use 8 or 12 counterweights (12 = one on every web). Detroit DD15 uses 4 or 8 (same class of engine) | [E] for X15; DD15 figure from a Detroit service document (search extract) |
| What counterweights do in an I6 | the crank as a whole is already balanced (§4), so the counterweights are **not needed for overall balance**. They cancel each crankpin's rotating mass locally, to cut the bending of the long crank and the load on the main bearings | [E] standard engineering explanation |
| Torsional damper | long 7-bearing crank twists (torsional vibration). Large diesels carry a damper on the front nose (viscous damper on HD truck engines) | [V] WIKI-I6 on torsional flex of 7-bearing cranks; [E] damper type on X15 |
| Crankshaft mass | **≈147 kg (324 lb)**, replacement ISX crank | [V-secondary, vendor] parts listing above |
| Crankshaft length | ≈1,2–1,3 m including nose and flywheel flange | [E] (6 × bore pitch ≈1,0 m + nose + flange) |

### 1b. Bore, stroke, rod
| Item | Value | Tag |
|---|---|---|
| Bore × stroke | **137 × 169 mm** | [V] DK §1 (International X15 page, WIKI-ISX X15N row) |
| Crank radius r | **84,5 mm** (= stroke/2) | [C] |
| Connecting rod length (centre to centre) | **261,5 mm** (spec 261,45–261,55 mm, ISX & QSX rods) | [V] IPD (aftermarket rebuilder bulletin, not a Cummins document) |
| Rod ratio L/r | **3,09**; λ = r/L = 0,323 | [C] |
| Big-end bore / small-end bush ID | 98,80–98,84 mm / 63,55–63,57 mm (→ crankpin ≈93–95 mm after bearing shells [E]; piston pin ≈63,5 mm) | [V] IPD; [E] crankpin |
| Piston area | 147,4 cm² | [C] π/4·13,7² |

Note: DK's animation used ROD = 280 mm [E]. Use **261,5 mm** [V] in this piece.

### 1c. Piston kinematics (slider-crank, r = 84,5 mm, L = 261,5 mm) [C]
Position from TDC: x(θ) = r(1 − cos θ) + L(1 − √(1 − λ² sin² θ)). Velocity and acceleration are numeric derivatives (script `kin.py`, §10).

| rpm | crank rev/s | mean piston speed 2·S·n | peak piston speed | accel. at TDC r·ω²(1+λ) | accel. at BDC |
|---|---|---|---|---|---|
| 600 (idle) | 10,0 | 3,4 m/s | 5,6 m/s | 442 m/s² (45 g) | 234 m/s² (24 g) |
| 1000 | 16,7 | 5,6 m/s | 9,3 m/s | 1230 m/s² (125 g) | 650 m/s² (66 g) |
| **1400 (cruise)** | **23,3** | **7,9 m/s** | **13,0 m/s** | **2400 m/s² (245 g)** | 1270 m/s² (130 g) |
| 1800 (rated) | 30,0 | 10,1 m/s | 16,7 m/s | 3970 m/s² (405 g) | 2100 m/s² (215 g) |

- Peak speed is reached at **≈74° from TDC**, not at 90°. Peak/mean = 1,65. [C]
- Asymmetry: at 90° the piston is already 98,5 mm down (58 % of stroke); mid-stroke is reached at **81°**. The piston moves fast near TDC and lingers near BDC.
  Acceleration at TDC is 1,9× that at BDC. Draw it with the real formula, not a sine. [C]
- At 1400 rpm the piston reverses direction **47 times per second** (2 × 23,3) and goes from 0 to 47 km/h (13 m/s) in ≈1/9 of a crank turn (≈5 ms). [C]
- Time per stroke at 1400 rpm: 180° = **21,4 ms**; between firings 120° = **14,3 ms**. At 1800 rpm: 16,7 / 11,1 ms. [C]

---

## 2. Four-stroke phase table, order 1-5-3-6-2-4 [C]
Each cylinder's firing TDC (crank angle when its power stroke starts): **1: 0° · 5: 120° · 3: 240° · 6: 360° · 2: 480° · 4: 600°.**
(This matches DK's `FIRE = [0, 480, 240, 600, 120, 360]` for cylinders 1…6.)
Strokes (idealised 180° each): NỔ (power) 0–180 · XẢ (exhaust) 180–360 · NẠP (intake) 360–540 · NÉN (compression) 540–720, measured from that cylinder's firing TDC.
Cells show stroke and degrees already done in that stroke (script `phase.py`).

| θ crank | Cyl 1 | Cyl 2 | Cyl 3 | Cyl 4 | Cyl 5 | Cyl 6 |
|---|---|---|---|---|---|---|
| **0** (1 fires) | **NỔ 0°** | XẢ 60° | NẠP 120° | NỔ 120° | NÉN 60° | NẠP 0° (overlap TDC) |
| 60 | NỔ 60° | XẢ 120° | NÉN 0° | XẢ 0° | NÉN 120° | NẠP 60° |
| **120** (5 fires) | NỔ 120° | NẠP 0° | NÉN 60° | XẢ 60° | **NỔ 0°** | NẠP 120° |
| 180 | XẢ 0° | NẠP 60° | NÉN 120° | XẢ 120° | NỔ 60° | NÉN 0° |
| **240** (3 fires) | XẢ 60° | NẠP 120° | **NỔ 0°** | NẠP 0° | NỔ 120° | NÉN 60° |
| 300 | XẢ 120° | NÉN 0° | NỔ 60° | NẠP 60° | XẢ 0° | NÉN 120° |
| **360** (6 fires) | NẠP 0° (overlap TDC) | NÉN 60° | NỔ 120° | NẠP 120° | XẢ 60° | **NỔ 0°** |
| 420 | NẠP 60° | NÉN 120° | XẢ 0° | NÉN 0° | XẢ 120° | NỔ 60° |
| **480** (2 fires) | NẠP 120° | **NỔ 0°** | XẢ 60° | NÉN 60° | NẠP 0° | NỔ 120° |
| 540 | NÉN 0° | NỔ 60° | XẢ 120° | NÉN 120° | NẠP 60° | XẢ 0° |
| **600** (4 fires) | NÉN 60° | NỔ 120° | NẠP 0° | **NỔ 0°** | NẠP 120° | XẢ 60° |
| 660 | NÉN 120° | XẢ 0° | NẠP 60° | NỔ 60° | NÉN 0° | XẢ 120° |

How to read it:
- **Partners are 360° apart.** Cylinders 1 & 6, 2 & 5 and 3 & 4 are always at the same height, moving the same way, but on opposite halves of the cycle.
  When 1 is at firing TDC (start of NỔ), 6 is at TDC too, at the end of XẢ / start of NẠP ("overlap TDC", both valves slightly open).
  In each pair, one goes NỔ → XẢ while its partner goes NẠP → NÉN.
- At any moment the 6 cylinders are spread over all four strokes. Ignoring the hand-over instants, the table is always "3 cylinders going down, 3 going up". [C]
- At every firing instant, one cylinder starts NỔ and **the previous one is still 120° into its NỔ** (e.g. θ = 0: cyl 1 at 0°, cyl 4 at 120°). With the textbook 180° power stroke, two cylinders are in power for 60° out of every 120°, i.e. half the time.

---

## 3. Power-stroke overlap and smooth torque

### 3a. The overlap, in two definitions
| Definition of "power stroke" | Ends at | Overlap with the next firing (next one fires at +120°) | Time with 2 cylinders in power | Tag |
|---|---|---|---|---|
| Textbook stroke (TDC → BDC) | 180° ATDC | 180 − 120 = **60°** | 60/120 = **50 %** | [C] |
| Real push, until the exhaust valve opens (EVO ≈ 50° BBDC) | ≈130° ATDC | 130 − 120 = **≈10°** | ≈8 % | [C] from [E] EVO |
| Same for an inline-4 (next fires at +180°) | 130° ATDC | **gap of ≈50°** with nobody pushing | 0 % | [C] |
| Single cylinder (TF120 in the channel's diesel video) | 130° ATDC | gap of ≈590° | 0 % | [C] |

Honest simple explanation for the screen: **"Xi lanh sau nổ trước khi xi lanh trước hết đẩy."** In a six the next firing (120°) comes before the previous cylinder's exhaust valve opens (~130°), so the push never stops.
In a four the next firing (180°) comes after it, so there is a short gap. [C, E for EVO]
Avoid saying "two cylinders always push together"; it is true only with the 180° textbook definition, and only half the time.

### 3b. Instantaneous torque, simplified model [C]
Model (script `torque.py`, §10): one cylinder, CR 18,9, boost 3,0 bar abs [E, DK §4], IVC 30° ABDC, EVO 50° BBDC [E], polytropic compression n = 1,36 / expansion 1,30,
Wiebe heat release from 2° BTDC over 55°, heat input tuned so that 6 cylinders give **mean 2237 N·m**. Torque = (p − 1 bar)·A·dx/dθ. Inertia of 8 kg reciprocating mass per cylinder [E] at 1400 rpm added in the "+inertia" lines.
Peak cylinder pressure from the model is 154 bar at ≈1° ATDC. The real X15 peak is probably higher (≈200 bar class [E]), so treat the curve shape, not the exact values, as the result.

| Engine (same 2,49 L cylinders) | mean | max | min | (max − min)/mean | time with negative torque |
|---|---|---|---|---|---|
| 1 cylinder, gas only | 373 N·m | 7 290 | −4 110 | 31 | 50 % |
| 4 cylinders, gas only | 1 490 | 7 330 | −4 080 | 7,7 | 36 % |
| **6 cylinders, gas only** | **2 237** | 6 930 | −2 760 | **4,3** | 31 % |
| 1 cylinder, gas + inertia, 1400 rpm | 373 | 6 480 | −3 550 | 27 | 49 % |
| 4 cylinders, gas + inertia | 1 490 | 5 150 | −2 720 | 5,3 | 22 % |
| **6 cylinders, gas + inertia, 1400 rpm** | **2 237** | 5 080 | −1 530 | **3,0** | 20 % |

Energy the flywheel must store and give back per cycle, divided by mean torque (lower = smoother): 1 cyl 18,5 · 4 cyl 1,6 · **6 cyl 0,8** (rad). So the six is **about 2× smoother than a four of the same cylinders, and ≈20× smoother than one cylinder**.
With a flywheel + crank inertia of ≈3 kg·m² [E], the crank-speed ripple at 1400 rpm is ≈3 % peak-to-peak. [C]

Torque, gas only, one 120° period (it repeats 6 times per 720°), N·m [C]:

| θ after a firing | 0 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 | 110 | 120 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| one cylinder alone | 0 | 3 970 | 6 470 | 7 290 | 6 590 | 5 300 | 4 090 | 3 160 | 2 450 | 1 910 | 1 490 | 1 160 | 900 |
| sum of all 6 | 780 | 4 480 | 6 240 | 6 920 | 6 030 | 4 470 | 2 910 | 1 470 | 80 | −1 330 | −2 540 | −2 350 | 780 |

The single cylinder is then ≈0 for the other 600° (small ±, exhaust and intake), and strongly negative (−4 000 N·m) in the last 30° of its compression.
The 6-cyl sum dips at 90–110° after each firing, because the next cylinder is then near the end of its compression. The flywheel carries the engine through this dip.
For the animation: draw the **6-cylinder sum as 6 overlapping orange humps every 120° around a yellow mean line**, next to the 1-cylinder trace (one hump every 720°, long flat gap). Do not put the exact N·m values on screen.

---

## 4. Balance [V] WIKI-BAL, WIKI-I6; numbers [C]
- **Primary forces** (at crank frequency): F₁ ∝ cos θ over throws at 0°, 120°, 240° (twice). The sum of three cosines 120° apart is 0, so the forces cancel.
- **Secondary forces** (at 2× crank frequency, caused by the rod angle, the λ term): F₂ ∝ λ·cos 2θ. Doubling 0°/120°/240° gives 0°/240°/480° = 0°/240°/120°, again three directions 120° apart, so these cancel too.
- **Rocking couples**: the front three and rear three are mirror images. Whatever the front half does to rock the engine, the rear half does the opposite. Primary and secondary couples cancel.
  WIKI-I6: "If an appropriate firing order is used, a straight-six engine has perfect primary and secondary engine balance." WIKI-BAL lists primary, secondary and rotating-plane balance all as perfect. [V]
  So **no balance shafts** are needed. Simple screen wording: "nửa trước và nửa sau cân nhau như bập bênh".
- **Inline-4 comparison** [V] WIKI-BAL:
  - its primary balance is perfect, but all 4 pistons are "in phase at twice the rotating frequency", so the secondary forces add up instead of cancelling;
  - larger 4s (above ≈500 cc per cylinder, a rough figure flagged "citation needed") use a Lanchester pair of balance shafts, counter-rotating at 2× crank speed.
- Size of what the six cancels [C, E for mass]: a 4-cylinder with these same cylinders (8 kg reciprocating mass each [E]) at 1400 rpm would shake with a secondary force of 4·m·r·ω²·λ = 4·8·0,0845·146,6²·0,323 ≈ **18,8 kN (≈1,9 tấn-lực)**, vertically, 47 times per second.
  The six cancels it to 0.
- Why it matters more for trucks: reciprocating forces grow roughly with the cube of bore, so cancelling them matters more as cylinders get bigger. This is why the six is the "preferred configuration for large truck engines" [V] WIKI-I6 (also DK §3).

---

## 5. Valvetrain and injection
| Item | Value | Tag |
|---|---|---|
| Camshaft | **one overhead camshaft** (SOHC) on the ISX15 2010+ and the X15. Pre-2010 ISX had two overhead cams (one for the valves, one for the cam-driven injectors) | [V] WIKI-ISX ("has eliminated the injector camshaft"), DK §1. iFixit's teardown text mentions DOHC and says "a single overhead camshaft structure is also available": it mixes both generations |
| Cam drive | gears at the front (gear train: crank gear → idler gears → cam gear), not a belt or chain. Cam gear Ø ≈9,875 in = **251 mm** | [V-secondary] gear-train descriptions and parts listings (search extracts); diameter from retail listing OEM 3680522 |
| Speed | cam turns at **½ crank speed**: 1 cam turn per 4-stroke cycle. At 1400 rpm: **700 rpm = 11,7 rev/s**. Between two firings the cam turns 60° | [V] 4-stroke principle; [C] |
| Lobes per cylinder | intake lobe + exhaust lobe + a **dedicated engine-brake lobe** (Intebrake) = 18 lobes | [V] JAKE ("dedicated cam lobe", 6 brake rocker units); [C] count |
| Rocker levers | **18** (6 intake, 6 exhaust, 6 brake/injector depending on generation). Cam roller follower on the rocker, rocker pushes the valve | [V] IFIXIT ("a total of 18 rocker arms"); roller follower [V-secondary] Interstate-McBee notes on "valve rollers" https://interstate-mcbee.com/wp-content/uploads/2026/05/cum-flyer-tb58-2026-04-30.pdf (search extract) |
| Valves | **4 per cylinder = 24** (2 intake, 2 exhaust). Each rocker opens its 2 valves together through a **crosshead (valve bridge)** | [V] DK §1 (iFixit, "24-valve"); [E] crosshead (standard Cummins HD layout) |
| Valve lash, cold | intake 0,35 mm, exhaust 0,68 mm (ISX/QSX) | [V-secondary] Cummins service-document values via search extract; not opened directly |
| Valve timing | **not published.** Typical turbo HD diesel [E]: IVO ≈15° BTDC, IVC ≈30° ABDC, EVO ≈50° BBDC, EVC ≈15° ATDC → intake ≈225°, exhaust ≈245°, overlap ≈30° (kept small: a near-flat diesel piston comes very close to the valves at TDC) | [E] all. Generic diesel textbook examples give EVO 41–60° BBDC, IVO 6–28° BTDC (search extracts, e.g. JCB service table) |
| Injector | XPI common rail: the injector is opened electrically by the ECM, **no cam lobe drives it** any more. It sits vertically in the middle of the 4 valves | [V] DK §6, WIKI-ISX; [E] position |
| Injection timing | main injection starts **a few degrees before TDC**, ≈0–10° BTDC, later at low load / high EGR; small pilot shot(s) before it; at full load the main shot lasts ≈20–30° of crank (≈3 ms at 1400 rpm, since 1° = 0,119 ms) | [E]. Closest published figure, the ISX-based HPDI engine: start of injection 4–8° BTDC, "start of combustion was between top dead center and 5 degrees ATDC" at 1498 rpm, 50 % load [V] NREL-ISX |
| Valve events per second at 1400 rpm | each valve opens 11,7×/s; whole engine: 12 valve-pair openings (24 valves) × 11,7 = **280 valve openings/s** | [C] |

For the animation [E]: the cam is a single shaft running along the head above all 6 cylinders. Because each cylinder's lobes face the same way as its crank throw stage, the lobes for cylinders 1/6, 2/5, 3/4 are **180° apart on the cam** (a 360° crank offset = 180° of cam).
So the cam lobe pattern is NOT mirror-symmetric like the crank: it follows the firing order, with intake lobes 60° of cam apart in the order 1-5-3-6-2-4. [C]

---

## 6. Dimensions for drawing to scale
| Item | Value | Tag |
|---|---|---|
| Block length | **1052 mm** (marine X15, same block) | [V] DK §1 (yachtbuyer) |
| Bore pitch (cylinder spacing) | **≈165–170 mm**. DK drew 168 mm (6 × 168 = 1008 mm + end walls); 1052/6 = 175 mm is the upper bound. Not published | [E] |
| Bore / pitch | 137/168 = 0,82 (≈30 mm of metal + coolant between liners) | [C] |
| Crank radius, rod, stroke | 84,5 / 261,5 / 169 mm | [V]/[C] §1b |
| Crank centre → top of block (deck) | ≈ r + L + piston compression height ≈ 84,5 + 261,5 + ≈100 = **≈445 mm** | [E] (compression height not published) |
| Whole engine (marine, with accessories) | L 1712 × W 1067 × H 1234 mm | [V] DK §1 |
| Crankshaft | ≈1,25 m long [E], ≈147 kg [V-vendor] | §1a |
| Flywheel | SAE #1 housing (bore 511 mm [V] SAE table) → flywheel Ø ≈480–490 mm [E]; 113 ring-gear teeth, 17 in clutch face, 10 in pilot bore [V-retail] | SAE #1 for the X15 is [E] (usual for Class 8 trucks) |
| Cam gear | Ø ≈251 mm (twice the effective crank-gear size, through idlers) | [V-retail]/[C] |
| Engine dry mass | 1343–1344 kg | [V] DK §1 |
| Valve head Ø | not found; ≈0,32 × bore ≈44 mm [E] for drawing |

Suggested scale (portrait 1080 px, content x 120–960 = 840 px): **k ≈ 0,78 px/mm**, the same as DK, so the block fits exactly.
→ bore 107 px, stroke 132 px, crank radius 66 px, rod 204 px, pitch 131 px, flywheel ≈380 px. [C]

---

## 7. Showing the motion clearly in 2D

**Real speed is a strobe problem.** At 30 fps and 1400 rpm the crank turns **280° per frame**. Without blur the crank appears to rotate **backwards 80° per frame** (wagon-wheel effect). [C]
- Use real speed only with heavy motion blur: ≥12 sub-frame samples (280°/12 ≈ 23° apart), or draw pistons as a translucent "swept band" over their full stroke, plus a few sharp elements that do not alias (block shake, firing flashes as a flicker).
- Label "tốc độ thật".

**Slow-motion factors at 1400 rpm** [C]:
| factor | crank rev/s | one 4-stroke cycle (720°) | one stroke | between firings | crank °/frame at 30 fps | use for |
|---|---|---|---|---|---|---|
| ×1 | 23,3 | 86 ms | 21 ms | 14 ms | 280° | real speed (blur only) |
| ×10 | 2,33 | 0,86 s | 0,21 s | 0,14 s | 28° | "speed-up" ramp stage |
| ×20 | 1,17 | 1,71 s | 0,43 s | 0,29 s | 14° | crank rotating, pairs |
| ×40 (DK scene 3) | 0,58 | 3,43 s | 0,86 s | 0,57 s | 7° | firing order lighting up |
| ×60 | 0,39 | 5,14 s | 1,29 s | 0,86 s | 4,7° | stroke colours, cam + valves |
| ×100 | 0,23 | 8,6 s | 2,1 s | 1,43 s | 2,8° | one cylinder's 4 strokes, readable |

**Visual devices:**
1. **Side cutaway of all 6 in a row** on one crankshaft (cyl 1 at the front = right, as in DK). The longitudinal section shows pistons, rods, crank throws and main bearings. Throws at 120° are drawn with a 3D projection: a pin going "behind" is darker and passes behind the web.
2. **Colour per stroke** (fill of the gas above each piston), kept for the whole video:
   - NẠP = blue (fresh air, same as DK)
   - NÉN = blue that gets darker and denser (or pale yellow as it heats)
   - NỔ = orange (fire / hot gas)
   - XẢ = grey
   - Yellow stays for force/torque (DK convention).
3. **Phase wheel ("đồng hồ 4 kỳ")**: a ring split into 4 quarters (blue / light blue / orange / grey, 180° each = 720° for the full ring), with 6 numbered dots placed 120° apart that all travel around it together. The ring turns at cam speed.
   The positions of the 6 dots ARE the table in §2. Partners sit exactly opposite each other (360° of crank = half the ring).
   The camshaft turns once per ring turn, so the same wheel later becomes the camshaft (nice transition into scene 7).
4. **End view of the crank** (a small inset or the scene's main view): 3 crankpin directions at 120° ("Y"), with pin labels "1·6", "2·5", "3·4".
5. **Pairs**: tint 1&6, 2&5, 3&4 in matching outline colours while they move together. Then fill them with stroke colours to show that the partner of each pair is in the opposite half of the cycle.
6. **Torque strip** (scene 6 only, replacing the main view): 1 cylinder (hump + long gap) vs 6 cylinders (6 humps every 120° around the mean line), drawn at the same scale.
7. **Camshaft**: lobes visibly turning at half crank speed (a tick mark on the cam gear and one on the crank gear: the crank mark goes round twice while the cam mark goes round once). Valves move by the lobe profile, rockers rock.

---

## 8. Storyboard: 8 scenes, ≈66 s (HYPERFRAMES §1b)
Topic line above titles: "ĐỘNG CƠ ĐỐT TRONG" (or "ĐỘNG CƠ ĐẦU KÉO", the same as DK). Title ≥ 64 px, one subtitle ≤ 36 characters, one hero number ≥ 64 px. One new part per scene.

| # | Time | Title | Subtitle (≤ 36 ch) | Hero number | Main picture · the one thing that is new | Speed label |
|---|---|---|---|---|---|---|
| 1 | 0–7 s | Đầu kéo đang chạy | Động cơ quay 1.400 vòng mỗi phút | **23 vòng/giây** (crank) | Truck at 80 km/h from outside; the engine side cover goes see-through: a blurred red block shaking slightly. Nothing labelled. *New: the engine (outside only).* | tốc độ thật |
| 2 | 7–16 s | Một xi lanh, 4 kỳ | 2 vòng trục khuỷu cho 1 lần nổ (30) | **720°** | Only cylinder 1 + rod + one throw (rest of the engine dark 35 %). Gas fill changes blue → dense blue → orange → grey. A small phase ring with ONE dot runs alongside. No valves yet: arrows show air in/out. *New: piston-rod-crank.* | làm chậm ×100 (one cycle 8,6 s) |
| 3 | 16–24 s | Sáu khuỷu lệch 120° | 3 mặt phẳng, 7 cổ trục chính (26) | **120°** | The crankshaft alone, rotating, side view with 3D throws; end-view "Y" inset fades in. Main-bearing positions marked by 7 small ticks. *New: the full crankshaft.* | làm chậm ×20 |
| 4 | 24–32 s | Từng cặp đi cùng nhau | 1–6, 2–5, 3–4 luôn cùng độ cao (30) | **3 cặp** | All 6 pistons + rods put onto the crank. Pairs share an outline colour; the rest dims while each pair is pointed out in turn. A seesaw icon (front half vs rear half) shows the balance. *New: the other 5 pistons.* | làm chậm ×20 |
| 5 | 32–41 s | Thứ tự nổ 1-5-3-6-2-4 | Cặp đôi lệch nhau nửa chu trình (30) | **1-5-3-6-2-4** | Same cutaway; gas fill coloured per stroke in all 6; cylinder numbers light up orange as each fires. The phase ring now shows 6 dots, 120° apart, partners opposite. Hold ≈2 s at θ = 0: "1 nổ — 6 đang nạp". *New: stroke colours on all 6 (phase wheel).* | làm chậm ×40 |
| 6 | 41–50 s | Lực đẩy nối tiếp | Xi lanh sau nổ trước khi trước hết (32)* | **3 lần nổ/vòng** | Main view becomes the torque strip: top, 1 cylinder (one orange hump, long flat gap); bottom, 6 cylinders (humps every 120°, overlapping), yellow mean line. A cursor sweeps in sync with a mini cutaway. *New: the torque curve (concept, no new part).* | làm chậm ×40 |
| 7 | 50–58 s | Trục cam quay nửa vòng | 24 xu páp mở đúng lúc (21) | **½** (or "1 : 2") | Cutaway gains the head: one camshaft along the top, gear drive at the front (crank gear mark turns twice, cam mark once), rockers rock, valve pairs open in the order 1-5-3-6-2-4. The phase ring morphs into the cam gear. Injector shown as a small fixed part with a flash just before TDC (no label). *New: camshaft + valves.* | làm chậm ×60 |
| 8 | 58–66 s | 70 lần nổ mỗi giây | Đều, cân bằng, kéo 48 tấn (25) | **70 lần nổ/giây** | Speed ramps ×60 → ×1 (log-even), the cutaway blurs, the camera pulls back out to the truck pulling away. End card, one line: "6 xi lanh lệch 120°: nổ đều, máy êm". *New: none, back outside; the result is smooth pull.* | tăng tốc → tốc độ thật |

\* Alternative subtitle for scene 6 if the director prefers a rule of thumb: "Cứ 120° lại có một cú đẩy" (25 ch). Avoid "luôn có 2 xi lanh cùng nổ" (not true, §3a).

Hero-number note: DK already used "120°" and "≈70 lần nổ/giây". Scene 3's 120° and scene 8's 70/s repeat it by design (series continuity). If repetition is unwanted:
- scene 8 → "**13 m/s**" (peak piston speed at 1400 rpm) or "**245 g**" (piston acceleration at TDC);
- scene 1 → "**23 vòng/giây**" already differs from DK.

Leave out (one idea per scene):
- turbo, intercooler, engine brake, common-rail pressure (all in DK);
- valve timing numbers (not published, [E]); exact N·m values on the torque strip;
- counterweight count (unverified); torsional damper (optional single "nhãn" in scene 3 at most);
- balance-shaft comparison drawing (keep to the seesaw icon in scene 4; a 4-cylinder only appears as the "1 cylinder vs 6" torque idea, if at all).

Audio hint (pitched only, from the shared clock):
- a "thụp" (decaying sine) on each firing while slow;
- a soft pitched tick per valve opening in scene 7;
- at real speed the firing frequency is 70 Hz at 1400 rpm (harmonic stack), the same as in DK.

---

## 9. Uncertain / flagged
- **Rod length 261,5 mm** comes from an aftermarket rebuilder bulletin (IPD) covering ISX & QSX rods; consistent across generations, but not a Cummins document. It replaces DK's 280 mm estimate.
- **Bore pitch** (≈165–170 mm), crankshaft length, deck height, valve sizes, flywheel diameter: estimates. Crank weight 147 kg is a vendor figure.
- **Counterweight count**: not found for the X15. Draw counterweights opposite each crankpin on the webs, without a number.
- **Valve timing**: not published by Cummins. Values in §5 are typical HD diesel [E]; keep them off screen.
- **Injection timing**: [E]. Only an ISX-based natural-gas HPDI study gives figures (SOI 4–8° BTDC, combustion TDC to 5° ATDC).
- **SOHC + 18 rockers**: Wikipedia confirms the injector cam was dropped (single cam) on the 2010+ ISX15; the iFixit text mixes DOHC and SOHC wording.
- **Torque curve**: a simplified thermodynamic model [C] with estimated boost, valve timing and reciprocating mass. Use it for shape and ratios, not for absolute values. Peak cylinder pressure from the model (154 bar) is probably lower than the real one.
- **SAE #1 flywheel housing on the X15**: [E], the usual fit for Class 8; the retail flywheel listing (17 in clutch, 113 teeth) supports a large SAE #1 flywheel.
- **The brief's "11,7 crank rev/s" is the cam speed**; the crank turns 23,3 rev/s at 1400 rpm.

---

## 10. Calculation scripts (kept in the session scratchpad, reproduced here in short)
- `kin.py`: x(θ) above, numeric derivatives, ω = 2π·rpm/60, at 600/1000/1400/1800 rpm → table §1c.
- `phase.py`: fire = {1:0, 5:120, 3:240, 6:360, 2:480, 4:600}; φ = (θ − fire[c]) mod 720 → stroke by 180° quarters → table §2.
- `torque.py`: closed cycle IVC (−150°) to EVO (+130°), dp = (−n·p·dV + (n−1)·dQ)/V, Wiebe a = 5, m = 1,5, SOC −2°, 55° duration;
  open cycle: intake 3,0 bar, exhaust 1,6 bar (2,0 bar near TDC);
  T = (p − 1 bar)·A·r·(sin θ + λ sin 2θ / (2√(1 − λ² sin² θ)));
  heat input bisected to mean 6-cyl torque 2237 N·m (→ 8,8 kJ/cyl/cycle; check: 2237·4π/6 = 4,68 kJ indicated work → 53 % of heat input, plausible for an ideal-gas model without heat loss);
  6-cyl = sum with offsets 0/120/…/600; "4-cyl" = same cylinder at 0/180/360/540;
  inertia T_i = −m·a·dx/dθ, m = 8 kg [E].
