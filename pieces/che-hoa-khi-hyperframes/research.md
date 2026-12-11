# Research: Bộ chế hoà khí (carburetor) — Honda Wave α 110

Vertical, no-narration explainer. Reference bike = **Honda Wave Alpha 110** (still carbureted in 2025–26 in Vietnam), which is the **same engine as the channel's 4-stroke video** (`pieces/dong-co-hyperframes`, `pieces/dong-co-dot-trong`: 50 × 55,6 mm, 9,0:1, real speed shown at 3.000 vòng/phút) and the bike the fuel-injection video (`pieces/phun-xang-hyperframes`) explicitly says is *not* FI. Keep those numbers.

Legend: **[V]** verified (URL) · **[C]** computed from verified inputs (shown) · **[E]** estimate / assumption / secondary source.

---

## 0. Key numbers at a glance

| Item | Value | Tag |
|---|---|---|
| Engine (Wave Alpha 110, VN) | 109,2 cm³, 50,0 × 55,6 mm, CR 9,0:1, 6,12 kW @ 7.500 vòng/phút, 8,44 Nm @ 5.500 vòng/phút, 1,72 L/100 km, tank 3,7 L | [V] https://www.honda.com.vn/xe-may/san-pham/wave-alpha-110 |
| Fuel system | Carburetor ("van xăng … tới **bộ chế hòa khí**"), choke lever "**cần le gió**", three-way catalytic converter | [V] Wave Alpha owner's manual (Honda VN), https://cdn.honda.com.vn/motorbike-manual/September2025/P8qeKg7vdU5RIqpRvC4v.pdf (p.25, p.28–29, p.88) |
| Idle speed (tốc độ cầm chừng) | **1.400 ± 100 vòng/phút** | [V] same owner's manual p.90 |
| Carb type (same-engine proxy) | **Keihin PB5PF, piston valve (slide)**; **main jet #68, slow jet #38, float level 10,7 mm**, idle 1.400 ± 100 rpm — Honda CRF110F 2013–15 (same 50.0 × 55.6 mm, 9.0:1 engine, same CPR6EA-9S plug as Wave Alpha) | [V] Honda CRF110F service manual ch.1, https://coodie.com/crf110/Honda%20CRF110F%20Service%20Repair%20Manual%20-%20Chapter%201%20-%20General%20Information.pdf |
| Carb size | **15 mm piston-valve carburetor** (CRF110F official spec sheet, 50.0 × 55.6 mm, 9.0:1) | [V] https://hondanews.com/en-US/releases/release-4525ccb028c44b46ae8bd77f34b05ab1-2014-honda-crf110f-specifications |
| Wave Alpha's own carb ID / jets | **Not found.** Use 15 mm, #68/#38 as "representative"; Honda 110 cc scooter PB carbs list a 16 mm venturi [E] (Navi/Activa manuals, secondary search snippets only) | [E] |
| Stoichiometric AFR | **14,7 : 1 by mass** | [V] https://en.wikipedia.org/wiki/Air%E2%80%93fuel_ratio ; FAA: https://www.faasafety.gov/files/events/WP/WP25/2026/WP25143284/Air_fuel_ratio_definition_(1).pdf |
| Max-power AFR | **12,5–13,3 : 1** (richer); max economy ≈ 16:1 (leaner) | [V-weak] Wikipedia AFR (tagged "citation needed") |
| By volume | **1 L xăng ↔ ≈ 9.300 L không khí** (0,74 kg × 14,7 = 10,9 kg air ÷ 1,164 kg/m³) | [C] |
| Throat air speed, full throttle | **≈ 25–40 m/s** (≈ 90–150 km/h) | [C] §2 |
| Throat pressure drop | **≈ 300–1.000 Pa ≈ 0,3–1 % of atmosphere** (3–10 mbar) | [C] §2 |
| What that suction can lift | a petrol column **≈ 5–14 cm** — while fuel only has to rise a few mm | [C] §2 |
| Fuel flow, 40 km/h cruise | **≈ 0,19 mL/s** (1,72 L/100 km × 40 km/h) ≈ 4 drops (0,05 mL) per second | [C] |
| Fuel flow, full throttle 5.500 rpm | **≈ 0,5 mL/s**, ≈ 11 µL per cycle (matches phun-xăng video's ≈ 10 µL full-throttle figure) | [C] |
| Main jet #68 | hole **≈ 0,68 mm** (Keihin round-jet numbers ≈ 1/100 mm) — about the size of a ballpoint-pen ball (0,7 mm [E]) | [E] (numbering convention is forum-level, e.g. https://carburetorjetsizecalculator.pages.dev/blog/keihin-vs-mikuni-jets) |
| Choke use (Wave Alpha manual) | 10–35 °C: lever fully ON to start → **half** right after start → **OFF after ≈ 30 s**; ≥ 35 °C: **don't use choke**; ≤ 10 °C: keep warming until it runs with choke OFF | [V] owner's manual p.28–29 |

---

## 1. Job of the carburetor

1. **Meter air and fuel together**: the rider's throttle only moves a slide (air); the carburetor uses the airflow itself to draw the right amount of fuel. No pump, no electronics — "sức gió hút xăng". [V] Wikipedia Carburetor: "The primary method of adding fuel to the intake air is through the Venturi effect" — https://en.wikipedia.org/wiki/Carburetor
2. **Ratio** ≈ 14,7 : 1 by mass for normal running [V]; richer ≈ 12,5–13 : 1 for full load / acceleration [V-weak]; very rich for cold start (choke) [V qualitative, Wikipedia: choke "increases the vacuum in the main metering circuit, causing more fuel to be supplied"]; leaner (up to ≈ 15–16 : 1) at light cruise [E]. A carb cannot hold 14,7 exactly like closed-loop FI — it is "about right" across the range [E].
3. **Atomise**: fuel leaves the needle jet into 25–40 m/s air and is sheared into a mist; air-bleed holes in the needle jet / emulsion tube pre-mix air bubbles into the fuel to help [E — standard carb texts]. Droplets are coarser than an injector's 72 µm [E]; the rest evaporates in the hot intake port.
4. Volume picture: 1 L petrol needs ≈ 9.300 L air [C] → per cycle at full throttle ≈ 108 mg air (≈ 93 mL, nearly the whole 109 cm³) + ≈ 8 mg petrol (≈ 11 µL) [C, same as phun-xăng research §3].

---

## 2. Venturi (họng khuếch tán / họng gió) — Bernoulli calculation

Principle [V] Wikipedia Carburetor: air speeds up where the passage narrows → static pressure falls → the float bowl, **vented to the atmosphere**, is at higher pressure → fuel is pushed up through main jet → needle jet into the airstream.

Inputs:
- V_d = 109,2 cm³ [V]; air ρ = 1,164 kg/m³ at 30 °C [V] https://www.engineeringtoolbox.com/air-density-specific-weight-d_600.html ; petrol ρ_f ≈ 740 kg/m³ [V] https://www.engineeringtoolbox.com/fuels-densities-specific-volumes-d_166.html
- Volumetric efficiency VE ≈ 0,85 at WOT near torque peak, 0,80 at 7.500 [E]
- Throat Ø: **15 mm** nominal [V CRF110F]; effective narrowest section under the slide/needle jet may be ~13 mm [E] (BBR lists the CRF110F as "13 mm Keihin": https://bbrmotorsports.com/Tech/ByBike/ByBike.aspx?Model=CRF110F)
- Upstream speed v₁ ≈ 0 (air box), so ΔP ≈ ½ρv₂²

Formulas [C]: Q = V_d × rpm/120 × VE (mean intake flow, one intake per 2 revs); v = Q/A; ΔP = ½ρv²; lift height h = ΔP/(ρ_f g)

| Case | Q (mean) | v throat Ø15 | ΔP Ø15 | v / ΔP if Ø13 | Petrol column ΔP can hold |
|---|---|---|---|---|---|
| WOT 5.500 rpm (torque peak), VE 0,85 | 4,25 L/s (4,95 g/s air) | **24 m/s** | **340 Pa** | 32 m/s / 600 Pa | 46–82 mm |
| WOT 7.500 rpm (max power), VE 0,80 | 5,46 L/s | **31 m/s** | **560 Pa** | 41 m/s / 990 Pa | 77–136 mm |
| WOT 3.000 rpm (channel's "real speed"), VE 0,85 | 2,32 L/s | 13 m/s | 100 Pa | 18 m/s / 180 Pa | 14–25 mm |
| Idle 1.400 rpm (MAP ≈ 35 kPa × VE ≈ 0,3 equivalent) | ≈ 0,38 L/s (atm. equivalent) | slide almost shut — venturi ΔP negligible; the pilot circuit takes over (see §3) | | | |

All [C]. Atmosphere = 101.300 Pa, so the main-circuit pressure drop is only **≈ 0,3–1 %** — a tiny suction, but it is enough because:
- **Fuel head**: bowl fuel level sits a few mm below the needle-jet tip [E: typical; exact PB5PF value not found]. 10 mm of petrol = 740 × 9,81 × 0,01 ≈ **73 Pa** [C]. At WOT ΔP (340–1.000 Pa) is ~5–14 × larger → fuel flows. At very low airflow ΔP < head → main circuit stops, which is why the pilot circuit exists.
- **Float level sensitivity** [C]: 1 mm level change = 7 Pa ≈ 2 % of a 340 Pa signal → ≈ 1 % change in fuel flow (flow ∝ √ΔP). Big level errors (several mm) matter, especially at low airflow.

Fuel flow at WOT 5.500 rpm [C]: 4,95 g/s air ÷ 13 = 0,38 g/s = **0,52 mL/s** = **11 µL per cycle** (÷ 45,8 cycles/s). At 14,7: 0,46 mL/s, 10 µL.

Check against main jet #68 (Ø ≈ 0,68 mm [E], area 0,363 mm², C_d ≈ 0,7 [E]): Q_f = C_d A √(2(ΔP − ρ_f g h)/ρ_f) → 0,22 mL/s at 340 Pa; 0,30 mL/s at 600 Pa; 0,52 mL/s would need ≈ 1.600 Pa [C]. So the simple steady "mean-flow" model gives the right **order** (within ~2×) but undershoots. Reasons [E]: intake flow of a single cylinder is strongly pulsed (air moves only during the ~240° intake event, peak speed 2–3 × the mean; local speed right at the needle-jet tip under the slide is higher than the bore average); air-bleed emulsion changes the effective fuel column density; C_d unknown. **For the video use the robust statements: "air ≈ 30 m/s", "pressure only ≈ 0,5 % lower", "enough to lift petrol several cm, it only needs a few mm".**

Also nice: 40 km/h cruise uses ≈ 0,19 mL/s [C from official 1,72 L/100 km; real-world higher] → at ≈ 4.000 rpm [E] ≈ 5–6 µL per cycle, consistent with the phun-xăng video's ≈ 5 µL at 40 km/h.

---

## 3. Parts (piston-valve / slide carb, Keihin PB-type on Honda Cub/Wave engines)

| Part (EN) | VI label | What it does | Tag |
|---|---|---|---|
| Float bowl + float + float (needle) valve | **buồng phao**, phao xăng, kim phao (van kim) | Fuel from tank (gravity, via fuel tap "van xăng") enters through the needle valve; float rises with level and pushes the needle shut → **constant level**, exactly like a toilet cistern float valve. Bowl vented to atmosphere. | [V] Wikipedia Carburetor ("floating inlet valve … assuring a constant level", "vented"); Wave manual p.25 (van xăng → bộ chế hòa khí) |
| Float level spec | mức phao | 10,7 mm (float height measured from body gasket face, CRF110F) | [V] CRF110F manual; measuring method [V] Keihin guide https://www.aftermarket.astemo.com/americas/en/powersports/keihin_tuning_repair_parts/tuning.html |
| Main jet | **gíc lơ chính** (giclơ chính) | Calibrated brass orifice at the bottom of the needle jet; limits fuel at **wide-open throttle**. #68 on PB5PF. | [V] CRF110F manual (#68); Keihin guide (main jet affects WOT range) |
| Needle jet | ống kim / giclơ kim | Tube the needle sits in; outlet in the venturi floor right under the slide; has air-bleed holes. | [E] standard design |
| Throttle slide (piston valve) | **con trượt** (piston ga) | Cylinder pulled up by the throttle cable; it *is* the variable venturi: opening it lets more air through **and** lifts the needle. Cut-away on intake side shapes 1/8–1/4 throttle. | [V] "piston valve" CRF110F manual & Honda spec; cutaway range [V] Keihin guide |
| Jet needle + clip | **kim xăng** (kim ga), khoá kim / vòng chặn | Tapered needle hung from the slide. As slide rises, thinner part of taper leaves a bigger annular gap in the needle jet → more fuel in proportion to more air. Clip groove sets height: clip in a **lower** groove = needle sits **higher** = **richer** mid-range; clip higher = leaner. Usually 3–5 grooves on small Keihin needles [E]. | [V] Keihin guide ("raise the jet needle by lowering clip position" to cure lean 1/4–3/4) |
| Slow / pilot jet | **gíc lơ phụ** (giclơ chậm / gíc lơ ga-răng-ti) | Small jet (#38 on PB5PF) feeding the idle/low circuit; its outlets are just downstream/under the slide edge where idle vacuum is strong. | [V] CRF110F manual (#38); Keihin guide (slow jet most effective off-idle to 1/4) |
| Pilot (air/mixture) screw | **vít gió** (vít chỉnh hỗn hợp) | Trims idle mixture. Typical Honda shop practice: set 1½–2 turns out, then find highest smooth idle [E forum/aftermarket]. Direction depends on whether it is an *air* screw (out = leaner) or *fuel* screw (out = richer) — on many Honda PB carbs it's a fuel ("pilot") screw on the engine side [E]. Factory value for CRF110F: "see page 6-15" (not in our extract). | [E] |
| Throttle stop screw | **vít ga** (vít chỉnh cầm chừng / vít tăng ga) | Holds the slide slightly open → sets idle speed (1.400 ± 100 rpm). | [V] idle spec; CRF110F manual mentions "idle speed adjustment with the throttle stop screw" |
| Choke / starter | **le gió** (bướm gió, cần le gió) | Lever on carb closes a plate in the intake → more vacuum on the jets + less air → very rich mixture for a cold start; half position after start, OFF after ≈ 30 s. | [V] Wave manual p.28–29; Wikipedia Carburetor (choke mechanism) |

### Which circuit works when (throttle opening = how far the slide is up)

| Throttle | Dominant circuit | Source |
|---|---|---|
| Closed / idle | Pilot (slow) jet + vít gió; slide rests on throttle stop screw | [V] Keihin guide |
| 0 → 1/4 (overlap 1/8–1/4) | Slow jet still; slide cut-away; needle straight section | [V] Keihin guide ("SLOW JET … most effective in this range"; "cut-away … 1/8 to 1/4") |
| 1/4 → 3/4 | **Jet needle taper** in needle jet (clip position) | [V] Keihin guide ("JET NEEDLE is the most effective component in the range") ; Mikuni HS40/HSR manuals agree https://shop.mikuni.com/wp-content/uploads/2024/09/HS40_Manual.pdf |
| 3/4 → full | **Main jet** (gap round needle is now bigger than main jet hole) | [V] Keihin guide; Mikuni HS40 |

Animation simplification: three bands — **xanh lá 0–¼ gíc lơ phụ · vàng ¼–¾ kim xăng · cam ¾–hết gíc lơ chính**.

Idle physics note [C/E]: at 1.400 rpm the slide is nearly shut; manifold ≈ 30–40 kPa abs [E] → ≈ 60–70 kPa pressure difference across the slide gap, so air rushes through the small gap fast and the pilot outlet right there sees strong suction — that's why idle fuel comes from the pilot circuit, not the venturi.

---

## 4. Common problems in Vietnam (for optional end card / Facebook text)

| Problem | Cause / symptom | Tag |
|---|---|---|
| Tắc gíc lơ (xăng bẩn, cặn, nước) | Holes of 0,38–0,68 mm [V/E] block easily; symptoms: hard start, poor idle (slow jet), loss of top speed (main jet). Fix: "súc bình xăng con", blow jets with air — never poke with wire (enlarges hole). | [E] general practice |
| Ngộp xăng / tràn xăng | Float needle doesn't seal (dirt, worn tip) or float level too high → fuel overflows / too rich → black smoke, plug fouled, smell of petrol, engine won't start. Owner's manual fix for not starting: switch off, **open throttle fully**, crank several times (clears excess fuel). | [V] manual p.29 procedure; cause [E] |
| Using choke too long | Rich, wasted fuel, higher emissions | [V] Wikipedia Carburetor |
| Idle adjust (chỉnh ga-răng-ti) | Vít ga for speed (1.400 rpm), vít gió for smoothest idle | [V] idle spec; method [E] |
| Xăng E5/E10 | Manual allows ≤ 10 % ethanol; more can damage rubber, rust tank | [V] manual p.87 |
| Carb icing | FAA: possible up to 38 °C if RH ≥ 50 %, most likely < 21 °C + RH > 80 %. On a motorbike the carb sits right behind a hot air-cooled engine and the intake path is short, so it is **rarely a practical problem in VN**; don't put it in the video. | [V] FAA AC 20-113 https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC20-113.pdf ; VN relevance [E] |

**Why FI replaced carbs**: from **01/01/2017** new motorbikes in VN must meet **mức 3 (≈ Euro 3)** [V] Quyết định 49/2011/QĐ-TTg https://vbpl.vn:443/FileData/TW/Lists/vbpq/Attachments/26788/VanBanGoc_49_2011_QĐ-TTg.pdf ; TT 45/2014/TT-BGTVT https://vbpl.vn/FileData/TW/Lists/vbpq/Attachments/37521/VanBanGoc_45.2014.TT.BGTVT.PDF. A carb only approximates 14,7:1; FI + sensors (+ O₂ sensor) hold it precisely, which a catalyst needs, and cut fuel use (Vision FI 1,82 L/100 km vs Wave α carb 1,72 — note the carb Wave is *not* worse here; it's a lighter manual bike) [V figures]. The Wave α still passes with a carb + three-way catalyst [V manual p.88]. So the honest one-liner: **"Xe đời mới dùng phun xăng điện tử: máy tính tính lượng xăng thay cho sức gió"** → link to channel's phun-xăng video. Avoid claiming carbs are illegal or always thirstier.

---

## 5. Story — ≈ 60 s, 6–8 scenes (HYPERFRAMES §1b order)

Top tag line on scene 1: **"ĐỘNG CƠ ĐỐT TRONG"** (topic, small, above title).

| # | Beat (≈ s) | Title (≤ 4 words) | One subtitle (≤ 36 chars) | Hero number | Visual (one main picture, ≤ 3 labels) |
|---|---|---|---|---|---|
| 1 | Outside (6 s) | **Bộ chế hoà khí** | Wave α vặn ga: gió + xăng vào máy | **1.400 vòng/phút** (cầm chừng) → rider twists | Side view Wave α idling (real speed, slight engine shake), zoom slowly to the carb behind the cylinder, between air filter and intake. Label: "bình xăng con". |
| 2 | Key part: venturi (9 s) | **Họng khuếch tán** | Ống thắt lại, gió chạy nhanh hơn | **≈ 30 m/s** | Cut-away of carb body only (bowl, slide hidden/ghosted 35 %). Air particles (blue-white) speed up through the throat; streak length = speed. Label: "họng gió". |
| 3 | How it works: suction (9 s) | **Áp suất giảm** | Xăng bị đẩy lên, vỡ thành sương | **−0,5 %** (áp suất) — alt: "hút được 8 cm xăng, chỉ cần vài mm" | Pressure bar: atmosphere above bowl vs throat; green fuel rises up the needle jet and bursts into mist in the airstream. Labels: "áp suất khí quyển", "gíc lơ". |
| 4 | Ratio (7 s) — droppable | **Đúng tỉ lệ** | 1 g xăng cần 14,7 g không khí | **14,7 : 1** | Balance scale: 1 green fuel blob vs 14,7 air blocks; then flip to volume: 1 L xăng vs 9.300 L gió (big cube). |
| 5 | Add float bowl (8 s) | **Buồng phao** | Phao giữ mức xăng luôn ngang nhau | **10,7 mm** (mức phao) — alt: "như phao bồn cầu" | Bowl appears under throat; fuel drains → float drops → needle valve opens → fuel in → float rises → shut. Small inset icon of a toilet cistern float (optional). Labels: "phao", "kim phao". |
| 6 | Add slide + needle (10 s) | **Con trượt & kim xăng** | Vặn ga mở gió và xăng cùng lúc | **¼ → ¾ ga** (needle zone) — main jet: **0,68 mm** | Slide rises with cable; tapered needle leaves a wider gap; air stream wider and fuel mist grows together. Throttle dial at side with 3 colour bands (phụ / kim / chính). Labels: "con trượt", "kim xăng", "gíc lơ chính". |
| 7 | Add choke (6 s) — droppable | **Le gió** | Máy nguội: bớt gió, thêm xăng | **≈ 30 giây** (then OFF) | Lever ON, plate closes most of the inlet, fuel mist thick; after start lever to half → OFF. |
| 8 | Back outside (8 s) | **Gió hút xăng** | Hỗn hợp vào xi lanh, máy nổ | **3.000 vòng/phút · 25 lần nổ/giây** (channel standard) or **≈ 0,2 mL/giây ở 40 km/h** | Pull back: carb → intake port → intake valve → cylinder (reuse 4-kỳ engine art), real-speed revs, then whole bike rides off. End card: "Chế hoà khí: dùng sức gió hút xăng, pha đúng tỉ lệ." + small line "Xe đời mới: phun xăng điện tử ▶" (link to phun-xăng video). |

If long (> 60 s): drop **4** first (ratio can go as a single number on scene 3's end or on the end card), then **7** (choke). Minimum = 1-2-3-5-6-8 (≈ 50 s). Main-jet number can be dropped from 6 if crowded (keep the 3 colour bands only).

Consistency with earlier videos: blue = air, green = fuel/mixture (phun-xăng & 4-kỳ used "xanh = hỗn hợp/nhiên liệu mới"), orange = combustion only in scene 8.

---

## 6. Sound ideas (§4 rules: pitched only + short characteristic real sounds)

- **Engine idle**: low pitched pulse at firing frequency — 1.400 rpm → **11,7 firings/s** (rpm/120) [C]; use a sine/triangle thump per firing, plus a fundamental tone at 11,7 Hz × harmonics (e.g. 46,7 Hz, 93 Hz) for body.
- **Revving (scenes 1, 8)**: firing rate sweeps 11,7 → 25/s (3.000 rpm) → maybe 45/s (5.500) and back; pitch of the hum tracks rpm from the shared clock.
- **Venturi airflow (2–3)**: *not* a hiss — a soft pitched "whistle" tone whose pitch rises with air speed (e.g. 300 → 600 Hz as v 10 → 30 m/s), short swell when air accelerates.
- **Fuel rising / mist (3)**: a rising glissando sine (e.g. 400 → 900 Hz, 0,4 s) when fuel climbs the jet; tiny high "tink" sparkles (decaying sines ~2–3 kHz) as droplets burst — sparse, pitched.
- **Float needle valve (5)**: soft "tích" (decaying sine ~1,5 kHz) each time the needle seats; low "bloop" pitched tone when fuel flows in.
- **Slide lift (6)**: short mechanical "cạch" when the slide starts moving + rising tone with throttle opening; three-band colour change = three-note motif (C–E–G).
- **Choke start (7)**: real characteristic sound allowed (≤ 1 s, band-limited, fast attack/decay): starter motor "rì rì" + first catch of a cold Wave (uneven fast idle), then smoothing. Or keep synthetic: uneven thump pattern settling into regular.
- **Real sounds (≤ 1 s each, enveloped)**: Wave idle burble on scene 1 open, a short throttle blip "vroom" on scene 8. No continuous recorded engine bed.
- Music bed: light, continuous (no silence > 1 s), same key/tempo family as phun-xăng (Đô trưởng 92 BPM) for series feel.

---

## 7. Vietnamese labels (≤ 2 words each, for on-screen use)

| EN | VI on screen | Notes |
|---|---|---|
| Carburetor | **bộ chế hoà khí** / **bình xăng con** | Use both in scene 1 (title + label); people say "bình xăng con" |
| Venturi / throat | **họng khuếch tán** (title), label **họng gió** | |
| Float bowl | **buồng phao** | |
| Float | **phao** | |
| Float needle valve | **kim phao** (van kim) | |
| Main jet | **gíc lơ chính** | also spelled giclơ, giclê |
| Needle jet | **ống kim** | rarely needed |
| Pilot / slow jet | **gíc lơ phụ** | |
| Throttle slide | **con trượt** (piston ga) | |
| Jet needle | **kim xăng** | some say "kim ga" |
| Needle clip | **khoá kim** | |
| Idle mixture screw | **vít gió** | |
| Throttle stop screw | **vít ga** (vít chỉnh cầm chừng) | |
| Choke | **le gió** | Honda VN manual: "cần le gió" |
| Fuel tap | **van xăng** | Honda VN manual |
| Throttle cable | **dây ga** | |
| Air filter | **lọc gió** | |
| Intake port / valve | **cổ hút**, **xu páp nạp** | as in phun-xăng video |
| Air–fuel mixture | **hỗn hợp** (xăng + gió) | |
| Air–fuel ratio | **tỉ lệ gió / xăng 14,7 : 1** | |
| Atmospheric pressure | **áp suất khí quyển** | |
| Idle | **cầm chừng** (ga-răng-ti) | Honda VN uses "tốc độ cầm chừng" |
| Flooding | **ngộp xăng** | |
| Fuel injection | **phun xăng điện tử** | |
| Real speed / slowed | **tốc độ thật** / **chậm lại** | channel convention |

Vietnamese number style: comma decimal, dot thousands (14,7; 1.400; 9.300).

---

## 8. Caveats / unverified

- **Wave Alpha's own carb data not found** (ID number, venturi Ø, jets, float level, pilot-screw turns). Values used are the Honda **CRF110F 2013–15** (same 50 × 55,6 mm, 9,0:1, 1.400 rpm idle, same spark plug), Keihin **PB5PF** piston-valve, 15 mm. Present them as "kiểu bộ chế hoà khí của động cơ này", not as Wave-specific part numbers. BBR calls it "13 mm" → throat Ø could be 13–15 mm.
- **Venturi speed / ΔP** use mean intake flow and assumed VE; real flow is pulsed (instantaneous speed 2–3× higher). Simple steady model through a 0,68 mm jet undershoots needed fuel by ~2× — order of magnitude is right; don't show jet-flow arithmetic on screen.
- **Main jet #68 = 0,68 mm** relies on the common "Keihin round jets ≈ 1/100 mm" convention (secondary/forum sources). Honda notes Honda jet numbers don't match other makers' numbers.
- Max-power AFR 12,5–13,3 comes from Wikipedia with "citation needed"; cold-start mixture richness not quantified.
- Fuel level below needle-jet tip ("a few mm") is [E].
- Pilot-screw direction (air vs fuel screw) and factory turns-out for this carb not verified.
- Choke is described as a plate ("le gió"); PB5PF choke mechanism type not explicitly verified (could be a plate on the carb inlet — most Honda Cub-family PB carbs) [E].
- rpm at 40 km/h for Wave α (≈ 4.000) is [E].
- Carb icing claim "rare in VN" is reasoning, not data.
- Official consumption 1,72 L/100 km is a test-cycle value.
