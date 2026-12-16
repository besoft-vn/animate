# Nghiên cứu: "Ô tô lội nước mùa lũ: vì sao chết máy?" (~68 s, 9:16, không lời đọc)
Nhãn: [A] nguồn gốc: hãng xe, cơ quan nhà nước, sổ tay chủ xe, câu lạc bộ ô tô · [B] nguồn thứ cấp uy tín (báo, hãng bảo hiểm, Wikipedia) · [E] ước lượng / tự tính (ghi phép tính). Không đưa số [E] lên màn hình như sự thật; nếu bắt buộc thì dùng "≈" và chỉ khi phép tính chắc chắn.

## 0. Xe tham khảo: Toyota Vios (XP150, bản VN E 1.5)
| Hạng mục | Giá trị | Nhãn |
|---|---|---|
| Động cơ | 2NR-FE, 4 xi lanh thẳng hàng, xăng, 1.496 cm³, phun xăng điện tử | [A/B] BONBANH; trùng `pieces/phun-xang-dien-tu-hyperframes/research.md` |
| Đường kính × hành trình | 72,5 × 90,6 mm | [B] WIKI-NR |
| Tỉ số nén | **11,5 : 1** (bản Dual VVT-i); bản Indonesia Euro 4 10,5 : 1. Vios đời trước (1NZ-FE) 10,5 : 1 | [B] WIKI-NR; 1NZ: [A] Toyota NCF (xem `pieces/boi-tron-lam-mat-hyperframes/research.md`) |
| Dài × rộng × cao | 4.425 × 1.730 × 1.475 mm | [A/B] BONBANH |
| Khoảng sáng gầm | **133 mm** | [A/B] BONBANH |
| Lốp | 185/60R15 | [A/B] BONBANH |

**Tính từ số trên [E, phép tính chắc]:**
- Thể tích công tác mỗi xi lanh: 1.496 / 4 = **374 cm³** (kiểm tra: π/4 · 7,25² · 9,06 = 374,0 cm³ ✓).
- Thể tích buồng cháy (khoảng trống còn lại khi piston ở điểm chết trên): V_c = V_h / (ε − 1) = 374 / 10,5 = **35,6 cm³ ≈ 36 ml** (với ε = 11,5). Nếu dùng 1NZ-FE / 2NR bản 10,5:1: 374 / 9,5 = 39,4 ≈ 39 ml. → Trên màn hình ghi **"≈ 36 ml"** (hoặc "chưa tới 40 ml" nếu muốn an toàn cho cả hai đời máy).
- So sánh dễ hình dung: 330 ml (một lon nước ngọt) / 36 = **≈ 1/9 lon**; ≈ 2,4 thìa canh (15 ml).
- Đường kính lốp: 15 · 25,4 + 2 · 0,60 · 185 = 381 + 222 = **603 mm ≈ 60 cm** → **tâm bánh xe cao ≈ 30 cm** so với mặt đường (chưa trừ lốp xẹp khi chịu tải, thực tế ≈ 29 cm).
- Nén không khí ở 11,5:1: 410 cm³ (374 + 36) còn 36 cm³, tức khí bị ép nhỏ lại **11,5 lần**.

