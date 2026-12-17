# Cần cẩu tháp tự mọc cao — "bạn thử từng cách" (HyperFrames, có lời đọc)

Video dọc 1080×1920, 30 fps, **169,2 s** (lời đọc 0,8–164,1 s + ≈ 5 s giữ thẻ kết). Kênh "Vạn vật vận hành như thế nào".
Một cảnh nhìn ngang dùng suốt video: toà nhà mọc từng tầng, cạnh đó là cây cột thép vẽ không thương hiệu (đốt 2,8 m, tay dài 56 m,
tay sau ≈ 12 m với khối bê tông, cabin, mâm xoay, xe con + móc). Mỗi câu thêm/đổi MỘT bộ phận, phần còn lại mờ ≈ 36 %.
Hai cảnh "thẻ phẳng" (bập bênh; phanh giữ / thả phanh) đặt trên nền đã tối đi.
Tên thật chỉ hiện khi câu cuối đọc tới "cần" (160,93 s), giữ ≈ 8 s tới hết.

## File
- `voice.json` → `cc-lines.js` (`python3 tools/mklines.py`): mốc thời gian từng câu/từ (lời đọc đã khoá).
- `cc-time.js`: đồng hồ chung (số đốt, khe hở khi kích, khung nâng, xe con/móc, độ nghiêng, bảng tải, gió, sự kiện âm thanh).
- `index.html`: vẽ lại toàn bộ SVG theo `render(t)`; GSAP chỉ đẩy biến thời gian.
- `tools/audio.mjs` → `audio-raw.wav` (lời đọc + nhạc nền nhẹ nhường tiếng + tiếng máy/sự kiện có cao độ: bơm thuỷ lực, xì hơi,
  bu lông, va thép, gió, bíp giới hạn), rồi
  `ffmpeg -y -i audio-raw.wav -af "volume=-1.8dB,alimiter=limit=0.89:level=false" audio.wav` (≈ −15 LUFS).
- `tools/layoutcheck.mjs`: chữ trong vùng an toàn, nhãn/đường chỉ không chồng nhau, bộ phận đang nói tới trên y 1500 và trái x 960.

## Cảnh (mỗi cảnh bắt đầu 0,15 s trước câu đọc; thẻ kết bắt đầu đúng câu cuối)
| # | id | thời gian | nội dung |
|---|---|---|---|
| 1 | build | 0:00.0–0:07.7 | Lên nóc nhà (cột đã đứng từ khung đầu, mọc thêm khúc; đống thép, móc kéo lên) |
| 2 | short | 0:07.7–0:14.4 | Không với tới (tầng sắp xây vẽ nét đứt đỏ vượt qua chỗ móc kéo cao nhất, "?") |
| 3 | giant | 0:14.4–0:21.9 | Cột thật cao? (thêm khúc DƯỚI phần đầu, cả phần đầu đi lên; cột cong lắc trong gió; thẻ ≈ 40 m từ 17,0 s) |
| 4 | stack | 0:21.9–0:29.6 | Chồng thêm khúc? (vướng tay cần, cabin) |
| 5 | sections | 0:29.6–0:36.2 | Ghép từng khúc (2,8 m, bu lông) |
| 6 | frame | 0:36.2–0:42.8 | Khung ôm cột (khung nâng + kích thuỷ lực) |
| 7 | push | 0:42.8–0:50.2 | Kích đẩy lên (hở một khe) |
| 8 | slide | 0:50.2–0:58.5 | Lùa khúc mới vào, bắt bu lông (cận cảnh, khe hở viền vàng tới khi khúc vào; kéo ra khi tua nhanh từ ≈ 0:55.8) |
| 9 | wobble | 0:58.5–1:05.4 | Dễ chúi (đầu cột tựa trên khung) |
| 10 | seesaw | 1:05.4–1:11.9 | Cái bập bênh (nặng × xa) — thẻ phẳng |
| 11 | tip | 1:11.9–1:19.2 | Đổ chúi về trước (tay dài 56 m + hàng, nghiêng 6° từ chữ "treo") |
| 12 | counter | 1:19.2–1:25.8 | Khối bê tông (≈ 15 t) kéo về sau |
| 13 | lever | 1:25.8–1:32.0 | Cân như bập bênh (≈ 12 m) |
| 14 | trim | 1:32.0–1:38.4 | Cân rồi mới kích (khoá: không quay / không kéo) |
| 15 | backward | 1:38.4–1:43.9 | Móc trống thì sao? (ngả ra sau, "minh hoạ") |
| 16 | base | 1:43.9–1:52.0 | Móng thật nặng (móng to; thẻ ≈ ½ nối nét đứt tới khối bê tông) |
| 17 | trolley | 1:52.0–1:58.5 | Xe nhỏ, mâm xoay (nhãn "xe treo móc" trước, "mâm xoay" sau; phần đầu quay — cánh tay ngắn lại theo phối cảnh) |
| 18 | chart | 1:58.5–2:06.0 | Càng xa càng nhẹ (khối 6 t đặc, lớn gần cột vs ≈ 1 t đầu tay; cả hai giữ ≈ 2:03.6–2:06.0) |
| 19 | limiter | 2:06.0–2:14.2 | Tự ngắt (thẻ 3 t đi cạnh hàng, đồng hồ đo, biển dừng đỏ, bíp) |
| 20 | ties | 2:14.2–2:21.1 | Giằng vào nhà (≈ 40 m đứng tự do → ≈ 220 m khi có giằng) |
| 21 | wind | 2:21.1–2:25.9 | Gió mạnh thì nghỉ (cấp 5 — Quy định TP.HCM) |
| 22 | vane | 2:25.9–2:33.0 | Quay theo gió như lá cờ (phanh giữ ✕ / thả phanh ✓) — thẻ phẳng |
| 23 | down | 2:33.0–2:39.0 | Hạ xuống (kích ngược, rút từng đốt, tua nhanh) |
| 24 | reveal | 2:39.0–2:49.2 | Hoá ra đó là… **CẦN CẨU THÁP** (mờ dần vào từ 2:40.93, đúng chữ "cần"; rõ trong MP4 từ ≈ 2:41.1) + "(quy chuẩn: cần trục tháp · thợ gọi: cẩu tháp)" + nhãn khung nâng, đối trọng, đốt tháp |

