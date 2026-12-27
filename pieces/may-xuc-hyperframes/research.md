# Máy xúc bánh xích thuỷ lực 20–22 tấn: số liệu, cấu tạo, nguồn

Ký hiệu: không ghi gì = có nguồn; **≈** = đo trên hình vẽ có tỉ lệ hoặc suy ra; **minh hoạ** = chọn để nhìn rõ, không có nguồn.
Mô hình trong phim không theo một nhãn hiệu, không logo; kích thước chính lấy theo máy A.

## Nguồn
- **A** Komatsu PC200-10M0, brochure CE (bảng số + hình bên có tỉ lệ, trang 17): https://www.komatsu.com/content/dam/komatsu/websites/south-africa/documents/brochures/komatsu-pc200-10m0-ce-brochure-ksa.pdf
- **B** Volvo EC200E, brochure: https://power-equip.com/wp-content/uploads/2019/06/VOLVO-EC200E-BROCHURE.pdf
- **C** Bài báo về cơ cấu gầu máy 20 t (vị trí các chốt trên tay gầu), bản preprint: https://doi.org/10.5194/ms-2026-167
- **D** Komatsu PC200LC-8M0, trang sản phẩm komatsu.com (en-au): 21,96 t, 439 l/phút, 37,27 MPa, quay 12,4 vòng/phút
- **E** Kawasaki, catalogue bơm K3V (global.kawasaki.com, Catalog_pdf5): K3V112 = 112 cm³/vòng, hai bơm nối tiếp, đĩa nghiêng; nghiêng nhiều → hành trình pít tông dài → lưu lượng lớn
- **F** Bằng sáng chế Mỹ: 12173477 (xi lanh cần duỗi = nâng; xi lanh tay gầu duỗi = kéo về; xi lanh gầu duỗi = gập gầu; dầu vào khoang đáy = duỗi) · 10422437, 12104353 (van điều khiển chính, con trượt do áp suất điều khiển từ tay gạt đẩy) · 6266901, 10968605 (khớp xoay giữa) · 10274049 (truyền động chạy)
- **G** Tài liệu sửa chữa/đào tạo trên Scribd: khớp xoay Cat 374F, 320DL (569064378, 623245760); bộ truyền động chạy Hyundai (509244278: mô tơ đĩa nghiêng + van cân bằng + phanh + giảm tốc hành tinh, bánh sao bắt vào vỏ giảm tốc)
- **H** Tay gạt: Wikipedia "Excavator controls" (kiểu ISO: trái = quay + tay gầu; phải = cần + gầu), ISO 10968
- **I** Tin bán phụ tùng (yếu): vành răng quay 96 răng (brokentractor.com 206-25-00200, có thể của máy 22 t), bánh răng nhỏ 13 hoặc 15 răng (machinerytrader)

## Số liệu dùng trong phim
| Mục | Giá trị | Nguồn |
|---|---|---|
| Khối lượng | 19,9–20,5 t (A), 21,96 t (D) | A, D |
| Cần / tay gầu / gầu | 5.700 mm / 2.925 mm / 0,8 m³ | A |
| Xi lanh cần (2) | Ø 120 × hành trình 1.334 × cần pít tông Ø 85 mm | A |
| Xi lanh tay gầu (1) | Ø 135 × 1.490 × Ø 95 mm | A |
| Xi lanh gầu (1) | Ø 115 × 1.120 × Ø 80 mm | A |
| Chốt trên tay gầu, thanh lắc, thanh nối | BQ 2.915, BH 1.050, BE 750, BN 2.506 mm; góc QBH 163,6°, QBN 0,61° | C |
| Chốt chân cần, chốt xi lanh cần, vị trí chốt trên cần | ≈ đo trên hình bên, 122 điểm ảnh/m (kiểm: tay gầu đo 2,928 so với 2,925 m) | A, ≈ |
| Chiều dài xi lanh khi co hết | ≈ hành trình + phần đầu/đuôi | ≈ |
| Động cơ | 4 xi lanh thẳng hàng 107 × 124 mm, 4,46 lít, 103 kW (138 mã lực) ở 2.000 vòng/phút | A |
| Bơm chính | pít tông, lưu lượng thay đổi, tối đa 439 lít/phút (≈ 440) | A, D |
| Hai bơm + bơm bánh răng điều khiển | 2 × 200 + 20 lít/phút | B |
| Áp suất làm việc | 34,3 (tăng lực 36,3) MPa ở B; van an toàn 37,3 MPa ở A | A, B |
| Áp suất điều khiển | 3,2 MPa (A), 3,9 MPa (B) | A, B |
| Lực một xi lanh cần | π/4 × 0,12² × 35 MPa ≈ 396 kN ≈ **40 tấn lực** ≈ 2 lần khối lượng máy | tính |
| Quay | mô tơ pít tông + giảm tốc hành tinh; 11,5 vòng/phút | A, B |
| Khung chạy | dạng chữ X; 45 tấm xích, 2 con lăn đỡ, 7 con lăn tì mỗi bên; dài xích 4.070, tâm–tâm 3.275, khoảng hai xích 2.200, tấm 600, gân 26 mm | A |
| Bước xích | 190 mm | B |
| Bánh sao sau, bánh dẫn hướng trước; mô tơ, phanh, giảm tốc nằm trong khung xích | | B, G |
| Tay gạt | kiểu ISO; mỗi hướng gạt đưa dầu ≈ 3–4 MPa tới một đầu con trượt | F, H |

