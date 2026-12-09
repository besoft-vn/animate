# Máy giặt — lồng giặt, đảo chiều, vắt ly tâm — HyperFrames (v2)

Video dọc 1080×1920, 55 giây, 30 fps, không lời, chỉ có chữ tiếng Việt trên hình. Máy tham chiếu: máy giặt cửa trên 8 kg, không inverter, động cơ 1 pha có tụ (PSC), dây curoa và bộ ly hợp, kiểu Toshiba AW-M905BV (xem `research.md`). Hình máy không có logo hãng. Kích thước vẽ đúng tỉ lệ thật: vỏ 515 × 525 × 940 mm, thùng ngoài Ø ≈480, lồng Ø ≈440, mâm giặt Ø ≈310 mm.

## v2 khác v1 thế nào, vì sao
Người xem góp ý các video cùng kiểu: "khá rối, không biết chú ý vào đâu". Bản v1 (56,5 s, 10 cảnh) mỗi khung có dòng chủ đề + tiêu đề + phụ đề + thẻ 3 số + dòng ghi chú + ô phụ (băng nhịp, hình nhìn từ trên, ô công thức, biểu đồ chương trình) + hình cắt với 4–6 nhãn 22–28 px, tất cả cùng chuyển động, số đổi liên tục. Dữ kiện và vật lý giữ nguyên (đã duyệt 3 vòng); cách trình bày làm lại theo HYPERFRAMES.md §1b, theo đúng cách đã làm ở `pieces/noi-com-hyperframes/` v3:
- **Một cảnh – một ý:** 7 cảnh, mỗi cảnh một câu ngắn làm tiêu đề (68 px). Bỏ phụ đề, thẻ 3 số, dòng ghi chú, dòng chủ đề (trừ "ĐỒ DÙNG ĐIỆN" ở cảnh 1).
- **Một hình chính:** mỗi cảnh chỉ một hình (máy ngoài, hình cắt, hình động cơ, hình ly hợp, hình nhìn từ trên). Bỏ hết ô phụ chồng lên hình.
- **Một số chính ≥ 64 px** đặt cạnh chỗ nó nói tới, không đổi giá trị: "8 kg", "≈40 lần/phút" (80 px, phụ 32 px "mâm ≈140 v/ph"), "≈120 g" (phụ "≈120 lần trọng lực"), "E3". Cảnh 3 và 4 không có số.
- **Làm nổi chỗ cần nhìn:** mọi hình vẽ trả về danh sách bộ phận có tên (`parts`); `compose(parts, spot, focus)` giữ sáng bộ phận đang nói tới, phần còn lại mờ ~35 %. Ở cảnh ly hợp, điểm sáng chuyển theo 3 bước: phanh + mâm → mô-tơ xả + cần + van → cả lồng.
- **Tối đa 3 nhãn 36 px**, chỉ hiện khi đang nói tới; nhãn đổi chữ/đổi đích khi bộ phận đổi trạng thái ("Phanh giữ lồng" → "Phanh nhả ra", "Chỉ mâm quay" → "Cả lồng quay", "Cuộn qua tụ" chỉ sang cuộn kia khi đổi bên tụ). Mỗi bộ phận một đường chỉ.
- **Hiện lần lượt:** tiêu đề (mốc cảnh) → hình (0,05–0,25 s) → làm mờ phần phụ (0,5–0,95 s) → nhãn → số. Mỗi cảnh 7–9 s.
- **Mở bằng câu hỏi, kết bằng câu trả lời:** "Máy giặt giặt sạch / bằng cách nào?" → "Đảo chiều để giặt, / quay nhanh để vắt".
- **Bỏ:** cảnh "Bên trong máy" (tách lớp, 10 nhãn), cảnh "Cấp nước" (phao áp lực), cảnh biểu đồ chương trình 52 phút, băng nhịp tốc độ, hình nhỏ nhìn từ trên ở cảnh giặt, ô công thức a = ω²·r, đoạn xả nước nhìn ngang ở đầu cảnh vắt, dòng "≈540 N khi vắt 700 v/ph", "≈1 200 đ tiền nước", "137 L", "≈10–14 µF", "≈1 400 v/ph", "≈2 : 1 / ≈5 : 1", "≈58 km/h". Lý do: mỗi thứ là một ý phụ hoặc một số thứ hai; giữ lại thì vượt 7 cảnh hoặc quá 1 số/cảnh. Tất cả vẫn có trong `research.md`. Việc xả nước vẫn thấy ở cảnh 4 (van mở, nước chảy xuống ống xả khi mô-tơ xả kéo).

