# Research: "Nồi cơm điện — mâm nhiệt, nam châm mất từ tính ở ~103 °C tự ngắt" · Công nghệ 6 KNTT bài 12 (nồi cơm điện) · reference cooker Sharp KSH-218 (1,8 L, 700 W, cơ)

Tags: [V] verified (with URL) · [C] calculated (formula shown) · [E] estimate / typical value, NOT data for the reference cooker. Date: 2026-12-08.
Carries over from ../noi-com-dien/research.md (19/11/2026, narrated version of the same topic): mechanism sources (bimetalfuse, ayzeze parts spec, Toshiba patent US4241288A), Vietnamese terms, and the "claims to avoid" list. Re-checked the key ones today.
Notes are in English; everything in "quotes" or **bold Vietnamese** is meant for the screen. Format: vertical 9:16, ≈ 55 s, **no narration** → all meaning must come from labels, numbers and the graph.

## 0. Textbook (SGK) vs. the real cooker (read before drawing)
- **KNTT bài 12 "Nồi cơm điện"**. Main parts: "Nồi cơm điện có các bộ phận chính: **Nắp nồi, thân nồi, nồi nấu, bộ phận sinh nhiệt, bộ phận điều khiển**." Functions (word for word): "Nắp nồi: có chức năng bao kín và giữ nhiệt." · "Thân nồi: có chức năng bao kín, giữ nhiệt và liên kết các bộ phận khác của nồi." [V] https://loigiaihay.com/ly-thuyet-bai-12-noi-com-dien-sgk-cong-nghe-6-ket-noi-tri-thuc-a103010.html
- Short descriptions on VietJack's summary: nắp nồi "có van thoát hơi"; thân nồi "mặt trong dạng hình trụ"; nồi nấu "hình trụ, phía trong thường phủ chống dính"; bộ phận sinh nhiệt "hình đĩa", at the bottom inside the body; bộ phận điều khiển "đặt ở mặt ngoài thân nồi" (bật/tắt, chọn chế độ, hiển thị trạng thái) [V] https://vietjack.com/cong-nghe-6-kn/ly-thuyet-bai-12-noi-com-dien.jsp
- **Working principle, SGK wording (quote this on the title card or the end card):**
  - "Khi bắt đầu nấu, bộ phận điều khiển cung cấp điện cho bộ phận sinh nhiệt, khi đó nồi làm việc ở chế độ nấu."
  - "Khi cơm cạn, bộ phận điều khiển giảm nhiệt độ của bộ phận sinh nhiệt, nồi chuyển sang chế độ giữ ấm." [V, loigiaihay URL above]
- **SGK block diagram:** **Nguồn điện → Bộ phận điều khiển → Bộ phận sinh nhiệt → Nồi nấu** (quiz answer A, explanation "khi bắt đầu nấu, bộ phận điều khiển cấp điện cho bộ phận sinh nhiệt") [V] https://vietjack.com/cong-nghe-6-kn/trac-nghiem-bai-12-noi-com-dien.jsp. → Use it as the end chain bar.
- Same quiz page uses **"mâm nhiệt"** for the bộ phận sinh nhiệt ("kiểm tra và làm sạch mặt của mâm nhiệt, đặt nồi nấu khít với mặt trong của thân nồi") and "Bật công tắc ở chế độ nấu" [V same URL]. Typical spec range: "Điện áp: 220V", "Công suất: 500 – 1500W", "Dung tích: 0,5 – 10L" [V, vietjack lý thuyết URL]. 1 L serves "2 đến 4 người" [V, quiz URL] → 1,8 L ≈ 4–6 people [E].
- **What the SGK does NOT say:** it never names the magnet, the ferrite or the Curie point; the whole switch is just "bộ phận điều khiển … giảm nhiệt độ" when "cơm cạn". **This video is the "how" behind that one SGK sentence.** Terms not in SGK that we add: **nam châm vĩnh cửu**, **ferit cảm nhiệt** (or "nam châm nhiệt"), **điểm Curie**, **lò xo**, **cần gạt**, **công tắc lưỡng kim** (keep-warm), **cầu chì nhiệt**. Vietnamese retail/repair pages call the centre thermostat "**rơ le nhiệt**", sitting "ngay giữa mâm nhiệt … liên kết trực tiếp với bộ lò xo ở phía dưới" [V] https://www.dienmayxanh.com/vao-bep/ro-le-nhiet-noi-com-dien-va-tat-ca-nhung-dieu-can-biet-20583, but they wrongly describe it as a bimetal ("tấm kim loại … giãn nở") → do not copy that.
- **SGK says "giữ ấm", not "ủ".** Front panels in VN say "Nấu / Ủ" or "Cook / Warm". On screen: lamp labels **"NẤU"** and **"Ủ"**, caption term **"giữ ấm"** (SGK). The brief's "nồi nấu (lòng nồi)" is right: SGK "nồi nấu" = everyday "lòng nồi".