## Chiều chuyển động (kiểm bằng tools/simcheck.mjs)
- Nâng cần: xi lanh cần **duỗi**, dầu cao áp vào khoang đáy. Tay gầu kéo về: xi lanh tay gầu **duỗi**. Gập gầu: xi lanh gầu **duỗi** (F).
- Khoang được bơm lớn ra, khoang kia đẩy dầu về bình. Dầu cao áp cam, dầu về xanh.
- Bơm: pít tông dài ra khi ngậm dầu (nửa vòng nối cửa hút), bị đẩy vào khi nén (nửa vòng nối cửa đẩy). Hành trình = 2 R tan(góc nghiêng).
- Con trượt: áp suất điều khiển vào đầu nào thì con trượt chạy khỏi đầu đó, ép lò xo bên kia; một cửa nối với bơm, cửa còn lại nối về bình.
- Bánh răng nhỏ ăn mặt trong vành răng: lăn theo vành đứng yên nên quay **ngược** chiều thân máy, tỉ số so với thân 96/15. Vành răng đứng yên với khung dưới.
- Máy chạy tới: nhánh xích trên chạy về trước với tốc độ 2v so với đất, nhánh dưới đứng yên trên đất; bánh sao ở sau.
- Bánh sao gắn với vành răng của bộ hành tinh, mặt trời quay ngược chiều vành (giá đỡ đứng yên).

## Chưa có nguồn, ghi "minh hoạ" hoặc ≈
- Bơm có **9 pít tông**: con số phổ biến trong tài liệu giảng dạy, nhưng chưa tìm được trang chính thức của hãng xác nhận cho đúng loại bơm này.
- Số răng vành quay 96, bánh nhỏ 15: chỉ từ tin bán phụ tùng. Răng ăn mặt trong: cách bố trí thông thường, chưa có bản vẽ của đúng máy.
- Bánh sao 21 răng, răng hành tinh 12/15/42, chỉ vẽ 1 cấp (thật thường 2 cấp).
- Chiều quay: động cơ quay cùng chiều kim đồng hồ khi nhìn từ đầu quạt (từ đầu bánh đà thì ngược chiều); bơm lắp ở bánh đà nên quay cùng động cơ. Quạt trong phim là loại hút: gió vào qua két nước, thổi qua động cơ (minh hoạ).
- Góc đĩa nghiêng trong phim 6° → 16°; khe dầu trong xi lanh bơm vẽ rộng hơn thật; bơm trong máy vẽ to 1,5 lần.
- Kích thước van, số con trượt nhìn thấy; đường ống vẽ gọn: không vẽ ống hút, ống tới mô tơ quay, ống từ van xuống khớp xoay.
- Chu kỳ xúc ≈ 14,8 s (khoảng thường gặp 10–20 s); khối đất, độ tơi, tốc độ chạy.
- Xe ben: chung chung, không theo mẫu nào.
