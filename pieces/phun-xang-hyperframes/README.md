# Mỗi lần xe máy phun bao nhiêu xăng? — bản HyperFrames (tiếp nối video động cơ 4 kỳ; không lồng tiếng)

Số liệu: `research.md` (Honda R&D Technical Review 2005 — PGM-FI Wave 125i; NHX110 service manual; honda.com.vn). Động cơ là cỗ máy của video động cơ (Wave 110: 50 × 55,6 mm...) + kim phun ở cổ hút, phun một lần mỗi chu trình (bắt đầu ở 640° — cuối kỳ xả, lên xu páp nạp đang đóng [E]); độ rộng xung 3 ms (không tải) → 9 ms (hết ga) [C]. Lượng xăng mỗi lần: không tải ~3 µL, 40 km/h ~5 µL, hết ga ~10 µL [C]; giọt nước 0,05 mL; hạt sương ~72 µm.
- `engine-time.js`: đồng hồ chung (PHI). `tools/audio.mjs`: chỉ âm có cao độ — tiếng nổ trầm theo từng kỳ nổ, tiếng "tích" của kim phun ở đầu và cuối mỗi xung, tiếng ù bơm xăng, nhạc nền Đô trưởng 92 BPM.