### Reference cooker
| Item | Value | Tag / source |
|---|---|---|
| Model | **Sharp KSH-218SNV-SF** ("KSH-218"), nắp rời, cơ | [V] https://vn.sharp/en/noi-com-dien/ksh-218snv-sf |
| Capacity | **1,8 L** | [V same] |
| Power | **700 W** | [V same]; same 1,8 L / 700 W / 5 h for KSH-N218V [V, search-reported] https://dienmaycholon.com/noi-com-dien/noi-com-dien-nap-roi-sharp-kshn218v |
| Keep warm | **up to 5 h** | [V same Sharp URL] |
| Mass / size | 2,18 kg · 272 × 310 × 246 mm | [V same] |
| Supply | 220 V – 50 Hz; nonstick inner pot, plastic body | [V, search-reported] https://dienmaycholon.com/noi-com-dien/noi-com-dien-sharp-ksh218snvsf-18-lit (listed as discontinued) |
| Keep-warm power | **not published for the KSH-218.** Sharp's own 1,8 L mechanical service manuals: KS-R19S "Power consumption (Cook) 600 W, (Warm) **60 W, average 28 W**"; KS-1800 "600 W cook / **60 W warm**" | [V] https://www.manualslib.com/manual/1381927/Sharp-Ks-R19s.html?page=2 · https://www.manualslib.com/manual/1745369/Sharp-Ks-1800.html?page=2 → **≈ 60 W rated, ≈ 30 W average** [E for KSH-218] |
| Current | 700 / 220 = **3,2 A** cooking; heater resistance 220² / 700 = **69 Ω** [C] |
| Other 1,8 L mechanical cookers in VN | Panasonic SR-MA181 **800 W** [V, search-reported] https://www.panasonic.com/vn/consumer/kitchen-appliances/rice-cooker/mechanical-rice-cooker/sr-ma181wra.html ; Midea MRM18010BDN **500 W** [V, search-reported] https://www.midea.com/vn/kitchen-appliances/cooking-appliances/rice-cooker/midea-1-8l-rice-cooker-mrm18010bdn → 700 W is a fair middle value. |

