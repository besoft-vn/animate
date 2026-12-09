# Nồi cơm điện — nam châm mất từ tính ≈103 °C tự ngắt — HyperFrames (v3.2)

Video dọc 1080×1920, 55 giây, không lời. Nồi cơ 1,8 L ~700 W (VD: Sharp KSH-218), vẽ đúng tỉ lệ thật: thân rộng 260 mm, cao 250 mm cả nắp; lòng nồi Ø200 × 140 mm; mâm nhiệt Ø180 × 20 mm; rơ le nhiệt Ø30 mm ở tâm mâm. Lượng gạo và nước (2 cốc gạo + ≈480 g nước) vẽ đúng độ cao thật trong nồi: ≈2 cm lúc đầu, ≈3 cm khi gạo nở.

## v3 khác v2 thế nào, vì sao
Người xem góp ý bản v2: "Video bạn làm khá rối. Người xem không biết phải chú ý vào đâu để nắm bắt được thông tin chính." Mỗi khung v2 có 4–5 vùng cùng tranh chỗ, tất cả cùng chuyển động, chữ 22 px, số đổi liên tục. Dữ kiện và vật lý giữ nguyên; cách trình bày làm lại theo HYPERFRAMES.md §1b:
- **Một cảnh – một ý:** mỗi cảnh một câu ngắn làm tiêu đề (68 px, cắt gọn đúng mốc cảnh). Bỏ phụ đề, dòng ghi chú, thẻ 3 số.
- **Một hình chính:** đồ thị nhiệt độ thành cảnh riêng (cảnh 4); bỏ ô phóng to chồng lên hình — thay bằng phóng to thật vào một khung kính lúp bo góc (cảnh 2 và 5).
- **Một số chính ≥ 64 px** (88 px) đặt cạnh chỗ nó nói tới, có đường chỉ.
- **Làm nổi chỗ cần nhìn:** hình tách thành bộ phận có tên (`cutParts`, `extParts`); bộ phận đang nói tới giữ sáng, còn lại mờ ~35 %.
- **Tối đa 3 nhãn** 36 px, chỉ hiện khi đang nói tới; đường chỉ tính từ cùng hình học với hình vẽ nên luôn chỉ đúng.
- **Hiện lần lượt:** tiêu đề (0 s) → hình (0,05–0,25 s) → làm mờ phần phụ → nhãn → số. Mỗi ý giữ 6,5–10 s.
- **Chuyển động êm:** camera chỉ đổi khung giữa ý (vào kính lúp ở cảnh 2, lùi ra ở cảnh 5) và tiến chậm một chiều trong cảnh.

## v3.1 — sửa theo review-v3-1/REVIEW.md
- **M1 câu hỏi mở đầu và câu trả lời:** cảnh 1 thành câu hỏi "Sao nồi biết / cơm đã chín?"; cảnh 4 "Gạo hút hết nước → / đáy vượt 100 °C"; cảnh cuối trả lời thẳng "Cạn nước = cơm chín / → tự ngắt".
- **M2 bỏ cảnh hạt cơm kẹt** (ý phụ, làm loãng mạch chính); 6 s chia cho cảnh 2 (+1 s), 5 (+1 s), cảnh cuối (+3,5 s, nay 10 s). Còn 7 cảnh. Dữ kiện vẫn trong research.md và bài Facebook.
- **M3** cảnh 5 có nhãn "Ferit" trước cú cạch.
- **S1** cảnh 2 và đầu cảnh 5 nằm trong khung kính lúp bo góc 1000×1240 có viền, công tắc ở giữa; mép cắt có chủ đích. Cuối cảnh 5 lùi ra khung đầy màn hình gồm công tắc + cần gạt + đèn (nửa trái nồi bị cắt, cũng có chủ đích), không còn khung cắt lệch.
- **S2** cảnh 3: nhãn "Nước sôi" bám mặt nước, khi hết nước đổi thành "Hết nước" (cam) chỉ vào mặt cơm.
- **S3** không chữ nào dưới 32 px (tag, dòng chủ đề, chú thích, trục: 32 px; nhãn 36 px). Bỏ "trung bình ≈30 W".
- **S4** cảnh cuối: cùng nồi, cùng màu, cùng dây điện với cảnh 1; 47–48,3 s nắp mở, cơm chín với hơi bốc lên (v3.2 thay bằng nắp rời nhấc đi).
- **S5** đồ thị lớn gấp đôi, rộng gần hết vùng an toàn, trục ghi "đáy nồi (°C)".
- **S6** tiêu đề "Tự chuyển sang / giữ ấm", số chính "60–80 °C"; lưỡng kim đóng 3 lần (mâm đổi cam/tối, mũi tên nhiệt, tiếng click + nốt C4).
- **Phần dưới khung:** hình phóng lớn xuống tới y ≈1600–1800 (hình được phép dưới 1248).
- **NICE:** đèn NẤU trên, đèn Ủ dưới ở cả hình ngoài và hình cắt; khoảng chỉ có tiêu đề ≤ 0,25 s; nắp mở cách xa tiêu đề; nhãn "Ấn cần gạt" ở bên trái, không cắt ngón tay; tiêu đề cảnh 5 "≈103 °C: ferit / hết hút nam châm".

