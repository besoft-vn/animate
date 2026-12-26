# Hộp số tự động: thử lắp từng món (bản lồng tiếng)

Phim dọc 1080×1920, 30 fps, 165,5 s, lồng tiếng Việt (giọng đã chốt: `voice/voice.wav`, phụ đề `subtitles.vi_VN.srt`). Kiểu "phát minh lại": từ một sân khấu gần như trống (khúc máy có trục khuỷu ở trên, bánh xe có phanh đĩa ở dưới), mỗi bộ phận thật của hộp số 6 cấp kiểu Lepelletier bay vào dọc trục (hoặc hiện tại chỗ nếu không có đường đi hợp lệ) đúng lúc lời thoại gọi tên nó, rồi ở lại. Tên "hộp số tự động" chỉ hiện ở câu cuối.

## Tệp
- `lt-lines.js`: 21 câu thoại và mốc thời gian từng chữ (từ voice.json). Mọi mốc cảnh và mốc lắp đều lấy từ đây.
- `at-time.js`: mốc cảnh `S` (bắt đầu từ chữ đầu tiên của câu, trừ 0,25 s), bảng sự kiện `T` (tên chữ → giây), động học (Willis, `solveGear`, 3 hành tinh ở bộ trước), tốc độ từng bộ phận theo cảnh, góc tích phân 1 kHz, pha răng ăn khớp (`gearAngles`), camera từng cảnh, mặt cắt.
- `at-models.js`: hộp số (biến mô có vỏ / bánh bơm / tua-bin / stato / ly hợp khoá tách riêng, bơm, bộ hành tinh trước 3 bánh, 5 chồng đĩa, Ravigneaux, hộp van, vỏ), khúc máy, cabin hai bàn đạp, đường. Mặt cắt có tô nắp (gạch chéo).
- `lt-models.js`: bánh xe (lốp có gai, mâm 5 chấu, đĩa phanh khoan lỗ, cùm phanh), trục trơn minh hoạ, quạt bàn (đế, thân, mô-tơ, lồng bảo vệ, 3 cánh), luồng gió, cặp bánh răng trơn, tia lửa, trống quay + kẹp, mũi tên dòng dầu.
- `lt-world.js`: thế giới Three.js: danh sách "món lắp" (thời điểm, cách vào, vật liệu riêng để mờ dần và loé sáng khi vừa vào), tô màu đường truyền lực, xếp đĩa, dầu trong biến mô, nhoè chuyển động.
- `car.js`: xe sedan kín (dựa trên xe của vuot-xe-khuat): một khối thân đùn từ biên dạng hông liền có vòm bánh cắt sẵn, vát cạnh lớn, uốn hẹp dần về hai đầu và thu vào phía trên vai; khối kính, mui, cột A/C uốn cùng một phép nên khít với thân; đèn, cản trước/sau gắn sát thân; gầm tối. Đã chụp kiểm thẳng trước, ngang, sau, ba phần tư.
- `tools/audio.mjs`: tiếng (giọng + nhạc nền nén dưới giọng + hiệu ứng ElevenLabs dùng lại từ phim trước). `tools/layoutcheck.mjs`: kiểm chữ và khung.

