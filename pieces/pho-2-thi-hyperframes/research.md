# Nghiên cứu: Tại sao pô xe 2 thì lại có bầu hơi? (ống xả cộng hưởng / expansion chamber)

Nhãn: [V] đã kiểm chứng (có URL) · [C] tự tính (có phép tính) · [E] ước lượng — KHÔNG đưa [E] lên màn hình như sự thật.
Đánh số nguồn (n) ở cuối file.

## 0. Động cơ tham chiếu: Suzuki Sport / RGV 120 ("Xì-po") = Satria 120
- Chọn mẫu này để thống nhất với tập "dong-co-hai-thi-hyperframes" và vì nổi tiếng ở VN; Satria = RG Sport/RGX120 về tên/khung [V] (1)(2). Coi "RGV 120 ở VN có máy giống Satria" là [E].
- Phương án dự phòng có số công suất/v/ph rõ hơn: Yamaha RX-King 135 — 58,0 × 50,0 mm, 132 cc, lưỡi gà; 17,5 PS @ 8.750 v/ph (1980), 18,5 PS @ 9.000 v/ph (máy "Master" sau 1991) [V] (3). Ít phổ biến ở VN hơn.

| Thông số (Satria 120) | Giá trị | Nhãn |
|---|---|---|
| Kiểu | 1 xi-lanh, 2 kì, làm mát gió, nạp lưỡi gà | [V] (1)(2) |
| Đường kính × hành trình | 56,0 × 49,0 mm | [V] (1)(2) |
| Dung tích | 120,7 cc — π/4 × 5,6² × 4,9 = 120,69 cm³ | [V] (1); [C] |
| Tỉ số nén | 7,0 : 1 | [V] (1)(2) |
| Công suất cực đại | 13 PS @ 7.500 v/ph (120S, 1997); có nguồn ghi 13,5 PS @ 8.000 | [V] (1)(2) |
| Mô-men | 12,7 N·m @ 6.000 v/ph (nguồn khác: 12,74 @ 6.500) | [V] (1)(2) |
| Góc cửa của chính xe | KHÔNG có tài liệu công bố | — |

### Góc cửa (dùng quy tắc A. G. Bell, *Two-Stroke Performance Tuning*)
- Bell Bảng 3.1: máy đỉnh công suất 7.000 v/ph → cửa xả mở 175–177°; 8.000 → 180–182°. Bảng 3.2: cửa quét 6.500 → 120–124°; 8.000 → 124–128° [V] (4).
- Chọn cho máy đỉnh 7.500 v/ph: **xả 180°, quét 126°** [E dựa trên V]. Cửa đối xứng quanh ĐCD (180° sau ĐCT) [V] (5):
  - Cửa xả: mở 180 − 90 = **90° sau ĐCT**, đóng 270° = **90° trước ĐCT** [C]
  - Cửa quét: mở 180 − 63 = **117° sau ĐCT**, đóng 243° = **117° trước ĐCT** [C]
  - Xả tự do (xả mở, quét chưa mở): 117 − 90 = 27°; pha "lọt" (quét đã đóng, xả còn mở): 243 → 270 = 27° [C]
- Nếu hiện góc trên màn hình: ghi "giá trị minh họa".

## 1. Vật lí của bầu pô (giải thích đơn giản nhưng đúng)
**Sóng áp suất, không phải dòng khí.** Khi cửa xả mở, khí cháy áp suất cao phụt ra tạo một xung áp DƯƠNG chạy dọc ống với tốc độ âm thanh trong khí nóng (cộng thêm vận tốc dòng). Khí thì chạy chậm hơn nhiều; cái "đi rồi về" là sóng. Mỗi chỗ ống đổi tiết diện phản xạ một phần sóng [V] (6).

**Tốc độ sóng a = √(γRT)** (γ ≈ 1,35 cho khí thải nóng, R ≈ 287 J/kg·K) [E cho γ, R; công thức chuẩn]:
- 300 °C (573 K): √(1,35·287·573) ≈ 471 m/s [C]
- 400 °C (673 K): ≈ 511 m/s [C]
- 500 °C (773 K): ≈ 547 m/s [C]
- 600 °C (873 K): ≈ 582 m/s [C]
- Nhiệt độ trung bình khí trong pô ~400–600 °C khi chạy tải lớn [E]; sát cửa xả nóng hơn (có nguồn nói đỉnh EGT 900–1100 °C nhưng là blog thương mại, không dùng).
- Jennings (1964) dùng **1.700 ft/s ≈ 518 m/s** cho phần lớn hệ thống; gần cửa xả vận tốc hiệu dụng ~3.500 ft/s (≈1.070 m/s) cho khoảng 30 cm đầu vì khí rất nóng và đang chạy nhanh [V] (7). Đối chiếu: 518 m/s ⇔ T = 518²/(1,35·287) ≈ 693 K ≈ 420 °C [C] — khớp dải trên.

