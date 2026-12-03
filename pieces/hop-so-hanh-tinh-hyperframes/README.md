# Hộp số hành tinh (HyperFrames, không lồng tiếng)

48 s, 1080x1920. Một tầng minh hoạ: mặt trời 24, 3 hành tinh 18, vành 60 (24+2×18=60; (24+60)/3=28). Số liệu: `research.md`.
Máy khoan pin 2 tốc độ ~450 / ~1.500 vòng/phút (máy 20 V, nguồn trong research). Tốc độ động cơ ~20.000 v/ph chỉ là [E], không ghi lên hình.
`gear-time.js`: góc mặt trời và cần dẫn tích phân từ tốc độ; vành suy ra từ phương trình Willis; pha răng tính để luôn ăn khớp.
- 0–6 máy khoan bên ngoài → 6–12 cắt lớp (động cơ, 3 tầng, đầu kẹp) → 12–18 một tầng ghép lại từ các chi tiết
- 18–28 khoá vành: giảm tốc 3,5 (bộ đếm vòng) → 28–34 khoá cần dẫn: vành quay ngược −0,4 → 34–40 khoá 2 bộ phận: 1:1 → 40–48 máy khoan số 1 / số 2
Âm thanh `tools/audio.mjs`: mỗi vòng của mặt trời / cần dẫn / vành là một nốt (E5 / A3 / C#5) nên tỉ số nghe được;
tiếng "tích" mỗi răng mặt trời ăn khớp (không có khi liền khối vì không trượt tương đối); tiếng ù động cơ; nhạc nền 100 BPM.
Chuẩn hoá +6,5 dB + alimiter → −14,8 LUFS. Kiểm tra: check 0 lỗi, stillcheck PASS, không khoảng lặng > 1 s.