## Các cảnh
| # | Thời gian | Tiêu đề (tag tốc độ) | Hình chính · điểm sáng | Số / nhãn |
|---|---|---|---|---|
| 1 | 0–7 s | "Máy giặt giặt sạch / bằng cách nào?" (tốc độ thật); dòng chủ đề "ĐỒ DÙNG ĐIỆN" | Máy nhìn ngoài, đẩy chậm 8 %. Nắp kính mở, 5 món đồ rơi vào lồng (0,7–2,3 s), nắp đóng (2,5–3,1 s); đầu ngón tay đặt lên nút Start (3,85 s), ấn (3,95 s, nút sáng xanh, màn hình "52"), rút tay. Sáng: miệng lồng + nắp, rồi bảng điều khiển + ngón tay | "8 kg" (phụ "quần áo") · Bấm Start |
| 2 | 7–15 s | "Mâm giặt quay rồi / đảo chiều" (tốc độ thật) | Hình cắt phóng to (lồng Ø440 ≈ 840 px), mâm giặt ≈140 v/ph quay ≈1 s · nghỉ ≈0,5 s · quay ngược; mũi tên trắng lớn ôm mép trước mâm đổi chiều mỗi lần đảo; nước cuộn vòng (xanh), quần áo lăn theo. Sáng: mâm, mũi tên, dòng nước | "≈40 lần/phút" (phụ "mâm ≈140 v/ph") · Mâm giặt, Dòng nước |
| 3 | 15–22,5 s | "Đổi bên tụ → / động cơ quay ngược" (làm chậm ×125) | Hình động cơ 2 cuộn giống hệt nhau + công tắc + tụ. 15,8 s công tắc sang tiếp điểm trái: cuộn A nối thẳng (cam), cuộn B qua tụ (xanh ngọc), rôto quay ngược kim; 18,3 s công tắc mở, rôto chậm lại; 19,0 s công tắc sang phải: tụ chuyển sang cuộn A, rôto quay xuôi kim. Sáng: công tắc, tụ, cuộn đang qua tụ, rôto + 2 mũi tên trắng | không số · Tụ, Cuộn qua tụ (đổi đích theo công tắc) |
| 4 | 22,5–31 s | "Ly hợp: giặt / hay vắt" (làm chậm ×20) | Hình cắt phần dưới thùng (k 2,3 px/mm). Giặt: băng phanh (vàng, 2 mũi tên ép) giữ trống phanh, lồng đứng yên, chỉ mâm quay. 25,6 s động cơ tắt; 26,1 s mô-tơ xả kéo cần (mũi tên vàng): van xả mở, nước chảy xuống ống, băng phanh nhả (thấy khe hở), thanh khoá trượt ngang hộp số; 27,5 s động cơ chạy lại (tăng tốc 3 s), cả lồng (lỗ trên thành lồng, ống trục) quay. Nước trong lồng (xanh dương nhạt): lúc giặt có vệt dòng chảy theo mâm; van mở → mực nước hạ; lúc vắt nước còn lại leo lên thành (mặt cong) và chảy qua lỗ xuống khe giữa lồng và thùng | không số · Phanh giữ lồng → Phanh nhả ra; Chỉ mâm quay → Cả lồng quay; Mô-tơ xả kéo (25,6–28,1 s); ≤ 3 nhãn cùng lúc |
| 5 | 31–39 s | "Vắt: cả lồng quay / 700 vòng/phút" (tua nhanh ×60 khi tăng tốc 31,6–33,6 s, rồi làm chậm ×25) | Nhìn từ trên: đống đồ dạt ra thành vòng sát thành lồng; giọt nước bay thẳng theo tiếp tuyến qua lỗ, chạm thùng ngoài. Sáng: lồng có lỗ, giọt nước, vòng đồ | "≈120 g" (vàng, phụ "≈120 lần trọng lực") · Nước văng qua lỗ, Vải ép vào thành |
| 6 | 39–48 s | dòng 1 đỏ "Dồn một bên → rung"; 44,3 s dòng 1 mờ, dòng 2 xanh bạc hà "Trải đều → vắt êm" (tốc độ thật, ≈100 v/ph) | Nhìn từ trên: cục đồ đỏ một bên (nhãn khi lồng còn đứng, 39,4–41,0 s); 40,6 s lồng quay, thùng lắc vòng to dần, mũi tên vàng kéo lệch tâm; 42,6 s thùng chạm vách và công tắc chống rung (góc sau-phải, sáng đỏ), 3 tiếng bíp, máy dừng; 44,3–44,9 s quần áo trải đều; 45 s quay lại êm | "E3" (đỏ, phụ "máy dừng, báo lỗi", 42,75–44,3 s) · Đồ dồn một bên, Công tắc chống rung, rồi Trải đều |
| 7 | 48–55 s (7 s) | "Đảo chiều để giặt, / quay nhanh để vắt" (tốc độ thật) | Máy nhìn ngoài, nắp mở, 5 món đồ bay từ lồng lên dây phơi (48,6–50,4 s), nắp đóng; đồ ẩm nhỏ giọt trên dây. Giữ yên ≥ 4 s | dòng kết quả "Sạch và gần khô" (46 px) + "52 phút · ≈100 đ tiền điện" (32 px) + tên kênh |

