# Research: "Cần gạt mưa ô tô hoạt động thế nào?" · channel "Vạn vật vận hành như thế nào" · vertical 9:16, ~55 s, no narration · reference car: B-segment sedan (Toyota Vios, 2013+)

Tags: [V] verified (with URL) · [C] calculated (working shown) · [E] estimate / typical value, NOT a Vios-specific figure. "[V, search-reported]" = seen only in search results or a seller page; the original source could not be opened. Date: 2026-12-08.
Notes are in English; text meant for the screen is in Vietnamese, in **bold** or "quotes".

## 0. Read before drawing
- Toyota publishes no service data for the Vios wiper motor (worm ratio, sweep angle, speeds). Every mechanism number in §1 is a **typical value** [E] or comes from generic wiper-motor catalogs. Do not put these numbers on screen as "Vios specs".
- The firmest number available is the **US standard FMVSS 104**: at least 2 speeds; high speed ≥ **45 cycles/min**; the high speed and one lower speed must differ by ≥ **15 cycles/min** [V] https://www.law.cornell.edu/cfr/text/49/571.104. The lower speed must be ≥ **20 cycles/min** according to an NHTSA interpretation [V, search-reported] https://www.nhtsa.gov/interpretations/9194. One cycle = **out and back**.
- **MS2** is most likely **Mita MS2 "Super Silicone"**, but a CleanBro MS2 also exists (§6). All of its "advantages" are **seller or manufacturer claims**, with no independent testing found.

## 1. Motor and drive linkage
**Motor:** 12 V **brushed DC motor** with permanent magnets. It usually has **3 brushes**: one common brush, one for low speed and one offset brush for high speed. That gives 2 speeds without a resistor [E: standard design].
- **Worm-and-wheel reduction.** The output shaft is at a right angle to the motor shaft. The worm gear "slows the speed of the motor while multiplying its torque" [V] https://www.encyclopedia.com/manufacturing/news-wires-white-papers-and-books/windshield-wiper
- **Ratio ≈ 50–80 : 1.** Catalog examples, all [V, search-reported]:
  - a 12 V wiper motor with a **48:1** worm, 35 rpm loaded, 50 rpm unloaded: https://www.walmart.com/ip/613844088
  - OSLV MRT62-35: **1/63**, 30/50 rpm: https://www.directindustry.com/prod/oslv-italia/product-38050-2688954.html
  - Bosch WDD2: ratio **76**: https://directindustry.com/prod/robert-bosch-gmbh/product-98211-2372136.html
  - Johnson Electric MO25WJ (12 V, 2-speed): **40/60 rpm** unloaded, 33 N·m stall torque: https://pdf.directindustry.com/pdf/johnson-electric/mo25wj-101/665-157425.html
  
  → Draw with **≈ 60:1** [E].
- Armature speed: 60 cycles/min × 60 = **≈ 3 600 rpm** on high [C on E]; 40 × 60 = 2 400 rpm on low [C on E]. On screen at most: **"≈ ×60"**.

**Crank and four-bar linkage (rotation → back-and-forth sweep):**
- The worm-wheel shaft carries a **crank** that turns **continuously in one direction**. Its tip drives a **connecting rod**, which drives a **rocker lever** on the **wiper pivot shaft**. Crank + rod + rocker + body (fixed link) = a **crank-rocker four-bar linkage**. A patent describes the worm wheel driving a four-bar mechanism that oscillates the wiper shaft [V] https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6205612
- **One crank revolution = one full wipe out and back** [E: crank-rocker geometry]. The motor never reverses. The arm reverses at the two "dead points", where the crank lines up with the rod.
- A **second link** joins the two pivot shafts, so one motor drives both arms in sync.
- **Tandem:** both arms swing the same way. It is the most common layout, because the wiped areas overlap most in front of the driver [V, search-reported] (patent summary, see https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5005249). **Opposed:** the arms swing in opposite directions and meet in the middle (older Mercedes, some trucks and MPVs) [E]. **The Vios uses tandem.** In left-hand-drive Vietnam, the long 24" arm is on the driver's (left) side and both arms park along the bottom of the glass [E: observation of common cars].

