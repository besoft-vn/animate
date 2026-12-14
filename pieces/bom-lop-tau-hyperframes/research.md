# Nghiên cứu: Máy bơm lốp mini cắm tẩu ô tô — "Hành trình nhà phát minh"

Thẻ: **[V]** đã kiểm chứng (kèm URL) · **[C]** tính toán (công thức ghi bên cạnh) · **[E]** ước lượng / kiến thức chung, CHƯA kiểm chứng.
Đơn vị áp suất: 1 bar = 100 kPa ≈ 1,02 kgf/cm² ≈ 14,5 psi. Mọi áp suất lốp là **áp đồng hồ** (bar g, chênh so với khí trời). Khí trời = 1,013 bar abs.
Mẫu kể: giống `../dieu-hoa-o-to-hyperframes/` (vấn đề → bộ phận → vấn đề mới → sửa…), "bạn" = người xem là nhà phát minh. **Tên thiết bị chỉ nói ở câu cuối.** Trước đó chỉ gọi "cỗ máy", "mô tơ", "pít tông"… ("bơm tay" ở phần mở đầu là cách cũ, được phép).

---

## 1. Mốc lịch sử (chỉ những gì có nguồn)

| Mốc | Sự kiện | Thẻ / nguồn |
|---|---|---|
| Đầu thập niên 1880 | Bật lửa điện châm **xì gà** do Friedrich Wilhelm Schindler phát minh, được cấp bằng | [V Wikipedia] https://en.wikipedia.org/wiki/Automobile_auxiliary_power_outlet |
| 1925–1926 | Bật lửa châm thuốc xuất hiện trên ô tô Mỹ; **phổ biến hẳn từ những năm 1950** | [V Wikipedia, cùng trang] |
| 1956 / 1960 | Casco (Bridgeport, Mỹ) làm bật lửa "V-coil" tự bật ra, bằng sáng chế Mỹ 2.959.664 (1960) | [V Wikipedia] |
| Sau đó | Ổ châm thuốc dần thành **ổ điện một chiều thông dụng** cho đồ cắm thêm. Chuẩn ANSI/SAE **J563** quy định ổ và phích: chân giữa là cực dương, vỏ là cực âm. Đường kính vẫn ≈ 21 mm, bằng điếu xì gà | [V Wikipedia]. Wikipedia **không** ghi năm chuyển sang làm ổ điện → không nói năm |
| 1891 (bằng sáng chế Mỹ 1893) | **Van Schrader** (van lốp ô tô ngày nay), nhà Schrader ở New York. Dùng trên hầu hết lốp ô tô, xe máy | [V] https://en.wikipedia.org/wiki/Schrader_valve |
| Máy bơm lốp 12 V đầu tiên | **Không tìm được nguồn** về năm hay hãng đầu tiên | → các bước trong video là **trình tự logic để dạy**, không phải lịch sử. Không ghi năm lên hình |

Câu "ngày xưa để châm thuốc" (câu 17) có nguồn [V]. Không nói "ai phát minh ra máy bơm lốp".

---

## 2. Con số

### 2a. Lốp xe (xe tham chiếu: Toyota Vios)
| Đại lượng | Giá trị | Thẻ / nguồn |
|---|---|---|
| Áp suất lốp Vios, lốp 185/60R15, bánh trước, lốp nguội | **230 kPa = 2,3 bar = 2,3 kgf/cm² (≈ 2,35) = 33 psi**; bánh sau 210 kPa (2,1 bar, 30 psi) | [V sách HDSD Vios qua manualslib; bảng bị lỗi định dạng] https://www.manualslib.com/manual/1795236/Toyota-Vios.html?page=608 |
| Vios lốp 175/65R14 | 220 kPa (2,2 kgf/cm², 32 psi) | [V cùng sách, trang 610] |
| Cách nói ở VN | Thợ / tài xế hay nói **"ký"** (kgf/cm²) hoặc **"PSI"**: "bơm hai ký ba", "ba mươi ba PSI". Trong lời đọc dùng **"hai phẩy ba ký"** rồi giải thích ngay "mỗi xăng ti mét vuông bị hơi đè hơn hai ký" | [E/V yếu: tóm tắt tìm kiếm Hankook VN, oto.com.vn] https://www.hankooktire.com/vn/vi/help-support/care-guide/tire-pressure.html |
| Thể tích khí trong lốp 185/60R15 | **≈ 22 L** (20–25 L). Mặt cắt ≈ elip 185 × 111 mm (×0,95), tâm ở bán kính 246 mm → 2π·0,246 m·0,0153 m² ≈ 24 L; trừ phần mép hạt lốp | [C]. Một trang hướng dẫn bơm chân ghi "12–15 L" — có vẻ thấp, không dùng |
| Khí trời cần để bơm lốp **từ 0 lên 2,3 bar** | 22 × 2,3 / 1,013 ≈ **50 L** | [C] |
| Khí trời cần để **châm thêm từ 1,6 lên 2,3 bar** | 22 × 0,7 / 1,013 ≈ **15 L** | [C] |

### 2b. Bơm tay — vì sao mỏi (câu 3–6)
Lực = áp suất × diện tích pít tông. 2,3 bar ≈ 2,35 kgf/cm².

