# Vì sao xe đầu kéo bị gập? — HyperFrames

Video dọc 1080×1920, **74,0 giây**, không lời: chữ tiếng Việt, nhạc nền và hiệu ứng âm. Kênh "Vạn vật vận hành như thế nào".
Theo HYPERFRAMES.md §1b (một cảnh một ý; ngoài → bộ phận chính → từng bước → so sánh → ngoài) và §2 (chữ trong x 120–888, y 288–1248; vật chính trên y 1500).
Xe tham chiếu (research.md §0): đầu kéo 6×4 + sơ mi rơ moóc 3 trục khung xương, **rỗng**, kích thước thật, hình chung chung, không logo.

## Các cảnh
Màu: nước / đường ướt **xanh dương** · sức bám **vàng** · lực, nguy hiểm, bánh bó cứng **đỏ** · cách đúng **xanh lá** · rơ moóc xám.

| # | Thời gian | Tiêu đề / dòng phụ | Số chính | Hình | Thẻ |
|---|---|---|---|---|---|
| 1 | 0–8 s | Câu hỏi "Vì sao xe đầu kéo bị gập?" (0–1,9 s) → Đổ dốc trời mưa / Thùng rỗng, mặt đường ướt | 60 km/h | Nhìn ngang, camera ×1,4, dốc 3°, mưa, cột đèn và hộ lan trôi qua, bánh nhoè, nước bắn. Nhãn: thùng rỗng | tốc độ thật |
| 2 | 8–16 s | Cầu sau đầu kéo / Thùng rỗng: cầu sau đè rất nhẹ | ≈ 6 t: hai mũi tên riêng, trắng ≈ 6 t và xám "đầy 18 t" dài gấp 3, giữ ≥ 3,6 s | Zoom ×3 vào cụm 2 cầu chủ động + mâm/chốt kéo, phần khác mờ. Nhãn: chốt kéo, cầu chủ động | tốc độ thật → chậm lại ×4 |
| 3 | 16–25 s | Phanh khí xả hãm / Phanh khí xả: chỉ hãm cầu sau | hai thanh "lực hãm ≈ sức bám" (không số kN) | Mũi tên mô-men hãm đỏ trên bánh cầu sau; 20,0–20,7 s bánh dừng quay khi đường vẫn trôi → viền đỏ, vệt nước. Nhãn: bánh bó cứng | chậm lại ×4 |
| 4 | 25–34 s | Thùng đẩy chốt kéo / Bánh trượt nên mất bám ngang | ≈ 1 giây (để kịp nhả phanh, thẻ "minh hoạ") | Từ trên xuống, theo chốt kéo: mũi tên đỏ "lực đẩy", lốp cầu sau đỏ (bó cứng) để lại vệt; đồng hồ góc gập (0° hướng lên, kim quay sang trái như đầu kéo) 0 → 5° | chậm lại · minh hoạ |
| 5 | 34–43 s | Đầu kéo bị xoay / Qua ≈ 25° thì gần như hết cứu | ≈ 25° | Đầu kéo xoay quanh chốt (hình quạt góc gập), kim qua vạch 25° (38,3 s, vạch nháy sáng) tới 60° | chậm lại · minh hoạ |
| 6 | 43–52 s | Gập 90 độ / Đầu kéo quay ngang, chắn hai làn | ≈ 2 làn (hai làn tô đỏ) | 45,4 s chạm 90° (cạch), đầu kéo nằm ngang hai làn, thùng vẫn đẩy, xe con làn ngược chiều phanh gấp dừng trước. Nhãn: thùng vẫn đẩy | chậm lại · minh hoạ |
| 7 | 52–62 s | Giữ phanh hay nhả? / Nhả phanh để bánh lăn và bám lại | 90° vs 0° (giữ 4,8 s) | Hai khung cùng lúc: ✗ giữ phanh → gập 90°; khung 395×840 px; ✓ nhả phanh ở τ 1,2 s (≈ 4°, ≈ 54,4 s, tiếng xì) → lốp xanh lăn lại, xe thẳng về 0° | minh hoạ |
| 8 | 62–74 s | Phòng từ trước / Đường ướt: tắt phanh khí xả → thẻ kết | 60 → 40 km/h | Nhìn ngang lại, tốc độ thật: công tắc (không nhãn hiệu) gạt TẮT, xe giảm 60 → 40 km/h. Thẻ kết 68,4–74 s: "Bánh còn lăn, xe còn thẳng." + 3 dòng ✓ | tốc độ thật |

Bụi nước: vệt mờ phía sau mỗi bánh, theo tốc độ. Chữ nhỏ ≥ 30 px.

## Kỹ thuật
- `jk-time.js`: đồng hồ chung. Nhìn ngang: tốc độ phát (thật / ×4), quãng đường, góc lăn bánh cầu sau (dừng khi bó cứng). Nhìn từ trên: góc gập φ(τ) nội suy Hermite đơn điệu (Fritsch–Carlson) qua các điểm mô phỏng ở research.md §2c (5° ở 1,3 s, 30° ở 2,0 s, 90° ở 2,9 s); bản "nhả phanh" giữ φ tới τ = 1,2 s rồi tắt dần (hằng số 0,45 s). Trục sau rơ moóc lăn theo hướng thùng (ψ = 0,03 φ), chốt kéo, trục lái tính từ đó.
- `index.html`: `render(t)` vẽ lại toàn bộ SVG (tất định). `rigSide()` xe nhìn ngang, `rigTop()` nhìn từ trên (lốp đơn/đôi đúng vị trí trục), `skid()` vệt lốp bó cứng, `gauge()` đồng hồ góc gập.
- `tools/audio.mjs` → `audio-raw.wav`, rồi `ffmpeg -y -i audio-raw.wav -af "volume=4.8dB,alimiter=limit=0.89:level=false" audio.wav` (−14,7 LUFS).
  Nhạc La thứ 84 BPM; mưa = giọt có cao độ; tiếng máy (hài của 75 Hz); phanh khí xả "bập bập" 95 Hz + tiếng bật; rít lốp khi bó cứng (≤ 1 s); âm căng theo φ, tích mỗi 5°, bíp ở 25°; "cạch" ở 90°; phanh xe con; xì xả hơi phanh (≤ 0,7 s) khi nhả; ✗ / ✓.
- `node_modules` chép từ `xe-ngap-nuoc-hyperframes` (symlink thì bản render không tải được gsap). Không commit.
- Kiểm tra: `npx hyperframes@0.10.9 check` (0 lỗi), `node tools/layoutcheck.mjs 0.05` (PASS), render `renders/final.mp4`, `python3 ../../channel/stillcheck.py renders/final.mp4` (PASS), ebur128 −14,7 LUFS, silencedetect không có.

## Chỗ sơ đồ / chưa chắc
- **≈ 1 giây** (cửa sổ nhả phanh) và nhịp gập ≈ 3 s tới 90° chỉ từ mô phỏng đơn giản [E] → ghi "≈", thẻ "minh hoạ". Hướng xoay, độ trôi ngang của chốt kéo là minh hoạ.
- **≈ 25°** từ tóm tắt bài SAE 1973 [B]. **≈ 6 t** là ước lượng [E]; 18 t là giới hạn cụm trục kép.
- **Lực hãm ≈ sức bám**: không ghi số kN (phép tính dùng số liệu Jacobs; HOWO ở VN thường là phanh khí xả, yếu hơn). Video không nói luật VN bắt buộc ABS/ESC.
- Hình xe: tỉ lệ thật nhưng chi tiết chung (không phải một mẫu cụ thể); dốc 3° để thấy "đổ dốc".