## Bảng cảnh (s)
| # | id | từ | đến | trên màn hình |
|---|---|---|---|---|
| 1 | hook1 | 0,00 | 5,96 | xe lăn bánh, số tự lên 1→4; cắt vào chân: chỉ phanh + ga |
| 2 | hook2 | 5,96 | 10,57 | sân khấu trống: khúc máy + bánh xe |
| 3 | direct | 10,57 | 19,29 | trục trơn nối thẳng; phanh kẹp, trục + bánh + máy chậm dần, máy rung rồi tắt ở chữ "tắt" |
| 4 | fans | 19,29 | 26,54 | hai quạt đối mặt, quạt 1 bật, gió, quạt 2 quay theo, chậm hơn, không chạm |
| 5 | oil | 26,54 | 35,16 | vỏ + bánh bơm (cam) bay vào ở "cánh màu cam", tua-bin (xanh) hiện ở "cánh màu xanh", dầu chảy, lùi ra thấy bánh xe quay |
| 6 | stop | 35,16 | 41,15 | phanh: tua-bin 0, bơm vẫn quay, máy nổ |
| 7 | weak | 41,15 | 45,99 | mũi tên: dầu dội ngược chiều bánh bơm, khởi hành yếu |
| 8 | stator | 45,99 | 54,33 | stato hiện giữa hai bánh, trên khớp một chiều, dòng dầu bẻ cùng chiều; "≈ 2×" |
| 9 | lock | 54,33 | 62,11 | trượt; đĩa khoá hiện, ép vào vỏ, quay liền một khối |
| 10 | need | 62,11 | 71,85 | dốc / đường nhanh (hình vẽ), hai bánh răng trơn gài lúc đang quay: va, tia lửa |
| 11 | planet | 71,85 | 80,89 | mặt trời, rồi 3 hành tinh, rồi vành răng, mỗi món vào đúng chữ |
| 12 | hold | 80,89 | 91,39 | giữ mặt trời (đỏ), quay vành (cam), cần dẫn ra (xanh lá), dấu đếm trên vành và cần dẫn; "≈ 1,5 lần" (108 ÷ 71) |
| 13 | grab | 91,39 | 96,27 | trống quay, kẹp cứng; xe giật (chúi đầu) |
| 14 | plates | 96,27 | 106,38 | mặt cắt ly hợp A: đĩa ma sát và đĩa thép vào từng tấm, trống, moay-ơ, pít-tông; ép từ từ, tốc độ bắt nhau êm |
| 15 | two | 106,38 | 113,47 | ly hợp A (nối hai món) bên cạnh phanh D (giữ vào vỏ) |
| 16 | double | 113,47 | 120,19 | Ravigneaux vào phía sau: cần dẫn, hai mặt trời, vành chung + trục ra |
| 17 | five | 120,19 | 125,85 | B, E (ly hợp) rồi C (phanh) vào đúng vị trí dọc trục; A + D sáng |
| 18 | shift | 125,85 | 137,21 | số 1 (A + D trên chữ "a", "d"), số 2 (nhả D, ép C), … số 6, lùi (B + D); tỉ số từng số |
| 19 | brain | 137,21 | 146,87 | hộp van gắn từ dưới lên; tín hiệu tốc độ + chân ga; một van mở, dầu tới chồng E |
| 20 | run | 146,87 | 155,49 | vỏ đóng (vẫn cắt), một đường máy liền: máy → dầu → bánh răng → bánh xe, số 1→6 |
| 21 | reveal | 155,49 | 165,50 | thẻ kết "Hộp số tự động" với xe chạy (≥ 4 s sau câu cuối) |

## Số liệu (nguồn: research.md)
Số răng 6HP26: S1 37 / R1 71 / P1 17, S2 31, S3 38, R 85; tỉ số 4,171 / 2,340 / 1,521 / 1,143 / 0,867 / 0,691 / −3,403; bảng đóng 1 AD, 2 AC, 3 AB, 4 AE, 5 BE, 6 CE, R BD; bộ trước giữ mặt trời: 108/71 = 1,52; biến mô ≈ 2× lúc đứng. Bộ trước vẽ **3** hành tinh theo lời thoại (xe thật có 4, xem research.md).

## Kiểm tra
- `node tools/layoutcheck.mjs 0.05` → PASS. `npx hyperframes@0.10.9 lint` → 0 lỗi, 0 cảnh báo. `npx hyperframes@0.10.9 check` → passed, 0 lỗi, 25 cảnh báo: 24 `line_unread` (mọi dòng đều báo 0,21 s = khoảng lấy mẫu, do SVG viết lại mỗi khung; tiêu đề thật ra đứng cả cảnh) và 1 `canvas_content_at_edge` (canvas 3D tràn viền, cố ý).
- `python3 channel/stillcheck.py renders/final.mp4` → PASS. ebur128 (final và upload): −15,0 LUFS, đỉnh thật −2,6 dBFS; silencedetect n=−40dB:d=1: không có. 4.965 khung = 165,5 s.
- Lưới ăn khớp + Willis: `/tmp/claude-0/s/842112162524/scratchpad/lt/mesh.cjs` (sai pha ≤ 2,3e-13 bước răng trên 1.080 thời điểm, Willis ≤ 2,6e-7; trục vào/trục ra trong cảnh đổi số khớp bảng tới 3 chữ số, mỗi số đúng 2 chồng sáng).