## v3.2 — sửa theo review-v3-2/REVIEW.md
- **M1 ngón tay:** đầu ngón đặt lên mặt trên tay cần gạt (1,8 s) rồi đi xuống cùng cần gạt (cùng dy, cùng easing) tới 2,2 s; cần gạt chỉ chạy khi đang được chạm; giữ 0,3 s rồi rút tay (2,5 s).
- **S1 kính lúp:** nội dung dời trái (mm 20 đặt ở x 640) nên trục xoay và mũi tên vàng trên cần gạt (ấn ở cảnh 2, bật lên ở cảnh 5) nằm trọn trong khung, x ≤ 930; mũi tên đặt trên cần gạt phía trong trục xoay.
- **S2 đồ thị:** đường cong dừng đúng ở vạch ≈103 °C; tại đó có tia sáng vàng + chữ "cạch!", không còn đoạn chạy ngang.
- **S3 cảnh 6:** khung riêng (lùi ≈7 %, dời trái 70 px) nên đèn Ủ nằm trọn trong khung (x ≈ 990); nhãn nâng lên khoảng không trong nồi (y 1172), không đè lên cơm; nhãn "Đèn Ủ" dịch phải, đường chỉ ngắn hơn.
- **S4 nắp rời:** nắp vòm đặc (không trong suốt) nhấc thẳng lên 34 mm (47,0–47,45 s) rồi mang sang phải ra khỏi khung (đến 48,2 s); hơi bốc mạnh lúc nắp rời, rồi hơi đều từ cơm. Bỏ hình elip bản lề.
- **S5 "700 W"** gắn theo camera, luôn cách núm nắp 48 px.
- **NICE:** cảnh 6 hiện ngay ở mức đã làm mờ (hết loé sáng); lực hút vẽ bằng hai mũi tên vàng đối đầu nhau ở mặt tiếp xúc nam châm–ferit (cảnh 5 co lại khi lực yếu); mỗi bộ phận một đường chỉ (bỏ đường chỉ của "≈103 °C" ở cảnh 5); trục tung đồ thị có dấu ngắt; số chính cảnh 6 thành "cơm 60–80 °C"; chữ cách giới hạn x 760/888 ≥ 8 px (nhãn và số neo phải ở x 750, nhãn "Hơi nước" 876, tag tốc độ kết thúc ở 880).

