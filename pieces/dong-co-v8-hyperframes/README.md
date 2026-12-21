# Động cơ V8 — HyperFrames

Video dọc 1080×1920, **72,0 giây**, không lời: chữ tiếng Việt, tiếng máy tổng hợp + nhạc nền nhẹ. Kênh "Vạn vật vận hành như thế nào".
Động cơ tham chiếu (research.md §0, không ghi hãng trên hình): V8 4,6 L, V 90°, 94 × 83 mm, bước xi lanh 105,5 mm, hai dãy lệch 21 mm, trục khuỷu chữ thập, không tải ≈ 650 v/ph [E].
Màu: **dãy trái xanh lam** · **dãy phải hồng** · kỳ nổ / khí nóng **cam** · vàng = dấu, chốt, đối trọng.

| # | Thời gian | Tiêu đề / dòng phụ | Số chính | Hình | Thẻ |
|---|---|---|---|---|---|
| 1 | 0–7 s | Tiếng V8 "ục ục" / Vì sao 8 xi lanh lại kêu như vậy? | 8 xi lanh | SUV chung chung nổ máy, camera tiến một chiều, nắp capô mờ dần thấy máy; vòng sóng ở ống xả theo từng xung xả, màu theo dãy. Nhãn: V8 | tốc độ thật |
| 2 | 7–15 s | Xếp thành chữ V / Hai dãy 4 xi lanh, lệch nhau 90° | ≈ ½ (chiều dài), rồi 90° | Nhìn ngang cùng tỉ lệ: thẳng hàng 8 trên, hàng dưới gập thành 2 dãy 4 (dãy phải lùi 21 mm); thước trắng / vàng 10,0–12,3 s; từ 12,3 s hai hàng mờ đi, mặt trước chữ V to ở giữa với cung 90° (giữ đến 15 s). Nhãn: thẳng hàng 8, V8 | chậm lại ×20 |
| 3 | 15–25 s | Cả khối cùng chạy / Cứ 90° trục quay lại có một lần nổ | 90° | Mặt cắt cả khối nhìn 3/4: 8 piston, 4 chốt, nổ đúng thứ tự; ×20 → tốc độ thật (20,2–23,4 s, nhoè chuyển động). Nhãn: dãy trái, dãy phải | ×20 → tốc độ thật |
| 4 | 25–33 s | Chung một chốt khuỷu / Hai thanh truyền nằm cạnh nhau | 2 thanh · 1 chốt | Camera xoay + tiến vào chốt trước; hai thanh xanh / hồng nằm cạnh nhau trên chốt vàng; phần khác mờ. Nhãn: chốt khuỷu, thanh truyền | chậm lại ×20 |
| 5 | 33–41 s | Trục khuỷu chữ thập / 4 chốt lệch 90°, đối trọng cân rung | 4 chốt | Chỉ trục khuỷu (4 chốt, 6 đối trọng), xoay từ nhìn ngang sang nhìn đầu trục → dấu "+" vàng; đối trọng sáng. Nhãn: chốt → đối trọng (lần lượt) | chậm lại ×20 |
| 6 | 41–52 s | Mỗi dãy nổ lệch nhịp / Cùng dãy: lúc cách 90°, lúc 270° | 270° · 90° (+ 180° nhỏ) | Dải xung dãy trái: con trỏ quét trọn 720° ở ×30 (41–47,6 s); mỗi lần qua vạch: xi lanh sáng + xung khí vào ống góp + tiếng click cùng lúc. Cặp 90° đóng khung cam 45,6–50,2 s. Ống góp: 4 nhánh từ nắp máy dãy trái gom vào 1 ống. Dãy phải mờ 35 %, không số. Lên tốc độ thật 47,6–49,6 s. Nhãn: ống góp xả | ×30 → tốc độ thật |
| 7 | 52–61 s | Trục phẳng thì gào / Mỗi dãy đều 180°, nhưng rung hơn | 180° | Hai cột cùng lúc: chữ thập "+" (dải 270/90) và phẳng "−" (dải đều 180°, khối rung ngang bậc 2, khung mờ vàng chỉ biên độ; ở tốc độ thật không nhoè để "+"/"−" vẫn đọc được); khung cam = cột đang nghe: chữ thập 52–55,4 s, phẳng 55,4–61 s (lên ≈ 3.000 v/ph, minh hoạ). Nhãn: chữ thập, phẳng | ×10 → tốc độ thật |
| 8 | 61–72 s | Về tốc độ thật / Lực đẩy nối nhau, không ngắt quãng | ≈ 367 lần nổ/giây (ở 5.500 v/ph) | SUV: chuỗi máy → hộp số → trục → bánh sáng lần lượt, ga 650 → 5.500 v/ph, xe chạy (camera theo, cột đèn trôi). Thẻ kết 66,2–72 s: "Hai dãy lệch 90°, trục chữ thập: êm mà vẫn ục ục." | tốc độ thật |