| Ống bơm | Diện tích | Lực ấn cuối hành trình | Khí đẩy mỗi lần (hành trình 40 cm) | Số lần ấn, lốp từ 0 | Thẻ |
|---|---|---|---|---|---|
| Ống to Ø 5 cm ("bằng cổ tay") | 19,6 cm² | 19,6 × 2,35 ≈ **46 kgf** ("bao gạo gần năm mươi ký") | ≈ 0,79 L | ≈ 64 | [C] |
| Ống nhỏ Ø 2,5 cm ("nhỏ bằng nửa") | 4,9 cm² | ≈ **11,5 kgf** (**nhẹ đi 4 lần** vì đường kính ½ → diện tích ¼) | ≈ 0,20 L | 50 / 0,2 ≈ **250** ("hơn hai trăm lần") | [C] |

- Đây là lực **ở cuối mỗi lần ấn**, khi khí trong ống đã bị nén bằng áp trong lốp (phải cao hơn lốp một chút mới mở van). Đầu hành trình nhẹ hơn. [C]
- Công tổng gần như không đổi: ống nhỏ nhẹ tay nhưng phải ấn nhiều lần hơn. Đó là lý do bơm ô tô cầm tay / bơm chân có **ống hẹp**. [C/E]
- Công nén tối thiểu (đẳng nhiệt) để bơm lốp từ 0: W = p₀·V₀·⟨ln(p/p₀)⟩ ≈ 101 325 × 0,050 × 0,71 ≈ **3,6 kJ ≈ 1 Wh**. Châm thêm 1,6→2,3 bar: ≈ 1,8 kJ. [C]
- Số lần ấn thực tế nhiều hơn tính (khoảng chết, rò). Một trang hướng dẫn bơm chân ghi "lốp xẹp hẳn: vài trăm lần, 15–20 phút" [V yếu] https://scienceinsights.org/how-to-use-a-foot-pump-valves-pressure-more/
- **Bơm chân**: dùng sức chân (khoẻ hơn tay) và trọng lượng người, nhưng ống cũng nhỏ nên vẫn phải đạp nhiều [E].
- Không lặp ví dụ "bịt đầu bơm xe đạp" của video phanh động cơ: video này dùng **lực ấn và bao gạo**.

### 2c. Cỗ máy điện (mô tơ → bánh răng → thanh truyền → pít tông)
| Đại lượng | Giá trị | Thẻ / nguồn |
|---|---|---|
| Cấu tạo bơm mini 12 V | Mô tơ DC → bánh răng giảm tốc → chốt lệch tâm/tay quay → thanh truyền → **một pít tông, một xi lanh**; lá van (van một chiều) ở nắp xi lanh/ đầu ra | [E kiến thức chung, các bài tháo máy; không có nguồn đã đọc] |
| Tốc độ pít tông | "Hàng chục lần mỗi giây" | [E] — mô tơ vài nghìn–vạn vòng/phút, giảm tốc vài lần. Chưa có số đo |
| Dòng / công suất (NOCO AIR10) | Dòng làm việc **10 A**, tối đa 12 A, mô tơ **138 W**; 0–40 psi trong 3,8 phút | [V tóm tắt tìm kiếm trang hãng / BestBuy] https://www.bestbuy.com/product/noco-air10-ultrafast-10a-tire-inflator-12v-portable-air-compressor-36-slpm-inflates-0-40-psi-in-3-8-mins-black/J7GRLJLW7V/sku/10409668 |
| NOCO AIR15 | 14 A làm việc, 15 A tối đa, 200 W | [V tóm tắt] https://no.co/air15/specs (403 với bot) |
| Điện năng cho 1 lốp từ 0 | 138 W × 3,8 min ≈ **8,7 Wh** (cỡ lốp không rõ). Hiệu suất ≈ 1 Wh / 8,7 Wh ≈ **12 %** — phần lớn thành **nhiệt** | [C] |
| So "cả chục bóng đèn" | 120–140 W ÷ bóng LED gia đình 9–10 W ≈ 12–14 bóng | [C] |

