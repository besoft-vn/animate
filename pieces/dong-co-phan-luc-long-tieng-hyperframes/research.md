# Nghiên cứu: động cơ phản lực máy bay (turbofan tỉ lệ vòng ngoài cao, hai trục)

Kiểm tra 27/12/2026. Nhãn: **[V]** có nguồn · **[C]** tự tính, có phép tính · **[E]** ước lượng, chỉ để dựng hình, không đưa lên màn hình như sự thật.
Mô hình là loại chung cỡ CFM56-7B / V2500 (máy bay thân hẹp). Trên hình không có hãng, không có mã động cơ.

## 0. Nguồn
| Mã | Nguồn |
|---|---|
| N1 | CFM56-5A Training Manual, *Basic Engine* CTC-044, 04/2000, 297 trang (tài liệu đào tạo của hãng chế tạo, đăng ở trang giáo dục của Bộ Giáo dục Pháp): https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/ressources/pedagogiques/11659/11659-ctc-044-basic-engine.pdf |
| N2 | CFM56-5A Training Manual, *Engine Systems* CTC-045, 04/2000: https://sti.eduscol.education.fr/sites/eduscol.education.fr.sti/files/ressources/pedagogiques/11659/11659-ctc-045-engine-systems.pdf |
| N3 | EASA TCDS E.004, dòng CFM56-7B, Issue 07 (01/2023): https://www.easa.europa.eu/en/downloads/7795/en |
| N4 | EASA TCDS E.003 (CFM56-5): https://www.easa.europa.eu/en/downloads/7689/en |
| N5 | Aircraft Commerce, *CFM56-7B specifications*: https://aircraft-commerce.com/wp-content/uploads/aircraft-commerce-docs/Aircraft%20guides/CFM56-7B/ISSUE58_CFM56_7B_SPECS.pdf |
| N6 | Wikipedia, CFM International CFM56: https://en.wikipedia.org/wiki/CFM_International_CFM56 |
| N7 | NASA Glenn, *Turbofan Engine*: https://www.grc.nasa.gov/www/k-12/BGP/aturbf.html |
| N8 | Đại học Cambridge, *Coatings for turbine blades*: https://www.phase-trans.msm.cam.ac.uk/2003/Superalloys/coatings/index.html |
| N9 | Boeing 737NG *Airplane Characteristics for Airport Planning*, Rev C (10/2025), §2.2.5: https://www.boeing.com/content/dam/boeing/v2/airports/acaps/737NG_REV_C.pdf |
| N10 | CTC-044 tr. 32 (sơ đồ hai trục, vẽ đúng tỉ lệ) và tr. 34 (mặt cắt dọc màu): hai bản vẽ đã số hoá để lấy đường dòng khí |

## 1. Con số
| Mục | Giá trị | Nhãn |
|---|---|---|
| Đường kính quạt | 61 in = 1,55 m (-7B) | [V] N5, N6 |
| Số cánh quạt | 24 cánh titan, bản rộng (-7B); đời -5A là 36 cánh | [V] N6, N1. Trang hãng có nêu 22 cánh cho bản nâng cấp sau này |
| Chóp quạt (spinner) | nón, quay cùng quạt | [V] N1 tr. 48 |
| Cánh dẫn hướng ra của quạt (OGV) | 70 cánh, đứng yên | [V] N1 (tr. 85) |
| Thanh đỡ khung quạt | 12, rỗng | [V] N1 tr. 89 |
| Tỉ lệ vòng ngoài | 5,1–5,5 | [V] N5, N6 |
| Phần lực đẩy của luồng vòng ngoài | ≈ 80 % (đứng yên trên mặt đất) | [V] N1 tr. 29, 37, 38, 43 |
| Máy nén thấp áp (booster) | 3 tầng, 76 cánh quay mỗi tầng; 4 hàng cánh đứng 114/128/132/102 | [V] N1 tr. 57, 59; N3 |
| Máy nén cao áp | 9 tầng; tầng 4–9 có 68/75/82/82/80/76 cánh; cánh đứng dẫn vào và tầng 1–3 xoay được | [V] N1 tr. 121, 135; N3 |
| Số cánh tầng 1–3 (38/53/60) và số cánh đứng máy nén cao áp | dựng hình | [E] chưa tìm được nguồn |
| Hàng quay và hàng đứng xen kẽ | có | [V] N1 |
| Tiết diện dòng khí nhỏ dần về sau (máy nén), lớn dần (turbine) | 0,30 → 0,05 m²; 0,15 → 0,49 m² | [C] đo từ N10, xem `pl-geo.js` |
| Tỉ số nén tổng | 32,7 (leo cao tối đa, -7B27) | [V] N6. Trên hình ghi "≈ 30 lần" |
| Buồng đốt | vành khuyên ngắn, 20 vòi phun nhiên liệu, 2 bugi | [V] N1 tr. 159, 163; N3 |
| Turbine cao áp | 1 tầng, 80 cánh; hàng cánh dẫn 21 cụm × 2 = 42 cánh | [V] N1 tr. 177, 195 |
| Turbine thấp áp | 4 tầng, 162/150/150/134 cánh; cánh dẫn tầng 1: 28 × 4 = 112 | [V] N1 tr. 207, 227 |
| Khung sau | 16 thanh đỡ | [V] N1 |
| Trục | hai trục lồng nhau: turbine thấp áp kéo quạt + booster; turbine cao áp kéo máy nén cao áp | [V] N1 tr. 29–32, N7 |
| Chiều quay | cả hai trục cùng chiều kim đồng hồ, nhìn từ sau ra trước (ALF) | [V] N1 tr. 23 |
| 100 % N1 / N2 | 5.175 / 14.460 vòng/phút, tỉ số 2,794 | [V] N3: giới hạn 5.382 = 104 %, 15.183 = 105 % |
| Nhiệt độ khí vào turbine | ≈ 1.400 °C; kim loại cánh ≈ 930 °C | [V] N8 (động cơ hiện đại nói chung) |
| Vì sao cánh không chảy | cánh rỗng, khí trích từ cuối máy nén đi vào gốc cánh, ra ở mép trước, đỉnh, mép sau, tạo màng khí mát; thêm lớp phủ gốm | [V] N1 tr. 195–196, N8 |
| Khởi động | động cơ khí nén quay trục cao áp qua hộp số phụ; đánh lửa 16 % N2, cấp nhiên liệu 22 %, ngắt 50 % (-5A) | [V] N2. Không đưa vào phim |
| Đảo chiều lực đẩy | bỏ, không đủ chỗ | – |
| Khối lượng cất cánh | tối đa ≈ 79 t; ghi "≈ 70 tấn" cho một chuyến thường | [V] N9 / [E] |
| Máy bay | dài 39,5 m, sải 34,3 m, cao 12,5 m | [V] N9. Mô hình là loại chung, không chép kiểu nào |

