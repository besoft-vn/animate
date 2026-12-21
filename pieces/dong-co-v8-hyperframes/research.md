# Nghiên cứu: "Động cơ V8: vì sao ngắn, êm mà vẫn kêu 'ục ục'?" (~70 s, 9:16, không lời đọc)
Nhãn: [A] nguồn gốc: tài liệu hãng, sổ tay sửa chữa, thông cáo báo chí của hãng · [B] nguồn thứ cấp uy tín (Wikipedia, báo, trang thông số có dẫn tài liệu hãng) · [C] nguồn yếu (diễn đàn, trang thông số không dẫn nguồn, tóm tắt tìm kiếm, tài liệu chưa mở được) · [E] ước lượng / tự tính (ghi phép tính). Không đưa số [E] lên màn hình như sự thật; nếu bắt buộc thì dùng "≈" và ghi "minh hoạ".

**Không lặp lại các video trước:**
- `pieces/dong-co-hyperframes` (Honda Wave 110): chu trình 4 kỳ cơ bản → ở đây **không** giảng lại nạp–nén–nổ–xả, chỉ tô màu kỳ nổ.
- `pieces/sau-xi-lanh-dau-keo-hyperframes` (I6, 1-5-3-6-2-4, cặp xi lanh, 120°, chồng lực đẩy) → ở đây không nói lại "cặp đi cùng nhau"; chỉ dùng 120° làm mốc so sánh nếu cần.
- `pieces/harley-vtwin-hyperframes` (V 45°, MỘT chốt cho 2 thanh kiểu nĩa–lưỡi, 315°/405°, "po-ta-to") → V8 khác ở chỗ: hai thanh truyền **nằm cạnh nhau** trên một chốt (không phải nĩa–lưỡi), nên hai dãy **lệch nhau dọc trục** (21 mm); tổng thể nổ **đều** 90°, chỉ **từng dãy** lệch nhịp. Đừng dùng lại chữ "po-ta-to" làm số/tiêu đề (Wikipedia Crossplane có dùng, nhưng kênh đã dùng cho Harley).

## 0. Động cơ tham khảo: Toyota 1UR-FE 4.6 L V8 (Land Cruiser 200 bán ở VN, Lexus GX 460)
Lý do chọn: Land Cruiser 200 "VX 4.6 V8" được Toyota Việt Nam nhập khẩu bán chính hãng nhiều năm (≈ 2,8 tỷ đồng năm 2015) [B] BNA; người xem VN quen tên "Land Cruiser V8". Lexus LX 570 dùng bản 5.7 L (3UR-FE) cùng họ, cùng khối, chỉ khác hành trình [B] WIKI-UR. Land Cruiser 300 (từ 2021) đã chuyển sang V6 tăng áp, nên 1UR-FE là "V8 cuối cùng" của dòng này ở VN [E, chưa kiểm cho riêng thị trường VN — không đưa lên hình].
Bản dầu diesel 1VD-FTV (4.5 L V8) chủ yếu ở Úc/Trung Đông, ít gặp ở VN chính hãng [E] → không dùng.

| Hạng mục | Giá trị | Nhãn |
|---|---|---|
| Bố trí | V8, **90°**, DOHC 4 xu páp/xi lanh (32 xu páp), Dual VVT-i, xích cam | [B] WIKI-UR, MR |
| Dung tích | **4 608 cm³** (kiểm: π/4 · 9,4² · 8,3 · 8 = 4 608 cm³ ✓) | [B] WIKI-UR, ES; kiểm [E] |
| Đường kính × hành trình | **94,0 × 83,0 mm** (hành trình ngắn hơn đường kính, tỉ lệ 0,88) | [B] ES, MR; tóm tắt tìm kiếm trích sổ tay sửa chữa Tundra "3.70 × 3.27 in. (94.0 × 83.0 mm)" [C] |
| Tỉ số nén | **10,2 : 1** (bản phun trực tiếp 1UR-FSE: 11,8) | [B] ES, MR |
| Công suất (LC200 bán ở VN) | **304 hp (227 kW) @ 5 500 v/ph** | [B] bonbanh (BB), BNA (304 hp, không ghi v/ph) |
| Mô-men xoắn | **439 N·m @ 3 400 v/ph** (Úc ghi @ 3 500) | [B] BB, BNA; AU [C] |
| Vòng tua tối đa | **≈ 6 000 v/ph** | [B] WIKI-UR ("max engine speed 6,000 rpm") |
| Không tải | **≈ 600–700 v/ph**, dùng **650** để tính | [E] (không tìm được số hãng) |
| Khoảng cách tâm xi lanh (bore pitch) | **105,5 mm** | [C] MR (trang thông số, không dẫn tài liệu hãng; cùng số với 2UZ/3UZ) |
| Lệch dọc giữa hai dãy (bank offset) | **21,0 mm** | [C] MR |
| Trục khuỷu | thép rèn, **chữ thập (cross-plane)**, **6 đối trọng** (đời trước 8), puli giảm chấn xoắn | [C] MR |
| Thanh truyền | thép rèn; 2 thanh **đặt cạnh nhau** trên mỗi chốt | [C] MR; [B] WIKI-XP ("each serving two cylinders on opposing banks") |
| Khối máy | nhôm đúc, lót xi lanh gang | [B] WIKI-UR, MR |
| Khối lượng máy | ≈ 216 kg | [C] ES, MR |
| Thứ tự nổ | **1-8-7-3-6-5-4-2** (đánh số kiểu GM: lẻ một dãy, chẵn dãy kia) | [C] ES, MR; **còn tranh cãi**, xem §8 |

