# Đầu máy diesel–điện — research

Nhãn: **[V]** có nguồn · **[C]** tự tính từ số có nguồn · **[E]** ước lượng / minh hoạ (trên màn hình ghi "≈" hoặc "minh hoạ").
Đầu máy mẫu: lớp **D19E** của Đường sắt Việt Nam (CRRC Ziyang, mẫu xuất khẩu CKD7F), khổ 1.000 mm, Co'Co'. Mô hình không có logo, không số hiệu.

## 1. Thông số đầu máy (số trên màn hình)
| Số | Giá trị dùng | Nguồn |
|---|---|---|
| Công suất máy diesel | **1.455 kW (≈ 1.950 mã lực)** | [V] CRRC Ziyang, trang sản phẩm CKD7F: "diesel engine power 1455 kW" — https://www.crrcgc.cc/zyjcen/2021-07/15/article_7DA1AF3010F74FCA881D87449BC4D178.html ; [V] Wikipedia D19E: 1.455 kW (1.951 hp) — https://en.wikipedia.org/wiki/D19E . 1.455 kW × 1,341 = 1.951 hp [C] |
| Khối lượng | **81 tấn** | [V] CRRC CKD7F "service weight 81 t"; [V] Wikipedia D19E 81 t. (loco-info ghi 78 t — xem §6) |
| Khổ ray | **1.000 mm** | [V] CRRC CKD7F, Wikipedia D19E |
| Trục | **Co'Co'** — 2 giá chuyển hướng × 3 trục, **6 động cơ điện kéo** (mỗi trục một chiếc) | [V] CRRC CKD7F "C0-C0"; [V] Wikipedia Traction motor: mỗi trục một động cơ qua bánh răng giảm tốc — https://en.wikipedia.org/wiki/Traction_motor |
| Đường kính bánh | **Ø 1.000 mm** (bánh mới) | [V] CRRC CKD7F "wheel diameter 1000 mm"; Wikipedia D19E |
| Lực kéo khởi động | **250 kN** | [V] CRRC CKD7F "starting tractive effort 250 kN" (liên tục 200 kN ở 14,7 km/h); Wikipedia D19E; loco-info |
| Tốc độ tối đa | **120 km/h** | [V] CRRC CKD7F; Wikipedia D19E |
| Dầu | **3.500 lít** | [V] CRRC CKD7F "fuel capacity 3500 L"; Wikipedia D19E |
| Cát | **400 kg** | [V] CRRC CKD7F "sand 400 kg" |
| Kích thước | 16.892 × 2.900 × 3.900 mm | [V] CRRC CKD7F |
| Tải trục | 13,5 t | [V] CRRC CKD7F (Wikipedia: 13 t). 81 t / 6 trục = 13,5 t [C] |
| Truyền động | điện **AC–DC** (máy phát xoay chiều → chỉnh lưu → động cơ một chiều) | [V] Wikipedia D19E ("electric AC-DC", máy phát JF221) |
| Máy diesel | **CAT 3512B**, V12, 4 kỳ, tăng áp, làm mát khí nạp | [V] Wikipedia D19E; [V] loco-info https://loco-info.com/view.aspx?id=12425 |

