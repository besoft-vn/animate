# Cần gạt mưa ô tô hoạt động thế nào? — HyperFrames

Video dọc 1080×1920, 57 giây, không lời, chỉ chữ tiếng Việt. Xe tham chiếu: Toyota Vios (2013+), lưỡi 24" + 14", kiểu tandem (hai cần cùng chiều). Không ghi tên xe trên hình; kích thước lưỡi chỉ dùng để vẽ đúng tỉ lệ (0,705 px/mm).

## Cảnh
- 0–5 s, mở đầu (tốc độ thật): nhìn từ ghế lái, mưa trên kính, cảnh đường mờ. Một xung điện → cần gạt quét 1 lần (≈1,5 s, mức chậm), vùng đã gạt hiện rõ đường và xe phía trước; giọt mưa đọng lại dần. "GẠT MƯA / Cần gạt mưa / biến quay tròn thành quét qua lại".
- 5–14 s, dưới nắp ca-pô (quay chậm): mô-tơ (cửa sổ cắt thấy rô-to), trục vít một mối, bánh vít 60 răng (≈ 60 : 1), tay quay trên trục bánh vít, thanh nối tới đòn của trục cần gạt phụ, thanh nối thứ hai nối hai trục (hình bình hành → hai cần cùng góc). Bảng đo đếm vòng trục vít / vòng bánh vít. Tay quay quay đúng 2 vòng tròn, cần gạt lắc 2 lượt đi–về ≈90°.
- 14–24 s, điều khiển (tốc độ thật): Chậm ≈40 lần/phút → Nhanh ≈60 lần/phút → tắt giữa lúc cần đang ở trên → cam giữ điện, cần về vị trí nghỉ rồi dừng (phanh động) → Ngắt quãng: rơ le cấp 1 xung, cam lo phần còn lại. Hình phụ trên táp-lô: cần công tắc (4 nấc, không chữ) và bánh vít có rãnh đồng với khe hở tại vị trí nghỉ, tiếp điểm sáng cam khi có điện.
- 24–28 s, lưỡi gạt nhìn ngang (quay chậm): cần hạ xuống, lò xo kéo, thanh thép lò xo uốn sẵn được ép thẳng theo kính; mũi tên vàng: lực ở đầu nối và lực chia đều dọc lưỡi (≈ 15–20 N/m). Phía dưới: nhìn từ trên, cần 24" quét chậm.
- 28–34 s, mặt cắt môi gạt (quay chậm ×5 của mức nhanh): kính chạy dưới lưỡi, môi gạt kéo lệch ≈45°, lật qua cổ mềm ở mỗi lần đảo chiều, đẩy gờ nước phía trước, để lại màng ≈2,3 µm. 31,8 s: lưỡi mòn, chai cứng (lật ít, mép tròn, vết nứt) → vệt nước; hình nhìn từ trên hiện các vệt cung.
- 34–42 s, kết quả (tốc độ thật, ban đêm, mưa to): không gạt → gần như không thấy gì; 37,3 s bật nhanh → thấy người đi bộ cầm ô ở vạch qua đường, xe phanh (≈2 m/s²) dừng kịp. "Nhìn rõ trong mưa / lái xe an toàn hơn".
- 42–53 s, ưu điểm Mita MS2 (xanh ngọc = silicone): 1 Nước vón giọt (so sánh góc tiếp xúc trên kính thường và kính có lớp silicone; chú thích "lớp chống bám nước hình thành sau nhiều lần gạt"), 2 Bền hơn cao su ≈ 2 lần ("mức điển hình, theo nhà sản xuất"), 3 Chịu nóng, lạnh (nhiệt kế, không số), 4 Gạt êm ("hiệu quả tuỳ điều kiện sử dụng"). Dưới: lưỡi silicone quét, giọt vón tròn lăn đi trên vùng đã gạt.
- 53–57 s, thẻ cuối: "Cần gạt mưa: / quay tròn → quét sạch", "giữ tầm nhìn rõ khi trời mưa", cơ cấu bốn khâu thật đang chạy, xe trong mưa; "Vạn vật vận hành như thế nào" ở dòng riêng.

## Kỹ thuật
- Đồng hồ chung `gm-time.js`: cơ cấu tay quay – thanh lắc (a 55, c 247, b 80, đế 240; Grashof; góc lắc 90,1°), vị trí nghỉ = một điểm chết. Góc cần gạt tính từ góc tay quay bằng lời giải hình học (không nội suy sin). Mô-tơ được mô phỏng: công tắc đặt tốc độ, khi tắt thì tiếp điểm cam giữ điện (tốc độ chậm) tới góc nghỉ rồi dừng hẳn. Mỗi cảnh có tay quay riêng (A–F) để chuyển cảnh không giật.
- `render(t)` vẽ lại toàn bộ SVG; nhìn từ ghế lái dùng 1 lớp cảnh mờ (feGaussianBlur) + 60 lát quạt rõ nét theo thời điểm lưỡi đi qua gần nhất (mờ lại theo hằng số thời gian); giọt mưa bị xoá khi lưỡi quét qua sau lúc giọt hình thành. Không Math.random (hash tất định).
- Âm thanh `node tools/audio.mjs` → `audio-raw.wav` → `volume=1.4dB,alimiter=limit=0.891` → `audio.wav` (−14,9 LUFS, đỉnh −1,0 dBFS). Chỉ âm có cao độ: tiếng mô-tơ 12 × vòng rô-to/s (≈480 Hz chậm, ≈720 Hz nhanh), tiếng lướt lưỡi theo tốc độ cần, "tích" khi đảo chiều/lật môi, "tách" khi cam ngắt và mô-tơ dừng, tiếng nấc công tắc, rơ le, giọt mưa = nốt ngũ cung ngắn 1,2–3,5 kHz; nhạc nền Rê trưởng 84 BPM.
- Số liệu: `research.md`. Trên hình: ≈ 60 : 1, ≈ 60 răng, ≈ 90°, ≈ 40 / ≈ 60 lần/phút [E] (ghi ≈), FMVSS 104 nhanh ≥ 45 lần/phút [V], ≈ 15–20 N/m [E], ≈ 45° [E], ≈ 2,3 µm [V], ≈ 2 lần [E/nhà sản xuất].
- Dừng lại ngắn hơn thực tế: chế độ ngắt quãng chỉ nghỉ ≈0,9 s (thực tế 2–10 s); cả hai cần quét 90° (nghiên cứu gợi ý cần phụ ≈85°) để giữ hình bình hành đúng động học.
- Bài Facebook: `facebook.md`.
