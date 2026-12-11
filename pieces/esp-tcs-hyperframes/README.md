# Cân bằng điện tử ESP và kiểm soát lực kéo TCS — HyperFrames

Video dọc 1080×1920, 30 fps, **69 giây**, không lời, chữ tiếng Việt. Nhạc nền, âm có cao độ và vài âm thật đặc trưng, ngắn, gắn với sự kiện trên hình (ngoại lệ HYPERFRAMES.md §4). Kênh "Vạn vật vận hành như thế nào". Làm tiếp video ABS (`../abs-nguyen-ly-hyperframes/`), cùng xe tham chiếu Toyota Vios 1.5 (không ghi tên hãng trên hình), cùng cách vẽ xe nhìn từ trên, vòng răng + cảm biến, van điện từ (đóng = cửa chặn trắng đặc + chữ đỏ "ĐÓNG", mở = rãnh thông + chấm dầu chạy + chữ xanh "MỞ").

Viết theo HYPERFRAMES.md:
- §1b, **video so sánh hai hệ thống**: cảnh danh mục mở đầu (ABS · TCS · ESP, chung một bộ chấp hành), mỗi cảnh chi tiết có dòng vị trí "TCS · 1/2" (vàng cam) / "ESP · 2/2" (tím), thẻ kết quay lại danh mục. Mỗi cảnh một ý, một điểm nhìn, ≤ 3 nhãn, một số chính, phần không nói tới mờ ~35 %.
- §2: vật chính và chữ trên y 1500; chữ trong y 288–1248, x 120–888 (dưới y 840 chỉ tới x 760); nửa dưới không có phần chính ở x > 960.

Số liệu từ `research.md` (§2 TCS, §3 ESP, §4 hiệu quả). Không nói gì về luật Việt Nam (không có quy định bắt buộc ESC cho xe con).

## Màu = nghĩa
- **xanh dương** = dầu phanh / áp suất phanh (càng sáng càng cao), lực phanh
- **vàng cam** = nhóm TCS, mô men động cơ (chấm trên bán trục)
- **tím** = nhóm ESP, mô men xoay thân xe
- **đỏ** = quay trơn, trượt, nguy hiểm, giá trị "thật" sai lệch
- **xanh bạc hà** = bám đường, hướng muốn đi, đúng đường

Mỗi cảnh: dòng vị trí 32 px + tiêu đề 64 px + đúng một dòng phụ 34 px (≤ 36 ký tự), pill tốc độ ("tốc độ thật" / "chậm lại" / "dừng hình"), số chính 88 px, nhãn 36 px.