### 2d. Nguồn điện: pin tiểu → pin sạc → ắc quy xe
| Đại lượng | Giá trị | Thẻ / nguồn |
|---|---|---|
| 12 V từ pin tiểu | 8 viên × 1,5 V = 12 V | [C] |
| Pin AA kiềm | ≈ 2 900 mAh ở dòng nhỏ 25 mA (≈ 3–4 Wh); dung lượng giảm mạnh khi dòng lớn | [V datasheet Energizer, qua tóm tắt] https://data.energizer.com/pdfs/e91.pdf |
| Pin tiểu ở 10 A | Điện trở trong AA kiềm ≈ 0,1–0,3 Ω/viên → 8 viên ≈ 1–2 Ω; ở 10 A sụt 10–20 V, tức là **không cấp nổi** dòng cho mô tơ; mô tơ quay yếu | [C trên số E]. Câu 13 nói "không cấp nổi, mô tơ quay yếu ớt" (đúng hơn là "hết nhanh") |
| Pin sạc lớn (Xiaomi Air Compressor 1S) | Pin **2 000 mAh = 14,8 Wh**. Sạc đầy bơm **≈ 2 lốp 205/55 R16 từ 0 lên 2,5 bar** (≈ 11 phút/lốp), hoặc ≈ 8 lốp nếu châm thêm từ 2,0 lên 2,5 bar | [V trang hãng, qua tóm tắt tìm kiếm; trang 403 với bot] https://www.mi.com/global/product/xiaomi-portable-electric-air-compressor-1s/ ; https://www.mi.com/fr/product/xiaomi-portable-electric-air-compressor-1s/ |
| Khớp với tính toán | 14,8 Wh ÷ ~7–9 Wh/lốp ≈ 2 lốp | [C] — khớp |
| Ắc quy Vios | 12 V, **35–45 Ah** (nguồn MY/ID; một bài VN ghi 50 Ah) → 420–540 Wh | [V yếu] https://www.bateriku.com/news/toyota-vios-car-battery-guide-malaysia ; https://auto2000.co.id/berita-dan-tips/aki-mobil-vios-tips |
| Ắc quy ÷ pin sạc | 420–540 / 14,8 ≈ **28–36 lần** → "gấp chừng ba mươi lần" | [C] |
| Máy phát (nổ máy) | Điện áp ổ tăng lên ≈ 13,5–15 V khi nổ máy (máy phát nạp lại); ≈ 12,5 V khi tắt máy | [V Wikipedia auxiliary power outlet] |
| Công suất máy phát Vios | Không tìm được | — không nói số |

### 2e. Ổ tẩu, phích, cầu chì, dây
| Đại lượng | Giá trị | Thẻ / nguồn |
|---|---|---|
| Cầu chì mạch ổ 12 V | Thường **10–20 A** (120–240 W); phích cắm có thể có cầu chì riêng, thường ≤ 10 A (máy bơm thường 10–15 A) | [V Wikipedia] |
| Vios | Cầu chì **15 A "P/OUTLET NO.1"** ở hộp cầu chì dưới táp lô | [V yếu, trang tra cứu] https://fuseandrelay.com/toyota/vios.html |
| Giới hạn ổ (xe Toyota/Lexus khác) | Tổng 12 V / **120 W** cho các ổ | [V yếu, không phải sách Vios] |
| Dây | Máy bơm thường có dây ≈ 3 m + ống ≈ 0,5–1 m để tới bánh sau | [E; một số sp ghi "36 inch hose"] https://www.globalindustrial.com/p/portable-air-inflator-10a-12v-36-hose |

### 2f. Nóng & nghỉ
| Đại lượng | Giá trị | Thẻ / nguồn |
|---|---|---|
| Vì sao nóng | Nén khí làm khí nóng lên (nén đoạn nhiệt 30 °C → 3,3 bar abs: ≈ 150 °C trong khí lúc nén, lý tưởng), cộng ma sát pít tông và nhiệt mô tơ; hiệu suất ≈ 12 % nên phần lớn điện thành nhiệt | [C]; [V cơ chế chung] https://autoreviewnest.com/tire-inflator-overheating-duty-cycle-heat-prevention/ |
| Chu kỳ làm việc | Canadian Tire: **chạy 10 phút, nghỉ 10 phút**. NOCO AIR15: 15 phút chạy / 45 phút nghỉ ở 30 psi. Harbor Freight: nghỉ ≥ 10 phút sau 7 phút chạy | [V] https://canadiantire.ca/en/pdp/certified-12-v-top-off-portable-air-compressor-tire-inflator-analog-6-min-2992642p.2992642.html ; https://manuals.harborfreight.com/manuals/70000-70999/70622-193175502582.pdf |
| Nhiệt độ vỏ xi lanh thật | "Nóng bỏng tay" | [E] chưa có số đo; nhiều HDSD cảnh báo không chạm xi lanh/ đầu ống |

### 2g. Đồng hồ, tự ngắt, đầu van, đèn
- **Đồng hồ áp suất** (kim hoặc số) và **tự ngắt khi đạt mức cài sẵn** (auto shut-off) có trên nhiều máy hiện nay, vd. Husky A1215, Campbell Hausfeld AF011400, Xiaomi 1S (cài 3–150 psi) [V trang sản phẩm] https://www.homedepot.com/p/Husky-12-Volt-DC-Portable-Fast-Flow-Air-Compressor-Air-Pump-Inflator-with-Digital-Pressure-Gauge-LED-Light-and-Auto-Shut-Off-A1215-005/337235424
- **Đèn LED** có trên Husky A1215 và nhiều máy khác [V cùng nguồn].
- **Đầu ống vặn ren** vào van Schrader (hoặc kẹp lẫy). Van Schrader có lõi lò xo, đầu bơm ấn lõi mở ra [V Wikipedia Schrader].
- **Hậu quả áp sai** (để ở phần an toàn, không đưa vào lời đọc): thiếu hơi → lốp bẹp, nóng, mòn mép, tốn xăng; quá căng → lốp cứng, diện tích bám ít, mòn giữa [E kiến thức chung]. Bơm khi lốp nguội; số đúng ở tem khung cửa lái [V tóm tắt Hankook VN].

