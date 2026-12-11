# Phun xăng điện tử hoạt động thế nào — HyperFrames

Video dọc 1080×1920, 30 fps, **67,5 giây**, không lời, chữ tiếng Việt. Kênh "Vạn vật vận hành như thế nào".
Xe tham chiếu: **Toyota Vios 1.5, động cơ 2NR-FE** (72,5 × 90,6 mm, 4 xi lanh, phun đa điểm vào cổ hút, không có đường hồi).
Số liệu lấy từ `research.md` (nhãn [V] / [C] / [E] ở đó). Không ghi tên hãng lên hình; chỉ ghi "Vios 2NR-FE" dưới số 1,5 L.

Viết theo `channel/HYPERFRAMES.md`:
- §1b, thứ tự kiểu diesel: ngoài xe → bộ phận chính (kim phun) → cách nó chạy (mở bao lâu) → cảnh cắt cả 4 xi lanh → ráp thêm bơm + ống phân phối → ECU + cảm biến (từng cái một) → cảm biến oxy + xúc tác → ra ngoài, tốc độ thật.
- Mỗi cảnh: dòng chủ đề 32 px, tiêu đề 64 px, đúng một dòng phụ 34 px (≤ 36 ký tự), pill tốc độ, một số chính 80–88 px, ≤ 3 nhãn 36 px.
- Chữ trong x 120–888, y 288–1248 (dưới y 840 chỉ tới x 762). Vật đang nói tới nằm trên y 1500, nửa dưới không vượt x 960 (`tools/layoutcheck.mjs`).

Màu = nghĩa: **xanh lá/ngọc** = xăng · **xanh dương nhạt** = không khí · cam = lửa/khí nóng · xám = khí thải · **vàng** = tín hiệu điện · **đỏ** = giàu xăng · **tím-xanh** = nghèo xăng · đồng = cuộn dây.

## Các cảnh

| # | Thời gian | Tiêu đề / dòng phụ | Số chính | Tốc độ | Hình chính · nhãn |
|---|---|---|---|---|---|
| 1 | 0–7 s | Phun xăng điện tử / Ai quyết định bao nhiêu xăng? | **1,5 L** (4 xi lanh · Vios 2NR-FE) | tốc độ thật | Xe nhìn ngang chạy 30 km/h (bánh nhoè, đường trôi). 2,0–3,2 s nắp capô mờ dần, lộ máy (nhìn từ đầu máy, đặt ngang), kim phun nháy xanh theo vòng tua 1.600 v/ph. Camera tiến một chiều vào khoang máy. Nhãn "động cơ". |
| 2 | 7–15 s | Kim phun / Phun vào cổ hút, sát xu páp | **4 kim phun** | chậm lại ×140 | Mặt cắt một xi lanh 3 px/mm (DOHC, 2 xu páp nạp, cái sau mờ hơn). Chu trình 620° → 860° ở 30°/s. Kim phun mở 10,5° (= 2,5 ms ở 700 v/ph), hai chùm sương bay tới mặt sau hai xu páp đang đóng, đọng thành màng; 10 s xu páp mở, gió (xanh dương) cuốn sương vào xi lanh. Pít-tông mờ 55 %. Nhãn "kim phun", "xu páp nạp". |
| 3 | 15–23 s | Mở bao lâu? / Nam châm điện nhấc kim | **≈ 2,5 ms** (+ "≈ 5×") | chậm lại ×100 | Mặt cắt kim phun: cuộn dây đồng sáng + đường sức từ khi có điện, lõi sắt + kim nhấc lên (phóng đại), hai chùm sương. Hai thanh thời gian cùng trục 0–16 ms, con trỏ quét 16 ms trong 1,6 s: "không tải" 2,5 ms, rồi từ 19,0 s "hết ga" ≈13 ms. Từ 19,5 s giữ cả hai thanh (≈3,5 s) để so sánh, kim mở dài theo thanh dưới. Nhãn "cuộn dây", "không tải", "hết ga". |
| 4 | 23–32 s | Lần lượt từng xi lanh / Mỗi kim phun 1 lần / 2 vòng | **1 lần / 2 vòng** (dòng nhỏ "thứ tự phun 1-3-4-2") | chậm lại ×35 → tốc độ thật | Mặt cắt cả khối 4 xi lanh trên một trục khuỷu (1 & 4 cùng pha, 2 & 3 cùng pha), số xi lanh in trên pít-tông. Mỗi kim phun ngay trước khi xu páp nạp của nó mở; thứ tự 1 → 3 → 4 → 2; nổ (cam) theo cùng thứ tự. 28,6–30,4 s tăng dần lên 700 v/ph thật (pill đếm ×35 … ×2 → "tốc độ thật"), vẽ nhoè. Nhãn "kim phun". |
| 5 | 32–39 s | Bơm và ống phân phối / Xăng luôn sẵn ở ≈ 3 bar | **≈ 3 bar** | tốc độ thật | Bình xăng cắt lớp, cụm bơm đứng trong bình (lọc, cánh bơm quay, bộ điều áp xả thẳng lại vào bình), một đường ống duy nhất lên ống phân phối, đồng hồ áp suất lên ≈3 bar, 4 kim phun nháy ở tốc độ không tải thật. Nhãn "bơm xăng", "ống phân phối". |
| 6 | 39–49,5 s | ECU tính lượng xăng / Đo khí, nhiệt, vòng tua | **≈ 10 µL** ("≈ 1/5 giọt", giọt nước 50 µL cạnh giọt xăng theo thể tích) | tốc độ thật | Hộp ECU với thanh thời gian phun (0–8 ms). Lần lượt: cảm biến lưu lượng khí (gió tăng → thanh dài ra), cảm biến trục khuỷu 36-2 (vòng tua tăng → thanh ngắn lại), cảm biến nhiệt độ nước (lạnh, xanh → thanh dài; nóng, cam → về lại 2,5 ms). Xung vàng chạy trên dây. Ba nhãn, cái đang nói tới sáng. |
| 7 | 49,5–57,5 s | Tự hiệu chỉnh / Giữ đúng 14,7 phần khí : 1 xăng | **14,7 : 1** | tốc độ thật | Ống xả → "cảm biến oxy" (chung chung) → "xúc tác". Đồng hồ hoà khí: đỏ "giàu", tím "nghèo", dải xanh hẹp ở 14,7. 50,6–51,6 s hoà khí trôi ra ngoài dải (giàu): chấm bẩn đỏ lọt qua xúc tác. 52,2 s vòng kín đóng (xung vàng cảm biến → ECU → kim phun), kim đồng hồ dao động quanh 14,7 ≈2,5 lần/giây, luôn trong dải: chấm ra khỏi xúc tác thành sạch. |
| 8 | 57,5–67,5 s | Kết quả / Ít xăng hơn, khí thải sạch hơn → thẻ kết "Phun xăng điện tử / Đo gió, đong từng giọt xăng" | **Euro 5 (2022)** | tốc độ thật | Xe chạy, capô mờ. 58 s đạp ga (vòng tua 1.600 → 3.800, thanh phun dài, tiếng máy lên), 60 s nhả ga: ngắt xăng, thanh về 0, chữ "0 µL · ngắt xăng" (60,1–61,5 s), 61,5 s phun lại. Thẻ kết từ 62,7 s (4,8 s), có khung "◀ Video trước: bộ chế hoà khí". |