Lưu ý: bài BNA ghi "SOHC" là **sai** (máy là DOHC) [B] WIKI-UR, MR.

## 1. Nguồn
- **WIKI-UR** = https://en.wikipedia.org/wiki/Toyota_UR_engine — 1UR-FE 4.6 L, 90°, DOHC, Dual VVT-i, khối nhôm; LC/GX: 304 hp @ 5 900 v/ph (bảng chung), 439 N·m @ 3 800; "max engine speed 6,000 rpm"; 3UR-FE 5 663 cm³, 94 × 102 mm, 10,2 : 1, 381 hp @ 5 600, 543 N·m @ 3 600. [B] (số v/ph công suất khác bonbanh — xem §8)
- **ES** = engine-specs.net, Toyota 1UR-FE, https://www.engine-specs.net/?p=8053 — 4 608 cm³, 94,0 × 83,0, 10,2 : 1, 90°, **firing order 1-8-7-3-6-5-4-2**, 216 kg. [C]
- **MR** = motorreviewer.com, 1UR-FE, https://www.motorreviewer.com/engine.php?engine_id=107 — bore pitch 105,5 mm, bank offset 21,0 mm, trục khuỷu thép rèn **6 đối trọng**, thanh truyền rèn, xích cam, cò mổ con lăn, con đội thuỷ lực, 304 hp @ 5 500 / 439 N·m @ 3 400, 1-8-7-3-6-5-4-2. [C] (nội dung giống tài liệu "New Car Features" của Toyota nhưng không dẫn nguồn)
- **BB** = bonbanh.com, thông số Land Cruiser VX.R 4.6 V8 2015/2016, https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-land_cruiser-vx-4.6-v8-2016-1235 — 1UR-FE, 304 hp / 227 kW @ 5 500, 439 N·m @ 3 400, AT 6 cấp, nhập Nhật (qua tóm tắt tìm kiếm; trang 503 khi mở trực tiếp). [B/C]
- **BNA** = Báo Nghệ An (EN), "Toyota Land Cruiser 2015 costs 2.8 billion in Vietnam", https://baonghean.vn/en/print/10091526.html — 4.6 V8, 304 hp, 439 N·m, ACIS, nhập Nhật, 2,825 tỷ. [B]
- **TPR** = Toyota Pressroom USA, "2016 Toyota Land Cruiser", https://pressroom.toyota.com/2016-toyota-land-cruiser-debut/ — bản Mỹ 5.7 V8 381 hp, 401 lb-ft @ 3 600. [A] (chỉ để đối chiếu, không phải bản VN)
- **WIKI-XP** = https://en.wikipedia.org/wiki/Crossplane — chốt lệch 90°, "four crankpins each serving two cylinders on opposing banks, offset at 90° from the adjacent crankpins"; Cadillac 1923 là V8 chữ thập đầu tiên; **ngẫu lực lắc bậc 1 được triệt bằng đối trọng**; trục chữ thập nặng nên ít "lên ga nhanh" hơn trục phẳng; **trong mỗi dãy khoảng nổ là 180-90-180-270°**; tiếng "burble" do ống góp mỗi dãy gom 4 cửa xả lệch nhịp; xe đua phải dùng ống xả dài vắt chéo hai dãy (Ford GT40 "bundle of snakes", "180-degree headers"). [B]
- **WIKI-V8** = https://en.wikipedia.org/wiki/V8_engine — "Most V8 engines fitted to road cars use a cross-plane crankshaft"; trục phẳng "does not require counterweights so it is lighter", "produces more vibration due to a secondary imbalance", "allows for even exhaust gas pulses… with a simple exhaust system"; trục phẳng: mọi V8 Ferrari, McLaren 720S…; tiếng rền "partly due to the uneven firing order within each of the two banks", mẫu dãy L-R-L-L-R-L-R-R. [B]
- **WIKI-FO** = https://en.wikipedia.org/wiki/Firing_order — đánh số xi lanh khác nhau giữa các hãng: Audi, Ford, Porsche đánh **1-2-3-4 một dãy, 5-6-7-8 dãy kia**; GM, Chrysler đánh **theo vị trí dọc trục khuỷu** (1-3-5-7 một dãy, 2-4-6-8 dãy kia); "V8 engines use various different firing orders, even… from the same manufacturer". [B]
- **WIKI-I8** = https://en.wikipedia.org/wiki/Straight-eight_engine — máy thẳng hàng 8 bị bỏ vì **quá dài** (khoang máy dài) và **rung xoắn** trục khuỷu/trục cam dài; Duesenberg dài > 1,2 m; V8 thay thế: Oldsmobile 1949, Chrysler 1951, Buick 1953, Packard/Pontiac sau 1954. [B]
- **WIKI-BAL** = https://en.wikipedia.org/wiki/Engine_balance — V8 dùng trục chữ thập để tránh lực bậc 2 của trục 180°; trục phẳng "used only in high-performance V8 engines". [B]
- **JAL** = Jalopnik, "The Difference Between Cross-Plane And Flat-Plane Cranks", https://jalopnik.com/2063399/cross-vs-flat-plane-cranks-differences/ — chữ thập cần "massive counterweights" → quán tính lớn, lên vòng chậm hơn; trục phẳng triệt rung bậc 1 nhưng "secondary forces remain"; "cross-plane V8s fire two cylinders on the same bank in succession; flat-plane V8s do not"; âm: phẳng "screaming high-pitched", chữ thập "characteristic rumble". [B]
- **FERR** = https://en.wikipedia.org/wiki/Ferrari_F136_engine — 458 Italia: 4 497 cm³, 94 × 81 mm, trục phẳng. [B]
- **GM-FO** = Speedway Motors, https://www.speedwaymotors.com/the-toolbox/engine-firing-order-1-8-4-3-6-5-7-2-gm-ford-mopar-and-more/145781 ; JEGS, https://www.jegs.com/tech-articles/engine-firing-order-explained/ — Chevrolet small-block: **1-8-4-3-6-5-7-2**; LS: **1-8-7-2-6-5-4-3** (GM đổi chỗ 4↔7, 2↔3); kiểu "đổi 4–7" **1-8-7-3-6-5-4-2** dùng trên máy đua small-block. [B/C] (trang phụ tùng)
- **MUD** = IH8MUD forum, "Cylinder numbering", https://forum.ih8mud.com/threads/cylinder-numbering.1317898/ — người dùng không tìm thấy thứ tự nổ trong sổ tay sửa chữa Toyota; một tài liệu Toyota ghi 1-8-4-3-6-5-7-2 nhưng có thể là của họ UZ. [C]

