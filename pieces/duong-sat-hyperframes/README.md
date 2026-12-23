# Băng qua đường sắt khi tàu tới — HyperFrames + Three.js

Video dọc 1080×1920, **79,0 giây**, không lời: chữ tiếng Việt, nhạc nền và hiệu ứng âm. Thế giới 3D vẽ bằng Three.js r170 bên trong HyperFrames, chữ là lớp SVG phủ lên (cùng khung với "Điểm mù xe tải").
Nguồn và con số: research.md. Luật trình bày: HYPERFRAMES.md, HYPERFRAMES-3D.md.
Mô hình: đường ngang **cảnh báo tự động** (2 cần chắn nửa đường, cột 2 đèn đỏ luân phiên + chuông, tủ thiết bị), đường sắt khổ 1 m, đầu máy diesel kiểu D19E (không logo, không số) + 3 toa khách, người đi xe máy đội mũ bảo hiểm.

## Các cảnh
Màu: nguy hiểm **đỏ** · an toàn **xanh lá** · số **vàng** · "bạn" **cam**.

| # | Thời gian | Tiêu đề / dòng phụ | Số chính | Hình |
|---|---|---|---|---|
| 1 | 0–9 s | Còn kịp không? / Chuông kêu, cần chắn đang hạ (tốc độ thật) | tàu xa ≈ 750 m | Camera sau lưng người lái → mắt người lái, quay đầu sang trái; cần chắn hạ 1→9 s; tàu chỉ là một đốm đèn |
| 2 | 9–18 s | Vì sao chắn đóng sớm? / Khoảng dư an toàn, không để băng qua | ≥ 40 s (đặt trên đoạn "chắn hạ xong → tàu tới" của thanh thời gian) | Cận cảnh cần chắn đã hạ, đèn đỏ nháy (có quầng sáng), đường ray phía sau; thanh thời gian: đèn, chuông → chắn hạ xong → tàu tới, có con trỏ "bây giờ" |
| 3 | 18–28 s | Nhanh hơn bạn tưởng / Vật càng to càng trông chậm (tốc độ thật) | 17 m mỗi giây (60 km/h · minh hoạ) | Mắt người lái ở vạch dừng; tàu từ 180 m tới sát, qua cọc 100 m, 50 m |
| 4 | 28–38 s | Tàu không dừng kịp / Không lách được, phanh vẫn trượt xa (tua nhanh ×4) | ≈ 280 m; xe máy ≈ 40 m | Nhìn cao; tàu phanh từ cọc đỏ, dải đỏ dài dần, tia lửa ở bánh; dải vàng 40 m rộng 4 m ở phía bên kia ray, cùng điểm bắt đầu |
| 5 | 38–49 s | Lách qua cần chắn / Xe kẹt giữa ray, tàu không kịp dừng | ✕ Không kịp · tàu nặng ≈ hàng trăm tấn | Camera chéo từ phía đường tới: thấy rõ cần chắn đang hạ, đèn trên cần và xe máy vòng qua đầu cần (38–41 s); camera lướt sang nhìn dọc ray (41,2–43,4 s) để thấy tàu tới; xe kẹt giữa ray; còi dài → tiếng rít phanh → chạm = chớp trắng + tiếng va kim loại; đứng hình, người lái thành bóng đỏ (không máu me) |
| 6 | 49–62,5 s | Dừng trước vạch / Chờ tàu qua hẳn, chắn mở mới đi (tốc độ thật) | ≈ 9,5 m (vạch dừng → ray), đặt phía trên tàu | Tàu chạy qua, đèn tắt khi toa cuối qua hết, cần nâng 56,3–61,3 s, rồi mới đi; ✓ chờ tàu qua hẳn → ✓ chắn mở hẳn mới đi |
| 7 | 62,5–73 s | Xe chết máy trên ray? / Bỏ xe, chạy chéo về phía tàu tới | 45° | Xe dựng chân chống nghiêng, người chạy chéo 45° về phía tàu, ra xa ray; mũi tên đỏ "tàu tới" trên ray; tàu thấy rõ từ đầu cảnh; đèn và đèn trên cần nháy; vùng đỏ = hướng mảnh vỡ; vòng xanh = chỗ an toàn. Tàu kéo còi 66,8 s, phanh gấp 67,6 s nhưng lúc cắt cảnh còn cách xe ≈ 25 m, ≈ 48 km/h: không dừng kịp |
| 8 | 73–79 s | Thẻ kết: "Chuông kêu, đèn nháy: dừng trước vạch, chờ tàu qua hẳn." + 3 dòng ✓ | – | ghi chú "Tốc độ, quãng phanh: minh hoạ, ≈" |

