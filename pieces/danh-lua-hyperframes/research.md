# Research — "Hệ thống đánh lửa" (Công nghệ 11) · reference engine Toyota 1NZ-FE

Tags: [V] verified, with source · [C] computed (arithmetic shown) · [E] estimate / generic typical value, not 1NZ-specific.
Researched 2026-12-05. Some Toyota manual pages (manuals.plus, pdfcoffee, autorepairshq) blocked direct fetch; figures from them are the ones the search engine reported, noted as such.

## 1. Toyota 1NZ-FE ignition (Vios / Yaris)
- Type: direct ignition (DIS), **one coil per cylinder, igniter built into each coil**. These are the "NZ coils" and can be driven straight from the ECU. [V] https://support.haltech.com/portal/en/kb/articles/1nz-fe-engine
- Toyota logic: ECU sends **IGT** to the igniter; the igniter switches primary current; it sends **IGF** back to confirm the coil fired. With no IGF, the ECU cuts injection for that cylinder. [V] https://automotivetechinfo.com/wp-content/uploads/2021/07/How-to-Find-Toyota-Ignition-System-Faults-Fast.pdf
- Firing order: **1-3-4-2** [V] Haltech URL above.
- Spark plug: **DENSO SK16R11 / NGK IFR5A11** (iridium). Gap new **1.0–1.1 mm**, max 1.3 mm used. [V] https://manualslib.com/manual/1201803/Toyota-1nz-Fe.html?page=19 (Toyota 1NZ-FE repair manual)
- Ignition timing at idle: **8–12° BTDC**, measured with DLC3 terminals TC and CG jumpered, transmission in neutral. [V] search-reported from Toyota repair manual pages for the Yaris 1NZ-FE and Scion xA 1NZ-FE: https://manuals.autorepairshq.com/Scion/2006/xA%20L4-1.5L%20%281NZ-FE%29/Repair%20and%20Diagnosis/Powertrain%20Management/Ignition%20System/Ignition%20Timing/Testing%20and%20Inspection
  - With TC–CG disconnected (the ECU's own value), xA manual: **0–14° BTDC** at idle. [V] same source.
  - Idle speed: 550–650 rpm (M/T), 650–750 rpm (A/T). [V] same search, 1NZ-FE manual.
- Max advance at high rpm / light load: no published 1NZ figure found. Typical for modern gasoline engines: **~30–40° BTDC** [E]. In the MIT example, MBT at WOT is 30° BTDC (see §3).
- Crankshaft position sensor: **variable reluctance (pickup coil, 2-wire)**, timing rotor **36-2** (34 real teeth, 2 missing as the reference gap). [V] Haltech URL above. Toyota prefers VR crank sensors: automotivetechinfo PDF above.
  - 36-2 means 360/36 = **10° of crank per tooth**. The ECU interpolates between teeth. [C]
- Camshaft position (VVT/G) sensor: reluctor on the intake camshaft, **3-tooth** pattern. [V] Haltech URL above.

## 2. Coil physics (generic COP; Toyota publishes no turns/resistance for 1NZ coils)
- Primary resistance: **0.3–1.0 Ω** for single/dual-spark coils; secondary **8–19 kΩ**; turns ratio **~1:100**. [V] Hella TechWorld "Ignition coil", search-reported (page 404 on direct fetch): https://www.hella.com/techworld/us/Ignition-coil-2886/
- Turns example: **140 primary turns, >12,500 secondary turns (≈1:89)**. [V] US patent 4,163,437 https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4163437
  - Typical turns ratio **1:50 to 1:100**. [V] US patent 6,850,070 https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6850070
  - On screen: "primary ~100–200 turns, secondary ~10,000–20,000 turns" [E], consistent with the patents.
- How the voltage is made: when the transistor cuts the primary current, the primary flies back to a few hundred volts (clamped by the igniter). The secondary then sees about turns ratio × that voltage.
  - Example: a 70:1 coil with a 467 V Zener clamp gives V2 ≈ **32 kV**. [V] patent result in the same USPTO set
  - Check: 467 V × 70 = 32,690 V ≈ 32.7 kV [C]
  - Vietnamese reference: a "biến áp xung" turns "vài trăm Volt" into "15..30kV". [V] https://kythuat.upt.edu.vn/uploads/news/2021_06/giao_trinh_he_thong_dien_dong_co_phan_1_5121.pdf
- Secondary voltage available: modern coils **15 kV (lawn-mower) to 40 kV**. [V] https://en.wikipedia.org/wiki/Ignition_coil
- Voltage needed to jump the gap (firing line): **~6–12 kV** under typical running. [V] US patent 6,850,069 https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6850069
  - Example capture: 13.5 kV. [V] https://www.picoauto.com/library/automotive-guided-tests/multi-cop-primary-vs-secondary (search-reported)
  - This leaves a reserve of ~2–3× [C/E]: 30 kV ÷ 10–15 kV.
- Burn (spark-line) voltage after breakdown: **~1–2 kV** [E]. Sources say only that it is much lower than firing kV and falls during the burn.
- Spark (burn) duration: **~1–3 ms**, usually **1.5–1.75 ms**. Good spark needs ≥0.8 ms. [V] USPTO 6850069 / patent set above.
- Dwell: **~2–4 ms**, varied by the ECU/igniter. Dwell is shortened at low rpm and lengthened at high rpm. [V/E] technician source via search; Toyota dwell logic per automotivetechinfo PDF above.
- Primary current at end of dwell: igniter-limited. Typically **~6–10 A** [E]. Pico's example reaches about 10 A.
  - Toyota case: a faulty coil drew **14 A** while healthy coils were **≤12 A** (amp-clamp on the coil fuse). [V] automotivetechinfo PDF
  - Without limiting: 14 V ÷ 0.7 Ω = 20 A [C]. That is why current limiting is needed.
- Stored energy: E = ½·L·I². With L ≈ 3 mH [E] and I = 7 A: E = 0.5 × 0.003 × 49 ≈ **74 mJ** [C on E inputs]. Typical spark energy is "tens of mJ" [E].

## 3. Combustion timing — why fire early
- Burn duration (modern fast-burn engine, medium speed, part load). [V] MIT 2.61 Lec. 9 https://web.mit.edu/2.61/www/Lecture%20notes/Lec.%2009%20SI%20engine%20combustion%20I.pdf
  - 0–10% mass burned (flame development) **~15° CA**
  - 0–50% **~25°**
  - 0–90% **~35°**
- Speed effect: in crank degrees, burn duration grows only about **rpm^0.2**. Turbulence speeds the flame, but each degree has less time. [V] MIT
  - So the spark must start earlier, in degrees, as rpm rises. That is why advance increases with rpm.
- Load effect: at high load (dense charge, higher pressure and temperature) the flame burns faster and the knock risk is higher. Advance is therefore reduced at high load; at light load (lean density, slow burn) it is increased. [E/standard theory; MIT: "MBT depends on speed, load, EGR, λ, temperature"]
- MBT (Maximum Brake Torque timing):
  - At MBT, 50% burned falls at ~**7–9° ATDC** and peak pressure ~**15° ATDC**. [V] US patent 7,086,382 https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7086382
  - MIT example at WOT: over-advanced 50° BTDC, **MBT 30° BTDC**, retarded 10° BTDC. Retarding 5–7° from MBT costs only ~1% torque. [V] MIT
- Too early: compression fights the burn, heat loss rises, and there is **knock** (kích nổ). Too late: heat is released during expansion, so power is lost and exhaust temperature rises. [V] MIT
- Conversions: 1000 rpm = **6° CA per ms** [V] MIT.
  - At 3000 rpm: 3000/60 = 50 rev/s × 360° = 18,000°/s → **1 ms = 18° crank** [C]
  - 0–50% burn at 3000 rpm ≈ 25° ÷ 18°/ms ≈ **1.4 ms** [C]
  - At 6000 rpm, 1 ms = 36° [C]

## 4. Numbers at 3000 rpm (4-stroke, 4 cylinders)
- 3000 rpm = 50 rev/s. Each cylinder fires once per 2 revolutions → **25 sparks/s per cylinder** [C]
- 4 cylinders × 25 = **100 sparks/s** for the engine. One spark every **10 ms**; the same cylinder fires every **40 ms** [C]
- Between sparks: 720° ÷ 4 = **180° crank** [C] (order 1-3-4-2)
- Spark lasts ~1.5 ms; at 3000 rpm that is 1.5 × 18 ≈ **27° of crank rotation** [C]
- Plug tip temperature:
  - Self-cleaning ≥ **~450 °C**; pre-ignition risk above **800 °C**. [V] https://www.ngksparkplugs.com/about-ngk/spark-plug-basics
  - NGK AU gives 450–870 °C as the operating window.
- Spark kernel:
  - Maly *assumed* **~60,000 K** in breakdown, estimated from current via Ohm's law.
  - Interferometry (Reinmann & Akram): **~30,000 K at 1 µs**, 23,000 K at 5 µs.
  - [V] literature reviews found via search: https://publikationen.bibliothek.kit.edu/1000117915/86298913 ; https://www.osti.gov/servlets/purl/2404866 (attribution per search summary; verify before quoting)
- Flame (burned gas): T_b ≈ **2800 K**, unburned ≈ 700 K at λ=1. [V] MIT Lec. 9

## 5. Vietnamese textbook terminology (GDPT 2018)
**Where the topic sits**
- Kết nối tri thức (KNTT), Công nghệ 11 – Công nghệ cơ khí: ignition is inside **Bài 20 "Các hệ thống trong động cơ đốt trong"** (tr.99–108), figure **Hình 20.10**. [V] https://loigiaihay.com/giai-bai-20-sgk-cong-nghe-co-khi-11-ket-noi-tri-thuc-a146620.html
- Cánh diều (CD): **Bài 22 "Hệ thống đánh lửa và hệ thống khởi động"** (tr.98–101), figure Hình 22.1. [V] https://loigiaihay.com/giai-bai-22-sgk-cong-nghe-co-khi-11-canh-dieu-a149847.html

**Exact phrases (from solution pages that quote the books)**
- Types:
  - **"hệ thống đánh lửa thường, dùng acquy"** (KNTT Hình 20.10, with "tiếp điểm", "lò xo") vs **"hệ thống đánh lửa điện tử"**. KNTT drawback of the conventional system: "Hoạt động không tốt ở chế độ quay vòng cao và thấp, khởi động khó hơn so với hệ thống đánh lửa điện tử."
  - CD: "hệ thống đánh lửa thường" / "hệ thống đánh lửa điện tử". In the electronic system an **"IC đánh lửa"** and a control unit replace the cam + contact points ("cam (7), tiếp điểm KK', lò xo (8), tụ điện C").
- Function (CD): "Hệ thống đánh lửa tạo ra tia lửa điện cao áp tại **bugi** để đốt cháy hoà khí trong xilanh động cơ xăng" … "đúng thời điểm".
- Parts (CD, conventional): "ắc quy, **biến áp đánh lửa**, bộ phận tạo xung, **bộ chia điện**", mạch sơ cấp, mạch cao áp, bugi, khoá điện; **cuộn sơ cấp / cuộn thứ cấp**.
- Principle (CD): the cam opens the points, the primary current drops to zero, the magnetic flux changes fast, and the secondary induces "suất điện động cảm ứng có điện áp cao".
- Timing (CD): "phải tạo ra tia lửa điện **trước khi piston** … **điểm chết trên**". Standard abbreviation **ĐCT** (điểm chết trên), ĐCD (điểm chết dưới).
- KNTT: "Chi tiết đặc trưng của hệ thống đánh lửa … là bugi."

**Accepted technical terms** (VN vocational texts; [V] kythuat.upt.edu.vn PDF above)
- **góc đánh lửa sớm** (θ, độ trước ĐCT)
- bô bin = biến áp đánh lửa (ignition coil)
- **IC đánh lửa / igniter** (hộp điều khiển đánh lửa)
- **ECU** (bộ điều khiển điện tử)
- **cảm biến vị trí trục khuỷu** (tín hiệu NE)
- cảm biến vị trí trục cam (tín hiệu G)
- cảm biến kích nổ
- hệ thống đánh lửa trực tiếp (DIS, không bộ chia điện)
- hệ thống đánh lửa có tiếp điểm / **không tiếp điểm** (older textbook wording)
- khóa điện, ắc quy

## 6. "Wow" figures for on-screen text (verifiable)
1. **12 V → ~30,000 V** in a fraction of a millisecond (coil ratio ~1:100, available 15–40 kV). [V Wikipedia/Hella]
2. **100 tia lửa mỗi giây** at 3000 v/ph in a 4-cylinder engine (25 per cylinder). [C]
3. **1 ms = 18° trục khuỷu** at 3000 v/ph. That is why the spark comes early: **8–12° trước ĐCT** at idle on the 1NZ-FE. [C + V]
4. The spark jumps a gap of only **1,0–1,1 mm**, and the first plasma reaches **~30,000 K** (≈5× the Sun's surface, ~5,800 K [V] https://science.nasa.gov/sun/facts/). [V, kernel figure with caveat above]