## 2. Hình học: vì sao V8 ngắn
- 8 xi lanh xếp **hai dãy 4**, mở góc **90°**. Mỗi **chốt khuỷu** mang **hai thanh truyền** (một của dãy trái, một của dãy phải) → chỉ **4 chốt** cho 8 xi lanh [B] WIKI-XP.
- Hai thanh nằm **cạnh nhau** trên chốt (khác Harley: nĩa–lưỡi, cùng mặt phẳng), nên dãy này **lệch lên trước** dãy kia đúng bằng bề dày một đầu to thanh truyền: **21 mm** trên 1UR [C] MR.
- **Chiều dài phần xi lanh** [E-tính, bore pitch 105,5 mm từ MR]:
  - V8: 4 × 105,5 + 21 = **443 mm**
  - Thẳng hàng 8 cùng xi lanh: 8 × 105,5 = **844 mm**
  - → I8 dài **≈ 1,9 lần** (hơn ≈ 40 cm). Cộng thêm đầu trước (xích cam, puli) và sau (bánh đà) như nhau cho cả hai, tỉ lệ cả máy vẫn ≈ 1,6–1,8 lần. **Trên hình: "≈ ½ chiều dài" hoặc hai hình bóng cùng tỉ lệ, không ghi mm.**
- Trục khuỷu V8 ngắn → cứng xoắn hơn; I8 dài bị rung xoắn, gãy cổ trục sau [B] WIKI-I8. Cái giá của V8: **rộng hơn**, hai nắp máy, hai ống góp xả [B] WIKI-V8.
- 90° được chọn vì với trục chữ thập là góc cân bằng tốt nhất, không cần trục cân bằng [B] WIKI-V8, WIKI-XP.

