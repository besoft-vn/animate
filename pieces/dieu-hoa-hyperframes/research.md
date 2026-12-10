# Nghiên cứu: Điều hòa / tủ lạnh "bơm nhiệt" thế nào — chu trình nén hơi (vapour-compression cycle)

Thẻ: [V] đã kiểm chứng (kèm URL) · [C] tính toán (có phép tính / CoolProp 7.x, EOS chuẩn REFPROP-tương đương) · [E] ước lượng / kiến thức chung, CHƯA kiểm chứng.
Áp suất: luôn ghi rõ **bar abs** (tuyệt đối) hay **bar g** (đồng hồ thợ = abs − 1,01). 1 bar = 14,5 psi.

---

## 0. Máy tham chiếu (reference unit)

Không hãng nào ở VN công khai đủ bảng thông số cho một model 1 HP (Panasonic VN chặn bot, 403; Daikin VN không có datasheet công khai). Vì vậy dùng **3 nguồn ghép**, ghi rõ từng số lấy từ đâu:

- **Hình dáng / lắp đặt → Daikin FTKB25WAVMV / RKB25WAVMV** (1 HP, inverter, R32, bán ở VN từ 2022, nay đã ngừng bán, thay bằng FTKB25YVMV/ZVMV).
- **Số nhiệt-điện chính thức VN → Panasonic CU/CS-XPU9XKH-8** (1 HP, R32, inverter).
- **Số kỹ thuật sâu (gas nạp, máy nén, van tiết lưu, lưu lượng gió, bảng công suất) → Daikin FTXF25F / RXF25F** (bản châu Âu, cùng lớp 2,5 kW, R32, Daikin "entry inverter"). Đây là máy *tương đương*, không phải cùng model với FTKB25 [E: giả định cùng nền tảng, chưa kiểm chứng].
  Data book: https://www.oceanairuk.com/cdn/shop/files/RXF-F_Data_Book_EEDEN25A_English.pdf

### 0a. Daikin FTKB25WAVMV / RKB25WAVMV (bản VN)
| Mục | Giá trị | Thẻ / nguồn |
|---|---|---|
| Công suất lạnh | 1 HP; 9.000 BTU/h (hãng/đại lý ghi), một số trang ghi 8.500 BTU/h ≈ 2,5 kW | [V] https://www.dienlanhhanoi.com.vn/Dieu-hoa/May-lanh-daikin-inverter-1HP/1357/Daikin-FTKB25WAVMV-RKB25WAVMV/Dieu-hoa-Daikin-1-chieu-inverter-9000BTU-FTKB25WAVMV.htm ; https://www.dienmayxanh.com/may-lanh/daikin-inverter-1-hp-ftkb25wmvmv |
| CSPF | 5,23 (nhãn 5 sao) | [V] cùng nguồn |
| Điện tiêu thụ "0,92 kW" | đại lý ghi, không rõ điều kiện, có lẽ là mức max. **Không dùng làm số định mức** | [V số trên trang] https://samnec.com.vn/dieu-hoa/daikin-FTKB25WAVMV-RKB25WAVMV ; [E] diễn giải |
| Môi chất | R32 | [V] |
| Dàn lạnh (indoor) | **R 770 × C 285 × S 242 mm, 8 kg** | [V] samnec.com.vn, dienmayxanh |
| Dàn nóng (outdoor) | **R 695 × C 418 × S 244 mm, 19 kg** (bản WAVMV). Bản FTKB25WMVMV: 745 × 418 × 270 mm, 19 kg | [V] samnec.com.vn ; dienmayxanh |
| Ống đồng | **6,4 mm (1/4") lỏng / 9,5 mm (3/8") hơi** (danh nghĩa 6,35 / 9,52 mm) | [V] đại lý: "6.4 / 9.5 mm"; van chặn Daikin "Liquid stop valve Ø6.4 / Gas stop valve Ø9.5" trong data book RXF-F |
| Chiều dài ống tối đa | **15 m**; chênh cao tối đa **12 m** | [V] dienmayxanh, dienlanhhanoi |
| Độ ồn | trong 36/32/27/23 dB(A); ngoài 47/44 dB(A) | [V] |
| Dày ống đồng (thành) | 6,35 × 0,61 mm → ID 5,1 mm; 9,52 × 0,71 mm → ID 8,1 mm | [E] độ dày thông dụng |

