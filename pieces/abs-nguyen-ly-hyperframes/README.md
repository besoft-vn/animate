# ABS hoạt động thế nào — HyperFrames

Video dọc 1080×1920, 30 fps, **63 giây**, không lời, chữ tiếng Việt. Nhạc nền, âm có cao độ, và vài âm thật đặc trưng, ngắn, gắn với sự kiện trên hình: tiếng rít lốp bó cứng, tiếng "rrrr" ABS 15 Hz kèm tiếng rít bơm, tiếng "tách" van (ngoại lệ HYPERFRAMES.md §4). Kênh "Vạn vật vận hành như thế nào".

Viết theo HYPERFRAMES.md:
- §1b, thứ tự kiểu diesel: ngoài trời → bộ phận chính → cách nó chạy từng bước → ra ngoài. Mỗi cảnh một ý, một điểm nhìn, mỗi cảnh thêm đúng một phần.
- §2: vật chính và chữ nằm trên y 1500. Chữ trong y 288–1248, x 120–888. Nửa dưới không có gì quan trọng ở x > 960.

Chỉ nói về ABS; phanh thuỷ lực thường đã có ở video cũ `phanh-abs-hyperframes`. Số liệu lấy từ `research.md` §3, §4, §7. Xe: Toyota Vios 1.5, lốp 185/60R15 (bán kính lăn 0,3015 m → 880 vòng/phút ở 100 km/h). Không ghi tên hãng trên hình.

## Các cảnh
Màu = nghĩa (giữ suốt video):
- **xanh dương** = dầu phanh / áp suất (càng sáng càng cao)
- **vàng** = lực chân đạp
- **đỏ** = bó cứng / mất lái / cảnh báo
- pha ABS: **Giữ áp** xám trung tính · **Giảm áp** xanh ngọc · **Tăng áp** xanh bạc hà

Mỗi cảnh có:
- dòng chủ đề 32 px + tiêu đề 64 px + đúng một dòng phụ 34 px (≤ 36 ký tự)
- pill tốc độ ("tốc độ thật" / "chậm lại" / "nhanh dần")
- số chính 88 px, nhãn 36 px (≤ 3 nhãn), phần không nói tới mờ ~35 %

