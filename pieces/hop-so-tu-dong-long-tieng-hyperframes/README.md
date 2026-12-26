# Hộp số tự động: thử lắp từng món (bản lồng tiếng)

Phim dọc 1080×1920, 30 fps, 165,5 s, lồng tiếng Việt (giọng đã chốt: `voice/voice.wav`, phụ đề `subtitles.vi_VN.srt`). Kiểu "phát minh lại": từ một sân khấu gần như trống (khúc máy có trục khuỷu ở trên, bánh xe có phanh đĩa ở dưới), mỗi bộ phận thật của hộp số 6 cấp kiểu Lepelletier bay vào dọc trục (hoặc hiện tại chỗ nếu không có đường đi hợp lệ) đúng lúc lời thoại gọi tên nó, rồi ở lại. Tên "hộp số tự động" chỉ hiện ở câu cuối.

## Tệp
- `lt-lines.js`: 21 câu thoại và mốc thời gian từng chữ (từ voice.json). Mọi mốc cảnh và mốc lắp đều lấy từ đây.
- `at-time.js`: mốc cảnh `S` (bắt đầu từ chữ đầu tiên của câu, trừ 0,25 s), bảng sự kiện `T` (tên chữ → giây), động học (Willis, `solveGear`, 3 hành tinh ở bộ trước), tốc độ từng bộ phận theo cảnh, góc tích phân 1 kHz, pha răng ăn khớp (`gearAngles`), camera từng cảnh, mặt cắt.
- `at-models.js`: hộp số (biến mô có vỏ / bánh bơm / tua-bin / stato / ly hợp khoá tách riêng, bơm, bộ hành tinh trước 3 bánh, 5 chồng đĩa, Ravigneaux, hộp van, vỏ), khúc máy, cabin hai bàn đạp, đường. Mặt cắt có tô nắp (gạch chéo).
- `lt-models.js`: bánh xe (lốp có gai, mâm 5 chấu, đĩa phanh khoan lỗ, cùm phanh), trục trơn minh hoạ, quạt bàn (đế, thân, mô-tơ, lồng bảo vệ, 3 cánh), luồng gió, cặp bánh răng trơn, tia lửa, trống quay + kẹp, mũi tên dòng dầu.
- `lt-world.js`: thế giới Three.js: danh sách "món lắp" (thời điểm, cách vào, vật liệu riêng để mờ dần và loé sáng khi vừa vào), tô màu đường truyền lực, xếp đĩa, dầu trong biến mô, nhoè chuyển động.
- `car.js`: xe sedan kín (dựa trên xe của vuot-xe-khuat): một khối thân đùn từ biên dạng hông liền có vòm bánh cắt sẵn, vát cạnh lớn, uốn hẹp dần về hai đầu và thu vào phía trên vai; khối kính, mui, cột A/C uốn cùng một phép nên khít với thân; đèn, cản trước/sau gắn sát thân; gầm tối. Đã chụp kiểm thẳng trước, ngang, sau, ba phần tư.
- `tools/audio.mjs`: tiếng (giọng + nhạc nền nén dưới giọng + hiệu ứng ElevenLabs thật: máy, xì dầu, cộp, chết máy `sfx/stall2`, nghiến răng `sfx/grind2`, quạt điện `sfx/fan2`). `tools/layoutcheck.mjs`: kiểm chữ và khung.

