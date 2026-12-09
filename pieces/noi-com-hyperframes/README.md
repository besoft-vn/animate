# Nồi cơm điện — nam châm mất từ tính ≈103 °C tự ngắt — HyperFrames (v3)

Video dọc 1080×1920, 55 giây, không lời. Nồi cơ 1,8 L ~700 W (VD: Sharp KSH-218), vẽ đúng tỉ lệ thật: thân rộng 260 mm, cao 250 mm cả nắp; lòng nồi Ø200 × 140 mm; mâm nhiệt Ø180 × 20 mm; rơ le nhiệt Ø30 mm ở tâm mâm. Lượng gạo và nước (2 cốc gạo + ≈480 g nước) vẽ đúng độ cao thật trong nồi: ≈2 cm lúc đầu, ≈3 cm khi gạo nở.

## v3 khác v2 thế nào, vì sao
Người xem góp ý bản v2: "Video bạn làm khá rối. Người xem không biết phải chú ý vào đâu để nắm bắt được thông tin chính." Mỗi khung v2 có 4–5 vùng cùng tranh chỗ (tiêu đề + phụ đề, thẻ 3 số, dòng ghi chú, đồ thị nhiệt độ, ô phóng to, mặt cắt với 4–6 nhãn), tất cả cùng chuyển động, chữ 22 px, số đổi liên tục. Dữ kiện và vật lý giữ nguyên; cách trình bày làm lại theo HYPERFRAMES.md §1b:
- **Một cảnh – một ý:** 8 cảnh, mỗi cảnh một câu ngắn làm tiêu đề (68 px, cắt gọn đúng mốc cảnh). Bỏ phụ đề, bỏ dòng ghi chú, bỏ thẻ 3 số.
- **Một hình chính:** đồ thị nhiệt độ thành cảnh riêng (cảnh 4) thay vì nằm cạnh mặt cắt; bỏ ô phóng to chồng lên hình và bỏ hình nhỏ chỉ vị trí — thay bằng phóng to thật (cả nồi → công tắc) ở đầu cảnh 2.
- **Một số chính ≥ 64 px** (88 px) đặt cạnh chỗ nó nói tới, có đường chỉ tới đáy nồi/ferit; nhiều nhất một chú thích nhỏ 30 px.
- **Làm nổi chỗ cần nhìn:** hình mặt cắt tách thành các bộ phận có tên (`cutParts`); mỗi cảnh chọn bộ phận "đang nói tới" giữ sáng, còn lại mờ còn ~35 % (độ mờ hiện dần sau khi hình hiện). Chỉ bộ phận đó đổi màu/chuyển động rõ.
- **Tối đa 3 nhãn** (34 px, dòng phụ 30 px), nhãn chỉ hiện khi đang nói tới bộ phận đó; đường chỉ tính từ cùng hình học với hình vẽ (phóng to bằng đổi tỉ lệ mm → px, không dùng camera CSS) nên luôn chỉ đúng.
- **Hiện lần lượt:** tiêu đề (0 s) → hình (0,1–0,4 s) → làm mờ phần phụ (≈0,7 s) → nhãn → số. Mỗi ý giữ 6–7,5 s.
- **Chuyển động êm:** camera chỉ phóng to một lần giữa cảnh 1→2 (cả nồi → công tắc, 1,5 s) và tiến chậm một chiều trong mỗi cảnh (10–16 %); đủ để stillcheck PASS mà không lắc.
- Bỏ khỏi màn hình (vẫn trong research.md): đoạn đun 25 → 100 °C và dải hồ hoá 60–80 °C, sơ đồ khối 5 bộ phận, thanh lực hút/lò xo, đồng hồ phút, gam nước còn lại, mẹo "lau sạch mâm nhiệt".