| # | Thời gian | Tiêu đề / phụ đề (chủ đề) | Hình chính · điểm nhìn | Số chính | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–7 s | "Phanh gấp, sao vẫn lái được?" / "nhờ ABS chống bó cứng" (HỆ THỐNG PHANH · tốc độ thật) | Đường 2 làn nhìn từ trên. Xe 100 km/h, camera lùi 36 → 26 px/m. Xe dừng chắn làn (đèn khẩn nháy) hiện ra phía trước. 3,6 s phanh gấp (ABS 0,9 g): đèn phanh, vệt lốp mờ ngắt quãng (mỗi chu kỳ 1/15 s một vệt), xe vừa phanh vừa đánh lái sang làn trái rồi dừng (6,75 s) | "100 km/h" | — |
| 2 | 7–15 s | "Bó cứng → mất lái" / "lốp trượt, không còn bám để lái" (KHÔNG CÓ ABS · tốc độ thật) | Cùng đoạn đường, không ABS. 8,5 s phanh, 8,62 s bốn bánh bó (viền đỏ) và để lại vệt đen liền. Bánh trước đã đánh 12°: cung nét đứt trắng "hướng lái" cong sang trái, mũi tên đỏ "xe trượt thẳng" dọc thân xe. 9,43 s xe đâm vào xe phía trước (≈74 km/h, vòng va chạm), camera tiến vào 26 → 42 px/m | "880" → "0" (đỏ), dòng nhỏ "vòng/phút bánh xe" | "hướng lái", "xe trượt thẳng" |
| 3 | 15–23 s | "Cảm biến báo sắp bó" / "ECU so tốc độ bánh với xe" (CẢM BIẾN TỐC ĐỘ · chậm lại) | Mặt một bánh: lốp/vành/đĩa mờ 35 %; vòng răng 48 răng sáng, răng đang qua cảm biến màu xanh ngọc. Camera tiến một chiều 3 %/s vào đầu cảm biến. Dây tín hiệu chạy tới khung ECU: dải xung vuông (răng/khe), rồi hai thanh tốc độ, xe (trắng) và bánh (xanh ngọc, sang đỏ khi trượt > 15 %, phần thiếu viền đỏ nét đứt). 18,6–21,6 s độ trượt tăng tới ≈20 % | "≈N %" (0 → 20) + "trượt" → đỏ "sắp bó cứng!" (21,0 s) | "vòng răng", "cảm biến" |
| 4 | 23–30 s | "Bước 1: giữ áp" / "van đóng, áp suất không tăng thêm" (BỘ CHẤP HÀNH · chậm lại) | Sơ đồ cắt chỉ một đường: xi lanh chính (mũi tên vàng = lực chân) → van giữ áp (thường mở) → càng phanh trên đĩa, có đồng hồ áp suất ở nhánh bánh. 25,0 s van đóng (cuộn dây đồng sáng, viền xám), đồng hồ đứng yên (vòng nét đứt xám). 25,5–27,6 s chân đạp mạnh hơn (mũi tên vàng to ra, ống phía xi lanh chính sáng hơn) nhưng kim không lên. Camera tiến 2 %/s | — | "xi lanh chính", "càng phanh" (tắt sau 25,9 s), "van giữ áp" |
| 5 | 30–38 s | "Bước 2: giảm áp" / "xả dầu, bánh quay trở lại" (BỘ CHẤP HÀNH · chậm lại) | Camera lùi nhẹ trong 0,6 s rồi tiến tiếp; van giữ áp mờ. 30,3 s thêm van giảm áp (thường đóng) + bình tích áp. 31,2–33,4 s van mở (viền xanh ngọc), dầu xanh ngọc chạy về bình, kim tụt, mũi tên quay của đĩa dài ra và chuyển xanh bạc hà (bánh quay lại). 34,3 s thêm bơm (hai phần trước mờ đi): cánh bơm quay, dầu xanh bạc hà chạy từ bình về phía xi lanh chính, mũi tên vàng giật nhẹ (chân cảm thấy bàn đạp rung) | — | "van giảm áp", "bình tích áp", "bơm" |
| 6 | 38–48 s | "Bước 3: tăng áp" / "rồi lặp lại, mỗi bánh một cặp van" (BỘ CHẤP HÀNH · chậm lại → nhanh dần → tốc độ thật) | 38,5 s van giữ áp mở lại (viền xanh bạc hà), áp suất lên lại, 40,8 s giữ. 41,2 s sơ đồ mờ, thay bằng đồ thị: thang trượt 0–30 % (dải 10–20 % xanh bạc hà, trên 20 % đỏ) với chấm trượt, và nét áp suất răng cưa trên nền màu pha (xám / xanh ngọc / xanh bạc hà), có vạch đỏ nét đứt ngưỡng bó. 42,3–46,2 s chu kỳ tăng từ 0,6 Hz lên 15 Hz (pill "nhanh dần" → "tốc độ thật"), chấm trượt dao động trong dải 10–20 % | "≈15 lần/giây" (46,3 s) | thẻ trục "trượt", "áp suất", "10–20 %" |
| 7 | 48–63 s | "Nhả – nhấp phanh → vẫn lái được" / "≈15 lần/giây, bánh không bó cứng" (CÓ ABS · tốc độ thật) | Lại ngoài trời, cùng tình huống cảnh 1 nhưng chậm hơn: 50,0 s phanh gấp có ABS, bánh vẫn lăn, vệt mờ ngắt quãng, xe đánh lái vòng qua xe chắn đường và dừng ở 53,15 s. Camera lùi dần 26 → 16,5 px/m (không dừng). Thước xanh bạc hà ở lề trái từ vạch đạp phanh tới vạch dừng. 56,4 s xe chạy tiếp, camera bám theo. Tiêu đề đứng 15 s (kết ≥ 4 s) | "≈44 m" + "quãng phanh" (53,4–57,0 s) | — |

