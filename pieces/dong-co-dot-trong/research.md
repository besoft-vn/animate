# Research: "Động cơ đốt trong hoạt động như thế nào?" (động cơ xăng 4 kỳ)

Each fact is marked as **[V]** verified against the cited source, **[C]** calculated here from verified inputs, or **[E]** an engineering estimate or rule of thumb that no fetched source confirmed. Animators should treat [E] values as plausible defaults, not hard specs.

---

## 1. Core idea and the cycle

**One sentence:** The engine burns a small, compressed charge of petrol and air inside a sealed cylinder. The hot, high-pressure gas pushes the piston down, and the connecting rod and crankshaft turn that straight push into rotation.

| # | Stroke (VN) | Piston | Intake valve | Exhaust valve | What happens |
|---|---|---|---|---|---|
| 1 | Kỳ nạp | ĐCT → ĐCD (down) | **open** | closed (still closing just after TDC, see overlap) | Piston pulls fuel–air mixture into the cylinder |
| 2 | Kỳ nén | ĐCD → ĐCT (up) | closed (closes ~40–60° after BDC) | closed | Mixture squeezed into the combustion chamber; spark fires **before** TDC |
| 3 | Kỳ nổ / cháy – giãn nở | ĐCT → ĐCD (down) | closed | closed (opens ~30–50° before BDC) | Burning gas pushes the piston. **This is the only stroke that produces work.** |
| 4 | Kỳ xả (thải) | ĐCD → ĐCT (up) | closed (opens ~5–20° before TDC) | **open** | Piston pushes the burnt gas out |