**Cổ pô (header, 0–2° loe)** dẫn xung đi [V] (6).
**Côn loe (diffuser, loe 7–9°)**: tiết diện tăng → sóng dương phản xạ thành sóng ÂM (sóng hút/chân không) quay về cửa xả. Sóng hút tới trong lúc cửa quét mở → hút khí cháy ra, kéo hòa khí từ các-te lên xi-lanh qua cửa quét; một phần hòa khí bị kéo lố ra cổ pô [V] (6)(7). Ống xả cộng hưởng có thể kéo áp xi-lanh xuống dưới khí trời, ~ −7 psi ≈ −0,48 bar ở máy đua [V] (8); [C] 7 × 0,0689 = 0,48 bar.
**Bầu (đoạn trụ giữa)**: khoảng cách/thời gian giữa hai lần phản xạ [V] (6).
**Côn thu / côn ngược (baffle cone, thu 16–25°)**: tiết diện giảm → phản xạ sóng DƯƠNG quay về, tới ngay trước khi piston đóng cửa xả, "nút" cửa xả và đẩy phần hòa khí đã lọt vào cổ pô quay lại xi-lanh ("plugging pulse") [V] (6)(8). Jennings: dùng côn thay vì vách phẳng để giảm biên độ và kéo dài sóng dương; "một phần sóng dương mất đi khi nhặt lại hòa khí đang thoát" [V] (7).
**Đuôi pô (stinger)**: ống nhỏ, đường kính 0,59–0,63 × đường kính cổ pô, dài ≈ 12 × đường kính; là chỗ thắt giữ áp trong bầu (tăng sóng dương) nhưng vẫn xả hết khí trong bầu trước chu kì sau; thắt quá → máy nóng [V] (6)(9). Ví dụ: cổ pô 30 mm [E] → đuôi ≈ 18–19 mm, dài ≈ 220 mm [C].

**Vì sao ống thẳng / pô 4 kì không làm được việc này:**
- Ống thẳng đầu hở chỉ phản xạ sóng ÂM ở miệng ống → hút, không có sóng dương nút cửa; Jennings: không có côn thu thì "một phần hòa khí bị kéo thẳng ra cửa xả" [V] (7).
- Máy 4 kì đóng/mở bằng xupap theo trục cam; cửa xả và đường nạp không mở thông nhau lâu như 2 kì nên không cần "nút" hòa khí; pô 4 kì chủ yếu là hộp tiêu âm (vách ngăn, ống đục lỗ) làm tắt dần xung chứ không trả sóng về đúng lúc [E — nguyên lí, đối chiếu (5)(6)]. SGK: 4 kì có xupap, 2 kì có cửa quét [V] (10).

**Vì sao chỉ "vào pô" trong một dải vòng tua:** thời gian sóng đi–về do chiều dài ống và nhiệt độ quyết định, gần như cố định; thời gian cửa xả mở thì tỉ lệ nghịch với v/ph. Chỉ quanh một v/ph thì sóng hút tới lúc quét và sóng dương tới ngay trước khi đóng cửa [V] (6)(9). Jennings: máy 2 kì đua "dải công suất rất hẹp" [V] (7). Dưới dải: sóng về quá sớm (xem tính toán §2), máy "đuối", không bốc; khi vào dải công suất tăng vọt (cảm giác "vào pô"); quá dải: sóng dương về sau khi cửa đã đóng → hết hiệu ứng, công suất rơi [C/E].