Mỗi cảnh chỉ một phần mới:
1. cả xe
2. bánh bó (không có phần mới)
3. vòng răng + cảm biến + ECU
4. van giữ áp
5. van giảm áp + bình tích áp, rồi bơm
6. không thêm phần (chu kỳ lặp)
7. không thêm (cả xe)

## Kỹ thuật
- `abs-time.js` (`window.AN`): đồng hồ chung cho hình và tiếng.
  - Mốc cảnh `S`, sự kiện `T`.
  - Tốc độ xe `vCar`: ABS 0,9 g; bó cứng 0,75 g; chạy tiếp sau `go7`. Tốc độ bánh `vWheel` / `nWheel`.
  - Bảng tích phân 1/2400 s: quãng đường `dist` (đặt lại ở đầu cảnh 2 và 7), góc bánh `angW`.
  - Đường đánh lái `lat()`: đổi làn 3,5 m giữa 2 và 16 m sau điểm phanh.
  - Chu kỳ ABS: tần số `fCyc` tăng theo hàm mũ 0,6 → 15 Hz, pha tích phân `cycPos`. Mỗi chu kỳ: 20 % giữ, 25 % giảm, 55 % tăng.
  - `abs(t)` trả về áp suất xi lanh chính / bánh, trạng thái 2 van, bình tích áp, bơm, độ trượt, pha.
  - Danh sách `EVENTS` cho tiếng.
- `index.html`: `render(t)` vẽ lại toàn bộ SVG, tất định; timeline GSAP chỉ đẩy biến thời gian.
  - Đường nhìn từ trên (`roadCam`, `road`, `carTop`): toạ độ thế giới X = mét sang trái, Y = mét về phía trước.
  - Cỏ là các dải 4 m có độ sáng giả ngẫu nhiên (băm theo vị trí, không đổi giữa các khung). Như vậy chuyển động của camera/xe luôn đọc được, không bị trùng nhịp như sọc đều.
  - Mặt bánh `wheelFace` + `sensor`, khung ECU.
  - `actuator()`: xi lanh chính, van điện từ `valve()`, đồng hồ `gauge()`, bình tích áp, bơm, đĩa + càng. Mỗi phần có độ mờ riêng.
  - `chart()` của cảnh 6 nằm ở lớp màn hình.
  - Camera tiến bằng lớp `DR`: cảnh 3 3 %/s quanh đầu cảm biến; cảnh 4–6 2–2,5 %/s mỗi cảnh, lùi nhẹ 0,6 s ở đầu bước mới. Đầu đường chỉ của nhãn đi qua `Zp()` nên luôn bám đúng chi tiết.
  - `FOC()` đánh dấu phần đang nói tới để `tools/layoutcheck.mjs` kiểm tra y 1500 và x 960.
- Âm thanh: `node tools/audio.mjs` → `audio-raw.wav`, rồi

  `ffmpeg -y -i audio-raw.wav -af "volume=1.5dB,alimiter=limit=0.89:level=false" audio.wav`

  - Nhạc nền La thứ 96 BPM (pad / bass / pluck).
  - Ngoài trời: âm lăn bánh có cao độ theo vòng quay bánh, gió, máy.
  - Cảnh 2: tiếng rít lốp, gồm âm 1,9 kHz + nhiễu lọc dải có hạt giống cố định (rng 4242), từ lúc bó tới va chạm, rồi tiếng "thụp".
  - Cảnh 3: tiếng tích 2,3 kHz theo răng qua cảm biến, âm cảnh báo trượt lên 300 → 600 Hz, bíp đôi 880 Hz lúc "sắp bó cứng!".
  - Cảnh 4–6: tiếng "tách" van ở mỗi lần đổi pha khi chu kỳ còn chậm (< 4 Hz), âm trượt xuống 520 → 150 Hz khi xả dầu, tiếng rít bơm 262 Hz (giật 3,2 Hz theo nhịp bàn đạp).
  - Tiếng "rrrr" ABS: mỗi chu kỳ một nhịp 110 Hz + tiếng tích 1,6 kHz. Dùng ở cảnh 6 khi chu kỳ nhanh lên, và ở cảnh 1/7 lúc phanh có ABS (15 Hz, kèm tiếng bơm).
  - Nốt sáng ở số chính và nhãn, tiếng lướt có cao độ ở mỗi mốc cảnh, hợp âm kết.