- One cycle takes **2 crankshaft revolutions (720°)**, and the camshaft turns at **half crank speed**: one cam revolution per cycle. [V] [Wikipedia: Four-stroke engine](https://en.wikipedia.org/wiki/Four-stroke_engine)
- The camshaft is driven by a **timing chain** (on motorbikes: cam chain plus tensioner, called "sên cam / xích cam") or by a toothed belt on some cars. [V] Honda OEM parts list the cam chain and tensioner arm as separate parts: [RevZilla Honda CRF110F cam chain/tensioner](https://www.revzilla.com/oem/honda/2014-honda-crf110f/cam-chaintensioner)
- Only the power stroke pushes; the flywheel's momentum carries the piston through the other three strokes. On a single-cylinder bike the crank therefore speeds up slightly during the power stroke and slows during compression. [E]
- Vietnamese textbook valve states ("Kì 3 (Cháy – Dãn nở): Hai xupap đều đóng"; "Kì 4 (Thải): xupap thải mở"): [V] [hoatieu.vn](https://hoatieu.vn/trinh-bay-nguyen-ly-lam-viec-cua-dong-co-xang-4-ki-219972)

---

## 2. Slider-crank geometry

### Real engines

| Engine | Bore × stroke | Displacement | CR | Valvetrain | Source |
|---|---|---|---|---|---|
| **Honda Wave 110 / Wave Alpha** | **50.0 × 55.6 mm** | 109.1 cc | 9.0:1 | SOHC, 2 valves, air-cooled single | [V] [bikez](https://bikez.com/motorcycles/honda_wave_110_alpha_2015.php), [soymotero](https://www.soymotero.net/honda-wave-110i-7557), [ZigWheels MY](https://www.zigwheels.my/new-motorcycles/honda/wave-alpha/specifications) |
| **Honda Future 125 FI** | **52.4 × 57.9 mm** | 124.9 cc | 9.3:1 | SOHC, 2 valves | [V] [ZigWheels MY (Future FI vs Wave125i)](https://www.zigwheels.my/compare-motorcycles/honda-future-fi-vs-honda-wave125i) |
| Honda Super Cub C125 (official US spec) | 50.0 × 63.1 mm | 124 cc | 10.0:1 | SOHC, 2 valves, PGM-FI | [V] [hondanews.com](https://hondanews.com/en-US/powersports/releases/2024-honda-super-cub-c125-specifications) |
| **Car: Toyota M20A-FKS 2.0 Dynamic Force** | **80.5 × 97.6 mm** | 1986 cc, 4 cyl | 13:1 (hybrid 14:1) | DOHC, 4 valves/cyl | [V] [Toyota global](https://global.toyota/en/mobility/tnga/powertrain2018/engine/), [Wikipedia](https://en.wikipedia.org/wiki/Toyota_Dynamic_Force_engine) |

All the motorbike engines are slightly **undersquare** (stroke > bore), so draw the stroke about 1.1× the bore.

### Rod ratio
- **l/r ("R = l/a") ≈ 3–4 for typical passenger-car engines** [V] (MIT 2.61 lecture 1 notes, [copy](https://ocw.oouagoiwoye.edu.ng/courses/mechanical-engineering/2-61-internal-combustion-engines-spring-2008/lecture-notes/lecture1.pdf)). Course notes give an optimum of 3–5, and a University of Florida lecture gives "close to 3" for automotive engines. [V] [UF ABE4171](https://abe.ufl.edu/faculty/tburks/Presentations/ABE4171/Off-Road%20Chapter%206.pdf)
- **Recommendation for drawing:** l/r = 3.5. For the Wave (r = 27.8 mm) that gives a rod about 97 mm centre-to-centre. [E] The real Wave rod length is not published in any source found.

### Piston position (exact)
With θ = crank angle from TDC, r = crank radius (half the stroke) and l = rod length (pin centre to crank-pin centre):

    x(θ) = r·cosθ + √(l² − r²·sin²θ)        (distance from crank centre to wrist pin)
    travel from TDC: s(θ) = (r + l) − x(θ)
    velocity: dx/dθ = −r·sinθ − r²·sinθ·cosθ / √(l² − r²·sin²θ)

[V] [Wikipedia: Piston motion equations](https://en.wikipedia.org/wiki/Piston_motion_equations). The motion is **not** a sine wave, so animators should use this formula and not `cos θ`.

### Asymmetry (computed with the formula above) [C]
| l/r | Travel at θ = 90° | Crank angle at half stroke | Crank angle of max piston speed | v_max / (r·ω) |
|---|---|---|---|---|
| 3.0 | 58.6 % of stroke | 80.4° | 73.2° ATDC | 1.055 |
| **3.5** | **57.3 %** | **81.8°** | **75.1°** | 1.040 |
| 4.0 | 56.4 % | 82.8° | 76.7° | 1.031 |

- The piston covers the **upper half of the stroke faster** (in about 82° of crank rotation) than the lower half (about 98°). It moves fastest at about 75° from TDC, not at 90° (the Wikipedia worked example gives ±73.2°).
- Acceleration is r·ω²·(1 + r/l) at TDC and r·ω²·(1 − r/l) at BDC, which is 1.29 vs 0.71 for l/r = 3.5. The result is a **sharp turnaround at TDC and a lazier dwell at BDC**. [C]
- At **TDC and BDC the rod and crank throw lie on one straight line** with the cylinder axis, and piston speed is zero. [V] (follows from the formula: sinθ = 0)
- Mean piston speed of the Wave at 3000 rpm is 2 × 0.0556 m × 50 rev/s ≈ **5.6 m/s**. [C]

---

## 3. Valve timing, valves and spark

### Typical SI valve timing (NPTEL, IIT Kanpur course) [V]
[NPTEL 112104033 lecture 1.4](https://archive.nptel.ac.in/content/storage2/courses/112104033/lecture1/1_4.htm)

| Event | Typical range | **Suggested animation value** [E] |
|---|---|---|
| Intake opens (IVO) | 5–20° BTDC | **10° BTDC** |
| Intake closes (IVC) | 40–60° ABDC | **50° ABDC** |
| Exhaust opens (EVO) | 30–50° BBDC | **45° BBDC** |
| Exhaust closes (EVC) | 8–20° ATDC | **10° ATDC** |
| Spark | 15–45° BTDC | see below |
| Combustion ends | 15–30° ATDC | ~25° ATDC |

- With these values the intake valve is open for 240° of crank rotation and the exhaust valve for 235°.
- **Valve overlap:** both valves are slightly open around TDC between exhaust and intake (about 20° with these values). [V] that overlap exists: [Wikipedia: Valve timing](https://en.wikipedia.org/wiki/Valve_timing). Note that the valve-open periods do **not** match the 180° strokes exactly; this is a key realism point.
- Valve lift follows a smooth, roughly bell-shaped curve against crank angle and is never a square on/off step. [E]

### Valve size and lift
- Intake valve diameter is **≈ 45 % of bore** (port 44–48 % of bore). [V] [Cycle World 1962](https://issues.cycleworld.com/article/1962/3/1/valves-and-porting), Colorado State engine notes (fetch blocked, quoted via search).
- In a 2-valve head the exhaust valve is **≈ 0.83–0.87 × the intake diameter**. [V] [US patent 4114585](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4114585). The intake is bigger because the cold incoming charge is denser and harder to push through than the hot exhaust. [V] [MIT 2.61 lab solutions](https://www.ocw.mit.edu/courses/2-61-internal-combustion-engines-spring-2017/a7067be3c733de3976de757325195313_MIT2_61S17_lab_soln.pdf)
- **Max lift is about 0.2–0.25 × valve diameter.** MIT lab data give 6–7.5 mm lift on a 35.5 mm intake valve (L/D ≈ 0.17–0.21). [V] for the data, [C] for the ratio. The 0.25 upper bound is a common rule [E].
- **Wave 110 estimate [E]:** intake about 22–23 mm and exhaust about 19 mm diameter, with lift about 5–6 mm (≈ 10–12 % of bore). Draw a car valve lift of about 8–10 mm.

### Spark timing
- Idle: **≈ 10° BTDC**. The Honda CRF110F (a Honda 110 cc horizontal single related to the Wave-type engine) has its "F" mark at 10° BTDC at idle. [V] [manualslib CRF110F](https://www.manualslib.com/manual/1157433/Honda-Crf110f.html). Wave-specific value not found.
- Part load / cruise: **≈ 25–30° BTDC**. MIT examples use MBT 30° BTDC at 1500 rpm part load and 25° BTDC at 0.7 bar MAP. [V] [MIT 2.61 Lec 9](https://web.mit.edu/2.61/www/Lecture%20notes/Lec.%2009%20SI%20engine%20combustion%20I.pdf), [Lec 10](https://web.mit.edu/2.61/www/Lecture%20notes/Lec.%2010%20SI%20engine%20combustion%20II.pdf). Timing advances with rpm. [V] Wikipedia four-stroke.
- **Peak cylinder pressure ≈ 12–17° ATDC** at best timing, with 50 % of the charge burnt at about 8–10° ATDC. [V] MIT lecture slide (14–17° ATDC), SAE 870080 abstract (12–14° ATDC), patent [US 7213573](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7213573) (~15° ATDC). **Animate the pressure flash peaking just after TDC, not at TDC.**

---

## 4. Cross-section drawing checklist

| Part | Realistic detail | Source / status |
|---|---|---|
| Piston rings | **3 rings: 2 compression rings on top, 1 oil-control ring at the bottom** (the oil ring is a slotted/3-piece ring) | [V] [Wikipedia: Piston ring](https://en.wikipedia.org/wiki/Piston_ring) ("Automotive piston engines typically have three rings"). The VN textbook names "xéc măng khí" and "xéc măng dầu": [loigiaihay](https://loigiaihay.com/giai-bai-19-sgk-cong-nghe-co-khi-11-ket-noi-tri-thuc-a146587.html) |
| Wrist pin (chốt pít-tông) | Hollow pin through the piston bosses, below the rings; the rod small end swings on it | [V] VN textbook |
| Connecting rod | **I-section** shank. The big end sits on the **crank pin**; on cars it is split with 2 bolts, while on small Honda singles it is usually one piece on a pressed-together crank with a roller bearing [E] | I-section [V] loigiaihay |
| Crankshaft | Crank pin offset by r. **Counterweights (đối trọng) sit opposite the crank pin.** Names: má khuỷu, chốt khuỷu, cổ khuỷu | [V] loigiaihay |
| Flywheel (bánh đà) | On a car, a heavy disc at the gearbox end of the crank. **On a Honda Wave it is the alternator/magneto rotor on the left end of the crank** [E] | — |
| Valves | Poppet valve: mushroom head with a 45° seat face. The stem runs in a **valve guide**, closed by a **coil spring** (often a double spring on bikes) with retainer and split collets | [E], standard practice |
| Valve actuation | **Motorbike SOHC 2-valve (Wave/Future): one camshaft in the head, driven by a cam chain, operating 2 rocker arms ("cò mổ") with screw-and-locknut clearance adjusters.** **Car DOHC 4-valve: two camshafts, one per valve bank, acting through bucket tappets or roller finger followers** | Rocker adjusting screws on small Honda SOHC heads: [V] [manualslib XL175](https://www.manualslib.com/manual/3330899/Honda-Xl-175.html?page=26). Wave is SOHC 2-valve [V] |
| Combustion chamber / spark plug | **Car 4-valve: pent-roof chamber with the spark plug in the centre.** **Bike 2-valve: hemispherical-ish chamber; the plug sits between and to the side of the 2 valves, not exactly central** [E — check against a Wave head photo] | [E] |
| Ports | Intake port on one side (from carb/throttle body, behind the engine on a Wave), exhaust port on the other (pointing down to the exhaust pipe). The Wave cylinder is near-horizontal, tilted forward about 80° from vertical [E] (C125 described as "80º single" [V] hondanews) | — |
| Cooling | **Wave/Future: air-cooled with cast fins on the cylinder and head.** Car: water jacket passages around the cylinders | Air-cooled [V] specs |
| Lubrication | Oil sump at the bottom of the crankcase (cacte). On bikes the same oil also lubricates the gearbox [E] | cacte [V] loigiaihay |

---

## 5. Numbers for narration

| Quantity | Value | Status / source |
|---|---|---|
| Compression ratio, petrol | **9–13:1** (Wave 9.0, Future 9.3, Toyota 13). Knock limits it to about 12.5 (port injection) and 13.5 (direct injection) | [V] specs above; [MIT Lec 10](https://web.mit.edu/2.61/www/Lecture%20notes/Lec.%2010%20SI%20engine%20combustion%20II.pdf) |
| Stoichiometric air–fuel ratio | **14.7 : 1 by mass** (≈ 14.7 kg air per 1 kg petrol) | Standard textbook value; reference [Wikipedia: Air–fuel ratio](https://en.wikipedia.org/wiki/Air%E2%80%93fuel_ratio) (page not fetched in this pass) |
| Burn duration | 0–10 % ≈ 15°, 0–50 % ≈ 25°, **0–90 % ≈ 35° crank angle** | [V] MIT Lec 9 |
| Burn time | At 1500 rpm (9°/ms): **≈ 4 ms**. At 3000 rpm (18°/ms; the burn angle grows only as rpm^0.2): **≈ 2 ms** | [C] from MIT data |
| Flame speed | **~15–20 m/s** effective turbulent flame in the cylinder (≈ 16.5 m/s at 1500 rpm example); laminar flame ≈ 0.3–0.5 m/s [E]; detonation ≈ 1000+ m/s | [V] [Wikipedia: Flame speed](https://en.wikipedia.org/wiki/Flame_speed), knock speeds via [Wikipedia: Engine knocking](https://en.wikipedia.org/wiki/Engine_knocking) |
| Peak burnt-gas temperature | **≈ 2800 K ≈ 2500 °C** (stoichiometric; unburnt charge ≈ 700 K before burning) | [V] MIT Lec 9 ("Tu ~ 700 K, Tb ~ 2800 K") |
| Gas expansion on burning | Burnt gas takes about **4×** the volume of the unburnt gas at the same pressure | [V] MIT Lec 9 |
| Peak cylinder pressure | Part load: ~20–30 bar (MIT trace). **Full throttle NA engine: ~50–80 bar** [E] (forum: ≤ ~83 bar). Knock spikes: locally 100–150 bar | Part load and knock [V] MIT; full load [E] |
| Power strokes, single cylinder | rpm ÷ 120 per second. **Idle 1500 rpm → 12.5 per second** (one every 80 ms; each stroke 20 ms). **3000 rpm → 25 per second** (cycle 40 ms, stroke 10 ms). 6000 rpm → 50/s | [C] |
| Wave idle | ≈ 1400–1500 rpm typical for small 4-stroke bikes [E]; Wave-specific spec not found | [E] |
| Thermal efficiency | Typical road use **~25–35 %**; best production petrol engines **40 %** (Toyota M20A, 41 % hybrid) | [V] [Toyota](https://global.toyota/en/mobility/tnga/powertrain2018/engine/), [Toyota Canada (~35 % average)](https://www.toyota.ca/en/connect/2018/dynamic-force-engines/) |
| Where the rest goes | Example bench test: **27 % shaft work, 29 % exhaust, 16 % coolant, 32 % other** (friction, radiation, incomplete combustion). Shorthand for narration: "about 1/3 does work, about 1/3 leaves through the exhaust, the rest heats the engine" | [V] [SAE 2021-36-0025](https://saemobilus.sae.org/papers/thermal-balance-internal-combustion-engine-gasoline-2021-36-0025) |
| Retarding spark from MBT | 5–7° retard costs only about 1 % torque | [V] MIT Lec 9 |

---

## 6. Common misconceptions

1. **"Xăng nổ tung" (the fuel explodes).** In normal combustion a flame front spreads from the spark plug across the chamber in about 2–4 ms at roughly 15–20 m/s. This is **deflagration** (subsonic burning), not an explosion. Use "cháy rất nhanh" or "bùng cháy" in narration and draw an expanding flame ball from the plug, not a flash that fills the whole chamber at once. [V] [Wikipedia: Engine knocking](https://en.wikipedia.org/wiki/Engine_knocking)
2. **Knock (kích nổ, "gõ máy", "lọc cọc") is the real detonation.** Pockets of end gas ahead of the flame self-ignite, producing pressure waves (local pressure 100–150 bar). The result is a metallic pinging and damaged pistons. [V] MIT Lec 10
3. **"The engine burns continuously."** Each cylinder fires once every 2 revolutions; it feels smooth because of the flywheel and multiple cylinders. Burning takes only about 35° of every 720°, about 5 % of the cycle. [C]
4. **"The spark fires at TDC."** It fires 10–30° **before** TDC so that the pressure peaks about 15° after TDC. [V]
5. **"Valves open and close exactly at TDC/BDC."** They open early and close late, with overlap. [V] NPTEL
6. **"The piston moves like a sine wave / evenly."** It is faster in the top half; see §2. [C]
7. **"All 4 strokes push the crank."** Only the power stroke does; the other three take energy from the flywheel. [V]
8. **"Most of the fuel energy moves the vehicle."** Only about 1/4 to 1/3 does. [V]

---

## 7. Vietnamese terminology

| English | Textbook / formal term | What riders and mechanics actually say [E — native-speaker check advised] |
|---|---|---|
| intake / compression / power / exhaust stroke | kỳ (kì) nạp, kỳ nén, kỳ cháy – dãn (giãn) nở, kỳ thải. The SGK uses "Kì 1 (Nạp) … Kì 3 (Cháy – Dãn nở), Kì 4 (Thải)" [V] hoatieu | "kỳ hút, kỳ nén, kỳ nổ, kỳ xả" — **"kỳ nổ" and "kỳ xả" are the most widely recognised.** Suggest saying "kỳ nổ – hay chính xác hơn là kỳ cháy, sinh công" |
| cylinder | xi lanh (xilanh) | xi lanh, "lòng xi lanh"; cylinder block = "lốc máy" |
| cylinder head | nắp xi lanh, nắp máy | "đầu bò" (southern), "đầu quy lát" |
| piston | pít-tông. Spellings vary: pit tông / pittông [V] loigiaihay | "piston" / "pít-tông" |
| piston rings | xéc măng (khí / dầu) [V] | "xéc-măng" (do not confuse with "bạc" = bushing / bearing shell) |
| wrist pin | chốt pít-tông [V] | "ắc piston" / "ắc pít-tông" (very common among mechanics) |
| connecting rod | thanh truyền [V] | **"tay biên"** (northern / standard spoken), **"tay dên"** (southern) [V that "tay biên (tay dên)" are equivalent: [chiaki.vn](https://chiaki.vn/tay-bien-tay-den-may-gx160-gx200-gx390-gx420)] |
| crankshaft | trục khuỷu [V]; parts: cổ khuỷu, chốt khuỷu, má khuỷu, đối trọng [V] | **"cốt máy"** (very common for bikes, especially in the South); "cốt" also means a repair oversize, e.g. "lên cốt" |
| flywheel | bánh đà | car: "bánh đà"; motorbike: the magneto rotor is called **"vô lăng (điện)"** |
| camshaft | trục cam [V]; cam lobe: vấu cam [V] | **"cây cam"**, "trục cam"; cam chain: **"sên cam"** (South) / "xích cam" (North) |
| valve | xu páp / xupap (nạp / thải) [V] | **"xú páp"** / "su páp" (hút / xả), "van" also understood |
| valve spring | lò xo xupap [V] | "lò xo xú páp" |
| rocker arm | đòn gánh (cò mổ) | **"cò mổ"** — standard among bike mechanics |
| tappet | con đội [V] | "con đội" |
| spark plug | bugi | "bu-gi" |
| combustion chamber | buồng đốt / buồng cháy | "buồng đốt" |
| TDC / BDC | điểm chết trên (ĐCT) / điểm chết dưới (ĐCD) | Abbreviations are used in textbooks only; **in speech always say the full words** |
| crankcase / oil sump | cacte [V] | "cạc-te", "lốc máy", "các-te nhớt"; engine oil = "nhớt" (South) / "dầu máy" (North) |
| air-cooled | làm mát bằng không khí (gió) | "làm mát bằng gió", "lá tản nhiệt" (fins) |

### Saying numbers in narration
- Decimals use a comma: 14,7 → "mười bốn phẩy bảy". Ratio 14,7:1 → "mười bốn phẩy bảy phần không khí cho một phần xăng (tính theo khối lượng)".
- Compression ratio 9:1 → "tỉ số nén chín trên một" or "nén nhỏ đi chín lần".
- 720° → "bảy trăm hai mươi độ" (better to say "hai vòng quay").
- 2500 °C → "hai nghìn năm trăm độ C" (northern "nghìn", southern "ngàn"; pick one consistently).
- 3000 rpm → "ba nghìn vòng mỗi phút" (avoid "rpm" in speech). 25 lần/giây → "hai mươi lăm lần mỗi giây".
- 2 ms → "hai phần nghìn giây" (clearer than "mili giây" for a general audience).
- Bore × stroke 50 × 55,6 mm → "đường kính năm mươi mi-li-mét, hành trình năm mươi lăm phẩy sáu mi-li-mét".
