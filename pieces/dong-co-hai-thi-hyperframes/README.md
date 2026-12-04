# Động cơ hai thì (HyperFrames, không lồng tiếng)

48 s, 1080x1920. Nối tiếp video động cơ 4 thì. Mẫu: xe 2 thì 120 cc kiểu Suzuki Sport/RGV 120 (56 × 49 mm, 120,7 cc [V]); l/r 4,
góc mở cửa (xả 90°–270°, quét 117°–243° sau ĐCT) và đánh lửa 18° trước ĐCT là giá trị minh hoạ [E]/[C] — ghi "giá trị minh hoạ" trên hình. Nguồn: `research.md`.
- `eng.js` số liệu dùng chung; `engine-time.js` góc trục khuỷu PHI(t): tốc độ thật 7.500 v/ph (công suất cực đại 13 PS) ở đầu/cuối, chậm lại khi giải thích.
- Piston chính là van: độ mở cửa xả/quét tính từ vị trí đỉnh piston; hạt khí chạy theo lưu lượng tích phân qua từng cửa.
- 0–6 bên ngoài (bô bầu, chế hoà khí) → 6–12 cắt lớp → 12–22,5 thì 1 (nén + hút vào các-te) → đánh lửa → 22,5–33 thì 2 (nổ, xả, quét vòng)
  → 33–39 vòng thời điểm quanh trục khuỷu → 39–48 tốc độ thật, 125 lần nổ/giây.
Âm thanh `tools/audio.mjs`: tốc độ thật = chuỗi hài trên tần số nổ (vòng/giây); chậm lại = "tách" bugi + "bùm" trầm, tiếng rơi khi mở cửa xả,
tiếng lên khi mở cửa quét, tick lưỡi gà; nhạc nền. Chuẩn hoá +6,5 dB + alimiter → −15,7 LUFS. check 0 lỗi, stillcheck PASS, không lặng > 1 s.