## Dựng (khác với Điểm mù xe tải)
- `ds-time.js`: đồng hồ dùng chung (mốc cảnh, vị trí tàu theo từng cảnh, trạng thái đèn/chuông/cần chắn `crossing(t)`, người lái, người chạy cảnh 7, camera, `project()`). Dùng bởi index.html, `tools/audio.mjs`, `tools/layoutcheck.mjs`.
- `models.js`: người, xe máy (từ Điểm mù xe tải) + `buildTrack` (ray, tà vẹt instanced, ba-lát, lập lách mối nối 12,5 m), `buildBarrier`, `buildSignal`, `sign210`, `buildCrossingWorld` (đường, vạch, mặt đường ngang bê tông, nhà ống, cây, cột điện), `buildLoco` (16,89 m, Co'Co', 2 ca-bin, đèn pha, tài xế), `buildCoach` (20,3 m).
- Tàu: trục toạ độ toa có đầu móc ở z = 0, quay `rotation.y = −π/2` để chạy theo +X; bánh quay theo quãng đường. Đèn pha xa dùng sprite cộng sáng kích thước cố định trên màn hình để đọc được trên điện thoại.
- Âm thanh: `node tools/audio.mjs` → `audio-raw.wav`, rồi `ffmpeg -y -i audio-raw.wav -af "volume=13.5dB,alimiter=limit=0.82:level=false" audio.wav` (≈ −15,1 LUFS, true peak −1,1 dBFS). 120 ms trước va chạm, còi/rít phanh/chuông/máy giảm ≈ 8 dB để tiếng va chạm nổi bật; lúc cắt sang cảnh 6 có fade-in 150 ms.
- Kính chắn gió đầu máy: phải đặt cách mặt nghiêng 5,5 cm vì `sideExtrude` có bevel 4 cm đẩy mặt thật ra trước; vật liệu kính tối, ít kim loại, hai mặt, có khung cao su đen và trụ giữa. Quầng đèn pha nằm ở hai đèn trong dải xanh (y 2,24 m). Người nghe đặt tại camera: máy diesel, còi, tiếng "tắc" mối ray to dần khi tàu tới gần (1/d) và có Doppler; chuông ding khi đèn nháy; rít phanh (cảnh 5 mạnh, cảnh 7 nhẹ, cảnh 4 xa); va chạm = ầm trầm + tiếng kim loại + nhiễu ≤ 0,35 s đúng lúc chớp trắng, rồi tiếng ngân và chuông tiếp tục.
- Render: chạy `npx hyperframes@0.10.9 render --output renders/final.mp4` bằng tác vụ nền của công cụ (không dùng `setsid nohup`: lệnh render tự huỷ khi tiến trình cha thoát, lỗi `render_cancelled_parent_exited`).
- Kiểm tra: `npx hyperframes@0.10.9 check` (0 lỗi), `node tools/layoutcheck.mjs 0.05` (PASS), `python3 ../../channel/stillcheck.py renders/final.mp4`, ebur128, `silencedetect=n=-40dB:d=1`.

