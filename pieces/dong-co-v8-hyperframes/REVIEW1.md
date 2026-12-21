# REVIEW1: Động cơ V8 (độc lập, chỉ xem khung hình + research)

Nguồn: 47 khung, 1,5 s/khung (`v8r1/f001–f047`, 540 px; toạ độ dưới đây là toạ độ canvas 1080×1920).

## Kết luận: **FIX**

Mạch truyện đúng thứ tự (ngoài → chữ V → cả khối đồng bộ → chốt chung → trục khuỷu → xả từng dãy → so sánh trục phẳng → ngoài, tốc độ thật → thẻ kết). Chữ tiếng Việt đúng chính tả, nằm trong vùng an toàn, cỡ chữ đạt. Cơ khí cơ bản vẽ đúng: hai thanh chung một chốt, đầu trục chữ thập là "+", trục phẳng là "−", nhịp từng dãy 270-180-90 / 90-180-270, hai dãy ghép lại đều 90°. Còn bốn lỗi phải sửa, trong đó lỗi nặng nhất là cảnh 6: cảnh này giải thích tiếng "ục ục" nhưng hình chưa cho thấy nhịp lệch.

## MUST

1. **Cảnh 6: nhịp lệch không chạy thành chuyển động (f029–f033).** Trong ≈ 7 s có nhãn "chậm lại ×8", vạch chạy trên dải xung chỉ đi từ x≈364 tới x≈400, tức ≈ 45° trục khuỷu (thang của dải: 70 px = 90°). Ở 650 v/ph thì đó là độ chậm khoảng ×500, không phải ×8. Người xem chỉ thấy một xung, không bao giờ thấy cặp xung gần nhau (90°) rồi khoảng trống dài (270°). Piston đang nổ màu nâu đứng yên suốt 5 khung.
   **Sửa:** ở đoạn chậm, cho vạch chạy hết ít nhất một vòng 720° của dải dãy trái. Mỗi lần vạch qua một vạch xung thì cùng lúc: xi lanh đó sáng, một xung khí chạy vào ống góp và có một tiếng nổ. Dừng ≈ 2 s ở cặp 90° (đóng khung cam) rồi mới chuyển sang tốc độ thật. Nhãn tốc độ phải ghi đúng hệ số chậm thật.

2. **Cảnh 6: ống góp xả không giống ống góp (f029–f035).** Hai ống xanh lam / tím đứng tách khỏi khối máy, hai bên khung, và trông như bàn tay có ngón (rõ nhất ở ống tím bên phải). Ống không nối vào cửa xả của nắp máy. Đây là bộ phận mới duy nhất của cảnh nên phải đọc ra ngay.
   **Sửa:** vẽ 4 nhánh ống đi ra từ mặt ngoài nắp máy của dãy trái, gom lại thành một ống đi xuống, có đường viền và gradient kim loại. Làm mờ hẳn ống góp dãy phải (≈ 35 %) hoặc bỏ đi, vì cảnh này chỉ nói về dãy trái.

3. **Cảnh 5: chữ chồng hình, đường chỉ sai bộ phận (f026–f027).** Số chính "4 chốt" (đáy chữ ở y≈690) chạm hoặc đè lên mép trên của hình đầu trục (y≈666). Nhãn "đối trọng" (f027) trỏ vào tâm chốt dưới cùng (vòng tròn trắng), không trỏ vào khối đối trọng màu vàng.
   **Sửa:** đẩy hình đầu trục xuống ≥ 40 px, hoặc đưa "4 chốt" sang bên cạnh. Cho đầu đường chỉ "đối trọng" chạm vào phần vàng, ở phía đối diện với chốt.

4. **Cảnh 4: vệt mờ chồng nhiều lớp trong lúc "chậm lại ×20" (f019–f022).** Nhóm xi lanh phía sau bên phải (x≈620–1000, y≈880–1100) hiện thành nhiều vòng tròn hồng, xám mờ chồng lên nhau, như nhoè chuyển động ở tốc độ thật. Theo quy tắc, nhoè chuyển động chỉ dùng ở tốc độ thật. Ở đây nó trông như lỗi vẽ, lại nằm ngay cạnh cặp thanh truyền đang được nói tới.
   **Sửa:** tắt các mẫu nhoè khi cảnh đang chạy chậm, hoặc làm các xi lanh không được nói tới mờ đều (35 %, không nhoè). Nên quay khối máy cho đỡ nghiêng (đang nghiêng ≈ 30° và tràn ra mép phải) để cặp "2 thanh · 1 chốt" nằm giữa khung.