## Các cảnh
| # | Thời gian | Tiêu đề (tag tốc độ) | Hình chính · điểm sáng | Số / nhãn |
|---|---|---|---|---|
| 1 | 0–6,5 s | "Ấn cần gạt: / nồi bắt đầu nấu" (tốc độ thật); dòng chủ đề nhỏ "ĐỒ DÙNG ĐIỆN" | Nồi nhìn từ ngoài; ngón tay ấn cần gạt lúc 2,2 s, đèn NẤU sáng, dòng điện cam chạy trên dây. Sáng: cần gạt, đèn NẤU, dây điện; thân nồi mờ | "700 W" (cam) trên nồi · nhãn Cần gạt, Đèn NẤU |
| 2 | 6,5–14 s | "Nam châm giữ / công tắc đóng" (tốc độ thật) | 7,3–8,8 s phóng to từ cả nồi xuống công tắc. Mũi tên vàng ấn núm; 9,5–10,3 s cần gạt đẩy nam châm lên chạm ferit, tiếp điểm đóng (cam), "tách"; 12 s thả tay, mũi tên vàng "hút" vẫn giữ. Sáng: ferit, nam châm (+ tiếp điểm khi đóng) | không số · nhãn Ferit, Nam châm, Tiếp điểm đóng |
| 3 | 14–21,5 s | "Còn nước → / kẹt ở 100 °C" (tua nhanh ×40) | Mặt cắt cả nồi: nước sôi, mực nước giảm về 0, hơi nước ra van. Sáng: nước, hơi nước (mũi tên nhiệt nhạt hơn) | "100 °C" (xanh dương) chỉ xuống đáy nồi, chú thích "đáy nồi" · nhãn Nước sôi ("gạo + nước ≈2–3 cm"), Hơi nước |
| 4 | 21,5–29 s | "Cạn nước → / đáy vượt 100 °C" (tua nhanh ×5) | Đồ thị riêng, trục 95–105 °C: đoạn 100 °C nằm ngang (đã qua, trục bị ngắt "//", mờ đi) rồi đoạn leo cam 100 → 103 °C (22,7–27,5 s) chạm vạch nét đứt, quầng cam theo điểm nóng | số lớn đổi 100 → ≈101 → ≈102 → ≈103 °C (một số duy nhất) · chữ trên đồ thị: "ngắt ≈103 °C / nồi cơ phổ biến", "còn nước", "cạn nước" |
| 5 | 29–36,5 s | "≈103 °C: ferit / hết hút → cạch!" (làm chậm ×4) | Công tắc phóng to: ferit nóng cam, mũi tên hút vàng co lại 30,8–32,6 s; 32,8 s nam châm rơi (0,2 s ≈ chậm ×4), "CẠCH", núm bật lên (mũi tên vàng), tiếp điểm hở, đèn NẤU tắt → đèn Ủ sáng. Sáng: ferit + nam châm, sau đó thêm cần gạt và đèn | "≈103 °C" (cam) chỉ vào ferit · nhãn "Cạch! nam châm rơi", "Đèn Ủ sáng" |
| 6 | 36,5–42,5 s | "Tự giữ ấm / 60–80 °C" (tua nhanh, rút gọn) | Mặt cắt cả nồi, cơm chín, lưỡng kim đóng/ngắt (37,7 s / 39,5 s / 41 s, có tiếng click), mâm ấm nhẹ, đèn Ủ. Sáng: lưỡng kim, đèn Ủ | "60–80 °C" (bạc hà) + chú thích "trung bình ≈30 W" · nhãn Lưỡng kim, Đèn Ủ |
| 7 | 42,5–48,5 s | "Kẹt hạt cơm / → ngắt sớm" (minh hoạ, tiêu đề đỏ) | Công tắc phóng to: hạt cơm kẹt dưới đáy tạo khe hở đỏ, nhiệt bị chặn, ferit nóng đỏ dù còn nước; 45,8 s ngắt sớm, núm bật lên (mũi tên đỏ). Sáng: hạt cơm, ferit, rồi nước | không số · nhãn Hạt cơm kẹt, Vẫn còn nước, "Ngắt sớm → cơm sống" |
| 8 | 48,5–55 s (6,5 s) | "Tự nấu → tự ngắt / → tự ủ" (tốc độ thật) | Nồi nhìn từ ngoài, núm ở trên, đèn Ủ sáng, hơi nhẹ từ van | dòng kết quả "Cơm chín vừa, luôn ấm" + tên kênh |

Tự kiểm tra §1b (che tiêu đề, nhìn 1 giây): 1 núm + đèn cam sáng trên thân nồi tối · 2 ferit/nam châm với mũi tên vàng · 3 nước xanh + "100 °C" · 4 điểm cam leo lên vạch + số lớn · 5 ferit cam + "≈103 °C", rồi nam châm rơi/đèn xanh · 6 "60–80 °C" xanh bạc hà · 7 khe hở đỏ · 8 nồi với đèn Ủ.