## 2. Máy diesel CAT 3512B (dùng cho hình máy)
[V] Caterpillar, trang 3512B industrial — https://www.cat.com/en_US/products/new/power-systems/industrial/industrial-diesel-engines/18398034.html
- V-12, 4 kỳ, **đường kính xi lanh 170 mm, hành trình 190 mm**, dung tích 51,8 L.
- Dài 3.067 mm, rộng 1.785 mm, cao 1.806 mm, nặng ≈ 6.078 kg.
- Tăng áp + làm mát khí nạp, **turbo đặt ở phía bánh đà** (rear-mounted), tốc độ định mức 1.800 vòng/phút (bản công nghiệp).
- [C] 12 × π/4 × 1,7² × 1,9 dm³ = 51,7 L ✓.
- Vòng 2: **đã bỏ số "≈ 1.800 vòng/phút" khỏi màn hình**. Đó là tốc độ định mức của bản công nghiệp, không phải số của máy lắp trên D19E. Cảnh 3 giờ hiện "12 xi lanh / 2 hàng chữ V, mỗi hàng 6".
- Bố trí đường khí (vòng 2, theo ảnh và mô tả máy 3512): **ống góp xả nằm trong lòng chữ V**, có tấm che nhiệt; **bộ làm mát khí nạp (aftercooler) nằm trên đỉnh** giữa hai hàng xi lanh; **2 turbo đặt thấp ở phía bánh đà**, ống xả từ turbo lên ống khói trên nóc. Hình dáng tấm che nhiệt và aftercooler: minh hoạ.
- [E] Góc chữ V **60°** (dòng 3500 thường được mô tả là V 60°, nhưng chưa thấy trên tài liệu chính thức của CAT) → minh hoạ.
- [E] Thứ tự nổ: dùng bố trí chung của V12 4 kỳ (mỗi 60° trục khuỷu nổ 1 xi lanh, cổ khuỷu kiểu 0/240/120/120/240/0); không phải thứ tự nổ chính thức của 3512B.

## 3. Vì sao không dùng hộp số (cảnh 7)
- [V] Wikipedia "Diesel locomotive" — https://en.wikipedia.org/wiki/Diesel_locomotive : máy diesel có dải công suất hẹp, không tự khởi động được khi có tải; để truyền cơ khí cho đoàn tàu nặng cần ly hợp và hộp số rất lớn. Trong truyền động diesel–điện, máy diesel quay máy phát (một chiều hoặc xoay chiều + chỉnh lưu) cấp điện cho động cơ kéo; **không có nối cơ khí giữa máy và bánh xe**.
- [V] Wikipedia "Traction motor": động cơ một chiều kích từ nối tiếp cho mô-men lớn nhất ở tốc độ thấp; động cơ **treo mũi** (nose-suspended): một đầu tựa lên trục bánh bằng ổ treo, đầu kia (mũi) tựa vào khung giá chuyển; bánh răng nhỏ trên trục động cơ ăn khớp bánh răng lớn trên trục bánh, có hộp che bánh răng.
- Biểu đồ lực kéo–tốc độ ở cảnh 7 chỉ là **hình dáng** (minh hoạ, không trục số): động cơ điện đủ lực từ 0 rồi giảm dần theo hyperbol công suất; máy diesel không cho lực dưới vòng quay không tải.

## 4. Bảng các bộ phận đã dựng (đối chiếu với tài liệu)
Không tìm được bản vẽ bố trí chung (GA) công khai của D19E/CKD7F. Bố trí bên trong theo **bố trí chung kiểu EMD/GE một ca-bin–khoang điện–máy phát–máy diesel–làm mát** (tài liệu chung về đầu máy diesel–điện, Wikipedia "Diesel locomotive"), áp vào thân 2 ca-bin của D19E. → Trên màn hình cảnh 2 có nhãn "minh hoạ", thẻ kết ghi "Bố trí, tốc độ: minh hoạ, ≈".

