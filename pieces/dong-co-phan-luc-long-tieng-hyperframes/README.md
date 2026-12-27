# Động cơ phản lực máy bay (bản lồng tiếng) — HyperFrames + Three.js

Video dọc 1080×1920, 30 fps, **111,2 giây**, giọng đọc tiếng Việt 15 câu (`voice.json`, `voice/`, lời đã duyệt, không đổi).
Làm lại từ bản không lời `dong-co-phan-luc-hyperframes`. Mô hình chung cỡ CFM56-7B / V2500 (hai trục, quạt 1,55 m, tỉ số vòng ngoài ≈ 5,1), không logo, không màu hãng. Nguồn và con số: `research.md`.

Tiếng: giọng đọc trước, nhạc và hiệu ứng (`sfx/`, thu kiểu thật) lùi xuống dưới từng chữ: trung bình 17,0 dB, thấp nhất 11,1 dB (300–4000 Hz), −15 LUFS; nền xuống không quá 30 dB/s, lên không quá 24 dB/s, giữ qua khoảng hở dưới 0,45 s nên không bị hẫng trước câu. `voice/voice.wav` và `audio.wav` không nằm trong git.

## Câu nói → hình
Mọi mốc lấy từ thời điểm từng chữ (`tools/mklines.py` → `pl-lines.js` → `PL.w(câu, chữ, lần)`); chỉ cú máy liền (`TK`, các mốc sáng, lửa đi theo nó) và lúc ngóc mũi, rời đất (`RUN`) là giây gõ tay, đặt theo lời.

| Câu | Giây | Hình, đúng ở chữ nào |
|---|---|---|
| hook1 | 0–6,7 | Bắt đầu lăn 5 → 58 km/h. "bảy mươi tấn" → ≈ 70 tấn. "Bánh xe" → máy quay hạ xuống bánh; "chỉ lăn theo" → nhãn "bánh xe lăn tự do", vạch sơn trên lốp cho thấy bánh lăn, luồng phụt đẩy trong cùng khung |
| hook2 | 6,7–10,2 | 248 km/h, "lao tới" ngóc mũi, "bay lên trời" rời đất |
| balloon | 10,2–16,7 | "phụt" thả bóng + mũi tên xanh; "bị đẩy" mũi tên vàng ngược lại |
| balloon (2) | 16,7–20,7 | "Động cơ phản lực" → động cơ kín, đúng hai mũi tên ấy; "mạnh hơn rất nhiều" → mũi tên và luồng khí lớn lên |
| suck | 20,7–27,7 | "hút" mở vỏ; "quạt lớn" sáng; "rộng hơn một mét rưỡi" thước đo + hơn 1,5 m; "hai mươi bốn cánh" → 24 cánh; "hút không khí" khí dày thêm |
| press | 27,7–35,8 | Các hàng cánh lắp vào; "quay" rô-to sáng; "ép" khí vào; "khoảng trống hẹp dần" hai đường vách khép lại; "ba mươi lần" → ≈ 30 lần |
| burn | 35,8–43 | "Nhiên liệu" vòng ống sáng; "phun" sương; "cháy" bén lửa; "một nghìn bốn trăm" → ≈ 1.400 °C |
| jet | 43–47,6 | "phụt" cửa xả vào chỗ; "nở ra" khí ra; "lao vụt" khí nhanh gấp đôi |
| turb1 | 47,6–58,5 | "hàng cánh nén khí" máy nén sáng; "luồng khí nóng" khí đậm lên; "cánh tua-bin" tua-bin sáng; "tua-bin kéo" vệt sáng chạy trên trục; "máy nén" máy nén sáng |
| turb2 | 58,5–66,1 | "mấy hàng tua-bin" 4 hàng sau sáng xanh; "quạt" quạt sáng, phần cao áp mờ; "trục dài" nhãn chuyển sang trục, vệt sáng chạy từ tua-bin sau tới quạt |
| bypass1 | 66,1–73,5 | "không hề bị đốt" vỏ lõi khép lại; "sáu phần" đúng 6 khối khí; "được hút vào" đi qua quạt; "năm phần" 5 khối đi vòng, 1 khối vào lõi đổi màu; 5 / 6 |
| bypass2 | 73,5–78,7 | Cất cánh nhìn từ sau: vòng xanh dày, lõi cam nhỏ; "tám mươi" → ≈ 80 %, "lực đẩy, lúc cất cánh" |
| fly1 | 78,7–87,3 | Cú máy liền: "hai cánh quạt" lách giữa hai cánh; "máy nén"; "cánh quay" hàng quay sáng cam; "đứng yên" hàng đứng sáng xanh |
| fly2 | 87,3–95,5 | "lửa cháy rực" trong buồng đốt; "tua-bin", "rỗng" cánh cắt đỉnh thấy khoang rỗng; "khí mát" vệt xanh chạy từ gốc lên đỉnh cánh |
| fly3 | 95,5–100,2 | "phụt" ra khỏi cửa xả; "đẩy cả chiếc máy bay" quay lại thấy động cơ và máy bay; tăng dần tới tốc độ thật |
| end | 100,2–111,2 | "Hút", "nén", "đốt", "phụt" từng phần sáng đúng chữ, rồi cả bốn; "đưa cả chiếc máy bay" máy bay lấy độ cao; thẻ kết từ 106,7 (4,5 s) |

