# Bộ chế hoà khí (Honda Wave α 110) — HyperFrames

Video dọc 1080×1920, 30 fps, **62 giây**, không lời, chữ tiếng Việt. Nhạc nền, âm có cao độ và vài âm ngắn đặc trưng gắn với sự kiện (HYPERFRAMES.md §4). Kênh "Vạn vật vận hành như thế nào". Cùng xe tham chiếu với video động cơ 4 kỳ và video phun xăng (`../phun-xang-hyperframes/`): Wave α 110, 50 × 55,6 mm, cầm chừng 1.400 vòng/phút [V], cảnh "tốc độ thật" ở 3.000 vòng/phút như video 4 kỳ. Hình động cơ ở cảnh 7 dùng lại nguyên bản vẽ động cơ của video phun xăng (thu nhỏ 0,56).

Viết theo HYPERFRAMES.md §1b (thứ tự diesel): bên ngoài → bộ phận chính (họng khuếch tán) → cách nó hoạt động (áp suất giảm, xăng bị đẩy lên) → ráp thêm từng bộ phận (buồng phao, rồi con trượt + kim xăng) → ba chế độ ga → vào xi lanh → quay lại bên ngoài. Mỗi cảnh: tiêu đề 64 px + đúng một dòng phụ 34 px, một số chính 88 px, ≤ 3 nhãn 36 px (thường 1–2, hiện lần lượt), phần không nói tới mờ ~35 %. Dòng chủ đề "ĐỘNG CƠ ĐỐT TRONG" phía trên tiêu đề; pill "tốc độ thật" / "chậm lại".

§2: chữ trong y 288–1248, x 120–888 (dưới y 840 chỉ tới x ≈ 760); vật chính trên y 1500, nửa dưới không có phần chính ở x > 960 (kiểm bằng `tools/layoutcheck.mjs`).

## Màu = nghĩa
- **xanh dương** = không khí (vệt gió, độ dài vệt = tốc độ)
- **vàng hổ phách** = xăng (trong buồng phao, ống kim, giọt sương); chấm vàng trong dòng xanh = hỗn hợp
- **đỏ** = lực đẩy của khí quyển
- **xanh bạc hà / vàng / cam** = ba khoảng ga: gíc lơ phụ / kim xăng / gíc lơ chính
- ghi/thép, gạch chéo = mặt cắt nhôm đúc

