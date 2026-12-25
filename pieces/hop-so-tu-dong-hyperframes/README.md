# Hộp số tự động ô tô — HyperFrames + Three.js

Video dọc 1080×1920, 30 fps, **97,6 giây**, không lời: chữ tiếng Việt, nhạc nền mềm và tiếng máy thật (hiệu ứng ElevenLabs).
Thế giới 3D: Three.js r170 trong HyperFrames (canvas#gl), chữ là lớp SVG (svg#stage). Nguồn, bảng phần tử đóng, tỉ số: **research.md**. Luật trình bày: channel/HYPERFRAMES.md, HYPERFRAMES-3D.md.

Mô hình: hộp số 6 cấp kiểu Lepelletier (bộ hành tinh đơn 37/71 + Ravigneaux 31/38/85, ly hợp A B E, phanh C D, theo số răng ZF 6HP26), không hãng, không logo.
Bộ phận: bánh đà + vành răng khởi động (132 răng), biến mô (vỏ, bánh bơm 26 cánh cong, tua-bin 28 cánh cong, stato 13 cánh trên khớp một chiều con lăn, ly hợp khoá có má ma sát + lò xo giảm chấn, 7 ống dòng dầu tuần hoàn), bơm dầu kiểu lưỡi liềm (11/13 răng, lệch tâm), bộ hành tinh trước, 5 cụm đĩa (tang trống, moay-ơ, piston, đĩa ma sát xen đĩa thép), Ravigneaux (3 bánh răng dài + 3 ngắn), trục ra + mặt bích + bánh răng khoá đỗ và chốt, vỏ trong mờ có gân, hộp van (con trượt, rãnh dầu, 6 van điện từ), các-te, lọc. Xe, đường, cây: `car.js` (lấy từ "Vượt xe khuất tầm nhìn").

## Các cảnh
Màu: trục vào/đường lực **cam** · phần tử bị giữ **đỏ** · ra **xanh lá** · dầu **vàng cam** · ly hợp **xanh lơ** · số chính **vàng**.
Cảnh 10 là **một cú máy liền 16 s** (45–61 s), không cắt, không tối hình: bắt đầu chậm (1/40), 47,5–50 s đồng hồ tăng lên tốc độ thật (pill "tốc độ thật" chỉ hiện khi tăng tốc xong; số 1, xe bò ≈ 8 km/h: máy ≈ 1.000 vòng/phút, tua-bin 845 vòng/phút, trục ra 3,4 vòng/s — minh hoạ), máy trượt dọc trục theo đường lực và **dừng lại** ở từng cụm: biến mô (bánh bơm cam, tua-bin xanh thép, nhoè có màu và vệt) → trục vào, bơm → bộ hành tinh trước (52,2–55 s) → phanh D đỏ (55–57 s, nhãn duy nhất "phanh D") → Ravigneaux (57–59,6 s: cần dẫn đỏ vì bị giữ, bánh hành tinh cam, vành + trục ra xanh lá) → lùi ra trục thứ cấp. Chữ đổi theo chặng (mờ ra/mờ vào trên nền hình chạy liên tục).

| # | Thời gian | Tiêu đề / dòng phụ | Số chính / nhãn | Hình |
|---|---|---|---|---|
| 1 | 0–4,5 s | Không côn, vẫn 6 số / Chỉ nhấn ga, xe tự sang số. Vì sao? (tốc độ thật) | 6 cấp số (0,8 s) | Xe trắng lao tới gần máy ngay từ khung đầu, lên số ở 2,4 s |
| 2 | 4,5–8,5 s | Chỉ có ga và phanh / Không bàn đạp côn, cần số P R N D | nhãn "cần số" | Nhìn từ sau ghế lái (xe tay lái thuận, thêm đèn trong khoang): vô-lăng, táp-lô ở trên, phanh bên trái, ga bên phải sáng khi nhấn; máy cẩu sang cần số P→R→N→D |
| 3 | 8,5–13 s | Vào trong hộp số / Nằm ngay sau động cơ | ≈ 9 lít · "hộp số tự động" | Vỏ xe mờ dần, lộ máy 4 xi lanh (minh hoạ) và hộp số; máy tiến sát hộp số |
| 4 | 13–18 s | Biến mô: hai quạt dầu / Xe đứng yên, máy vẫn nổ không tắt (chậm lại) | ≈ 750 vòng/phút · "biến mô" | Bánh bơm cam quay, dòng dầu vàng, tua-bin xanh (có vạch sẫm) đứng yên rồi quay theo |
| 5 | 18–23 s | Stato nhân mô-men / Dầu quay đầu, đẩy tua-bin mạnh hơn | ≈ 2× · "stato" | Stato đứng yên (khớp một chiều khoá) rồi quay tự do |
| 6 | 23–28 s | Chạy đều: khoá lại / Ly hợp ép vào vỏ, hết trượt dầu | 1 : 1 · "ly hợp khoá" | Piston khoá tiến tới vỏ, dòng dầu tắt dần |
| 7 | 28–34 s | Giữ một bánh răng / Giữ mặt trời, cần dẫn quay chậm lại | 1,52 : 1 = (71 + 37) ÷ 71 răng · "bộ hành tinh" | Bộ hành tinh trước (lệch phải, dưới chú thích màu), nhãn bên trái |
| 8 | 34–39,5 s | Dầu ép chặt các đĩa / Ly hợp khoá hai trục quay cùng nhau | "ly hợp nhiều đĩa" | Cụm ly hợp A cắt đôi: piston ép chồng đĩa |
| 9 | 39,5–45 s | Bộ hành tinh kép / Hai mặt trời, chung một vành răng | 85 răng · "bánh răng dài" | Nhìn gần dọc trục, nêm cắt hẹp: vành 85 răng gần tròn, cần dẫn trong mờ; mặt trời nhỏ (31 răng) màu vàng đồng, mặt trời lớn (38 răng) xanh nhạt; 3 dài + 3 ngắn |
| 10 | 45–61 s (một cú máy) | Từ động cơ vào → Dầu quay tua-bin → Vào bộ hành tinh (Số 1: ly hợp A nối, phanh D giữ) → Ra trục thứ cấp | "phanh D" · 4,17 : 1 (góc dưới trái, hiện lúc lùi ra trục thứ cấp) | Như trên |
| 11 | 61–77,5 s | Mỗi số đóng 2 phần tử / Ly hợp nối, phanh giữ: ra tỉ số khác | Số 1…6, Số lùi + tỉ số; hàng A B C D E | Mặt cắt dọc (dựng đứng), mỗi 2,3 s một số: mọi đĩa, moay-ơ, piston của 2 cụm đóng nhuộm màu và sáng 1,3 (ly hợp xanh lơ, phanh đỏ); 3 cụm mở không nhận màu đường lực và mờ còn 30 %; đường dẫn từ chữ tới cụm (cụm E đi dọc mép trái rồi ngang) |
| 12 | 77,5–82,5 s | Bộ não: hộp van / Máy tính bật van, dầu đi đóng ly hợp | "van điện từ" | 3 van bật lần lượt (tiếng tách), dòng dầu chạy lên |
| 13 | 82,5–93,2 s | Tự sang 6 số, êm ru / Mỗi lần sang số, kim vòng tua tụt (minh hoạ) | đồng hồ đặc, D1…D6, km/h | Tăng tốc 2,8 m/s², lên số ở 1.800 vòng/phút (84,5 / 85,8 / 87,4 / 89,0 / 90,9 s), số 6 hiện 2,3 s; nhạc hạ ≈ 5 dB |
| 14 | 93,2–97,6 s | Thẻ kết (4,4 s) + 3 dấu ✓ | "Bố trí 6 cấp phổ biến · minh hoạ" | Máy lượn mềm từ cảnh 13, lùi xa và bám theo xe; cả xe (kể bánh) nằm dưới thẻ, y ≈ 1.180–1.470 |

Bánh răng nghiêng 20° (mặt trời/bánh hành tinh ngược chiều nhau, vành cùng chiều bánh hành tinh); pha răng tính ở mặt giữa nên vẫn ăn khớp.

## Dựng
- `at-time.js`: đồng hồ chung (mốc `S`, sự kiện `T`), số răng `Z`, bảng `GEARS`, `solveGear` (Willis), `state(t)` (tốc độ mọi bộ phận + phần tử đang đóng, chuyển số mềm), góc tích phân 1 kHz (`ang`), `gearAngles(t)` (pha răng: mặt trời–bánh hành tinh ăn ngoài fS+fP ≡ ½, vành–bánh hành tinh ăn trong fR−fP ≡ ½; góc vành/mặt trời suy từ ăn khớp được "bám" vào góc tích phân trong ½ bước răng → răng luôn khớp, không nhảy), `drive(t)` (cảnh 13), camera từng cảnh (`orb()` quỹ đạo quanh trục hộp số, cú máy `TK` + spline Hermite/Catmull-Rom), `looks(t)` (bộ phận nào hiện/mờ), `cut(t)` (nêm cắt). Dùng chung bởi index.html, tools/audio.mjs, tools/layoutcheck.mjs.
- `at-models.js`: `buildGearbox(K)` (mọi bộ phận, mặt cắt bằng 2 mặt phẳng cắt qua trục, `clipIntersection`), `buildEngine()`, `buildCabin()` (cửa số P R N D vẽ bằng canvas, cập nhật khi đổi số), `buildRoad()`.
- Nhoè chuyển động: khi răng/cánh đi quá ≈ 0,45 bước mỗi khung, chi tiết đổi sang bản trong mờ (`BLUR`), cần dẫn có vành quỹ đạo mờ, đĩa ma sát dùng texture phẳng.
- `tools/layoutcheck.mjs`: chuyển sang `at-time.js`; điểm vật chính lấy trên hình trụ quanh trục (`fcylW`) thay cho hộp chữ nhật (hộp làm vật trông to hơn thật).
- Render: `npx hyperframes@0.10.9 render --output renders/final.mp4` (tác vụ nền, 2.928 khung, một lượt; đoạn cú máy chậm nhất). Nếu cần sửa một cảnh, render riêng đoạn đó và ghép khung chính xác (ví dụ từ vòng trước, mốc cũ):
  ```
  npx hyperframes@0.10.9 render --start 77.5 --end 95 --output seg/s11.mp4          # 525 khung, ≈ 9 phút
  ffmpeg -i seg/full1.mp4 -i seg/s11.mp4 -i audio.wav -filter_complex "[0:v]trim=start_frame=0:end_frame=2325,setpts=PTS-STARTPTS[a];[1:v]trim=start_frame=0:end_frame=525,setpts=PTS-STARTPTS[b];[0:v]trim=start_frame=2850:end_frame=3540,setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1:a=0,fps=30[v]" -map "[v]" -map 2:a -c:v libx264 -crf 14 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart renders/final.mp4
  ```
  (render lại cả phim một lượt cũng ra cùng hình; dưới 2 giờ nên không cần chia đoạn).
- Bản tải lên: `ffmpeg -i renders/final.mp4 -c:v libx264 -crf 19 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart renders/upload.mp4`.
- Kiểm tra: `npx hyperframes@0.10.9 check`, `node tools/layoutcheck.mjs 0.05`, `python3 ../../channel/stillcheck.py renders/final.mp4`, `ffmpeg -i renders/final.mp4 -af ebur128 -f null -`, `ffmpeg -i renders/final.mp4 -af silencedetect=n=-40dB:d=1 -f null -`.

## Âm thanh
- ElevenLabs `eleven_text_to_sound_v3`, 8 lần tạo (mỗi lần nhiều biến thể; chọn theo đo mức và độ ổn định), mp3 trong `sfx/`: idle (máy 4 xi lanh nổ không tải, 8 s), rev (máy giữ vòng tua có tải nhẹ, 8 s), whine (tiếng rít bánh răng hộp số, 8 s), hiss (dầu thuỷ lực xì, 2 s), clunk (ly hợp ướt đóng, 1,5 s), sol (van điện từ tách, 3 s), pass (xe lướt qua, 6 s), lever (cần số P→R→N→D, 3 s). Bản chọn: idle1, rev1, whine2, hiss2, clunk1, sol2, pass1, lever2.
- Đổi sang f32 (gitignore):
  ```bash
  cd sfx && for p in idle:idle1 rev:rev1 whine:whine2 hiss:hiss2 clunk:clunk1 sol:sol2 pass:pass1 lever:lever2; do o=${p%%:*}; i=${p##*:}; ffmpeg -v error -y -i $i.mp3 -af loudnorm=I=-20:TP=-2,aresample=48000 -ac 1 -ar 48000 -f f32le $o.f32; done
  ```
- Trộn: `node tools/audio.mjs` → `audio-raw.wav`, rồi
  `ffmpeg -y -i audio-raw.wav -af "volume=11dB,alimiter=limit=0.82:level=false" audio.wav` → **−15,0 LUFS**, LRA 6,7 LU, đỉnh −0,5 dBFS, không đoạn lặng > 1 s (n = −40 dB).
- Bố trí: cảnh 1 xe lướt qua + máy (tốc độ phát hạ khi lên số); cảnh 2–6 máy nổ không tải, ga nhấn nhẹ ở cảnh 2, 4 tiếng nấc cần số cắt từ bản ghi; dầu xì ở cảnh biến mô (tắt dần khi khoá), cảnh ly hợp và hộp van; tiếng ly hợp đóng ở 25,3 s, 36,2 s, mỗi lần đổi số ở cảnh 11 (kèm tiếng van) và nhẹ hơn ở mỗi lần lên số cảnh 13; tiếng rít bánh răng nhỏ, chậm ở cảnh hành tinh, tăng cao độ theo đồng hồ trong cú máy; cảnh 13 tốc độ phát tiếng máy theo vòng tua (tụt ở mỗi lần lên số), nhạc nền hạ ≈ 5 dB (×0,55). Nhạc nền pad + bass + pluck 88 BPM (Rê trưởng), pluck ở số chính, hợp âm kết.
