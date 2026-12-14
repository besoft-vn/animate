# LOG — Vì sao bầu trời xanh mà hoàng hôn lại đỏ? (video dài, 14/12/2026)

- **Định dạng:** 16:9 1920×1080, 24 fps, sketchbook. 6 chương, tổng 4:53 (293,0 s).
- **Chương mục:** 0:00 Mở đầu · 0:37 Ai cũng nghĩ thế · 1:22 Ánh sáng bị hất văng · 2:30 Tím, mây và Mặt Trăng · 3:14 Lời giải · 4:12 Tóm lại
- **Giọng:** Tuan Khang, eleven_v3, 52 câu, 3.378 ký tự (780 âm tiết). Một lượt, không đọc lại câu nào. Bộ đếm tài khoản: 15.929 → 17.278 / 39.717 (dùng 1.349, còn 22.439).
- **Nghiên cứu:** bỏ ý "tím bị hấp thụ ở tầng cao" (sai: ô-dôn chỉ chặn tử ngoại); "Mặt Trăng gần như không có không khí"; "hơn một nghìn lần"; Rayleigh đọc "Rây-li".
- **Số đo (bản giao):**
  - −14,0 LUFS, đỉnh −1,5 dBFS;
  - silencedetect −40 dB / 1,2 s: 0 đoạn;
  - stillcheck PASS (0 đoạn đơ);
  - textcheck PASS và motioncheck PASS ở cả 6 chương.
- **Sự cố props dùng chung:** `handLetter` của kit GHI ĐÈ `globalAlpha`, nên `label/labelAt/chTag` trong `alphaDo` không mờ (tag chương không bao giờ tắt). Đã sửa trong `shared/props.js` (truyền `a: ctx.globalAlpha`). Nên sửa luôn ở kit/khuôn cho video sau.
- **Contact sheet:** `fps=1/3` của ffmpeg lấy khung lệch ~1,5 s so với mốc in trên ô → dùng `select='not(mod(n\,72))'` (vòng 2–3).
- **Review độc lập vòng 1:** 7 MUST-FIX (không sai khoa học), đã sửa hết. Gốc chung: camera lia/zoom cắt chữ/vật ở mép.
  1. ch4: "giọt" hở chữ sau "ọ" (handLetter vẽ từng ký tự) → ch4 vẽ mỗi từ một lệnh.
  2. ch4 2:48–3:03: thẻ ② cắt mép trái, ô "xanh da trời" lọt dải phụ đề.
  3. ch3 1:33–1:40: "trắng = mọi màu" cắt mép phải, lăng kính cắt mép trên.
  4. ch1 0:30–0:36: ba ảnh treo cắt mép trên.
  5. Nối ch1→ch2: trang trơn → bong bóng nghĩ có sẵn từ khung đầu.
  6. ch5 4:06: mũ Bé (Sao Hỏa) lọt dải phụ đề, quầng lam cắt đáy.
  7. Lia cắt mây/khung biển (ch2), hộp sóng và chùm tán xạ (ch3), thẻ ló mép (ch4).
  - Nên sửa đã làm: 10 s cuối nửa phải trống (ch6 thu hình sang trái trước 4:42), Mặt Trăng ch1 thêm chuyển động, thẻ ① ch4 lên sớm, "Rayleigh" viết nhanh, vòng chuyển Sao Hỏa, nhãn "lam đi thẳng".
- **Review vòng 2:** 7/7 PASS; 1 MUST-FIX mới: camera tới trễ sau nét vẽ → thẻ lọt dải phụ đề ~0,5 s (ch4 2:47, 3:00, 3:06; ch3 2:09). Đã sửa (vẽ sau khi camera đứng, mờ cụm trước khi lia).
- **Review vòng 3:** tất cả PASS, không MUST-FIX mới.
- **Chỗ yếu nhất (còn lại):**
  - ch4 (2:30–3:14) camera lia nhiều giữa các thẻ; lúc lia, mép thẻ/kính lúp thoáng bị cắt < 0,5 s.
  - 2:09.1–2:09.5 cạnh thẻ Rayleigh (chưa có chữ) chạm dải phụ đề ~0,4 s.
  - Đoạn thu khung lớn thành thẻ ở ch1 (0:18) và chuyển thẻ → hình mở đầu ở ch6 (4:28) chồng hai lớp ~0,5 s.
  - Hộp quà ch5 đặt trên doi cát, không ở góc phải dưới như ch1.
