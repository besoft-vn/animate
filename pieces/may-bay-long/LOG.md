# LOG — Máy bay nặng hàng trăm tấn sao bay được? (video dài, 10/12/2026)

- **Định dạng:** 16:9 1920×1080, 24 fps, sketchbook. 6 chương, tổng 4:43 (283,5 s).
- **Chương mục:** 0:00 Mở đầu · 0:32 Ai cũng nghĩ thế · 1:22 Cánh hất gió xuống · 2:14 Bí mật áp suất · 3:09 Lời giải · 4:09 Tóm lại
- **Giọng:** Tuan Khang, eleven_v3, 54 câu, 3.494 ký tự (794 âm tiết). Một lượt, không đọc lại câu nào. Bộ đếm tài khoản: 12.384 → 13.782 / 39.717 (còn 25.935).
- **Số đo:**
  - −14,0 LUFS, đỉnh −1,7 dBFS;
  - silencedetect −40 dB / 1,2 s: 0 đoạn;
  - stillcheck PASS (0 đoạn đơ);
  - textcheck PASS và motioncheck PASS ở cả 6 chương.
- **Sự cố props dùng chung:** `planeSide`/`planePt` (lấy từ short may-bay) xoay ngược dấu — `rot` dương làm mũi CHÚI xuống. Agent ch5 phát hiện; đã sửa trong `shared/props.js` (+rot = ngóc mũi), export lại ch1, ch6, thumbnail.
- **Review độc lập vòng 1:** 10 MUST-FIX, đã sửa hết. Gốc chung: camera lia/zoom mà cảnh trước vẫn còn trong khung → chữ/vật bị cắt mép hoặc lọt dải phụ đề.
  1. ch1 0:27–0:31: bố cục mở đầu bị cắt, panel sách lọt dải phụ đề → mờ sách/thẻ, khung h6 rộng hơn.
  2. ch2 1:12–1:16: mũi tên lực đẩy, máy bay, thẻ "Vật lí" sót trên ống gió → mờ khi vào ống gió.
  3. ch3 1:42–1:54: ô tô sót ở mép trái → mờ cụm bàn tay khi sang cánh.
  4. ch3 1:57–2:12: mớ vật cũ bị cắt, "Newton 3" cắt mép → máy bay nhỏ/lớn sạch, rồi MỘT mặt cắt cánh lớn với "?".
  5–9. ch4 2:21–3:07: "áp suất", panel "hất gió", "chênh áp suất", "≈ 680 kg", "~15 độ", "×2 →" bị cắt mép/lọt dải phụ đề → mờ từng cụm khi camera rời đi (lớp offscreen), khung thất tốc sạch.
  10. ch6 4:09–4:22: 3 ô tóm tắt bị cắt hai mép → bố cục thấy đủ 3 ô, camera chỉ thở.
  - Nên sửa đã làm: bút chì vàng → nâu; "gần 300 km/h" đè lúp cánh tà; mặt cắt cánh cạnh máy bay lộn ngược giờ lộn ngược theo; "đúng góc →" chỉ vào quả tạ "trăm tấn"; màu tay bớt giống đất nung; gió hất xuống ở r6 dày hơn.
- **Review vòng 2:** 10/10 MUST-FIX PASS, không có MUST-FIX mới.
- **Chỗ yếu nhất (còn lại, mức "nên sửa"):**
  - 2:37: khung gần trống ~0,6 s khi camera lia, đúng lúc lời hỏi "Hất gió xuống, hay chênh áp suất?".
  - 3:03: đầu dòng khí xanh chạm chữ "độ" trong "~15 độ".
  - 4:33–4:38: máy bay và Gió còn lan sang nửa phải; nửa phải chỉ trống từ 4:38 (~5,5 s cho end screen).
  - Gió hất xuống ở v10 (lộn ngược) uốn còn nhẹ; vài cảnh lùi ra cả trang khá đông.
- **Số liệu tự tính (ghi rõ trong research):** "gần sáu nghìn xe máy" (575 t ÷ ~100 kg/xe), "gần bảy trăm ký mỗi m²" (575 t ÷ 845 m²).