Mỗi cảnh chỉ thêm một phần: 1 cả xe → 2 kim phun (trong cổ hút) → 3 bên trong kim phun → 4 ba kim còn lại (cùng bộ phận, cảnh đồng bộ nhiều xi lanh) → 5 bơm + ống phân phối → 6 ECU + cảm biến (từng cái) → 7 cảm biến oxy + xúc tác → 8 ra ngoài.

## Âm thanh (`tools/audio.mjs`, tất định, seed cố định)
Nhạc nền Đô trưởng 92 BPM suốt video. Tiếng "tích" của kim phun (sin tắt dần) lúc kim nhấc và lúc đóng, lấy đúng từ góc trục khuỷu chung (cảnh 2, 4) và từ con trỏ quét (cảnh 3), kèm tiếng ù cuộn dây khi có điện; ở không tải thật 23 tiếng/giây, nhỏ. Tiếng máy = âm tần số nổ (vòng tua/30) có hoạ âm (cảnh 1, cuối cảnh 4, cảnh 8; ngắt xăng thì tiếng tụt và mỏng đi), tiếng nổ trầm từng kỳ khi chạy chậm (cảnh 4). Tiếng ù bơm xăng có cao độ, quay lên khi bơm chạy (cảnh 5). Tiếng rít răng 36-2 rất nhỏ (cảnh 6). Âm hoà khí: cao độ theo tỉ lệ (giàu cao, nghèo thấp) (cảnh 7). Nốt C–E–G khi từng cảm biến xuất hiện, tiếng chuông số chính, tiếng lướt có cao độ ở mỗi lần chuyển cảnh, hợp âm kết. Không có tiếng ồn/xì.
- `node tools/audio.mjs` → `audio-raw.wav` (−15,5 LUFS), rồi
  `ffmpeg -y -i audio-raw.wav -af "volume=0.5dB,alimiter=limit=0.89:level=false" audio.wav` → **−15,0 LUFS**.

## Kỹ thuật
- `efi-time.js`: đồng hồ chung (góc trục khuỷu tích phân từ tốc độ vẽ, thời điểm phun, độ rộng xung, hoà khí, tốc độ xe, sự kiện âm thanh) cho cả hình và tiếng.
- `index.html`: `render(t)` vẽ lại toàn bộ SVG mỗi khung (tất định); timeline GSAP chỉ đẩy biến thời gian. Hình xe lấy từ `phanh-abs-hyperframes`, hàm hỗ trợ/tiêu đề/nhãn từ `che-hoa-khi-hyperframes`, kim phun cắt lớp + so sánh giọt từ `phun-xang-hyperframes`.
- `node_modules/gsap` là bản sao thật (symlink ra ngoài thư mục bị máy chủ render chặn: lỗi 404 gsap).