## Các cảnh
| # | Thời gian | Vị trí · tiêu đề / dòng phụ | Số chính | Hình chính · phần mới | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–6,5 s | HỆ THỐNG PHANH · "ABS · TCS · ESP" / "Chung một bộ chấp hành" | — | Danh mục: xe nhìn từ trên (thân mờ), bộ chấp hành sáng xanh ở khoang máy, ống phanh xanh tới 4 bánh có chấm dầu chạy. Ba dòng lần lượt sáng (dòng trước mờ đi): **ABS** "khi phanh · đã xem" (4 bánh loé xanh) → **TCS** "khi tăng tốc" (bánh trước trái viền cam, quay) → **ESP** "khi vào cua" (mũi tên xoay tím quanh xe). Đủ ba dòng giữ 4,2–6,5 s (ánh sáng mờ lướt, camera tiến nhẹ). Phần mới: bộ chấp hành chung | "bộ chấp hành" |
| 2 | 6,5–13,5 s | TCS · 1/2 · "Bánh quay trơn" / "Xe đứng im dù đạp ga" | "30 km/h" (đỏ) + "xe: 0 km/h" | Ngoài trời, tốc độ thật: xe đứng trên đường bê tông (dốc 6 % — không vẽ độ dốc), bánh trước trái trên vũng bùn quay nhoè, viền đỏ, bùn văng ra sau (lốp vẽ đè lên vũng bùn, luôn thấy); bánh trước phải đứng yên. Bóng mây trôi, camera tiến 3 %/s | "bùn trơn", "bánh bám" |
| 3 | 13,5–20,5 s | TCS · 1/2 · "Trước nhanh, sau đứng" / "ECU so tốc độ bánh trước – sau" | "262 / 0" + "v/ph · trước / sau" → đỏ "quay trơn!" (17,7 s) | Chậm lại: hai bánh (trước trên, sau dưới) có vòng răng 48 răng + cảm biến; khung ECU với hai dải xung: "trước" xung dày (cam), "sau" đường phẳng. Phần mới: so sánh cảm biến trước – sau | "cảm biến" |
| 4 | 20,5–28 s | TCS · 1/2 · "Bơm tự tạo áp suất" / "Không cần đạp phanh" | "≈22 bar" + "phanh bánh quay trơn" | Sơ đồ bộ chấp hành (một kênh): xi lanh chính mờ (chân đang đạp ga). 22,1 s **van cắt** đóng (cửa chặn, viền đỏ, "ĐÓNG"); **van hút** hiện "ĐÓNG" ≈1 s rồi 23,6 s mở ("MỞ"); 24,0 s **bơm** quay, dầu chạy từ bình qua van hút, bơm, vào nhánh bánh; đồng hồ lên ≈22 bar, đĩa phanh bánh trước trái chậm dần. Phần mới: van cắt + van hút | "van cắt: MỞ/ĐÓNG", "van hút: ĐÓNG/MỞ", "bơm" |
| 5 | 28–37 s | TCS · 1/2 · "Phanh bánh quay trơn" / "Vi sai dồn lực sang bánh bám" | "≈3×" + "lực kéo" (31,1 s) → "xe: 0 → chạy" (33,5 s) | Cùng góc nhìn cảnh 2 nhưng phóng 2,6× vào cầu trước, thân xe mờ, thấy máy + hộp số + vi sai + hai bán trục. 29,1 s càng phanh bánh trái sáng xanh, bánh thôi quay trơn; 29,6 s puli máy chậm lại (giảm ga, tiếng máy hụt; đường chỉ "giảm ga" đi từ trên xuống, không cắt qua máy). Chấm cam trên hai bán trục to lên bằng nhau; mũi tên lực kéo bánh phải dài từ 1× (khung nét đứt) lên ≈4,8×, tổng lực cả cầu ≈3×; giữ ≈1,5 s. 32,6 s ba nhãn mờ đi; 33,0–34,2 s camera lùi; từ 33,3 s xe leo lên (1 m/s², ≈6,8 m ≈ 1,6 thân xe tới hết cảnh) để lại vệt bùn nâu sau hai bánh trái, **tốc độ thật**, giữ ≥2,5 s | "phanh", "giảm ga", "bánh bám" |
| 6 | 37–43,5 s | ESP · 2/2 · "Vào cua: văng đuôi" / "Đường ướt, không có ESP" | "60 km/h" | Ngoài trời, tốc độ thật, camera quay theo làn: cua trái R 50 m, mặt đường ướt (vệt bóng). 39,0 s đuôi văng ra ngoài (góc trượt tới 28°, xe trôi ra 1,4 m), lốp sau viền đỏ, tiếng rít; nét đứt trắng "hướng lái" theo làn, đường đỏ đường xe thật lao ra khỏi đường, hai bóng xe nét đứt đỏ xoay 55° và 125° dọc đường đỏ (= xoay vòng). 40,6 s dừng hình tới hết cảnh | "hướng lái", "đuôi văng" |
| 7 | 43,5–51 s | ESP · 2/2 · "Xe xoay quá nhanh" / "ECU so góc lái với cảm biến xoay" | "≈28 °/s" (đỏ) + "tay lái muốn ≈19 °/s" (xanh) | Vô lăng quay 44° với vòng cảm biến góc lái (xanh); chip cảm biến xoay có mũi tên quay (đỏ); đồng hồ tốc độ xoay 0–40 °/s: kim xanh tới 19, kim đỏ tới 28, khoảng chênh 19–28 tô đỏ nhấp nháy. Phần mới: cảm biến góc lái + cảm biến xoay | "cảm biến góc lái", "cảm biến xoay" |
| 8 | 51–59 s | ESP · 2/2 · "Phanh bánh ngoài cua" / "Mô men kéo đuôi xe về" | "≈2.200 N·m" (tím) | Chậm lại (×0,25), xe to (72 px/m), lốp vẽ đè lên thân, từ tư thế dừng hình cảnh 6. 52,1 s chỉ lốp **trước phải** (trước, phía ngoài cua) sáng xanh + mũi tên lực phanh xanh bắt đầu từ chính lốp đó hướng ra sau; 52,8 s mũi tên cong tím quanh trọng tâm; 53,1–55,9 s góc trượt về 0, đường đỏ mờ đi, nét "hướng lái" chuyển xanh bạc hà. 55,5 s nhả phanh: mũi tên phanh, mũi tên cong và nhãn mờ đi; 55,6 s hiện "≈28 → 19 °/s" | "bánh trước ngoài", "mô men xoay" |
| 9 | 59–69 s | HỆ THỐNG PHANH · "Xe đi đúng đường cua" / "Đèn nháy: hệ thống đang làm việc" → thẻ kết từ 64,0 s: "ABS · TCS · ESP" / "Cảm biến → ECU → phanh từng bánh" | "25 lần/giây" + "ESP kiểm tra hướng xe" (thẻ kết) | Tốc độ thật trên cùng khúc cua (5 s): 60,0 s đuôi chớm trượt (6°) và được giữ lại; đèn báo trượt to (×1,5) nháy vàng 59,4–63,6 s kèm tiếng bíp ngắt quãng. Thẻ kết (5 s) = quay lại danh mục cảnh 1, ba dòng ghi kết quả: "ABS phanh không bó cứng", "TCS tăng tốc không quay trơn", "ESP vào cua không văng đuôi"; ánh sáng mờ lướt qua nền | — |