### 0b. Panasonic CU/CS-XPU9XKH-8 (bản VN, số chính thức)
| Mục | Giá trị | Thẻ / nguồn |
|---|---|---|
| Công suất lạnh | **2,65 kW (0,84–2,90 kW)** ≈ 9.040 BTU/h | [V, đọc qua tóm tắt tìm kiếm; trang hãng chặn tải trực tiếp] https://panasonic.com/vn/en/air-solutions/detailed-page/air-conditioner/single-split-wall-mount-air-conditioner/inverter-cooling-only/cu-cs-xpu9xkh-8.pro.html |
| EER | 3,31 W/W định mức | [V] cùng URL |
| CSPF | 4,81 | [V] cùng URL |
| Điện định mức | 2,65 / 3,31 = **0,80 kW** | [C] |
| Môi chất | R32 | [V] |

### 0c. Daikin FTXF25F + RXF25F (bản EU, cùng lớp 2,5 kW). Nguồn: data book ở trên
| Mục | Giá trị | Thẻ |
|---|---|---|
| Công suất lạnh | **2,5 kW định mức (1,3–2,8 kW)** = 8.500 BTU/h | [V] |
| Điện vào (cooling) | **0,772 kW** định mức (max 1,05 kW) | [V] |
| EER | 3,24; SEER 6,5 | [V] |
| Điều kiện định mức | trong nhà 27 °C khô / 19 °C ướt, ngoài trời 35 °C, ống 5 m | [V] |
| **Gas nạp sẵn R32** | **0,42 kg = 420 g** (ô gộp RXF20F/25F; RXF35F 0,50 kg) | [V] (cột gộp, đọc từ bảng; [E] nhỏ về việc gán cột) |
| Nạp thêm | 20 g/m cho phần ống dài hơn 10 m | [V] |
| GWP R32 | 675 → 0,42 kg = 0,28 t CO₂-tđ | [V] |
| Ống | lỏng OD 6 (van Ø6,4) / hơi 9,5 mm; dài 2–20 m; chênh cao 12 m | [V] |
| **Máy nén** | "Hermetically sealed **swing** compressor" (rotary kiểu swing của Daikin: piston quay liền cánh gạt), model 1Y078BKAX1P, motor 700 W, dầu 400 cm³ FW68DA | [V] |
| **Van tiết lưu** | **Van tiết lưu điện tử (EEV)**, sơ đồ ghi "Motor-operated valve" + "Muffler with filter", đặt **trong dàn nóng** | [V] sơ đồ đường ống trong data book |
| Dàn nóng (EU) | C 556 × R 740 × S 343 mm, 24 kg (lớn hơn RKB25 VN; RKB25 là bản chỉ làm lạnh, gọn hơn) | [V] |
| Coil dàn nóng | 1 hàng ống, 24 tầng, ống đồng ø7 mm rãnh trong (Hi-XD), bước cánh 1,4 mm, dài 670 mm, cánh nhôm "blue fin" chống ăn mòn | [V] |
| Quạt dàn nóng | quạt hướng trục (propeller), 29 m³/phút (≈ 0,48 m³/s), motor 28 W, 820 v/ph | [V] (ô gộp 25/35: [E] nhỏ) |
| **Quạt dàn lạnh** | **10,0 m³/phút** (≈ 0,167 m³/s) ở bảng công suất làm lạnh | [V] bảng công suất FTXF25F/RXF25F |
| Dải hoạt động làm lạnh | ngoài trời −10 … **48 °C** | [V] |
| Bảng công suất @ 27/19 °C trong, 35 °C ngoài | TC 2,50 kW, SHC (nhiệt hiện) 2,18 kW, PI 0,77 kW | [V] |
| @ 30/22 °C trong, 35 °C ngoài | TC 2,67, SHC 2,12, PI 0,78 kW | [V] |

**Kết luận số dùng cho video (máy "1 HP R32 inverter" điển hình):**
làm lạnh **2,5–2,65 kW**, điện **≈ 0,77–0,80 kW**, EER ≈ 3,2–3,3, gas **≈ 420 g R32** (máy VN cụ thể: [E] 0,4–0,55 kg, chưa tìm được nhãn RKB25WAVMV).

---

## 1. Ý tưởng cốt lõi + bảng bão hòa R32