### 2h. An toàn (chú thích nhỏ ở cảnh cuối / bài đăng)
- **Nổ máy khi bơm**: máy bơm ≈ 10–15 A; nổ máy để máy phát cấp điện, không làm cạn ắc quy; nhiều HDSD máy bơm 12 V khuyên nổ máy [E; HDSD Viair/Husky nói vậy, chưa đọc nguyên văn]. Đỗ chỗ thoáng (khí xả).
- Không bơm quá áp suất trên tem cửa; số trên thành lốp là **mức tối đa**, không phải mức nên bơm [V tóm tắt].
- Theo chu kỳ nghỉ của máy; không chạm xi lanh và đầu ống khi vừa bơm.
- Ổ chỉ chịu ≈ 10–20 A: không cắm chung bộ chia với đồ điện khác.

---

## 3. Hành trình nhà phát minh: vấn đề → giải pháp

| # | Vấn đề | Giải pháp | Lịch sử thật hay trình tự dạy học? |
|---|---|---|---|
| 0 | Lốp xẹp, phải bơm | Bơm tay | Thật (cách cũ) |
| 1 | Lốp ô tô căng 2,3 ký → ống to phải đè ≈ 46 kgf | Ống hẹp: nhẹ 4 lần, nhưng ≈ 250 lần ấn | Vật lý thật [C] |
| 2 | Tay mỏi | Bơm chân (chân khoẻ hơn) | Thật (bơm chân có thật), thứ tự dạy học |
| 3 | Người vẫn mỏi | **Mô tơ + bánh răng + thanh truyền + pít tông** (máy nén mini) | Cấu tạo thật [E]; thứ tự dạy học |
| 4 | Hơi chạy ngược | **Lá van một chiều** | Cấu tạo thật [E] |
| 5 | Cần điện: 8 pin tiểu không cấp nổi 10 A | (vấn đề) | [C] |
| 6 | Pin sạc lớn: chỉ ≈ 2 lốp từ 0 | (vấn đề; máy dùng pin sạc **có bán thật**, hợp châm thêm hơi) | [V Xiaomi] |
| 7 | → **Ắc quy xe** (×30) + **máy phát** | Lấy điện xe | Vật lý thật |
| 8 | Cắm vào đâu? | **Ổ tẩu** (vốn để châm thuốc) + **phích tròn** + dây dài | Lịch sử ổ tẩu [V] |
| 9 | Mô tơ kẹt → dòng tăng vọt | **Cầu chì** (ở phích và ở xe) | [V dải A] |
| 10 | Xi lanh nóng | **Nghỉ theo chu kỳ** (10 phút / 10 phút) | [V một sản phẩm] |
| 11 | Không biết đủ hơi chưa | **Đồng hồ áp suất** | Thật |
| 12 | Phải canh đồng hồ | **Tự ngắt ở mức cài** (2,3 ký) | Thật (máy đời mới) |
| 13 | Hơi xì ở đầu van | **Đầu vặn ren** vào van lốp | Thật |
| — | (bỏ khỏi lời đọc vì dài) | Đèn LED; hậu quả bơm sai áp; quên sạc pin | có thể vẽ đèn LED trong cảnh `done` |

---

## 4. Kịch bản lời đọc (27 câu, 458 âm tiết)

**Thời lượng:** tốc độ đọc video điều hoà ô tô ≈ 3,85 âm tiết/s (281 âm tiết trong ≈ 73 s đọc). 458 âm tiết → ≈ **119 s đọc + 13 s nghỉ (0,5 s × 26) + 2,9 s đầu/cuối ≈ 135 s**. Dài hơn mục tiêu 95–115 s. Cách rút (chọn theo thứ tự):
1. `after` = 0,3 s thay vì 0,5 s → −5 s.
2. Bỏ câu `fast` (−13 âm tiết, −3,4 s), gộp "không biết mỏi" vào câu `crank`.
3. Bỏ câu `strokes` (−16, −4 s): số "hơn hai trăm lần" vẫn hiện trên hình ở câu `narrow`.
4. Bỏ câu `blind` (−13, −3,4 s): câu `gauge` mở bằng "Để biết lốp đủ căng chưa, bạn gắn…".
5. Bỏ câu `alt` (−15) và nói "khi nổ máy" ngay trong câu `carbat`.
Làm cả 5 bước ≈ 401 âm tiết, 23 câu, ≈ 112 s. Nếu ElevenLabs v3 đọc nhanh hơn (≈ 4,2 âm tiết/s), giữ đủ 27 câu cũng ≈ 125 s.

Hình nền: **chiếc sedan (kiểu Vios) nhìn ngang**, bánh trước bên phải đang xẹp; người (nhân vật "bạn") đứng cạnh. Cỗ máy được **ráp dần trên một "bàn phát minh"** ở nửa trên khung hình (y 300–1100), mỗi câu chỉ thêm **một** bộ phận. Từ câu 15 trở đi, nối cỗ máy với xe. Màu: **xanh dương = hơi/khí**, **cam/đỏ = nóng, lực**, **vàng = điện**.

