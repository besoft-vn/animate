# Research: Wankel rotary engine (sample: Mazda 13B / Renesis 13B-MSP)

Tags: [V] verified (URL) · [C] calculated (arithmetic shown) · [E] estimate / general knowledge not directly verified.

## 1. Geometry (13B)
- Generating radius R = 105 mm, eccentricity e = 15 mm. Wikipedia says "nearly all Mazda production Wankel engines share" this rotor radius and offset (the 13B among them) [V] https://en.wikipedia.org/wiki/Mazda_Wankel_engine
- Rotor width B = 80 mm; 654 cc per chamber; 2 rotors, 1,308 cc nominal [V] same URL. VnExpress RX-8 spec lists "1.308 cc" [V] https://vnexpress.net/mazda-rx8-nghich-ly-den-tu-nhat-ban-1962818.html
- Check: V = 3·√3·R·e·B = 5.196 × 105 × 15 × 80 = 654,715 mm³ ≈ 654.7 cc; × 2 = 1,309 cc [C]
- Ratio K = R/e = 105/15 = 7 [C]
- Housing bore is a 2-lobe epitrochoid (a "peanut" or fat figure-8 shape). Parametric form for the animation: x = R·cos t + e·cos 3t, y = R·sin t + e·sin 3t [E: standard Wankel math. Real housings add a small offset for the apex-seal radius.]
  - Half major axis = R + e = 120 mm; half minor axis = R − e = 90 mm, so about 240 × 180 mm (≈ 4:3) [C]
- Rotor: a 3-flank curved triangle (similar to a Reuleaux triangle but with flatter sides), with a combustion recess in each face. It always forms 3 moving chambers [V] https://en.wikipedia.org/wiki/Wankel_engine
- Motion: the rotor centre orbits the shaft axis on a circle of radius e at shaft speed, while the rotor spins the same way at 1/3 shaft speed [V, ratio] https://en.wikipedia.org/wiki/Wankel_engine

## 2. Kinematics
- Rotor turns once per 3 eccentric-shaft turns, so rotor speed = shaft speed / 3 [V] https://en.wikipedia.org/wiki/Wankel_engine
- Rotor internal (ring) gear : stationary gear = 3 : 2 (the rotor gear has 1.5× the teeth) [V] same URL
- Tooth counts: 51 (rotor internal gear) : 34 (stationary gear), shown on a Mazda RX-7 rotary in a September 2000 article ("34 for 51 in the example in the photos"). 51/34 = 1.5 ✓ [V, but the article does not name the engine as a 13B] https://automotivetechinfo.com/wp-content/uploads/2000/09/Rotary-Engines.pdf
- Each rotor face completes a full 4-stroke Otto cycle (intake, compression, power, exhaust) in one rotor revolution = 3 shaft revolutions [V] https://en.wikipedia.org/wiki/Wankel_engine
- 3 power pulses per rotor revolution, so 1 power pulse per shaft revolution per rotor [V] same URL
- One face's cycle = 3 × 360° = 1,080° of shaft rotation, so each stroke lasts about 1080/4 = 270° of shaft (vs 180° in a piston engine) [C]
- 2-rotor 13B: the rotors are 180° apart on the eccentric shaft, so the engine fires 2 pulses per shaft revolution, evenly spaced every 180° [E, standard layout. The automotivetechinfo article says the rotors are "out of phase with one another".]
- Vietnamese Wikipedia: "Khi piston quay được một vòng thì trục khuỷu quay được 3 vòng" [V] https://vi.wikipedia.org/wiki/Động_cơ_đốt_trong

## 3. Ports and spark plugs
- 13B-REW (RX-7 FD): side intake ports in the side housings ("irons") + a peripheral exhaust port in the rotor housing (1 per chamber). Sources: Wikipedia says the Renesis side exhaust cut HC "compared to the 13B-REW with the peripheral exhaust port" [V] https://en.wikipedia.org/wiki/Mazda_Wankel_engine. HPAcademy says the 13B side plates "feature intake ports" [V] https://hpacademy.com/technical-articles/mazda13b
- Renesis (RX-8): both intake and exhaust ports are in the side housings. "Both intake and exhaust ports are located on the irons" [V] https://hpacademy.com/technical-articles/mazda13b. "Exhaust ports are not peripheral but are located on the side of the housing, which eliminates overlap" [V] https://en.wikipedia.org/wiki/Mazda_Wankel_engine
  - The side exhaust gave about 35–50% lower HC than the 13B-REW [V] same URL
  - Versions: 6-port high-power (Type S, 6-speed manual) and 4-port standard [V] https://en.wikipedia.org/wiki/Mazda_RX-8