- Nhiệt tự chảy từ nóng sang lạnh. Muốn đưa nhiệt từ phòng 27 °C ra ngoài trời 35 °C (ngược chiều) phải tốn công (định luật 2 nhiệt động lực học) [V, kiến thức giáo khoa] https://en.wikipedia.org/wiki/Vapor-compression_refrigeration
- Mẹo: nhiệt độ sôi của chất lỏng phụ thuộc áp suất. Áp thấp → R32 sôi ở ~8 °C (lạnh hơn phòng → hút nhiệt). Áp cao → R32 ngưng ở ~46 °C (nóng hơn trời 35 °C → nhả nhiệt). Máy nén là "cái bơm" nâng áp suất [V, cùng URL].
- R32 sôi ở **−51,7 °C** dưới 1 atm → để ngoài trời nó sôi sủi ngay [C CoolProp; khớp KTH −51,65 °C] https://kth.se/polopoly_fs/1.1118128.1636468441!/Kyla%202015%2003%20-%20New%20opportunities%20for%20R32%20ENG.pdf
- Điểm tới hạn R32: 78,1 °C / 57,8 bar abs [C CoolProp]

**Bảng bão hòa R32** [C, CoolProp]:
| T bão hòa | p (bar abs) | p (bar g) | psi g | ẩn nhiệt hóa hơi h_fg (kJ/kg) | ρ lỏng / ρ hơi (kg/m³) |
|---|---|---|---|---|---|
| 0 °C | 8,13 | 7,1 | 103 | 315 | 1055 / 22 |
| 5 °C | 9,51 | 8,5 | 123 | 307 | 1038 / 26 |
| 7 °C | 10,12 | 9,1 | 132 | 304 | 1031 / 28 |
| **8 °C** | **10,43** | **9,4** | **136** | **302** | 1027 / 28 |
| 10 °C | 11,07 | 10,1 | 146 | 299 | 1020 / 30 |
| 40 °C | 24,8 | 23,8 | 345 | 237 | 893 / 73 |
| 45 °C | 27,95 | 26,9 | 391 | 224 | 867 / 85 |
| **46 °C** | **28,6** | **27,6** | **400** | ~221 | — |
| 48 °C | 30,0 | 29,0 | 420 | 216 | 851 / 93 |
| 50 °C | 31,4 | 30,4 | 441 | 210 | 839 / 99 |

→ Giả thuyết trong đề bài đúng: bay hơi 5–10 °C ↔ **9,5–11 bar abs**; ngưng 45–50 °C ↔ **28–31 bar abs** [C].
- Đối chiếu thực tế thợ VN: áp đường hồi R32 khi chạy **125–150 psi g** (≈ 8,6–10,3 bar g ↔ bão hòa ~5–10 °C) [V, nguồn thợ/đại lý, không thống nhất hoàn toàn] https://accgroup.vn/ap-suat-gas-r32-may-inverter ; https://www.dienmayxanh.com/kinh-nghiem-hay/gas-dieu-hoa-la-gi-co-may-loai-cach-do-ap-suat-g-1416312
- Áp tĩnh (máy tắt) thợ ghi 240–245 psi g [V nguồn thợ] ≈ 16,7 bar g ≈ 17,7 bar abs ↔ bão hòa R32 ~27 °C, tức áp theo nhiệt độ môi trường lúc đo (30 °C sẽ là ~19,3 bar abs ≈ 265 psi g) [C, giá trị 30 °C: E từ nội suy CoolProp]

## 2. Bốn bộ phận và trạng thái tại từng điểm

Điểm vận hành mùa hè VN (phòng 27 °C, trời 35 °C). Giả định: bay hơi T_e = 8 °C, ngưng T_c = 46 °C (≈ trời + 11 K) [E: chênh nhiệt điển hình], quá nhiệt 5 K, quá lạnh 5 K [E, xem dưới], hiệu suất nén đẳng entropy 0,70 [E]. Tính bằng CoolProp [C].