**Sweep angle:** an encyclopedia entry says "a typical wipe angle for a passenger car is about **67 degrees**" [V] (encyclopedia URL above). A tandem patent example has the driver's arm sweeping **≈ 80°** [V, search-reported] https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/5005249. Modern sedans typically sweep **≈ 80–100°** on the driver's arm [E]. → Draw **driver's arm ~90°, passenger's arm ~85°** [E].

**Wipe speeds (cycles/min):**
| Mode | Value to animate | Tag |
|---|---|---|
| Intermittent (INT) | 2–10 s pause between wipes, set by a dial | [E] |
| Low (LO) | **≈ 40–45 /min** (law: ≥ 20) | [E]; floor [V FMVSS 104] |
| High (HI) | **≈ 60–65 /min** (law: ≥ 45, at least 15 above LO) | [E]; floor [V FMVSS 104] |
- At 60/min one cycle takes **1.0 s**, so each one-way stroke takes **0.5 s** [C]. At 40/min a cycle takes 1.5 s and a stroke 0.75 s [C]. → Animate with exactly 0.5 s per stroke on HI and 0.75 s on LO so it looks real.
- Blade tip at a radius of ≈ 0.8 m [E], sweeping 90° = 1.571 rad, travels an arc of ≈ **1.26 m** in 0.5 s → average **≈ 2.5 m/s ≈ 9 km/h** [C on E]. The peak at mid-stroke is ~1.5× that [E: near-sinusoidal motion].
- Design life of the whole system: **1.5 million wipes** [V] (encyclopedia URL above).

