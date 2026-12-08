# Truyền lực chính và vi sai — HyperFrames

Video dọc 57 giây, không lời. Toyota Vios 1.5 MT, cầu trước: truyền lực chính và vi sai nằm trong vỏ hộp số. Video nối tiếp `../hop-so-tay-hyperframes/`.

- 0–6,4 s, câu hỏi (tốc độ thật): nhìn từ trên, xe vào cua 90° bán kính 10 m (xe ở làn phải/ngoài, nhãn bám đầu vệt bánh) ở 20 km/h (2,83 s). Vệt bánh trong (xanh ngọc) và bánh ngoài (xanh dương nhạt) đếm 14,6 m / 16,9 m; "bánh ngoài lăn xa hơn 2,3 m".
- 6,4–14,4 s, BƯỚC 1 "Truyền lực chính" (quay chậm 1/90): nhìn dọc bán trục từ bên phải xe. Bánh răng chủ động 16 răng (ngược chiều kim đồng hồ, trục thứ cấp thấy đầu trục ở tâm, chấm cam xoáy ra từ moay-ơ) ăn với vành răng 69 răng (theo chiều kim đồng hồ). Bảng: ≈3.794 → 880 vòng/phút, ≈4,31 : 1 (chữ trắng). Nhãn 114 N·m vào / ≈492 N·m ra, mũi tên lực vàng ở chỗ ăn khớp. Bên dưới: xe đi thẳng, cùng nhịp quay chậm.
- 14,4–22 s, BƯỚC 2 "Bên trong bộ vi sai": hình cắt phẳng nhìn từ sau xe, vẽ trong hệ quy chiếu của vỏ: trục vi sai đứng, 2 hành tinh trên/dưới, 2 bánh răng bán trục trái/phải (bán trục cắm then hoa), tất cả đỉnh côn ở tâm (35,5° / 54,5°). Vỏ quay thể hiện bằng mũi tên vòng quanh vành răng + chấm cam. Camera đẩy/lùi chậm một chiều mỗi bước.
- 22–28,5 s, BƯỚC 3 "Đi thẳng": 176 + 176 = 2 × 176 (bánh trái/phải); răng hành tinh đứng yên so với trục; chấm cam chia đều 2 bán trục. Hình nhỏ: xe đi thẳng.
- 28,5–35,5 s, BƯỚC 4 "Vào cua": 163 + 189 = 2 × 176 (bánh trong −7% / ngoài +7%); hành tinh tự quay ≈18 vòng/phút (tốc độ thật so với vỏ), mũi tên cong trên cả 2 hành tinh; bánh trong lùi, bánh ngoài tiến so với vỏ. "chênh ≈26 vòng/phút → hành tinh tự quay ≈18 vòng/phút".
- 35,5–40 s, SO SÁNH "Không có vi sai?": bộ bánh răng biến mất, còn một trục liền màu trung tính gắn thẳng vành răng, vạch trắng xoắn dần rồi bật lại (xoắn trục); 176 / 176, lết lốp ≈1,15 m; vệt lết đỏ ở hình nhỏ.
- 40–46,3 s, NHƯỢC ĐIỂM "Một bánh trên băng": vỏ 131, trái 0 (bám đường), phải 262 (trên băng); bán trục trái không có chấm cam, chỉ mũi tên mô men vàng "≈52 N·m"; hành tinh quay nhanh ≈183 vòng/phút (= 1,4 × 131, suy từ động học) vẽ bằng vệt mờ + mũi tên cong; bánh răng bán trục trái lùi, phải tiến so với vỏ; khắc phục: LSD · kiểm soát lực kéo.
- 46,3–51,8 s, KẾT QUẢ "Vào cua êm, lốp không bị lết": chuỗi Động cơ → Ly hợp → Hộp số ↴ Truyền lực chính → Vi sai → Bánh xe sáng lần lượt; xe nhìn xuyên chạy qua cua (khung hình xoay đều 0,6 × tốc độ quay xe), "Vi sai · 163 ↔ 189 vòng/phút".
- 51,8–57 s, thẻ cuối: "Vi sai: chia lực, / cho hai bánh quay khác nhau" (cùng cỡ), "vào cua êm, lốp không bị lết · lực máy tới cả hai bánh"; Có vi sai 163 / 189, lết 0 m · Trục liền 176 / 176, lết ≈1,15 m.
- Chiều quay (theo research.md §3): bánh xe, vành răng, vỏ quay "tiến" (mặt gần người xem đi lên khi nhìn từ sau); bánh răng chủ động ngược chiều; khi vào cua trái/khi bánh trái đứng yên, 2 hành tinh quay cùng chiều nhìn từ đầu ngoài của mỗi chiếc (ω = +w theo trục hướng ra), tức ngược chiều nhau trong một khung nhìn cố định.
- Màu: kim loại trung tính; cam chỉ cho chấm dòng công suất và mũi tên chuỗi truyền; vàng = lực/mô men (cả nhãn 114 / ≈492 / ≈52 N·m); đường côn chia và chú thích màu xám trắng; xanh ngọc = bánh trái/trong, xanh dương nhạt `#8ec5ff` = bánh phải/ngoài; đỏ = lết lốp. Tên bánh: "trong/ngoài" khi vào cua, "trái/phải" khi đi thẳng.
- Chính tả: "Ly hợp" (thống nhất với các video trước, theo review 1).
- Đồng hồ chung: `vs-time.js` (tốc độ vỏ, 2 bánh, hành tinh, bánh răng chủ động, hệ số quay chậm, góc tích phân, quãng đường, góc quay xe).
- Âm thanh: `node tools/audio.mjs` → `audio-raw.wav`, rồi `ffmpeg -i audio-raw.wav -af "volume=-1.8dB,alimiter=limit=0.89" audio.wav` (≈ −14,1 LUFS). Chỉ âm có cao độ: động cơ 8·n/60, ăn khớp truyền lực chính 16·n/60 (1.012 Hz ở 100 km/h, 202 Hz ở 20 km/h, 151 Hz cảnh băng), tiếng tích 3 Hz theo răng hành tinh, rít 1,9 kHz có rung 6 Hz khi trục liền, nhạc nền Rê thứ 96 BPM.
- Số liệu: `research.md`. i0 = 4,312 [V Yaris NCP91, E cho Vios] nên ghi "≈4,31", "≈3.794", "≈492", "≈3.092". Số răng 16/69, 10/14 chỉ để vẽ.
- Bài Facebook: `facebook.md`.

- Chuyển cảnh: chỉ hình vẽ hoà tan 0,3 s; tiêu đề, bảng số, nhãn cắt gọn đúng nhịp (không còn số trung gian).
