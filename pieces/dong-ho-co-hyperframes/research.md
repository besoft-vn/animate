# Research: "Đồng hồ cơ chạy thế nào?" (dữ liệu để dựng hoạt hình đúng tỉ lệ và chuyển động)

Tags: **[V]** checked against the URL shown · **[C]** calculated (working shown) · **[E]** estimate or unverified, use with care.

Reference movement: **ETA 2824-2** (Swiss automatic, 4 Hz). Its near-clone **Sellita SW200-1** shares the numbers. Cheaper comparison: **Seiko/TMI NH35A** (3 Hz).

---

## 0. Spec sheet (the numbers to animate)

| Item | ETA 2824-2 | Seiko NH35A | Tag / source |
|---|---|---|---|
| Diameter | 25.60 mm (11½ lignes) | 27.40 mm | [V] ETA CT 2824-2 (https://portal.eta.ch/technicaldocuments/index/pdf/id/1883) · [V] https://calibercorner.com/seiko-caliber-nh35a |
| Height | 4.60 mm | 5.32 mm | [V] same sources |
| Beat rate | 28,800 vph (alternances/h) | 21,600 vph | [V] ETA CT; [V] calibercorner NH35A |
| Frequency | 4 Hz | 3 Hz | [C] 28,800 / 3600 / 2 = 4; 21,600 / 3600 / 2 = 3 |
| Beats ("tích"/"tắc") per second | 8 | 6 | [C] vph / 3600 |
| One beat lasts | 125 ms | 166.7 ms | [C] 1/8 s; 1/6 s |
| Full oscillation (tích + tắc) | 250 ms | 333 ms | [C] 1/f |
| Jewels | 25 | 24 | [V] ETA CT; [V] calibercorner |
| Power reserve | 38 h minimum, 42 h typical | ≈41 h | [V] ETA CT; [V] calibercorner |
| Balance lift angle | 50° (typical) | n/a (timegrapher users usually set ~50–53°) [E] | [V] ETA CT |
| Escape wheel teeth | 15 (Swiss lever standard) | 15 | [V] https://en.wikipedia.org/wiki/Lever_escapement ("except in unusual cases, has 15 teeth") — see conflict note §2.4 |
| Escape wheel speed | 16 rpm | 12 rpm | [C] §2.3 |
| Winding | automatic, bidirectional (reversing wheels) + crown | automatic, bidirectional (Magic Lever) + crown, ~55 crown turns to full | [V] ETA portal https://portal.eta.ch/en/2824-2-2824-2-5.html ; [V] calibercorner |
| Hacking (stop-seconds) | yes ("time setting with stop-second") | yes | [V] ETA portal; [V] calibercorner |
| Factory accuracy | Standard ±12…±30 s/d; Elaboré ±7…±20; Top ±4…±15; Chronometer = COSC | −20…+40 s/d | [V] https://calibercorner.com/eta-grades ; [V] calibercorner NH35A |
| Sellita SW200-1 | 25.60 mm, 26 jewels, 28,800 vph, 38 h | — | [V] https://www.sellita.ch/images/documents/Catalogue2019_ENG.pdf |

---

## 1. Power flow (đường đi của năng lượng), in order

1. **Mainspring (dây cót)** coiled inside the **barrel (hộp cót / tang trống)**. The barrel's outer toothed rim is the first driving wheel. ETA part list: "Movement barrel complete" (pos. 14). [V] ETA CT
2. **Going train (bộ bánh xe truyền động)** — speeds up rotation and reduces torque at each stage:
   - **Centre (2nd) wheel** — 1 rev/hour. In a *textbook* movement it sits in the centre and carries the minute hand.
   - **Third wheel (bánh thứ ba)**.
   - **Fourth wheel (bánh thứ tư / bánh giây)** — **1 rev/min**, carries the seconds hand.
   - **Escape wheel (bánh thoát)** — on the fourth wheel's pinion.
3. **Swiss lever escapement (bộ thoát)**: escape wheel → **pallet fork (càng / "ngựa")** with two ruby pallet stones (entry and exit) → fork slot → **impulse jewel (roller jewel / chốt xung)** on the **double roller** of the balance staff. [V] Wikipedia Lever escapement; [V] https://horopedia.org/swiss-lever-escapement/
4. **Balance wheel + hairspring (bánh lắc + dây tóc)**: the oscillator that sets the time base. The hairspring returns the balance to centre; the escapement only gives it a short push each beat and otherwise leaves it swinging freely. [V] https://en.wikipedia.org/wiki/Balance_wheel
5. **Motion works (bộ kim)**: **cannon pinion (ống kim phút)** 1 rev/h → **minute wheel (bánh phút)** + its pinion → **hour wheel (bánh giờ)** 1 rev/12 h (12:1 total reduction). [C] 60 min × 12 = 720 min per hour-hand turn.

### 1.1 Which wheel drives which hand (textbook three-hand movement)
| Hand | Driven by | Speed |
|---|---|---|
| Seconds (kim giây) | fourth wheel | 1 rev / 60 s = 6°/s |
| Minute (kim phút) | centre wheel → cannon pinion (friction fit, so the hands can be set) | 1 rev / 3600 s = 0.1°/s |
| Hour (kim giờ) | hour wheel (via minute wheel, 12:1) | 1 rev / 43,200 s = 0.00833°/s |
[C] 360/60, 360/3600, 360/43,200

### 1.2 ETA 2824-2 specifics (important if the animation claims to *be* a 2824)
The 2824 is an **indirect-minute, direct-centre-seconds** movement:
- The **seconds wheel (fourth wheel) sits in the centre**; its long arbor runs through a **fixed centre tube** so the seconds hand is central. [V] forum thread, repair-community quotes: https://www.watchrepairtalk.com/topic/16124-eta-2824-center-wheel-drops/ ("The second wheel, 227 (ETA terminology) is indeed going thru the middle center tube")
- There is **no true centre wheel**: ETA lists an off-centre "**Intermediate wheel**" (pos. 10), "Third wheel" (pos. 11), "Second wheel" (pos. 12), "Escape wheel" (pos. 9). [V] ETA CT part list
- The **cannon pinion with driving wheel** (pos. 33) rides on the fixed centre tube; repairers report its driving wheel is turned by the **third-wheel pinion**. [V] ETA CT names the part; [E] drive path is from forum discussion (watchrepairtalk) and the tooth-count doc below.
- **Recommendation for the video:** draw a *textbook* in-line train (barrel → centre → third → fourth → escape), which is what viewers expect and is physically correct for a classic movement, and label it generically ("bộ máy cơ tiêu biểu, 4 Hz như ETA 2824"). If you draw it literally as a 2824, put the seconds wheel in the centre and the 1-rev/h wheel off-centre.

### 1.3 Tooth counts
- **ETA has not published train tooth counts** in the technical communication. [V] (absent from CT 2824-2)
- One unverified count from microscope photos of a 2824-2 wheel set [E]: barrel 101; intermediate 77 / pinion 17; third 90 / pinion 13; fourth (seconds) 108 / pinion 9; escape 20 / pinion 9; cannon driving wheel 78 / 16. Source: https://github.com/peterhudson/timegrapher/blob/main/docs/research/2824-train-wheel-counts.md
  - Self-consistency check [C]: fourth 1 rpm → third = 9/90 = 0.1 rpm = 6 rev/h → cannon wheel = 6 × 13/78 = **1 rev/h** ✓ (agrees with the "third pinion drives cannon pinion" claim). Intermediate = 6 × 13/77 = 1.013 rev/h; barrel = 1.013 × 17/101 = 0.1705 rev/h → **one barrel turn ≈ 5.9 h, ≈ 7.2 turns over 42 h**.
  - Escape: 108/9 = 12 → 12 rpm. With **20** teeth: 12 × 20 × 2 = 480 beats/min = 28,800 vph ✓. With the standard **15** teeth it would give 21,600 vph ✗. So either this escape wheel really has 20 teeth (contradicts the near-universal 15) or a count is wrong. **Do not use these counts as fact.**
- **Recommended animation train (standard, gives exactly 4 Hz with 15-tooth escape wheel)** [C]:

| Stage | Driver teeth → pinion leaves | Ratio | Speed of driven wheel |
|---|---|---|---|
| centre 80 → third pinion 10 | 8 | third: 8 rev/h |
| third 75 → fourth pinion 10 | 7.5 | fourth: 60 rev/h = **1 rpm** ✓ |
| fourth 96 → escape pinion 6 (or 112 → 7) | 16 | escape: **16 rpm** |
| escape 15 teeth × 2 beats/tooth = 30 beats/rev | — | 16 × 30 = 480 beats/min = **28,800 vph** ✓ |

  For the NH35 (21,600 vph) the fourth→escape ratio would be 12 (e.g. 72/6, or 84/7): 12 × 30 × 60 = 21,600 ✓ [C].
  The centre 80/10 and third 75/10 stages match a common textbook example (https://www.firgelliauto.com/blogs/mechanisms/watch-train worked example: ratios 8 and 7.5 give fourth wheel 1 rpm) [V].

---

## 2. Numbers for the escapement and balance

### 2.1 Balance amplitude (biên độ bánh lắc)
- Healthy modern movement, fully wound, dial-up: **≈270–310°**; below ~250° suggests a problem; above ~310–330° risks "knocking"/rebanking. [V] https://tufinawatches.com/blogs/news/understanding-270-310-degrees-amplitude-in-watches ; [V] https://barringtonwatchwinders.com/pages/amplitude
- Amplitude is measured **from rest to one extreme**: "about 270° to each side of their center equilibrium position". [V] Wikipedia Balance wheel. So at 300° the balance sweeps **600° peak-to-peak = 1⅔ turns** each beat. **This is the single most commonly mis-animated value: the balance turns well over a full revolution each way, not a small wobble.**
- Vertical positions (crown up/down) run ~20–40° lower than dial-up [E] (general timegrapher practice; source above says vertical amplitude is lower without a figure).
- Animation suggestion: **300° dial-up, full wind**; drift down toward ~250° only if you show the spring running down [E].

### 2.2 Balance motion profile [C]
Treat the balance as a sine: θ(t) = A·sin(2π f t).
- Peak angular speed at A = 300°, f = 4 Hz: 300 × 2π × 4 = **7,540 °/s ≈ 21 rev/s** (at the centre of the swing). At the extremes it stops and reverses.
- The fork and pallets are only touched while the balance is within ±25° of centre (lift angle 50°). Time spent inside the lift angle: 50 / 7,540 = **≈6.6 ms per beat** (7.4 ms at 270°).
- So the escape wheel is **locked ≈95% of the time** and moves for only ~6–7 ms out of every 125 ms. [C] 6.6/125 = 5.3%. Horopedia: the wheel "advances in small jumps, but is stopped most of the time." [V]
- **At 60 fps a frame is 16.7 ms**, i.e. the whole unlock–impulse–drop happens inside one frame at real speed. Show real time for the "watch face" shots, and use slow motion (e.g. ×1/20 or ×1/50) for the escapement close-ups, with an on-screen "chậm 20 lần" label.

### 2.3 Escape wheel motion [C]
- 15 teeth, **each tooth gives 2 beats** (one on the entry pallet, one on the exit pallet) → 30 beats per revolution.
- Per beat the escape wheel turns **360/30 = 12° (half a tooth pitch of 24°)**; per full oscillation (tích + tắc) it turns one tooth (24°).
- ETA 2824 / SW200 (8 beats/s): 8 × 12° = 96°/s → **16 rpm, one turn every 3.75 s**.
- NH35 (6 beats/s): 72°/s → **12 rpm, one turn every 5 s**.
- Small backward **recoil** at unlocking: ≈0.15–0.25° geometric + ≈0.04° dynamic. [V] horopedia (barely visible; can show as a tiny twitch in slow motion).

### 2.4 Pallet fork (càng)
- Swings between two **banking pins (chốt chặn)**; total angular travel of the pallets ("total lift angle") **generally 12–20°**. [V] horopedia Swiss lever. Animate ≈ **±7–8° about the centre line, i.e. ~15° total** [E within that range].
- **Draw (lực hút)**: the locking faces are angled so the tooth's pressure pulls the fork firmly against its banking pin between beats; ideal draw angle quoted as 9° (steel wheel/ruby pallet), commonly 13–16° recommended. [V] horopedia.
- **Guard pin / dart** stops the fork flipping if the watch is jolted. [V] horopedia.

### 2.5 Hand motion per beat [C]
- 2824 seconds hand: 6°/s ÷ 8 = **0.75° per step, 8 steps/s** ("lướt" look).
- NH35 seconds hand: 6°/s ÷ 6 = **1° per step, 6 steps/s** (slightly more visible stepping).
- (A quartz watch: 6° per step, 1 step/s — useful contrast shot.)

### 2.6 Sizes for drawing proportions
- Movement Ø 25.60 mm, height 4.60 mm. [V]
- **Balance wheel Ø: not published.** Typical for this size ≈ **9.5–10 mm**, i.e. ~37–40% of movement diameter [E]. The 2824 is described as having a large/"high power" balance [V] https://watchesbysjx.com/2020/12/quantifying-performance-movement-design-hdf.html (no mm given).
- Escape wheel Ø ≈ 3.5–4 mm; pallet fork length ≈ 4–5 mm; impulse jewel ≈ 0.2–0.3 mm across [E].
- Rotor: semicircular oscillating weight spanning nearly the full movement diameter (~25 mm) [E].
- Hairspring: ~10–14 turns, flat (2824 standard), stud at the outer end, collet at the balance staff [E].

---

## 3. Escapement cycle, step by step (what the viewer should see)

Start: balance swinging freely near one extreme, fork resting on the left banking pin, one escape tooth resting (locked) on the entry pallet's locking face.

1. **Free swing (dao động tự do)** — the balance swings back toward centre; nothing touches it except the hairspring. Escape wheel and fork are motionless (≈95% of the time). [V] horopedia "Rest"
2. **Unlocking (mở khóa)** — near the centre of the swing the **impulse jewel enters the fork slot and kicks the fork**. The fork rotates a few degrees; the entry pallet slides off the tooth's tip. The escape wheel recoils a hair, then is free. (This costs the balance a little energy.) [V] horopedia; [V] Wikipedia
3. **Impulse (truyền xung)** — the escape tooth, driven by the mainspring through the train, **slides across the sloped impulse face** of the pallet stone, pushing the fork further; the fork's slot pushes the impulse jewel, giving the balance its push. The escape wheel visibly turns (most of its 12° step). [V] Wikipedia ("The impulse received by the entrance pallet ... is transferred" to the balance)
4. **Drop (rơi)** — the tooth leaves the pallet; the wheel spins freely for a tiny angle until **another tooth slams onto the opposite (exit) pallet's locking face**. [V] Wikipedia ("the wheel is able to turn a small amount (called the drop)")
5. **Lock + draw (khóa)** — the tooth is held on the exit pallet; draw pulls the fork against the other banking pin. The impulse jewel exits the slot; **the balance continues on its free swing** to the far extreme (~300°), stops, and the hairspring sends it back. [V] Wikipedia ("The wheel is said to be locked on the exit pallet"); horopedia (draw)
6. Return swing repeats 2–5 with the **exit pallet** → "tắc". Two beats = one full oscillation = escape wheel advances one tooth.

**Where the sound comes from:** each beat produces a cluster of three tiny clicks: (a) impulse jewel hitting the fork (unlocking), (b) tooth on the impulse face, (c) **tooth dropping onto the locking face — the loudest, the main "tick"**. Timegraphers measure the time between the first and last of these and use the lift angle (50° for the 2824) to compute amplitude. [V] https://watchrepairtalk.com/topic/2727-how-does-the-timegrapheror-vibrograph-measure-amplitude ; [E] that the drop is the loudest component (standard timegrapher trace shape). At 4 Hz the sound is 8 clicks/s, evenly spaced (125 ms); "tick" (entry pallet) and "tock" (exit pallet) sound nearly identical — the "tích-tắc" difference is mostly perceptual. [E]
**Sound design suggestion:** 8 short, dry metallic clicks per second (real-time scenes), each click with a faint pre-click ~6 ms earlier [C from §2.2]; in slow-motion scenes, stretch the three-click cluster.

---

## 4. Winding (lên cót)

### 4.1 Automatic rotor (rotor tự động / quả văng) — ETA 2824-2
- Semicircular **oscillating weight** (ETA "Oscillating weight, assembled", pos. 31) pivots on the centre of the movement and swings with wrist motion. [V] ETA CT part list
- **Bidirectional**: through a **reversing wheel** + **auxiliary reversing wheel** (pos. 27–28, a pair of one-way clutch wheels), then **reduction wheel** (pos. 29) and **ratchet wheel driving wheel** (pos. 26) to the **ratchet wheel (bánh cóc)** on the barrel arbor, which coils the mainspring. [V] ETA CT part list; ETA portal "Self-winding, bidirectional".
- Big reduction: many rotor turns per barrel turn, so the rotor turns freely and fast while the ratchet creeps [E: ETA reduction ratio not published].
- When fully wound, the mainspring's outer end (bridle) slips inside the barrel so it cannot be over-wound [E standard for automatics].
- Seiko NH35: Magic Lever (pawl-lever) winds in both directions. [V] calibercorner NH35A

### 4.2 Manual winding via crown (núm vặn)
- Crown → winding stem → **sliding pinion + winding pinion** (pos. 2–3) → **crown wheel** (pos. 19) → **ratchet wheel** (pos. 20) → barrel arbor; a **click (con cóc)** stops the ratchet running back. [V] part names ETA CT; [E] the click detail is standard.
- Pulled out to the last position: the sliding pinion engages the **setting wheel** (pos. 32) → minute wheel → hands turn (cannon pinion slips on its friction fit), and the balance is stopped (stop-second). [V] ETA CT / portal.
- NH35: about **55 crown turns** from empty to full, wound clockwise. [V] calibercorner

---

## 5. Accuracy and fun facts

- **COSC chronometer**: mean daily rate **−4 to +6 s/day** (ISO 3159), tested 15 days, 5 positions, 3 temperatures. [V] https://www.cosc.swiss/chronometer-certified ; https://en.wikipedia.org/wiki/COSC
- −4…+6 s/day = 46–69 ppm [C] (6 / 86,400 = 6.9 × 10⁻⁵). Over a day the 2824 must keep **691,200 beats** within 6 s → error per beat ≈ **8.7 µs** [C] (6 s / 691,200).
- **Beats per day**: 2824 = 28,800 × 24 = **691,200**; NH35 = 21,600 × 24 = **518,400**. [C]
- Per year (365 d): 2824 ≈ **252 million** beats (252,288,000) [C].
- Balance: 4 oscillations/s × 86,400 s = **345,600 oscillations/day**; at 300° each beat the balance rim turns 600°, i.e. total ≈ **1.15 million revolutions of the balance per day** [C: 691,200 beats × 600°/360°].
- Escape wheel: 16 rpm × 1,440 min = **23,040 turns/day** [C].
- Mainspring runs ~42 h, so a watch left off the wrist on Friday evening stops around Sunday midday [C, 42 h].
- Standard-grade 2824 ±12…±30 s/day vs. NH35 −20…+40 s/day (manufacturer figures). [V]

---

## 6. Vietnamese terminology (thuật ngữ)

| English | Recommended on-screen term | Other terms seen | Notes / tag |
|---|---|---|---|
| Mainspring | **dây cót** | "cót" | Universal. [V] https://www.thegioididong.com/hoi-dap/kham-pha-cau-tao-dong-ho-co-nguyen-ly-hoat-dong-1471834 |
| Barrel | **hộp cót** | hộp tang trống, tang trống | Both used; "hộp cót" is shorter. [V] thegioididong ("hộp tang trống"); cellphones |
| Power reserve | **trữ cót** (thời gian trữ cót) | — | Standard in VN retail/watch talk. [E] (seen in dienmayxanh/thegioididong articles) |
| Gear train | **bộ bánh răng truyền động** | hệ bánh răng | [V] cellphones https://cellphones.com.vn/sforum/dong-ho-automatic-la-gi |
| Centre wheel | **bánh trung tâm** | bánh răng trung tâm | Note: thegioididong wrongly says it turns once per 12 h and carries the hour hand — it is **1 rev/h, minute hand**. |
| Third wheel | **bánh thứ ba** | bánh răng trung gian | [V] thegioididong ("Bánh răng trung gian") |
| Fourth wheel | **bánh thứ tư (bánh giây)** | bánh răng thứ 4 | [V] thegioididong |
| Escape wheel | **bánh xe thoát** | bánh thoát, **bánh xe gai**, bánh (răng) hồi | "bánh xe thoát" in cellphones; "bánh xe gai" in thegioididong; "bánh răng hồi" in thegioididong. [V] |
| Escapement | **bộ thoát** | bộ hồi | [V] cellphones; thegioididong ("bộ thoát (bộ hồi)") |
| Pallet fork | **càng ngựa** (with "ngựa" in parentheses) | **ngựa**, con ngựa, càng thoát, "pallet" | cellphones writes "ngựa (pallet fork)" [V]; "con ngựa" is the watch-repairer word [E]; "càng ngựa/càng thoát" are descriptive. "càng cua" not found for this part — avoid. |
| Pallet jewels | **chân kính (đá ruby) trên càng** | — | [E] descriptive |
| Impulse jewel | **chốt xung (chân kính xung)** | — | [E] no common VN term found; descriptive |
| Jewels | **chân kính** | jewel, đá ruby nhân tạo | Universal. [V] https://www.thegioididong.com/hoi-dap/chan-kinh-dong-ho-jewel-la-gi-co-chuc-nang-gi-1195302 |
| Balance wheel | **bánh lắc** | bánh xe cân bằng, bánh xe lắc | "bánh lắc" is what repairers/enthusiasts say [V] https://www.dienmayxanh.com/kinh-nghiem-hay/huong-dan-cach-chinh-dong-ho-co-orient-chay-nhanh-1191013 ; "bánh xe cân bằng" is the textbook/retail term [V] thegioididong. Suggest "bánh lắc (bánh xe cân bằng)" on first mention. |
| Hairspring | **dây tóc** | lò xo cân bằng | Universal. [V] thegioididong |
| Regulator (balance + hairspring) | **bộ điều hòa** | bộ dao động | [V] cellphones |
| Rotor | **quả văng** | rotor, quả lăng, bánh đà | "quả văng" [V] cellphones ("Rotor (Quả văng)"); "quả lăng" [V] dienmayxanh; "bánh đà" [V] thegioididong. Use "quả văng (rotor)". |
| Crown | **núm vặn** | núm chỉnh giờ, núm lên cót | [V] thegioididong ("Núm chỉnh giờ") |
| Hands | **kim giờ / kim phút / kim giây** | — | Universal. |
| Cannon pinion / minute wheel / hour wheel | **ống kim phút / bánh phút / bánh giờ** | — | [E] descriptive; no settled popular term. |
| Beat / vph | **nhịp** ("28.800 nhịp/giờ", "4 Hz") | dao động/giờ | Vietnamese specs usually print "28.800 vph" or "28.800 dao động/giờ". [E] Use the Vietnamese thousands separator "28.800". |

---

## 7. Summary of key numbers (ETA 2824-2, NH35 in brackets)

- 28,800 vph = 4 Hz = 8 beats/s, one beat 125 ms [21,600 vph = 3 Hz = 6 beats/s].
- Balance amplitude ≈ 270–310° each side (animate 300° → 600° peak-to-peak, ~1⅔ turns); peak speed ≈ 21 rev/s.
- Lift angle 50°; escapement action only ≈6.6 ms per beat → escape wheel locked ~95% of the time.
- Escape wheel 15 teeth, 12° (half a tooth) per beat, one tooth per oscillation, **16 rpm** [12 rpm].
- Pallet fork swings ~15° total between two banking pins.
- Fourth wheel 1 rpm (seconds), centre/minute 1 rev/h, hour wheel 1 rev/12 h; seconds hand 0.75° × 8 steps/s [1° × 6 steps/s].
- Example 4 Hz train: 80/10 × 75/10 × 96/6 = 960 → escape 16 rpm ✓.
- 25 jewels [24]; Ø 25.60 mm × 4.60 mm [27.40 × 5.32 mm]; reserve 38 h min / 42 h typical [41 h]; balance Ø ≈ 10 mm [E].
- 2824 layout caveat: seconds wheel is in the centre, minutes driven indirectly.
- COSC −4/+6 s/day; 691,200 beats/day [518,400].
