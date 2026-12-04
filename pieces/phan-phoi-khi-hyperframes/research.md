# Research: Cơ cấu phân phối khí, reference engine Toyota 1NZ-FE

Tags: [V] verified (source URL) · [C] computed (calculation shown) · [E] typical estimate / unverified.

**Engine chosen: Toyota 1NZ-FE** (1.5 L, Vios NCP42/NCP93/NCP150 and Yaris). It has DOHC, 16 valves, a timing chain, VVT-i on the intake cam, and
direct-acting shimless bucket tappets (con đội cốc). [V] https://en.wikipedia.org/wiki/Toyota_NZ_engine
Caveat: from 2003 a JDM-only revised head switched to roller rockers with hydraulic lash adjusters. The export/Vios/Yaris engine kept bucket tappets,
which is why its manual has a lifter-selection clearance procedure (see sec. 4). [V] same Wikipedia page. In Vietnam the Vios used the 1NZ-FE until about 2016,
then the 2NR-FE [E].

Main sources:
- S1: Toyota New Car Features, "1NZ-FE engine" ('05/'06 Yaris), https://www.slideshare.net/slideshow/engine-1nzfeengineeg21nzfeengine/196257393
- S2: https://australiancar.reviews/?p=52365 (secondary, but detailed)
- S3: Toyota repair-manual data, 2007 Yaris 1NZ-FE, https://workshop-manuals.com/toyota/yaris/l4-1.5l_(1nz-fe)/maintenance/tune-up_and_engine_performance_checks/valve_clearance/system_information/specifications/
- S4: spec aggregator citing the Toyota manual, https://tractortechspecs.com/toyota_1nz_fe_specs.html

## 1. Basic specs
| Item | Value | Tag |
|---|---|---|
| Layout | inline-4, 16-valve DOHC, chain drive, VVT-i | [V] S1 |
| Bore × stroke | 75.0 × 84.7 mm | [V] S1 |
| Displacement | 1497 cm³. Check: π/4·7.5²·8.47·4 = 1496.9 cm³ | [V] S1 / [C] |
| Compression ratio | 10.5:1 (11.0:1 after the 2012 update) | [V] S1, Wikipedia |
| Rated power | 79 kW @ 6000 rpm (US SAE-net); 80 kW @ 6000 (AU) | [V] S1, S2 |
| Max torque | 139 N·m @ 4200 rpm | [V] S1 |
| Idle | 550–650 rpm (MT), 650–750 rpm (AT); use **700 rpm** in calculations | [V] https://workshop-manuals.com/toyota/yaris/l4-1.5l_(1nz-fe)/maintenance/tune-up_and_engine_performance_checks/idle_speed/system_information/specifications/ |
| Redline | 6400 rpm | [V] S2 |
| Valves | 4 per cylinder (2 intake, 2 exhaust), 16 in total; included valve angle 33.5° | [V] S2 |
| Valve head Ø | intake 30.5 mm, exhaust 25.5 mm | [V] S2 |
| Valve stem Ø | about 5.0 mm, both valves (intake 4.970–4.985 mm per manual excerpts) | [V] S2 |

## 2. Valve timing (S1, Toyota table) [V]
- Intake opens (IO): from 7° ATDC to 33° BTDC, as VVT-i advances (table: "-7°–33° BTDC").
- Intake closes (IC): from 12° to 52° ABDC (the later close goes with the retarded position).
- Exhaust opens (EO): 42° BBDC. Exhaust closes (EC): 2° ATDC. The exhaust cam has a fixed phase.
- VVT-i: "controls the intake camshaft within a range of 40° (of crankshaft angle)" [V] S1.
  (S2 says 60° and gives IO "−7 to 53°". That is inconsistent with its own 225° duration, so the 40° figure from S1 is used.)
- Intake duration [C]: 33 + 180 + 12 = **225°** (also −7 + 180 + 52 = 225°, which is consistent).
- Exhaust duration [C]: 42 + 180 + 2 = **224°**.
- Overlap (trùng điệp) [C] = IO(BTDC) + EC(ATDC): fully retarded −7 + 2 = **−5°** (no overlap, a 5° gap). Fully advanced 33 + 2 = **35°**.
- Cam degrees = crank degrees / 2. Intake duration is 112.5° at the cam [C].
- Textbook wording: xupap nạp **mở sớm** up to 33° trước ĐCT and **đóng muộn** 52° sau ĐCD. Xupap thải mở sớm 42° trước ĐCD and đóng muộn 2° sau ĐCT.
  Recommended static diagram (one VVT-i position) [E]: IO 20° trước ĐCT / IC 25° sau ĐCD (still 225°), EO 42° / EC 2° → overlap 22°.