## Bảng cảnh (s)
| # | id | từ | đến | trên màn hình |
|---|---|---|---|---|
| 1 | hook1 | 0,00 | 5,96 | xe lăn bánh, số tự lên 1→4; cắt vào chân: chỉ phanh + ga |
| 2 | hook2 | 5,96 | 10,57 | sân khấu trống: khúc máy + bánh xe |
| 3 | direct | 10,57 | 19,70 | trục trơn nối thẳng; phanh kẹp, dừng hẳn trước chữ "đứng", máy giật mạnh từ "ghì", "tắt máy" từ chữ "tắt", giữ ≥ 0,8 s |
| 4 | fans | 19,70 | 26,54 | hai quạt đối mặt, quạt 1 bật, gió, quạt 2 quay theo, chậm hơn, không chạm |
| 5 | oil | 26,54 | 35,16 | vỏ bay vào; bánh bơm (cam) rồi tua-bin (xanh) hiện nguyên chiếc trước ống kính, nhìn thẳng vào cánh, rồi bay vào chỗ; dầu chảy, lùi ra thấy bánh xe quay |
| 6 | stop | 35,16 | 41,15 | toàn cảnh thấy phanh sáng, đẩy vào biến mô trước "cánh xanh"; dấu trắng trên tua-bin đứng yên, dấu vàng trên bánh bơm chạy qua; dầu mờ bớt |
| 7 | weak | 41,15 | 45,99 | mỗi lúc một mũi tên: cam (bơm đẩy), rồi đỏ (dầu dội ngược); ra ngoài: xe đỏ nhích rất chậm, "yếu" |
| 8 | stator | 45,99 | 54,50 | stato (vòng 16 cánh, đỏ) hiện nguyên chiếc trên chữ "vòng cánh nhỏ", tắt mũi tên, mờ dầu, rồi vào chỗ; mũi tên xanh lá; cùng khung xe như cảnh 7, xe vọt gấp đôi, "≈ 2×" từ "mạnh" |
| 9 | lock | 54,50 | 62,11 | trượt; đĩa khoá hiện, ép vào vỏ, quay liền một khối |
| 10 | need | 62,11 | 71,85 | dốc có từ đầu cảnh, xe đỏ vẽ gọn leo dốc / chạy nhanh; hai bánh răng gài lúc đang quay: dừng khựng, bật ra, văng hai răng, tia lửa |
| 11 | planet | 71,85 | 80,89 | mặt trời, rồi 3 hành tinh, rồi vành răng, mỗi món vào đúng chữ |
| 12 | hold | 80,89 | 91,39 | giữ mặt trời (đỏ), quay vành (cam), cần dẫn ra (xanh lá); chốt thép đặc, tấm cần dẫn phía sau làm viền; dấu vàng cắt theo vành; chú giải dưới tiêu đề; "≈ 1,5 lần" |
| 13 | grab | 91,39 | 96,27 | trống quay, kẹp cứng (xi lanh ngắn, dưới tiêu đề); xe giật trên chữ "giật": chúi đầu ≈ 28 px, lao, hai nhịp nảy tắt dần; khung rộng thấy cả xe |
| 14 | plates | 96,27 | 106,38 | mặt cắt ly hợp A (biến mô bên trái): đĩa ma sát và đĩa thép vào từng tấm, trống, moay-ơ, pít-tông (nhãn bám pít-tông); hành tinh mờ đi; ép từ từ |
| 15 | two | 106,38 | 113,47 | ly hợp A: hai phía tô xanh / cam, mặt số hai vòng quay cùng nhau; phanh D trong một đoạn vỏ đặc (rãnh then) sáng đỏ, mặt số: moay-ơ quay rồi dừng |
| 16 | double | 113,47 | 120,19 | Ravigneaux vào phía sau: cần dẫn, hai mặt trời, vành chung + trục ra |
| 17 | five | 120,19 | 125,85 | B, E (ly hợp) rồi C (phanh) vào đúng vị trí dọc trục; chữ A–E trên từng chồng khi sáng; A + D sáng |
| 18 | shift | 125,85 | 137,21 | "Số 1" trên chữ "số"; số 1 (A + D), số 2 (nhả D, ép C), … số 6, lùi (B + D); chữ trên chồng đang ép; vòng chấm trên trục ra: chậm / nhanh / quay ngược |
| 19 | brain | 137,21 | 146,87 | bơm hiện tại chỗ; hộp van gắn từ dưới lên; đang số 3 (A + B); một van sáng trên chữ "van", dầu chạy tới E trên "dầu chạy", E thay B (số 4) trên "đúng chồng" |
| 20 | run | 146,87 | 155,49 | vỏ đóng (vẫn cắt), một đường máy liền: máy → dầu → bánh răng → bánh xe, số 1→6 |
| 21 | reveal | 155,49 | 165,50 | thẻ kết "Hộp số tự động" với xe chạy (≥ 4 s sau câu cuối) |