## 2. Đường dòng khí (số hoá từ N10)
Tỉ lệ: 420 px = bán kính quạt -5A 68,3 in/2 → 2,06 mm/px. Lõi giữ nguyên tỉ lệ thật. Quạt thu về Ø 1,55 m và đổi thành 24 cánh bản rộng, nên lõi lùi 0,08 m. Bảng điểm nằm trong `pl-geo.js` (`rOut`, `rIn`).
Vỏ ngoài, miệng hút và chóp xả: [E], theo dáng thường gặp của loại hai cửa xả riêng.

## 3. Chiều quay và góc cánh [C]
Hệ trục động cơ: x hướng ra sau (theo dòng khí), y lên, z sang trái máy bay. Quay theo chiều kim đồng hồ nhìn từ sau tương ứng với góc quanh trục x **giảm**.
Mỗi hàng cánh dựng từ tam giác vận tốc: vận tốc cánh U = ω·r lấy ở 100 % tốc độ thật, thành phần dọc trục Vx và thành phần vòng Vθ (dương là theo chiều quay).
- Hàng quay: đường nhân cánh theo vận tốc tương đối, độ dốc `(Vθ − U)/Vx`.
- Hàng đứng: theo vận tốc tuyệt đối, độ dốc `Vθ/Vx`.
- Quạt, máy nén: mép trước đi trước mép sau theo chiều quay, mặt lõm hướng về phía quay, nên đẩy khí ra sau.
- Turbine: cánh dẫn hất khí theo chiều quay, cánh quay bẻ khí ngược lại, nên lực lên cánh cùng chiều quay.
Kiểm cân bằng công (dùng Vx, Vθ ở bảng trong `pl-geo.js`): công turbine cao áp ≈ công máy nén cao áp; công 4 tầng turbine thấp áp ≈ công quạt + booster. `tools/simcheck.mjs` in ra cả hai. Các giá trị Vx, Vθ là [E] cho hợp lý, không phải số của hãng.

## 4. Chỗ minh hoạ
- Tốc độ quay trong các cảnh bên trong được làm chậm khoảng 1.000–2.000 lần (có nhãn "chậm lại"). Tỉ số N2/N1 luôn là 2,794.
- Hạt khí: số lượng, cỡ và tốc độ là minh hoạ. Hạt dày lên vì tiết diện hẹp lại; mức nén thật (≈ 30 lần áp suất) lớn hơn mức dày nhìn thấy.
- Màu hạt: xanh = mát, vàng–cam = nóng.
- Hai luồng ở cảnh vòng ngoài: số hạt chia ≈ 5 : 1 đúng tỉ lệ 5,1.
- Khi quay nhanh, hàng cánh vẽ thành đĩa nhoè, có vệt mờ quay chậm **đúng chiều** để thấy chiều quay.
- Mặt cắt hở là vỏ và cánh đứng; phần quay giữ đủ vòng như động cơ trưng bày.

## 5. Hiểu lầm cần tránh
- Không nói "khí phụt đẩy vào không khí phía sau nên máy bay chạy". Lực đẩy là phản lực của việc tăng tốc khối khí ra sau (Newton 3), nên câu trên hình là "đẩy khí ra sau, máy bay bị đẩy tới trước".
- Không nói lõi nóng tạo phần lớn lực đẩy.
- Bánh xe máy bay không có truyền động khi chạy đà (đúng với máy bay chở khách thông thường).