## 3. Trục khuỷu chữ thập vs trục phẳng
| | Chữ thập (cross-plane) — **1UR-FE, hầu hết V8 xe đường phố** | Phẳng (flat-plane, 180°) — Ferrari, McLaren, Corvette Z06 C8 |
|---|---|---|
| Chốt nhìn từ đầu trục | 4 chốt ở 0°, 90°, 270°, 180° → hình **dấu +** | 4 chốt ở 0°, 180°, 180°, 0° → hình **dấu −** |
| Đối trọng | Cần đối trọng nặng để triệt ngẫu lực lắc bậc 1 (1UR: 6 đối trọng [C]) | Không cần đối trọng lớn → **nhẹ** |
| Rung | Cân bằng bậc 1 (nhờ đối trọng) và bậc 2 → **êm** | Như **hai máy 4 xi lanh thẳng hàng** ghép lại → còn **rung bậc 2** (theo phương ngang) [B] WIKI-V8, JAL; "phương ngang" [E-tính: hai lực bậc 2 dọc hai dãy ±45° cộng lại nằm ngang, độ lớn ≈ √2 lần một máy 4] |
| Lên vòng | Quán tính lớn, chậm hơn | Nhẹ → lên vòng nhanh, thường quay cao hơn (≈ 8 000–9 000 v/ph trên siêu xe) [E — không đưa số lên hình] |
| Khoảng nổ **trong một dãy** | **180 – 90 – 180 – 270°** (lệch nhịp) [B] WIKI-XP + [E-tính §4] | **180 – 180 – 180 – 180°** (đều) [E-tính §4] |
| Nổ toàn máy | Đều **90°** | Đều **90°**, xen kẽ trái–phải–trái–phải |
| Âm | "ục ục" trầm (rumble/burble) | "gào" cao, rít (scream) [B] JAL |
| Ống xả đều nhịp? | Muốn đều phải dùng ống dài vắt chéo hai dãy (GT40 "bó rắn") [B] WIKI-XP | Ống góp từng dãy đơn giản cũng đều [B] WIKI-V8 |

## 4. Thứ tự nổ và nhịp từng dãy [E-tính, script ở scratchpad `fo.py`]
Mỗi xi lanh nổ một lần mỗi **720°** (4 kỳ) → 8 xi lanh: **720 / 8 = 90°** giữa hai lần nổ liên tiếp. So sánh kênh đã làm: I6 120°, V-twin Harley 315°/405°, I4 180°.

Kiểm tra bằng script: gán thời điểm nổ 0, 90, …, 630° cho thứ tự; với cách đánh số GM/Toyota (chốt 1 mang xi lanh 1–2, chốt 2 mang 3–4…) thì mọi thứ tự dưới đây cho cùng một trục chữ thập (chốt 1→4 ở 0°, 270°, 90°, 180° theo TDC dãy lẻ; dãy chẵn tới TDC sau dãy lẻ 270°), chỉ khác **trục cam**:

| Thứ tự | Động cơ | Dãy lẻ (1-3-5-7) | Dãy chẵn (2-4-6-8) | Mẫu dãy (A = lẻ) |
|---|---|---|---|---|
| 1-8-4-3-6-5-7-2 | Chevrolet small-block [B/C] GM-FO; Toyota 1UZ (?) [C] MUD | 270-180-90-180 | 90-180-270-180 | A B B A B A A B |
| **1-8-7-3-6-5-4-2** | **1UR-FE** [C] ES, MR; "đổi 4–7" small-block | **180-90-180-270** (1→7→3→5) | 270-180-90-180 (8→6→4→2) | **A B A A B A B B** |
| 1-8-7-2-6-5-4-3 | GM LS [B/C] GM-FO | 180-270-180-90 | 180-90-180-270 | A B A B B A B A |
| 1-5-4-2-6-3-7-8 | Ford 289/302 (đánh số 1-4 / 5-8) [C] | 180-90-180-270 | 270-180-90-180 | A B A A B A B B |
| 1-5-3-7-4-8-2-6 | trục **phẳng**, đánh số 1-4/5-8 (ví dụ kiểu Ferrari) [E-tính hợp lệ; chưa kiểm là thứ tự thật của Ferrari] | 180-180-180-180 | 180-180-180-180 | A B A B A B A B |