## Số liệu (nguồn: research.md)
Số răng 6HP26: S1 37 / R1 71 / P1 17, S2 31, S3 38, R 85; tỉ số 4,171 / 2,340 / 1,521 / 1,143 / 0,867 / 0,691 / −3,403; bảng đóng 1 AD, 2 AC, 3 AB, 4 AE, 5 BE, 6 CE, R BD; bộ trước giữ mặt trời: 108/71 = 1,52; biến mô ≈ 2× lúc đứng. Bộ trước vẽ **3** hành tinh theo lời thoại (xe thật có 4, xem research.md).

## Kiểm tra (sau REVIEW1, trên bản render mới)
- `node tools/layoutcheck.mjs 0.05` → PASS. `npx hyperframes@0.10.9 lint` → 0 lỗi, 0 cảnh báo. `npx hyperframes@0.10.9 check` → passed, 0 lỗi; cảnh báo như cũ: 24 `line_unread` (SVG viết lại mỗi khung) và 1 `canvas_content_at_edge` (cố ý).
- `python3 channel/stillcheck.py renders/final.mp4` → PASS. ebur128 (final và upload): −15,0 LUFS, đỉnh thật −1,4 dBFS; silencedetect n=−40dB:d=1: không có. 4.965 khung = 165,5 s.
- Quét nhảy một khung (mỗi khung so với hai khung kề, 108×192 xám): 0 khung bị gắn cờ trên cả 4.965 khung. Nhoè chuyển động: cả phim dùng N = 1 (độ lệch góc bánh hành tinh lấy theo modulo 2π); nhánh nhoè N > 1 nay chép từng khung con sau tone mapping, cùng màu với nhánh thường (độ sáng trung bình chênh ≤ 0,01).
- Lưới ăn khớp + Willis: `/tmp/claude-0/s/842112162524/scratchpad/lt/mesh.cjs` (sai pha ≤ 2,6e-13 bước răng trên 1.043 thời điểm, Willis ≤ 2,6e-7; tỉ số 6 số + lùi khớp bảng tới 3 chữ số, mỗi số đúng 2 chồng sáng; cảnh "brain": 1,521 (A + B) rồi 1,143 (A + E)).

## Tiếng
```
node tools/audio.mjs                       # audio-raw.wav (stereo 48 kHz) + stems/
# hai lượt loudnorm tới −15 LUFS (đo lượt 1, đưa số đo vào lượt 2, linear=true)
ffmpeg -i audio-raw.wav -af loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json -f null -
ffmpeg -y -i audio-raw.wav -af "loudnorm=I=-15:TP=-1.5:LRA=11:measured_I=…:measured_TP=…:measured_LRA=…:measured_thresh=…:offset=…:linear=true" -ar 48000 audio.wav
```
Nhạc giảm 55 % khi có giọng, hiệu ứng giảm 30 %. Mọi hiệu ứng là tiếng ElevenLabs thật (không còn tiếng tạm): chết máy `stall2` ở cảnh direct, nghiến răng `grind2` ở chỗ va răng, quạt điện `fan2` khi bật quạt; tiếng cộp xe giật đặt đúng `T.jolt13`. Bản trộn hiện tại: −14,9 LUFS, không có khoảng lặng > 1 s.

## Render
Sau REVIEW1 hình học đổi khắp phim (đĩa dẫn động có lỗ thật, chốt Ravigneaux, bánh xe to, vỏ phanh đặc…) nên render lại **toàn bộ**, không ghép đoạn cũ. Bốn đoạn chạy song song; mỗi đoạn có `HOME` riêng vì hyperframes khoá render theo người dùng (`~/.cache/hyperframes/locks/render.lock`):
```
# mỗi đoạn: HOME=/tmp/…/homeN node <npx-cache>/node_modules/.bin/hyperframes render --start A --end B --output seg2/rN.mp4
#   r1 0 → 41,2 (1.236 khung) · r2 41,2 → 83 (1.254) · r3 83 → 124 (1.230) · r4 124 → 165,5 (1.245)   = 4.965 khung
ffmpeg -i seg2/r1.mp4 -i seg2/r2.mp4 -i seg2/r3.mp4 -i seg2/r4.mp4 -i audio.wav -filter_complex "[0:v][1:v][2:v][3:v]concat=n=4:v=1:a=0[v]" \
  -map "[v]" -map 4:a -c:v libx264 -crf 14 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart renders/final.mp4
ffmpeg -i renders/final.mp4 -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a copy -movflags +faststart renders/upload.mp4
```
