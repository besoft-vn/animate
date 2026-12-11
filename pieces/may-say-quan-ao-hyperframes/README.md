# Máy sấy quần áo: thông hơi · ngưng tụ · bơm nhiệt — HyperFrames

Video dọc 1080×1920, 30 fps, **68 giây**, không lời, chữ tiếng Việt. Video so sánh (HYPERFRAMES.md §1b): cảnh danh mục 3 thẻ màu → mỗi loại một cảnh chi tiết có nhãn "THÔNG HƠI · 1/3", "NGƯNG TỤ · 2/3", "BƠM NHIỆT · 3/3" → quay lại danh mục (thẻ biến thành thanh kWh) → thẻ kết. Máy tham chiếu: "máy 8 kg" (research.md §0), không ghi mã máy lên hình.

Mỗi cảnh: dòng chủ đề/vị trí 32 px, tiêu đề 64 px + đúng một dòng phụ 34 px (≤ 36 ký tự), một số chính 88 px, ≤ 3 nhãn 36 px, phần không nói tới mờ ≈ 35 %, pill tốc độ ở mọi cảnh. Chữ trong x 120–888, y 288–1248; vật chính trên y 1500, nửa dưới không có phần chính ở x > 960 (kiểm bằng `tools/layoutcheck.mjs`).

## Màu = nghĩa (giữ suốt video)
- **cam** = thông hơi / điện trở · **xanh ngọc** = ngưng tụ / gió phòng làm mát · **xanh lá** = bơm nhiệt
- gió: **đỏ cam** = nóng khô · **xanh xám có chấm trắng** = ẩm · **trắng xanh nhạt** = khô nguội / gió phòng · giọt **xanh dương** = nước
- môi chất lạnh giống video điều hoà: xanh dương (lỏng lạnh) → xanh nhạt (hơi lạnh) → đỏ (hơi nóng sau máy nén) → cam (lỏng ấm) → ống mao → xanh dương. Dàn lạnh/dàn nóng vẽ cùng kiểu cánh tản nhiệt + ống đồng như video điều hoà.