## SHOULD

1. **Cảnh 2 (f006–f010): tiêu đề "Xếp thành chữ V" nhưng chưa thấy chữ V.** Hình chính là hình nhìn ngang, nên V8 trông như một máy 4 xi lanh có bóng phía sau. Hình nhỏ đầu máy có góc 90° chỉ xuất hiện ở ≈ 1,5 s cuối (f010). Nên đưa hình 90° vào sớm hơn (ngay khi "≈ ½" hiện, khoảng f008) và vẽ to hơn.
2. **Cảnh 2: nhãn "minh hoạ" dưới "≈ ½" hơi khó hiểu.** Có thể bỏ, hoặc đổi thành "chiều dài".
3. **Cảnh 1 (f001–f005): khó thấy hai ống xả nổ lệch nhịp và khối máy chữ V.** Vòng sóng âm ở ống xả chỉ thấy một nửa ở mép trái (f001), rồi ra khỏi khung khi camera tiến vào. Khối máy dưới nắp capô chỉ là vài vạch hồng mờ mà nhãn "V8" trỏ vào. Nên giữ vòng sóng trong khung và cho thấy hình chữ V qua nắp capô trong suốt.
4. **Cảnh 3 (f011–f017): rối.** Piston là các hình chữ nhật nghiêng nằm dưới các khối lưới (wireframe), thành xi lanh chỉ là cặp vạch. Đường chỉ "dãy trái" / "dãy phải" cắt ngang qua piston. Nên làm thành xi lanh có thân rõ hơn (ống mờ bao quanh piston) và đặt điểm cuối đường chỉ vào khối xi lanh, không vào giữa các piston.
5. **Cảnh 5, hình nhìn ngang (f023–f024): trông như hình tạm.** Các chốt và cổ trục là những viên thuốc phẳng, má khuỷu là thanh xám, không có đổ bóng. Nên dùng luôn kiểu vẽ 3/4 của f025, hoặc thêm gradient và má khuỷu có hình dạng thật. Kịch bản có mũi tên rung bậc 1 bị đối trọng triệt tiêu nhưng chưa thấy trên hình.
6. **Cảnh 6: quá nhiều số.** Dải dãy phải vẫn sáng đủ và có thêm "90° 180° 270°", nên một khung có 6 số góc. Nên làm dải dãy phải mờ 35 % và bỏ số của nó; số chính chỉ còn "270°" và "90°" của dãy trái. Dòng phụ "Hai lần nổ liền nhau trên cùng dãy" chưa nói hết ý; ví dụ thay bằng "Cùng dãy: lúc cách 90°, lúc 270°" (31 ký tự).
7. **Cảnh 7 (f036–f041): phần so sánh đọc được, giữ ≥ 2 s, "+" và "−" đúng.** Còn mấy điểm nhỏ:
   - Vòng sóng âm đè lên nhãn "chữ thập" / "phẳng" (f037, f040, f041).
   - Ở tốc độ thật (f041), nhoè của trục phẳng thành hình sao 6 cánh, trông giống "+" hơn "−". Nên giảm số mẫu nhoè, hoặc vẽ thêm một vệt "−" mờ cố định.
   - Từ các khung tĩnh không thấy khối máy trục phẳng rung ngang để minh hoạ "rung hơn". Cần kiểm tra trong video; nếu chưa có thì thêm rung ngang nhẹ cho khung bên phải.
8. **Cảnh 8 / thẻ kết (f046–f047): cần kiểm thời lượng thẻ kết.**
   - Ở f045 (≈ 66,6 s) thẻ kết chưa hiện, nên thẻ dài nhiều nhất ≈ 4,4 s. Cần kiểm lại là thẻ bắt đầu ≤ 67,0 s để giữ ≥ 4 s; nên kéo dài thêm khoảng 1 s cho chắc.
   - Cần cột đèn và tay đèn lú ra ở mép trên thẻ (f046). Nên dời cột đèn ra khỏi vùng chữ.