## Các cảnh
| # | Thời gian | Tiêu đề / dòng phụ | Số chính | Hình chính · phần mới | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–7 s | "Bộ chế hoà khí" / "Vặn ga: gió và xăng vào máy" | **1.400** vòng/phút · cầm chừng | Wave α (nhìn ngang, có người lái mờ) nổ cầm chừng, rung theo kỳ nổ; ô "nhìn xuyên" vàng quanh bình xăng con, gió chạy qua. 4,2 s: mũi tên vặn tay ga, dây ga sáng vàng chạy xuống bình xăng con, máy rồ lên (1.400 → ≈3.100 v/ph). Camera tiến một chiều vào bình xăng con (×1,55). | "vặn ga", "bình xăng con" |
| 2 | 7–14,5 s | "Họng khuếch tán" / "Ống thắt lại, gió chạy nhanh hơn" | **≈ 30 m/s** | Chỉ còn ống gió (mặt cắt); vệt gió xanh chụm lại và dài ra ở chỗ thắt (tốc độ ∝ 1/bề cao ống, giới hạn ≈ 4×); hai mũi tên trắng chỉ chỗ thắt. | "họng gió" |
| 3 | 14,5–23 s | "Áp suất giảm" / "Khí quyển đẩy xăng lên thành sương" | **≈ −0,5 %** · áp suất ở họng gió | Hiện buồng xăng (chưa có phao) dưới họng, ống gió mờ 55 %. Lần lượt: vùng áp suất thấp sáng ở họng (15,6 s) → mũi tên đỏ khí quyển ép xuống mặt xăng và vào lỗ thông hơi (16,9 s) → xăng dâng lên ống kim (17,6–18,5 s) → vỡ thành sương vàng trong dòng gió (18,5 s). Nhân → quả đọc được trong 1 giây: mũi tên đỏ ép xuống, cột vàng đi lên. | "khí quyển đẩy" |
| 4 | 23–31 s | "Buồng phao" / "Phao giữ mức xăng luôn ngang nhau" | **≈ 10,7 mm** · mức phao | Thêm phao (hai phao nổi) + kim phao + ống xăng từ bình. Hai chu kỳ (phóng đại): xăng bị hút đi → mức hạ → phao hạ → kim phao mở, xăng chảy vào (chấm vàng) → mức lên → kim đóng "tích". Ống gió mờ 35 %. Thước đo vàng từ mặt lắp gioăng tới đáy phao khi kim đóng. | "kim phao", "phao" |
| 5 | 31–39 s | "Con trượt & kim xăng" / "Vặn ga: thêm gió và thêm xăng" | **≈ 15 mm** · họng mở hết | Thêm lòng xi lanh con trượt + con trượt + lò xo + kim xăng côn treo dưới con trượt (buồng phao mờ 35 %). 33,6–37,4 s con trượt nâng từ cầm chừng lên hết ga: khe gió mở rộng (thước vàng), kim côn rút lên để khe xăng rộng ra → vệt gió và sương xăng cùng tăng. | "con trượt", "kim xăng" |
| 6 | 39–47,5 s | "Ba chế độ ga" / "Mỗi khoảng ga một đường xăng" | **0–¼ → ¼–¾ → ¾–hết** (đổi màu theo khoảng) | Thêm mạch gíc lơ phụ. Con trượt bước ba nấc (0,13 / 0,5 / 0,95), thanh ga ba màu dưới số chính, mỗi nấc chỉ một nhãn và một mạch sáng: gíc lơ phụ (xanh, xăng ra ở lỗ sau mép con trượt) → kim xăng (vàng) → gíc lơ chính (cam, đáy ống kim). | lần lượt "gíc lơ phụ", "kim xăng", "gíc lơ chính" (mỗi lúc chỉ 1) |
| 7 | 47,5–53,5 s | "Vào xi lanh" / "Hỗn hợp xăng–gió vào, máy nổ" | **3.000** vòng/phút | Bình xăng con nhỏ gắn vào cổ hút của động cơ (hình động cơ video 4 kỳ/phun xăng). Chậm lại: gió + sương chỉ chạy khi xu páp nạp mở, hỗn hợp xanh có chấm vàng vào xi lanh, nén, đánh lửa, nổ. 50,6–51,8 s tăng lên tốc độ thật 3.000 v/ph (nhoè chuyển động 9 mẫu), 25 lần nổ/giây trong tiếng. | "hỗn hợp" |
| 8 | 53,5–62 s | "Gió hút xăng" / "Không bơm xăng, không điện tử" → thẻ kết "Bộ chế hoà khí" / "Sức gió hút xăng, pha đúng tỉ lệ" | **≈ 14,7 : 1** · gió : xăng (khối lượng) | Ra ngoài: Wave α chạy (≈ 30 km/h, đường và cột bên đường trôi, bánh nhoè). 57 s thẻ kết (giữ 5 s), xe mờ phía sau vẫn chạy; dòng liên kết "Đời mới: phun xăng điện tử ▶". | — |

Đã bỏ (theo research.md, để giữ ≈ 60 s): cảnh "Đúng tỉ lệ" (cân 1 : 14,7 — số 14,7 chuyển lên cảnh kết) và cảnh "Le gió" (khởi động nguội).

## Số liệu (research.md)
- 1.400 ± 100 vòng/phút cầm chừng [V, sách hướng dẫn Wave α].
- ≈ 30 m/s ở họng khi hết ga, áp suất giảm ≈ 0,3–1 % (hiện "≈ −0,5 %") [C, mô hình dòng trung bình; dòng thật đập theo kỳ nạp]. Phép tính lưu lượng qua gíc lơ không đưa lên hình.
- Ø ≈ 15 mm họng, mức phao ≈ 10,7 mm: số của bộ chế hoà khí Keihin PB trên CRF110F (cùng động cơ 50 × 55,6 mm, 9,0:1) — **chưa xác minh riêng cho Wave α**, nên luôn có "≈".
- Ba khoảng ga 0–¼ gíc lơ phụ / ¼–¾ kim xăng / ¾–hết gíc lơ chính [V, hướng dẫn chỉnh Keihin; đơn giản hoá thành ba dải, thật ra chồng lấn nhau].
- 14,7 : 1 theo khối lượng [V]; ghi "≈" vì chế hoà khí chỉ giữ gần đúng.

