# Động cơ đốt trong — bản HyperFrames (không lồng tiếng, chỉ hiệu ứng âm thanh)

Bản so sánh với `pieces/dong-co-dot-trong` (skill Animate, crosshatch, giọng Tuan Khang). Cùng một cỗ máy (Honda Wave 110: 50 × 55,6 mm, l/r 3,5, SOHC + 2 cò mổ, thời điểm xu páp thật, đánh lửa 10° trước ĐCT, áp suất đỉnh ~14° sau ĐCT), vẽ bằng SVG vector kiểu kỹ thuật hiện đại; GSAP timeline của HyperFrames điều khiển thời gian, `render(t)` vẽ lại khung hình.

- `engine-time.js`: đồng hồ chung PHI(t) (góc chu trình), dùng cho cả hình và âm thanh.
- `tools/sfx.mjs`: tổng hợp hiệu ứng âm thanh từ chính đồng hồ đó (mỗi lần cháy = một tiếng nổ; tốc độ thật 3.000 vòng/phút = tiếng máy 25 nhịp/giây; bugi = tiếng tách; xu páp đóng = tiếng click; xả = tiếng xì).
- Dựng lại: `npm i gsap@3.13.0` → `node tools/sfx.mjs` → chuẩn hoá âm (xem LOG) → `npx hyperframes@0.10.9 check` → `npx hyperframes@0.10.9 render --output renders/final.mp4`.