## Các cảnh
| # | Thời gian | Tiêu đề (tag tốc độ) | Hình chính · điểm sáng | Số / nhãn |
|---|---|---|---|---|
| 1 | 0–6,5 s | "Sao nồi biết / cơm đã chín?" (tốc độ thật); dòng chủ đề "ĐỒ DÙNG ĐIỆN" | Nồi nhìn ngoài, đẩy chậm 14 %; ngón tay đặt lên và ấn cần gạt xuống 1,8–2,2 s, đèn NẤU sáng, dòng điện cam trên dây. Sáng: cần gạt, đèn, dây | "700 W" trên nồi · Ấn cần gạt, Đèn NẤU |
| 2 | 6,5–15 s | "Nam châm giữ / công tắc đóng" (tốc độ thật) | 6,75–8,25 s phóng vào khung kính lúp; mũi tên vàng ấn cần gạt, 9,8 s nam châm chạm ferit, tiếp điểm đóng (cam), "tách"; 11,8 s thả tay, mũi tên hút vàng vẫn giữ. Sáng: ferit, nam châm, tiếp điểm | không số · Ferit, Nam châm, Tiếp điểm đóng |
| 3 | 15–22,5 s | "Còn nước → / kẹt ở 100 °C" (tua nhanh ×45) | Mặt cắt cả nồi: nước sôi, mực nước giảm, hơi nước ra van; 21,6 s hết nước | "100 °C" (xanh) chỉ đáy nồi · Nước sôi → Hết nước, Hơi nước |
| 4 | 22,5–30 s | "Gạo hút hết nước → / đáy vượt 100 °C" (tua nhanh ×5) | Đồ thị lớn: đoạn 100 °C "còn nước" (trục ngắt //) rồi đoạn cam leo 100 → 103 °C (23,7–28,5 s) chạm vạch "ngắt ≈103 °C / nồi cơ phổ biến" | một số lớn 100 → ≈103 °C |
| 5 | 30–38,5 s | "≈103 °C: ferit / hết hút nam châm" (làm chậm ×4) | Kính lúp: ferit nóng cam, mũi tên hút co lại; 33,4 s nam châm rơi, "CẠCH", cần gạt bật; 34,9–36,1 s lùi ra: núm bật lên, đèn Ủ sáng | "≈103 °C" chỉ ferit · Ferit → "Cạch! nam châm rơi" → Đèn Ủ sáng |
| 6 | 38,5–45 s | "Tự chuyển sang / giữ ấm" (tua nhanh, rút gọn) | Mặt cắt, cơm chín; lưỡng kim đóng 40/41,9/43,8 s, mâm ấm cam rồi tắt | "cơm 60–80 °C" (bạc hà) · Công tắc nhiệt, Đèn Ủ |
| 7 | 45–55 s (10 s) | "Cạn nước = cơm chín / → tự ngắt" (tốc độ thật) | Nồi nhìn ngoài như cảnh 1, đèn Ủ sáng; 47–48,2 s nắp rời nhấc lên và mang đi, cơm chín, hơi bốc | dòng kết quả "Tự ủ: cơm chín vừa, luôn ấm" + tên kênh |

Tự kiểm tra §1b (che tiêu đề, nhìn 1 giây; đã quét khung mỗi 1,5 s của bản render): 1 cần gạt + đèn cam trên thân nồi · 2 ferit/nam châm + mũi tên vàng giữa kính lúp · 3 nước xanh + "100 °C" · 4 điểm cam leo lên vạch + số lớn · 5 ferit cam + "≈103 °C", rồi nam châm rơi, đèn xanh · 6 "cơm 60–80 °C" bạc hà + mâm nhấp nháy · 7 nắp rời nhấc đi, cơm chín bốc hơi.

## Màu
- Cam: dòng điện và nhiệt (dây, mâm, mũi tên nhiệt, đoạn đồ thị đang cấp nhiệt, ferit nóng).
- Vàng: lực (ấn cần gạt, lực hút nam châm, cần gạt bật lên).
- Xanh dương: nước, hơi nước, đoạn 100 °C "còn nước".
- Đỏ: không dùng (cảnh cảnh báo đã bỏ ở v3.1).
- Xanh bạc hà: ủ / giữ ấm (đèn Ủ, lưỡng kim khi đóng, "60–80 °C", dòng kết quả).
- Nam châm xám đen, ferit nâu xám có hạt; tiếp điểm màu kim loại khi hở, cam khi có dòng.

## Bố cục
- Chữ chỉ trong y 288–1248, x 120–888; dưới y 840 chữ chỉ tới x 760. Dưới y 1248 chỉ có hình vẽ (mặt bàn, đáy nồi, cần gạt).
- Chữ nhỏ nhất 32 px (tag tốc độ, dòng chủ đề, chú thích, trục, tên kênh). Tiêu đề 68 px, số chính 88 px, nhãn 36 px.
- Tiêu đề, nhãn, số cắt gọn đúng mốc cảnh; hình vẽ mờ ra 0,15 s trước mốc, hình mới hiện 0,05–0,25 s sau mốc.

## Kỹ thuật
- Đồng hồ chung `nc-time.js`: mốc cảnh `S`, sự kiện `T`, phút nấu (×45 cảnh 3, ×5 cảnh 4), nhiệt độ đáy (100 → 103 °C khi cạn), nước tự do, độ nở gạo, vị trí nam châm (rơi tự do, chậm ×4), tiếp điểm, lưỡng kim, đèn, độ sáng thanh nhiệt (trễ ≈0,45 s), lực hút minh hoạ, nắp mở (cảnh 7); `EVENTS` cho tiếng.
- `index.html`: `cutParts(g, o)` trả về danh sách bộ phận có tên; `compose(parts, spot, focus)` làm mờ phần không nằm trong `focus`. Khung nhìn tính bằng hình học (`view`, `zoomGeo`), khung kính lúp là `clipPath` bo góc nội suy (`clipped`, `lerpR`). `render(t)` vẽ lại toàn bộ SVG; timeline GSAP gốc chỉ đẩy biến thời gian.
- Âm thanh: `node tools/audio.mjs` → `audio-raw.wav`, rồi (≈ −15 LUFS, đỉnh −1 dBFS, không có khoảng lặng > 1 s ở −40 dB):

  `ffmpeg -y -i audio-raw.wav -af "volume=3.2dB,alimiter=limit=0.89:level=false" audio.wav`

  Chỉ âm có cao độ: tiếng ù 100 + 200 Hz theo độ sáng thanh nhiệt; "tông nhiệt độ" 200 Hz đứng yên khi kẹt 100 °C, lên 12 Hz/°C khi cạn nước, tắt đúng tiếng "cạch"; "tách" khi tiếp điểm đóng; "cạch" (thân 140 Hz + click 1,9 kHz) + chuông F5–C6; click lưỡng kim + nốt C4 khi đóng; tiếng chốt + lướt C5→G5 khi nhấc nắp; ba nốt F5–A5–C6 khi nắp mở xong; nhạc nền Fa trưởng 84 BPM, nhỏ lại khi lực hút đang yếu dần; tiếng lướt có cao độ ở mỗi mốc cảnh.
- Số liệu từ `research.md`: giá trị [E] ghi "≈"; lực hút yếu dần là minh hoạ; không gán 103 °C cho riêng mẫu Sharp, chỉ "nồi cơ phổ biến: ≈103 °C".
- Kiểm tra (đều đạt ở bản này):
  - `npx hyperframes@0.10.9 check` — 0 lỗi, không outside_safe_zone/content_overlap; cảnh báo duy nhất là file dài (composition_file_too_large).
  - `node tools/layoutcheck.mjs 0.05` — chữ trong vùng an toàn, cỡ chữ ≥ 30 px, đường chỉ không cắt chữ/không cắt nhau/không sát nhau < 24 px, chữ không chồng chữ.
  - `python3 ../../channel/stillcheck.py renders/final.mp4` — PASS.
  - ebur128 −15,1 LUFS (mp4 và wav), silencedetect −50 dB/1 s: không có.
- Chỗ chấp nhận: tag cảnh 6 "tua nhanh, rút gọn" không có ×N (chu kỳ lưỡng kim thật không có số liệu). Cảnh 5 "làm chậm ×4" áp cho cú rơi (0,2 s trên màn hình); lực hút yếu dần trước đó là minh hoạ. Cảnh 5 có một lần camera lùi ra giữa cảnh (kính lúp → công tắc + đèn) vì ý "cạch → bật núm → đèn Ủ" cần thấy cả cần gạt ngoài; đây là đổi khung một lần, không lắc. Khung cảnh 6 hơi khác cảnh 3 (rộng hơn ≈7 %, dời trái) để đèn Ủ nằm trọn trong khung. "≈2–3 cm nước" không còn ghi trên màn hình (vẫn vẽ đúng tỉ lệ).
- Bài Facebook: `facebook.md` (không đổi, 397 ký tự); câu "Kẹt hạt cơm dưới đáy: ngắt sớm" vẫn đúng dữ kiện dù cảnh này đã bỏ khỏi video.