## Số trên màn hình
≈ 40 m · 2,8 m · 56 m · ≈ 15 t (lời đọc "gần mười lăm tấn") · ≈ 12 m · ≈ ½ · 6 t · ≈ 1 t · 3 t · ≈ 220 m · cấp 5. Không có thương hiệu, logo.

## Đơn giản hoá / chưa chắc
- Bảng tải 6 t / 56 m / ≈ 1 t lấy từ tài liệu một hãng (PDF ở đại lý), hiện "≈", không tên hãng; đường cong giữa hai đầu là nội suy.
- Tay sau ≈ 12 m là suy ra; "khối bê tông chỉ ≈ ½" là tự tính [E].
- Cân bằng trước khi kích bằng cách treo một đốt [C]; hành trình kích vẽ 2 nhịp [C]; xe con chở đốt trên dầm [B/C].
- "Cấp 5" là quy định riêng TP.HCM (ghi rõ trên hình).
- Hàng 3 t ở cảnh giới hạn là minh hoạ: dừng tại tầm với mà bảng tải = 3 t (≈ 25 m).
- Thanh giằng đặt minh hoạ ở ≈ 22/50/78 m; tầng nhà ≈ 3,3 m. Hình chỉ mọc tới ≈ 100 m trong khi số "≈ 220 m" hiện.
- Cabin vẽ bên trái; tay sau chỉ xuất hiện từ cảnh 12 (theo mạch truyện); khối bê tông thả từ trên xuống;
  độ nghiêng phóng đại ("minh hoạ"); cảnh 8 kích trước rồi mới lùa đốt theo thứ tự lời đọc; tháo dỡ dừng ngay trên nóc nhà.

## Kiểm tra (lần render cuối)
- `npx hyperframes@0.10.9 check`: 0 lỗi (vài cảnh báo line_unread nhỏ).
- `node tools/layoutcheck.mjs 0.05`: PASS.
- `npx hyperframes@0.10.9 render --output renders/final.mp4`: 169,2 s.
- `python3 ../../channel/stillcheck.py renders/final.mp4`: PASS.
- ebur128: I = −15,2 LUFS, đỉnh −2,8 dBFS. silencedetect (−40 dB, 1 s): không có.
- Quét lộ tên trước câu cuối (SVG text mỗi 0,05 s): 0 lần; "cẩu/cần trục" chỉ có trong dòng thẻ kết.

## Sửa sau REVIEW1
Đã sửa đủ 11 MUST và các SHOULD trong REVIEW1.md (xem bảng cảnh ở trên). Giữ nguyên dòng phụ hai dòng của thẻ kết: mỗi dòng ≤ 36 ký tự, cách cần cẩu ≥ 24 px.