| Bộ phận | Kích thước trong mô hình | Theo | Nhãn |
|---|---|---|---|
| Thân đầu máy | dài 16,89 m, rộng 2,90 m, nóc 3,55 m (cao 3,9 m kể cả ống xả/còi) | CRRC CKD7F | [V] |
| 2 ca-bin, sơn xanh–trắng–đỏ | hình dáng kiểu D19E (từ mô hình "Băng qua đường sắt") | ảnh D19E | [V] dáng, [E] chi tiết |
| Máy diesel V12 | dài 3,05 m, rộng ≈ 1,5 m, cao ≈ 1,7 m; 2 hàng × 6 xi lanh; xi lanh Ø 170 mm, hành trình 190 mm (tay quay 95 mm); ống góp xả trong lòng chữ V có tấm che nhiệt, aftercooler trên đỉnh, 2 turbo thấp ở phía bánh đà; đặt trên khung đế chung với máy phát | CAT 3512B | [V] kích thước chính, [E] bước xi lanh 0,32 m, thanh truyền 0,38 m, góc V 60° |
| Máy phát điện chính | Ø 1,24 m, dài 1,3 m, bắt bu lông vào vỏ bánh đà (không có chân riêng, nằm trên khung đế chung); rotor 10 cực (một cực có vạch vàng để thấy quay), 48 thanh dây stator, vành trượt | bố trí chung (máy phát nối bánh đà) | [E] kích thước, số cực, số thanh |
| Tủ chỉnh lưu / khoang điện | tủ kim loại tối màu, cửa, tay nắm, biển cảnh báo; sau ca-bin 1, z 2,45–3,25 m | bố trí chung | [E] |
| Cáp điện | 3 cáp xoay chiều (máy phát → tủ), 6 cáp một chiều (tủ → 6 động cơ) | AC–DC (Wikipedia D19E) | [E] đường đi cáp |
| Két nước + 2 quạt trên nóc | z 10,4–14,3 m, phía ca-bin 2 | bố trí chung | [E] |
| Bình dầu dưới gầm | giữa 2 giá chuyển, z 6,85–10,15 m | bố trí chung; dung tích 3.500 L [V] | [E] hình dáng. [C] thể tích mô hình ≈ 3,3 m × 1,9 m × 0,6 m ≈ 3,7 m³ ≈ 3.500 L + vách |
| Hộp cát | 4 hộp ở hai đầu mỗi giá chuyển, phía ngoài bánh; ống cát kết thúc bằng vòi cách mặt ray ≈ 50 mm, chĩa vào chỗ bánh chạm ray | bố trí chung; 400 kg [V] | [E] vị trí |
| Giá chuyển Co'Co' | 3 trục, khoảng cách trục 1,65 m (cứng 3,30 m), bánh liền Ø 1,0 m, hộp trục ngoài, lò xo trụ, giảm chấn, guốc hãm; khung bên dạng đúc, gồ lên trên mỗi hộp trục và thấp xuống giữa các trục (không còn là thanh thẳng) | loco-info (cứng 3,30 m), CRRC (Ø 1.000) | [V] số trục, Ø bánh, cự ly trục; [E] tâm giá chuyển 4,2 / 12,69 m |
| Động cơ điện kéo | treo mũi: ổ treo trên trục bánh, mũi tựa vào xà ngang; thân Ø ≈ 0,72 m × dài ≈ 0,74 m; bánh răng nhỏ 16 răng – bánh răng lớn 64 răng (tỉ số 4,0), tâm cách 0,48 m; hộp che bánh răng hình quả lê bao cả hai bánh răng | Wikipedia Traction motor | [V] kiểu treo; [E] số răng, kích thước |

### Đối chiếu ảnh tĩnh trước khi render (theo yêu cầu "khớp bản vẽ")
- Máy diesel + máy phát (cảnh 2–4): 12 xi lanh 2 hàng chữ V, pít-tông + thanh truyền + trục khuỷu quay thật (cơ cấu tay quay–thanh truyền tính đúng hình học), turbo ở phía bánh đà, máy phát nối thẳng vào bánh đà — khớp mô tả CAT 3512B và bố trí chung. Đã sửa: bỏ quầng sáng che hết máy phát; nửa trước vỏ máy phát (cả gân và mặt bích) được bỏ để thấy rotor.
- Giá chuyển + động cơ kéo (cảnh 5–6): bánh Ø 1,0 m, 3 trục cách 1,65 m, động cơ nằm giữa các trục, ổ treo trên trục, bánh răng nhỏ ăn khớp bánh răng lớn ở trục bánh (răng ăn khớp theo pha), hộp che bánh răng bao cả hai — khớp mô tả động cơ treo mũi. Đã sửa: hộp che bánh răng quá nhỏ (không bao bánh răng lớn) → làm lại 15/70 răng, tâm cách 0,46 m.
- Vòng 2 (theo REVIEW1): ảnh tĩnh cảnh 2, 3, 4, 5, 6, 10 được so với ảnh D19E thật. Đã sửa đèn pha, mũ nóc bạc, ống góp xả, aftercooler, turbo, máy phát (vật liệu riêng, quầng sáng vừa phải, vạch trên rotor), tủ chỉnh lưu tối màu, 6 động cơ sáng lần lượt 1→6, bánh răng 16/64 nhìn thẳng mặt, hộp che hình quả lê, khung bên giá chuyển dạng đúc, hộp cát và vòi cát.

