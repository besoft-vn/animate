# Đồng hồ cơ chạy thế nào (HyperFrames, không lồng tiếng)

48 s, 1080x1920. Bộ máy cơ tiêu biểu 4 Hz như ETA 2824-2 (số liệu trong `research.md`).
Một đồng hồ chung `watch-time.js` (W(t) = thời gian của đồng hồ) điều khiển cả hình và tiếng:
- 0–5,5 s mặt đồng hồ (tốc độ thật, kim giây nhảy 8 lần/giây) → 5,5–11 mặt sau (quả văng, bánh lắc 4 Hz)
- 11–17 dây cót lên 4 vòng (bánh cóc kêu từng răng) → 17–25 bánh răng 84/12, 80/10, 75/10, 96/6 (thật rồi tua ×60)
- 25–35 bộ thoát chậm ×1/12, quanh mỗi xung chậm ×1/100 → 35–41 bánh lắc + dây tóc → 41–48 mặt đồng hồ, 691.200 nhịp/ngày
Âm thanh `tools/audio.mjs`: mỗi nhịp 3 tiếng "tích" kim loại (mở khoá, xung, rơi răng), tua nhanh thành nốt 480 Hz,
nhạc nền 120 BPM; không có lớp noise. Chuẩn hoá +10,5 dB + alimiter → −15,8 LUFS.
Kiểm tra: check 0 lỗi, stillcheck PASS, không khoảng lặng > 1 s.
