# Băng qua đường sắt khi tàu tới — research

Nhãn: **[V]** có nguồn · **[C]** tự tính từ số có nguồn · **[E]** ước lượng / minh hoạ (trên màn hình ghi "≈" hoặc "minh hoạ").

## 1. Luật: khi nào phải dừng, dừng ở đâu
- [V] Luật Trật tự, an toàn giao thông đường bộ 36/2024/QH15 (văn bản hợp nhất 55/VBHN-VPQH, 2026), **Điều 24** "Đi qua đường ngang":
  1. Khi có **hiệu lệnh của nhân viên gác chắn, đèn đỏ sáng nhấp nháy, chuông kêu, chắn đường bộ đang dịch chuyển hoặc đã đóng**: người tham gia giao thông phải **dừng lại về bên phải đường của mình, trước vạch dừng xe**.
  2. Đường ngang không có người gác, không chắn, không đèn, không chuông: dừng trước vạch dừng, quan sát hai phía, thấy tàu tới thì nhường.
  3. Phương tiện hư hỏng / gặp nạn trên đường ngang mà không di chuyển ngay được: phải **ngay lập tức báo hiệu để dừng tàu** (và tìm cách đưa ra khỏi phạm vi an toàn).
  Nguồn: https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/3/55-vbhn-vpqh.pdf (bản luật gốc: https://file-quan3.hochiminhcity.gov.vn/data/documents/0/2025/02/24/host/to-roi-luat-ttat-giao-thong-2024.pdf).
- [V] Luật cũ (2008) ghi "cách ray gần nhất ≥ 5 m". Luật 2024 chỉ nói "trước vạch dừng xe", nên video dùng **vạch dừng**, không nói "5 m".

## 2. Thiết bị đường ngang cảnh báo tự động (thứ được mô hình hoá)
Nguồn chính: QCVN 104:2025/BXD **bản dự thảo** (6/2025, thay QCVN 104:2019/BGTVT đã bị tạm ngưng bởi TT 27/2022) — https://storage-vnportal.vnpt.vn/sla-ubnd/6148/... qcvn.104.2025.bxd ... (dự thảo 6.2025). Bản 2019: https://luatvietnam.vn/giao-thong/thong-tu-24-2019-tt-bgtvt-quy-chuan-ky-thuat-thiet-bi-phong-ve-duong-ngang-canh-bao-tu-dong-175215-d1.html
- [V] 2.16.2: **hai đèn đỏ nhấp nháy luân phiên 40–60 lần/phút**; chuông (hoặc loa) kêu khi tàu vào đoạn tiếp cận. Tàu rời đường ngang thì tắt đèn, chuông và **mở chắn**. → video: 50 lần/phút, 2 đèn luân phiên.
- [V] 2.16.3: đèn nhìn rõ từ ≥ 100 m.
- [V] 2.16.4: chuông tắt sau khi tàu **rời hẳn** đường ngang.
- [V] 2.16.5: cần chắn bắt đầu hạ **7–8 s** sau khi đèn/chuông bắt đầu; phải **đóng xong ≥ 40 s trước khi tàu tới**; đèn trên cần nháy cho tới khi cần nâng.
- [V] 2.17.4: cần chắn sơn **vạch đỏ–trắng phản quang, nghiêng 45–50°**, vạch đỏ 15 cm, bước 20 cm (câu chữ hơi khó hiểu, xem §9).
- [V] 2.17.5: trên cần **≥ 3 đèn**, cách nhau ≥ 100 cm, đèn ngoài cùng cách đầu cần 15 cm; mặt đỏ quay về phía đường bộ. Cần cao 1,0–1,2 m khi đóng.
- [V] 2.17.7: thời gian đóng hoặc mở mỗi lần **≤ 12 s**.
- [V] 2.15: lỗi thiết bị → đèn vàng nhấp nháy; tàu ở đoạn tiếp cận > 7 phút cũng coi là lỗi.
- [V] TT 25/2018/TT-BGTVT về đường ngang (https://luatvietnam.vn/giao-thong/thong-tu-25-2018-tt-bgtvt-...): vạch dừng cách chắn đường bộ 3 m (nơi không có chắn: 6 m tính từ ray ngoài cùng); chắn cách mép ray ngoài cùng ≥ 6 m; mặt đường ngang kéo dài 2 m ra mỗi phía ray ngoài; chắn điện có người gác đóng ≥ 60 s trước khi tàu tới (chắn tay 90 s), không sớm hơn 3 phút; chắn tự động hai phía đóng ≥ 40 s trước tàu, tự mở khi tàu qua hết. (TT 25/2018 sau đó được thay bằng TT 29/2023 rồi TT 34/2025/TT-BXD; con số chưa đối chiếu lại bản mới — xem §9.)
- [C] Vạch dừng → ray gần nhất: 3 m (vạch → chắn) + ≥ 6 m (chắn → ray) = **≥ 9 m**. Mô hình: vạch ở z = 10,1 m, mép ray ngoài z = 0,565 m → **≈ 9,5 m** (số trên màn hình cảnh 6).

### Mô hình dựa vào đâu
| Vật | Theo |
|---|---|
| Cần chắn | cần nửa đường (half barrier) bên phải mỗi chiều xe, dài 3,9 m (che làn 3,5 m), trục quay cao 1,1 m, sọc đỏ–trắng nghiêng 45°, 3 đèn đỏ (0,15 / 1,45 / 2,75 m từ đầu cần), đối trọng, hộp máy. Hạ 8 s (1→9 s trong cảnh 1), nâng 5 s (cảnh 6) — đều ≤ 12 s. Cách mép ray ngoài ≈ 6,5 m |
| Cột đèn | bảng nền đen, **2 đèn đỏ luân phiên** có mái che, chuông dạng chụp, đèn vàng báo lỗi (tắt), đặt ngay sau cần chắn, cạnh mép phải đường |
| Biển báo | biển tam giác vàng viền đỏ hình rào chắn (biển "giao nhau với đường sắt có rào chắn", 210) cách đường ngang ≈ 55 m, hình vẽ giản lược. Không dựng biển chữ "Dừng lại khi có tín hiệu" |
| Mặt đường ngang | tấm bê tông giữa hai ray và 2 m ra mỗi phía ray (TT 25/2018) |
| Vạch sơn | vạch dừng trắng ngang làn, tim đường vàng liền gần đường ngang, vạch đứt trắng xa hơn, vạch mép |
| Tủ thiết bị | tủ điều khiển cạnh đường ngang (đường ngang tự động, không có nhà gác) |

Chọn **đường ngang cảnh báo tự động** (không có nhà gác) vì các mốc thời gian đã kiểm được (7–8 s, ≥ 40 s, ≤ 12 s) là của loại này.

## 3. Đường ray
- [V] Đường sắt Bắc–Nam **khổ 1.000 mm**, phần lớn **đường đơn** (Wikipedia "North–South railway (Vietnam)", JICA report https://openjicareport.jica.go.jp/pdf/11945656_04.pdf). → không có cảnh "tàu thứ hai ở đường bên cạnh".
- [E] Mô hình: ray ≈ 43 kg/m (đáy rộng, đầu ray bóng), tà vẹt bê tông 0,6 m/thanh, đá ba-lát hình thang, mối nối ray mỗi 12,5 m (dùng cho tiếng "tắc" của bánh xe).

## 4. Đầu máy và toa
- [V] D19E (Wikipedia https://en.wikipedia.org/wiki/D19E; railwaysinvietnam.com/D19E.html): khổ 1.000 mm, dài **16.892 mm**, rộng 2.900 mm, cao 3.900 mm, **81 t**, trục Co'Co', tối đa 120 km/h. Lô mới 2026 (CAT 3512B), vẫn 81 t (VietnamPlus https://www.vietnamplus.vn/tap-doan-duong-sat-tiep-nhan-lo-dau-may-diesel-the-he-moi-dau-tien-post1133274.vnp; Báo Đầu tư https://baodautu.vn/tiep-nhan-lo-dau-may-duong-sat-d19e-the-he-moi-voi-hon-40-cai-tien-d688091.html).
- [V] Màu nhìn từ ảnh (railpictures.net 793661, 849618, 571408, 429066): thân xanh dương, sọc cam + trắng; mũi trắng phần trên, dải xanh có đèn pha, các dải đỏ/xanh; đèn pha lớn trên kính. Toa khách xanh, dải cửa sổ màu kem/trắng, chỉ đỏ.
- [E] Toa khách ≈ 20,3 m, rộng ≈ 2,85 m. Đoàn trong video: 1 đầu máy + 3 toa ≈ 78 m (đoàn thật thường dài hơn — rút ngắn cho gọn khung hình).
- [C] Khối lượng: đầu máy 81 t + toa (ước ≈ 30–40 t/toa) → đoàn tàu khách đầy đủ **hàng trăm tấn** ("tàu nặng ≈ hàng trăm tấn" trên màn hình).
- Không logo, không số hiệu, không tên hãng trên mô hình.

## 5. Tốc độ và quãng phanh
- [E] Tốc độ tàu qua đường ngang trong video: **60 km/h = 16,7 m/s** ("17 m mỗi giây", ghi "minh hoạ"). Tàu Bắc–Nam chạy tối đa ≈ 80–90 km/h trên nhiều đoạn, chậm hơn ở khu đông dân; không có một con số chung.
- [V] QCVN 08:2018/BGTVT §2.3.3.10.1 (trong TT 32/2018, https://datafiles.chinhphu.vn/cpp/files/vbpq/2018/08/32-bgtvt.pdf): "**Khoảng cách hãm quy định cho tàu dùng hãm gió ép không quá 800 m**."
- [E] Mô phỏng: phản ứng + nạp gió hãm 3 s, giảm tốc 0,6 m/s².
- [C] 16,7 × 3 + 16,7² / (2 × 0,6) ≈ 50 + 232 = **≈ 281 m → "≈ 280 m"** (nằm dưới giới hạn 800 m của quy chuẩn). Một bảng không kiểm được ghi 60 km/h → 221 m; cùng cỡ.
- [C] Xe máy 60 km/h: 1 s phản xạ (16,7 m) + phanh 6–7 m/s² (≈ 20–23 m) → **≈ 40 m** ("xe máy ≈ 40 m").
- [V] Tàu chạy trên ray: không lách, không đánh lái (OLI: "trains cannot stop quickly", https://oli.org/education-resources/driving-safety-tips).

## 6. Vì sao tàu trông chậm và xa hơn thật
- [V] Clark, Perrone & Isler (2013), "An illusory size–speed bias and railway crossing collisions", Accident Analysis & Prevention 55: 226–231 — vật lớn (tàu) bị đánh giá chậm hơn vật nhỏ cùng tốc độ. Cũng: Leibowitz (1985); Barton & Cohn (2007).
- [V] Operation Lifesaver: "The train you see is closer and faster-moving than you think."
- Trên màn hình: "Vật càng to càng trông chậm" + cọc mốc 100 m / 50 m và tốc độ thật.

## 7. Xe chết máy trên ray
- [V] Operation Lifesaver (tài liệu cho người lái và lực lượng cứu hộ, https://oli.org/sites/default/files/2021-02/OLI_Brochure_First_Responders_WEB_version.pdf; https://oli.org/sites/default/files/2021-01/OLI_Brochure_All_Drivers_WEB_version.pdf): **ra khỏi xe ngay**, chạy **khỏi đường ray, chéo ≈ 45° về phía tàu đang tới**, để mảnh vỡ văng theo hướng tàu chạy không trúng mình; sau đó gọi số khẩn cấp / báo đường sắt. PennDOT nói giống (https://www.pa.gov/agencies/penndot/traveling-in-pa/safety/traffic-safety-driver-topics/railroad-safety).
- [V] Luật 36/2024 Điều 24 khoản 3: phải báo hiệu ngay để dừng tàu (§1).
- Cảnh 7: xe máy kẹt giữa hai ray, người bỏ xe, chạy 45° về phía tàu tới (−X) và ra xa đường ray; vùng đỏ là hướng mảnh vỡ (theo chiều tàu chạy, +X). Tàu (60 km/h, từ ≈ 190 m) kéo còi và phanh gấp ở 67,6 s, nhưng theo §5 cần ≈ 230 m mới dừng: lúc cảnh cắt (73 s) tàu còn cách xe ≈ 25 m và vẫn chạy ≈ 48 km/h. Tàu không thể dừng kịp, chiếc xe coi như mất — đó là lý do phải bỏ xe chạy ngay. Không cho thấy va chạm ở cảnh này.

## 8. Số liệu tai nạn (không đưa lên màn hình)
- [V] Quý I/2024: 40 vụ tai nạn giao thông đường sắt, 30 người chết (VietnamPlus, https://www.vietnamplus.vn/quy-dau-nam-2024-xay-ra-40-vu-tai-nan-giao-thong-duong-sat-lam-30-nguoi-tu-vong-post939622.vnp).
- [V] 7 tháng 2024: 106 vụ, 43 người chết, 61 bị thương; 49 vụ ở lối đi tự mở, 15 vụ ở đường ngang cảnh báo tự động (Người Quan Sát, https://nguoiquansat.vn/106-vu-tai-nan-duong-sat-noi-am-anh-tu-tu-mo-duong-ngang-148425.html).
- Hai nguồn không cùng phạm vi, nên video không dùng số thống kê.

## 9. Chưa chắc
- QCVN 104:2025/BXD là **dự thảo**; con số đã đối chiếu với bản 2019 (giống nhau ở 40–60 lần/phút, ≥ 40 s, ≤ 12 s).
- Sọc cần chắn: đọc là đỏ 15 cm / bước 20 cm hay sọc bằng nhau — mô hình dùng sọc bằng nhau nghiêng 45°.
- TT 25/2018 đã bị thay; giá trị vạch dừng 3 m và chắn ≥ 6 m chưa kiểm lại trong TT 34/2025/TT-BXD → "≈ 9,5 m" là theo mô hình.
- Tốc độ 60 km/h, giảm tốc 0,6 m/s², 3 s phản ứng đều là ước lượng (ghi "minh hoạ"). Chiều dài đoàn tàu rút ngắn.
- Hình biển 210 giản lược; không dựng biển chữ "Dừng lại khi có tín hiệu".
- Tiếng chuông: tổng hợp "ding" kim loại 2,5 lần/s; chuông/loa thật mỗi đường ngang mỗi khác.