| Điểm | Vị trí | T | p (bar abs) | Pha | h (kJ/kg) |
|---|---|---|---|---|---|
| **1** | Vào máy nén (cuối ống to, sau dàn lạnh) | **≈ 13 °C** | **10,4** | hơi quá nhiệt 5 K | 523 |
| **2** | Ra máy nén (ống đẩy, trong dàn nóng) | **≈ 85–95 °C** (tính 93 °C) | **28,6** | hơi quá nhiệt rất nóng | 582 |
| 2→3 | Dàn nóng: hơi nguội về 46 °C, ngưng tụ ở 46 °C, quá lạnh | 46 °C khi đang ngưng | 28,6 | hơi → hỗn hợp → lỏng | |
| **3** | Ra dàn nóng, trước van tiết lưu | **≈ 41 °C** | **28,6** | lỏng quá lạnh 5 K | 277 |
| **4** | Sau van tiết lưu (EEV) | **8 °C** | **10,4** | hỗn hợp: **~21 % hơi / 79 % lỏng** (theo khối lượng) | 277 |
| 4→1 | Dàn lạnh: sôi ở 8 °C, hút nhiệt phòng, quá nhiệt nhẹ | 8 → 13 °C | 10,4 | hỗn hợp → hơi | |

- Tỉ số nén: 28,6 / 10,4 = **2,7** [C]
- Nhiệt độ đẩy: R32 nóng hơn R410A khoảng **11–26 K** ở cùng điều kiện [V] (tổng hợp qua tóm tắt tìm kiếm của nghiên cứu 2019; ví dụ 102 °C với R32 so với 82 °C với R410A ở quá nhiệt 5 K, nguồn Scribd không rõ gốc) https://www.scribd.com/document/406495584/r32-effects . Prompt đoán 70–80 °C; tính toán cho **~85–95 °C** ở đầu đẩy; ống đẩy chạm vào ngoài vỏ ~70–90 °C [E]. Ghi trên màn hình "≈ 90 °C" là an toàn nhất, có ghi "khoảng".
- Biến thể: T_e 10 °C / T_c 45 °C / SH 3 K → đẩy 85 °C; T_e 6 °C / T_c 50 °C (trời nắng gắt, dàn bẩn) → đẩy 108 °C, p cao 31,4 bar [C].
- **Quá nhiệt / quá lạnh:** thực địa (R410A): quá lạnh 8–12 °F ≈ **4–7 K**, quá nhiệt 10–15 °F ≈ **6–8 K** [V, nguồn bảo trì, qua tóm tắt] https://acdirect.com/blogs/learn/r410a-pressure-chart-high-low-side . Máy inverter dùng EEV thường điều khiển theo nhiệt độ ống đẩy, quá nhiệt cuối dàn lạnh chỉ vài K [E]. Dùng 5 K / 5 K cho video.
- **Van tiết lưu trong máy inverter:** Daikin RXF-F dùng **EEV (van tiết lưu điện tử) đặt trong dàn nóng** [V, sơ đồ đường ống data book]. Máy non-inverter / giá rẻ thường dùng **ống mao (capillary)** [V, kiến thức chung; xem §6 tủ lạnh]. Hệ quả để vẽ: khi EEV nằm ở dàn nóng, **ống nhỏ nối hai cục mang hỗn hợp lạnh áp thấp** (không phải lỏng nóng). Vì vậy khi máy chạy, **cả hai ống đều lạnh** [C/E: suy từ sơ đồ]. Nếu muốn video dễ hiểu theo sơ đồ giáo khoa (van ở cạnh dàn lạnh), cứ vẽ như vậy, nhưng đừng ghi "ống nhỏ = nóng".
- Các chi tiết khác trong dàn nóng Daikin: bình tách lỏng (accumulator) trước máy nén, bộ giảm âm (muffler), van 4 ngả (bản 2 chiều; bản chỉ làm lạnh FTKB không có [E]), cảm biến nhiệt ống đẩy và dàn [V sơ đồ].
- Vận tốc trong ống (sơ đồ giáo khoa: lỏng trong ống nhỏ) [C]: lưu lượng lỏng 11,4 cm³/s trong ID 5,1 mm → **~0,55 m/s**; hơi hút 371 cm³/s trong ID 8,1 mm → **~7 m/s**.

## 3. Cân bằng năng lượng & COP

