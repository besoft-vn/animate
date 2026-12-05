# Hệ thống đánh lửa (HyperFrames)

Video dọc 48 giây, không lời. Mặt cắt một xi lanh Toyota 1NZ-FE (dùng lại từ "Cơ cấu phân phối khí"), đánh lửa trực tiếp: mỗi bugi một bô bin có IC đánh lửa.

- Ngoài → mở: ắc quy, ECU, bô bin, bugi, cảm biến trục khuỷu.
- Bước 1, nạp từ trường: dòng 12 V qua cuộn sơ cấp, có đồ thị dòng sơ cấp.
- Bước 2, ngắt dòng: từ trường sụp, cuộn thứ cấp vọt lên ~30 kV, xung chạy xuống bugi.
- Bước 3, tia lửa qua khe bugi ~1 mm (vẽ phóng to); lửa bắt đầu từ khe rồi lan ra.
- Cảm biến trục khuỷu: vòng răng 36−2 và tín hiệu gửi về ECU, chỗ khuyết răng là mốc.
- Góc đánh lửa sớm: 800 → 6.000 vòng/phút, góc từ 10° lên ~32° trước ĐCT.
- Tốc độ thật 3.000 vòng/phút: 25 tia lửa mỗi giây mỗi xi lanh, 100 cho 4 xi lanh.
- Đồng hồ chung: `dan-time.js`. Âm thanh: `node tools/audio.mjs` rồi chuẩn hoá (−14,5 LUFS).
- Số liệu và nguồn: `research.md`. Bài Facebook: `facebook.md`.