Kết luận chắc chắn [E-tính, khớp B]: **với mọi V8 chữ thập, mỗi dãy luôn nổ theo mẫu 90 – 180 – 270 – 180°** (xoay vòng), tức có lúc **hai xi lanh cùng dãy nổ cách nhau chỉ 90°**, có lúc cách **270°** (gấp 3). Trục phẳng thì mỗi dãy đều 180°. → Cảnh "ục ục" không cần dựa vào một thứ tự nổ cụ thể.

**Đánh số khác nhau theo hãng** [B] WIKI-FO: GM/Chrysler (và nhiều khả năng Toyota) xen kẽ lẻ/chẵn giữa hai dãy; Ford/Audi/Porsche đánh 1-4 một dãy, 5-8 dãy kia. Cùng một trục, cùng nhịp, nhưng chuỗi số in ra khác hẳn → **không đưa chuỗi thứ tự nổ lên làm số chính**; nếu có thì ghi nhỏ trên từng xi lanh khi nó sáng.

## 5. Số tự tính [E-tính]
| Đại lượng | Không tải 650 v/ph [E] | 3 400 v/ph (mô-men cực đại) | 5 500 v/ph (công suất cực đại) | 6 000 v/ph |
|---|---|---|---|---|
| Vòng/giây trục khuỷu | 10,8 | 56,7 | 91,7 | 100 |
| **Lần nổ/giây** (= v/ph ÷ 60 × 4) | **≈ 43** | ≈ 227 | **≈ 367** | 400 |
| Thời gian giữa 2 lần nổ | 23 ms | 4,4 ms | 2,7 ms | 2,5 ms |
| Mẫu lệch nhịp mỗi dãy lặp lại (= vòng cam, v/ph ÷ 120) | **≈ 5,4 lần/giây** | 28 | 46 | 50 |
| Trong một dãy: khoảng 90° / 270° | 14 ms / 42 ms | | | |

- Ở không tải: tổng **≈ 43 lần nổ/giây** (≈ 43 Hz, đã nghe thành nốt trầm); mỗi dãy lặp mẫu ngắn–dài **≈ 5,4 lần/giây** → tai nghe thành nhịp "ục ục" chồng trên nốt trầm. [E-tính + âm học chung]
- Ở 5 500 v/ph: 367 lần nổ/giây, mẫu dãy 46 Hz → hết nghe ra nhịp, thành tiếng gầm.
- Chồng lực đẩy: kỳ nổ có ích ≈ 130–140° (tới lúc xu páp xả mở, [E] điển hình) > 90° khoảng cách → **luôn có ít nhất một xi lanh đang đẩy**, ≈ 40–50° chồng lên nhau [E]. Trên hình chỉ nói "lực đẩy nối nhau", không ghi độ.
- Hành trình 83 mm ở 5 500 v/ph → vận tốc piston trung bình 2 × 0,083 × 91,7 ≈ **15 m/s** [E-tính] (số phụ, không cần lên hình).

## 6. Cam trong thân (đũa đẩy) vs DOHC — chỉ một dòng
1UR-FE: **DOHC, 4 trục cam** (2 mỗi dãy), xích dẫn [C] MR. V8 Mỹ cổ điển (Chevrolet small-block, LS): **một trục cam trong thân giữa chữ V**, đũa đẩy lên cò mổ → máy thấp, gọn hơn [B, kiến thức chung về LS; không mở nguồn riêng]. Không cần thiết cho câu chuyện "ục ục"; **không đưa vào video** (vi phạm "một ý mỗi cảnh"). Nếu cần ráp thêm bộ phận ở cảnh 6, chọn **ống góp xả** (liên quan trực tiếp đến âm), không chọn trục cam.

