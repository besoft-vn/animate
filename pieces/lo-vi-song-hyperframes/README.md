# Lò vi sóng làm nóng thức ăn ra sao — bản HyperFrames (không lồng tiếng: nhạc nền + hiệu ứng âm thanh)

Số liệu: `pieces/lo-vi-song/research.md` (FDA, Wikipedia, schoolphysics, ĐH Kiel). Trong khoang lò mọi hình vẽ cùng một tỉ lệ (20 px/cm): bước sóng 12,2 cm, điểm nóng cách nửa bước sóng (~6 cm), vi sóng vào sâu ~1 cm, lõi nóng nhờ dẫn nhiệt; phân tử nước H–O–H 104,5°, đầu + (phía H) quay theo chiều điện trường (hình chậm lại hàng tỷ lần); lưới cửa có lỗ nhỏ hơn nhiều so với bước sóng.
- `mw-time.js`: mốc thời gian chung. `tools/audio.mjs`: nhạc nền Đô trưởng 90 BPM + hiệu ứng (bấm phím, tiếng ù biến áp + quạt, vi sóng phát, tiếng tích tắc tăng theo nhiệt độ, sôi lăn tăn, 3 tiếng bíp kết thúc).
- Dựng lại: `npm i gsap@3.13.0` → `node tools/audio.mjs` → chuẩn hoá (volume + alimiter) → `npx hyperframes@0.10.9 check` → `npx hyperframes@0.10.9 render --output renders/final.mp4`.