- Chu trình lý tưởng hóa ở trên [C]: q_bay hơi = 245,6 kJ/kg, công nén w = 59,3 kJ/kg, q_ngưng = 304,9 kJ/kg → COP chu trình = 4,1.
- Với 2,5 kW lạnh: lưu lượng **ṁ ≈ 10,2 g/s (≈ 37 kg/h)**, công nén ≈ 0,60 kW, nhả nhiệt ≈ 3,10 kW [C].
- Số đo thật (Daikin FTXF25F, đã gồm 2 quạt + bo mạch inverter): **2,50 kW + 0,77 kW = 3,27 kW nhả ra ngoài trời**, EER 3,24 [V số vào; C tổng].
- Panasonic XPU9: **2,65 + 0,80 = 3,45 kW**, EER 3,31 [V/C].
- Câu cho video: "Hút **2,5 kW** từ phòng + **0,8 kW** điện = thổi **3,3 kW** ra ngoài trời. 1 phần điện → hơn 3 phần mát" [C].
- So với quạt sưởi điện: 0,8 kW điện chỉ cho 0,8 kW nhiệt. Điều hòa "chuyển" được ~3× số điện nó dùng [C].
- Chênh giữa COP chu trình 4,1 và EER 3,24: do tổn thất motor/inverter, quạt (~30–60 W), sụt áp ống [E].
- **Điểm hay để vẽ:** 420 g gas ÷ 10,2 g/s ≈ **41 s** → toàn bộ lượng gas chạy hết một vòng **khoảng mỗi 40 giây** [C, dùng số nạp RXF25F].
- Thể tích hơi hút 371 cm³/s ≈ 1 lon nước ngọt (330 mL) mỗi giây [C].
- Tốc độ máy nén cần [C/E]: giả định dung tích xi lanh ~10 cm³/vòng, hiệu suất thể tích 0,9 → 371 / 9 ≈ **40 vòng/s (~2.400 v/ph)** ở công suất định mức. Dải dung tích máy nén rotary R32 inverter: 8,8–42 cm³/vòng (catalogue Highly, qua tóm tắt tìm kiếm, chưa mở PDF) [V yếu]; con số 10 cm³ là [E].

## 4. Móc so sánh (analogy)

- **Cồn xoa lên da thấy lạnh**: cồn bay hơi lấy nhiệt từ da. Ẩn nhiệt hóa hơi ethanol ≈ **920 kJ/kg** ở 25 °C, nước ≈ 2.440 kJ/kg [C CoolProp]. Cồn bay hơi nhanh vì sôi ở 78 °C (gần hơn so với nước 100 °C) và áp hơi cao [C/E].
- R32: h_fg ≈ **302 kJ/kg ở 8 °C** [C]. Nhưng ~21 % đã "tự bay hơi" khi qua van tiết lưu (flash) để tự làm lạnh mình xuống 8 °C, nên phần hữu ích trong dàn lạnh ≈ **246 kJ/kg** [C].
- Để lấy 2,5 kW: 2,5 / 0,246 ≈ **10 g R32 bay hơi mỗi giây** [C]. Tương đương: mỗi giây ~1 thìa cà phê (~10 mL lỏng) R32 sôi trong dàn lạnh [C: 10,2 g / 1,03 g/mL ≈ 10 mL].
- Cũng như mồ hôi bay hơi làm mát người; nồi áp suất ngược lại: áp cao → nước sôi ở ~120 °C [E kiến thức chung].

## 5. Phía dàn lạnh: không khí & nước ngưng

- Lưu lượng gió dàn lạnh ~**10 m³/phút** (0,167 m³/s) [V FTXF25F].
- Nhiệt hiện 2,18 kW → không khí giảm ΔT = 2.180 / (1,17 kg/m³ × 0,167 m³/s × 1.006) ≈ **11 K** → **gió ra ≈ 16 °C** khi vào 27 °C ở quạt cao [C]. Quạt thấp / lúc mới bật: **~12–14 °C** [E]. Bề mặt coil ~8–12 °C [E].
- Điểm sương không khí 27 °C, RH 70 % = **21 °C** [C CoolProp] → coil 8–12 °C thấp hơn nhiều → hơi nước đọng thành giọt trên lá nhôm, chảy vào máng, ra ống thoát nước.
- **Lượng nước ngưng** [C từ bảng Daikin]:
  - 27 °C / 19 °C ướt (RH 47 %): ẩn nhiệt = 2,50 − 2,18 = 0,32 kW → 0,32 / 2.440 kJ/kg = 0,13 g/s ≈ **0,47 L/h**
  - 30 °C / 22 °C ướt (RH 50 %): 2,67 − 2,12 = 0,55 kW → **≈ 0,8 L/h**
  - Không khí nồm/ẩm VN (RH 70–80 %): ước **~1 L/h** lúc đầu, giảm khi phòng đã khô [E]
  - → Prompt đoán 1–2 L/h là **quá cao cho máy 1 HP**. Nói "**khoảng nửa lít đến 1 lít mỗi giờ**", tức 5–10 lít mỗi đêm 10 giờ [C/E].