## 1. Construction (cấu tạo)
Cutaway order on screen, top to bottom: **Nắp nồi** (van thoát hơi) → **Nồi nấu / lòng nồi** (nhôm, chống dính) → **Mâm nhiệt** (with the thermostat button in the centre) → **Cần gạt + công tắc** → **Đèn NẤU / Ủ** on the front, all inside the **Thân nồi**.
- **Thân nồi:** plastic/steel outer shell + an inner steel "outer pot" (vỏ trong) with an air gap that acts as insulation [E: standard].
- **Nồi nấu (lòng nồi):** spun aluminium, ≈ 1–1,5 mm wall, nonstick coated [E]; mass ≈ **0,4–0,5 kg** [E]. Inner Ø ≈ 20 cm for 1,8 L [E]. The bottom is slightly convex/flat to sit on the plate's matching dish face [E].
- **Mâm nhiệt (bộ phận sinh nhiệt, SGK "hình đĩa"):** a die-cast aluminium disc with a **tubular sheathed element (thanh nhiệt / ống nhiệt)** cast into it, bent into a ring/horseshoe; a hole in the centre for the thermostat [E: standard design; Toshiba patent heaters are 300–1 000 W, V https://patents.google.com/patent/US4241288A/en]. Mass ≈ 0,5 kg [E].
- **Thermostat in the centre ("rơ le nhiệt" / "bộ hạn nhiệt từ"):** a spring-loaded cup that pokes ≈ 3–5 mm above the plate face so the pot bottom pushes it down when the pot is put in [E]. Inside:
  - **Ferit cảm nhiệt** (temperature-sensitive soft ferrite, Ni-Zn type) fixed at the top of the cup, in contact with the pot bottom.
  - **Nam châm vĩnh cửu** (strontium/barium ferrite permanent magnet) on a rod below it, linked to the **cần gạt**.
  - Parts maker's spec: "strontium barium ferrite permanent magnet steel and nickel zinc ferrite temperature sensitive soft magnetic steel"; rating "250V 15A" [V] https://www.ayzeze.co.nl/en/products/66d7d3a0c65bb7010e441da5
  - Toshiba patent: holding member with a permanent magnet "attracted against a force of coil spring 17e" toward the magnetic member; operating member linked "by lever 17b" [V] https://patents.google.com/patent/US4241288A/en
- **Cần gạt / nút gạt "NẤU":** press the lever DOWN → it pushes the magnet UP against the cold ferrite → they stick and close the main contacts (and hold the lever down). **Nothing mechanical latches it: the magnet's pull does.** Let go of the lever and it stays. "Ấn nút … nam châm hít vào ferit, giữ mạch đóng" [V] https://bimetalfuse.com/Working_Principle_of_Temperature_Control_Switch_for_Electric_Iron_and_Rice_Cooker
- **Keep-warm circuit (mạch ủ):** designs vary; three documented:
  1. **Công tắc lưỡng kim S2** wired across the magnetic switch S1: "When the temperature drops to 60 °C, S2 is turned on; when heated to 80 °C, S2 is turned off again" [V, bimetalfuse URL] → the main element cycles at low duty.
  2. A **separate warming heater** (ring heater on the side/lid) [V, Toshiba patent US4241288A].
  3. A **series resistor/diode** that drops the element to a few tens of watts (≈ 35 W in a hobby teardown) [V, weak source] https://eessential.blogspot.com/2026/05/
  - **Đèn NẤU** (red/orange) lights across the closed main contacts; **đèn Ủ** (yellow/green) lights when the main contacts open and the warm path takes over [E: standard wiring; a neon/LED + resistor each].
  - For the drawing: show option 1 (S2 lưỡng kim) and say only "nhiệt nhỏ giữ ấm" in labels.
- **Cầu chì nhiệt (thermal fuse):** one-shot fuse in series with the element, clipped to the plate. A Chinese cooker patent sets it at **170 °C** [V] https://patents.google.com/patent/CN201360911Y/en ; spare-part listings offer 142–240 °C (185 °C common) [V, search-reported] https://www.walmart.ca/en/ip/5Pieces-185-Degree-Temperature-Fuse-10A-250V-Suit-for-Electric-Rice-Cooker-Fuse/5GPQA3SUND52 → on screen "≈ 170–185 °C" [E].

## 2. Physics of the automatic cut-off (tự ngắt)
1. **Water clamps the temperature at 100 °C.** While liquid water is in the pot, extra heat only turns water into steam (latent heat **2 260 kJ/kg**, "no change in temperature") [V] https://www.sciencelearn.org.nz/resources/237-hidden-heat. Wikipedia: water "reaches and stays at boiling point (100 °C, 212 °F)" [V] https://en.wikipedia.org/wiki/Rice_cooker. The pot bottom (wet side) can't go much above ≈ 100–101 °C [E].
2. **When the free water is gone** (absorbed by the rice + steamed off), there is nothing left to soak up the 700 W: "When the water has all been absorbed, the temperature can rise above boiling point, which trips the thermostat" [V, Wikipedia]. Rise rate: 700 W into pot + plate + bottom layer of rice ≈ 1,5 kg × ~1,2 kJ/kg·K → ≈ **0,4 K/s** once dry [C on E] → 100 → 103 °C in **≈ 5–10 s** (slower in practice because the rice still releases moisture) [E].
3. **Ferrite reaches its Curie point → stops being magnetic.** "The temperature-sensitive soft magnet has a unique property … When the temperature reaches **103 °C**, the magnetic properties disappear and the permanent magnet cannot be attracted" [V, bimetalfuse URL]. Parts maker gives the trigger as "**TS + (0.5–4.0) °C**, TS is the boiling point of the water at the test site" [V, ayzeze URL] → at sea level **100,5–104 °C** [C] → "≈ 103 ± 2 °C" is consistent [C].
4. **Magnet drops** under gravity and the spring: "the permanent magnet falls due to gravity, and the moving contact leaves the static contact to disconnect the power supply" [V, bimetalfuse]; the lever pops up — the **"cạch"** — main contacts open, đèn NẤU off, đèn Ủ on.
5. **Reversible:** the ferrite becomes magnetic again when it cools below its Curie point (it is not damaged). Pressing NẤU again straight after the click won't hold until it cools [E, inferred from Curie behaviour]. A dry pot can't be "re-cooked" instantly — good joke beat, optional.
- **Why ~103 °C:** just **above** boiling, so it **cannot** trip while free water is left (water holds the bottom at 100 °C), but low enough to trip within seconds of the bottom drying out, **before** the rice burns. → On screen: "**> 100 °C: còn nước thì không ngắt**".
- **Curie temperature, simply (nhiệt độ Curie / điểm Curie, "Quy-ri"):** the temperature above which a magnetic material loses its ferromagnetism — the tiny magnetic domains stop lining up and a magnet no longer sticks; cool it and it works again [V] https://en.wikipedia.org/wiki/Curie_temperature. Iron's Curie point is ≈ 770 °C [V same page]; ferrite makers tune the mix (Ni/Zn ratio) to put it just above 100 °C [V, MetaFilter comment, weak] https://metafilter.com/185671/How-A-Rice-Cooker-Works. Screen one-liner: **"Nóng quá điểm Curie → ferit hết hút nam châm"**.
- **Caveat (important): 103 °C is the common Chinese/VN-market limiter value, not universal.**
  - Toshiba patent: magnetic member loses permeability at "T1 (for example **130 °C**)" [V, US4241288A].
  - Sharp KS-R19S service manual (1,8 L, Sharp mechanical): "the thermostat changes to warm-keeping automatically when the inner pot bottom reaches about **141 °C to 149 °C**" [V] https://www.manualslib.com/manual/1381927/Sharp-Ks-R19s.html?page=11 (probably a dry-pot test value at the pot bottom).
  - The physics works for any trip point above 100 °C; higher = a light crust ("cháy cơm nhẹ"). Keep the title's **"~103 °C"** (matches the bimetalfuse source and VN retail pages cited in ../noi-com-dien/research.md: ≈ 102–103 °C), but **don't claim the KSH-218 is exactly 103 °C** — no Sharp figure for this model was found. Never say 105 °C.
- A note on terms: the **ferrite** has the Curie point, not the permanent magnet. Label them separately: **"Nam châm"** (dark) and **"Ferit"** (turns orange when hot).

## 3. Numbers
### Inputs for "2 cốc gạo" (one cooker cup = 180 mL)
| Item | Value used | Tag / source |
|---|---|---|
| 1 cup raw rice | 180 mL ≈ **150 g** (VN long grain ≈ 150–160 g) | [V] https://www.justonecookbook.com/how_to/how-to-make-rice/ (150 g short-grain) · 160 g [E] |
| Rice | **320 g** (2 cups) | brief; [E] |
| Water | **480 g** (1 : 1,5 by mass; ≈ water line "2") | brief; [E] |
| Start temperature | **25 °C** (tap water VN 25–30 °C) | [E] |
| c water / raw rice / aluminium | 4,18 / ≈ 1,8 / 0,90 kJ/kg·K | water, Al standard [E-textbook]; raw rice 1,5–1,9 [E] |
| Pot + plate heated mass | pot 0,45 kg (ΔT 75 K) + plate 0,5 kg (ΔT ≈ 85 K) | [E] |
| Rice starch gelatinisation (**hồ hoá tinh bột**) | onset ≈ 65–70, peak ≈ 70–75, end ≈ **79 °C**; peak range across varieties **56–79 °C** | [V] https://pmc.ncbi.nlm.nih.gov/articles/PMC4990194 (search-reported varietal Tp 56,1–79,1 °C; Sharbati 68,8 / 73,2 / 79,0 °C) → on screen **"60–80 °C: tinh bột hồ hoá"** |
| Gelatinisation enthalpy | ≈ 10–13 J/g starch; starch ≈ 78 % of milled rice | [E] |
| Cooked rice moisture | ≈ 60–64 % | [E] |

### Energy budget [C on E]
1. **Heat water to 100 °C:** 0,48 × 4,18 × 75 = **150 kJ**
2. **Heat rice:** 0,32 × 1,8 × 75 = **43 kJ**
3. **Heat pot + plate:** 0,45 × 0,90 × 75 + 0,5 × 0,90 × 85 = 30 + 38 = **68 kJ**
   → **sensible heat ≈ 260 kJ**
4. **Gelatinisation:** 320 g × 0,78 × 12 J/g ≈ **3 kJ** (≈ 1 %: chemically important, energetically tiny). Happens on the way up, between 60 and 80 °C, and finishes at 100 °C as water soaks in.
5. **Evaporation:** dry matter 320 × 0,87 = 278 g; cooked rice at 62 % water = 278 / 0,38 = 732 g; start mass 800 g → **≈ 70 g of steam** leaves via the vent (range 30–105 g for 64–60 % moisture). 70 g × 2 257 J/g = **≈ 158 kJ**.
6. **Useful total ≈ 420 kJ.** With ≈ 25 % losses (body, lid, steam vent, standby heat in the plate) [E] → **electrical input ≈ 560 kJ = 0,16 kWh** [C].
7. **Water absorbed by the rice:** 480 − 70 = **≈ 410 g**; cooked rice ≈ **730 g ≈ 2,3 × the raw mass** [C on E].

### Timing at 700 W [C on E, assume 75 % of the heat reaches the pot]
| Phase | Energy | Time | Bottom temperature |
|---|---|---|---|
| Heat-up 25 → 100 °C (gelatinisation starts ≈ 60–80 °C) | ≈ 260 kJ | 260 / 0,525 kW ≈ **8 min** | rises ≈ 9 K/min |
| Boil at 100 °C (absorption + steam) | ≈ 160 kJ | ≈ **5 min** | **flat 100 °C** (evaporation ≈ 525 W / 2 257 J/g ≈ **14 g/min**) |
| Dry-out → trip | small | **≈ 10–30 s** | 100 → **103 °C**, **"cạch"** |
| **Click at ≈ 13–14 min** | 0,16 kWh | | |
| Ủ / rest ("cơm hơi chín") | ≈ 30 W avg | **10–15 min** [E] | falls to ≈ 70–80 °C |
- Real-world: VN retail guides give mechanical cookers **20–25 min** and **25–40 min** for a full cook [V, search-reported] https://fptshop.com.vn/tin-tuc/dien-may/noi-com-dien-nau-bao-nhieu-phut-166766 · https://www.dienmayxanh.com/kinh-nghiem-hay/vi-sao-noi-com-dien-tu-nau-com-lau-hon-noi-com-thu-1119070. Our 2-cup estimate (click ≈ 13–14 min, eat ≈ 25 min after resting) sits inside that. Bigger loads take longer (≈ linear with water mass). On screen keep it loose: **"≈ 15 phút nấu + 10 phút ủ"** or the chart's time axis 0–15 min.
- Cost (optional chip): 0,16 kWh × ≈ 2 500 đ/kWh ≈ **400 đ** per cook [C on E price].
- Peak bottom temperature after the click: the plate's stored heat overshoots the bottom to ≈ 110–130 °C briefly [E], which is why a thin golden crust can form; Sharp's 141–149 °C spec is the upper case [V, §2].

### Keep-warm (giữ ấm / ủ)
| Item | Value | Tag / source |
|---|---|---|
| Keep-warm power | **60 W rated, ≈ 28 W average** (Sharp KS-R19S); 60 W (Sharp KS-1800) | [V] manualslib URLs §0 → [E] for KSH-218 |
| Keep-warm temperature | bimetal on at **60 °C**, off at **80 °C** | [V, bimetalfuse URL] |
| | "a safe temperature of approximately **65 °C**" | [V, Wikipedia Rice cooker] |
| Max keep-warm (KSH-218) | **5 h** | [V, Sharp URL] |
| Energy for 5 h ủ | 28 W × 5 h = **0,14 kWh** ≈ the cook itself [C] |
- Why ≥ 60 °C: stops bacterial growth in cooked rice (Bacillus cereus "danger zone" ≈ 5–60 °C) [E: food-safety standard]. Sharp manual tips: "Do not conduct warm-keeping of a small volume of rice", keep the lid closed, don't add fresh rice to warm rice [V] https://www.manualslib.com/manual/1381927/Sharp-Ks-R19s.html?page=16

## 4. Safety and usage (1–2 lines on screen)
- **Cầu chì nhiệt ≈ 170–185 °C:** if the magnetic switch sticks or the pot runs dry and the plate keeps heating, the fuse melts and cuts power for good (one-shot) [V 170 °C patent, E typical].
- **Đáy nồi méo / hạt cơm dưới đáy → cơm sống.** Sharp: "Basic requirement for cooking is to maintain the close contact of inner pot bottom with heater plate"; poor contact causes "early power OFF", discoloration or deformation of the plate [V] https://www.manualslib.com/manual/1381927/Sharp-Ks-R19s.html?page=11. Why: an air gap (or a grain of rice) blocks heat flow into the pot, so the **plate and the thermostat run hotter than the water** → the ferrite passes ~103 °C while the pot still has water → click too early → **cơm sống / cơm nhão**. A bent bottom also presses the spring-loaded sensor less: "Đáy nồi … sẽ có hiện tượng cong lên" → relay less sensitive [V] https://www.dienmayxanh.com/kinh-nghiem-hay/noi-com-dien-nhay-som-nguyen-nhan-va-cach-khac-phu-1137813. SGK quiz: "kiểm tra và làm sạch mặt của mâm nhiệt, đặt nồi nấu khít với mặt trong của thân nồi" [V, vietjack trắc nghiệm URL].
- SGK usage notes (pick one): "Không dùng tay, vật khác che van thoát hơi khi đang nấu"; don't open the lid while cooking; don't exceed the rice limit [V, vietjack lý thuyết URL].
- Screen line: **"Lau sạch mâm nhiệt · đặt lòng nồi khít"**.

## 5. Story beats (≈ 55 s, vertical, no narration)
Labels are 1–2 words; title = headline at the top, subtitle = smaller line under it. One persistent element through beats 3–6: a **temperature graph** (T vs. time) docked at the top or side, with a water-level gauge next to it.
| # | Time | Visual | Label(s) | Title / Subtitle |
|---|---|---|---|---|
| 1 | 0–6 s | Kitchen counter, the cooker (1,8 L, nắp rời) drops in; a cup pours 2 cups of rice + water; a hand presses the lever DOWN; đèn NẤU lights. Chip "700 W · 1,8 L" | **Nồi cơm** · "700 W" | **"Nồi cơm điện"** / "Không hẹn giờ — sao biết lúc cơm chín?" |
| 2 | 6–13 s | Cutaway (SGK parts appear one by one with labels): nắp nồi (van thoát hơi), thân nồi, nồi nấu, mâm nhiệt, bộ phận điều khiển (cần gạt, đèn NẤU/Ủ). Small SGK block bar slides in: Nguồn điện → Điều khiển → Sinh nhiệt → Nồi nấu | **Nắp nồi** · **Lòng nồi** · **Mâm nhiệt** · **Điều khiển** | **"5 bộ phận chính"** / "SGK Công nghệ 6 – bài 12" |
| 3 | 13–21 s | Zoom lens on the centre of the plate: spring cup, ferrite (top), permanent magnet (below) on the lever rod. The lever goes down → magnet rises → dashed pull lines → "tách" → contacts close, current dashes run, plate glows orange | **Nam châm** · **Ferit** · **Lò xo** · **Hít!** | **"Nam châm hít ferit"** / "Lực hút giữ công tắc đóng" |
| 4 | 21–30 s | Back to cutaway, heat arrows rise; graph draws a ramp 25 → 100 °C (time axis 0–8 min, sped up); a band 60–80 °C flashes as grains swell ("hồ hoá"); bubbles start at 100 °C | **Đun nóng** · **Hồ hoá** · "60–80 °C" | **"Nước sôi, gạo nở"** / "Tinh bột hồ hoá ở 60–80 °C" |
| 5 | 30–39 s | **The plateau:** graph runs FLAT at 100 °C (≈ 5 min); the water-level gauge in the pot falls steadily, steam wisps leave the vent (label "≈ 14 g/phút" optional); heat arrows go into the water and come out as steam, the thermometer does not move | **100 °C** · **Hơi nước** · **Mực nước ↓** | **"Còn nước: kẹt ở 100 °C"** / "Nhiệt chỉ biến nước thành hơi" |
| 6 | 39–47 s | Water gauge hits 0, a dry dot at the pot bottom; graph lifts off the plateau 100 → 101 → 102 → **103 °C**; ferrite turns orange, pull lines fade; **beat of stillness** (0,5 s), then the magnet DROPS, lever pops up, **"CẠCH!"**, đèn NẤU off → đèn Ủ on. Graph marker "103 °C – điểm Curie" | **Cạn nước** · **103 °C** · **Mất từ tính** · **Cạch!** | **"103 °C: ferit mất từ tính"** / "Nóng quá điểm Curie → nam châm rơi, mạch nấu ngắt" |
| 7 | 47–55 s | Payoff, outside view: lid opens on fluffy white rice with a soft steam curl; đèn Ủ glowing; graph tail settles into a gentle 60–80 °C wave labelled "Ủ ấm"; chips "≈ 15 phút", "không cháy", "tự chuyển ủ". End bar: SGK sentence "Khi cơm cạn … chuyển sang chế độ giữ ấm" | **Cơm chín** · **Giữ ấm** · **Không cháy** | **"Tự nấu – tự ngắt – tự ủ"** / "Không cần canh: cơm chín vừa, không khê, luôn ấm" |
- **Beat 7 must state purpose + result:** the cooker's job (SGK: nấu cơm, rồi giữ ấm) and the result — rice cooks itself and switches itself to keep-warm at exactly the right moment, so nobody has to stand watching it, and it does not burn (the trip happens seconds after the water is gone, long before 170 °C+ scorching).
- **Temperature graph idea (the hero visual):** axes "°C" (0–120) and "phút" (0–25). Sections colour-coded: ramp (orange), **flat 100 °C plateau** (blue, the longest part; label "còn nước"), tiny hook up to **103 °C** (red dot + "cạch" icon), then a drop to a 60–80 °C saw-tooth (yellow, "ủ" — bimetal on/off). Add a dashed horizontal line at 103 °C from the start labelled "ngưỡng ngắt" so the viewer sees the plateau sits **just under** the line all along.
- **Water-level idea:** a thin vertical gauge on the pot wall, blue, synced with the graph — full during the ramp, falling during the plateau, empty at the hook. Or show the rice grains swelling up into the water (grains get bigger/whiter as water drops) — "gạo hút nước" + "hơi bay đi" two arrows splitting the water's fate (≈ 410 g into rice, ≈ 70 g as steam) [C on E].
- **"Why 103" micro-card** (in beat 6 or 5): a thermometer with 100 marked "nước sôi" and 103 marked "ngắt", gap shaded "+3 °C an toàn: còn nước thì không ngắt".
- Optional 2 s safety flash before beat 7 (drop it if time is tight): a grain of rice under the pot → gap → early click → "cơm sống". Line **"Lau sạch mâm nhiệt · đặt lòng nồi khít"**.
- If time is tight: drop the SGK block bar in beat 2 (keep it for the end) and the hồ hoá band in beat 4.
- Video title card: **"Nồi cơm điện"**; subtitle "mâm nhiệt · nam châm mất từ tính ở ~103 °C tự ngắt".

## 6. Vietnamese labels (1–2 words) & states
Parts: **Nắp nồi** · **Van thoát hơi** · **Thân nồi** · **Nồi nấu / Lòng nồi** · **Mâm nhiệt** · **Thanh nhiệt** · **Rơ le nhiệt** (centre unit) · **Nam châm** · **Ferit** · **Lò xo** · **Cần gạt** · **Công tắc** · **Đèn NẤU** · **Đèn Ủ** · **Lưỡng kim** · **Cầu chì nhiệt**.
States / numbers: **Nấu** · **Sôi** · **Hồ hoá** · **Cạn nước** · **Mất từ tính** · **Cạch!** · **Giữ ấm / Ủ** · **Cơm chín** · "700 W" · "1,8 L" · "2 cốc gạo" · "25 → 100 °C" · "100 °C" · "103 °C" · "60–80 °C" · "≈ 8 phút" · "≈ 5 phút" · "≈ 15 phút" · "≈ 30 W" · "0,16 kWh".
Formula / concept cards: **"Q = m·c·Δt"** · **"Còn nước → 100 °C"** · **"Điểm Curie ≈ 103 °C"** · **"Nguồn điện → Điều khiển → Sinh nhiệt → Nồi nấu"**.
One-liners: **"Nồi không đếm phút — nó chờ nước cạn"** · **"Nóng quá điểm Curie → ferit hết hút"** · **"Lau sạch mâm nhiệt · đặt lòng nồi khít"**.
Use Vietnamese decimal commas on screen (1,8 L · 0,16 kWh). Write "103 °C" with a thin space; read "một trăm linh ba độ".

## 7. Sound (pitched tones only, same approach as earlier pieces)
- Heating: low hum ~100 Hz (mains 50 Hz × 2) rising slightly in level during the ramp [E, artistic].
- Boil plateau: soft bubbling = filtered noise bursts or a gentle 8th-note pulse; a steady drone that **does not rise in pitch** (mirrors the flat 100 °C) [E].
- Trip: a 0,5 s near-silence, then a crisp click + a bright chime (≈ 1–2 kHz) for "cạch" [E].
- Keep-warm: warm low pad; very slow on/off pulse echoing the bimetal cycling [E].

## Unverified / caveats
- **103 °C is not confirmed for the Sharp KSH-218.** Sources: bimetalfuse explainer (103 °C), ayzeze limiter spec (boiling point + 0,5–4 °C). Japanese-brand references are higher: Toshiba patent example 130 °C; Sharp KS-R19S service manual 141–149 °C at the pot bottom. Present "~103 °C" as the typical value for the common magnetic limiter.
- Keep-warm power for the KSH-218 is not published; 60 W rated / ≈ 28 W average comes from Sharp KS-R19S / KS-1800 (600 W models).
- Keep-warm design (bimetal vs. warming heater vs. series resistor) varies by model; not checked for the KSH-218.
- Energy and time budget: masses of pot/plate, c of raw rice, loss fraction (25 %), cooked-rice moisture (62 %) and start temperature are [E]. Evaporated water is very sensitive to the moisture assumption (30–105 g). The 20–40 min retail figures are search-reported and for unspecified loads.
- Gelatinisation numbers are from DSC studies of specific cultivars (search-reported table values); VN rice varieties not checked.
- Thermal fuse: 170 °C from a Chinese patent, 185 °C from part listings; the KSH-218 fuse rating is unknown.
- Post-trip overshoot (110–130 °C) and rise rate (≈ 0,4 K/s) are rough [E].
