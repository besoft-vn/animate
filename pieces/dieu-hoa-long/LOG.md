# LOG — Điều hoà "đẩy" cái nóng ra ngoài thế nào? (video dài, 07/12/2026)

- **Định dạng:** 16:9 1920×1080, 24 fps, sketchbook. 6 chương, tổng 4:48 (287,8 s).
- **Chương mục:** 0:00 Mở đầu · 0:30 Ai cũng nghĩ thế · 1:14 Bay hơi thì lấy nhiệt · 2:09 Bơm nhiệt lên dốc · 2:59 Lời giải · 3:45 Bật mấy độ thì đúng?
- **Giọng:** Tuan Khang, eleven_v3, 52 câu, 3.498 ký tự (797 âm tiết). Một lượt, không đọc lại câu nào. Bộ đếm tài khoản: 10.986 → 12.384 / 39.717.
- **Số đo:**
  - −14,0 LUFS, đỉnh −1,6 dBFS;
  - silencedetect −40 dB / 1,2 s: 0 đoạn;
  - stillcheck PASS (0 đoạn đơ);
  - textcheck PASS và motioncheck PASS ở cả 6 chương.
- **Review độc lập vòng 1:** 3 MUST-FIX + 12 nên sửa, đã sửa hết.
  1. ch3 1:45–1:53: nhãn "môi chất lạnh (gas)" lọt dải phụ đề, đồ thí nghiệm sót ở mép dưới → gôm cụm thí nghiệm trước khi zoom vào dàn lạnh.
  2. ch4 2:24–2:29: cụm "gas nóng / dốc / 40°C" vẽ trong phòng (sai vật lý) → chuyển ra ngoài trời cạnh máy nén.
  3. ch4 2:12: tag chương đè dàn lạnh, hero cắt nửa → bố cục khung đầu mới.
  - Nên sửa: khung đầu mỗi chương trống, mở đầu 0:00 yếu, nhãn bị cắt/lọt dải phụ đề (mát, phòng mát, máy nén, 40°C, ngăn đá), "3–4 nhiệt" hiện trễ, hình sót của câu trước ở ch5/ch6, cục tẩy hồng lệch màu, ô tóm tắt trống.
- **Review vòng 2:** 3/3 MUST-FIX PASS; 1 MUST-FIX mới ở ch1 0:20–0:24 ("40°C" lọt dải phụ đề khi zoom) → sửa. **Vòng 3:** PASS.
- **Chỗ yếu nhất:**
  - Máy bay teaser ở r5 vẽ chì mảnh, nhỏ khi xem trên điện thoại.
  - Dàn nóng trông hơi giống chồng hộp hơn là ống xoắn.
  - Đầu ch3 (b1) còn trống; vài lần hero lướt qua mép khung lúc camera chạy.
- **Sự cố quy trình:** hàng đợi export ban đầu tự khớp `pgrep` với chính nó và có lần hai export ch2 chạy cùng lúc làm hỏng file → đã dùng `flock` để export tuần tự, export lại ch2.