- Render: `npx hyperframes@0.10.9 render --output renders/final.mp4`. `<audio id="mix" src="audio.wav">` được trộn sẵn vào mp4 (h264 + aac).

## Kiểm tra (trên `renders/final.mp4`)
- `npx hyperframes@0.10.9 check`: passed, 0 lỗi.
  - 1 cảnh báo composition_file_too_large.
  - Các cảnh báo line_unread cho số "≈N %" đang đếm lên ở cảnh 3: đây là số chạy, cố ý. Số cuối "≈20 %" đứng ≥ 2 s.
- `node tools/layoutcheck.mjs 0.05`: PASS. Kiểm tra: chữ ≥ 30 px, trong vùng an toàn, không chồng chữ, đường chỉ không cắt chữ, phần đang nói tới kết thúc trên y 1500 và không nằm ở x > 960 nửa dưới.
- `python3 ../../channel/stillcheck.py renders/final.mp4`: PASS.
- ebur128: −14,8 LUFS (63,0 s). silencedetect −40 dB / 1 s: không có đoạn lặng.
- Đã xem tờ ảnh mỗi 1,5 s và ảnh lớn ở 16 / 22,8 / 29,9 / 37,9 / 41,0 / 62,75 s.

## Chỗ chấp nhận / lưu ý số liệu
- "≈44 m" là quãng phanh tính theo mô hình 0,9 g từ 100 km/h (43,7 m), không gồm thời gian phản xạ. Báo chí đo Vios ≈43,1 m. Ghi "≈" vì là giá trị ước tính.
- "≈15 lần/giây": sổ tay kỹ thuật Toyota ghi "tới 15 lần mỗi giây" [V], nên ghi "≈" vì tần số thật thay đổi theo mặt đường. Dải trượt 10–20 % là giá trị điển hình (Toyota ghi 10–30 %) [E]. Báo chí đo Vios 43,1 m là số tìm được qua tìm kiếm, chưa mở được trang gốc.
- "880 vòng/phút" tính từ bán kính lăn 0,3015 m; ngưỡng "≈20 %" sắp bó là [E].
- Vòng răng 48 răng là [E]. Loại cảm biến (từ thụ động hay Hall chủ động) chưa kiểm cho Vios, nên hình vẽ chung, không ghi loại.
- Cảnh 3–6 là chậm lại (pill "chậm lại"). Tốc độ quay bánh trên hình được phóng to cho dễ thấy (`wVis`). Đồng hồ áp suất không ghi số bar (không có số chính thức), chỉ có vạch đỏ = ngưỡng bó.
- Sơ đồ bộ chấp hành vẽ cho **một** bánh (một cặp van). Xe thật có 4 kênh và cùng một bơm; phụ đề cảnh 6 nói "mỗi bánh một cặp van". Bỏ: van chuyển mạch / ESC, cảm biến gia tốc, phân phối lực phanh EBD.
- Vị trí xe chắn đường (22 m trước điểm phanh) chọn để xe không ABS đâm vào ở ≈74 km/h; xe ABS kịp đổi làn. Xe chắn đường hiện ra chỉ ≈0,2 s trước khi phanh (chướng ngại bất ngờ). Hệ số bám khi bó cứng (0,75 g) là minh hoạ.
- Bánh bó cứng thật vẫn có thể làm xe hơi lệch hướng; ở đây vẽ xe trượt thẳng, đúng ý chính "đánh lái không có tác dụng".
- Tiếng rít lốp, tiếng ABS, tiếng bơm là âm tổng hợp (không phải bản ghi thật). Mỗi lần ngắn và gắn với sự kiện trên hình.
- Cảnh kết: xe nhỏ (16,5 px/m) để thấy cả quãng phanh, và camera lùi liên tục để hình không đứng yên.
- Bài Facebook: `facebook.md` (≤ 400 ký tự, 5 hashtag).