- Ống nước thải dàn lạnh OD 18 mm (FTXF) [V data book RXF-F, mục Drain].

## 6. Tủ lạnh: "cũng vậy"

- Cùng chu trình 4 bước: máy nén (block dưới đáy sau), dàn ngưng (lưới/ống đen sau lưng hoặc ống âm trong vách hông, ấm khi sờ), **ống mao** (ống đồng rất nhỏ, ID ~0,6–0,8 mm, dài ~1,3–3 m, thường hàn dọc ống hút), dàn bay hơi trong ngăn đá [V ống mao 1,30 m trong nghiên cứu tủ 100 W qua tóm tắt: https://core.ac.uk/download/286851963.pdf ; kích thước ID: E].
- Môi chất: **R600a (isobutane)**, nhóm an toàn A3 (dễ cháy), gas nạp **~40–60 g** [V] nghiên cứu: tối ưu 48–50 g / ~60 g https://link.springer.com/article/10.1007/s10973-024-13553-2 ; https://fptshop.com.vn/tin-tuc/dien-may/cach-nap-gas-r600a-cho-tu-lanh-188410 (A3). Tủ VN cụ thể: Toshiba GR-RT325WE-PMV inverter 249 L dùng R600a [V] https://meta.vn/tu-lanh-toshiba-inverter-249-lit-gr-rt325we-pmv-06-mg-p82908
- Ngăn đá −18 °C (tiêu chuẩn) → bay hơi **~ −25 °C** [E]; ngưng **~ 40 °C** [E].
- R600a bão hòa [C CoolProp]: −25 °C → **0,58 bar abs (thấp hơn áp khí quyển!)**; 40 °C → 5,3 bar abs; sôi ở 1 atm: −11,7 °C; h_fg ≈ 377 kJ/kg ở −25 °C. → Tỉ số nén ~9 (cao hơn điều hòa vì kéo nhiệt từ −25 °C lên 40 °C) [C].
- Điện: Toshiba 249 L **0,85 kWh/ngày** [V] → trung bình **35 W** [C]. Máy nén khi chạy **~60–100 W** [E] (tủ thử nghiệm 100 W rated [V] core.ac.uk ở trên). So với điều hòa ~800 W: tủ lạnh ≈ 1/10 [C/E].
- COP tủ lạnh thấp hơn (~1,5–2) vì chênh nhiệt lớn [E].
- Câu cho video: "Tủ lạnh cũng vậy: gas sôi ở −25 °C trong ngăn đá, nhả nhiệt ở lưới sau lưng tủ" (vì vậy đừng kê sát tường) [E].

## 7. Inverter

- Máy nén DC biến tần chạy nhanh/chậm thay vì bật/tắt. Ví dụ máy rotary BLDC 9.300 BTU/h: **15–110 Hz**; máy thường cố định 50 Hz [V, qua tóm tắt spec Samsung] https://www.samsung.com/pk/support/home-appliances/what-is-a-smart-inverter
- Dải công suất làm lạnh: Daikin RXF25F **1,3–2,8 kW** (≈ 50–110 %); Panasonic XPU9 **0,84–2,90 kW** [V].
- Vì sao tiết kiệm [V/E]:
  - Ở tải nhẹ, máy chạy chậm → chênh nhiệt ở dàn nhỏ → áp cao thấp hơn, áp thấp cao hơn → COP tăng mạnh. Daikin RXF25F: EER **3,24 ở 35 °C đầy tải → 4,79 ở 30 °C (74 % tải) → 8,41 ở 25 °C (47 % tải)** [V bảng SEER, data book].
  - Tránh đóng ngắt liên tục (mỗi lần khởi động tốn điện, nhiệt độ dao động ±1–2 °C) [V Danfoss https://www.danfoss.com/en/industries/refrigeration-and-air-conditioning/dcs/variable-speed/ ; số ±: E].
  - Tiết kiệm thực tế: **đến ~30 %** mùa hè (EMSD Hồng Kông, nguồn nhà nước) [V] https://www.emsd.gov.hk/filemanager/en/content_764/Leaflet_variable%20speed%20room%20ac.pdf ; hãng quảng cáo 30–65 % [V nhưng là quảng cáo].
- Hình ảnh: kim đồng hồ Hz: mới bật chạy cao (~90–110 Hz, kéo nhiệt nhanh) → khi phòng đạt nhiệt độ cài thì giảm còn ~20–40 Hz [E].

## 8. Lỗi thường gặp (cảnh cảnh báo)

- **Thiếu gas (xì gas):** ít môi chất → áp hút giảm. Nếu áp hút xuống dưới **8,1 bar abs (≈ 103 psi g)** thì nhiệt độ sôi < 0 °C → hơi ẩm đóng **băng/tuyết trên ống, van dịch vụ, dàn lạnh** → gió càng bị chặn, lạnh yếu [C ngưỡng từ bảng bão hòa; cơ chế: E/kiến thức thợ]. Đồng thời quá nhiệt cao, máy nén nóng (gas hồi cũng làm mát motor) [E].
- **Vì sao phải "nạp gas":** máy kín không "hao" gas khi bình thường; thiếu gas = có chỗ xì (rắc-co loe, mối hàn, dàn bị ăn mòn). Đúng quy trình: tìm và sửa chỗ xì, hút chân không, nạp theo cân (g) cho máy inverter [V một phần: Daikin yêu cầu nạp theo nhãn + 20 g/m; E: phần còn lại].
- **Lưới lọc dàn lạnh bẩn:** ít gió → coil lạnh quá → đóng băng, lạnh yếu; LBNL: suy giảm do thiếu gió điển hình < 5 % [V] https://www.osti.gov/servlets/purl/805122
- **Dàn nóng bẩn / đặt nơi nắng, bí gió:** áp cao tăng → điện máy nén tăng **10–30 %** [V báo ngành] https://www.achrnews.com/articles/84140-cleaning-air-cooled-condensers (con số "đến 37 %" chưa kiểm chứng). Ví dụ T_c 46 → 50 °C: p cao 28,6 → 31,4 bar, công nén/kg +26 %, COP chu trình 4,1 → 3,2 [C].
- Daikin RXF cho phép chạy đến **48 °C** ngoài trời [V]; dàn nóng phơi nắng trên mái tôn có thể vượt mức đó → máy tự giảm tải/ngắt bảo vệ [E].

## 9. An toàn / sự kiện

- **R32 = A2L** (hơi dễ cháy, cháy chậm) theo ASHRAE 34; vận tốc cháy **6,7 cm/s** (ngưỡng A2L ≤ 10 cm/s); giới hạn cháy dưới (LFL) **0,306 kg/m³** (~14 % thể tích) [V] https://kth.se/polopoly_fs/1.1118128.1636468441!/Kyla%202015%2003%20-%20New%20opportunities%20for%20R32%20ENG.pdf ; https://intra.kth.se/polopoly_fs/1.1118057.1636470065!/Kyla%202015%2004%20-%20Understanding%20refrigerant%20flammability%20ENG.pdf
  - 420 g trong phòng 15 m² × 2,8 m = 42 m³ → 0,01 kg/m³ = **~3 % LFL** nếu xả hết và trộn đều [C]. (Khu vực sát sàn có thể đậm hơn, vì R32 nặng hơn không khí [E].)
- **GWP**: R32 = 675 (≈ 1/3 R410A ~2.088) [V KTH; R410A: E/kiến thức chung]. ODP = 0 [E kiến thức chung].
- R600a (tủ lạnh) = A3 (dễ cháy hơn) nên chỉ nạp vài chục gram [V A3: fptshop ở trên].
- **R22 tại Việt Nam:** Nghị định 06/2022/NĐ-CP: HCFC (R22 chủ yếu) giảm theo hạn ngạch: 2025–2029 tổng tiêu thụ ≤ 32,5 % mức cơ sở; 2030–2039 bình quân ≤ 2,5 %; **từ 1/1/2040 cấm nhập khẩu và xuất khẩu HCFC** [V] https://chemical.chemlinked.com/news/chemical-news/vietnam-implements-new-odss-regulations-under-decree-no-062022nd-cp-of-lep . HCFC-22 chiếm toàn bộ hạn ngạch nhập; năm 2025 cắt hạn ngạch một nửa [V qua tóm tắt] https://vietnamnews.vn/environment/1716259/viet-nam-slashes-ozone-depleting-chemical-imports-in-half.html . "Cấm nhập điều hòa dùng R22 từ 7/1/2022": **chỉ một nguồn, chưa kiểm chứng** [E]. Không nên đưa câu này lên màn hình.

---

## 10. Kích thước để vẽ đúng tỉ lệ (máy tham chiếu)

| Vật | Kích thước | Thẻ |
|---|---|---|
| Dàn lạnh (Daikin FTKB25WAVMV) | R 770 × C 285 × S 242 mm, 8 kg | [V] |
| Dàn nóng (RKB25WAVMV) | R 695 × C 418 × S 244 mm, 19 kg | [V] |
| Ống lỏng / ống hơi | OD 6,35 / 9,52 mm (vỏ bảo ôn ngoài ~ Ø25–35 mm, thường quấn chung một bó) | [V OD]; [E bảo ôn] |
| Ống thoát nước | OD ~16–18 mm | [V FTXF: 18 mm] |
| Chiều dài ống điển hình / max | 3–5 m (định mức đo 5 m) / 15 m; chênh cao ≤ 12 m | [V] |
| Máy nén rotary 1 HP | vỏ trụ thép **Ø ~100–115 mm × cao ~220–260 mm**, 7–10 kg, đen, có bình tách lỏng nhỏ (Ø ~60 mm) đứng cạnh | [E: không tìm được bản vẽ hãng] |
| Quạt dàn nóng | hướng trục 3 cánh, **Ø ~330–380 mm** (vừa trong thân cao 418 mm) | [E] |
| Coil dàn nóng | cánh nhôm, bước cánh 1,4 mm, ống ø7 mm, 1 hàng, uốn hình L ôm mặt sau + hông; dài ống ~670 mm (bản EU) | [V bản EU]; [E hình L] |
| Quạt dàn lạnh | quạt lồng sóc (cross-flow) Ø ~95–105 mm × dài ~550–650 mm | [E] |
| Coil dàn lạnh | 2–3 mảng gấp hình "Λ" ôm quạt lồng sóc, ống ~5–7 mm, bước cánh ~1,2–1,5 mm | [E] |
| Van tiết lưu EEV | thân ~Ø 25 mm × 60–80 mm, cuộn điện từ phía trên (dàn nóng) | [E] |
| Ống mao tủ lạnh | ID ~0,6–0,8 mm, dài 1,3–3 m | [V 1,3 m một nghiên cứu]; [E] |
| Tủ lạnh tham chiếu (Toshiba 249 L) | C 1.627 × R 545 × S 620 mm, 44 kg | [V meta.vn] |

### Gợi ý màu / nhãn trạng thái
- 1 (vào máy nén): xanh nhạt, "13 °C · 10 bar · hơi"
- 2 (ra máy nén): đỏ, "~90 °C · 29 bar · hơi nóng"
- 3 (ra dàn nóng): cam, "41 °C · 29 bar · lỏng"
- 4 (sau van): xanh đậm, "8 °C · 10 bar · lỏng + hơi"

---

## 11. Những số còn chưa chắc (cờ đỏ)
1. **Gas nạp của chính RKB25WAVMV**: chưa tìm được nhãn; dùng 420 g của RXF25F (EU). [E] 0,4–0,55 kg.
2. **0,92 kW "điện tiêu thụ"** của đại lý Daikin VN mâu thuẫn với EER thực (~0,75–0,80 kW). Không dùng.
3. Nhiệt độ ống đẩy: tính 85–95 °C; thực đo phụ thuộc máy, thường 70–95 °C. Ghi "≈ 90 °C".
4. Kích thước máy nén, quạt, coil: tất cả [E].
5. Dải tần 15–110 Hz là của Samsung, không phải Daikin/Panasonic.
6. Nước ngưng ~1 L/h khi ẩm cao: ngoại suy ngoài bảng hãng.
7. Thông số Panasonic XPU9 đọc qua tóm tắt tìm kiếm (trang hãng 403 với bot).
8. Gán cột trong data book RXF-F (ô gộp 20F/25F cho gas nạp, quạt dàn nóng 25F/35F): đọc từ PDF dạng text, có thể lệch cột.