## 1. Nguồn
- **NWS** = US National Weather Service, "Turn Around Don't Drown", https://www.weather.gov/safety/flood-turn-around-dont-drown ("It takes just 12 inches of rushing water to carry away most cars and just 2 feet of rushing water can carry away SUVs and trucks"; "6 inches of fast-moving flood water can knock over an adult")
- **NWS-FFC** = NWS Atlanta, https://www.weather.gov/ffc/flood_awareness_tadd ("six inches of water for a vehicle to lose contact with the road surface"; "only 18 inches for a vehicle to be swept away")
- **AA** = The AA (UK), "Driving through flood water", https://www.theaa.com/driving-advice/seasonal/driving-through-flood-water (qua trích đoạn tìm kiếm: không đi vào nước đang chảy hoặc sâu hơn 10 cm; chạy chậm đều ≈ 3–4 mph để không tạo sóng mũi; số 1, ga cao hơn bình thường; thử phanh sau khi ra khỏi nước)
- **RAC** = RAC (UK), https://www.rac.co.uk/drive/advice/know-how/driving-through-floods/ (số thấp, "second is generally adequate", giữ vòng tua; "If your engine cuts out after driving through deep water, do not attempt to restart it"; gioăng cửa kín làm xe nổi)
- **AUTOEXPRESS** = https://www.autoexpress.co.uk/driving-in-floods (≈ 4–5 mph giữ đà, sóng mũi giữ nước khỏi khoang máy; AA: lý tưởng dưới 6 mph)
- **HYUNDAI-OM** = sổ tay chủ xe Hyundai Tucson NX4 2025, https://ownersmanual.hyundai.com/full_webhelp/NX4/2025/en_US/id63653874db9.html ("the water is not deeper than the bottom of the wheel hub"; "Drive through any water slowly")
- **TOYOTA-OM** = sổ tay Toyota (Innova, RAV4, Corolla bản Nhật "水没・冠水したときは", https://manual.toyota.jp/corolla/2210/hev/ja_JP/contents/vhch07se010405.php): không lái vào đường ngập; có thể gây chết máy, chập điện, nước lẫn vào dầu máy/hộp số; nước lên tới sàn có thể làm hỏng bộ phận điện. (Trang Innova trên manualslib đã gỡ, nội dung lấy qua trích đoạn tìm kiếm.)
- **WIKI-HL** = https://en.wikipedia.org/wiki/Hydrolock (chất lỏng không nén được → piston không đi hết hành trình; thanh truyền cong/gãy, thân máy nứt; hay gặp nhất khi xe lội lũ, nước tới cửa hút gió hoặc sóng mũi cao; diesel dễ bị hơn vì buồng cháy nhỏ hơn; tháo bugi rồi quay máy để đẩy nước ra)
- **WIKI-NR** = https://en.wikipedia.org/wiki/Toyota_NR_engine
- **BONBANH** = thông số Vios E 1.5 MT 2026, https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-e-1.5-mt-2026-18599
- **TOKIO** = Tokio Marine VN, "Ngập nước và thủy kích – khái niệm & kỹ năng cần có", https://tokiomarine.com.vn/ngap-nuoc-va-thuy-kich-–-khai-niem-ky-nang-can-co.html ("Mức nước an toàn cảnh báo là dưới 25cm, không vượt qua tâm bánh xe"; số 1; chết máy thì không đề lại, rút chìa, đẩy xe, gọi cứu hộ; tắt điều hoà; cố đề lại thì bảo hiểm từ chối)
- **OTO-TK** = oto.com.vn, "Xe thủy kích là gì?", https://oto.com.vn/kinh-nghiem-lai-xe/thuy-kich-la-gi-va-cach-xu-ly-khi-ngap-nuoc-articleid-n9h42s4 (an toàn dưới 25 cm; không khởi động lại; chỉ thay tay biên piston đã "vài chục triệu đồng")
- **PLO-BH** = https://plo.vn/chuyen-gia-mach-nuoc-de-o-to-duoc-boi-thuong-bao-hiem-100-khi-xe-bi-ngap-post682214.html ; **OTO-BH** = https://oto.com.vn/thi-truong-o-to/bi-ngap-nuo-can-lam-gi-de-duoc-boi-thuong-muc-toi-da-articleid-pjqwo2i ; **MOMO** = https://www.momo.vn/bao-hiem-o-to/blog/bao-hiem-thuy-kich-la-gi-1678
- **BPL-SNORKEL** = Báo Pháp luật, "Độ xe off-road: P2 – Độ ống thở", https://baophapluat.vn/do-ong-tho-post47868.html (cửa hút thường nằm giữa hai lớp thân xe trên hốc bánh trước, có xe đặt ngay trước la-zăng; nguy cơ thuỷ kích khi lội > 50 cm, tuỳ xe)
- **STARTRESCUE** = https://www.startrescue.co.uk/breakdown-cover/motoring-advice/weather-and-seasons/how-to-drive-through-flood-water (giữ ga, hơi đạp côn để không chết máy và giữ nước khỏi ống xả)
- **YOURMECH** = https://www.yourmechanic.com/article/how-to-drive-your-vehicle-through-a-flood-by-cheryl-knight (đề lại trong nước có thể hút nước qua ống xả vào xi lanh)

## 2. Nước vào xe theo thứ tự khi mực nước dâng (Vios)
| Mực nước (từ mặt đường) | Chuyện gì xảy ra | Nhãn |
|---|---|---|
| ≈ 10 cm | Lốp, phanh đĩa ướt → phanh kém đi; ngưỡng AA khuyên không lái qua | [A] AA |
| ≈ 15 cm | Xe bắt đầu mất bám mặt đường (nước tĩnh: lốp vẫn bám, nhưng nước chảy thì nguy hiểm) | [A] NWS-FFC "six inches … lose contact" |
| ≈ 13 → 25 cm | Gầm xe (13,3 cm) chìm; **ống xả** chìm (miệng ống xả Vios ≈ 20–30 cm [E], chưa đo được). Máy chạy thì khí xả có áp đẩy nước ra; **máy tắt** → nước chui ngược vào ống xả | gầm [A/B] BONBANH; ống xả cao [E]; nguyên lý [B] AA, STARTRESCUE, YOURMECH |
| ≈ 25 cm | Mức báo động thường dùng ở VN ("dưới 25 cm, không quá tâm bánh") | [B] TOKIO, OTO-TK |
| ≈ 30 cm = tâm bánh | Giới hạn sổ tay chủ xe (Hyundai: không sâu hơn mép dưới moay-ơ). Nước chảy 30 cm cuốn được đa số ô tô | [A] HYUNDAI-OM, NWS; tâm bánh 30 cm [E, phép tính chắc] |
| > 30 cm | Nước tới sàn xe → giắc điện, hộp cầu chì, cảm biến dễ ướt; quạt két nước (quạt điện) đập vào nước | [A] TOYOTA-OM (nước tới sàn hỏng điện, xe có thể ngừng chạy); quạt [E] (TOKIO khuyên tắt điều hoà để quạt không chạy) |
| ≈ 40–50 cm (hoặc thấp hơn khi có sóng mũi) | Nước chạm **cửa hút gió** → bị hút vào đường nạp → xi lanh → **thuỷ kích** | [B] BPL-SNORKEL (> 50 cm, tuỳ xe); WIKI-HL; chiều cao cửa hút Vios [E] |

**Cửa hút gió của Vios ở đâu?** Không tìm được tài liệu hãng ghi vị trí và chiều cao. Ô tô con phổ biến: miệng hút đặt sau lưới tản nhiệt/trên khung két nước hoặc trong hốc giữa hai lớp vỏ phía trên bánh trước [B] BPL-SNORKEL; con số ≈ 35–40 cm cho sedan cỡ Corolla chỉ là trả lời trên trang hỏi–đáp [E]. → **Trên hình: vẽ ống hút gió từ phía trước khoang máy (sau lưới tản nhiệt) đi tới hộp lọc gió, KHÔNG ghi chiều cao cửa hút.** Có thể ghi "cao hơn tâm bánh một chút" mà không có số.

## 3. Thuỷ kích (cảnh chính)
- **Nguyên lý** [B] WIKI-HL: không khí nén được, nước gần như không nén được. Ở kỳ nén, piston ép 410 cm³ khí xuống còn ≈ 36 cm³ (11,5 lần) [E-tính]. Nếu trong xi lanh có **nhiều hơn ≈ 36 ml nước**, piston không thể lên tới điểm chết trên → máy dừng phắt.
- **Bao nhiêu nước là đủ?** Bằng thể tích buồng cháy ≈ 36 ml (≈ 1/9 lon nước ngọt) [E-tính]. Mỗi lần nạp, xi lanh hút tới 374 cm³; khi cửa hút ngập, chỉ một hai lần nạp đã có thể đưa vào lượng nước lớn hơn thế nhiều [E]. Không có nguồn nào cho ngưỡng "bao nhiêu ml thì cong tay biên" (tuỳ tốc độ, đà, xe có đang vào số không) [B] kết quả tìm kiếm.
- **Hỏng gì:** thanh truyền (tay biên) cong hoặc gãy, nặng nhất gãy trục khuỷu / nứt thân máy [B] WIKI-HL. Chi phí VN: chỉ thay tay biên piston "vài chục triệu đồng" [B] OTO-TK.
- **Ước lượng lực [E, chỉ để hiểu, không đưa lên hình]:** áp suất cháy cực đại xăng ≈ 60–80 bar × diện tích piston π/4 · 7,25² = 41,3 cm² → ≈ 25–33 kN là lực tay biên được thiết kế chịu mỗi lần nổ. Khi bị thuỷ kích ở ≈ 2.000 v/ph, động năng phần quay (quán tính ≈ 0,1 kg·m² [E] → ½ · 0,1 · 209² ≈ 2,2 kJ) cộng đà xe nếu đang vào số phải dừng trong vài mm hành trình → lực trung bình ≈ 2.200 J / 0,005 m ≈ 400 kN, tức **gấp hàng chục lần** lực nổ bình thường [E, bậc độ lớn]. Trên hình chỉ nên nói định tính: mũi tên lực rất lớn, tay biên cong.
- **Vì sao đừng đề lại:** máy đề tiếp tục ép piston vào khối nước → cong thêm tay biên; nếu nước vào qua ống xả khi máy tắt, lần đề có thể hút nước vào xi lanh [A] RAC ("do not attempt to restart"), [B] TOKIO, OTO-TK, YOURMECH. Diễn đàn còn tranh cãi việc máy đề có đủ lực bẻ cong tay biên hay không [B-yếu]; nhưng mọi nguồn hướng dẫn đều thống nhất: không đề lại.
- **Xử lý đúng sau khi chết máy** [A] RAC, [B] TOKIO, WIKI-HL: tắt khoá điện (rút chìa), bật đèn khẩn cấp, đẩy/kéo xe ra chỗ cao, gọi cứu hộ. Thợ kiểm tra: lọc gió ướt, dầu máy có màu trắng sữa (lẫn nước) [E — kiến thức xưởng phổ biến], tháo bugi rồi quay máy để đẩy nước ra [B] WIKI-HL, thay dầu.
- Diesel dễ thuỷ kích hơn xăng vì buồng cháy nhỏ hơn [B] WIKI-HL (không cần cho video).

## 4. Ống xả
- Máy đang chạy: khí xả có áp lực dương, liên tục phun ra nên nước khó vào ống xả. Dừng xe / chết máy / đổi số giữa chừng → áp giảm → nước chui vào [B] AA ("stopping could … allow water to flow into the exhaust pipe"), STARTRESCUE, MPR (https://www.mprnews.org/story/2014/06/19/how-to-drive-through-standing-water).
- Lời khuyên: số thấp (số 1–2), giữ ga đều, không dừng giữa vùng nước, không đổi số giữa chừng [A] AA, RAC; [B] MPR.

## 5. Mũi sóng và tốc độ
- Chạy chậm, đều **≈ 3–4 mph ≈ 5–6 km/h** (đi bộ nhanh) để không tạo sóng mũi lớn [A] AA; ≈ 4–5 mph, dưới 6 mph [B] AUTOEXPRESS. Một sóng mũi nhỏ, đều thậm chí giúp hạ mực nước ngay sau cản trước [B] AUTOEXPRESS.
- Chạy nhanh: nước dồn lên trước đầu xe thành sóng cao, có thể vượt mặt cản và tràn tới cửa hút gió dù mực nước tĩnh thấp hơn [B] WIKI-HL ("vehicle creates a tall bow wave"). Sóng do xe khác chạy ngược chiều cũng nguy hiểm [B] kết quả tìm kiếm VN.
- Chiều cao sóng theo tốc độ: không có số đo cho Vios [E]. → Trên hình: so sánh hai xe cùng khung, "≈ 30 km/h" sóng cao trùm lưới tản nhiệt vs "≈ 5 km/h" sóng thấp; ghi rõ "minh hoạ".

## 6. Điện
- Nước tới sàn → bộ phận điện hỏng, xe có thể ngừng chạy; nước lẫn vào dầu máy, hộp số, vi sai [A] TOYOTA-OM.
- Nước vào giắc cắm, cảm biến, hộp cầu chì → chập mạch, ECU nhận tín hiệu sai; đề lại khi mạch ướt có thể làm chập lan [B] TOKIO, OTO-BH. Vị trí ECU trên Vios 2NR (khoang máy hay sau táp-lô): chưa kiểm chứng [E] → vẽ chung "giắc điện" và "hộp cầu chì", không ghi "ECU" ở vị trí cụ thể.
- Bảo hiểm VN thường loại trừ hỏng hệ thống điện khi xe chủ động chạy vào vùng ngập [B] OTO-BH, PLO-BH.

## 7. Bảo hiểm "thuỷ kích" ở VN (tuỳ chọn, không bắt buộc lên hình)
- Bảo hiểm vật chất xe cơ bản thường **loại trừ** hư hỏng động cơ do thuỷ kích (xe đang chạy vào vùng ngập, nước vào đường nạp); muốn được bồi thường phải mua **điều khoản bổ sung thuỷ kích**, phí ≈ 0,3–0,5 % giá trị xe (nguồn báo, mức thay đổi theo hãng) [B] MOMO, PLO-BH, OTO-BH.
- Xe bị ngập khi **đang đỗ, tắt máy** (lũ dâng) thường không bị loại trừ [B] PLO-BH.
- Đã chết máy mà **cố đề lại** → bảo hiểm thường từ chối, vì làm hỏng thêm do lỗi người lái [B] TOKIO, OTO-BH.
- Không tìm được văn bản quy tắc gốc của một công ty có câu chữ "thuỷ kích" để trích nguyên văn → chỉ nói "nhiều hợp đồng bảo hiểm loại trừ", không nêu tên hãng.

## 8. Bảng số chính
| Số | Ý nghĩa | Nhãn | Lên hình? |
|---|---|---|---|
| 374 cm³ | thể tích mỗi xi lanh Vios 2NR-FE | [A/B] + [E-tính] | có thể (phụ) |
| 11,5 : 1 | tỉ số nén 2NR-FE (1NZ-FE 10,5 : 1) | [B] WIKI-NR | có |
| ≈ 36 ml | khoảng trống buồng cháy = lượng nước đủ khoá máy | [E-tính chắc] | có, kèm "≈" |
| ≈ 1/9 lon | 330 / 36 | [E-tính] | có |
| 133 mm | khoảng sáng gầm Vios | [A/B] BONBANH | có |
| ≈ 30 cm | tâm bánh 185/60R15 cao khỏi đường | [E-tính] | có, kèm "≈" |
| 25 cm | mức báo động phổ biến ở VN | [B] TOKIO, OTO-TK | có |
| 10 cm | AA: đừng lái qua nước sâu hơn | [A] AA | không (dễ gây rối) |
| ≈ 5 km/h | tốc độ lội nước (3–4 mph) | [A] AA | có |
| 30 cm | nước chảy cuốn được đa số ô tô | [A] NWS (12 in) | có |
| 60 cm | nước chảy cuốn được SUV, bán tải | [A] NWS (2 ft) | không/tuỳ |
| 15 cm | xe bắt đầu mất bám (nước chảy) | [A] NWS-FFC | không |
| "vài chục triệu đồng" | thay tay biên piston | [B] OTO-TK | không (FB được) |
| ≈ 400 kN / "hàng chục lần" | lực khi thuỷ kích | [E] bậc độ lớn | KHÔNG |

## 9. Kịch bản cảnh (≈ 68 s; dòng nhỏ trên tiêu đề: "Ô TÔ MÙA LŨ")
Màu: xanh dương = nước; trắng xanh nhạt = không khí; cam = lửa/khí xả; đỏ = lực/hỏng; xanh lá = cách đúng.

| # | Thời gian | Tiêu đề (≤ 26) | Dòng phụ (≤ 36) | Số chính | Nhãn (≤ 3) | Hình / chuyển động |
|---|---|---|---|---|---|---|
| 1 | 0–8 s | Xe lội nước mùa lũ | Máy đang nổ bỗng tắt phụt | **≈ 30 cm** (vạch nước ngang tâm bánh) | mực nước · tâm bánh | NGOÀI: Vios nhìn ngang lăn chậm vào phố ngập, nước dâng dần theo thước bên bánh trước; tốc độ thật. Kết cảnh: tiếng máy tắt, xe khựng. |
| 2 | 8–16 s | Bên trong xi lanh | Khí bị ép nhỏ 11,5 lần | **11,5 : 1** | piston · không khí | VÀO TRONG: mặt cắt 1 xi lanh (các phần khác mờ 35 %). Kỳ nén bình thường: hạt khí co lại vào khe trên đỉnh piston. Chậm lại. (Có thể mở bằng 1 s mặt cắt 4 xi lanh đang nổ 1-3-4-2 theo quy tắc nhiều xi lanh.) |
| 3 | 16–25 s | Nước không nén được | Chỉ ≈ 36 ml là đủ khoá máy | **≈ 36 ml** (≈ 1/9 lon) | nước · khoảng trống | Cùng xi lanh, nước xanh dương lấp khe; piston đi lên, dừng sững trước điểm chết trên. So sánh 1 s: trái "khí → nén được", phải "nước → kẹt". Hình phụ: lon 330 ml chia 9. |
| 4 | 25–33 s | Tay biên bị bẻ cong | Đà máy dồn hết vào một chỗ | **1 cú khựng** → hoặc "vài chục triệu đ" (chỉ nếu muốn) | tay biên · lực | Mũi tên lực đỏ rất to từ trục khuỷu; tay biên cong dần (chậm lại). Không ghi số lực. |
| 5 | 33–42 s | Nước vào từ đâu? | Cửa hút gió ở đầu xe | **≈ 5 km/h** | cửa hút gió · sóng mũi | RÁP THÊM đường nạp: ống hút sau lưới tản nhiệt → lọc gió → xi lanh. So sánh giữ 2 s, cùng khung: xe ≈ 30 km/h sóng mũi trùm lưới tản nhiệt, nước chảy vào ống (đỏ); xe ≈ 5 km/h sóng thấp (xanh lá). Nhãn "minh hoạ". |
| 6 | 42–50 s | Ống xả: đừng dừng | Khí xả đẩy nước ra ngoài | **Số 1** (giữ ga đều) | ống xả · khí xả | RÁP THÊM ống xả ở đuôi xe chìm nước: máy chạy, bong bóng khí cam phun ra; xe dừng → bong bóng tắt, nước chui ngược vào ống. |
| 7 | 50–58 s | Nước chạm mạch điện | Giắc cắm ướt dễ chập | **133 mm** (gầm xe) | giắc điện · cầu chì · quạt | RÁP THÊM: nước vượt gầm 133 mm, dâng tới sàn; tia chập nhỏ ở giắc; quạt két nước quạt nước tung toé. |
| 8 | 58–68 s | Chết máy: đừng đề lại | Tắt khoá, đẩy xe, gọi cứu hộ | **30 cm** nước chảy cuốn trôi ô tô | ✗ đề lại · ✓ đẩy xe | NGOÀI: hai khung cùng tư thế, giữ 2 s: ✗ đỏ: tay vặn chìa → tay biên gãy (hình nhỏ); ✓ xanh lá: rút chìa, người đẩy xe lên chỗ cao. Thẻ kết: "Nước mềm, nhưng không nén được." |

Ghi chú bố cục: hình chính trong y 300–1500, chữ trong y 288–1248; mặt nước/đường ở y > 1500 chỉ làm nền.
Âm: tiếng máy có cao độ theo vòng tua; tiếng "khựng" là sin trầm tắt nhanh; tiếng nước chỉ dùng âm có cao độ (giọt "tóc" sin), không dùng noise.

## 10. Chỗ chưa chắc chắn
1. **Vị trí và chiều cao cửa hút gió Vios 2NR-FE**: không có tài liệu hãng; chỉ vẽ định tính, không ghi số.
2. **Chiều cao miệng ống xả Vios**: chưa đo (ước ≈ 20–30 cm) [E].
3. **Tỉ số nén bản VN**: 11,5:1 (Dual VVT-i, 107 hp) là suy luận [E]; đời 1NZ-FE là 10,5:1 → V_c 36–39 ml. Ghi "≈ 36 ml" hoặc "chưa tới 40 ml".
4. **Ngưỡng nước làm cong tay biên** và **lực khi thuỷ kích**: không có nguồn; chỉ ước lượng bậc độ lớn. Không lên hình.
5. **Máy đề có đủ lực bẻ cong tay biên không**: diễn đàn tranh cãi; nhưng mọi hướng dẫn (RAC, Tokio Marine, oto.com.vn) đều nói không đề lại → video giữ thông điệp này, minh hoạ "làm hỏng thêm" không cần khẳng định cơ chế.
6. **Ngưỡng an toàn khác nhau**: AA 10 cm, VN 25 cm, sổ tay Hyundai mép dưới moay-ơ (~25–30 cm). Video dùng "25 cm / không quá tâm bánh" cho bối cảnh VN.
7. **Vị trí ECU Vios**: chưa kiểm chứng → không ghi nhãn "ECU" vào vị trí cụ thể.
8. **AA trang chính** chỉ đọc qua trích đoạn tìm kiếm (trang tải về không có nội dung).
9. **Điều khoản bảo hiểm**: chỉ có nguồn báo, không có văn bản quy tắc gốc nêu chữ "thuỷ kích"; phí 0,3–0,5 % là con số báo.
10. "Dầu trắng sữa khi lẫn nước" là kiến thức xưởng phổ biến, chưa có nguồn hãng [E].

## 11. Bài Facebook (nháp)
Xem `facebook.md` khi giao; bản nháp:

```
Ô tô đang lội nước bỗng tắt phụt, vì sao? 🌊
Chỉ ≈36 ml nước lọt vào xi lanh (≈1/9 lon nước ngọt) là piston kẹt cứng, vì nước không nén được. Đã chết máy giữa nước thì đừng đề lại! Nên đi chậm ≈5 km/h, số thấp, không dừng giữa chừng.
Bạn từng gặp chưa? 👇
#Animation #OTo #ThuyKich #MuaLu #KhoaHoc
```