| # | id | Câu (đọc) | ÂT | Hình trên màn hình | Số chính (hero) |
|---|---|---|---|---|---|
| 1 | flat | Sáng ra, bạn thấy bánh xe ô tô xẹp lép, phải bơm thêm hơi. | 14 | Xe đỗ sân, nắng sớm; bánh trước bẹp xuống, lốp phình hai bên; dấu "?" trên đầu nhân vật | — |
| 2 | hand | Bạn lấy bơm tay ra ấn, nhưng mới vài chục cái, tay đã mỏi rã rời. | 16 | Nhân vật ấn bơm tay (ống đứng, tay cầm chữ T), bộ đếm tăng; giọt mồ hôi; mũi tên cam ở hai cánh tay | "30 lần" |
| 3 | why | Vì lốp ô tô phải căng tới hai phẩy ba ký: mỗi xăng ti mét vuông bị hơi đè hơn hai ký. | 22 | Phóng to: ô vuông 1 cm × 1 cm trên mặt trong lốp, quả cân 2,3 kg đặt lên; đồng hồ lốp chỉ 2,3 | **2,3 kg/cm²** |
| 4 | wide | Ống bơm to bằng cổ tay thì mỗi lần ấn, nặng như nhấc bao gạo gần năm mươi ký. | 19 | Mặt cắt ống to Ø 5 cm, pít tông bị hơi đẩy ngược (mũi tên xanh); bên cạnh bao gạo nằm trên tay cầm | **46 kg** |
| 5 | narrow | Ống bơm nhỏ bằng nửa thì ấn nhẹ đi bốn lần, nhưng mỗi lần chỉ đẩy được ít hơi. | 19 | Hai mặt cắt cạnh nhau: ống to / ống nhỏ; ô diện tích ống nhỏ = ¼ ống to (lưới 4 ô); bao gạo co thành túi nhỏ | **÷ 4** (≈ 12 kg) |
| 6 | strokes | Lốp xẹp hẳn phải ấn hơn hai trăm lần mới căng lại, mồ hôi nhễ nhại. | 16 | Bộ đếm chạy nhanh 0 → 250; lốp phồng dần rất chậm | **250 lần** |
| 7 | foot | Bạn đổi sang đạp bằng chân, vì chân khoẻ hơn tay, nhưng đạp mãi chân cũng mỏi. | 17 | Bơm chân dạng gập, chân đạp lên xuống; mũi tên lực ở đùi to hơn ở tay; sau đó chân run | — |
| 8 | idea | Hay là để một cái mô tơ điện làm thay đôi tay mình? | 13 | Bóng đèn ý tưởng; mô tơ điện nhỏ (vỏ thép, trục) xuất hiện trên bàn phát minh | — |
| 9 | crank | Mô tơ quay bánh răng, bánh răng kéo thanh truyền, đẩy pít tông nhỏ lên xuống trong xi lanh. | 19 | Mặt cắt: bánh răng nhỏ trên trục mô tơ → bánh răng to có chốt lệch tâm → thanh truyền → pít tông trong xi lanh (chậm lại, có nhãn "chậm lại"); làm sáng từng chi tiết theo lời đọc | — |
| 10 | fast | Mô tơ không biết mỏi, đẩy pít tông hàng chục lần mỗi giây. | 13 | Tăng về tốc độ nhanh (nhoè chuyển động, nhãn "nhanh"); bộ đếm lần/giây | **"hàng chục lần/giây"** (không ghi số cụ thể — [E]) |
| 11 | valve | Pít tông ép hơi qua một lá van nhỏ vào lốp; van đóng lại để hơi không chạy ngược ra. | 20 | Phóng nắp xi lanh: hạt khí xanh bị ép qua lá van (lá mở), vào ống; pít tông đi xuống thì lá van đóng, hạt không quay lại | — |
| 12 | aa | Cỗ máy cần điện, nên bạn lắp tám viên pin tiểu cho đủ mười hai vôn. | 16 | Hộp pin 8 viên AA nối tiếp, nhãn 1,5 V × 8; tổng "12 V" | **12 V** |
| 13 | aafail | Nhưng mô tơ ăn điện bằng cả chục bóng đèn, pin tiểu không cấp nổi, mô tơ quay yếu ớt. | 20 | Mô tơ bên trái, 12 bóng đèn bên phải sáng cùng lúc (cân điện); dòng điện vàng từ pin mỏng, mô tơ quay chậm dần, pít tông ì ạch | **≈ 120 W** (hoặc "= 12 bóng đèn") |
| 14 | pack | Đổi sang cục pin sạc lớn thì bơm được, nhưng chừng hai bánh xẹp hẳn là pin đã cạn. | 19 | Cục pin sạc gắn vào; vạch pin tụt theo từng lốp: lốp 1 căng → pin 50 %; lốp 2 căng → pin 0 % đỏ | **2 bánh** |
| 15 | carbat | Rồi bạn để ý: xe đã có sẵn bình ắc quy, chứa điện gấp chừng ba mươi lần cục pin đó. | 21 | Camera về xe, nắp capô trong suốt, bình ắc quy sáng; so sánh khối: cục pin nhỏ bên cạnh khối ắc quy = 30 cục pin xếp chồng | **× 30** |
| 16 | alt | Nổ máy lên, máy phát còn nạp điện liên tục, nên điện không lo cạn. | 15 | Động cơ nổ, dây đai quay máy phát; mũi tên vàng từ máy phát vào ắc quy; vạch ắc quy đứng yên ở đầy | — |
| 17 | socket | Trên táp lô lại có sẵn cái tẩu, ngày xưa để châm thuốc, nay là ổ điện mười hai vôn. | 20 | Phóng táp lô: cái tẩu cũ bật ra đỏ rực (cuộn dây nóng); rút ra → thấy ổ tròn trống, nhãn "12 V"; dây vàng từ ổ xuống ắc quy | **12 V** |
| 18 | plug | Bạn làm cho cỗ máy một phích cắm vừa khít tẩu, dây dài tới tận bánh sau. | 17 | Phích tròn (chân giữa +, lá bên −) trượt vào ổ; dây kéo từ cửa xe vòng tới bánh sau | **≈ 3 m** (tuỳ chọn) |
| 19 | fuse | Nếu mô tơ bị kẹt, dòng điện tăng vọt làm dây nóng ran; cầu chì sẽ tự đứt để bảo vệ xe. | 22 | Mô tơ kẹt (dấu ✕ đỏ), dòng vàng to dần, dây đỏ lên; trong phích có cầu chì: sợi kim loại chảy đứt, dòng tắt | **15 A** |
| 20 | heat | Bơm lâu, xi lanh nóng bỏng tay, vì không khí bị ép chặt thì nóng lên. | 16 | Mặt cắt xi lanh chuyển dần sang cam; hạt khí bị ép sát nhau thì đổi màu cam; sóng nhiệt bốc lên | (nhiệt kế đỏ, không ghi số) |
| 21 | rest | Nên chạy chừng mười phút, bạn cho cỗ máy nghỉ cho nguội rồi mới bơm tiếp. | 16 | Đồng hồ: 10 phút xanh "chạy", 10 phút xám "nghỉ"; xi lanh nguội dần về xám thép | **10 phút** |
| 22 | blind | Còn nữa: nhìn bằng mắt, bạn không biết lốp đã đủ căng chưa. | 13 | Hai lốp trông giống nhau (1,6 và 2,3) với dấu "?" | — |
| 23 | gauge | Bạn gắn đồng hồ đo, cho biết hơi trong lốp đang đè bao nhiêu ký. | 15 | Đồng hồ kim gắn trên ống; kim nhích theo nhịp bơm 1,6 → 2,0 | (kim chạy) |
| 24 | auto | Nên bạn cài sẵn hai phẩy ba ký: đủ hơi là cỗ máy tự dừng. | 15 | Màn số "CÀI 2.3"; số đo tăng 2,1 → 2,2 → 2,3 → mô tơ dừng, dấu ✓ xanh | **2,3** |
| 25 | chuck | Đầu ống vặn ren chặt vào van lốp, để hơi không xì ra ngoài. | 14 | Phóng van lốp: đầu đồng vặn ren xoay vào; trước khi vặn có hạt khí xanh rò ra, sau khi vặn kín | — |
| 26 | done | Giờ chỉ cần nổ máy, cắm tẩu, vặn van, vài phút sau lốp đã căng tròn. | 16 | Toàn cảnh, tốc độ thật: xe nổ máy, dây từ tẩu ra bánh, cỗ máy chạy, đèn LED nhỏ sáng, lốp phồng tròn | **vài phút** |
| 27 | congrats | Chúc mừng, bạn vừa phát minh ra máy bơm lốp mini cắm tẩu ô tô! | 15 | Cỗ máy hoàn chỉnh (vỏ nhựa) thu nhỏ đặt cạnh xe, nhãn từng bộ phận đã thêm; pháo giấy | — |
| | | **Tổng** | **458** | | |