## Các cảnh
| # | Thời gian | Tiêu đề / dòng phụ | Số chính | Hình chính · phần mới | Nhãn | Pill |
|---|---|---|---|---|---|---|
| 1 | 0–7 s | "Nước đi đâu?" / "8 kg đồ vắt xong vẫn ngậm nước" | **4,8 L** | Đồ vừa vắt rơi vào giỏ, nhỏ giọt; bình "ma" (viền nét đứt) đầy dần tới 4,8 L bằng các giọt bay từ đống đồ | đồ vừa vắt | minh hoạ |
| 2 | 7–15 s | "Lồng quay, gió nóng" / "Đảo chiều cho đồ không bị rối" | **≈ 50** vòng/phút | Mặt cắt lồng (3 gân nâng), đồ được nâng lên rồi rơi (mô phỏng vật lý, g = 9,81, R = 0,28 m), quay một chiều → dừng → đảo chiều; gió nóng vào, hơi ẩm ra; mô tơ, dây curoa, quạt mờ 35 % | lồng · gió nóng · hơi ẩm | tốc độ thật |
| 3 | 15–21,5 s | "3 cách xử lý hơi ẩm" / "Cùng lồng quay, khác đường gió" | — | 3 thẻ màu lần lượt; mỗi thẻ có sơ đồ nhỏ chạy: hơi ẩm ra ngoài tường / vòng kín + bộ trao đổi nhiệt + giọt nước / vòng kín + dàn lạnh xanh, dàn nóng đỏ + giọt nước | (tên thẻ) | sơ đồ |
| 4 | 21,5–30 s | THÔNG HƠI · 1/3 — "Thổi hơi ẩm ra ngoài" / "Điện trở nung gió ≈ 70–80 °C" | **2.100 W** (cạnh điện trở) | Sơ đồ chung: gió phòng vào → điện trở đỏ rực → lồng → quạt → ống thoát qua tường, hơi ẩm phụt ra ngoài; ống và tường biến mất trước khi đổi sang NGƯNG TỤ | điện trở · ống thoát | gió chậm lại ×4 |
| 5 | 30–38,5 s | NGƯNG TỤ · 2/3 — "Làm nguội, nước đọng" / "Gió phòng làm mát, nước vào bình" | **≈ 3,9 L** vào bình | Ống thoát và tường biến mất, đường gió khép kín; bộ trao đổi nhiệt gió–gió kiểu dòng chéo: gió ẩm đi ngang, mũi tên gió phòng to màu ngọc đi lên xuyên qua bộ (ra thành làn hơi ấm); nước nhỏ giọt vào bình, mực nước dâng | trao đổi nhiệt · bình nước | gió chậm lại ×4 |
| 6 | 38,5–47 s | BƠM NHIỆT · 3/3 — "Dàn lạnh vắt hơi nước" / "Như dàn lạnh của máy điều hoà" | **≈ 25 °C** nhiệt độ dàn | Bộ trao đổi nhiệt và điện trở rút đi, dàn lạnh vào chỗ; hạt nước đọng trên cánh, nhỏ giọt vào khay ngay dưới dàn; gió sau dàn khô nhưng nguội; khung nhỏ dàn lạnh điều hoà hiện ≈ 2,6 s | dàn lạnh · nước | chậm lại |
| 7 | 47–55,5 s | BƠM NHIỆT · 3/3 — "Dàn nóng sưởi lại gió" / "Gió ≈ 60 °C quay về lồng sấy" | **800 W** (cạnh **2.100 W** mờ, gạch ngang) | Thêm máy nén (đặt trên ống gió) + dàn nóng ngay sau dàn lạnh; môi chất chạy vòng (xanh → máy nén → đỏ → cam → van tiết lưu → xanh), ống đi bên cạnh khay nước; gió sau dàn nóng đỏ, quay về lồng, khép vòng | máy nén · dàn nóng | chậm lại |
| 8 | 55,5–68 s | "Điện cho mỗi mẻ" / "Máy 8 kg, giá bậc 3, chưa VAT" → thẻ kết "Bơm nhiệt: ít điện nhất" / "Đổi lại sấy lâu hơn" | **4,8 / 4,8 / ≈ 1,9 kWh**, **≈ 14.000 / 14.000 / 5.600 đ/mẻ** | Ba thẻ danh mục co thành ba thanh cùng mép trái (dài ∝ kWh), tên loại hiện ngay từ khung đầu, đủ số lúc ≈ 58,3 s, giữ nguyên tới 61,4 s (≈ 3 s); thẻ kết 62,2–68 s (5,8 s): ba thẻ danh mục ghi số 40 px "4,8 kWh · ≈ 14.000 đ" / "4,8 kWh · ≈ 14.000 đ" / "≈ 1,9 kWh · ≈ 5.600 đ" và một dòng nhỏ (bơm nhiệt: "sấy ≈ 3 giờ so với ≈ 2,5 giờ"); không phóng to, chỉ trôi lên rất chậm | — | sơ đồ |

## Số liệu (research.md)
- 8 kg × 60 % độ ẩm sau vắt (điều kiện thử chuẩn EU) = **4,8 L** [C].
- ≈ 50 vòng/phút [V, nguồn thứ cấp, hãng khác; Electrolux không công bố]. Đảo chiều thật cách vài phút; trong video đảo chiều sau ≈ 4 s (cách điệu).
- Điện trở **2.100 W** (sách hướng dẫn máy thông hơi 8 kg Electrolux) [V]; nhiệt độ gió **≈ 70–80 °C** là số của nhà bán lẻ, chỉ để ở dòng phụ.
- Ngưng tụ: hiệu suất ngưng 81 % → **≈ 3,9 L** vào bình [V/C]; dung tích bình ≈ 5,3 L lấy từ máy cùng tập đoàn (vẽ bình theo tỉ lệ 3,9/5,3).
- Bơm nhiệt: dàn bay hơi **≈ 25 °C**, gió vào lồng **≈ 60 °C** (luận án Padova, máy thử R134a/R407C) [V]; **800 W** (Electrolux 8 kg bơm nhiệt) [V].
- kWh/mẻ: **4,81 / 4,81 / 1,93** (phiếu năng lượng EU của máy 8 kg cùng phép thử) [V]; tiền điện bậc 3 = 2.894 đ/kWh, chưa VAT → 13.900 / 13.900 / 5.600 đ, làm tròn **≈ 14.000 / 14.000 / 5.600 đ/mẻ** [C].
- Thời gian: 145–154 phút (≈ 2,5 giờ) so với 178–179 phút (≈ 3 giờ) [V].
- Không đưa lên hình: lưu lượng gió, nhãn A+++, mã máy.

