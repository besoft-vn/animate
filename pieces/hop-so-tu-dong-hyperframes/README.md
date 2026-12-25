# Hộp số tự động ô tô — HyperFrames + Three.js

Video dọc 1080×1920, 30 fps, **97,6 giây**, không lời: chữ tiếng Việt, nhạc nền mềm và tiếng máy thật (hiệu ứng ElevenLabs).
Thế giới 3D: Three.js r170 trong HyperFrames (canvas#gl), chữ là lớp SVG (svg#stage). Nguồn, bảng phần tử đóng, tỉ số: **research.md**. Luật trình bày: channel/HYPERFRAMES.md, HYPERFRAMES-3D.md.

Mô hình: hộp số 6 cấp kiểu Lepelletier (bộ hành tinh đơn 37/71 + Ravigneaux 31/38/85, ly hợp A B E, phanh C D, theo số răng ZF 6HP26), không hãng, không logo.
Bộ phận (dựng lại theo TECHSPEC.md, vòng 3): bánh đà có lỗ giảm trọng + 6 bu-lông vào vấu biến mô; biến mô hình xuyến dẹt (elip), bánh bơm 31 cánh và tua-bin 29 cánh cong dày 2,4 mm (góc vào/ra theo A1, có tai gài qua vỏ), stato 16 cánh hình cánh máy bay đúc lấp vòng trong + khớp một chiều 14 con lăn, ly hợp khoá: piston lòng chảo + đĩa ma sát riêng + giảm chấn 8 lò xo xoắn tiếp tuyến trong 2 tấm giữ, 24 dải dầu mảnh xoắn quanh lõi, chỉ vẽ trong hai dải mỏng sát hai mặt cắt (giữa lõi và vỏ, vòng 4); bơm lưỡi liềm 11/13 có cửa hút/đẩy hình hạt đậu; bộ hành tinh trước (m 1,7 mm) nằm trong tang trống A, cần dẫn có chân cầu, chốt, ổ kim, vòng đệm; trục S1 cố định; 5 cụm đĩa theo số đĩa thật (A 5, B 5, C 5, D 6, E 7 đĩa ma sát) với đĩa ép + phanh hãm, đĩa gợn sóng, tang trống có khe, moay-ơ then hoa, piston chữ L có phớt, lò xo hồi (A: lò xo đĩa); giá đỡ giữa; Ravigneaux m 2,1 mm (bánh răng dài dịch chỉnh +0,25, tâm L–SH 21,25 m), cần dẫn có chân cầu và chốt; trục ra then hoa + mặt bích 4 bu-lông, khoá đỗ dạng cần có răng, chốt xoay, côn đẩy; vỏ có 12 gân dọc, bệ, mặt bích các-te; cụm cơ điện tử: tấm rãnh dầu, tấm ngăn, thân van có lỗ con trượt (nút + kẹp), mê cung rãnh dầu, bo điều khiển, 6 van điều áp + 1 van bật/tắt nằm ngang, đầu cắm 1 đen, 3 xanh, 3 vàng, các-te, lọc. Răng thân khai có góc lượn chân (A4), nghiêng 20°. Xe, đường, cây: `car.js` (lấy từ "Vượt xe khuất tầm nhìn").

## Các cảnh
Màu: trục vào/đường lực **cam** · phần tử bị giữ **đỏ** · ra **xanh lá** · dầu **vàng cam** · ly hợp **xanh lơ** · số chính **vàng**.
Cảnh 10 là **một cú máy liền 16 s** (45–61 s), không cắt, không tối hình: bắt đầu chậm 40 lần (pill "chậm 40 lần"), 47,5–49,6 s tăng lên **tốc độ thật** ở biến mô (49,6–51,4 s, pill "tốc độ thật", nhoè chuyển động thật 8 lớp; số 1, xe bò ≈ 8 km/h: máy ≈ 1.400 vòng/phút, tua-bin 845 vòng/phút → ν ≈ 0,6, stato bị giữ (đỏ), trục ra 3,4 vòng/s — minh hoạ), 51,4–52,8 s chậm lại 40 lần cho phần bánh răng (bánh hành tinh ≤ 6°/khung), máy trượt dọc trục theo đường lực và **dừng lại** ở từng cụm: biến mô (bánh bơm cam, tua-bin xanh thép, nhoè có màu và vệt) → trục vào, bơm → bộ hành tinh trước trong tang trống A (52,2–55 s) → phanh D đỏ (55–57 s, nhãn duy nhất "phanh D") → Ravigneaux (57–59,6 s: cần dẫn đỏ vì bị giữ, bánh hành tinh cam, vành + trục ra xanh lá) → lùi ra trục thứ cấp. Chữ đổi theo chặng (mờ ra/mờ vào trên nền hình chạy liên tục).

| # | Thời gian | Tiêu đề / dòng phụ | Số chính / nhãn | Hình |
|---|---|---|---|---|
| 1 | 0–4,5 s | Không côn, vẫn 6 số / Chỉ nhấn ga, xe tự sang số. Vì sao? (tốc độ thật) | 6 cấp số (0,8 s) | Xe trắng lao tới gần máy ngay từ khung đầu, lên số ở 2,4 s |
| 2 | 4,5–8,5 s | Chỉ có ga và phanh / Không bàn đạp côn, cần số P R N D | nhãn "cần số" | Nhìn từ sau ghế lái (xe tay lái thuận, thêm đèn trong khoang): vô-lăng, táp-lô ở trên, phanh bên trái, ga bên phải sáng khi nhấn; máy cẩu sang cần số P→R→N→D |
| 3 | 8,5–13 s | Vào trong hộp số / Nằm ngay sau động cơ | ≈ 9 lít · "hộp số tự động" | Vỏ xe mờ dần, lộ máy 4 xi lanh (minh hoạ) và hộp số; máy tiến sát hộp số |
| 4 | 13–18 s | Biến mô: hai quạt dầu / Xe đứng yên, máy vẫn nổ không tắt (chậm ≈ 40 lần) | ≈ 750 vòng/phút · "biến mô" | Bánh bơm cam quay, dòng dầu vàng, tua-bin xanh (có vạch sẫm) đứng yên rồi quay theo |
| 5 | 18–23 s | Stato nhân mô-men / Dầu quay đầu, đẩy tua-bin mạnh hơn | ≈ 2× · "stato" | Stato đỏ khi khớp một chiều giữ (ν < 0,85), hết đỏ và quay tự do khi tới điểm ghép (ν ≈ 0,85–0,93) |
| 6 | 23–28 s | Chạy đều: khoá lại / Ly hợp ép vào vỏ, hết trượt dầu | 1 : 1 · "ly hợp khoá" | Piston khoá ép đĩa ma sát vào vỏ (sáng xanh lơ), dòng dầu tắt dần |
| 7 | 28–34 s | Giữ một bánh răng / Giữ mặt trời, cần dẫn quay chậm lại | 1,52 : 1 = (71 + 37) ÷ 71 răng · "bộ hành tinh" | Bộ hành tinh trước nhìn từ phía trước, bỏ tấm cần dẫn trước để thấy cả 4 chỗ ăn khớp; S1 đỏ, vành cam, cần dẫn xanh lá |
| 8 | 34–39,5 s | Dầu ép chặt các đĩa / Ly hợp khoá hai trục (khe hở vẽ to) | "ly hợp nhiều đĩa" (bên trái, có đường dẫn) | Mặt cắt nửa trên của cả cụm A nhìn vuông góc (tang trống, piston, lò xo hồi, chồng đĩa, moay-ơ), nửa dưới mờ dần; khe hở vẽ to 1,2 mm/khe (minh hoạ): piston (xanh lơ) đi trước, rồi chồng đĩa ngắn lại; moay-ơ bắt đầu quay theo từ lúc chạm đĩa |
| 9 | 39,5–45 s | Bộ hành tinh kép / Hai mặt trời, chung một vành răng | 85 răng · "bánh răng dài" | Nhìn gần dọc trục, nêm cắt hẹp: vành 85 răng gần tròn, cần dẫn trong mờ; mặt trời nhỏ (31 răng) màu vàng đồng, mặt trời lớn (38 răng) xanh nhạt; 3 dài + 3 ngắn |
| 10 | 45–61 s (một cú máy) | Từ động cơ vào → Dầu quay tua-bin → Vào bộ hành tinh (Số 1: ly hợp A nối, phanh D giữ) → Ra trục thứ cấp | "phanh D" · 4,17 : 1 (góc dưới trái, hiện lúc lùi ra trục thứ cấp) | Như trên |
| 11 | 61–77,5 s | Mỗi số đóng 2 phần tử / Ly hợp nối, phanh giữ: ra tỉ số khác | Số 1…6, Số lùi + tỉ số; hàng A B C D E | Mặt cắt dọc (dựng đứng), mỗi 2,3 s một số: mọi đĩa, moay-ơ, piston của 2 cụm đóng nhuộm màu và sáng 1,3 (ly hợp xanh lơ, phanh đỏ); 3 cụm mở không nhận màu đường lực và mờ còn 30 %; đường dẫn từ chữ tới cụm (cụm E đi dọc mép trái rồi ngang) |
| 12 | 77,5–82,5 s | Bộ não: hộp van / Máy tính bật van, dầu đi đóng ly hợp | "van điện từ" | 3 van bật lần lượt (tiếng tách), dòng dầu chạy lên |
| 13 | 82,5–93,2 s | Tự sang 6 số, êm ru / Mỗi lần sang số, kim vòng tua tụt (minh hoạ) | đồng hồ đặc, D1…D6, km/h | Tăng tốc 2,8 m/s², lên số ở 1.800 vòng/phút (84,5 / 85,8 / 87,4 / 89,0 / 90,9 s), số 6 hiện 2,3 s; nhạc hạ ≈ 5 dB |
| 14 | 93,2–97,6 s | Thẻ kết (4,4 s) + 3 dấu ✓ | "Bố trí 6 cấp phổ biến · minh hoạ" | Máy lượn mềm từ cảnh 13, lùi xa và bám theo xe; cả xe (kể bánh) nằm dưới thẻ, y ≈ 1.180–1.470 |

Bánh răng nghiêng 20° (mặt trời/bánh hành tinh ngược chiều nhau, vành cùng chiều bánh hành tinh); mỗi bộ hành tinh có **một mặt phẳng gốc xoắn chung** (`GB.ps1.xref`, `GB.rav.xref`) nên mọi chỗ ăn khớp đúng ở mọi mặt cắt dọc trục (kiểm: sai pha tối đa 1,3·10⁻¹² bước răng ở 507 thời điểm × 7 mặt phẳng).
Thứ tự dọc trục theo 6HP thật (TECHSPEC A0): biến mô → bơm (ống đỡ S1) → bộ hành tinh trước trong tang trống A → A → E → B với phanh C bọc ngoài → giá đỡ giữa → phanh D → Ravigneaux → trục ra; trục trung gian từ moay-ơ E tới cần dẫn Ravigneaux.

## Dựng
- `at-time.js`: đồng hồ chung (mốc `S`, sự kiện `T`), số răng `Z`, bảng `GEARS`, `solveGear` (Willis), `state(t)` (tốc độ mọi bộ phận + phần tử đang đóng, chuyển số mềm), góc tích phân 1 kHz (`ang`), `gearAngles(t)` (pha răng: mặt trời–bánh hành tinh ăn ngoài fS+fP ≡ ½, vành–bánh hành tinh ăn trong fR−fP ≡ ½; góc vành/mặt trời suy từ ăn khớp được "bám" vào góc tích phân trong ½ bước răng → răng luôn khớp, không nhảy), `drive(t)` (cảnh 13), camera từng cảnh (`orb()` quỹ đạo quanh trục hộp số, cú máy `TK` + spline Hermite/Catmull-Rom), `looks(t)` (bộ phận nào hiện/mờ), `cut(t)` (nêm cắt). Dùng chung bởi index.html, tools/audio.mjs, tools/layoutcheck.mjs.
- `at-models.js`: `buildGearbox(K)` (mọi bộ phận, mặt cắt bằng 2 mặt phẳng cắt qua trục, `clipIntersection`), `buildEngine()`, `buildCabin()` (cửa số P R N D vẽ bằng canvas, cập nhật khi đổi số), `buildRoad()`.
- Nhoè chuyển động thật (không còn vật thay thế trong mờ): khi chi tiết quay nhanh nhất đi ≥ 24°/khung, `GLR` render 4 (≥ 24°) hoặc 8 (≥ 60°) khung con trải trên nửa khung (màn trập 180°) vào render target HalfFloat (MSAA 4) và cộng trung bình, rồi tone-map ra màn hình.
- `tools/layoutcheck.mjs`: chuyển sang `at-time.js`; điểm vật chính lấy trên hình trụ quanh trục (`fcylW`) thay cho hộp chữ nhật (hộp làm vật trông to hơn thật).
- Render: `npx hyperframes@0.10.9 render --output renders/final.mp4` (tác vụ nền, 2.928 khung, một lượt; đoạn cú máy chậm nhất). Nếu cần sửa một cảnh, render riêng đoạn đó và ghép khung chính xác (ví dụ từ vòng trước, mốc cũ):
  ```
  npx hyperframes@0.10.9 render --start 77.5 --end 95 --output seg/s11.mp4          # 525 khung, ≈ 9 phút
  ffmpeg -i seg/full1.mp4 -i seg/s11.mp4 -i audio.wav -filter_complex "[0:v]trim=start_frame=0:end_frame=2325,setpts=PTS-STARTPTS[a];[1:v]trim=start_frame=0:end_frame=525,setpts=PTS-STARTPTS[b];[0:v]trim=start_frame=2850:end_frame=3540,setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1:a=0,fps=30[v]" -map "[v]" -map 2:a -c:v libx264 -crf 14 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart renders/final.mp4
  ```
  (render lại cả phim một lượt cũng ra cùng hình). Vòng 4 (REVIEW4): render lại toàn phim thành 3 đoạn 0–45 / 45–61 / 61–97,6 s (mỗi tác vụ nền tối đa 2 giờ) rồi nối khung chính xác với audio.wav (lệnh ở cuối mục này). Vòng 3: một lượt mất 2 giờ 4 phút (đoạn tốc độ thật 8 lớp nhoè ≈ 30 s/khung, gần 1,1 triệu đỉnh), rồi sửa 2,7 s cuối cảnh 11 và ghép lại:
  ```
  npx hyperframes@0.10.9 render --start 74.8 --end 77.5 --output seg/s11end.mp4     # 81 khung
  ffmpeg -i seg/full3.mp4 -i seg/s11end.mp4 -i audio.wav -filter_complex "[0:v]trim=start_frame=0:end_frame=2244,setpts=PTS-STARTPTS[a];[1:v]trim=start_frame=0:end_frame=81,setpts=PTS-STARTPTS[b];[0:v]trim=start_frame=2325:end_frame=2928,setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1:a=0,fps=30[v]" -map "[v]" -map 2:a -c:v libx264 -crf 14 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart renders/final.mp4
  ```
- Vòng 4, lệnh nối (3 đoạn render mới, khung tại mốc 45 s và 61 s khớp ảnh chụp riêng ≥ 45 dB PSNR):
  ```
  npx hyperframes@0.10.9 render --start 0 --end 45 --output seg/r5a.mp4      # 1.350 khung, ≈ 43 phút
  npx hyperframes@0.10.9 render --start 45 --end 61 --output seg/r5b.mp4     # 480 khung, ≈ 75 phút (tốc độ thật 8 lớp nhoè)
  npx hyperframes@0.10.9 render --start 61 --end 97.6 --output seg/r5c.mp4   # 1.098 khung, ≈ 26 phút
  ffmpeg -i seg/r5a.mp4 -i seg/r5b.mp4 -i seg/r5c.mp4 -i audio.wav -filter_complex "[0:v][1:v][2:v]concat=n=3:v=1:a=0,fps=30[v]" -map "[v]" -map 3:a -c:v libx264 -crf 14 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart renders/final.mp4
  ```
- Bản tải lên: `ffmpeg -i renders/final.mp4 -c:v libx264 -crf 19 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart renders/upload.mp4`.
- Kiểm tra: `npx hyperframes@0.10.9 check`, `node tools/layoutcheck.mjs 0.05`, `python3 ../../channel/stillcheck.py renders/final.mp4`, `ffmpeg -i renders/final.mp4 -af ebur128 -f null -`, `ffmpeg -i renders/final.mp4 -af silencedetect=n=-40dB:d=1 -f null -`.

## Âm thanh
- ElevenLabs `eleven_text_to_sound_v3`, 8 lần tạo (mỗi lần nhiều biến thể; chọn theo đo mức và độ ổn định), mp3 trong `sfx/`: idle (máy 4 xi lanh nổ không tải, 8 s), rev (máy giữ vòng tua có tải nhẹ, 8 s), whine (tiếng rít bánh răng hộp số, 8 s), hiss (dầu thuỷ lực xì, 2 s), clunk (ly hợp ướt đóng, 1,5 s), sol (van điện từ tách, 3 s), pass (xe lướt qua, 6 s), lever (cần số P→R→N→D, 3 s). Bản chọn: idle1, rev1, whine2, hiss2, clunk1, sol2, pass1, lever2.
- Đổi sang f32 (gitignore):
  ```bash
  cd sfx && for p in idle:idle1 rev:rev1 whine:whine2 hiss:hiss2 clunk:clunk1 sol:sol2 pass:pass1 lever:lever2; do o=${p%%:*}; i=${p##*:}; ffmpeg -v error -y -i $i.mp3 -af loudnorm=I=-20:TP=-2,aresample=48000 -ac 1 -ar 48000 -f f32le $o.f32; done
  ```
- Trộn: `node tools/audio.mjs` → `audio-raw.wav`, rồi
  `ffmpeg -y -i audio-raw.wav -af "volume=11dB,alimiter=limit=0.82:level=false" audio.wav` → **−14,7 LUFS** (bản phim: −14,8 LUFS, LRA 6,7 LU, đỉnh −1,2 dBFS), không đoạn lặng > 1 s (n = −40 dB).
- Bố trí: cảnh 1 xe lướt qua + máy (tốc độ phát hạ khi lên số); cảnh 2–6 máy nổ không tải, ga nhấn nhẹ ở cảnh 2, 4 tiếng nấc cần số cắt từ bản ghi; dầu xì ở cảnh biến mô (tắt dần khi khoá), cảnh ly hợp và hộp van; tiếng ly hợp đóng ở 25,3 s, 36,2 s, mỗi lần đổi số ở cảnh 11 (kèm tiếng van) và nhẹ hơn ở mỗi lần lên số cảnh 13; tiếng rít bánh răng nhỏ, chậm ở cảnh hành tinh, tăng cao độ theo đồng hồ trong cú máy (tiếng máy có tải chỉ vang trong đoạn tốc độ thật); cảnh 13 tốc độ phát tiếng máy theo vòng tua (tụt ở mỗi lần lên số), nhạc nền hạ ≈ 5 dB (×0,55). Nhạc nền pad + bass + pluck 88 BPM (Rê trưởng), pluck ở số chính, hợp âm kết.