Minh hoạ, không theo tỉ lệ hoặc bản vẽ: đỉnh cánh tua-bin cắt hở để thấy khoang (cánh thật có nắp với lỗ nhỏ), ba khoang và hai gân; sáu khối khí; vạch sơn trên lốp; cánh đứng của máy nén để lại khi vỏ bị cắt trong cú máy.

## Dựng
- `pl-geo.js`: hình học động cơ (đường khí, 38 hàng cánh). Góc cánh **tính từ tam giác vận tốc** của từng hàng nên chiều vặn, độ cong luôn khớp chiều quay và chiều khí.
- `pl-time.js`: đồng hồ chung (`SEG` = danh sách cảnh quay và loại hình, `S`, `T`, `RUN` = ba lần chạy đà, tốc độ trục, quãng đường, tư thế máy bay, camera, `TK` = khung khoá cú máy liền, `looks(t)` = bộ phận hiện/mờ/sáng).
- `engine.js`, `aircraft.js`: mô hình (cánh dạng instanced). `gl.js`: thế giới WebGL (khí, lửa, bóng, ánh sáng). `index.html`: chữ SVG.
- Chiều quay: cả hai trục thuận chiều kim đồng hồ nhìn từ sau (`rotation.x = -θ`). Khung động cơ: x hướng ra sau, y lên, z sang trái máy bay.
- Chống ảo giác quay ngược: cánh rắn chỉ vẽ khi mỗi khung đi chưa tới nửa bước cánh (mờ dần từ 0,41 tới 0,50 bước/khung); nhanh hơn thì chuyển thành đĩa nhoè có vệt mờ trôi đúng chiều. Trong cú máy, tốc độ tăng 0,045 → 81 vòng/s ở 95,9–98,9 s, sau khi máy quay đã qua tua-bin.
- Trong cú máy liền, các hàng cánh đứng và vỏ được cắt một rãnh ±0,6 rad ở phía trên để máy quay có lối đi (minh hoạ).

## Lệnh
```
python3 tools/mklines.py           # voice.json → pl-lines.js
node tools/simcheck.mjs            # chứng minh vật lý và khoảng hở
node tools/layoutcheck.mjs 0.05    # chữ, nhãn, vùng an toàn
npx hyperframes@0.10.9 check
node tools/audio.mjs               # giọng + nhạc + hiệu ứng → audio.wav; in độ rõ của từng chữ và chỗ rơi của từng hiệu ứng
# render theo cảnh, tối đa 3 tiến trình, mỗi tiến trình một HOME và TMPDIR riêng; cắt đúng ở mốc `PL.S` (cú máy liền 78,667–100,2 là một đoạn); đã dùng 0 · 20,7 · 42,9667 · 66,0667 · 78,6667 · 100,2; tổng 3336 khung
npx hyperframes@0.10.9 render --workers 1 --quality high --start … --end … --output seg/sN.mp4
```
`audio.wav` không nằm trong git: phải chạy `tools/audio.mjs` trước khi render.
- Trong cú máy, vỏ lõi từ x = 0,62 m trở ra sau là ống kín (nhóm `.B` trong `engine.js`), nên chỉ thấy trời đất qua miệng ống xả; khi ra ngoài, `poseJets` trong `gl.js` vẽ cùng một luồng phụt cho cả hai động cơ (tốc độ vệt là minh hoạ).
- **Render nhanh trong container này:** hyperframes mở trình duyệt với môi trường rút gọn nên mất biến `CHROMIUM_WEBGL_RENDERER`, mỗi khung của cú máy tốn 10–30 s. Đặt `PRODUCER_HEADLESS_SHELL_PATH` tới một script nhỏ có `export CHROMIUM_WEBGL_RENDERER=swiftshader-llvm-fast` rồi `exec` chrome-headless-shell của Playwright: còn ≈ 1–2 s/khung, hình như cũ (đã so từng khung).
- **Nối:** tách `-c copy -bsf:v h264_mp4toannexb` từng đoạn, `cat` thành một luồng, ghép `audio.wav` (aac 192k) → `renders/final.mp4`; `upload.mp4` = crf 19, giữ nguyên tiếng; `phone-720.mp4` = 720 × 1280.
- **Chi tiết hiện dần trước luồng khí (cảnh 7, 8):** tua-bin ghi độ sâu ngay từ đầu, nên vệt khí và lửa được vẽ làm hai phần, trước và sau chi tiết (`poseVeil` trong `gl.js`); bóng đổ hiện dần bằng lưới chấm (`softShadow` trong `engine.js`). Không có hai việc này thì vệt khí biến mất trong một khung.
- **Kiểm bản cuối:** simcheck, layoutcheck 0,05 s, stillcheck PASS; jumpscan: mọi cờ ngoài chỗ cắt đã mở xem (cánh, bánh xe, chữ, máy quay đi qua); −15,0 LUFS, đỉnh thật −3,0 dB sau AAC, không có khoảng lặng > 1 s. Cảnh cuối có thêm hàng mây gần (`row` trong `aircraft.js`) để máy bay không trông như đứng yên.
- Cảnh 9: nửa vỏ lõi phía người xem là cánh cửa bản lề trên (nhóm `.D`), khép xuống thay vì hiện dần.
