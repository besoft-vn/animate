# Ly hợp (côn) — xe số sàn (HyperFrames)

Video dọc 52 giây, không lời. Ly hợp ma sát khô một đĩa (Toyota Vios 1.5), dẫn động thuỷ lực.

- 0–5 s, bên ngoài: động cơ – vỏ ly hợp – hộp số, bàn đạp côn, xi lanh chính, đường dầu (xanh), xi lanh con.
- 5–14 s, cắt đôi: nửa trên là mặt cắt (gạch chéo), nửa dưới là hình ngoài. Nhãn: bánh đà, vỏ ly hợp, trục sơ cấp, bi tì, càng cắt. Tách rời (đĩa ma sát, đĩa ép, lò xo đĩa), rồi xoay ra mặt đĩa: tấm bố, lò xo giảm chấn, then hoa 21 răng. Lắp lại.
- 14–21 s, bước 1 "Đóng ly hợp": mô-men 141 N·m chạy bánh đà → đĩa ma sát → trục sơ cấp (chấm cam). Lò xo đĩa ép đĩa ép với lực kẹp ≈4 kN (mũi tên vàng).
- 21–30 s, bước 2 "Cắt ly hợp":
  - Đạp côn: dầu đi xi lanh chính → xi lanh con, càng cắt đẩy bi tì.
  - Bi tì ấn ngón lò xo đĩa về phía động cơ. Lò xo đĩa là đòn bẩy quanh điểm tựa, nên vành ngoài kéo đĩa ép lùi ra.
  - Khe hở vẽ phóng đại; thật chỉ ≈1,9 mm tổng.
  - Trục sơ cấp quay chậm dần về 0, bánh đà vẫn quay 700 vòng/phút.
- 30–38 s, bước 3 "Nửa côn":
  - Nhả từ từ, động cơ ≈1.150 vòng/phút. Đĩa trượt nóng đỏ ("ma sát → nóng"), lực kẹp tăng dần.
  - Hai số vòng quay gặp nhau ở 1.000 vòng/phút thì "BÁM CHẶT".
  - Âm thanh: hai nốt (động cơ và trục) phách vào nhau, rồi hoà làm một lúc bám.
- 38–48 s, kết ở tốc độ thật (chuỗi động cơ → ly hợp → hộp số → vi sai ≈4,31 [ước lượng] → bánh xe):
  - 38–40,6 s "Không có ly hợp?": nối cứng 700 vòng/phút với bánh xe đứng yên; xe giật tới rồi kim tụt về 0, "chết máy".
  - 40,6–44,6 s "Xe lăn bánh êm": số 1 (3,545 : 1), nhả côn, trượt rồi bám; xe 0 → ≈7 km/h, rồi tăng tốc tới ≈14 km/h (1.900 vòng/phút).
  - 44,6–48 s "Đổi số":
    - Cắt côn: khe "hở" mở, trục sơ cấp quay tự do.
    - Đổi số: bộ đồng tốc đưa trục về ≈1.020 vòng/phút, cặp bánh răng chuyển từ số 1 (11/39) sang số 2 (21/40 ≈ 1,904 : 1).
    - Nhả côn: động cơ bị kéo xuống bằng trục, rồi khoá cứng.
- 48–52 s, thẻ cuối: "Ly hợp: nối – cắt – nối êm · để xe lăn bánh, đổi số không chết máy".
- Các cảnh làm chậm 24 lần (huy hiệu "quay chậm"); phần kết có huy hiệu "tốc độ thật".
- Đồng hồ chung: `ly-time.js`.
- Âm thanh: `node tools/audio.mjs` → `audio-raw.wav`, rồi chuẩn hoá (volume 0,5 dB + alimiter) → `audio.wav`.
  - Nốt động cơ ở tần số 8·n/60 kèm hoạ âm, nhạc nền Rê thứ 96 BPM.
- Số liệu và nguồn: `research.md`. Các số ước lượng ghi "≈". Hành trình bi tì và khe hở được vẽ phóng đại.
- Bài Facebook: `facebook.md`.