## Kiểm tra
- `npx hyperframes@0.10.9 check`: 0 lỗi. Cảnh báo: `composition_file_too_large`, `line_unread` (vẽ lại SVG mỗi khung; số xi lanh và pill ×N đổi nhanh lúc tăng tốc ở cảnh 4) — bình thường theo HYPERFRAMES.md §5.
- `node tools/layoutcheck.mjs 0.05`: PASS.
- `npx hyperframes@0.10.9 render --output renders/final.mp4`: h264 + aac, 67,5 s.
- `python3 ../../channel/stillcheck.py renders/final.mp4`: PASS.
- ebur128: −15,0 LUFS. silencedetect −40 dB / 1 s: không có đoạn lặng.
- Bảng ảnh mỗi 1,5 s: `review1/sheet.jpg`.

## Nguồn chính (chi tiết trong `research.md`)
- 2NR-FE: https://en.wikipedia.org/wiki/Toyota_NR_engine ; thông số Vios E CVT VN (EFI, 42 L, Euro 5): https://bonbanh.com/chi-tiet-thong-so-ky-thuat-xe-toyota-vios-e-cvt-2025-17263
- Toyota 1NZ-FE (động cơ Vios đời trước) — hệ không hồi, cụm bơm trong bình có bộ điều áp, kim phun gắn sát xu páp nạp, MAF dây nóng, 36-2 răng: tài liệu đào tạo Toyota (link ở research §1.2).
- Áp suất ≈ 304–343 kPa trên các máy phun cổ hút Toyota; xung không tải 1–3 ms trong data list Toyota (2AZ/2GR/1NZ): research §1.3, §2.2.
- Phun tuần tự "một lần mỗi 2 vòng trục khuỷu": tài liệu Toyota 1UR-FE SFI (research §2.3).
- 14,7 : 1, cảm biến oxy, xúc tác ba thành phần chỉ làm sạch trong dải hẹp quanh tỉ lệ chuẩn: Wikipedia Oxygen sensor / Catalytic converter.
- Euro 5 cho ô tô mới ở VN từ 01/01/2022 (QĐ 49/2011/QĐ-TTg; transportpolicy.net).

## Chỗ chưa chắc / đã đơn giản hoá
1. Áp suất 2NR-FE không tìm thấy; ≈3 bar lấy từ các máy Toyota phun cổ hút khác (ghi "≈").
2. Số lỗ phun của 2NR-FE chưa xác minh (12 lỗ chỉ đúng cho 1NZ-FE) → dùng số chính "4 kim phun"; hai chùm sương cho hai xu páp nạp là cách vẽ hợp lý [E].
3. Xung ≈2,5 ms không tải và ≈13 ms hết ga là tính toán [C] với lưu lượng kim giả định 200 cm³/phút [E]; "≈ 5×" là tỉ số 13/2,5.
4. Thứ tự nổ 1-3-4-2 là chuẩn của máy 4 xi lanh thẳng hàng Toyota, chưa thấy trong tài liệu 2NR [E] → chỉ ghi dòng nhỏ. Góc phun (kết thúc 680°, 30° trước khi xu páp nạp mở), thời điểm xu páp, chiều dài thanh truyền 145 mm, khoảng cách xi lanh 80 mm, đường kính xu páp, kích thước cổ hút: [E].
5. MAF (dây nóng) rất có thể đúng (1NZ-FE, 1NR-FE, phụ tùng Vios), chưa thấy trong tài liệu 2NR.
6. Cảm biến trước xúc tác trên Vios VN (A/F dải rộng hay oxy kiểu chuyển mạch) chưa xác nhận → vẽ "cảm biến oxy" chung chung, không ghi điện áp. Tốc độ dao động ≈2,5 lần/giây chỉ minh hoạ "vài lần mỗi giây"; độ rộng dải xanh trên đồng hồ là phóng đại, không có số.
7. Cảnh 6: hướng thay đổi của thanh xung đúng nguyên lý (khí ↑ → dài; vòng tua ↑ cùng lượng khí → ngắn; máy nguội → dài), độ lớn là minh hoạ. Đoạn "lạnh → nóng" là so sánh hai trạng thái, không phải tua nhanh thời gian thật.
8. Cảnh 8: vòng tua, độ dài xung khi đạp ga và thời điểm ngắt/phun lại là minh hoạ [E]; không ghi vòng tua ngắt xăng.
9. Lượng ≈10 µL [C] với MAP 30 kPa, VE 0,8; "giọt" = 50 µL (giọt dược điển, [V-weak]).
10. Kim nhấc ≈0,1 mm ngoài thực tế, vẽ phóng to; máy trong khoang ở cảnh 1/8 là hình khối đơn giản, không phải bản vẽ 2NR.
