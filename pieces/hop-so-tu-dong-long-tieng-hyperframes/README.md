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

## Kiểm tra (sau REVIEW3, trên renders/final.mp4 mới; số liệu giống REVIEW2)
- `npx hyperframes@0.10.9 lint` → 0 lỗi, 0 cảnh báo. `node tools/layoutcheck.mjs 0.05` → PASS. `npx hyperframes@0.10.9 check` → passed, 0 lỗi (cảnh báo: `line_unread` cho chữ cái gói ly hợp và `canvas_content_at_edge`, như cũ).
- `python3 channel/stillcheck.py renders/final.mp4` → PASS. ebur128 final và upload: −15,0 LUFS, đỉnh −1,5 dBFS; silencedetect n=−40dB:d=1: không có. 4.965 khung = 165,5 s, giải mã hết không lỗi.
- Lưới + Willis (`/tmp/claude-0/s/842112162524/scratchpad/lt/mesh.cjs`): sai pha ≤ 2,58e-13 bước răng, Willis ≤ 2,59e-7, tỉ số 6 số + lùi khớp bảng.
- Quét nhảy `python3 tools/jumpscan.py renders/final.mp4 "<các mốc cắt>"`: bản cũ gắn cờ đúng 31,733 s và 48,733 s (M-C); bản mới không còn hai cờ đó. 70 cờ còn lại (cũng có ở bản cũ) đã xem từng bộ ba khung: cọc đường lướt qua, đổi chữ số, bật sáng gói ly hợp, chi tiết bay vào, chuyển cảnh, cú "rắc", camera một mạch; không có cú nhảy lỗi.

## Tiếng
```
node tools/audio.mjs                       # audio-raw.wav (stereo 48 kHz) + stems/
# hai lượt loudnorm tới −15 LUFS (đo lượt 1, đưa số đo vào lượt 2, linear=true)
ffmpeg -i audio-raw.wav -af loudnorm=I=-15:TP=-1.5:LRA=11:print_format=json -f null -
ffmpeg -y -i audio-raw.wav -af "loudnorm=I=-15:TP=-1.5:LRA=11:measured_I=…:measured_TP=…:measured_LRA=…:measured_thresh=…:offset=…:linear=true" -ar 48000 audio.wav
```
`hit()` đặt đỉnh mở đầu to nhất của mỗi tệp đúng vào sự kiện và in bảng sự kiện / đỉnh đo (mọi |Δ| ≤ 25 ms). Nhạc giảm 55 % khi có giọng, hiệu ứng giảm 30 %. Mọi hiệu ứng là tiếng ElevenLabs thật (không còn tiếng tạm): chết máy `stall2` ở cảnh direct, nghiến răng `grind2` ở chỗ va răng, quạt điện `fan2` khi bật quạt; tiếng cộp xe giật đặt đúng `T.jolt13`. Bản trộn hiện tại: −14,9 LUFS, không có khoảng lặng > 1 s.

## REVIEW2 (đã sửa)
- **M-A** dấu vàng của cánh bơm: bỏ hẳn (không có chỗ nào trên vỏ cắt để dán mà không lơ lửng); dấu trắng của tuabin nay bị cắt cùng bánh (`clippingPlanes = CLIP`) và nằm hẳn trên mặt cắt đặc.
- **M-B** chốt hành tinh (bộ trước và Ravigneaux) không bị cắt nữa; thêm vành cần dẫn mỏng, không cắt, ở hai đầu mỗi bộ (`at-models.js`), nên hành tinh đi qua chỗ cắt vẫn có chốt và vành nối.
- **M-C** khi một bánh vào chỗ, nhát cắt mở dần trong 0,4 s bằng hai mặt phẳng riêng của bánh đó (góc 0 → đủ), không nhảy trong một khung; cảnh oil không có mặt cắt sọc. Stato giữ nguyên khối, đỏ, từ lúc bay vào tới lúc cắt sang xe (`T.lw2` ≈ 51,0 s).
- **S-A** `hit()` trong `tools/audio.mjs` tìm đỉnh mở đầu to nhất của tệp (cửa sổ 10 ms đầu tiên đạt 70 % đỉnh) và đặt đúng vào sự kiện; in bảng sự kiện / đỉnh đo được (mọi |Δ| ≤ 25 ms).
- **S-B** chỉ báo trục ra là mặt đồng hồ phẳng cạnh vỏ: kim quay theo trục ra, đuôi sáng dài = 3 rad × (tốc độ ra / tốc độ máy), đầu mũi tên chỉ chiều (≈0,65 ở số 1, ≈3,9 ở số 6, ≈−0,8 ở số lùi).
- **S-C** xe trên dốc bắt đầu ở u = 0,27 (cả hai bánh trên dốc), xe to hơn (×1,95) và leo đều tới u = 0,90 để stillcheck vẫn đạt.  **S-D** cú giật chỉ nghiêng thân (`bodyPitch` trong `car.js`), bánh xe đứng yên trên đường.
- **S-E** trục tuabin hiện sau khi bánh xanh đã vào chỗ (`T.wheel5 − 0,02`).  **S-F** bỏ dấu vàng trên vành.
- **S-G** vỏ phanh nối vào vách hộp bằng 8 gân đúc và một vành sát lòng vỏ.  **S-H** khoá khung 149,3 s làm khoá camera ở `T.eng19`.
- **S-I** cảnh 6–19,7 s và cuối cảnh oil / đầu cảnh stop: camera gần hơn, bánh xe không còn quay mép ra (góc nhìn |el| ≥ 0,4 rad), layoutcheck vẫn PASS.
- Quét nhảy mới: `tools/jumpscan.py` (ô 6 × 10, bước một/hai khung so với trung vị ±7 khung, và nháy một khung). Trên bản cũ nó gắn cờ 31,733 s và 48,733 s (đúng hai lỗi M-C).