## Nguồn (tóm tắt)
- Luật TTATGTĐB 36/2024/QH15, Điều 24 (VBHN 55/VBHN-VPQH): dừng trước vạch dừng khi đèn đỏ nháy, chuông kêu, chắn đang dịch chuyển/đã đóng; xe hỏng trên đường ngang phải báo hiệu dừng tàu ngay.
- QCVN 104:2025/BXD (dự thảo) / QCVN 104:2019: 2 đèn đỏ luân phiên 40–60 lần/phút; chắn hạ 7–8 s sau đèn, đóng xong ≥ 40 s trước tàu; đóng/mở ≤ 12 s; mở khi tàu rời đường ngang; ≥ 3 đèn trên cần; sọc đỏ–trắng 45–50°.
- TT 25/2018/TT-BGTVT: vạch dừng cách chắn 3 m, chắn cách ray ngoài ≥ 6 m, mặt đường ngang 2 m mỗi phía ray.
- QCVN 08:2018/BGTVT: khoảng cách hãm của tàu dùng hãm gió ép không quá 800 m.
- D19E (Wikipedia, VietnamPlus, Báo Đầu tư): 16,892 m, 81 t, khổ 1 m, Co'Co'.
- Ảo giác kích thước–tốc độ: Clark, Perrone & Isler 2013 (Accident Analysis & Prevention 55).
- Xe kẹt trên ray: Operation Lifesaver, PennDOT — ra khỏi xe, chạy chéo ≈ 45° về phía tàu tới, xa đường ray.

## Chỗ sơ đồ / chưa chắc
- Cảnh 1: đèn và chuông đã chạy từ trước khi video bắt đầu (≈ 7,5 s trước khi cần hạ ở 1 s); thanh thời gian ở cảnh 2 cho thấy đúng thứ tự này.
- Cảnh 5: cần chắn song song với đường ray nên một góc máy không thể vừa thấy cần nằm ngang vừa thấy tàu từ xa; vì vậy camera lướt giữa hai góc.
- Tốc độ tàu 60 km/h, phản ứng 3 s, giảm tốc 0,6 m/s² là ước lượng → "≈ 280 m" (dưới giới hạn 800 m của QCVN 08). Có ghi "minh hoạ".
- QCVN 104:2025 là dự thảo; TT 25/2018 đã được thay (TT 29/2023, TT 34/2025/TT-BXD) — các khoảng cách chưa đối chiếu bản mới; "≈ 9,5 m" lấy theo mô hình (≥ 9 m theo TT 25/2018).
- Chọn đường ngang tự động, không có nhà gác. Biển 210 giản lược; không có biển chữ "Dừng lại khi có tín hiệu". Sọc cần chắn dùng sọc đều.
- Đoàn tàu rút còn 1 đầu máy + 3 toa. Kích thước toa là ước lượng.
- Bắc–Nam là đường đơn, nên không có cảnh "tàu thứ hai".
- Không dùng số thống kê tai nạn (các nguồn không thống nhất phạm vi).

## Âm thanh phanh và va chạm (sửa 23/12)
Tiếng ray rít khi phanh và tiếng va chạm là hiệu ứng tạo bằng ElevenLabs (eleven_text_to_sound_v3), không còn tổng hợp bằng sóng sin:
- `sfx/brake.mp3`: tàu diesel phanh khẩn, bánh thép rít trên ray (5 s), nối vòng thành `sfx/brake.f32`.
- `sfx/crash.mp3`: đầu máy đâm xe máy, kim loại bẹp, nhựa và kính vỡ, mảnh văng trên đá (3 s), điểm chạm ở 0,09 s.

Tạo lại file `.f32` (đã gitignore) trước khi chạy `node tools/audio.mjs`:
```
cd sfx && ffmpeg -y -i brake.mp3 -ar 48000 -ac 1 b.wav && ffmpeg -y -i b.wav -i b.wav -i b.wav -filter_complex "[0]atrim=0:4.6[a];[1]atrim=0.8:4.6,asetpts=PTS-STARTPTS[b];[2]atrim=0.8:5.0,asetpts=PTS-STARTPTS[c];[a][b]acrossfade=d=0.5[ab];[ab][c]acrossfade=d=0.5" -ar 48000 -ac 1 -f f32le brake.f32 && ffmpeg -y -i crash.mp3 -ar 48000 -ac 1 -f f32le crash.f32 && rm b.wav
```
Sau đó: `ffmpeg -y -i audio-raw.wav -af "volume=13.0dB,alimiter=limit=0.82:level=false" audio.wav` (≈ −14,2 LUFS), rồi ghép tiếng vào video đã dựng (không cần dựng lại hình).