Mỗi cảnh chỉ một phần mới: 1 bộ chấp hành chung · 2 không (cả xe) · 3 so cảm biến trước/sau · 4 van cắt + van hút · 5 vi sai/bán trục (từ video vi sai) · 6 không (cả xe) · 7 cảm biến góc lái + cảm biến xoay · 8 phanh một bánh thành mô men xoay · 9 đèn báo trượt, rồi danh mục.

Đã bỏ theo thứ tự rút gọn trong research.md: ô phụ "thiếu lái → phanh bánh sau phía trong" ở cảnh 8; đèn báo trượt ở cảnh 5 và 8 (chỉ còn tiếng bíp, đèn chỉ xuất hiện ở cảnh 9). Giảm mô men động cơ chỉ vẽ nhẹ (puli chậm lại + nhãn "giảm ga" + tiếng máy hụt). Cảnh "TCS tác động" được tách làm 4 (bơm) + 5 (vi sai) như gợi ý "nếu được ~70 s".

## Vòng sửa 1 (REVIEW1.md)
- MUST 1: cảnh 5 kéo dài tới 37 s; nhãn mờ trước (32,6 s), rồi camera lùi và xe leo khỏi bùn ở tốc độ thật ≥2,5 s (≈6,8 m, vệt bùn nâu phía sau); dưới "≈3×" đổi thành "xe: 0 → chạy".
- MUST 2: cảnh 8 vẽ lốp đè lên thân, chỉ lốp trước phía ngoài sáng xanh (quầng mạnh hơn), mũi tên phanh bắt đầu từ lốp đó, nhãn "bánh trước ngoài".
- SHOULD đã làm: mũi tên phanh + mũi tên cong mờ khi xe thẳng hàng, thêm "≈28 → 19 °/s"; "van hút: ĐÓNG" ≈1 s trước khi MỞ; lốp bánh quay trơn luôn thấy trên vũng bùn; cảnh kết quả 5 s, đèn báo to ×1,5 nháy 4,2 s; đường chỉ "giảm ga" không cắt máy; thẻ kết "ESP kiểm tra hướng xe"; danh mục đủ ba dòng giữ ≈2,3 s; đường đỏ không ESP có bóng xe xoay vòng (cảnh 6; ở cảnh 8 bỏ bóng xe để không lẫn với nhãn).
- Tổng dài 66 → 69 s.