## 5. Tốc độ và chuyển động trong video
- [E] Cảnh 1: đầu máy chạy 60 km/h (16,7 m/s) — minh hoạ ("tốc độ thật" = không làm chậm hình).
- [E] Cảnh 7: khởi hành gia tốc ≈ 0,45 m/s² — minh hoạ.
- [E] Cảnh 11–12: ≈ 43 → 75 km/h, dưới 120 km/h tối đa.
- [E] Cú máy liền (cảnh 3–6): sau 23,5 s là "tốc độ thật": máy diesel ≈ 650 vòng/phút (gần mức không tải thấp của máy V12 cỡ này; minh hoạ, chưa có số riêng của D19E), tàu lăn ≈ 12 km/h (minh hoạ). Ở 30 hình/giây, trục khuỷu quay ≈ 130° mỗi hình; để không bị nhấp nháy (hiệu ứng bánh xe ngựa), mỗi hình ở đoạn này là trung bình của tới 4 lần vẽ trong 1/30 s (nhoè chuyển động như máy quay thật với màn trập mở cả khung), ánh lửa nổ hiện thành ánh sáng đều (≈ 65 lần nổ/giây). Bánh xe 1,06 vòng/s, bánh răng nhỏ 4,24 vòng/s (= 4 × bánh xe).
- Các cảnh bên trong "chậm lại": trục khuỷu quay ≈ 0,3–0,9 vòng/s để nhìn thấy pít-tông (thật ≈ 30 vòng/s).
- Màu: xanh lơ = điện, cam = nhiệt/khí nóng, vàng = dầu, nâu nhạt = cát.

## 6. Mâu thuẫn / chưa chắc
- **Máy diesel** (sửa ở vòng 2): hộp thông tin Wikipedia D19E và loco-info ghi **CAT 3512B V12**; video dựng V12 theo 3512B. Phần chữ của Wikipedia D19E thì nói cả lớp dùng máy kiểu 16V280ZJG "except with 12 cylinders", và liệt kê riêng các đầu máy 981–1000 là CAT 3512B, 2.380 kW. Hai chỗ này mâu thuẫn nhau và chưa kiểm được bằng nguồn thứ hai. Thêm nữa, bản công nghiệp 3512B của CAT chỉ tới ≈ 1.231 kW, nhỏ hơn 1.455 kW của D19E, nên máy lắp trên D19E là bản đường sắt có định mức khác. Video chỉ dùng 1.455 kW (CRRC CKD7F) và không ghi tên hãng máy.
- **Khối lượng**: CRRC và Wikipedia 81 t; loco-info 78 t. Dùng 81 t.
- **Hãm điện trở (dynamic brake)**: chưa xác minh D19E có hay không → không đưa vào video.
- **Loại động cơ kéo** của D19E: "AC–DC" ngụ ý động cơ một chiều; không có tài liệu chi tiết công suất từng động cơ → không ghi số.
- Kích thước máy phát, động cơ kéo, tỉ số truyền 16/64, vị trí két nước/hộp cát, độ cao vòi cát ≈ 50 mm: minh hoạ (§4).
- Đèn pha ca-bin: theo ảnh D19E, một đèn tròn lớn ở giữa, phía trên kính chắn gió, trên phần mũ nóc màu xám bạc. Mũi ca-bin chỉ hơi vát; độ vát chưa làm giống hẳn ảnh.