## Đơn giản hoá / phóng đại
- Bộ chế hoà khí vẽ phóng to, không đúng tỉ lệ: ống kim cao hơn nhiều so với thật (mặt xăng thật chỉ thấp hơn miệng ống kim vài mm), họng vẽ thành ống Venturi rõ hình, con trượt chỉ có ở cảnh 5–6.
- Phao vẽ tịnh tiến lên xuống (thật là phao bản lề quay quanh chốt); mức xăng dao động 22 px ở cảnh 4 là phóng đại để thấy kim phao đóng/mở — thật ra kim phao điều chỉnh liên tục, mức gần như không đổi.
- Tốc độ vệt gió trong hình giới hạn ≈ 4× so với cửa vào để không "nổ" khi con trượt gần đóng.
- Mạch gíc lơ phụ vẽ một đường qua thân (thật có vít gió, lỗ phụ và lỗ chuyển tiếp).
- Xi lanh vẽ đứng như video 4 kỳ của kênh (trên Wave α xi lanh gần nằm ngang).
- Tốc độ xe ≈ 30 km/h ở 3.000 v/ph là ước lượng [E].

## Âm thanh (`tools/audio.mjs`, tất định, seed cố định)
Nhạc nền Đô trưởng 92 BPM (cùng họ với video phun xăng). Động cơ: mỗi lần nổ một tiếng "bụp" trầm có cao độ lấy từ đồng hồ chung (cầm chừng 11,7 lần/giây = tiếng nổ lạch bạch của xe), kèm tiếng "pụp" ống xả rất ngắn (≤ 40 ms, lọc dải); tông tần số nổ + hoạ âm theo vòng tua; tiếng rồ ga khi vặn ga (4,5 s) và khi xe chạy (53,5 s). Họng gió: tiếng huýt có cao độ tăng theo tốc độ gió (không dùng tiếng xì). Xăng dâng: glissando 400 → 900 Hz; sương: tiếng "tinh" cao, thưa. Kim phao: "bloop" khi mở, "tích" khi đóng. Con trượt: "cạch"; ba khoảng ga: Đô–Mi–Sol. Tiếng chuông ở số chính, tiếng gảy ở nhãn, tiếng lướt có cao độ ở mỗi cú chuyển cảnh, hợp âm kết.
- `node tools/audio.mjs` → `audio-raw.wav` (−17,6 LUFS), rồi
  `ffmpeg -y -i audio-raw.wav -af "volume=2.6dB,alimiter=limit=0.89:level=false" audio.wav` → −15,0 LUFS.

## Tệp
- `che-time.js`: đồng hồ chung (cảnh, mốc sự kiện, độ mở ga, vòng tua, góc trục khuỷu tích phân, pha dòng khí, mức xăng buồng phao, danh sách sự kiện + thời điểm nổ cho tiếng).
- `index.html`: `render(t)` vẽ lại toàn bộ SVG mỗi khung (tất định); timeline GSAP chỉ đẩy biến thời gian.
- `tools/layoutcheck.mjs`: kiểm từng khung (mỗi 0,05 s) — chữ trong vùng an toàn, cỡ ≥ 30 px, chữ không chồng nhau, đường chỉ không cắt chữ/không cắt nhau, phần đang nói tới (đánh dấu `FOC`) không xuống dưới y 1500 và không vượt x 960 ở nửa dưới (sau phép biến đổi camera).

## Kiểm tra (11/12/2026)
- `npx hyperframes@0.10.9 check`: 0 lỗi (1 cảnh báo: file composition dài 655 dòng).
- `node tools/layoutcheck.mjs 0.05`: PASS.
- `python3 ../../channel/stillcheck.py renders/final.mp4`: PASS.
- ffprobe: h264 + aac, 62,0 s. ebur128: −15,0 LUFS. silencedetect −40 dB / 1 s: không có đoạn lặng.
- Chưa có review độc lập (bước 6b của DAILY.md).