## 2. Park switch, intermittent mode, rain sensor
- The **worm wheel** carries a **cam or copper contact track**. If the driver switches off mid-sweep, the park contact **keeps powering the motor** until the cam reaches the rest position. Then it opens the circuit and the arms stop at the bottom edge of the glass [V] https://patents.google.com/patent/US6255605 (the cam on the worm wheel moves a contact bridge into its park-off state). A Suzuki manual describes the same thing: the cam switches contacts every revolution and the motor stops at the "automatic stop position" [V, search-reported] https://Manualslib.com/manual/1640227/Suzuki-Samurai-1986.html?page=457
- Many motors also **brake dynamically**: when the park contact opens, it shorts the motor terminals so the arms stop at once instead of coasting [E: common design].
- **Intermittent (INT):** a **relay plus timer** (today usually inside the body control module or a wiper relay) gives one short pulse of power. The motor starts, and the park cam carries it through the rest of the cycle back to rest. The relay only sets the rhythm; the park switch does the stopping [V, search-reported] (a patent with a thermal timer in series with a relay: https://patents.google.com/patent/US3091792A/en).
- **Rain sensor** (optional; base Vios trims do not have one [E]). A module is bonded behind the glass near the mirror. An **infrared LED** shines into the glass at **45°**. On dry glass the glass-to-air critical angle is **≈ 42°**, so the beam is **totally internally reflected** back to a **photodiode**. A water drop raises the critical angle to **≈ 60°**. At 45° the light no longer reflects fully and leaks into the drop, the signal drops, and the wipers start. Heavier rain means faster wiping [V] https://en.wikipedia.org/wiki/Rain_sensor
  - Check: glass n ≈ 1.5: arcsin(1/1.5) = **41.8°**; water n = 1.33: arcsin(1.33/1.5) = **62.5°** [C]. This matches "≈ 42° / ≈ 60°".

## 3. Blade construction
**Conventional (frame / bracket) blade:** a metal frame with branching **yokes and claws** (usually 4–8 contact points) spreads the arm force along the rubber. "The claws distribute pressure from the wiper along the back of the blade" [V] (encyclopedia URL above). It is cheap and the refill is easy to change. Downsides: the frame catches wind, lifts at speed, and its joints can ice up [E].
**Beam (flat) blade:** one or two **spring-steel strips**, **pre-curved** more tightly than the glass. Pressed onto the glass, the strip straightens and spreads pressure evenly along the whole length. A plastic spoiler uses airflow to push the blade down [E: standard design]. Factory Vios blades are usually conventional or hybrid [E].
**Arm spring pressure:** a tension spring in the arm presses the blade onto the glass. The force depends on the spring's lever arm about the pivot [V] https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4718139. At high speed, wind lift reduces the force [V] https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8650702.
- No manufacturer N/m figure was found. A 2024 wiper-friction lab study used a **0.17 N** load on a **10 mm** blade sample [V] https://www.frontiersin.org/articles/10.3389/fmech.2024.1471045/full → **≈ 17 N/m** [C on V].
- Typical value to use: **≈ 15–20 N/m**, i.e. **≈ 1.5–2 grams-force per cm of blade** [E]. A 24" (0.61 m) blade → **≈ 9–12 N ≈ 1 kgf** in total [C on E]; a 14" (0.36 m) blade → ≈ 5–7 N [C on E].

## 4. Physics of the wiping edge
- Rubber cross-section: **spine → thin neck (hinge) → wedge-shaped lip**. The thin neck lets the lip **flip over** at each reversal. A patent says that if the lips fail to swing over at the reversal point, a film of dirt and water is left behind [V] https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6119300
- During a stroke the lip **trails at ≈ 45°** to the glass: it is dragged, not pushed [E: no numeric source; the usual figure in popular technical explanations]. At the end of the stroke it snaps over (a faint "tick") and trails the other way.
- **Squeegee action:** the sharp edge pushes a bead of water ahead and leaves behind a **very thin film** that evaporates fast and does not distort the view. The lab study measured a minimum film under the edge of **≈ 2.3 µm**, in a **mixed-lubrication** regime [V] (Frontiers URL above).
- **Chatter:** caused by friction that falls as speed rises (velocity-weakening), which excites self-vibration [V] (Frontiers URL above). Also caused by a lip that does not flip and by blade angle errors [V, search-reported] SAE 2002-01-1239 https://saemobilus.sae.org/content/2002-01-1239
- **Streaking:** a rounded or nicked edge, or rubber **hardened and cracked** by UV, ozone and heat, no longer seals against the glass and leaves stripes and haze [E]. Replacement signs: "streaking, chattering, and squeaking noises" [V] https://jalopnik.com/1968743/silicone-vs-rubber-wiper-blades-differences/
- Visual: a zoomed edge cross-section with the water bead in front and the thin film behind. The "worn" version has a rounded edge and stripes of water.

## 5. Reference car: Toyota Vios (2013+)
- **Blades: 24" (610 mm) driver + 14" (356 mm) passenger** [V, search-reported]:
  - a 3M Malaysia chart lists Vios 2002–2012 = 21"/14" and 2013 = 24"/14": https://www.3m.com.my/3M/en_MY/auto-care-my/resources/car-care-tips/wiper-blade-care-tips/
  - an eBay listing "Toyota Vios 2013-2021 24"+14"": https://www.ebay.com/itm/195744311511
  - a Bosch set on Lazada PH, "Vios (24/14)": https://www.lazada.com.ph/videodetail/?video_id=30147398919
  
  24/14 is also the Honda City pairing [V, search-reported] https://www.mrdiy.com.my/business/gmqc-high-performance-wiper-blade-set-14-24-t536-9002895-001001
- Conversion: 24 × 25.4 = 609.6 mm · 14 × 25.4 = 355.6 mm [C].
- Tandem layout, ~90° sweep [E], LO ~40–45/min and HI ~60–65/min [E], adjustable INT [E]. No rain sensor on mainstream trims [E].
- On screen: "24 inch" / "14 inch" only when the car is explicitly the Vios; "≈ 60 lần/phút" in the high-speed scene.

## 6. "MS2 – lưỡi silicone – hiệu ứng nano"
### 6.1 What is MS2?
- **Best match: Mita MS2 "Super Silicone".** The exact model name appears at these sellers:
  - NA Auto (VN): "Gạt mưa Mita MS2 – Super silicone hiệu ứng Coating", product code "Mita MS2", **800,000 VND** [V] https://naauto.vn/gat-mua-mita-ms2-super-silicone-hieu-ung-coating
  - Tenplus (Philippines): "Mita MS2 Super Silicone Wiper – 22"", ₱740 [V] https://www.tenplus.ph/products/mita-wiper-10
  - iPrice VN: "Gạt mưa ô tô Nano … MITA MS2 Nhật Bản" for Mazda CX-5, Ford Everest and VinFast VF5, ≈ **666,400–764,400 VND** [V, search-reported] https://compare.iprice.vn/s/ms2
  - A Tinhte forum post about Mita MS2: fine after 2–3 months, the owner hopes for ~1 year, price 600–700k, refills hard to buy [V, search-reported; page blocked] https://tinhte.vn/thread/3-cong-cu-minh-thay-can-thiet-de-buoc-qua-mua-mua.3733209/
- **Name clash:** **CleanBro MS2** (CleanBro Vietnam, "Gạt Mưa CleanBro Phủ Nano", sizes 14"–28", 950,000 VND for every size) [V] https://cleanbro.vn/thanh-gat-nuoc-dung-cho-xe-o-to-cleanbro-ms2-kich-thuoc-20inch. Some sources say CleanBro uses Mita technology [V, search-reported]. Because the user's phrase includes "**nano**", it could be the CleanBro MS2. → **The brand cannot be confirmed with certainty.** Ask the user for a photo of the packaging before naming a brand in the video.
- **Mita's origin:** Vietnamese sellers call it "Nhật Bản" (Japanese). One distributor says Mita developed a modified-silicone coating patented in Japan in 2009 [V, search-reported]. Another seller says Mita applied for its silicone patent in 1997, granted 2007 [V, search-reported]. No official brand site was found → **origin unverified**. No page explains what "MS2" stands for.
- Another Mita line, for context: the AS series uses "silicone rubber + Teflon and silicone oil" with an asymmetric frame [V, search-reported] https://www.monotaro.id/p111191271.html (page returned 503 when checked).

### 6.2 Seller and manufacturer claims (NOT independent evidence)
| Claim | Source |
|---|---|
| "chất liệu silicone cao cấp" (premium silicone); wear- and weather-resistant; lasts longer than traditional blades; "không cần phải thay gạt mưa thường xuyên" (no need to replace often) | NA Auto [V, URL above] |
| **Coating** makes the glass slick so rain does not stick; protects glass from dust and chemicals | NA Auto |
| "Chịu được nhiệt độ lên đến **250 độ C**" (withstands up to 250 °C) | NA Auto; Tenplus ("heat resistance up to 250°C") |
| Aerodynamic design reduces noise and vibration | NA Auto |
| "Ultra Long Life", "Smooth & Silent", "Built-In Rain Repellant", adapters fit 99% of vehicles | Tenplus |
| "Phủ Nano" (nano-coated), not explained | CleanBro |
| Water-repellent effect lasts ~2 years | a Singapore retailer [V, search-reported] |
No page gives a **lifespan in months**, a **working temperature range** or **test results**.

### 6.3 Claims vs general evidence for silicone blades
| Claimed advantage | Verdict | Notes |
|---|---|---|
| Resists UV, ozone and heat → lasts longer | **Generally supported** as a material property | Natural rubber cracks and hardens under ozone and UV [E: polymer chemistry]. Silicone (polysiloxane) has no C=C double bonds in its backbone, so ozone barely attacks it [E]. Most comparisons, though, are retail or car-press articles, not published tests. |
| Leaves a hydrophobic silicone film; water beads ("hiệu ứng lá sen / nano") | **Real mechanism**; strength varies by product | PIAA (manufacturer): every wipe lays down a water-repellent silicone coat, and at speed the wind blows the beads away [V, manufacturer claim] https://www.piaa.com/wipers. PIAA advises **running the blades dry for 5 minutes** after fitting, and again after each car wash, to re-coat [V, search-reported, manufacturer claim] https://www.tirerack.com/upgrade-garage/why-silicone-wiper-blades → the coating **needs time to build up** and washes off gradually. |
| Quieter, less chatter | **Partly** | The silicone film lowers friction and so reduces chatter (PIAA claim). But chatter is mainly geometry and friction (§4); silicone does not fix a bent arm or a badly fitted blade. |
| Works over a wide temperature range | **Generally supported** as a material property | Silicone rubber is typically usable from about **−50 to +200 °C** [E: typical material value]. The "250 °C" figure is a seller claim and is meaningless in practice: sun-baked glass reaches only ~70–80 °C [E]. Silicone resists cracking or sticking in the cold [V] (Jalopnik URL below). |
**Typical lifespan figures quoted:**
- Rubber: "up to a year or longer in reasonable weather", much shorter in extreme climates [V] https://jalopnik.com/1968743/silicone-vs-rubber-wiper-blades-differences/. Common advice is **6–12 months** [E]; in hot, sunny Vietnam often **~6 months** [E].
- Silicone: "up to twice as long as rubber" [V] (Jalopnik); "at least 2x longer" [V, manufacturer claim] (PIAA). A trucking trade article says silicone lasts **2–3×** the ~9 months of organic rubber [V, search-reported] https://www.overdriveonline.com/business/article/14872271/a-clean-sweep. → Use **"≈ 2×"** [E], i.e. **~1–2 years** [C on E].
**Honest caveats:**
- **Costs more:** MS2 is ~670–950k VND per blade or set, versus ~150–300k for an ordinary rubber pair [E: VN prices]. Jalopnik: Rain-X silicone blades cost about **double** rubber, though the gap is narrowing [V].
- **"Nano" is mostly marketing:** no page defines the "nano" layer, its thickness, or how it is measured. A self-deposited silicone film is molecule-thin anyway, so "nano" is not false about size, but it is not a special technology [E]. Some cheap "silicone" blades are a rubber core with a thin silicone skin [V, search-reported] (search summary of comparison pages).
- **The hydrophobic effect takes time:** it needs a dry run and many wipes to show clearly, and car washes and chemicals strip it (PIAA, above).
- **It can chatter or smear on glass that already has a different coating** (Rain-X, ceramic, wax). Clean the glass thoroughly before fitting [V, search-reported] (search summary of silicone-vs-rubber comparisons). The manufacturer's "run it dry" advice conflicts on the surface with the usual "never wipe dry glass" rule, so **keep this out of the video**.
- Silicone does not replace **periodic blade replacement** or glass cleaning.

### 6.4 How to label MS2 in the video without inventing specs
- Segment title: **"Ưu điểm lưỡi silicone"**; small subtitle: **"Gạt mưa MS2"**. Write "Mita MS2" only if the user confirms the brand.
- Use **qualitative wording only** for the generic silicone properties. Do not show "250 °C", "2 năm" (2 years), "gấp 3" (3×) or "99% xe".
- If one number is wanted: **"Bền ≈ gấp 2 lưỡi cao su"** (lasts ≈ 2× a rubber blade), with a footnote at the end of the scene: **"Theo nhà sản xuất / mức điển hình"** (per manufacturer / typical) [E]. Safer still: show no number.
- Optional small line at the end of the segment: **"Hiệu quả tuỳ điều kiện sử dụng"** (results depend on conditions).

## 7. Suggested story beats (7 beats, ~55 s) and Vietnamese wording
Style: no narration and little text. Labels are 1–2 words; each beat has one title and one subtitle.
| # | Time | Title / Subtitle (on screen) | Labels (1–2 words) | Visual |
|---|---|---|---|---|
| 1 | 0–5 s | **"Cần gạt mưa ô tô hoạt động thế nào?"** / "Vạn vật vận hành như thế nào" | Mưa · Kính | Rain-smeared windshield, streetlights blurred; one wipe → sharp view |
| 2 | 5–13 s | **"Mô tơ & bánh vít"** / "Quay nhanh → chậm, mạnh" | Mô tơ · Trục vít · Bánh vít | Cutaway gearbox: worm spins fast, wheel turns slowly; small text "≈ ×60" |
| 3 | 13–21 s | **"Quay tròn thành lắc"** / "Tay quay & thanh nối" | Tay quay · Thanh nối · Trục gạt | Crank turns in full circles, rod pushes and pulls, both arms swing the same way (tandem); dotted ~90° arc |
| 4 | 21–28 s | **"Chậm · Nhanh · Ngắt quãng"** / "Tự dừng đúng chỗ" | Chậm · Nhanh · Ngắt quãng · Vị trí nghỉ · Cam | Wiper stalk clicks through 3 positions and the rhythm changes (0.75 s / 0.5 s / pause); the cam on the worm wheel opens a contact as the arms reach the bottom. Optional quick insert: rain sensor, IR beam reflecting, a drop making it "leak" |
| 5 | 28–37 s | **"Lưỡi gạt ép sát kính"** / "Lò xo · thép lò xo · môi gạt" | Lò xo · Khung · Xương mềm · Môi gạt | Frame blade vs pre-curved beam straightening; even force arrows; zoomed edge: lip flips at stroke end, trails ~45°, pushes water, leaves a thin film |
| 6 | 37–48 s | **"Ưu điểm lưỡi silicone"** / "Gạt mưa MS2" | Kỵ nước · Bền lâu · Chịu nhiệt · Êm | 4 quick cards (below) |
| 7 | 48–55 s | **"Nhìn rõ trong mưa"** / "Lái xe an toàn hơn" | Tầm nhìn · An toàn | Night drive in rain, clean glass, car ahead clearly visible; end on the channel logo |
**Advantages segment (beat 6, ~2.5 s per point):**
1. **"Nước vón giọt"** (water beads up) — left half of the glass: water spreads as a film; right half: round drops roll off in the wind. Small note: **"sau vài lần gạt"** (after a few wipes).
2. **"Bền lâu hơn"** (lasts longer) — sun (UV) icon over two blades: the rubber one slowly cracks, the silicone one stays supple. A longer life bar, with no number or with "≈ ×2".
3. **"Chịu nóng, lạnh"** (handles heat and cold) — thermometer icon with a wide hot↔cold range, blade still flexing. Do not show 250 °C.
4. **"Gạt êm"** (quiet wipe) — sound waves shrinking or a muted-speaker icon; the edge glides without judder.
(Optional small line: **"Hiệu quả tuỳ điều kiện sử dụng"**.)
**Ending (what it is for, what it gives):** title **"Nhìn rõ trong mưa"** (clear view in rain), subtitle **"Lái xe an toàn hơn"** (safer driving). An optional label just before: **"Gạt nước · Giữ tầm nhìn"** (clears water · keeps the view).

## 8. On-screen vocabulary (1–2 words)
Cần gạt (wiper arm) · Lưỡi gạt (blade) · Môi gạt (lip) · Mô tơ (motor) · Trục vít (worm) · Bánh vít (worm wheel) · Tay quay (crank) · Thanh nối (link) · Trục gạt (pivot) · Cam · Vị trí nghỉ (park position) · Rơ le (relay) · Cảm biến mưa (rain sensor) · Hồng ngoại (infrared) · Lò xo (spring) · Khung (frame) · Xương mềm (beam blade) · Thép lò xo (spring steel) · Silicone · Cao su (rubber) · Kỵ nước (hydrophobic) · Vón giọt (beading) · Bền lâu (long life) · Chịu nhiệt (heat-resistant) · Gạt êm (quiet) · Tầm nhìn (view) · An toàn (safety).
Modes: **Ngắt quãng · Chậm · Nhanh** (if drawing the stalk, use the INT / LO / HI markings found on real cars).
Safe numbers: "≈ 60 lần/phút" (HI) · "≈ 40 lần/phút" (LO) · "≈ 90°" (sweep) · "24 inch + 14 inch" (Vios) · "≈ ×60" (reduction).

## Unverified / caveats
- **MS2's brand:** Mita MS2 (most likely) or CleanBro MS2. The user must confirm. Mita's origin (Japan?) and patent dates appear only in search results.
- Worm ratio, sweep angle, LO/HI speeds, N/m blade load and the 45° lip trailing angle are **typical values [E]**, not Vios data.
- The Vios 2013+ 24"/14" sizes come only from seller listings and a 3M chart that could not be opened; sources disagree for 2008–2012.
- The "≈ 2×" silicone lifespan comes mostly from a manufacturer (PIAA) and the car press; no public independent test was found.

## Update 08/12: brand confirmed
The user confirmed the product is **Mita MS2** (Shopee listing 899029960/19193587050; the page needs JavaScript, so its content was not extracted). On screen: "Gạt mưa Mita MS2 · lưỡi silicone · hiệu ứng nano". Only the generic silicone advantages are shown; the unverified seller claims (250 °C, "2 năm", "99%") stay out.

## Update 08/12: real-scale wiper and glass model (used by every view in the video)
The coordinator supplied these values after user feedback on the wiper-to-glass proportions. They are estimates [E] for a Vios-class sedan, except the blade lengths [V].

| Item | Value used | Tag |
|---|---|---|
| Glass bottom edge width | 1.40 m | [E] |
| Glass top edge width | 1.15 m | [E] |
| Glass slant height | 0.80 m (top and bottom edges bowed by 0.03 m) | [E] |
| Driver blade | 0.61 m (24") | [V] |
| Passenger blade | 0.36 m (14") | [V] |
| Arm, pivot → blade middle (blade clips at its middle) | driver 0.58 m, passenger 0.35 m (fitted; the brief's 0.55 / 0.45 m make the parked passenger blade overhang the right edge) | [E] |
| Wiped radius (blade span) | driver 0.275 → 0.885 m, passenger 0.17 → 0.53 m | derived |
| Pivots | 0.06 m below the glass bottom; x = −0.40 m (driver, 0.30 m from the left glass corner, in front of the wheel) and +0.20 m (passenger, near the middle), seen from inside; 0.60 m apart | [E] |
| Sweep | driver 90°, passenger 85° | [E] |
| Park angle (seen from inside, measured from pointing right, counter-clockwise) | driver 8°, passenger 14° (both blades partly above the dash line from the driver's seat) | chosen to fit |
| Wiped share of the glass | ≈62 % (computed on a grid) | derived |

**Convention (LHD, tandem, corrected 08/12).** Seen from inside the car, both pivots sit on the LEFT of their wiped areas. Parked, both blades lie along the bottom with their tips toward the RIGHT (passenger side). They sweep up COUNTER-clockwise: at the end of the stroke the driver blade stands near the left A-pillar and the passenger blade ends near the middle-to-left of the glass. Views from outside (under the cowl, final card, car front) are the mirror image: tips park toward image-left and sweep up clockwise on screen. Under the cowl the worm wheel sits below-left of the driver pivot (image right), the crank turns counter-clockwise on screen, and the rockers turn the same way as the arms. The four-bar is the exact mirror of the earlier one, so the timing (phase vs crank turn) is unchanged.

**Coverage note.** With these dimensions the wiped share tops out at about 62–65 % if both blades stay on the glass (≤2.5 cm overhang). A passenger pivot near the middle with any longer reach overhangs the right edge when parked, so the upper-right corner stays unwiped. The 75–80 % target is not reached; 62 % is the honest figure for this model.