## 7. Kịch bản cảnh (8 cảnh, ≈ 70 s; dòng nhỏ trên tiêu đề: "ĐỘNG CƠ ĐỐT TRONG")
Màu: **cam** = kỳ nổ/lửa; **xanh lam** = dãy trái (A); **tím/hồng** = dãy phải (B) — dùng nhất quán cho xi lanh, chốt, xung xả, chấm trên vòng pha; thép = xám gradient; phần không nói tới mờ 35 %. Kích thước vẽ theo 1UR-FE: 94 × 83 mm, pitch 105,5, lệch dãy 21 mm, V 90°, l/r ≈ 3,4 [E: chiều dài thanh truyền chưa có nguồn]. Không logo Toyota/Lexus; xe là "SUV cỡ lớn chung chung".
Đồng hồ chung: góc trục khuỷu θ(t), thứ tự nổ **1-8-7-3-6-5-4-2** (mẫu dãy A B A A B A B B); xi lanh lẻ = dãy A.

| # | Thời gian | Tiêu đề | Dòng phụ (≤ 36, đã đếm `wc -m`) | Số chính | Nhãn (≤ 3) | Hình / chuyển động · bộ phận MỚI |
|---|---|---|---|---|---|---|
| 1 | 0–7 s | Tiếng V8 "ục ục" | Vì sao 8 xi lanh lại kêu như vậy? (33) | **8 xi lanh** | V8 | NGOÀI, tốc độ thật: SUV cỡ lớn đứng nổ máy không tải ≈ 650 v/ph; thân xe rung rất nhẹ theo nhịp 5,4 Hz; hai ống xả hai bên có vòng sóng âm (xanh lam / tím) lệch nhịp nhau. Nắp capô trong dần hiện khối máy chữ V mờ. *Mới: động cơ (chỉ bên ngoài).* · "tốc độ thật" |
| 2 | 7–15 s | Xếp thành chữ V | Hai dãy 4 xi lanh, lệch nhau 90° (32) | **≈ ½** chiều dài | thẳng hàng 8 · V8 | SO SÁNH cùng tỉ lệ, cùng khung, giữ ≥ 2 s: trên là hình bóng máy thẳng hàng 8 (dài, 8 xi lanh một hàng), dưới là V8 (4 + 4 gập thành chữ V). 8 xi lanh bên trên "gập" xuống thành hai dãy (chuyển động biến hình 2 s), thước ngang cho thấy V8 ≈ một nửa. Góc 90° vẽ cung nhỏ. *Mới: hình dạng chữ V.* |
| 3 | 15–25 s | Cả khối cùng chạy | Cứ 90° trục quay lại có một lần nổ (34) | **90°** | dãy trái · dãy phải | MẶT CẮT CẢ KHỐI (cảnh bắt buộc cho máy nhiều xi lanh): nhìn 3/4 từ trước, 8 piston + trục khuỷu, xi lanh sáng cam đúng thứ tự nổ; vòng pha nhỏ góc dưới với 8 chấm cách 90°. "chậm lại ×20" → tăng dần về tốc độ thật (≈ 650 v/ph). *Mới: bên trong (tất cả cùng lúc, nhưng chỉ là cảnh toàn, chưa nhãn bộ phận).* |
| 4 | 25–33 s | Hai thanh, một chốt | Hai dãy lệch nhau 21 mm (23) | **21 mm** | chốt khuỷu · thanh truyền | VÀO BỘ PHẬN CHÍNH: chỉ 1 chốt + 2 thanh truyền + 2 piston (phần còn lại mờ 35 %). Nhìn từ trên: hai đầu to nằm cạnh nhau trên chốt → hai xi lanh lệch dọc 21 mm (thước nhỏ). Quay chậm ×20. *Mới: chốt khuỷu dùng chung.* |
| 5 | 33–42 s | Trục khuỷu chữ thập | 4 chốt lệch 90°, đối trọng cân rung (35) | **4 chốt** | chốt · đối trọng | Chỉ trục khuỷu, nhìn ngang rồi xoay nhìn từ đầu trục → hiện dấu **+** (4 chốt 0/90/270/180°). Đối trọng sáng lên khi trục quay; mũi tên rung bậc 1 (đỏ) bị mũi tên đối trọng triệt tiêu, khối máy đứng yên. Chậm ×20. *Mới: toàn bộ trục khuỷu + đối trọng.* |
| 6 | 42–52 s | Mỗi dãy nổ lệch nhịp | Hai lần nổ liền nhau trên cùng dãy (34) | **90° · 270°** | dãy trái · ống góp xả | RÁP THÊM ống góp xả dãy trái: mặt cắt chỉ dãy trái sáng (dãy phải mờ). Mỗi lần nổ, một xung khí xám–cam chạy vào ống góp; bên dưới (y < 1 250) dải thời gian ngang có 4 vạch xung: khoảng 180 – 90 – 180 – 270 (khoảng 90 tô đậm "gần", 270 "xa"). Giữ 2 s ở khoảnh khắc hai xung gần nhau. Âm: chỉ dãy trái, nghe rõ "ục–ục". Chậm ×10 → ×3. *Mới: ống góp xả (bộ phận phục vụ âm thanh).* |
| 7 | 52–61 s | Trục phẳng thì gào | Mỗi dãy đều 180°, nhưng rung hơn (32) | **180°** | chữ thập · phẳng | SO SÁNH trái–phải cùng khung, cùng thời điểm, giữ ≥ 2 s: trái trục **+** với dải xung dãy lệch nhịp; phải trục **−** với dải xung đều 180°, khối máy phải rung ngang nhẹ (rung bậc 2). Âm chuyển qua lại: "ục ục" trầm ↔ "gào" cao đều. *Mới: không thêm bộ phận, chỉ đối chiếu.* Ghi chú: không vẽ xe/biểu tượng Ferrari. |
| 8 | 61–70 s | Êm mà vẫn ục ục | Lực đẩy nối nhau, không ngắt quãng (34) | **≈ 367 lần nổ/giây** (ở 5 500 v/ph, chữ nhỏ) | — | QUAY LẠI NGOÀI, tốc độ thật: mặt cắt mờ dần về SUV, ga lên 650 → 5 500 v/ph (đường cong đơn điệu), xe lăn bánh ra khỏi khung, chuỗi truyền trục khuỷu → hộp số → bánh sáng lần lượt. Thẻ kết: **"Hai dãy lệch 90°, trục chữ thập: êm mà vẫn ục ục."** |