Tự kiểm tra §1b (che tiêu đề, nhìn 1 giây; đã quét khung mỗi 1,5 s của bản render): 1 máy + đồ rơi vào, rồi ngón tay ở nút Start · 2 mâm giặt sáng + mũi tên trắng đổi chiều + "≈40 lần/phút" · 3 tụ phát sáng xanh ngọc + cuộn xanh ngọc + mũi tên quanh động cơ đổi chiều · 4 băng phanh vàng → mũi tên vàng ở mô-tơ xả → lồng quay · 5 vòng giọt nước xanh quanh lồng + "≈120 g" · 6 cục đồ đỏ + mũi tên vàng + công tắc đỏ + "E3", rồi vòng đồ đều · 7 quần áo trên dây phơi.

## Màu
- Cam: dòng điện (dây, cuộn nối thẳng, vòng sáng quanh động cơ đang chạy).
- Xanh ngọc: dòng đi qua tụ (cùng ký hiệu video quạt).
- Vàng: lực (băng phanh ép, mô-tơ xả kéo, lực lệch tâm, "≈120 g").
- Xanh dương: nước (dòng nước, nước trong ống xả, giọt nước văng).
- Đỏ: chỉ cho cảnh báo (cục đồ dồn, chỗ va, công tắc chống rung khi bị chạm, "E3", dòng tiêu đề cảnh 6).
- Xanh bạc hà: đã ổn ("Trải đều → vắt êm", "Sạch và gần khô").

## Bố cục
- Chữ chỉ trong y 288–1248, x 120–888; dưới y 840 chữ chỉ tới x 760. Dưới y 1248 chỉ có hình vẽ; hình vẽ kéo xuống tới đáy khung (sàn, đáy vỏ máy, dây phơi + máy).
- Chữ nhỏ nhất 32 px (tag tốc độ, dòng chủ đề, chú thích số, tên kênh). Tiêu đề 68 px, số chính 80–88 px, nhãn 36 px.
- Tiêu đề, nhãn, số cắt gọn đúng mốc cảnh; hình mờ ra 0,15 s trước mốc, hình mới hiện 0,05–0,25 s sau mốc.

## Kỹ thuật
- Đồng hồ chung `mg-time.js` (`window.MG`): mốc cảnh `S`, sự kiện `T`, nhịp giặt ±140 v/ph (1 s quay / 0,5 s nghỉ), rơle/công tắc + dòng hai cuộn + từ trường + rôto (×125), động cơ cảnh ly hợp (×20), vắt 0 → 700 v/ph (×25), lệch tâm ≈100 v/ph + quỹ đạo thùng; góc mâm/lồng/rôto tích phân bước 1 ms; `EVENTS` cho tiếng.
- `index.html`: `machineOut`, `machineCut`, `drive4`, `topView`, `motorSec` trả về `parts` có tên; `compose` làm mờ phần ngoài `focus`. Phóng to bằng hình học (k px/mm), không dùng camera CSS ở các cảnh có nhãn, nên đường chỉ luôn trúng bộ phận. `render(t)` vẽ lại toàn bộ SVG; timeline GSAP gốc chỉ đẩy biến thời gian.
- Âm thanh: `node tools/audio.mjs` → `audio-raw.wav`, rồi (≈ −15,0 LUFS, đỉnh −1 dBFS, không có khoảng lặng > 1 s ở −40 dB):

  `ffmpeg -y -i audio-raw.wav -af "volume=2.0dB,alimiter=limit=0.89:level=false" audio.wav`

  Chỉ âm có cao độ: nhạc nền Sol trưởng 90 BPM; tiếng thịch khi đồ rơi, cạch nắp, tách + 2 tiếng bíp nút Start; tiếng ù 100/200 Hz + tiếng rít theo nhịp giặt, tách rơle mỗi lần đảo, tiếng nước có cao độ; tông từ trường E4 lia trái/phải theo từ trường; cạch khi mô-tơ xả kéo, tiếng nước xuống ống; tông vắt cao dần theo tốc độ lồng, tiếng giọt nhỏ; tiếng thịch mỗi vòng khi lệch tâm, tiếng va, 3 tiếng bíp; nốt lên mỗi món đồ lên dây, nốt kết; tiếng lướt có cao độ ở mỗi mốc cảnh.

