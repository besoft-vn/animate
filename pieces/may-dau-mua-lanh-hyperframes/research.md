# Research: "Máy dầu mùa lạnh" (why diesels start hard in the cold, and what fixes it), about 60 s vertical, no narration
Tags: [V] verified, URL given · [C] computed, calculation shown · [E] estimate, typical value or recalled correlation, not checked against a primary source.
Consistency with `pieces/dong-co-diesel-hyperframes/`: same reference engine (Yanmar TF120 class, ε = **17,7**, DI, 2400 rpm) and same method
(polytropic, p₁ = 1 bar). The earlier video's hero number, **≈556 °C at 30 °C intake**, is the "warm" baseline here. Diesel autoignition 210 °C [V] (same source as before:
https://www.engineeringtoolbox.com/fuels-ignition-temperatures-d_171.html).

Realistic Vietnam framing:
- Northern mountain winters reach about 0 °C to −4 °C, with frost (băng giá).
  - Mẫu Sơn summit reached −1 °C with frost on the morning of 23/1/2025 [V] https://baoquocte.vn/dinh-fansipan-bang-gia-phu-trang-299778.html (search extract).
  - Sa Pa town reached −3,2 °C on 24/1/2016; Mẫu Sơn −4,2 °C (1/2016) and −3,8 °C (12/2018) [V, secondary/tourism site] https://www.vietnamtourism.com/vi/thoi-tiet-lanh-nhat-tung-uoc-ghi-nhan-tai-viet-nam-la-gi
  - Fansipan peak can go below −6 °C [V, year not stated] https://baolaocai.vn/nhiet-do-tren-dinh-fansipan-xuong-am-6-do-c-cay-coi-dong-bang-trang-xoa-post396005.html
  → Use **"−5 °C"** as the "cold" case on screen (a rounded, plausible worst case for Sa Pa / Mẫu Sơn / Hà Giang). Also show **0 °C** and **−10 °C** in the table.
  A trucker sleeping in a cab at a pass at −10 °C is outside normal VN experience, so don't feature it.
- Trucks crossing from China: the Chinese standard defines winter grades by region. A truck fuelled in Guangxi in winter may carry 0# or −10# fuel (see §3).
  A truck that has just filled with Vietnamese DO at the border does not get a "winter grade" because Vietnam has none (see §3).

---

## 1. Why cold hurts compression ignition

### 1a. End-of-compression air temperature vs intake temperature [C]
T₂ = T₁·ε^(n−1), ε = 17,7, p₂ = ε^n bar (p₁ = 1 bar). 17,7^0,30 = 2,371; 17,7^0,35 = 2,734.

| Intake | n = 1,35 (warm engine, running) | n = 1,30 | n = 1,25 (cold walls + slow cranking, illustrative [E]) | n = 1,20 (very cold, worst case [E]) |
|---|---|---|---|---|
| 30 °C | **556 °C** (48,4 bar) | 445 °C (41,9 bar) | 349 °C (36,3 bar) | 265 °C |
| 0 °C | 474 °C | 374 °C | 287 °C | 212 °C |
| −5 °C | **460 °C** | 362 °C | 277 °C | 203 °C |
| −10 °C | 446 °C | 350 °C | 267 °C | 194 °C |

How to read it:
- With the same exponent, going from 30 °C to −5 °C intake lowers T₂ by about **96 K** (556 → 460 °C). T₂ is proportional to absolute T₁: (268/303) = 0,885, so T₂ falls by about 12 % in kelvin. [C]
- That is still well above 210 °C. **The intake air alone does not explain a no-start.** The real cause is that during cranking the exponent itself drops, because:
  1. **Cold walls steal heat.** At cranking speed the charge sits in a cold cylinder for a long time.
     BERU: "it is the low starting revs that have more serious consequences. Due to the long dwell time of the charge, the loss of temperature and pressure is much greater than, for example, when idling." [V] https://www.techtips.ie/BERU/all-about-glow-plugs.pdf (p.5)
  2. **Blow-by.** Air leaks past the rings and valves. At 150 rpm one compression stroke takes ≈200 ms instead of ≈12,5 ms at 2400 rpm (16× longer) [C: 60/150/2 vs 60/2400/2], so more air escapes and peak pressure falls.
     The effect behaves like a lower effective ε: with ε_eff 15 and n 1,25 you get 264 °C at 0 °C intake [C, illustrative].
  3. **Fuel spray hits cold metal and cold air.** Droplets evaporate slowly, which lengthens the ignition delay. [E, standard textbook]