- Layout relative to the plugs: the spark plugs sit in the rotor housing near one minor axis (the compression/combustion lobe). Intake and exhaust are grouped near the opposite minor axis, where the intake/exhaust overlap happens. Intake is on the side the rotor approaches first, exhaust on the side it leaves [E: general Wankel layout, consistent with the Wikipedia cycle animation. No 13B drawing was found to cite.]
- Two plugs per rotor:
  - The leading plug is the LOWER plug, marked "L". The trailing plug is the UPPER plug, marked "T" [V] https://www.enginelabs.com/?p=174202 (via search summary). It is also widely quoted in Haltech docs: https://support.haltech.com/portal/en/kb/articles/10-things-you-need-to-know-about-rotary-tuning
  - The leading plug ignites about 95% of the mixture. The trailing plug fires later (about 10° later in the rotor's arc) to burn the rest in the trailing part of the long chamber. The trailing plug is a couple of heat ranges colder [V] https://jalopnik.com/2080745/why-rotary-engines-need-two-kinds-of-spark-plugs/
  - Purpose: power plus lower HC. Firing the leading plug first reduces HC emissions [V] https://en.wikipedia.org/wiki/Wankel_engine
  - Split timing: tuners run the trailing plug 10–15° (shaft) after the leading plug [V] https://support.haltech.com/portal/en/kb/articles/10-things-you-need-to-know-about-rotary-tuning. A 1998 RX-7 service article gives leading 5° ATDC / trailing 20° ATDC at idle. The 15° shaft split equals 5° at the rotor (15/3 = 5 ✓ [C]) [V via search summary only, source not fetched]
  - The R26B race engine (787B) used 3 plugs per rotor [V] https://en.wikipedia.org/wiki/Wankel_engine

## 4. Seals, weaknesses, strengths
- Seals: apex seals (3 per rotor, at the tips), side seals (on the rotor faces, against the side housings), and corner seals (cylindrical plugs where the apex and side seals meet). Mazda's RX-7 (FD) restoration parts list has separate apex, side and corner seals with springs [V] https://origin.wwwmazdacom.mazda.com/globalassets/en/assets/innovation/mazda-stories/mazda/the-rotary-engine-lives-on2/mazda-rx-7-rotary-engine-parts-and-restoration-parts-list.pdf
- Weaknesses:
  - Apex seal wear and lift-off; uneven wear at high mileage [V] https://en.wikipedia.org/wiki/Wankel_engine. "Factory apex seals are good, but brittle and can shatter" [V] https://hpacademy.com/technical-articles/mazda13b
  - Oil is deliberately fed in by an oil metering pump to lubricate the seals, so the engine burns oil (relatively high oil consumption, carbon build-up) [V] https://en.wikipedia.org/wiki/Wankel_engine; the metering pump is mentioned at https://hpacademy.com/technical-articles/mazda13b
  - Long, thin, moving combustion chamber with a high surface-to-volume ratio gives slow, incomplete burning and high HC [V] https://en.wikipedia.org/wiki/Wankel_engine
  - Maximum thermal efficiency about 30% [V] same URL. Poor fuel economy: "rất ngốn nhiên liệu nếu quá lạm dụng chân ga", weak at low rpm [V] https://vnexpress.net/mazda-rx8-nghich-ly-den-tu-nhat-ban-1962818.html
- Strengths:
  - High power-to-weight, smooth, fewer parts, high rpm [V] https://en.wikipedia.org/wiki/Wankel_engine
  - No valves, connecting rods, camshaft or crankshaft [V] https://vi.wikipedia.org/wiki/Động_cơ_đốt_trong
  - Up to 60% smaller than a comparable V6 [V, claim quoted by VnExpress] https://vnexpress.net/mazda-rx8-nghich-ly-den-tu-nhat-ban-1962818.html
  - RX-8 6-port manual: 232 hp at 8,250 rpm, 9,000 rpm redline (4-port: 7,500 rpm) [V] https://en.wikipedia.org/wiki/Mazda_RX-8
  - Moving parts in the core: 2 rotors + 1 eccentric shaft = 3 main moving parts (excluding seals and gears) [E]

## 5. Numbers at 3,000 shaft rpm [C]
- Rotor speed = 3000 / 3 = 1,000 rpm (≈ 16.7 rev/s)
- Power pulses per rotor = 1 per shaft rev = 3000/60 = 50 per second (check: 1000 rotor rpm × 3 faces / 60 = 50 ✓)
- 2 rotors: 2 × 50 = 100 power pulses per second (one every 10 ms)
- For comparison, a 4-stroke 4-cylinder at 3,000 rpm: 3000/60 × 4/2 = 100 per second (same) [C]
- At the 9,000 rpm redline: rotor 3,000 rpm; 150 pulses/s per rotor; 300 pulses/s total [C]

## 6. Vietnamese terminology
- Engine names:
  - "động cơ Wankel"; "động cơ piston tròn"; "động cơ piston quay"; "động cơ quay Wankel" [V] https://vi.wikipedia.org/wiki/Động_cơ_đốt_trong (no standalone vi.wiki article; "Động cơ Wankel" is a red link)
  - Car press: "động cơ xoay (rotary engine)", spec "Kiểu động cơ: Rotary" [V] https://vnexpress.net/mazda-rx8-nghich-ly-den-tu-nhat-ban-1962818.html. "Động cơ rotary" is common colloquially [E]
- Rotor: vi.wiki calls it a "piston có dạng hình tam giác có góc tròn" (triangular piston with rounded corners). VnExpress: "rotor có hình tam giác" [V] (URLs above). Recommend "rotor (piston tam giác)".
- Housing: vi.wiki says "hộp máy hình bầu dục" (oval casing) [V]. Technical term: "vỏ (buồng) hình epitrochoid" [E, coined]. A friendly on-screen form is "vỏ hình hạt đậu / số 8 béo" [E].
- Eccentric shaft: vi.wiki loosely says "trục khuỷu" and "hệ thống lệch tâm" [V]. "Trục lệch tâm" is the standard mechanical term [E, common usage, not found in a cited VN car article]
- Apex seal: "phớt đỉnh" / "gioăng đỉnh" / "lá làm kín đỉnh" [E]. VN garages commonly say "phớt đỉnh" or "phớt apex" [E, no citable VN page found]. Side seal = "phớt cạnh"; corner seal = "phớt góc" [E]
- Gears: "bánh răng cố định" (stationary gear), "bánh răng trong / vành răng trong của rotor" (rotor internal ring gear) [E]
- Strokes: "nạp, nén, nổ, xả" [V] https://vi.wikipedia.org/wiki/Động_cơ_đốt_trong. Spark plug: "bugi"; leading/trailing = "bugi dẫn / bugi theo" (or "bugi trước / bugi sau") [E]
- Ports: "cửa nạp", "cửa xả"; side port = "cửa bên", peripheral port = "cửa chu vi" [E]

## 7. On-screen "wow" facts (pick up to 4)
1. "1 vòng rotor = 3 vòng trục, 3 lần nổ" (1 rotor turn = 3 shaft turns, 3 combustions) [V] https://en.wikipedia.org/wiki/Wankel_engine
2. "Mazda 787B: chiếc xe động cơ rotary duy nhất từng thắng Le Mans 24h (1991)" (the only rotary car ever to win the 24 Hours of Le Mans) [V] https://mazda.com.au/mazda-news/the-mazda-rotary-engine ; https://en.wikipedia.org/wiki/Mazda_787B
3. "RX-8 Renesis: 1.3 lít, vòng tua tới 9.000 v/ph" (1.3 litres, revs to 9,000 rpm) [V] https://en.wikipedia.org/wiki/Mazda_RX-8
4. "Ở 3.000 v/ph: 100 lần nổ mỗi giây" (at 3,000 rpm, 100 combustions per second) [C, §5]. Alternative: "Nhỏ hơn tới 60% so với động cơ V6" (up to 60% smaller than a V6) [V, VnExpress]

## Uncertainties
- The 51/34 tooth counts come from a photo of a Mazda RX-7 rotary (likely a 13B) but are not stated as 13B-specific.
- Plug and port placement relative to the minor axis is general Wankel geometry [E]; no 13B factory drawing was cited.
- No Vietnamese page that uses "trục lệch tâm" or "phớt đỉnh" for this engine was found to cite. Those terms are standard mechanical Vietnamese, but they are [E].
- Idle timing figures (L 5° ATDC / T 20° ATDC) come from a search summary only. Racing Beat lists different factory values (20° BTDC for both), so avoid putting exact timing degrees on screen.