Ghi chú:
- Đúng mẫu kể: ngoài (1) → hình dạng (2) → cả khối đồng bộ (3) → bộ phận chính: chốt chung (4) → trục khuỷu (5) → ráp thêm ống góp xả và giải thích âm (6) → đối chiếu (7) → ngoài, tốc độ thật (8).
- Nếu phải cắt còn 7 cảnh: gộp cảnh 4 vào cảnh 5 (thanh truyền hiện trên trục khuỷu, số chính "4 chốt"), bỏ "21 mm".
- Số chính đều là [B]/[E-tính]; "≈ ½" và "≈ 367" phải có dấu ≈. Không đưa lên: 304 hp, chuỗi thứ tự nổ (chỉ ghi số nhỏ trên từng xi lanh), 6 đối trọng (chỉ vẽ, không đếm).
- Chữ trong y 288–1 248; hình chính y 300–1 500; dải xung cảnh 6–7 đặt ngay dưới hình, trên y 1 248.

### Âm thanh (chỉ âm có cao độ, tổng hợp từ đồng hồ chung)
- **Mỗi lần nổ = một xung có cao độ**: sin + 2–3 hoạ âm, ≈ 70–90 Hz ở không tải, đường bao bật nhanh (2 ms) – tắt dần (≈ 25 ms, ngắn hơn khoảng 90° = 23 ms ở 650 v/ph để các xung không nhoè vào nhau), đặt **đúng thời điểm nổ** của từng xi lanh.
- **Tách hai dãy**: dãy A pan trái ≈ −0,4, dãy B pan phải ≈ +0,4; mỗi dãy có "màu" hơi khác (dãy B lệch cao độ +3 % như hai ống xả dài khác nhau). Vì mỗi dãy có mẫu 90–180–270–180, nghe riêng từng bên đã thấy nhịp ngắn–dài; cộng hai bên → tiếng "ục ục" đặc trưng. Thêm biến đổi biên độ nhỏ theo xi lanh (± 10 %, cố định theo số xi lanh, không ngẫu nhiên) để giống ống góp thật.
- **Trục phẳng (cảnh 7)**: cùng tổng hợp nhưng mỗi dãy đều 180°, cao độ ×1,5 và vòng tua cao hơn (≈ 3 000 v/ph minh hoạ) → âm đều, sáng, "gào".
- **Tốc độ thật**: ở 650 v/ph nghe 43 xung/giây với nhịp 5,4 Hz; ở 5 500 v/ph các xung hoà thành nốt 367 Hz + thành phần 46 Hz. Cảnh chậm: giãn thời gian nhưng giữ đúng tỉ lệ 90 : 180 : 270.
- Nhạc nền nhẹ, không khoảng lặng > 1 s; −16…−14 LUFS (HYPERFRAMES §4). Không dùng tiếng ồn/xì.

