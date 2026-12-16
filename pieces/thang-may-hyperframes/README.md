# Thang máy đứt cáp không rơi — "bạn thử từng cách" (HyperFrames, có lời đọc)

Video dọc 1080×1920, 30 fps, **168,6 s** (lời đọc 0,8–163,4 s + ≈ 5 s giữ thẻ kết). Kênh "Vạn vật vận hành như thế nào".
Một mặt cắt dọc giếng thang dùng suốt video; mỗi câu thêm/đổi MỘT bộ phận, phần còn lại mờ ≈ 35 %. Ba cảnh "thẻ phẳng"
(so sánh dừng gắt / dừng êm, khoá cửa tầng, khi bị kẹt) đặt trên giếng thang đã tối đi. Tên thật chỉ hiện khi câu cuối đọc tới chữ "bộ" (160,4 s).
Thang tham chiếu (vẽ không thương hiệu): 1 000 kg · 13 người · ≈ 1,75 m/s.

## File
- `voice.json` → `tm-lines.js` (`python3 tools/mklines.py`): mốc thời gian từng câu/từ (lời đọc đã khoá).
- `tm-time.js`: đồng hồ chung (vị trí buồng, tốc độ, vòng cáp khống chế, quả văng, kẹp, tay đòn, nêm, sự kiện âm thanh).
- `index.html`: vẽ lại toàn bộ SVG theo `render(t)`; GSAP chỉ đẩy biến thời gian.
- `tools/audio.mjs` → `audio-raw.wav` (lời đọc + nhạc nền nhẹ nhường tiếng + tiếng máy/sự kiện có cao độ), rồi
  `ffmpeg -i audio-raw.wav -af "volume=-2.5dB,alimiter=limit=0.89:level=false" audio.wav` (≈ −15 LUFS).
- `tools/layoutcheck.mjs`: kiểm tra chữ trong vùng an toàn, nhãn/đường chỉ không chồng nhau, bộ phận đang nói tới trên y 1500 và trái x 960.

## Cảnh (mỗi cảnh bắt đầu 0,15 s trước câu đọc; thẻ kết bắt đầu đúng câu cuối)
| # | id | thời gian | nội dung |
|---|---|---|---|
| 1 | pulley | 0:00.0–0:06.5 | Lên tầng cao |
| 2 | heavy | 0:06.5–0:12.0 | Nặng ơi là nặng (≈ 2 tấn) |
| 3 | motor | 0:12.0–0:17.1 | Nhờ động cơ |
| 4 | counter | 0:17.1–0:23.4 | Khối sắt bên kia (bập bênh) |
| 5 | balance | 0:23.4–0:29.5 | Gần cân bằng (khối sắt = buồng + 40–50 % tải; ↑ buồng / ↓ khối sắt) |
| 6 | onerope | 0:29.5–0:34.8 | Chỉ một sợi dây (mòn, đứt, rơi) |
| 7 | ropes | 0:34.8–0:41.0 | Nhiều sợi cáp (4–8 sợi) |
| 8 | strong | 0:41.0–0:47.6 | Một sợi đứt (× 12) |
| 9 | whatif | 0:47.6–0:53.7 | Lỡ tuột hết? |
| 10 | fall | 0:53.7–1:00.7 | Rơi nhanh dần (thanh tốc độ; cảnh dừng khi buồng còn giữa giếng) |
| 11 | need | 1:00.7–1:06.2 | Canh tốc độ (buồng chạy xuống, nhanh dần theo thanh tốc độ) |
| 12 | loop | 1:06.2–1:13.5 | Vòng cáp nhỏ (thanh nối buồng–cáp, chấm xanh chạy theo buồng) |
| 13 | wheel | 1:13.5–1:20.0 | Bánh xe trên đỉnh (quả nặng + lò xo) |
| 14 | fly | 1:20.0–1:26.6 | Quay nhanh, văng ra (bạn nhỏ dang tay) |
| 15 | cut | 1:26.6–1:32.8 | Ngắt điện (công tắc) |
| 16 | grab | 1:32.8–1:39.4 | Kẹp vòng cáp (≥ 115 %, ≈ 2 m/s) |
| 17 | tug | 1:39.4–1:46.4 | Giật tay đòn (buồng mờ, tay đòn cam bắt vào khung buồng) |
| 18 | rails | 1:46.4–1:53.5 | Hai thanh ray |
| 19 | wedges | 1:53.5–2:00.2 | Nêm kẹp ray (cận cảnh nêm + ray; ô xe đạp góc dưới) |
| 20 | gentle | 2:00.2–2:07.3 | Dừng cho êm (✕/✓ đủ cả hai từ ≈ 2:04.4, giữ tới hết cảnh) |
| 21 | stop | 2:07.3–2:14.0 | Trượt một đoạn ngắn (0,2–1 g) |
| 22 | buffer | 2:14.0–2:20.1 | Đỡ dưới hố (ống dầu) |
| 23 | door | 2:20.1–2:26.0 | Cửa tầng có khoá (nối tiếp) |
| 24 | stuck | 2:26.0–2:31.8 | Nếu bị kẹt (✕ cạy cửa / ✓ bấm chuông) |
| 25 | together | 2:31.8–2:38.7 | Không rơi (cả hệ thống; nhãn "Otis, 1854: cắt dây, buồng đứng yên") |
| 26 | reveal | 2:38.7–2:48.6 | Thẻ kết: tên thật |

## Số trên hình (nguồn: research.md §6)
≈ 2 tấn [E, có "≈"] · buồng + 40–50 % tải [A] · 4–8 sợi [B] · × 12 [B] · ≥ 115 % (≈ 2 m/s ở thang 1,75 m/s) [A] · 0,2–1 g [A] ·
"Otis, 1854" [B] (trên hình: một dòng trong khung tối). Quãng trượt chỉ ghi "một đoạn ngắn" (0,5 m là [E], không đưa lên hình).

## Chỗ làm chậm / đơn giản hoá
- Mọi chuyển động của buồng, vòng cáp và bánh khống chế đều chậm lại (nhãn "chậm lại"); rơi tự do vẽ chậm.
- Bánh khống chế vẽ nhìn chính diện (kiểu hai quả văng + lò xo), công tắc điện ngắt ở ≈ 1,95 m/s, kẹp cơ ở ≈ 2,01 m/s (115 %).
- Cửa tầng trong mặt cắt chỉ là ô cửa ở vách trái; cảnh khoá cửa dùng hình nhìn thẳng ba cửa + dây nối tiếp.
- Sáu sợi cáp vẽ toả ra cạnh nhau để thấy được (thật ra chúng nằm sau nhau trên puly).

## Kiểm tra
`npx hyperframes@0.10.9 check` · `node tools/layoutcheck.mjs 0.05` · `npx hyperframes@0.10.9 render --output renders/final.mp4` ·
`python3 ../../channel/stillcheck.py renders/final.mp4` · ebur128 (≈ −15 LUFS) · `silencedetect=n=-40dB:d=1` (không có đoạn lặng).