### script.json (dán vào `voice/script.json`, cùng khung TTS như video điều hoà ô tô)
```json
"lines": [
 {"id": "flat", "text": "Sáng ra, bạn thấy bánh xe ô tô xẹp lép, phải bơm thêm hơi.", "after": 0.5, "file": "flat.mp3"},
 {"id": "hand", "text": "Bạn lấy bơm tay ra ấn, nhưng mới vài chục cái, tay đã mỏi rã rời.", "after": 0.5, "file": "hand.mp3"},
 {"id": "why", "text": "Vì lốp ô tô phải căng tới hai phẩy ba ký: mỗi xăng ti mét vuông bị hơi đè hơn hai ký.", "after": 0.5, "file": "why.mp3"},
 {"id": "wide", "text": "Ống bơm to bằng cổ tay thì mỗi lần ấn, nặng như nhấc bao gạo gần năm mươi ký.", "after": 0.5, "file": "wide.mp3"},
 {"id": "narrow", "text": "Ống bơm nhỏ bằng nửa thì ấn nhẹ đi bốn lần, nhưng mỗi lần chỉ đẩy được ít hơi.", "after": 0.5, "file": "narrow.mp3"},
 {"id": "strokes", "text": "Lốp xẹp hẳn phải ấn hơn hai trăm lần mới căng lại, mồ hôi nhễ nhại.", "after": 0.5, "file": "strokes.mp3"},
 {"id": "foot", "text": "Bạn đổi sang đạp bằng chân, vì chân khoẻ hơn tay, nhưng đạp mãi chân cũng mỏi.", "after": 0.5, "file": "foot.mp3"},
 {"id": "idea", "text": "Hay là để một cái mô tơ điện làm thay đôi tay mình?", "after": 0.5, "file": "idea.mp3"},
 {"id": "crank", "text": "Mô tơ quay bánh răng, bánh răng kéo thanh truyền, đẩy pít tông nhỏ lên xuống trong xi lanh.", "after": 0.5, "file": "crank.mp3"},
 {"id": "fast", "text": "Mô tơ không biết mỏi, đẩy pít tông hàng chục lần mỗi giây.", "after": 0.5, "file": "fast.mp3"},
 {"id": "valve", "text": "Pít tông ép hơi qua một lá van nhỏ vào lốp; van đóng lại để hơi không chạy ngược ra.", "after": 0.5, "file": "valve.mp3"},
 {"id": "aa", "text": "Cỗ máy cần điện, nên bạn lắp tám viên pin tiểu cho đủ mười hai vôn.", "after": 0.5, "file": "aa.mp3"},
 {"id": "aafail", "text": "Nhưng mô tơ ăn điện bằng cả chục bóng đèn, pin tiểu không cấp nổi, mô tơ quay yếu ớt.", "after": 0.5, "file": "aafail.mp3"},
 {"id": "pack", "text": "Đổi sang cục pin sạc lớn thì bơm được, nhưng chừng hai bánh xẹp hẳn là pin đã cạn.", "after": 0.5, "file": "pack.mp3"},
 {"id": "carbat", "text": "Rồi bạn để ý: xe đã có sẵn bình ắc quy, chứa điện gấp chừng ba mươi lần cục pin đó.", "after": 0.5, "file": "carbat.mp3"},
 {"id": "alt", "text": "Nổ máy lên, máy phát còn nạp điện liên tục, nên điện không lo cạn.", "after": 0.5, "file": "alt.mp3"},
 {"id": "socket", "text": "Trên táp lô lại có sẵn cái tẩu, ngày xưa để châm thuốc, nay là ổ điện mười hai vôn.", "after": 0.5, "file": "socket.mp3"},
 {"id": "plug", "text": "Bạn làm cho cỗ máy một phích cắm vừa khít tẩu, dây dài tới tận bánh sau.", "after": 0.5, "file": "plug.mp3"},
 {"id": "fuse", "text": "Nếu mô tơ bị kẹt, dòng điện tăng vọt làm dây nóng ran; cầu chì sẽ tự đứt để bảo vệ xe.", "after": 0.5, "file": "fuse.mp3"},
 {"id": "heat", "text": "Bơm lâu, xi lanh nóng bỏng tay, vì không khí bị ép chặt thì nóng lên.", "after": 0.5, "file": "heat.mp3"},
 {"id": "rest", "text": "Nên chạy chừng mười phút, bạn cho cỗ máy nghỉ cho nguội rồi mới bơm tiếp.", "after": 0.5, "file": "rest.mp3"},
 {"id": "blind", "text": "Còn nữa: nhìn bằng mắt, bạn không biết lốp đã đủ căng chưa.", "after": 0.5, "file": "blind.mp3"},
 {"id": "gauge", "text": "Bạn gắn đồng hồ đo, cho biết hơi trong lốp đang đè bao nhiêu ký.", "after": 0.5, "file": "gauge.mp3"},
 {"id": "auto", "text": "Nên bạn cài sẵn hai phẩy ba ký: đủ hơi là cỗ máy tự dừng.", "after": 0.5, "file": "auto.mp3"},
 {"id": "chuck", "text": "Đầu ống vặn ren chặt vào van lốp, để hơi không xì ra ngoài.", "after": 0.5, "file": "chuck.mp3"},
 {"id": "done", "text": "Giờ chỉ cần nổ máy, cắm tẩu, vặn van, vài phút sau lốp đã căng tròn.", "after": 0.5, "file": "done.mp3"},
 {"id": "congrats", "text": "Chúc mừng, bạn vừa phát minh ra máy bơm lốp mini cắm tẩu ô tô!", "after": 0.5, "file": "congrats.mp3"}
]
```