- So the hero contrast for the video is **556 °C (warm running) vs ≈280 °C (cold cranking at −5 °C)** [C with n 1,25 = E].
  Equivalently, keep it simple with one exponent: **556 → 460 °C** "chỉ vì không khí lạnh" (only from cold air), then show heat leaking into the cold walls to push it lower.
  I recommend the second option: the 556/460 pair is [C] with the same model as the first video, and the further drop is shown qualitatively (arrows of heat into blue walls), without a hard number.

### 1b. Why 210 °C is not enough: ignition delay needs margin
- The 210 °C autoignition figure is measured at 1 atm with a long wait (seconds to minutes) [V engineeringtoolbox; caveat already in the first video's research].
  In an engine the fuel must ignite within a few ms, while the piston is near TDC.
- Ignition delay rises steeply as temperature falls. Using the classic Wolfer correlation τ(ms) ≈ 0,44·p^−1,19·exp(4650/T) (p in bar, T in K) [E: correlation recalled, coefficients not verified against Wolfer 1938]:
  | Case | T₂, p₂ | τ |
  |---|---|---|
  | warm running, 30 °C, n 1,35 | 829 K, 48 bar | **≈1,2 ms** (matches the first video's ≈1 ms) |
  | running, −5 °C, n 1,35 | 733 K, 48 bar | ≈2,5 ms |
  | cranking, 0 °C, n 1,25 | 560 K, 36 bar | **≈25 ms** |
  | cranking, −10 °C, n 1,25 | 540 K, 36 bar | ≈34 ms |
  At 150 rpm the crank turns 0,9°/ms [C], so 25–34 ms ≈ 22–30° of crank. By then the piston is well down the expansion stroke, the air has cooled further, and the fuel never lights.
  This is illustrative [C on an E formula]. **Use only the qualitative message on screen** ("lạnh → trễ cháy dài → không kịp cháy").
- When cold fuel finally does ignite, a lot of it has accumulated. It burns abruptly, giving loud cold knocking.
  BERU: "Knocking during cold-start of a diesel engine is caused by an increased ignition delay when the engine is cold. The fuel ignites abruptly, and the engine knocks." [V] BERU PDF p.8

### 1c. White smoke vs black smoke
- **White (or bluish-white) smoke at cold start** = unburned or partly burned fuel that re-condenses into a mist of droplets. Cause: "too low an ignition temperature" [V] BERU PDF p.8 ("white or blue smoke … result of incomplete combustion of the fuel, resulting from too low an ignition temperature").
  Trade press: "the combustion chamber is too cold to allow proper combustion, and the partially burned fuel is exhausted as white vapor" [V] https://www.trucknews.com/features/cut-through-the-smoke/ (search extract).
  The fuel accumulated during cranking plays a major role [V, abstract] https://www.osti.gov/biblio/287760
- Normal cold-start white smoke **disappears as the engine warms**. If it persists, suspect coolant in the cylinder (also white, sweet smell) or a faulty injector or glow plug [V, vendor/trade] https://www.uti.edu/blog/diesel/what-causes-white-smoke-from-diesel-engines
- **Black smoke** = soot. Fuel did burn, but without enough air (overload, clogged air filter, over-fuelling) [E, standard; consistent with https://us.bddiesel.com/blogs/r-d-blog/diesel-smoke-colors-decoded-black-blue-white-symptoms-explained].
  Visual rule for the video: **white = "dầu chưa cháy"** (fuel not burned yet); after the start the smoke goes white → thin grey → clear. Do not show black smoke except as a one-off contrast (or drop it).
- Post-glow cut smoke opacity by "up to 40 %" in BERU's test [V] BERU PDF p.8.

---

## 2. Glow plugs (bugi sấy / bugi xông) and intake heaters

### 2a. Construction (metal-sheathed, self-regulating pencil type) [V] BERU PDF p.6–7
- Plug body (threaded, steel) → glow tube (sheath, corrosion-resistant, pressed gas-tight into the body) → inside: **heating coil** at the tip plus **regulating coil** in series behind it, toward the connecting bolt.
- Heating coil: resistance roughly independent of temperature; it makes the hot zone at the tip.
  Regulating coil: "resistance has a large temperature coefficient". As it heats, its resistance rises and cuts the current, so the plug **regulates itself and cannot overheat**.
- Both coils are packed in "compressed, electrically insulating but highly heat-conductive ceramic powder" (magnesium oxide is the usual powder [E]), "as if it was cast in cement".
- Sequence: high current first, the tip glows; within 2–5 s the glow spreads up the rod; the regulating coil heats and the current drops.
- Diameter in modern engines can be <3 mm [V] p.6.

### 2b. Temperatures and times
- "The heating element of a modern glow plug reaches a temperature of over **1,000 °C within only a few seconds**." [V] BERU p.4
- Fast systems: "1,000 °C are reached in 1-2 seconds" [V] BERU p.10 (ISS system).
- Ceramic glow plugs: up to **1,300 °C**, heat-up under 3 s [V] https://borgwarner.com/aftermarket/diesel-cold-start-ignition/ceramic-glow-plugs
- Patent benchmark: 1000 °C in about 2–3 s at 11 V; operating range 1000–1300 °C [V] patents via https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8153936 (search extract).
- Hero number suggestion: **"≈1.000 °C trong vài giây"**. Visually this is far above the ~460 °C cold air, and it gives the fuel spray a hot spot to ignite on.

### 2c. Glow phases and the dash light [V] BERU p.7
- Pre-glow **2–7 s** → start-glow ≈2 s (while cranking) → **post-glow (after-glow) up to ≈180 s** (3 min), until coolant ≈70 °C.
- Glow time depends on temperature: at 0 °C ≈2 s, at −5 °C ≈5 s, at −10 °C ≈7 s (BERU GN plugs) [V] p.8. Use **"−5 °C: chờ ≈5 giây"** as a nice small number.
- Dash light: a yellow coil symbol (cuộn dây xoắn / lò xo) lights when the key is ON. The rule: **wait until it goes out, then crank**.
  Vietnamese press describes this light and advises switching the key on/off a few times before starting in cold weather [V] https://nguoiquansat.vn/xe-may-dau-kho-khoi-dong-hon-xe-xang-khi-gap-lanh-khac-phuc-the-nao-112970.html
- Post-glow purpose: keeps combustion stable, so there is less white smoke and less knocking while the engine warms [V] BERU p.8.

### 2d. Which engines have them
- **Indirect injection (prechamber / swirl chamber, buồng cháy phụ):** glow plugs are "indispensable … even in the frequently occurring temperature range of 10–30 °C" [V] BERU p.4.
  Reason: large chamber surface area loses heat; ε is higher to compensate (e.g. Kubota RT80M ε 23:1 [V] in the first research file).
- **Direct injection:** "Since the start quality deteriorates considerably at below freezing point, the glow plug is also used as cold start aid for direct-injection diesel engines" [V] BERU p.4.
- **Small hand-crank DI singles (Yanmar TF, Vikyno, Kubota RT-type "máy nổ"):** typically **no glow plug**. They start by hand crank with the **decompression lever** (cần giảm áp), which lets you spin the flywheel up to speed and then drop compression [V for the lever's function] https://manualslib.com/manual/1041663/Yanmar-1gm.html?page=108.
  Some Yanmar units carry a "Thermostart" intake flame aid, and one Yanmar manual recommends a coolant heater below about −12 °C [V, search extract, model family not TF] (tractorbynet threads cited above).
  I could not confirm what the TF120 manual says for cold starts → [E]: "no glow plug; uses decompression + hand crank; flywheel inertia".
- **Trucks (large DI):** often use an **intake air heater / grid heater** (sấy khí nạp: an electric grid in the intake manifold) instead of or as well as glow plugs.
  - Cummins 6.7 (Ram): "Wait To Start" light below 19 °C (66 °F); waits up to ~30 s at −29 °C [V] https://www.manualslib.com/manual/1179525/Ram-2014-5500.html?page=208 and https://blog.genosgarage.com/2015/02/ram-turbo-diesel-cold-weather-tips/
  - Flame-start plugs on commercial vehicles: pre-heat 15–20 s, post-flame up to 6 min [V] https://borgwarner.com/aftermarket/diesel-cold-start-ignition/commercial-vehicle-glow-plugs
  - Chinese trucks (Weichai, Yuchai) commonly have an intake heater (进气预热 / grid) [E, not verified per model].

---

## 3. Fuel gelling (dầu đông / "dầu bị sáp")

### 3a. What happens
- Diesel contains long straight-chain hydrocarbons (n-paraffins, "sáp parafin"). They crystallise as the fuel cools [V] https://en.wikipedia.org/wiki/Winter_diesel_fuel ("solid wax particles giving it a cloudy appearance"; "clogs filters and injectors").
  Typical n-paraffin content is roughly 10–30 % [E].
- Three temperatures, from warm to cold:
  1. **Cloud point (điểm vẩn đục):** first wax crystals appear and the fuel looks hazy.
  2. **CFPP (cold filter plugging point, nhiệt độ bít lọc):** the crystals plug a standard 45 µm test screen [E for screen size; method SH/T 0248 / EN 116 / ASTM D6371 [V]] → in a vehicle, **the fuel filter clogs and the engine starves**.
  3. **Pour point (điểm chảy / điểm đông đặc):** the fuel no longer pours; it is gel.
  CFPP lies "some degrees above" pour point [V] Wikipedia Winter diesel fuel. Cloud point is often within a few °C of CFPP [V, secondary] (digitalrefining.com extract above).
- Wax crystals are flat plates or needles that stack on the filter paper like a felt mat. Fuel flow drops → the engine stalls minutes after starting, or won't start [E for crystal shape; V for filter plugging].
  **Visual: a fuel filter element with a growing white wax layer; flow particles slow, then stop.**

### 3b. Vietnam: QCVN 01:2022/BKHCN (in force 1/2/2023, mandatory from 15/6/2023)
- Diesel and B5 diesel: **pour point (điểm chảy / điểm đông đặc), not higher than +12 °C in summer and +3 °C in winter**.
  The current text defines summer as May–October and winter as November–April.
  A 2026 draft amendment keeps the values and changes the seasons to summer 1/4–31/10 and winter 1/11–31/3.
  [V] Comparison table of the draft amendment (quotes the current text): https://datafiles.chinhphu.vn/cpp/files/duthaovbpl/2026/Thang3/4.-bang-so-sanh-thuyet-minh-noi-dung-sd-qcvn-xang-dau.docx
  QCVN 01:2022 itself: https://luatvietnam.vn/cong-nghiep/quy-chuan-viet-nam-qcvn-01-2022-bkhcn-238303-d3.html (full table behind login).
- The grades are DO 0,05S-II and DO 0,001S-V. I found **no cloud point or CFPP limit** in the Vietnamese standard, only the pour point.
- Implication [C/E]: the legal winter limit is a pour point of +3 °C. **A fuel that just meets the limit could already be waxy at 0 °C to −5 °C in Sa Pa or Mẫu Sơn.**
  Real market fuel is usually better than the limit, but I have no data. Phrase it on screen as "dầu thường: có thể đặc lại gần 0 °C" (ordinary diesel can thicken near 0 °C), not as a hard figure, or quote the standard: "Quy chuẩn VN: điểm chảy ≤ +3 °C (mùa đông)".
- Vietnam sells **no winter grade**; the same DO is sold nationwide [E: no seasonal grade exists in QCVN beyond the pour-point season split].

### 3c. China: GB 19147 (车用柴油) grades by 凝点 (solidifying point, roughly pour point) [V] GB 19147 draft for comment (the same table as the 2016 standard [E]): https://www.gov.cn/xinwen/2016-06/23/5084705/files/1d63f374415f47cba97e91298c49ec97.pdf

| Grade | 凝点 max | CFPP max | For regions whose minimum temperature (10 % risk) is above |
|---|---|---|---|
| 5# | 5 °C | 8 °C | 8 °C |
| 0# | 0 °C | 4 °C | 4 °C |
| **−10#** | −10 °C | **−5 °C** | −5 °C |
| **−20#** | −20 °C | **−14 °C** | −14 °C |
| −35# | −35 °C | −29 °C | −29 °C |
| −50# | −50 °C | −44 °C | −44 °C |

The grade name gives the solidifying point; the CFPP is what actually tells you the lowest usable temperature. **−10# is meant for places that stay above −5 °C**, which matches the Vietnamese mountain worst case.
Story hook: "Bên kia biên giới, mùa đông bán dầu −10#" (across the border, −10# diesel is sold in winter).

### 3d. Europe: EN 590 [V] https://en.wikipedia.org/wiki/EN_590 , https://dieselnet.com/standards/eu/fuel_automotive.php (extract)
- Temperate grades by CFPP: A +5, B 0, C −5, D −10, E −15, F −20 °C. Arctic classes 0–4: CFPP −20, −26, −32, −38, −44 °C.
- Real examples: UK cloud point 3 °C summer / −5 °C winter; German/French summer CFPP 0 °C [V] Wikipedia Winter diesel fuel.

### 3e. Remedies
- **Winter diesel** (lower-paraffin cut or kerosene-like blend) [V].
- **Anti-gel / flow-improver additives (phụ gia chống đông):** they don't stop wax forming, but keep crystals small so they don't form clogging flakes.
  They **must be added above the cloud point** (before the cold night), and overdosing can reverse the effect [V] Wikipedia Winter diesel fuel.
  The Vietnamese press notes that diesel sold in Europe contains such additives [V] VnExpress below.
- **Fuel heaters:** electric heaters in the tank, lines or filter. A filter heater lets summer diesel (CFPP −7 °C) run at −20 °C, but cannot melt wax in the feed line [V] Wikipedia.
  Warm return fuel from the injection pump helps once the engine runs [V] same.
- Park out of the wind / in a shed; keep the tank full (less condensation) [E].
- Vietnamese press advice (VnExpress, 30/1/2019, story of a truck driver lighting paper under a truck in snow in Turkey) [V] https://vnexpress.net/tai-xe-chat-giay-dot-lua-duoi-gam-xe-tai-3875712.html:
  restart the engine periodically during long stops; if it still won't start, drain and replace the fuel; if heating is unavoidable, use **non-flame heat such as hot water**.

### 3f. Folk fixes to warn against
- **Lighting a fire under the tank or filter (đốt lửa, khò ga dưới bình dầu):** VnExpress quotes that you cannot tell how hot the fuel gets.
  Heating a closed tank makes the vapour expand and builds pressure that the vent may not relieve: "Rủi ro ở đây là khi đốt nóng, lượng khí bay hơi trong bình giãn nở tạo áp suất lớn" [V] VnExpress above.
  Also: rubber fuel hoses, wiring and plastic parts sit right there; the cab can catch fire [E].
  Viettimes ran a similar story ("tài xế đốt lửa nướng bình xăng dầu vì rét buốt") [V title] https://viettimes.vn/tai-xe-dot-lua-nuong-binh-xang-dau-vi-ret-buot-post17846.html
- **Adding petrol (đổ xăng vào dầu):** it lowers the flash point, so the tank vapour becomes flammable (petrol flash point ≈ −40 °C vs diesel ≥ 55 °C [E]).
  It also removes lubricity. "High-pressure pumps rely on diesel for lubrication, so gasoline causes wear and eventual failure"; common-rail and unit-injector makers prohibit diluting diesel with kerosene or petrol [V] Wikipedia Winter diesel fuel.
  Old practice (up to 20 % petrol, allowed by some makers in Europe) is obsolete since the 1990s for DI engines [V] same.
- **Ether starting spray ("bình xịt khởi động"):** can cause violent knock; never use it together with glow plugs or intake heaters [E: standard manufacturer warning, not verified here]. Probably leave out of the video.

---

## 4. Oil viscosity and the battery: cranking speed

### 4a. Oil thickens
- Shell Rimula R4 X **15W-40** (a common truck/tractor oil in VN): KV **109 mm²/s at 40 °C, 14,7 mm²/s at 100 °C**, VI 139; CCS **6700 mPa·s at −20 °C** [V] https://cdn.shopify.com/s/files/1/0795/3943/7867/files/Rimula_R4_X_15w40_CI-4_TDS.pdf (Shell TDS v5.0, 2018, search extract).
- Extrapolation to cold with the Walther/ASTM D341 equation from the two KV points [C, rough: multigrade oils deviate at low temperature]:
  | | 100 °C | 40 °C | 0 °C | −5 °C | −10 °C |
  |---|---|---|---|---|---|
  | 15W-40 (R4 X) | 15 | 109 | **≈1300** | ≈2000 | ≈3100 mm²/s |
  | 5W-30 (typical KV40 70 / KV100 12 [E]) | 12 | 70 | ≈580 | ≈830 | ≈1200 mm²/s |
  → At 0 °C a 15W-40 is about **90× thicker than at operating temperature** (1300/14,7) [C]. A 5W-30 is about 2× thinner than the 15W-40 at 0 °C [C].
  Hero number: **"dầu nhớt đặc gấp ~90 lần"** (marked "ước tính").
- SAE J300 low-temperature limits (1999 table): 15W cranking ≤ 7000 mPa·s at −20 °C, pumping ≤ 60 000 at −25 °C; 5W cranking ≤ 6600 at −30 °C, pumping ≤ 60 000 at −35 °C [V] https://engineersedge.com/lubrication/sae_j300_motor_oil__15858.htm , https://wiki.anton-paar.com/en/sae-viscosity-grades/
  Meaning: the "W" number = the coldest temperature at which the oil still cranks and pumps acceptably. 15W is fine in Vietnam even at −5 °C [C: well above −20 °C], so **oil is a minor factor in VN**. It is a supporting beat at most.
- Other source: at −18 °C a conventional 10W-30 can be 10–20× more viscous than at operating temperature [V, vendor] (batterytender / search extract above). This seems low compared with my Walther estimate. Use "nhiều chục lần" (tens of times) if unsure.

### 4b. Battery
- Lead-acid battery cranking output vs temperature (fully charged): **100 % at 27 °C, 65 % at 0 °C, 40 % at −18 °C**, 20 % at −29 °C [V] US Army TM table https://firetrucksandequipment.tpub.com/TM-5-4210-230-14P-1/css/TM-5-4210-230-14P-1_458.htm
  Midtronics agrees (≈40 % at −18 °C) [V] https://www.midtronics.com/blog/what-happened-to-a-car-battery-in-cold-weather/
- At the same time the engine needs more power: about 165 % at −18 °C per Batteries Plus [V, vendor] https://www.batteriesplus.com/buying-guides/cold-battery-science (other vendors give 155–250 %).
- **CCA (Cold Cranking Amps):** the current a 12 V battery can deliver at **−18 °C (0 °F) for 30 s** while staying above 7,2 V. CA is the same test at 0 °C [V for the temperatures] https://www.renogy.com/blogs/buyers-guide/what-are-cold-cranking-amps (search extract).
  (The 7,2 V threshold is [E], standard SAE J537 definition.)
- Cranking speed needed: "Most diesel engines need a minimum cranking speed of **150 rpm**" [V] https://mitchell1.com/shopconnection/diagnosing-diesel-no-start-problems/
  Older SAE work used ≈100 rpm at −29 °C as the target [V, abstract] https://saemobilus.sae.org/papers/cranking-power-torque-requirements-subzero-temperatures-430146
  Typical healthy cranking is ≈200–250 rpm [E].
- Combining at 0 °C [C/E]: battery 65 % × the extra oil drag → cranking speed can fall from ≈200 rpm toward ≈120–150 rpm.
  Slower cranking → longer dwell → more heat loss and blow-by (§1a) → colder compression. **It is a vicious circle (vòng luẩn quẩn):** the more you crank, the weaker the battery gets.
  Also, glow plugs draw a large current (≈10–20 A each [E]), so a weak battery also weakens the glow plugs.

---

## 5. Folk practices in Vietnam (only what I could verify)
- Turning the key ON/OFF several times so the glow plug heats before cranking (diesel cars) [V] nguoiquansat article above.
- Restarting a parked truck periodically on long cold stops; hot water instead of fire [V] VnExpress above.
- Lighting fires under trucks happens (international video, reported in VN press) and is warned against [V].
- **Not verified:** covering the radiator with cardboard (che két nước), electric block heaters in VN, keeping the tractor in the kitchen or shed, putting the battery indoors overnight.
  Plausible and common worldwide [E], but I found no VN source. Leave them out, or show "che két nước" only if the editor accepts [E].

---

## 6. Story beats (≈60 s, 1080×1920, channel rule §1b: outside → key part → how it works → add parts one at a time → outside)
Colour code (keep consistent with the diesel video): **cold = icy blue / cyan**, hot air/flame = orange, fuel = amber-yellow (wax = milky white), electric = yellow coil glow.
Reference machine: a small Vietnamese truck (or a máy cày/công nông with the TF-type engine). **Recommended: a light truck (xe tải)**, because it has glow plugs, a dash glow light and a battery, so all beats fit one machine. The TF hand-crank engine has no glow plug; mention it only in caveats.

| # | t (s) | Title (≤4 words) | Subtitle (≤36 chars) | Hero number | Visuals |
|---|---|---|---|---|---|
| 1 | 0–7 | **Sáng −5 °C** | Xe tải đề mãi không nổ | **−5 °C** | Outside, real speed. A truck at a mountain pass at dawn, frost on the windshield and grass, breath vapour. Starter grinds, a puff of **white smoke** from the exhaust, the engine dies. Label "khói trắng". Thermometer badge −5 °C. |
| 2 | 7–16 | **Nén lạnh hơn** | Không khí lạnh → nén ít nóng | **556 → 460 °C** | Cut into the key part only: one cylinder, piston, chamber (all else hidden). Split screen or toggle: 30 °C intake → 556 °C (orange); −5 °C intake → 460 °C (paler). Same piston stroke, same 48 bar. Slow motion label "chậm lại". |
| 3 | 16–25 | **Vách lạnh hút nhiệt** | Đề chậm, nhiệt thoát ra vách | **150 vòng/phút** (or none) | Same cylinder, walls frosty blue. Heat arrows flow from the air into the walls; a little air leaks past the rings (blow-by). Air temperature bar drops toward the "dầu tự cháy ~210 °C" line, but the margin is shown shrinking, not crossed. Fuel spray arrives: droplets stay unlit, then leave as white mist (links to scene 1's smoke). Hero: "đề 150 v/ph" or "trễ cháy ×20" (E). Pick one. |
| 4 | 25–35 | **Bugi sấy** | Đầu nóng ~1.000 °C trong vài giây | **1.000 °C** | Add part 1: the glow plug slides into the chamber (cutaway: sheath, heating coil at the tip, regulating coil behind). Dash icon (yellow coil) lights, countdown "≈5 s ở −5 °C", icon goes out. The tip glows orange-white; spray touches the hot spot and ignites; a flame front spreads. |
| 5 | 35–44 | **Dầu đông sáp** | Sáp parafin bịt kín lọc dầu | **+3 °C** (QCVN winter pour point) | Add part 2: zoom to the fuel filter. Amber fuel cools, white wax plates appear (vẩn đục) and stack on the filter paper; flow particles slow to a stop. Small tag "QCVN: điểm chảy ≤ +3 °C (mùa đông)". Then the fix: "dầu mùa đông −10# / phụ gia" and a filter heater warming it; wax dissolves, flow resumes. Big crossed-out icon: 🔥 under the tank ("không đốt lửa"); keep it to one line. |
| 6 | 44–51 | **Nhớt đặc, ắc quy yếu** | Ắc quy chỉ còn ~65 % ở 0 °C | **65 %** | Add part 3 (optional): battery gauge drops 100 → 65 %; starter motor spins slowly; oil drips thick like honey. Show it as one combined "cranking" beat. |
| 7 | 51–60 | **Nổ máy!** | Đủ nóng là dầu tự cháy | **20 lần nổ/giây** (callback) or **✓** | Back outside, real speed. Glow light out → crank → diesel clatter → brief white puff that thins to clear. Truck pulls away over frosty road. End card, one sentence: "Mùa lạnh, máy dầu cần thêm nhiệt: bugi sấy, dầu không đông, ắc quy khỏe." |

If too long, drop in this order:
1. **Scene 6 (oil + battery).** It is a minor factor in Vietnam (15W oil is fine to −20 °C). Fold "ắc quy yếu" into scene 3's subtitle.
2. Merge scenes 2 + 3 into one "Nén lạnh hơn" scene (556 → 460 °C, with walls turning blue at the end).
3. Shorten scene 5 to the problem only (wax plugs the filter + "không đốt lửa"); drop the China grade.

Output/result rule (HYPERFRAMES §1 "phần kết"): the end must show the result. The engine runs by itself, and the truck drives off. Optional end-card callback to the diesel video: "Ở 30 °C: 556 °C. Ở −5 °C cần thêm bugi sấy."

### Vietnamese labels (≤3 per scene)
- xi lanh · piston · buồng cháy · vách xi lanh lạnh · lọt khí (blow-by) · khói trắng = dầu chưa cháy
- bugi sấy (also called bugi xông) · cuộn đốt · cuộn điều chỉnh · đèn báo sấy · sấy khí nạp (trucks)
- lọc dầu · sáp parafin · điểm vẩn đục · nhiệt độ bít lọc (CFPP) · điểm chảy (điểm đông đặc) · dầu mùa đông · phụ gia chống đông · sấy lọc dầu
- nhớt 15W-40 · ắc quy · CCA (dòng khởi động lạnh) · máy đề · vòng/phút
- Tags on screen: "tốc độ thật" / "chậm lại" / "ước tính" (for E numbers)

---

## 7. Sound ideas (pitched tones + short real characteristic sounds)
- Scene 1: wind bed (filtered noise, very low); **real starter grind** (rrr-rrr, slow, with a pitch drop each stroke as the battery sags), 2–3 cycles, then silence + a soft "pff" exhaust puff.
  An icy high sine (≈1,8–2,4 kHz, quiet, slow shimmer) for frost.
- Scene 2: compression tone rising in pitch with air temperature (as in the diesel video). Play the 30 °C version first (rises to a high note), then the −5 °C version, which stops **a minor third lower**. The audible "falls short" is the hero.
- Scene 3: a descending tone for heat flowing into the walls; tiny hiss for blow-by; spray "tích" with **no** ignition thump afterwards (a dull, damp click).
- Scene 4: an electric hum swelling (sawtooth-ish, filtered) as the plug heats, pitch rising to a steady note when it reaches 1000 °C; dash-light "ding" when it goes out; then ignition thump + a bright chord.
- Scene 5: fuel flow as soft bubbling pitched ticks that slow down and stop (wax). A heater hum; ticks resume. A low "buzz-no" tone on the crossed-out flame.
- Scene 6: battery as a pitch that drops 100 % → 65 % (e.g. A4 → about E4); slow starter.
- Scene 7: **real starter grind → catch → diesel clatter** (the characteristic tá-tá-tá) settling to idle, then rev as the truck pulls away. Harmonic series on the firing frequency, as in the diesel video. Resolve the background music to the major mode.
- Keep consistent with `tools/audio.mjs` normalisation used before (+10,5 dB + alimiter).

---

## 8. Caveats / unverified
- Polytropic exponents 1,25 / 1,20 for cranking are illustrative [E]; real cranking-compression temperatures depend on blow-by, wall temperature and speed. Only the 556/460 pair uses the same model as the first video.
- The Wolfer ignition-delay coefficients were recalled from memory, not checked against the 1938 source. Use the qualitative message only.
- 210 °C autoignition is an atmospheric, long-delay figure; the engine needs much more.
- QCVN 01:2022: I verified only the pour point (+12/+3 °C) via the 2026 draft comparison table. I could not open the full standard table (thuvienphapluat 403, luatvietnam login). No cloud point or CFPP limit found. Actual market fuel values are unknown.
- GB 19147 table read from the 2016 **draft for comment** (gov.cn). The published GB 19147-2016 is believed identical for these rows [E].
- EN 590 classes are from pre-2025 editions; EN 590:2025 not checked.
- Oil viscosities at 0 °C are Walther extrapolations [C]; multigrades deviate at low temperature. The 5W-30 KV values are typical, not a specific product.
- Battery percentage tables vary by source (65 % vs 60–65 % at 0 °C; 40–60 % at −18 °C).
- Glow-plug current per plug, MgO powder, ether warning, petrol flash point: [E].
- Yanmar TF120 cold-start procedure and whether it has any cold-start aid: not verified. Assumption: no glow plug.
- Temperatures: Sa Pa −3,2 °C and Mẫu Sơn −4,2 °C come from a tourism site citing records; Mẫu Sơn −1 °C (1/2025) is from the press. "−5 °C" on screen is a rounded, plausible worst case, not a measured value.
- Covering the radiator and block heaters in Vietnam: not verified, so leave them out.
- "Dầu −10#" being what Chinese trucks crossing into Lạng Sơn actually carry is plausible [E], not verified. Guangxi winters rarely need it; a truck from further north might carry it.