## REVIEW3 (đã sửa)
- **M1 (49,2–51,0 s):** mũi tên xanh "dầu quay lại đúng chiều" (arrFix) vẽ đè lên stato (`depthTest=false`, `renderOrder 20`), cùng cỡ và cùng cung với mũi tên đỏ lúc 42,6 s, ngược chiều; màu xanh lá đậm, không tone-map, để nổi trên nền đỏ. Stato giữ nguyên.
- **S1 (127–137 s):** chữ "ra bánh xe" 32 px, vàng, có viền, căn giữa phía trên mặt đồng hồ trục ra (x 290, y ≈ cy−88); layoutcheck PASS.
- **S2 (37,8–44,4 s): bỏ qua.** Đã thử một cánh bơm sơn tối, cắt cùng bánh. Bánh quay nhanh nên cánh này chỉ hiện 2–3 khung mỗi vòng ở khe nhìn, trên phim thành một vệt nâu nháy, không thành dấu quay. Đã trả lại như cũ.
- **N1:** nhãn "trục" bắt đầu hiện từ `T.shaft3 + 0.75` ≈ 14,61 s (trước là +0,2). Chỉ khung 425–446 đổi.

## Render
REVIEW2: chỉ render lại phần đổi, mỗi đoạn có `HOME` riêng (khoá render theo người dùng), tối đa 3 tiến trình:
r6 5→20, r7 26→52, r18 62→72, r9 72→86, r12 86→100, r13 100→114, r14 114→128, r11 128→156, r15 148→151 (giây nguyên, khung = giây×30).
Ghép theo khung chính xác ở các chỗ cắt cứng (5,967 · 19,7 · 26,567 · 51,0 · 62,133 · 155,5 s; các chỗ nối trong 72–156 s là cùng mã): mỗi mảnh cắt bằng `trim=start_frame:end_frame` ra x264 không mất dữ liệu (`-qp 0`), rồi nối bằng bộ lọc concat (bộ tách concat làm lệch dấu thời gian):
```
# 14 mảnh seg2/pc/p00..p13: r5[0,179) r6[29,441) r1[591,797) r7[17,750) r2[294,628) r18[4,300) r9 r12 r13 r14 r11[0,615) r15[15,75) r11[675,825) r4[945,1245)
ffmpeg -i p00.mp4 … -i p13.mp4 -i audio.wav -filter_complex "[0:v]…[13:v]concat=n=14:v=1:a=0[v]" -map "[v]" -map 14:a \
  -c:v libx264 -crf 14 -x264-params rc-lookahead=20 -threads 4 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart renders/final.mp4
ffmpeg -i renders/final.mp4 -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a copy -movflags +faststart renders/upload.mp4
```
Mỗi đoạn và bản cuối đã kiểm bằng số khung chính xác và giải mã tới hết.

REVIEW3: render thêm r22 13→16, r20 46→51, r21 125→138. Đã so khớp: r22 chỉ khác bản cũ ở khung 425–446 (nhãn "trục").
Ghép 18 mảnh seg2/pc3/p00..p17 (khung toàn cục):
r5 0–179 · r6 179–415 · r22 415–460 · r6 460–591 · r1 591–797 · r7 797–1380 · r20 1380–1530 · r2 1530–1864 · r18 1864–2160 · r9 · r12 · r13 · r14 3420–3776 · r21 3776–4117 · r11 4117–4455 · r15 4455–4515 · r11 4515–4665 · r4 4665–4965
(đoạn rN bắt đầu ở giây A thì khung cục bộ = khung toàn cục − 30·A). Chỗ nối mới nằm ở chỗ khung giống nhau (PSNR so với nguồn ≥ 50 dB) hoặc ở chỗ cắt cứng 125,867 và 137,233 s.


## Sửa theo góp ý của anh (xe và quạt)
- **Quạt (19,7–26,6 s):** hai nửa lồng phồng ra ngoài và khép vào vòng giữa (trước đây cong ngược vào trong); cánh nghiêng đúng chiều để quay là thổi gió về phía trước.
- **Hình leo dốc / chạy nhanh (62,5–67,9 s):** bánh xe leo dốc lăn đúng chiều, theo đúng quãng đường; xe "nhanh" chỉ tiến sang phải, không chạy vòng lại, nan bánh không còn nhấp nháy ngược; chữ "chậm · khoẻ" dời lên y 790.
- Render: seg3/f 19→27, seg3/n 62→69. Ghép (seg3/splice.sh): thay khung 591–797 bằng f, 1864–2040 bằng n; phần còn lại dùng các mảnh seg2/pc3. Số khung, tiếng và thời lượng không đổi.