### Ghi chú TTS / chữ
- **Đơn vị:** đọc "**ký**" (cách tài xế VN nói kgf/cm², ≈ bar). Tránh "bar" (TTS dễ đọc thành "ba", lẫn với số 3). Trên hình ghi "2,3 kg/cm²" ở câu 3, các cảnh sau chỉ "2,3". Nếu muốn theo thói quen đồng hồ bơm cây xăng, thêm nhãn phụ "≈ 33 PSI".
- "táp lô", "pít tông", "xi lanh", "mô tơ", "xăng ti mét" viết tách để TTS đọc đúng. "ắc quy" đọc tốt.
- Dấu kiểu cũ: "khoẻ" (câu 7). Không có "hoà/hoá" trong lời đọc.
- **Giấu tên:** trước câu 27 không có "máy bơm lốp", "máy bơm", "máy nén", "bơm điện". Chữ "bơm" chỉ dùng như động từ hoặc "bơm tay" (cách cũ). Không ghi tên trên hình cho tới cảnh cuối; tiêu đề cảnh dùng tên vấn đề ("Tay mỏi", "Hết pin", "Nóng quá"…). Dòng chủ đề nhỏ phía trên tiêu đề: gợi ý "Ô TÔ · NHÀ PHÁT MINH" (không lộ tên).
- Câu `aafail` nói "không cấp nổi", đúng với vật lý (pin tiểu không cho được 10 A), thay cho "hết nhanh".