## 3. Lift / cam lobe
- Cam lobe height, standard: intake 44.617–44.717 mm, exhaust 44.666–44.766 mm [V] S4 (aggregator quoting the manual).
- Valve lift: Toyota gives no figure. S1 only says shimless lifters are used "to increase the amount of the valve lift".
  Use about **8 mm** [E]. JUN aftermarket high-lift cam is 9.0 mm, so stock is lower: https://www.junauto.co.jp/news/enews000148.html
- Base circle Ø ≈ lobe height − lift ≈ 44.7 − 8 ≈ **36.7 mm** [C from E]. With direct bucket tappets the rocker ratio is 1, so lift = lobe lift.

## 4. Valve clearance (khe hở nhiệt), cold [V] S3
- Intake **0.15–0.25 mm**, exhaust **0.25–0.35 mm**. Measured cold, between the cam base circle and the top of the tappet.
- Adjustment: no shim. The whole bucket lifter is replaced by one of a different thickness. There are 35 sizes from 5.060 to 5.740 mm in 0.020 mm steps.
  Formula for intake: new thickness = old + (measured − 0.20 mm). [V] S1 + manual excerpt (search result citing autorepairshq 2012 Yaris page).
- Why the gap exists: the valve and stem lengthen when hot. Without the gap the valve would not seat (it would leak and burn) [general textbook fact].

## 5. Timing drive
- Single-row roller chain, 8.0 mm pitch, lubricated by an oil jet [V] S1, S2. The chain has about 124 links [V-ish, parts listings, some list 120].
- Tensioner: spring plus oil pressure, with a ratchet-type non-return mechanism, a tensioner arm (slipper) and a chain guide [V] S1, S2.
- Ratio crank : cam = 1 : 2 (4-stroke) [V principle]. Teeth: **crank 18 T, each cam sprocket 36 T** [E/C]. Not found in the manual.
  Computed check: the cam sprocket wear limit is 96.2 mm measured over the chain rollers. A 36 T sprocket at 8 mm pitch has pitch Ø = 8/sin(5°) = 91.8 mm,
  plus roller about 5 mm gives about 96.8 mm, which matches. 18 T: 8/sin(10°) = 46.1 mm.
- Exhaust and intake cams are both driven by the chain (the intake through the VVT-i controller). Timing marks are aligned at TDC of cylinder 1.

## 6. Valve spring
- Free length 45.05–45.15 mm [V] S4 (aggregator). Installed height and load were not found. Typical small DOHC values: about 35 mm and about 150–180 N installed [E].
- Why springs: the spring closes the valve and keeps the tappet pressed on the cam. Above a certain rpm the valve's inertia exceeds the spring force,
  the valve stops following the cam and "floats" (hiện tượng xupap "bay"/không đóng kịp), losing compression and risking contact with the piston.

## 7. Per-second figures [C]
A valve opens once per 2 crank revolutions, i.e. once per cam revolution: openings/s = rpm / 120.
Time per crank degree = 60 / (rpm·360) s.
| rpm | openings/s per valve | ms per crank deg | intake open (225°) | exhaust open (224°) |
|---|---|---|---|---|
| 700 (idle) | 700/120 = **5.8** | 0.238 | **53.6 ms** | 53.3 ms |
| 3000 | 3000/120 = **25** | 0.0556 | **12.5 ms** | 12.4 ms |
| 6000 (rated) | **50** | 0.0278 | **6.25 ms** | 6.2 ms |
- Mean valve speed at 3000 rpm ≈ 2·8 mm / 12.5 ms ≈ **1.3 m/s** (uses the [E] 8 mm lift).
- Engine-wide at 3000 rpm: 16 valves × 25 = 400 valve openings per second [C].
- Mean piston speed at 3000 rpm = 2·0.0847·50 = 8.5 m/s [C].
- The durations are Toyota's nominal figures (usually quoted at a small check lift), so true "off-seat" time is slightly longer.