## Vòng sửa 2 (REVIEW2.md)
- MUST (51–55 s): lốp trước phía ngoài tô xanh phanh đặc, viền sáng + quầng ≈1,5×; mũi tên phanh bắt đầu sau lốp ≈13 px; đường chỉ "bánh trước ngoài" dừng ở mép trước lốp, không chấm; viền đỏ hai lốp sau tắt lúc 51,45 s; đường đỏ không ESP mờ hết lúc ≈51,75 s (trước khi phanh 52,1 s).
- SHOULD: số chính cảnh 5 giữ "≈3×" + "lực kéo", thêm dòng "xe: 0 → chạy" bên dưới (33,5 s); nhãn "mô men xoay" đặt ngay cạnh mũi tên cong (đứng yên, đường chỉ ngắn); camera cảnh 5 đi theo xe một phần từ 2,5 m nên xe không chui vào dải tiêu đề lúc 36–37 s.

## Kỹ thuật
- `esp-time.js` (`window.ET`): đồng hồ chung cho hình và tiếng. Mốc cảnh `S`, sự kiện `T`.
  - TCS: tốc độ mặt lốp bánh trước trái `vFL` (30 km/h khi quay trơn, cảnh 5 phanh về tốc độ xe), xe leo dốc `vCar5`/`dCar5` (1,0 m/s² từ 33,3 s), áp suất bơm `p4` (0 → 22 bar trong 24,2–26,2 s), vòng tua máy `rpm` (2 000 → 1 150 v/ph khi TCS cắt máy).
  - ESP: quãng đường trên làn `arcS` (làn ngoài, bán kính 51,75 m; cảnh 8 nối tiếp chỗ cảnh 6 dừng), góc trượt `beta`, độ trôi ra ngoài `drift`, phanh bánh ngoài `espBrake`, đèn báo `slipLight`.
  - Bảng tích phân 1/2400 s cho quãng lăn của lốp, góc quay vòng răng và quãng đường trên cua. `EVENTS` cho tiếng.
- `index.html`: `render(t)` vẽ lại toàn bộ SVG (tất định); timeline GSAP chỉ đẩy biến thời gian.
  - `carTop` (xe từ trên, giống video ABS, thêm: bánh quay nhoè, viền đỏ khi trượt, quầng + càng phanh xanh khi bị phanh, phần bên trong xe vẽ đè khi thân mờ).
  - Camera lớp hình `DR` (screen = A + z·(p − C)); đầu đường chỉ của nhãn đi qua `Zp()`.
  - Cảnh cua: toạ độ cực quanh tâm cua, camera quay theo tiếp tuyến làn (`CWp`), cỏ là các ô cố định theo thế giới có độ sáng băm giả ngẫu nhiên, vệt nước cố định trên mặt đường.
  - `drift()`: bóng mây (ngoài trời) / ánh sáng mờ (cảnh sơ đồ, thẻ kết) trôi một chiều để khung giữ không bị đơ.
  - `FOC()` đánh dấu phần đang nói tới cho `tools/layoutcheck.mjs`.
- Âm thanh: `node tools/audio.mjs` → `audio-raw.wav`, rồi

  `ffmpeg -y -i audio-raw.wav -af "volume=1.0dB,alimiter=limit=0.89:level=false" audio.wav`

  - Nhạc nền Rê thứ 96 BPM (pad / bass / pluck), suốt video.
  - Máy: âm nổ 4 xi lanh f = 2·n/60 (2 000 v/ph → 67 Hz) + bồi âm; cảnh 5 tụt 2 000 → 1 150 v/ph kèm giật 9 Hz (đánh lửa trễ / cắt nhiên liệu).
  - Lốp quay trơn: 262 Hz đập theo vòng bánh 4,4 Hz; một tiếng bùn văng ngắn 0,7 s (nhiễu lọc dải, hạt giống cố định) lúc bánh bắt đầu quay.
  - Cảnh 3: tiếng tích theo răng vòng răng bánh trước (bánh sau im), bíp đôi lúc "quay trơn!".
  - Bơm: tiếng rít động cơ bơm 230 Hz rè 32 Hz khi bơm tạo áp (cảnh 4) và mỗi lần can thiệp (cảnh 5, 8, ≤ 1 s); tiếng "tách" van khi van cắt đóng, van hút mở, van phanh mở; âm áp suất lên 200 → 420 Hz.
  - Tiếng bíp đèn báo trượt 2 kHz ngắt quãng khi TCS/ESP làm việc (cảnh 5, 8) và theo nhịp đèn nháy (cảnh 9).
  - Cảnh 6: âm lăn bánh theo tốc độ, máy ≈2 500 v/ph, tiếng rít lốp ≤ 1 s khi đuôi văng, âm trầm khi dừng hình. Cảnh 7: hai âm 380 Hz (muốn 19 °/s) và 560 Hz (thật 28 °/s) chồng nhau nghe chỏi. Cảnh 8: chuỗi xung 25 Hz (ESP kiểm tra 25 lần/giây), âm trượt 560 → 380 Hz khi xe về đúng tốc độ xoay.
  - Nốt sáng ở số chính, dòng danh mục và nhãn; tiếng lướt có cao độ ở mỗi mốc cảnh; hợp âm kết.
