# Research: "Vì sao xe 2 thì ra khói thơm?" (why two-stroke bikes make blue, sweet-smelling smoke)

Tags: [V] verified (URL in Sources) · [V-weak] only forum/retailer/blog source · [C] computed (calculation shown) · [E] estimate. Do NOT put [E] on screen as fact.
Reference bike = the same one as `dong-co-hai-thi-hyperframes` and `pho-2-thi-hyperframes`: Suzuki Sport/RGV 120 "Xì-po" = Satria 120 (56 × 49 mm, 120,7 cc, 7:1, 13 PS @ 7.500 v/ph, reed valve, separate oil pump/tank) [V] (see those files). Keep the colours used there: green = fresh mixture, orange = flame/hot gas. Add amber/gold = oil.

---

## 1. Why a 2-stroke has to burn its oil

- **The crankcase is part of the intake path.** Mixture is drawn into the crankcase (piston up), compressed there (piston down), and goes up through the transfer ports. Because the crankcase is full of mixture, it can't hold an oil sump the way a 4-stroke does. [V] (1)(2). Already covered in the channel's 2-stroke video §3.
- **Total-loss lubrication.** Oil travels with the fuel/air charge. Fuel droplets and oil mist wet the main bearings, the con-rod big- and small-end bearings, the piston skirt and the rings, then most of the oil goes into the cylinder and gets (partly) burned. [V] (1)(2)
- **Premix ratios.** Fuel:oil from 16:1 up to 100:1 [V] (2). Oil makers usually print 20:1 to 50:1 [V] (prev. research (12)). Typical small engine 32:1 [V] (1). Yamaha manuals give 50:1 for break-in premix on Autolube bikes [V-weak] (manualslib, via search (4)).
- **Oil injection (no hand mixing).** Separate oil tank plus a plunger pump driven by the engine and linked to the throttle cable.
  - Yamaha **Autolube**: developed 1963, "first device of its kind in the world". First production bike with it was the YA-6 (1964). Yamaha says it cut white exhaust smoke and oil build-up in the muffler. [V] (3)
  - Wikipedia: auto-lube systems run roughly 32:1 to 100:1. Injection oils are thin so they flow through the pump. [V] (2)
  - Suzuki **CCI**: Suzuki's name for its pump, e.g. on the FA50/UF50. Spec check for the UF50 pump: **0,8–1,2 ml in 5 min at 3.000 v/ph** [V] (4). That works out to 1,0 ml / (3.000 × 5) rev = **0,067 µl per revolution**, about 1/750 of a 50 µl drop [C]. (That's a 50 cc scooter test condition, not the Xì-po.)
  - Suzuki GT750 pump: gear-driven at 1 pump rev per 62 engine revs. The throttle arm lengthens the plunger stroke, so "the rotor should rise and fall considerably further" at full throttle [V] (5). Delivery goes up with **rpm × throttle opening**.
  - Typical spread: **≈120:1 at idle → ≈20:1 at full throttle** [V-weak] (6) (marine blog). Forum: ~100:1 at tick-over, up to 16:1 at full throttle [V-weak] (7). No official Yamaha/Suzuki/Honda table found. On screen, write "khoảng 1:100 → 1:20" with "tuỳ xe".
  - Xì-po/Satria: has a separate oil pump ("pompa oli samping") that needs calibrating [V] (prev. research (7)). Its own ratio curve was not found [—]. Honda NSR150SP: oil tank 0,76 L, Honda 2-stroke oil, pump with control cables to the throttle [V] (8). No ratio given.
- **Order of magnitude for the Xì-po at full power** [E/C]: 13 PS ≈ 9,6 kW. Assume a 2-stroke carb BSFC of ≈0,45 kg/kWh [E] → 4,3 kg/h ≈ 5,8 L/h fuel. At 1:20 that's ≈0,29 L/h oil ≈ 4,8 ml/min. At 7.500 v/ph: 4,8 / 7.500 ≈ **0,6 µl of oil per revolution**, roughly "1 giọt nhớt mỗi ~80 vòng" (50 µl drop) [C from E]. Illustrative only.
- **Hero number for the oil scene:** "1:50" (1 phần nhớt / 50 phần xăng, ≈2 %) is safe and easy to grasp [V-range]. For injection, show the "1:100 → 1:20" range [V-weak].

## 2. Where the oil goes