## Kỹ thuật
- `v8-time.js`: một góc trục khuỷu θ(t) đơn điệu cho cả hình và tiếng. Đánh số kiểu GM (chốt p mang xi lanh 2p−1 dãy trái, 2p dãy phải), thứ tự nổ **1-8-4-3-6-5-7-2** chỉ dùng bên trong (không in lên hình); tự kiểm: mỗi dãy 90-180-270-180°. Chốt dãy trái tới ĐCT ở 0/270/90/180° (chữ thập). Trục phẳng cảnh 7 có góc riêng θF (mỗi dãy 180°). Danh sách sự kiện: nổ, mở xu páp xả (≈130° sau ĐCT, [E]).
- `index.html`: `render(t)` vẽ lại SVG. `engineV()` mặt cắt V8 chiếu xiên (công thức tay quay – thanh truyền thật, l 141 mm [E]); `crank3()` trục khuỷu 3-D (má khuỷu đùn khối, sắp xếp theo độ sâu); `strip()` dải xung; `suv()` xe nhìn ngang.
- `tools/audio.mjs` → `audio-raw.wav`, rồi `ffmpeg -y -i audio-raw.wav -af "volume=3.7dB,alimiter=limit=0.89:level=false" audio.wav`. Mỗi lần nổ = một xung có cao độ (sin + hoạ âm, tụt cao độ, tắt nhanh) đúng thời điểm; dãy trái pan trái, trầm hơn (≈72 Hz); dãy phải pan phải, sáng hơn (≈80 Hz); ±10 % cố định theo xi lanh. Không có tiếng ồn.
- `tools/layoutcheck.mjs` đọc `v8-time.js`. `node_modules` chép từ `dau-keo-gap-hyperframes` (không symlink, không commit).
- Kiểm tra (bản này): `npx hyperframes@0.10.9 check` 0 lỗi (cảnh báo `line_unread` của thẻ tốc độ khi tăng tốc); `node tools/layoutcheck.mjs 0.05` PASS; stillcheck PASS; ebur128 −14,8 LUFS; silencedetect −40 dB/1 s: không có.

## Chỗ chưa chắc / minh hoạ
- Thứ tự nổ thật của máy tham chiếu chưa chắc (research §8) → không in; mọi thứ tự hợp lệ cho cùng mẫu dãy. Chiều quay và dãy nào là "trái" là quy ước của hình.
- Chiều dài thanh truyền, thời điểm xu páp xả, không tải 650 v/ph, vị trí 6 đối trọng: [E]. Lệch dãy 21 mm chỉ vẽ, không ghi số.
- Tiếng máy là tổng hợp minh hoạ (hai "ống xả" khác cao độ để nghe ra nhịp từng dãy); trục phẳng lên ≈3.000 v/ph là minh hoạ. Tốc độ xe cảnh 8 là minh hoạ.
- Ống góp xả vẽ đơn giản (4 cổ → 1 ống dọc mỗi dãy).