- Render: `npx hyperframes@0.10.9 render --output renders/final.mp4` (`<audio id="mix" src="audio.wav">` được trộn sẵn vào mp4, h264 + aac).

## Kiểm tra (trên `renders/final.mp4`)
- `npx hyperframes@0.10.9 check`: passed, 0 lỗi; 1 cảnh báo composition_file_too_large.
- `node tools/layoutcheck.mjs 0.05`: PASS. Kiểm tra chữ ≥ 30 px, vùng an toàn, không chồng chữ, đường chỉ không cắt chữ / không cắt nhau; phần đang nói tới (FOC, kể cả xe nhìn từ trên tính đủ 4 góc thân xe sau khi xoay và sau camera) kết thúc trên y 1500 và không vượt x 960 ở nửa dưới.
- `python3 ../../channel/stillcheck.py renders/final.mp4`: PASS.
- ffprobe: h264 + aac, 69,0 s. ebur128: −14,5 LUFS. silencedetect −40 dB / 1 s: không có đoạn lặng.
- Đã xem tờ ảnh mỗi 1,5 s (bản 69 s) và ảnh lớn ở 9 / 23 / 30,5 / 33,2 / 35 / 36,8 / 41,5 / 52,8 / 54,5 / 56,5 / 61 / 63 s.

## Chỗ chấp nhận / lưu ý số liệu
- TCS: bùn μ ≈ 0,1, dốc 6 %, mô men phanh 400 N·m là giá trị chọn [E]; "30 km/h" (262 v/ph ở 2 000 v/ph số 1), "≈22 bar", "≈3×" (692 → 2 020 N) là tính trên giá trị chọn [C on E] → ghi "≈". Mũi tên lực bánh phải vẽ đúng tỉ lệ 346 → 1 670 N; "≈3×" là tổng lực kéo cả cầu.
- Tên van theo sổ tay Toyota (master cut / reservoir cut, sơ đồ Avalon 2014); bộ chấp hành Vios giả định tương tự [E]. Sơ đồ vẽ một kênh, không vẽ van giữ áp/giảm áp của bánh đó (luôn mở/đóng trong pha tăng áp).
- ESP: 60 km/h, R 50 m → "≈19 °/s" là v/R [C]; "≈28 °/s", lực phanh 3 000 N, nửa vệt bánh 0,74 m là [E] → "≈2.200 N·m" [C on E], có "≈". Góc trượt 28° và độ trôi 1,4 m là minh hoạ. Cảnh 8 chậm ×0,25; thời gian sửa thật ≈0,13 s (tính, không ghi trên hình).
- "25 lần/giây" là số Bosch công bố cho ESP® [V], không phải số riêng của Toyota VSC. Không dùng con số hiệu quả (IIHS ≈½) để giữ một số chính ở thẻ kết.
- Xe hiện hành có phanh đĩa sau; góc nhìn từ trên không thấy đĩa/tang trống nên không mâu thuẫn. Không ghi tên hãng, không ghi luật Việt Nam.
- Dốc 6 % không vẽ được ở góc nhìn từ trên (chỉ đường sáng dần lên phía trên); dòng phụ "Xe đứng im dù đạp ga" mang ý chính.
- Cảnh 1: chữ "đã xem" nối video ABS trước. Vị trí bộ chấp hành trong khoang máy là minh hoạ.
- Tiếng rít lốp, tiếng bơm, tiếng bùn văng là âm tổng hợp, không phải bản ghi thật; mỗi lần ≤ 1 s và gắn với sự kiện.
- Bài Facebook: `facebook.md` (thân bài 390 ký tự, 5 hashtag).