## 2. Tính chiều dài cộng hưởng cho Satria 120 @ 7.500 v/ph
Công thức (Jennings / quy tắc thực hành): sóng đi tới côn thu rồi về trong đúng thời gian cửa xả mở:
L = (Eo × Vs) / (12 × N)  [m]  — hay dạng mét thường gặp L(mm) = 83,3 × Eo × Vs / N [V] (11); suy dẫn: t_mở = Eo/(6N) s (N v/ph ⇒ 6N độ/s), L = Vs·t/2 ⇒ L = Eo·Vs/(12N) [C]. 83,3 ≈ 1000/12 nên hai dạng là một [C].
- 1 vòng @ 7.500 v/ph = 60/7500 = 8,0 ms; 1° = 8,0/360 = 22,2 µs [C]
- Cửa xả mở 180° → 180 × 22,2 µs = **4,0 ms** [C]; cửa quét mở 126° → 2,8 ms [C]
- Vs = 518 m/s: L = 180 × 518 / (12 × 7500) = 93.240 / 90.000 = **1,04 m** (từ cửa xả tới điểm phản xạ hiệu dụng ở côn thu) [C]
- Vs = 550 m/s (nóng hơn): L = 180 × 550 / 90.000 = 1,10 m [C] → nhiệt độ quan trọng ngang chiều dài.
- Thời gian sóng đi–về 2 × 1,04 / 518 = **4,0 ms** = thời gian cửa xả mở (đúng theo cách thiết kế) [C].
- Sóng hút từ côn loe: nếu điểm phản xạ hiệu dụng ở ~0,55 m [E] → đi–về 1,1/518 = 2,12 ms ≈ 95° → về lúc 90 + 95 = 185° sau ĐCT, tức quanh ĐCD, giữa pha quét (117–243°) [C].
- Dưới dải, 5.000 v/ph: 1° = 33,3 µs; sóng dương về sau 4,0 ms = 120° kể từ lúc mở → 210° sau ĐCT, quá sớm (cửa quét còn mở tới 243°, cửa xả tới 270°) → hòa khí lại lọt ra sau đó [C].
- Trên dải, 9.000 v/ph: 1° = 18,5 µs; 4,0 ms = 216° → 306° sau ĐCT, sau khi cửa xả đã đóng (270°) → không nút được [C].
- Tần số xung xả @ 7.500 v/ph = 125 lần/giây (2 kì: 1 lần/vòng) [C].
- Kiểm tra với RX-King @ 9.000 v/ph nếu đổi xe: giả sử xả 186° [E] → mở 3,44 ms, L = 186 × 518/108.000 = 0,89 m [C].

## 3. Lợi ích và tổn thất hòa khí
- SAE 2010-32-0011 (máy 2 kì dụng cụ cầm tay, sản xuất hàng loạt): dùng ống xả cộng hưởng tăng **công suất 40%** so với hộp tiêu âm; ở cùng công suất, phát thải giảm 62% [V] (12). Đây là máy dụng cụ, không phải xe máy — trên màn hình ghi "có thể tới ~40%".
- Không tìm được bài đo dyno xe máy 125 cc "bầu pô vs ống thẳng" có số liệu công bố → không đưa % cho xe [—].
- Jennings: ống cộng hưởng là nguyên nhân chính cho công suất riêng "cao đến kinh ngạc" của máy đua 2 kì [V] (7).
- Lọt hòa khí (short-circuiting) khi không có/không đúng dải: SGK "Một phần hòa khí trong xilanh bị lọt ra ngoài qua cửa thải" [V] (10); VnExpress: "khoảng 25%" nhiên liệu thất thoát trực tiếp ra cổng xả [V] (13); SAE 810294: tới ~30% hòa khí mới ở một số chế độ với máy cửa piston nhỏ [V] (14); máy 50 cc chế hòa khí: hiệu suất giữ nhiên liệu 74% (tức ~26% lọt) [V] (15), [C] 100 − 74 = 26.
- Tóm lại dải điển hình 20–30% hòa khí lọt ở máy 2 kì chế hòa khí thường [E dựa trên V].

## 4. Thuật ngữ tiếng Việt
- SGK Công nghệ cơ khí 11 (KNTT/Cánh diều): "động cơ 2 kì", "cửa thải", "cửa quét", "cửa nạp", "cacte", "pit tông/xilanh", "hòa khí", "điểm chết trên/dưới (ĐCT/ĐCD)". Trích: "Pit tông đi xuống điểm chết dưới thì cửa quét, cửa thải đều mở. Cửa thải được mở ra trước." [V] (10)(16)
- Dân dã/thợ (chưa có nguồn từ điển, [E]): "pô" (ống xả, từ "pot d'échappement"), "pô bầu"/"bô bầu" = ống xả cộng hưởng, "bầu pô" = phần phình; "cổ pô" (header — cổ ống xả có nguồn [V] (17)); "côn loe" (diffuser), "côn thu"/"côn ngược" (baffle cone), "đuôi pô" (stinger), "cửa xả" (= cửa thải), "cửa quét" (= transfer port; "cửa nạp phụ" ít gặp, tránh dùng), "hòa khí", "vào pô" (lúc tua máy vào dải cộng hưởng, xe vọt lên), "lưỡi gà", "xăng pha nhớt".
- Viết "kì" (theo SGK); "2 thì" giữ trong câu hỏi vì là cách nói đời thường.