---

## 5. Điểm còn chưa chắc (cờ đỏ)
1. **Thể tích lốp ≈ 22 L** là tính từ cỡ lốp [C]; chưa có số đo của hãng. Số lần ấn (≈ 250) phụ thuộc thể tích này và kích thước ống (giả định Ø 2,5 cm × 40 cm). Câu nói "hơn hai trăm lần" để dư biên.
2. **"Ống to bằng cổ tay, gần năm mươi ký"** là ví dụ dựng [C], không phải loại bơm có thật phổ biến; lực 46 kgf là ở cuối hành trình khi lốp đã gần đủ hơi.
3. **"Hàng chục lần mỗi giây"**: chưa có số vòng quay trục khuỷu của máy mini [E]. Nếu muốn an toàn hơn: "rất nhanh, không biết mỏi".
4. **Cấu tạo bánh răng – thanh truyền – lá van**: kiến thức chung từ các bài tháo máy [E], chưa có nguồn đã đọc. Một số máy dùng mô tơ dẫn động trực tiếp tay quay không qua bánh răng.
5. **Pin tiểu ở 10 A** "không cấp nổi": tính từ điện trở trong ước lượng [C/E]; datasheet Energizer chỉ đọc được qua tóm tắt.
6. **"Hai bánh xẹp hẳn"**: số của Xiaomi 1S (lốp 205/55 R16, từ 0 lên 2,5 bar), đọc qua tóm tắt tìm kiếm (trang hãng chặn bot). Các trang vùng ghi lệch nhau (UK ghi 2,5 lốp).
7. **"Gấp chừng ba mươi lần"**: dung lượng ắc quy Vios 35–45 Ah từ nguồn MY/ID, chưa có số của Toyota VN.
8. **Cầu chì 15 A cho ổ tẩu Vios** từ trang tra cứu thứ ba; sách Vios chưa đọc được bảng cầu chì.
9. **Chu kỳ 10 phút chạy / 10 phút nghỉ** là của một sản phẩm (Canadian Tire); máy khác khác nhau (7/10, 15/45, 25/35). Câu đọc dùng "chừng mười phút".
10. **"Nổ máy khi bơm"** là khuyến cáo phổ biến trong HDSD máy bơm 12 V nhưng chưa đọc nguyên văn một HDSD.
11. **Lịch sử máy bơm 12 V** không có nguồn → không có mốc năm nào cho chính thiết bị.
12. **"Vài phút"** (câu 26): NOCO AIR10 0→40 psi 3,8 phút (lốp không rõ); Xiaomi ≈ 11 phút/lốp từ 0. Châm thêm hơi thường 1–3 phút [E]. Câu nói về lốp xẹp nhẹ thì "vài phút" đúng.

---

## 6. Nguồn (URL)
- Sách HDSD Toyota Vios (manualslib): https://www.manualslib.com/manual/1795236/Toyota-Vios.html?page=608 ; trang 610
- Ổ điện phụ ô tô (lịch sử, cầu chì, J563): https://en.wikipedia.org/wiki/Automobile_auxiliary_power_outlet
- Van Schrader: https://en.wikipedia.org/wiki/Schrader_valve
- NOCO AIR10 / AIR15: https://www.bestbuy.com/product/noco-air10-ultrafast-10a-tire-inflator-12v-portable-air-compressor-36-slpm-inflates-0-40-psi-in-3-8-mins-black/J7GRLJLW7V/sku/10409668 ; https://no.co/air15/specs
- Xiaomi Air Compressor 1S: https://www.mi.com/global/product/xiaomi-portable-electric-air-compressor-1s/ ; https://www.mi.com/fr/product/xiaomi-portable-electric-air-compressor-1s/
- Energizer E91: https://data.energizer.com/pdfs/e91.pdf
- Ắc quy Vios: https://www.bateriku.com/news/toyota-vios-car-battery-guide-malaysia ; https://auto2000.co.id/berita-dan-tips/aki-mobil-vios-tips
- Cầu chì Vios: https://fuseandrelay.com/toyota/vios.html
- Chu kỳ làm việc: https://canadiantire.ca/en/pdp/certified-12-v-top-off-portable-air-compressor-tire-inflator-analog-6-min-2992642p.2992642.html ; https://manuals.harborfreight.com/manuals/70000-70999/70622-193175502582.pdf ; https://autoreviewnest.com/tire-inflator-overheating-duty-cycle-heat-prevention/
- Đồng hồ, tự ngắt, đèn (Husky A1215): https://www.homedepot.com/p/Husky-12-Volt-DC-Portable-Fast-Flow-Air-Compressor-Air-Pump-Inflator-with-Digital-Pressure-Gauge-LED-Light-and-Auto-Shut-Off-A1215-005/337235424
- Bơm chân: https://scienceinsights.org/how-to-use-a-foot-pump-valves-pressure-more/
- Áp suất lốp (Hankook VN): https://www.hankooktire.com/vn/vi/help-support/care-guide/tire-pressure.html