## Đơn giản hoá / phóng đại
- Máy nén vẽ phía trên ống gió đáy để ống môi chất không chạy qua khay nước (thật ra nằm ở đế máy).
- Sơ đồ máy là mặt cắt quy ước (lồng nhìn chính diện, ống gió vẽ vòng quanh lồng), không đúng bố trí thật; điện trở vẽ trong ống đứng bên phải.
- Gió làm chậm ×4 (≈ 2 m/s trong ống → 300 px/s); môi chất lạnh làm chậm, cách điệu.
- Mực nước bình (cảnh 5) và khay (cảnh 6–7) dâng nhanh trong vài giây — thật ra cả mẻ 2,5–3 giờ.
- Ở cảnh 6 gió sau dàn lạnh vẽ "khô nguội" và cứ thế quay về lồng (chưa có dàn nóng) để cảnh 7 cho thấy dàn nóng làm nó nóng lại.
- Bộ trao đổi nhiệt dòng chéo: gió phòng vẽ đi từ dưới lên rồi tản ra (thật ra đi xuyên ngang theo chiều sâu máy).
- Khung dàn lạnh điều hoà ở cảnh 6 chỉ là hình gợi nhớ, không có chữ.

## Chỗ chưa chắc
- Máy VN không công bố kWh/mẻ; số kWh lấy từ phiếu EU của máy "anh em" 8 kg (thông hơi: Candy; ngưng tụ, bơm nhiệt: Electrolux/AEG). Bơm nhiệt dùng 1,9 kWh (A++ cũ), máy tốt nhất chỉ ≈ 1,3 kWh.
- ≈ 50 vòng/phút và nhịp đảo chiều không có số chính thức của Electrolux.
- 25 °C / 60 °C là số của máy thử trong luận án, không phải máy R290 bán ở VN.
- 70–80 °C (thông hơi) là số tiếp thị; gió ngay sau điện trở nóng hơn nhiều.
- Giá điện chưa VAT; mức VAT tháng 12/2026 chưa kiểm.
- Máy ngưng tụ trong phòng giặt 32–35 °C ở VN sẽ ngưng kém hơn số 81 % (điều kiện thử ≈ 23 °C).

## Âm thanh (`tools/audio.mjs`, tất định, seed cố định)
Nhạc nền Fa trưởng 96 BPM chạy suốt. Lồng: tiếng ù trầm có cao độ theo tốc độ lồng (phồng nhẹ 3 lần/vòng khi gân nâng đi qua) + tiếng "thịch" mềm có cao độ đúng lúc mỗi món đồ rơi xuống (lấy từ chính mô phỏng vật lý của hình). Quạt: tiếng "vù" ngắn lọc dải (≤ 1 s, âm đặc trưng) khi gió bắt đầu chạy + âm cánh quạt rất nhỏ. Điện trở: tiếng ù tam giác tăng dần. Nước: tiếng "tách" có cao độ đúng lúc từng giọt chạm mặt nước (cùng lịch giọt với hình); cảnh 1: cao độ tăng dần khi bình đầy. Máy nén: tiếng ù họ 50 Hz (100 + 150 Hz) có đoạn khởi động. Chuông ở số chính, gảy ở nhãn, nốt cho từng thẻ, tiếng phồng cho từng thanh, tiếng lướt có cao độ ở mỗi cú chuyển cảnh, hợp âm kết.
- `node tools/audio.mjs` → `audio-raw.wav` (đã chuẩn hoá đỉnh 0,89), rồi
  `ffmpeg -y -i audio-raw.wav -af "volume=0dB,alimiter=limit=0.89:level=false" audio.wav` → −15,4 LUFS (bản 68 s).