1. **Coats the surfaces.** Oil mist clings to the bearings, crank, con-rod and cylinder wall/piston, and that thin film is the lubrication [V] (1)(2). The heavy ends drain and pool in the crankcase and transfer passages [V-weak] (9).
2. **Burns with the charge (mostly).** Most of the oil reaches the combustion chamber. Part burns, part is only cracked/pyrolysed, and part leaves as unburned droplets [V] (2) ("increased exhaust emissions", "distinctive odor", "excess smoke").
3. **Short-circuit loss.** While both the transfer and exhaust ports are open, part of the fresh charge (fuel + oil) goes straight out of the exhaust port without burning:
   - US EPA (2008, small SI engines): in crankcase-scavenged 2-strokes, scavenging losses can mean **"a quarter or more"** of the fuel passing through the cylinder leaves unburned [V] (10) (wording from search snippet; the PDF didn't render for direct quoting).
   - VnExpress: a good 4-stroke ≈0,2 kg fuel/hp·h vs 2-stroke ≈0,3; the **≈25 %** gap is "lượng nhiên liệu bị thất thoát trực tiếp ra cổng xả" [V] (11).
   - SAE 810294: up to ~30 % of fresh charge in some conditions for small piston-port engines [V] (prev.). OSTI 50 cc: trapping efficiency 74 % → 87 % with improvements, i.e. 13–26 % lost [V] (prev. (15)) [C].
   - **Use "≈ 1/4" on screen** (15–40 % depending on load/rpm, 25 % typical) [V range]. The expansion chamber pushes some of it back at the tuned rpm (see pho-2-thi), but not at idle/low rpm [V] (prev.).
4. **Why it looks bluish.** The smoke is a fine aerosol of oil droplets/condensed heavy hydrocarbons. Particles from tens of nm up to ≈1 µm scatter short (blue) wavelengths more than red (Tyndall/Mie scattering, Rayleigh-like for the smallest), so it looks blue against a dark background and whitish-grey against light. Wikipedia (Tyndall effect) cites the **blue smoke of two-stroke motorcycles from burnt oil** as an example [V] (12). Use "Tyndall/tán xạ", not strictly "Rayleigh".
5. **When there's more smoke:**
   - **Start-up/cold:** oil that pooled in the crankcase and passages during the stop burns off all at once. The cloud clears after a few minutes [V-weak] (9). The cold cylinder/exhaust doesn't burn oil fully. Plus white water-vapour condensation on a cold start [V-weak] (13).
   - **Idle/low rpm:** carbureted 2-strokes "typically produce some visible blue-gray smoke at startup and idle, which usually diminishes ... under load". At low rpm fuel and oil don't burn hot enough to vaporise [V-weak] (9). The exhaust and expansion chamber are cooler too, and the chamber is off-tune, so short-circuit loss is high [E from V].
   - **After deceleration:** a common rider observation (puff of smoke when re-opening the throttle after a long closed-throttle run downhill), plausibly oil pooled during the overrun. **Not verified for 2-strokes**. The deceleration-smoke sources found are about 4-stroke valve seals [—]. Don't show it as fact.
   - **Wrong pump setting/too much oil, worn crank seals pulling in gearbox oil** → more smoke [V-weak] (13).

## 3. The smell: why it seems "thơm"

- **Castor oil (dầu thầu dầu).** It was the classic racing lubricant. Castrol's name comes from it, and Castrol R was the flagship racing oil, "regularly used through the sixties for two-stroke race motorcycles and karts" [V] (14).
  - Castor is **more polar** than mineral oil, so it clings harder to hot metal. Early Wakefield work found as little as **0,7 %** castor raised a blend's film strength [V] (14)(15).
  - Downsides: gum/varnish deposits, frequent oil changes, viscosity falls fast with heat [V] (15). Castor has limited solubility in petrol and can separate, so premix should be used soon [V] (14) [V-weak] (16).
  - **Smell:** Penrite (oil maker): "The smell of burnt castor oil was regarded by those in the motor racing fraternity as the best smell in the world". Also: one thing castor can do "that a mineral oil can't is to make the right smell in the exhaust" [V] (15). Motor Sport (1997) "Castrol-R — the scent of racing": "Burnt 'R' is intended, of course" [V] (17).
  - Castrol **A747**: semi-synthetic 2T with castor, for premix only, not for autolube/injection systems [V-weak] (retailers 18). Riders describe a pleasant castor smell [V-weak] (forums 18).
- **Chemistry of the smell (careful):**
  - Castor oil is ~90 % ricinoleic acid triglyceride [E, well known]. **Heating (pyrolysis, ~400–600 °C) cracks ricinoleic acid/esters into heptanal (heptaldehyde) + undecylenic acid.** In a pilot study, peak heptanal was 15–21 % yield at 530 °C [V] (19).
  - Heptanal smells "pervasive fruity to oily-greasy". Diluted it turns "almost fruity, like fermented fruit". Odour threshold is a few ppb [V] (20).
  - **Hypothesis [E]:** the sweet/fruity note of a castor-oil 2-stroke comes partly from heptanal and similar aldehydes made when unburned castor oil is cracked in the hot exhaust. Plausible chemistry, but **no exhaust-gas analysis found** that links the smell to heptanal. Glycerol → acrolein (sharp, acrid) is also possible from any triglyceride [E]. Don't name a molecule on screen as fact. You can say "nhớt bị nhiệt 'nấu' thành chất có mùi trái cây" with the [E] caveat, or just "mùi nhớt cháy dở".
  - Most everyday 2T oils (mineral, semi-synthetic, synthetic esters, JASO FB/FC/FD) contain no castor. Their smoke smells of partly burned oil + fuel (aldehydes, aromatics) [E]. Many people find it "thơm" through nostalgia and habit [E].
- **Scented oils (verified, they exist):** Ipone Scoot City 2T Strawberry (JASO FD, "replaces the traditional burnt 2-stroke smell with a pleasant strawberry aroma"), Ipone Samourai Racing Strawberry, Ipone Self Oil Strawberry, Rock Oil Strawberry Trial 2, Putoline TT Scooter Strawberry [V] (21). Dirt Rider test: only "a slight scent of strawberry ... slightly burned" at the muffler, much stronger from the bottle [V] (21). Not found as a mainstream product on Vietnamese shop sites [—]. No "Motul 800 strawberry" found. Motul 800 is a racing ester oil [E]; don't claim it's scented.
- **Answer for the video:** the "thơm" smell = oil that **didn't burn completely**: tiny oil droplets + oil compounds cooked by heat. Racing castor oil → famous sweet "R" smell. Some brands even add strawberry scent.

## 4. Health/environment (short and factual)

- Burning oil with the fuel → more HC and CO. The smoke itself is particles [V] (2).
- Unburned lubricating oil = **4,7–38,7 % of PM** from 2-stroke mopeds [V] (22) (abstract via search).
- Italian study of eight 50 cc 2-stroke mopeds: two-wheelers are "important pollution sources of PM and PAHs" [V] (23). JRC: total PAH and toxicity (TEQ) roughly track total PM mass [V] (24). Aged scooter exhaust forms secondary organic aerosol [V] (24).
- **"Thơm" ≠ vô hại.** Safe line: "Mùi thơm là nhớt cháy dở — vẫn là khói độc" / "Thơm nhưng có bụi mịn và PAH".
- **Vietnam:** new motorcycles (made, assembled or imported) must meet **Euro 2 from 1/7/2007** (QĐ 249/2005/QĐ-TTg) [V] (25). Euro 3 from 2017 (QĐ 49/2011) [V] (25). QĐ 19/2024/QĐ-TTg: motorcycles Level 4 from 1/7/2026, mopeds <50 cc Level 4 from 1/7/2027 [V] (26). **No Vietnamese law specifically bans 2-strokes or riding them** [V-weak] (27) + none found [—]. "VN stopped selling new 2-stroke bikes because of Euro 2 (2007)" is a reasonable [E], not verified. In practice the Xì-po/RGV were imported (~1997–2002) and stopped as makers dropped them (Satria 2T ended in Indonesia 2005, replaced by a 4-stroke) [V] (prev.). India: BS-II from 2005 effectively ended street 2-strokes [V] (prev.). Hanoi/HCMC: Level 2 minimum for all motorbikes in the cities from 2030 (draft/plan) [V-weak] (26). On screen: "Từ 2007, xe máy mới ở VN phải đạt Euro 2", not "VN cấm xe 2 thì".

## 5. Why modern 4-strokes don't smoke

- 4-stroke: separate **oil sump** in the crankcase. Oil is pumped around and drains back, and is reused, not burned [V] (1).
- Piston has typically **3 rings**: 2 compression rings plus a bottom **oil control (scraper) ring** that scrapes oil off the cylinder wall back to the sump [V] (28).
- Intake/exhaust by valves, so no direct path for fresh charge out of the exhaust like 2-stroke ports [V] (11).
- Blue smoke on a 4-stroke = fault (worn rings/valve seals) [V-weak] (search results).
- (Optional) 2-strokes have no oil control ring because there's no oil to keep away from the chamber [E].

## 6. Story beats (~60 s, diesel-video order; one idea / scene; title + one subtitle ≤ 36 chars; ≤ 3 labels)

Opening: comment-frame with the viewer question "Vì sao xe 2 thì ra khói thơm?" (channel rule). Small topic line: "ĐỘNG CƠ ĐỐT TRONG".

| # | t (s) | Title | Subtitle (≤36) | Hero number | Visual (labels ≤3) |
|---|---|---|---|---|---|
| 1 | 0–8 | Khói xanh, mùi thơm | Xì-po rồ ga, để lại vệt khói | 125 lần nổ/giây | Side view of the Xì-po revving at real speed (7.500 v/ph), blue trail from the expansion-chamber tail, small "sniff" icon/nose with aroma curls. Label: "khói xanh". |
| 2 | 8–16 | Các-te không có nhớt | Hòa khí đi qua chính các-te | 0 nhớt nằm đáy | Cutaway: only crankcase + cylinder + piston (others dimmed). Green mixture with gold oil specks fills the crankcase. Contrast inset/ghost of a 4-stroke oil sump optional. Labels: "các-te", "trục khuỷu". |
| 3 | 16–25 | Xăng pha nhớt | Bơm nhớt nhỏ theo tay ga | 1:50 | Oil pump + throttle cable (one new part). Gold drops joining the fuel. Counter goes from "1:100" (idle) to "1:20" (full throttle). Hero "1:50". Label: "bơm nhớt". Show "tuỳ xe". |
| 4 | 25–33 | Nhớt bôi trơn | Bám lên bạc đạn, piston, xéc-măng | ≈0,6 µl/vòng [E] or no number | Slow-down. Gold mist settles as a shining film on bearings/big-end/piston skirt; rest flows up the transfer ports. Labels: "bạc đạn", "piston". If unsure about the [E] number, use "lớp màng mỏng" with no number. |
| 5 | 33–42 | Cháy dở dang | Phần lớn nhớt vào buồng đốt | — (or "~1/4") | Ignition. Most gold specks turn orange (burn), some turn grey (half-burned), some stay gold. Keep camera on the chamber. |
| 6 | 42–50 | Lọt thẳng ra pô | Hòa khí mới lọt qua cửa xả | ≈ 1/4 | Transfer + exhaust both open. Green+gold stream short-circuits across the piston crown out the exhaust port. Hero "≈1/4". Label: "cửa xả". This is the key "where smoke comes from" scene. |
| 7 | 50–60 | Câu trả lời | Thơm = nhớt cháy dở, vẫn độc | 2007 · Euro 2 (small) | Back outside, real speed. Smoke magnified: tiny droplets scattering blue light. Aroma line "nhớt thầu dầu → mùi trái cây". Final card: "Khói xanh = giọt nhớt li ti · Thơm ≠ vô hại". Optional small "Từ 2007 xe mới phải đạt Euro 2". |

**If too long, drop in this order:** (a) scene 4 (merge "bám bạc đạn" into 2 as a 2-s highlight). (b) The Euro 2 line in 7. (c) Merge 5 into 6 ("cháy dở + lọt ra" in one chamber shot). That gives a 45–50 s cut with 5 scenes.

**Optional alt scene (smell chemistry, only if time):** "Mùi của dầu thầu dầu", subtitle "Đồ đua xưa: Castrol R" with hero "0,7 %" (castor share that already strengthens the film) [V]. Risk: too many numbers. Recommend keeping it out.

**Do not show:** heptanal as a proven cause, "deceleration smoke" as a fact, any port angle without "giá trị minh họa", "VN cấm xe 2 thì".

## 7. Sound ideas

- **Real speed:** pitched harmonic stack on firing frequency: 7.500 v/ph → 125 Hz fundamental (2-stroke = 1 bang/rev) [C], as in the 2-stroke video's `tools/audio.mjs`. Rev-up = glide 50 → 125 Hz. Allowed exception: one short (≤1 s) real/synthesised characteristic 2-stroke "ring-ding-ding" idle burble or rev blip in scene 1 and scene 7 only, band-passed, fast attack/decay.
- **Oil drops (scene 3):** soft pitched "plink" (sine 1,2–1,6 kHz decaying 80 ms), one per pump stroke. Rate ∝ throttle (slow at idle, faster at full).
- **Coating (scene 4):** gentle rising sine glide (300 → 600 Hz) as the film spreads.
- **Combustion (scene 5):** short low "bùm" (sine 60–80 Hz decay) + a quieter detuned tone for the "half-burned" part.
- **Short-circuit (scene 6):** a falling pitched whistle (900 → 500 Hz) as the green/gold stream escapes the port.
- **Smoke/answer (scene 7):** soft pad chord. Blue-scatter sparkle = high triangle tones (2–3 kHz, quiet).
- Background light music throughout, no silence > 1 s. No noise-like hiss for smoke (channel rule §4).

## 8. Caveats/unverified

- Xì-po (Satria 120/RGV 120) pump ratio curve and pump name (CCI?) not found. Use "khoảng 1:100 → 1:20, tuỳ xe" [V-weak].
- "120:1 idle / 20:1 full throttle" and "100:1/16:1" come from a marine blog and a forum, not OEM data.
- 0,6 µl/rev for the Xì-po is an estimate (assumed BSFC 0,45 kg/kWh and 1:20). Only the UF50 0,067 µl/rev is computed from an OEM spec, and that's at 3.000 v/ph on a 50 cc scooter.
- Short-circuit fraction varies widely with rpm/load/tuned pipe (13–40 %). "≈1/4" is a typical figure, not a Xì-po measurement. The EPA quote is from a search snippet; the PDF didn't render.
- Smell chemistry: castor → heptanal on pyrolysis is verified in reactors, but there's no exhaust study tying the 2-stroke smell to heptanal. Non-castor oil smell compounds are unidentified here.
- "Thơm" is subjective/cultural. Penrite and Motor Sport quotes are about castor racing oil specifically.
- Strawberry-scented 2T oils exist (Ipone, Rock Oil, Putoline) but none were confirmed as sold in VN.
- Deceleration smoke in 2-strokes: unverified.
- Vietnam: no specific 2-stroke ban found. "Euro 2 2007 ended new 2-stroke sales in VN" is an inference. QĐ 19/2024 dates are from the decision text via search. The Hanoi/HCMC 2030 rule is a draft/plan.
- PM fraction 4,7–38,7 % is from an abstract (full text 403).
- Blue colour: scattering explanation is textbook physics plus the Wikipedia Tyndall example. Actual droplet size distribution of Xì-po smoke is unknown.

## 9. Vietnamese labels/terms (on-screen candidates)

- khói xanh (khói xanh lam/xanh nhạt), mùi thơm, mùi nhớt cháy
- các-te (cacte), trục khuỷu, tay biên (thanh truyền), bạc đạn (ổ bi), piston/pít-tông, xéc-măng (vòng găng), xi-lanh, buồng đốt, bugi
- cửa nạp/lưỡi gà, cửa quét, cửa xả (cửa thải), pô/bô bầu
- hòa khí, xăng pha nhớt, nhớt 2T (nhớt 2 thì), bơm nhớt (bơm nhớt tự động), bình nhớt, tay ga
- bôi trơn, lớp màng nhớt, cháy dở (cháy không hết), lọt thẳng ra pô (lọt khí)
- dầu thầu dầu (castor), nhớt tổng hợp, nhớt khoáng
- giọt nhớt li ti, tán xạ ánh sáng xanh
- bụi mịn, hydrocarbon chưa cháy, CO, PAH (hợp chất thơm đa vòng). Note: "hợp chất thơm" in chemistry means aromatic, NOT pleasant smell. Avoid that pun on screen or explain it.
- động cơ 4 kì: các-te chứa nhớt, xéc-măng dầu (vòng gạt dầu)
- Safe on-screen phrases: "Các-te là đường nạp → không chứa nhớt" · "Nhớt đi cùng xăng, bôi trơn rồi bị đốt" · "Khoảng 1/4 hòa khí lọt thẳng ra pô" · "Khói xanh = giọt nhớt li ti tán xạ ánh sáng" · "Thơm = nhớt cháy dở, không phải vô hại" · "Từ 2007, xe máy mới ở VN phải đạt Euro 2".

## Sources
1. https://en.wikipedia.org/wiki/Two-stroke_engine
2. https://en.wikipedia.org/wiki/Two-stroke_oil
3. https://global.yamaha-motor.com/design_technology/technology/power_source/007/
4. https://www.manualslib.com/manual/930590/Suzuki-Uf50.html?page=82 (CCI discharge 0,8–1,2 ml / 5 min @ 3.000 r/min); Yamaha 50:1 break-in: https://www.manualslib.com/manual/1516213/Yamaha-Gt1.html?page=14
5. https://www.oldjapanesebikes.com/GT750_field_guide/page-A57
6. https://jlmmarine.com/blogs/outboard-101/oil-injection-vs-pre-mix-2-stroke-fueling-methods-compared
7. https://www.tapatalk.com/groups/fizzytalk/another-silly-question-t13601-s10.html
8. https://www.manualslib.com/manual/817759/Honda-Nsr150sp.html
9. https://jlmmarine.com/blogs/outboard-101/outboard-smokes-too-much-rich-mixture-or-oil-problem ; https://singletrackworld.com/forum/topic/2-stroke-scooter-smokes-like-crazy-on-startup-after-few-days-layup-advice-pls/
10. US EPA 420-R-08-014 ch.4: https://webarchive.library.unt.edu/eot2008/20080924035945/http:/epa.gov/otaq/regs/nonroad/marinesi-equipld/420r08014-chp04.pdf
11. https://vnexpress.net/tai-sao-xe-may-hai-thi-bien-mat-2948645.html
12. https://en.wikipedia.org/wiki/Tyndall_effect
13. https://engineerfix.com/why-is-my-2-stroke-smoking-so-much/
14. https://www.motorsportmagazine.com/archive/article/july-2000/55/castrol-r ; https://en.wikipedia.org/wiki/Castrol ; Castrol castor PDS (limited petrol solubility): https://msdspds.castrol.com/bpglis/FusionPDS.nsf/Files/6D42F85B65B864BD80258C59000DA35B/$File/wepp-df6bff.pdf
15. Penrite, "The Rise & Fall of Castor Oil" (2014): https://penriteoil.com.au/assets/tech_pdfs/0The%20Rise%20&%20Fall%20of%20Castor%20Oil%20-%20NOV%202014.pdf
16. https://www.trialscentral.com/forums/topic/57033-a747-oil
17. https://www.motorsportmagazine.com/archive/article/july-1997/112/castrol-r-the-scent-of-racing/
18. https://www.24mx.com/castrol-a747-racing-oil ; https://maxiscoot.com/en/product/castrol-a747-22407 ; https://trialscentral.com/forums/topic/17251-ahhh-smell-of-castrol-r
19. https://doaj.org/article/9358b020f9494d1c80ffdbe6715bb935 (pilot pyrolysis, 530 °C) ; https://pmc.ncbi.nlm.nih.gov/articles/PMC8875455
20. https://en.wikipedia.org/wiki/Heptanal ; https://premierepeau.com/pages/glossary-terms/heptanal
21. https://scooterworks.com/Ipone-Scoot-City-2T-Oil-Strawberry-Scented ; https://www.ipone.com/en/eshop/product/samourai-strawberry ; https://www.mxstore.com.au/p/Rock-Oil-Strawberry-Trial-2-Scented-2-Stroke-Oil/ROST2 ; https://www.sportsbikeshop.co.uk/motorcycle_parts/content_prod/238742 ; https://www.dirtrider.com/tests/parts-accessories/141_0806_rock_oil
22. https://pubs.rsc.org/en/content/articlehtml/2008/em/b809519a
23. https://saemobilus.sae.org/papers/particulate-polycyclic-aromatic-hydrocarbons-particulate-matter-emissions-two-wheel-motor-vehicles-2005-24-020
24. https://publications.jrc.ec.europa.eu/repository/handle/JRC61278 ; https://www.pubmed.gov/22304813/ ; https://www.nature.com/articles/ncomms4749
25. https://thuvienphapluat.vn/van-ban/EN/Giao-thong-Van-tai/Decision-No-249-2005-QD-TTg-of-October-10-2005-setting-the-roadmap-for-application-of-emission-standards-to-road-motor-vehicles/84237/tieng-anh.aspx ; https://www.transportpolicy.net/standard/vietnam-motorcycles-emissions/
26. https://thuvienphapluat.vn/van-ban/EN/Giao-thong-Van-tai/Decision-19-2024-QD-TTg-roadmap-for-implementing-emission-standards-for-imported-motor-vehicles/637377/tieng-anh.aspx ; https://vietnamnet.vn/en/from-2030-high-pollution-vehicles-banned-in-hanoi-ho-chi-minh-city-2407622.html
27. https://muaban.net/blog/xe-2-thi-la-gi-525284/
28. https://en.wikipedia.org/wiki/Piston_ring
- "prev." = sources already listed in `pieces/dong-co-hai-thi-hyperframes/research.md` and `pieces/pho-2-thi-hyperframes/research.md`.