## Chỗ ước lượng / thoả hiệp
- Kích thước lồng, mâm, thùng ngoài là ước lượng theo máy 8 kg.
- ≈140 v/ph (1 400 ÷ 2 ÷ ≈5; bằng sáng chế cho 120–150) và nhịp ≈1 s / ≈0,5 s lấy từ bằng sáng chế, không phải số của đúng mẫu máy. ≈40 lần đảo/phút = 60 ÷ 1,5 s.
- Động cơ vẽ kiểu 2 cực đơn giản (máy thật 4 cực); v2 bỏ dòng chú thích "hình 2 cực đơn giản" vì trên hình không còn số vòng quay động cơ nên không còn mâu thuẫn. Công tắc vẽ là một lưỡi đảo; trên bo mạch thật là 2 rơle/triac "thuận / nghịch" không bao giờ đóng cùng lúc. Chiều quay của rôto trên hình là nhìn từ dưới (động cơ treo dưới đáy thùng) — không ghi chữ vì cảnh chỉ nói "quay ngược".
- Ly hợp vẽ dạng sơ đồ: đúng thứ tự tác động (một lần kéo của mô-tơ xả: mở van, nhả phanh, khoá trục) theo bằng sáng chế, không phải hình dạng chi tiết thật; chưa xác nhận cho đúng mẫu AW-M905BV. Cảnh 4 vẽ nước trong lồng mờ (độ mờ 0,28) để có chuyển động lớn (stillcheck) và để thấy van mở thì nước rút; mực nước rút trong ≈2 s là nén thời gian — ở tốc độ làm chậm ×20 quá trình xả thật sẽ dài hàng chục phút.
- "≈120 g" tính cho r ≈ 0,22 m, 700 v/ph; viết phụ "≈120 lần trọng lực" để không đọc nhầm thành gam.
- Cảnh lệch tâm chạy ở ≈100 v/ph (tốc độ thật, gần cộng hưởng của thùng); lực ≈540 N ở 700 v/ph không còn ghi trên hình (là số thứ hai, lại không khớp tốc độ đang chiếu). Khe hở thật giữa thùng và vỏ nhỏ (≈15 mm) nên độ lắc nhìn thấy nhỏ, có chấm đỏ ở chỗ chạm. Công tắc chống rung đặt ở góc sau-phải để nhãn và số "E3" nằm trong vùng chữ; vị trí thật tuỳ máy ("dưới nắp trên").
- E3 là mã lỗi Toshiba theo tài liệu người bán; hãng khác dùng mã khác.
- Cảnh 6 có hai ý nối nhau (lỗi → cách sửa) dưới một tiêu đề hai dòng; ý thứ hai chỉ ≈3,7 s (44,3–48 s) — ngắn hơn mức 5 s, chấp nhận vì nó là kết quả trực tiếp của ý thứ nhất.
- ≈100 đ tiền điện từ 4,15 Wh/kg × 8 kg = 33 Wh (nhãn năng lượng), giá bậc 3; không dùng 400 W × 52 phút.
- Tag cảnh 7 "tốc độ thật" dù đồ bay lên dây phơi là cách nói hình ảnh (giữ như v1, đã được duyệt).
- Giọt nước bay được vẽ trong khung đã làm chậm ×25; lúc tăng tốc chỉ có tag "tua nhanh ×60", sau đó chỉ có "làm chậm ×25" (mỗi lúc một tag).

## Kiểm tra
```
node tools/layoutcheck.mjs 0.05     # vùng an toàn, cỡ chữ ≥ 30 px, đường chỉ không cắt chữ/nhau/không sát < 24 px, chữ không chồng chữ
npx hyperframes@0.10.9 check
npx hyperframes@0.10.9 render --output renders/final.mp4
python3 ../../channel/stillcheck.py renders/final.mp4
ffmpeg -nostats -i renders/final.mp4 -af ebur128=peak=true -f null -
ffmpeg -nostats -i renders/final.mp4 -af silencedetect=n=-40dB:d=1 -f null -
```

Kết quả lần render cuối: check 0 lỗi (1 cảnh báo composition_file_too_large, 7 info container_overflow); layoutcheck PASS; stillcheck PASS; −15,0 LUFS, đỉnh thật −1,0 dBFS; silencedetect: không có đoạn lặng.