## Tệp
- `ms-time.js`: đồng hồ chung (cảnh, mốc sự kiện, tốc độ lồng, góc lồng tích phân, mô phỏng đồ trong lồng + thời điểm rơi, lịch giọt nước, mực nước, số kWh/tiền, danh sách sự kiện cho tiếng).
- `index.html`: `render(t)` vẽ lại toàn bộ SVG mỗi khung (tất định); timeline GSAP chỉ đẩy biến thời gian.
- `tools/layoutcheck.mjs`: kiểm từng khung (0,05 s) — vùng an toàn, cỡ chữ ≥ 30 px, chữ không chồng, đường chỉ, phần đang nói tới (FOC) trên y 1500 và không vượt x 960 ở nửa dưới (sau phép biến đổi camera).
- `node_modules`: cài thật bằng `npm i gsap@3.13.0` (không symlink).

## Kiểm tra (11/12/2026)
- `npx hyperframes@0.10.9 check`: Check passed, 0 lỗi (cảnh báo: file dài; line_unread ở tên thẻ lúc chuyển cảnh; vài cảnh báo safe_zone của Reels cho nhãn ở y ≈ 1240, vẫn trong vùng 288–1248 của kênh).
- `node tools/layoutcheck.mjs 0.05`: PASS.
- `npx hyperframes@0.10.9 render --output renders/final.mp4`: h264 + aac, 68 s.
- `python3 ../../channel/stillcheck.py renders/final.mp4`: PASS.
- ebur128: −15,4 LUFS. silencedetect −40 dB / 1 s: không có đoạn lặng.
- Review độc lập vòng 1: `REVIEW1.md` (FIX) — đã sửa 3 MUST: giọt nước bơm nhiệt rơi vào khay ngay dưới dàn lạnh (nhãn "nước" đường chỉ ngắn); cảnh dàn nóng: nhãn "dàn nóng" không đè ống, "máy nén" ngay trên máy nén với đường chỉ ngắn, ống môi chất không cắt qua khay; phần kết giữ thanh đủ số ≈ 2,7 s và thẻ kết có số kWh · đ ở 40 px. SHOULD đã làm: số 2.100 W cạnh điện trở, 800 W và ≈ 25 °C cùng hàng với bộ phận; mũi tên gió phòng to/sáng + làn hơi ấm; đường chỉ "bình nước" ngắn đi bên phải bộ trao đổi nhiệt; pill cảnh 1 "minh hoạ"; quần áo rơi từ dưới dòng phụ; thẻ kết không phóng to (lề 120–888); "≈ 1,9 kWh"; khung điều hoà nhỏ lại, cách lồng; thêm van tiết lưu; ống thoát ẩn trước khi đổi thẻ; cửa hút gió máy thông hơi dời vào trong.
- Review độc lập vòng 2: `REVIEW2.md` (FIX, 1 MUST) — đã sửa: ống hút đi từ đỉnh dàn lạnh, gập ngang rồi cắm thẳng vào giữa đáy máy nén (máy nén dời phải 16 px, ống đẩy ra cạnh phải xuống đỉnh dàn nóng); nhãn "dàn nóng" đặt phía trên chỗ ống hút gập (≈ x 512–670, y 1064–1108), cách luồng gió ẩm ≈ 27 px, đường chỉ chéo xuống góc trên trái dàn nóng, đi bên trái máy nén (đường chỉ vẫn băng qua đoạn ống hút ngang, không chạm chữ). SHOULD đã làm: tên loại hiện ngay trên thẻ ở đầu cảnh 8 (không còn khung rỗng) và thanh co sớm hơn 0,4 s; "kWh" đi liền sau số (tspan) nên ba hàng cách đều; dòng phụ "Máy 8 kg, giá bậc 3, chưa VAT"; thẻ rộng 762 px (mép phải 882); "2.100 W" 64 px, cách nét đứt gió ẩm ≈ 30 px. Chưa làm: đưa ≈ 3,9 L / ≈ 25 °C sát bình/dàn và dời nhãn "bình nước" sang phải bình (x ≈ 840) — vùng đó nằm ngoài lề chữ của kênh (dưới y 840 chữ phải kết thúc ở x ≤ 760, và y ≤ 1248), chỗ trống còn lại thì đè lên bộ trao đổi nhiệt/luồng gió.