## 8. Chỗ chưa chắc chắn
1. **Thứ tự nổ 1UR-FE**: 1-8-7-3-6-5-4-2 chỉ từ hai trang thông số [C] (ES, MR); diễn đàn IH8MUD không tìm thấy trong sổ tay sửa chữa, một tài liệu Toyota ghi 1-8-4-3-6-5-7-2 (có thể là họ UZ). Không mở được sổ tay Toyota (manualslib 410, clublexus chặn). Cả hai thứ tự đều hợp lệ trên cùng trục chữ thập và cho **cùng mẫu dãy 90-180-270-180** → kết luận về tiếng "ục ục" không đổi. Khuyên: không in chuỗi thứ tự lên làm số chính.
2. **Dãy nào là dãy xi lanh số 1** (trái/phải, trước/sau) trên 1UR: các nguồn mâu thuẫn [C]. Trên hình gọi "dãy trái / dãy phải", không ghi số xi lanh cạnh tên dãy.
3. **Bore pitch 105,5 mm, lệch dãy 21 mm, 6 đối trọng, 216 kg**: chỉ từ trang thông số [C], chưa thấy tài liệu Toyota gốc. "21 mm" là số chính cảnh 4 → nếu muốn chắc, đổi số chính thành "4 chốt / 8 xi lanh" hoặc ghi "≈ 2 cm".
4. **Công suất/v/ph**: bonbanh/MR ghi 304 hp @ 5 500, 439 N·m @ 3 400; Wikipedia ghi 304 hp @ 5 900, 439 N·m @ 3 800; Úc ghi 228 kW @ 5 500, 439 N·m @ 3 500; bản Nhật 314 hp/460 N·m (tóm tắt tìm kiếm). Video dùng **5 500 v/ph** (nguồn VN) cho phép tính 367 lần nổ/giây.
5. **Không tải ≈ 650 v/ph**: ước lượng [E]; các phép tính "≈ 43 lần nổ/giây", "≈ 5,4 nhịp/giây" phải ghi ≈.
6. **"Ục ục" từ đâu**: nguồn [B] nói "partly due to" mẫu nổ lệch trong từng dãy và ống góp gom 4 xi lanh/dãy; tiếng thật còn phụ thuộc trục cam (overlap), ống xả, bộ giảm thanh. Land Cruiser bản xe sang khá êm; tiếng "ục ục" rõ nhất trên xe Mỹ có ống xả hai bên. Video nói "nhịp lệch trong từng dãy" là đúng; không nói "chỉ vì".
7. **Rung bậc 2 của trục phẳng theo phương ngang, ≈ √2 lần một máy 4 xi lanh**: tự tính [E] từ mô hình hai máy I4 ở ±45°; Wikipedia/Jalopnik chỉ nói "secondary imbalance". Hình chỉ cho rung ngang nhẹ, không số.
8. **Thứ tự nổ trục phẳng 1-5-3-7-4-8-2-6** chỉ là một thứ tự hợp lệ tự tính, chưa kiểm là thứ tự thật của Ferrari → không ghi lên hình.
9. Land Cruiser 300 ở VN dùng V6 (không kiểm riêng) và "1VD-FTV ít gặp ở VN" là [E]; không đưa lên hình.
10. Chiều dài thanh truyền 1UR (l/r) chưa có nguồn → vẽ l/r ≈ 3,4 [E] như các video trước.

## 9. Bài Facebook (nháp, 394 ký tự theo `printf '%s' … | wc -m`, LC_ALL=C.UTF-8)
```
Vì sao động cơ V8 kêu "ục ục"? 🔊
8 xi lanh xếp thành hai dãy lệch 90°, hai thanh truyền chung một chốt nên máy ngắn gần một nửa. Trục khuỷu chữ thập cho một lần nổ sau mỗi 90° quay: rất êm. Nhưng trong từng dãy, khoảng nổ là 180-90-180-270°, ống xả mỗi bên nhận xung lệch nhịp: tiếng ục ục. Trục phẳng thì đều 180° mỗi dãy, nghe như tiếng gào.
#Animation #DongCoV8 #DongCoDotTrong #OTo #KhoaHoc
```