## 8. Textbook framing (CN11, GDPT 2018)
- Course: Công nghệ 11, Công nghệ cơ khí, chapter "Cấu tạo của động cơ đốt trong". In KNTT it is Bài 19 "Các cơ cấu trong động cơ đốt trong", pp. 93–98.
  The old 2006 book had a separate Bài 24 "Cơ cấu phân phối khí". [V] https://loigiaihay.com/giai-bai-19-sgk-cong-nghe-co-khi-11-ket-noi-tri-thuc-a146587.html · https://vietjack.com/giai-bai-tap-cong-nghe-11/bai-24-co-cau-phan-phoi-khi.jsp
- Role: đóng mở các cửa nạp, cửa thải đúng lúc, để nạp khí mới vào xi lanh và thải khí đã cháy ra ngoài.
- Types: **dùng xupap** (common) / dùng van trượt. Xupap is split into **xupap đặt** (valves in the cylinder block, con đội pushes the valve directly) and
  **xupap treo** (valves in the nắp máy, driven through đũa đẩy and cò mổ, or by a trục cam on the nắp máy). The key way to tell them apart is
  where the valves are mounted (thân máy vs nắp máy) [V] vietjack.
  Text: "Nếu trục cam đặt trên nắp máy, thường sử dụng xích cam làm chi tiết dẫn động trung gian" [V] vietjack. The 1NZ-FE is this case,
  with no đũa đẩy or cò mổ, and the cam pushing con đội cốc directly.
- Parts (VN): trục cam, cam / vấu cam, con đội, đũa đẩy, cò mổ, trục cò mổ, xupap (nạp/thải), lò xo xupap, đế xupap, ống dẫn hướng xupap,
  bánh răng cam / bánh răng trục khuỷu (cặp bánh răng), xích cam (xích), khe hở nhiệt (khe hở xupap), trục khuỷu.
- Operation wording: "Khi vấu cam tác động vào con đội ... lò xo xupap bị nén, xupap mở cửa nạp (thải); khi vấu cam đi qua, lò xo giãn ra, xupap đóng."
- Đồ thị (pha) phối khí: xupap mở sớm / đóng muộn so với ĐCT, ĐCD (điểm chết trên / điểm chết dưới), "để nạp đầy khí mới và thải sạch khí cháy".
  There is also góc trùng điệp, when both valves are open near ĐCT.
- Spelling: the solution sites mostly write **"xupap"** (one word, no tone mark). loigiaihay headings use "xu páp". Use "xupap" consistently.
  Also "kì" (động cơ 4 kì), "pít tông", "xi lanh", "ĐCT/ĐCD".

## 9. On-screen facts (verified or computed)
1. "Toyota 1NZ-FE: 4 xi lanh, 16 xupap, 2 trục cam trên nắp máy, dẫn động bằng xích." [V] S1
2. "Trục khuỷu quay 2 vòng, trục cam quay 1 vòng: tỉ số truyền 2 : 1." [V principle]
3. "Khe hở nhiệt (nguội): xupap nạp 0,15–0,25 mm; xupap thải 0,25–0,35 mm." [V] S3
4. "Ở 3000 vòng/phút, mỗi xupap mở 25 lần mỗi giây, mỗi lần chỉ khoảng 12,5 ms." [C]
5. "Xupap thải mở sớm 42° trước ĐCD, đóng muộn 2° sau ĐCT." [V] S1
6. "VVT-i xoay trục cam nạp sớm/muộn tới 40° góc quay trục khuỷu." [V] S1
(Optional: "Đường kính nấm xupap: nạp 30,5 mm, thải 25,5 mm." [V] S2)

## Uncertainties
- VVT-i range: Toyota S1 gives 40°, S2 gives 60°. 40° is used. IO/IC pairing at the extremes is taken from S1's table order (fully advanced is IO 33°/IC 12°).
- Stock valve lift and base circle were not found [E]. Lobe heights come from an aggregator, not a scanned Toyota page.
- Sprocket tooth counts (18/36) are inferred from the sprocket wear-limit diameter, not read from a manual.
- Valve spring installed height and load were not found. The free length is from an aggregator.
- Exact Vietnam Vios engine changeover year (1NZ-FE → 2NR-FE, about 2016) is not verified.
- The exact wording and spelling of the 2018 CN11 textbooks (KNTT / Cánh diều) were checked only through solution sites, not the books themselves.
  Whether the new books include a numeric "đồ thị pha phối khí" or only describe mở sớm/đóng muộn is also unconfirmed.