## Màu
- Cam: dòng điện và nhiệt (dây, mâm, mũi tên nhiệt, đoạn đồ thị đang cấp nhiệt, ferit nóng).
- Vàng: lực (ấn núm, lực hút nam châm, núm bật lên). Ở cảnh cảnh báo mũi tên bật núm màu đỏ.
- Xanh dương: nước, hơi nước, đoạn 100 °C "còn nước".
- Đỏ: chỉ cảnh báo (cảnh 7: tiêu đề, hạt cơm, khe hở, ferit, nhãn).
- Xanh bạc hà: ủ / giữ ấm (đèn Ủ, lưỡng kim khi đóng, "60–80 °C", dòng kết quả).
- Nam châm xám đen, ferit nâu xám có hạt; tiếp điểm màu kim loại khi hở, cam khi có dòng.

## Bố cục
- Chữ chỉ trong y 288–1248, x 120–888; dưới y 840 chữ chỉ tới x 760. Dưới y 1248 chỉ có hình vẽ (mặt bàn, đáy nồi, cần gạt).
- Chữ nhỏ nhất 30 px (tag tốc độ, dòng chủ đề, dòng phụ nhãn, số trên trục). Tiêu đề 68 px, số chính 88 px, nhãn 34 px.
- Tiêu đề, nhãn, số cắt gọn đúng mốc cảnh; hình vẽ mờ ra 0,25 s trước mốc, hình mới hiện 0,1–0,4 s sau mốc.

## Kỹ thuật
- Đồng hồ chung `nc-time.js`: mốc cảnh `S`, sự kiện `T`, phút nấu (×40 cảnh 3, ×5 cảnh 4), nhiệt độ đáy (100 → 103 °C khi cạn), nước tự do, độ nở gạo, vị trí nam châm (rơi tự do, chậm ×4), tiếp điểm, lưỡng kim, đèn, độ sáng thanh nhiệt (trễ ≈0,45 s), lực hút minh hoạ, khe hở; `EVENTS` cho tiếng.
- `index.html`: `cutParts(g, o)` trả về danh sách bộ phận có tên; `compose(parts, spot, focus)` làm mờ phần không nằm trong `focus`. `render(t)` vẽ lại toàn bộ SVG; timeline GSAP gốc chỉ đẩy biến thời gian.
- Âm thanh: `node tools/audio.mjs` → `audio-raw.wav`, rồi (≈ −15 LUFS, đỉnh −1 dBFS, không có khoảng lặng > 1 s ở −40 dB):

  `ffmpeg -y -i audio-raw.wav -af "volume=3.2dB,alimiter=limit=0.89:level=false" audio.wav`

  Chỉ âm có cao độ: tiếng ù 100 + 200 Hz theo độ sáng thanh nhiệt; "tông nhiệt độ" 200 Hz đứng yên khi kẹt 100 °C, lên 12 Hz/°C khi cạn nước, tắt đúng tiếng "cạch"; "tách" khi tiếp điểm đóng; "cạch" (thân 140 Hz + click 1,9 kHz) + chuông F5–C6; click lưỡng kim + nốt C4 khi đóng; hai nốt đi xuống khi ngắt sớm; nhạc nền Fa trưởng 84 BPM, nhỏ lại khi lực hút đang yếu dần; tiếng lướt có cao độ ở mỗi mốc cảnh.
- Số liệu từ `research.md`: giá trị [E] ghi "≈"; cảnh 7 và lực hút ghi "minh hoạ"; không gán 103 °C cho riêng mẫu Sharp, chỉ "nồi cơ phổ biến: ≈103 °C".
- Kiểm tra (đều đạt ở bản này):
  - `npx hyperframes@0.10.9 check` — 0 lỗi; cảnh báo duy nhất là file dài (composition_file_too_large).
  - `node tools/layoutcheck.mjs 0.05` — chữ trong vùng an toàn, cỡ chữ ≥ 30 px, đường chỉ không cắt chữ/không cắt nhau/không sát nhau < 24 px, chữ không chồng chữ.
  - `python3 ../../channel/stillcheck.py renders/final.mp4` — PASS.
  - ebur128 −15,4 LUFS (mp4), silencedetect −40 dB/1 s: không có.
- Chỗ chấp nhận: tag cảnh 6 ghi "tua nhanh, rút gọn" không có ×N vì chu kỳ lưỡng kim thật của mẫu này không có số liệu (ước lượng hàng chục phút); cảnh 7 ghi "minh hoạ" vì thời điểm ngắt sớm phụ thuộc khe hở. Cảnh 5 "làm chậm ×4" áp cho cú rơi của nam châm (0,2 s trên màn hình); đoạn lực hút yếu dần trước đó là minh hoạ phần độ cuối cùng.
- Bài Facebook: `facebook.md` (không đổi, 397 ký tự).
