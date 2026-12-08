# Phanh dầu và ABS — HyperFrames

Video dọc 56,5 giây, không lời. Toyota Vios 1.5 E: đĩa thông gió phía trước, trống phía sau, ABS/EBD. Video nối tiếp `../vi-sai-hyperframes/`.

- 0–6 s, câu hỏi (tốc độ thật): nhìn ngang, Vios chạy 100 km/h, phanh gấp lúc 2,4 s, đầu xe chúi xuống, dừng sau ≈44 m, cách xe đỗ phía trước ≈1 m. Hình tròn phóng to bàn chân đạp bàn đạp. Bảng số: tốc độ · vòng/phút bánh · lực chân. Phụ đề: "một bàn chân dừng ≈1,2 tấn, thế nào?"
- 6–13 s, BƯỚC 1 "Bàn đạp → xi lanh chính" (quay chậm 1/20): đòn bẩy bàn đạp ×4, bộ trợ lực chân không ≈×3, xi lanh chính tandem có 2 pít tông và 2 cửa ra (2 mạch). Bảng số: ≈200 N → ≈800 N → ≈2 400 N, mũi tên lực màu vàng.
- 13–17,5 s, BƯỚC 2 "Pascal: áp suất như nhau": nhìn từ trên, ống dầu chia chéo (mạch X, "thường"), 4 đồng hồ ở 4 bánh cùng chỉ một số. p = F / S = ≈2 400 N : ≈3,88 cm² ≈ 62 bar.
- 17,5–22,5 s, BƯỚC 3 "Đòn bẩy chất lỏng": xi lanh Ø ≈22 mm và Ø ≈54 mm vẽ đúng tỉ lệ. Lực ×≈5,9, hành trình ÷≈5,9; hành trình vẽ phóng ×10. Thể tích vào = ra.
- 22,5–28,5 s, BƯỚC 4 "Má phanh kẹp đĩa": mặt cắt càng phanh nổi. Pít tông đẩy má trong trước, sau đó thân càng trượt kéo má ngoài vào; khe hở vẽ phóng thành 8 px. Bên dưới: mặt đĩa thông gió với vầng nóng đỏ-cam (biểu thị nhiệt độ, chú thích "≈+70 °C", không phải dòng công suất) và cung mô men màu vàng.
- 28,5–31 s, BƯỚC 4 "Phía sau: trống phanh": 2 guốc bung ra áp vào trống Ø ≈200 mm. Ghi chú: EBD chia lực phanh trước – sau.
- 31–38 s, PHANH GẤP "Không ABS: bó cứng" (tốc độ thật): nhìn từ trên, có xe đứng chắn phía trước. Bánh khoá cứng (viền đỏ, vệt lốp). Người lái đánh lái 9° nhưng xe vẫn đi thẳng và đâm vào xe phía trước ở ≈58 km/h. Biểu đồ bám–trượt: điểm làm việc nhảy lên 100 %, độ bám ngang về 0. Sau va chạm, xe "ma" chạy lặp theo đường người lái muốn đi (nét đứt trắng) và camera đẩy chậm vào.
- 38–46 s, CHỐNG BÓ CỨNG "ABS: nhả – nhấp" (quay chậm 1/20, mỗi chu kỳ 15 lần/giây kéo thành 1,33 s):
  - Bộ chấp hành: van giữ áp, van giảm áp, bình tích áp, bơm, ECU.
  - Cảm biến tốc độ bánh và vành răng 48 răng.
  - Đồ thị cuộn: tốc độ bánh so với tốc độ xe, và áp suất theo pha. Pha Giữ áp màu xám nhạt, Giảm áp xanh ngọc, Tăng áp xanh bạc hà.
  - Trượt 10–20 %.
- 46–51,5 s, KẾT QUẢ "Vừa phanh vừa lái" (tốc độ thật): cùng tình huống nhưng có ABS. Bánh vẫn lăn, xe chuyển làn 3,5 m tránh vật cản và dừng sau ≈44 m. Bàn đạp rung 15 Hz, vô lăng là "nhân vật chính". Chuỗi sáng lần lượt: Động cơ → Ly hợp → Hộp số ↴ Vi sai → Bánh xe ← Phanh + ABS (xanh dương).
- 51,5–56,5 s, thẻ cuối: "Phanh dầu: lực chân nhỏ / thành lực kẹp lớn". "≈200 N ở chân → ≈14 200 N mỗi má (×≈71)". So sánh Có ABS (vẫn lăn, trượt 10–20 %, vẫn lái được, ≈44 m, thử thật Vios 43,1 m) với Không ABS (bó cứng, 100 %, mất lái, ≈52 m, minh hoạ). Hai xe nhỏ chạy lặp.
- Màu:
  - Dầu và áp suất màu xanh dương: càng sáng và đậm khi áp suất càng cao (0 → 62 bar), luôn có số bar đi kèm.
  - Vàng là lực và mô men.
  - Cam chỉ dùng cho chuỗi truyền.
  - Đỏ là cảnh báo (bó cứng, mất lái, va chạm); riêng vầng đỏ-cam trên đĩa là nhiệt.
  - Pha ABS dùng xám nhạt, xanh ngọc, xanh bạc hà.
  - Kim loại để màu trung tính.
- Chuyển cảnh: chỉ hình vẽ hoà tan 0,15 s. Tiêu đề, bảng số và nhãn cắt gọn đúng mốc cảnh. Mỗi cảnh có camera đẩy chậm theo một chiều, không rung.
- Đồng hồ chung `pa-time.js` gồm:
  - mốc cảnh;
  - tốc độ xe và áp suất mạch;
  - mô hình ABS (pha, trượt);
  - đường chuyển làn và góc đánh lái;
  - quãng đường, góc quay bánh tích phân.

  Va chạm tính ra ở t ≈ 34,2 s.
- Âm thanh: chạy `node tools/audio.mjs` để ra `audio-raw.wav`, rồi `ffmpeg -i audio-raw.wav -af "volume=5.8dB,alimiter=limit=0.89:level=false" audio.wav` (≈ −14,9 LUFS). Chỉ dùng âm có cao độ:
  - tiếng lốp lăn 10·n/60 Hz;
  - tông áp suất 110 + 2p Hz;
  - tiếng má cọ 147 Hz × n/880;
  - rít bó cứng 1,9 kHz, rung 6 Hz;
  - va chạm 70 Hz;
  - tiếng tích ABS theo nhịp 15 Hz (thân 110 Hz + click 1,6 kHz);
  - tiếng bơm 262 Hz;
  - click van mỗi lần đổi pha ở cảnh quay chậm;
  - nhạc nền La thứ 92 BPM.
- Số liệu lấy từ `research.md`. Giá trị [E] ghi "≈". Quãng phanh không ABS ≈52 m ghi "minh hoạ".
- Bài Facebook: `facebook.md`.