## Tiếng
```
node tools/audio.mjs                       # audio-raw.wav (stereo 48 kHz) + stems/
# hai lượt loudnorm tới −15 LUFS (đo lượt 1, đưa số đo vào lượt 2, linear=true)
ffmpeg -i audio-raw.wav -af loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json -f null -
ffmpeg -y -i audio-raw.wav -af "loudnorm=I=-15:TP=-1.5:LRA=11:measured_I=…:measured_TP=…:measured_LRA=…:measured_thresh=…:offset=…:linear=true" -ar 48000 audio.wav
```
Stems (mono tương đương): giọng −16,2 LUFS, hiệu ứng −26,5, nhạc −31,9 (nhạc giảm 55 % khi có giọng, hiệu ứng giảm 30 %). Thiếu tiếng thật (đã báo): máy chết máy, bánh răng va / nghiến, quạt điện; tạm dùng tiếng nổ máy tắt dần + tiếng cộp, hai tiếng cộp chồng nhau, tiếng xì dầu rất nhỏ.

## Render
Tách 4 đoạn tại ranh giới cảnh (mỗi đoạn dưới 2 giờ, chạy tách rời bằng `setsid nohup`), rồi nối khung chính xác với audio.wav:
```
npx hyperframes@0.10.9 render --start 0 --end 46 --output seg/lta.mp4          # 1.380 khung
npx hyperframes@0.10.9 render --start 46 --end 96.3 --output seg/ltb.mp4       # 1.509 khung
npx hyperframes@0.10.9 render --start 96.3 --end 125.9 --output seg/ltc.mp4    # 888 khung
npx hyperframes@0.10.9 render --start 125.9 --end 165.5 --output seg/ltd.mp4   # 1.188 khung
# sửa sau duyệt: xe làm lại kín, bàn đạp có bản lề sàn, kẹp dưới phụ đề, cảnh "two" rõ ly hợp, ẩn cây sau tiêu đề;
# rồi stillcheck báo đơ ở các cảnh sân khấu rộng → camera quét quanh mạnh hơn (hook2, direct, fans, oil, stop) và hình "leo dốc / chạy nhanh" to, chuyển động
# đoạn c, d bắt đầu render sau các sửa nên đã đúng; chỉ render lại các khoảng có mã cũ, ghép tại khung (mọi mối ghép PSNR ≈ hai khung liền kề thường)
npx hyperframes@0.10.9 render --start 0 --end 6 --output seg/fixh.mp4          # khung 0–179
npx hyperframes@0.10.9 render --start 6 --end 41.2 --output seg/fixs.mp4       # khung 180–1235
npx hyperframes@0.10.9 render --start 62.1 --end 71.9 --output seg/fixn.mp4    # khung 1863–2156
npx hyperframes@0.10.9 render --start 91.4 --end 96.3 --output seg/fixg.mp4    # khung 2742–2888 (đầu cảnh grab)
ffmpeg -i seg/fixh.mp4 -i seg/fixs.mp4 -i seg/lta.mp4 -i seg/ltb.mp4 -i seg/fixn.mp4 -i seg/fixg.mp4 -i seg/ltc.mp4 -i seg/ltd.mp4 -i audio.wav -filter_complex \
 "[2:v]trim=start_frame=1236,setpts=PTS-STARTPTS[a];[3:v]split[b0][b1];[b0]trim=end_frame=483,setpts=PTS-STARTPTS[b];[b1]trim=start_frame=777:end_frame=1362,setpts=PTS-STARTPTS[c];[0:v][1:v][a][b][4:v][c][5:v][6:v][7:v]concat=n=9:v=1:a=0,fps=30[v]" \
 -map "[v]" -map 8:a -c:v libx264 -crf 14 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart renders/final.mp4
ffmpeg -i renders/final.mp4 -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a copy -movflags +faststart renders/upload.mp4
```