## 5. Câu chữ an toàn cho màn hình
1. "Sóng áp suất trong pô chạy ~500 m/s — nhanh hơn tiếng động ngoài trời (343 m/s)" [C từ (7); 343 m/s ở 20 °C là [V] chuẩn vật lí]
2. "Ở 7.500 v/ph, cửa xả chỉ mở khoảng 4 phần nghìn giây" [C, góc minh họa]
3. "Côn loe trả về sóng hút — kéo hòa khí lên xi-lanh" [V] (6)
4. "Côn thu trả về sóng đẩy — nhét hòa khí lọt ngược lại trước khi cửa đóng" [V] (6)(7)
5. "Pô 2 kì dài ~1 m tính từ cửa xả tới côn thu: để sóng kịp đi và về" [C]
6. "Không có bầu, tới ~1/4 hòa khí có thể lọt thẳng ra pô" [V] (13)(14)
7. (tùy chọn) "Ống xả cộng hưởng có thể tăng công suất tới ~40%" — ghi chú "thử nghiệm máy 2 kì nhỏ" [V] (12)

## 6. Uncertainties
- Không có góc cửa công bố cho Satria/RGV 120 (hay RX-King); 180°/126° là theo bảng Bell → mọi thời gian/chiều dài ở §2 là minh họa, sai số ±10%.
- Chiều dài thật của pô zin Xì-po chưa đo được; 1,04 m chỉ là kết quả công thức (công thức thực hành, đo tới điểm phản xạ hiệu dụng — các tài liệu đo tới giữa hoặc cuối côn thu khác nhau).
- γ, nhiệt độ khí trong pô thay đổi theo tải/hỗn hợp; tốc độ sóng 470–580 m/s.
- Mức tăng 40% là trên máy dụng cụ so với hộp tiêu âm, không phải xe máy so với ống thẳng.
- "Máy RGV 120 VN = Satria 120" chưa có tài liệu Suzuki VN xác nhận.
- Thuật ngữ dân dã (côn loe, côn thu, vào pô, đuôi pô) lấy từ cách nói phổ biến, chưa có nguồn viết chính thống; "cửa nạp phụ" cho cửa quét hiếm gặp.
- 25% (VnExpress) không nêu điều kiện đo; SAE 30% là "ở một số chế độ".

## Nguồn
1. https://en.wikipedia.org/wiki/Suzuki_Satria
2. https://www.gridoto.com/read/222493940/otojadul-diluncurkan-pada-1997-inilah-kiprah-suzuki-satria-120-di-indonesia-bebek-super-di-masanya
3. https://en.wikipedia.org/wiki/Yamaha_RX-King_135
4. A. G. Bell, Two-Stroke Performance Tuning, Bảng 3.1–3.2: https://www.tomosforum.nl/uploads/File/performance-tuning-graham-bell.pdf
5. https://en.wikipedia.org/wiki/Two-stroke_engine ; https://mh-aerotools.de/airfoils/hdi_enginetiming.htm
6. https://en.wikipedia.org/wiki/Expansion_chamber (góc 7–9°, 16–25°, 0–2°; đuôi 0,59–0,63 × và 12 ×)
7. G. Jennings, "Tuned exhaust for the two-stroke", Cycle World 11/1964: https://magazine.cycleworld.com/article/1964/11/1/tuned-exhaust-for-the-two-stroke
8. G. Jennings, Two-Stroke Tuner's Handbook (1973), tr.82–83: https://www.vintagesleds.com/library/manuals/misc/Two-stroke%20Tuner's%20Handbook.pdf
9. https://www.qsl.net/dl3sjb/2_stroke_exhaust_theory.htm (chiều dài theo v/ph, đuôi pô làm máy nóng)
10. SGK Công nghệ cơ khí 11 KNTT Bài 18: https://loigiaihay.com/giai-bai-18-sgk-cong-nghe-co-khi-11-ket-noi-tri-thuc-a146556.html
11. https://www.rctech.net/forum/showthread.php?p=2076776 (Lt = Eo·Vs/N; 83,3 × Eo·Vs/N; 1700 ft/s = 518,16 m/s)
12. SAE 2010-32-0011: https://saemobilus.sae.org/content/2010-32-0011
13. https://vnexpress.net/tai-sao-xe-may-hai-thi-bien-mat-2948645.html
14. SAE 810294: https://saemobilus.sae.org/papers/a-study-fuel-economy-small-piston-ported-two-stroke-engines-810294
15. https://www.osti.gov/biblio/253604 (50 cc, trapping 74% → 87%)
16. SGK Công nghệ cơ khí 11 Cánh diều Bài 18: https://loigiaihay.com/giai-bai-18-sgk-cong-nghe-co-khi-11-canh-dieu-a149791.html
17. https://gearvn.com/blogs/cong-nghe/dong-co-piston-chi-can-cuc-may-de-chay-the-cai-ong-po-co-tac-dung-gi
