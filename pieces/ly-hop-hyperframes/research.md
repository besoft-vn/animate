# Research — "Li hợp (côn) ô tô" · Công nghệ 11 KNTT bài 22 / nghề ô tô · xe tham chiếu Toyota Vios 1NZ-FE 1.5 L, 5MT

Nhãn: [V] đã kiểm chứng (kèm URL) · [C] tính toán (có phép tính) · [E] ước lượng / giá trị điển hình, KHÔNG phải số liệu Vios. Ngày: 2026-12-07.
Chính tả SGK: SGK KNTT bài 22 "Hệ thống truyền lực" (tr.115–120) viết **"li hợp"**, gọi mâm ép là **"đĩa ép"**, và vẽ **lò xo ép dạng xoắn trụ** (không phải lò xo đĩa) [V] https://loigiaihay.com/giai-bai-22-sgk-cong-nghe-co-khi-11-ket-noi-tri-thuc-a146648.html
→ Video dùng lò xo đĩa (đúng với Vios), nên có thể ghi "Lò xo đĩa (thay cho lò xo ép)". Chức năng theo SGK: "ngắt tạm thời dòng truyền mô men… để dừng xe hoặc chuyển số" và "nối êm dịu…" [V] cùng URL.

## 1. Chi tiết và thứ tự lắp (từ động cơ → hộp số)
| # | Tiếng Việt | English | Ghi chú / số liệu |
|---|---|---|---|
| 0 | Trục khuỷu | crankshaft | quay theo động cơ; mặt bích bắt bánh đà |
| – | (Bạc/vòng bi dẫn hướng) | pilot bearing | Hộp số ngang FWD dòng Toyota C **thường không có** pilot bearing: trục sơ cấp đỡ bằng ổ bi trong vỏ hộp số [E, chưa thấy tài liệu 1NZ]. **Không vẽ**, hoặc vẽ mờ kèm chú thích "xe FWD: không có" |
| 1 | Bánh đà | flywheel | mặt ma sát phía sau; có vành răng khởi động. Độ đảo ≤ 0,1 mm [V, Toyota T190: https://www.toyotaman.ru/en/Corona/T190/transmission/clutch/proverka-detaley-scepleniya] |
| 2 | Đĩa ma sát | clutch disc (driven plate) | 2 tấm bố (friction facings) tán đinh tán (rivets) lên lá lò xo gợn sóng (cushion springs) → moay ơ then hoa (splined hub) qua lò xo giảm chấn xoắn (torsional damper springs) |
| 3 | Đĩa ép (mâm ép) | pressure plate | khối gang, ép đĩa ma sát vào bánh đà; nối với vỏ bằng lá thép đàn hồi (strap/drive straps) |
| 4 | Lò xo đĩa (lò xo màng) + ngón | diaphragm spring + fingers | tì lên 2 vòng tựa (fulcrum/pivot rings) trên vỏ; mép ngoài ép đĩa ép, đầu ngón trong nhận lực bi T |
| 5 | Vỏ li hợp | clutch cover | bắt bu lông vào bánh đà, quay cùng động cơ; (2–4–5 thường gọi chung là "bộ mâm ép") |
| 6 | Vòng bi tì (bi T) | release / throw-out bearing | ổ bi kín, bôi trơn vĩnh viễn, tự định tâm, lắp trên ống trượt (release hub) [V Toyota T190 URL trên] |
| 7 | Càng cắt + chốt tựa | release fork + pivot (ball stud, "release fork support") | đòn bẩy loại 1 [E tỉ số ≈ 1,6:1] |
| 8 | Xi lanh con | slave (release) cylinder | gắn ngoài vỏ hộp số, cần đẩy đẩy đuôi càng cắt [E: Toyota C-series dùng xi lanh con rời + càng] |
| 9 | Xi lanh chính | master cylinder | trên vách lửa, có bình dầu phanh/côn DOT 3 |
| 10 | Bàn đạp côn | clutch pedal | treo, có lò xo trợ lực (turn-over/assist spring) [E] |
| 11 | Trục sơ cấp | gearbox input shaft | then hoa ăn khớp moay ơ đĩa ma sát (21 răng then hoa [V, xem §3]) |

## 2. Nguyên lý
- **Đóng (nhả bàn đạp):** lò xo đĩa tì vào vòng tựa trên vỏ, mép ngoài đẩy đĩa ép → kẹp đĩa ma sát giữa bánh đà và đĩa ép. Hai mặt ma sát truyền mô men: bánh đà + vỏ + đĩa ép + đĩa ma sát + trục sơ cấp quay **cùng một tốc độ**.
- **Đạp côn:** bàn đạp → cần đẩy → piston xi lanh chính tạo áp suất dầu → ống dầu → xi lanh con → cần đẩy đẩy đuôi càng cắt → càng xoay quanh chốt → bi T tiến vào, ấn đầu ngón lò xo đĩa. Lò xo đĩa là đòn bẩy tựa trên vòng tựa: ngón đi vào thì mép ngoài lật ra sau, kéo đĩa ép lùi (qua lá thép đàn hồi/móc giữ). Đĩa ma sát được thả tự do: động cơ vẫn quay, trục sơ cấp quay chậm dần rồi dừng (đồng tốc hãm khi vào số).
- **Nhả từ từ ("nửa côn", slipping):** bi T lùi, lực kẹp tăng dần từ 0 → mô men truyền qua tăng dần (T ∝ F). Đĩa trượt trên bánh đà, tốc độ trục sơ cấp tăng dần tới tốc độ động cơ, rồi **khoá cứng** (lock-up) khi hai tốc độ bằng nhau. Năng lượng trượt biến thành nhiệt ở bề mặt bố.
- **Vì sao cần li hợp:** động cơ có tốc độ không tải tối thiểu ~700 vòng/phút (MT 550–650, AT 650–750 [V] https://workshop-manuals.com/toyota/yaris/l4-1.5l_(1nz-fe)/maintenance/tune-up_and_engine_performance_checks/idle_speed/system_information/specifications/), còn bánh xe khi đứng yên là 0. Không thể nối cứng tốc độ 700 với 0: hoặc chết máy, hoặc giật. Li hợp (1) cho xe lăn bánh êm từ 0, (2) ngắt mô men để sang số (bánh răng/đồng tốc không chịu tải), (3) cho dừng xe khi vẫn gài số mà máy không tắt.

## 3. Số liệu
**Đĩa ma sát** — Exedy TYD035U (OE Toyota 31250-12310/-12320/-14140, Yaris 2000–2005 1.5 VVT-i = 1NZ-FE): **Ø ngoài 212 mm, Ø trong 140 mm, 21 răng then hoa** [V] https://spareto.com/products/exedy-clutch-disc/tyd035u.
Bộ Exedy OEM Yaris 2007–2011 1NZ-FE MT: "210 mm (8-1/4"), 21 răng, then hoa 1"" [V, search-reported] https://shop.redline360.com/products/exedy-oem-replacement-clutch-toyota-yaris-1-5l-2007-2011-tyk1504
Không tìm được trang phụ tùng ghi riêng "Vios" → **dùng 212 × 140 mm** [E: Vios dùng chung 1NZ-FE + hộp số C-series với Yaris].
- Bán kính: r_o = 106 mm, r_i = 70 mm [C: 212/2, 140/2]. r_tb (mòn đều) = (106+70)/2 = **88 mm** [C]. (Áp suất đều: ⅔·(106³−70³)/(106²−70²) = 89,2 mm [C].)
- Diện tích 1 mặt bố: π(106²−70²) = π·6 336 ≈ 19 900 mm² [C].
- Dày bố mỗi mặt ~3,3–3,5 mm; dày đĩa tự do ~7,5–8,5 mm [E].
- Lò xo giảm chấn: **4–6 lò xo** cho đĩa ~210 mm [E]; đề xuất vẽ 6.
**Lực kẹp:** không tìm thấy số liệu OE cho 1NZ-FE → **F ≈ 4 000 N** (khoảng 3,5–4,5 kN) [E]. Áp suất bề mặt = 4 000/19 900 ≈ **0,20 MPa** [C trên E], hợp lý với bố hữu cơ.
**Hệ số ma sát:** μ ≈ 0,30 (bố hữu cơ 0,25–0,35) [E].
**Mô men động cơ:** **141 N·m** (14,4 kgf·m) — Vitz RS NCP91 1NZ-FE ghi 141,0 N·m @ **4 400** vòng/phút [V] https://221616.com/catalog/toyota/vitz/200502_201012/10031302/ ; nhiều trang Vios ghi 141 N·m @ 4 200 [V search-reported, vd https://www.autohints.com/toyota-vios-ii-1.5-109-hp-version-41059]; Yaris Mỹ 2007 ghi 140 N·m @ 4 200 [V] https://www.conceptcarz.com/s10858/toyota-yaris.aspx. → dùng **141 N·m @ 4 200**.
**Khả năng truyền mô men:** T = μ·F·r_tb·2 = 0,30 × 4 000 × 0,088 × 2 = **211 N·m** [C trên E]. Hệ số dự trữ β = 211/141 ≈ **1,5** [C] (với μ 0,25–0,35 và F 3,5–4,5 kN: 154–277 N·m, β ≈ 1,1–2,0 [C]). Xe con thường β ≈ 1,3–1,8 [E].
**Bàn đạp** (tài liệu Toyota hatchback/sedan, nhiều khả năng Yaris; không ghi mẫu xe): chiều cao 133–143 mm; hành trình tự do 5–15 mm; độ rơ cần đẩy 1–5 mm; điểm cắt ≥ 25 mm tính từ cuối hành trình [V] https://www.ifixit.com/Document/Pb3shtplPr3BBvvs (Corolla 2004 cùng 5–15 mm). Toàn hành trình ~120–140 mm [E].
**Thuỷ lực & đòn bẩy (toàn bộ [E] trừ khi ghi [C]):** tỉ số bàn đạp ≈ 6,5:1; Ø xi lanh chính 15,87 mm (5/8"), Ø xi lanh con 19,05 mm (3/4").
- Tỉ số thuỷ lực (diện tích) = (19,05/15,87)² = **1,44** [C trên E]: lực ×1,44, hành trình ÷1,44.
- Chuỗi hành trình: bàn đạp 130 mm ÷ 6,5 = 20 mm piston chính → ÷1,44 = 13,9 mm cần xi lanh con → ÷1,6 (càng) = **≈ 8,7 mm bi T** [C trên E] (khớp khoảng 8–10 mm thường gặp).
- Nâng đĩa ép: tỉ số ngón lò xo đĩa ≈ 4,5:1 → 8,7/4,5 ≈ **1,9 mm tổng** [C trên E], tức khe hở mỗi bên đĩa ma sát chỉ ~0,5–1 mm (một phần hành trình còn bị lá lò xo gợn sóng hấp thụ). Lưu ý: 1,5–2 mm là **tổng** độ nâng, không phải mỗi bên.
- Chuỗi lực: tải nhả tại bi T ≈ 4 000/4,5 ≈ 890 N → ÷1,6 = 556 N ở xi lanh con (áp suất 556/285 mm² ≈ **2 MPa ≈ 20 bar**) → ÷1,44 = 386 N ở xi lanh chính → ÷6,5 ≈ **60 N tại bàn đạp** [C trên E]; cảm giác thực tế ~60–110 N do ma sát, lò xo hồi [E].
**Giới hạn mòn:** đinh tán chìm dưới mặt bố tối thiểu **0,3 mm** [V Toyota T190 URL §1; cũng Toyota 2AZ-FE xB]; mới ~1,2–1,5 mm [E]. Đảo đĩa ≤ 0,8 mm [V T190]. Mòn ngón lò xo đĩa: sâu 0,5–0,6 mm, rộng 6,0 mm [V T190: 0,6/6,0; Toyota 1ZZ/2AR: 0,5/6,0 https://manuals.autorepairshq.com/hyperlink/Toyota/2008/Matrix%20L4-1.8L%20%281ZZ-FE%29/Repair%20and%20Diagnosis/Transmission%20and%20Drivetrain/Clutch/Testing%20and%20Inspection/Component%20Tests%20and%20General%20Diagnostics]. Chưa có trang riêng 1NZ-FE.

## 4. Đặc tính "qua tâm" của lò xo đĩa (over-centre / Belleville)
Lò xo đĩa là một chiếc đĩa côn mỏng. Khi ép phẳng dần, lực của nó **không tăng tuyến tính** như lò xo trụ: lực tăng lên tới đỉnh khi đĩa gần phẳng, rồi **giảm** khi đĩa bị ép qua vị trí phẳng (đường cong chữ S). Nhà sản xuất đặt điểm lắp (côn đóng) ở gần đỉnh hoặc ngay sau đỉnh. Vì vậy, khi bố mòn mỏng đi, đĩa lò xo bật về phía đỉnh và lực kẹp gần như giữ nguyên hoặc tăng nhẹ (lò xo trụ thì sẽ yếu đi). Khi đạp côn, bi T đẩy ngón vào, đĩa lò xo bị lật **qua tâm** về phía phần giảm của đường cong. Lực cần để giữ nó ở đó giảm, nên **lực bàn đạp tăng lúc đầu rồi giảm ở cuối hành trình** (giảm ~20–40% [E]). Người lái giữ côn ở chân rất nhẹ. Gợi ý hình: đồ thị nhỏ "Lực – Hành trình" có chấm chạy theo bàn đạp.

## 5. Câu chuyện tốc độ khi khởi hành (số 1)
**Hộp số:** Yaris 2007 1NZ-FE 5MT: i1 = **3,545**, i2 1,904, i3 1,310, i4 0,969, i5 0,815 [V] https://www.conceptcarz.com/s10858/toyota-yaris.aspx; trùng với dãy C50 (lùi 3,250) [V] https://arithmophobia.squarespace.com/information/c-series-ratios.
Mã hộp số Vios (C50 / C54 / C150-series) **chưa kiểm chứng**; bảng C-series ghi C50 i0 = 3,722 hoặc 4,312 tuỳ xe [V cùng URL] → **dùng i0 = 4,312** [E] (nêu rõ là ước lượng; với 3,722 tốc độ xe cao hơn ~16%).
**Lốp:** 185/60R15 (Vios 1.5E MT) [V] https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-1.5e-mt-2019-8947 (bản 2NR-FE; cỡ lốp đời 1NZ-FE giả định giống nhau [E]).
- Ø lốp = 15×25,4 + 2×(0,60×185) = 381 + 222 = **603 mm**; chu vi = π×0,603 = **1,894 m** [C] (bán kính lăn thực ~3% nhỏ hơn [E]).
- Tổng tỉ số số 1 = 3,545 × 4,312 = **15,29** [C].
- v (km/h) = n_e / 15,29 × 1,894 × 60 / 1000 = n_e × 0,00743 [C]: 700 v/ph → **5,2 km/h**; 1 000 → **7,4 km/h**; 1 200 → **8,9 km/h** [C trên E i0].
**Dòng thời gian gợi ý [E]:**
1. 0 s: không tải 700 v/ph, côn đóng, số N: trục sơ cấp 700 (cùng tốc độ).
2. Đạp côn (~0,3 s) → "tách" bi T → trục sơ cấp quay trơn, chậm dần; vào số 1, đồng tốc hãm trục → **0 v/ph**.
3. Ga nhẹ: động cơ 1 100–1 200 v/ph.
4. Nhả côn tới điểm bám → **trượt 1–2 s [E]**: trục sơ cấp 0 → ~1 000, động cơ hụt xuống ~1 000 v/ph; xe 0 → ~7,4 km/h (bánh xe 0 → 1 000/15,29 = 65 v/ph [C]).
5. Khoá cứng: hai tốc độ bằng nhau → nhả hết côn.
- Nhiệt trượt: xe ~1 100 kg [E] ở 2,07 m/s có động năng ½·1 100·2,07² ≈ **2,4 kJ** [C]. Với tốc độ động cơ ~không đổi và trục tăng đều, nhiệt trượt ≈ phần năng lượng truyền đi → ~2–3 kJ vào bố [C trên E].

## 6. Âm thanh (chỉ âm có cao độ, không dùng nhiễu)
- **Máy nổ:** f_nổ = 2 × n/60 (4 xi lanh, 4 kỳ) [C]: 700 → 23,3 Hz; 1 000 → 33,3 Hz; 1 200 → 40 Hz. Quá trầm cho loa điện thoại → phát **bội 4** (93 / 133 / 160 Hz) kèm bội 8 nhỏ.
- **Trục sơ cấp:** cùng công thức nhưng theo n_trục, cùng bội số và âm sắc khác (sine sáng hơn). Khi trượt, hai âm **phách** với tần số |f_máy − f_trục|; tiếng phách chậm dần rồi **hợp âm đồng âm (unison)** lúc khoá cứng. Đây là cách "nghe" được nửa côn.
- (Tuỳ chọn) then hoa 21 răng: 21 × n/60 = 420 Hz ở 1 200 v/ph [C]; dùng rất nhỏ.
- **Bi T chạm ngón:** ping sine ~2,5 kHz, 15–25 ms, tắt nhanh [E]; khi nhả: ping thấp hơn ~1,8 kHz.
- **Bàn đạp chạm đáy/hồi:** "tock" sine 300–400 Hz, 40 ms [E].
- **Bánh xe lăn:** 65 v/ph = 1,1 Hz → nhịp nhấp nháy van lốp, không phát thành âm [C].

## 7. Nhãn tiếng Việt (1–2 từ) & tiêu đề
Bánh đà · Đĩa ma sát · Đĩa ép (hoặc Mâm ép) · Lò xo đĩa · Ngón lò xo · Vỏ li hợp · Bi T (Vòng bi tì) · Càng cắt · Chốt tựa · Xi lanh chính · Xi lanh con · Ống dầu · Bàn đạp côn · Trục sơ cấp · Then hoa · Tấm bố · Lò xo giảm chấn · Trục khuỷu.
Trạng thái: **Đóng** · **Ngắt** · **Nửa côn** · **Khoá cứng** · "Trượt" · "700 v/ph" · "0 v/ph".
Tiêu đề: **"Li hợp (côn) hoạt động thế nào?"** (SGK viết "li hợp"; "ly hợp" cũng phổ biến, chọn một và dùng thống nhất). Phụ đề: "Toyota Vios 1.5 · 5 số sàn".

## Chưa kiểm chứng / lưu ý
- Lực kẹp, tỉ số thuỷ lực, tỉ số càng/ngón, số lò xo giảm chấn: không tìm được số liệu OE → đều là [E].
- Mã hộp số và tỉ số truyền cuối của Vios chưa xác nhận. i1 = 3,545 là từ Yaris 1NZ-FE.
- Có pilot bearing hay không: [E] là không (FWD); nếu muốn chắc chắn, cần sách sửa chữa Vios/Yaris phần "CL".
