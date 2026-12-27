# Động cơ phản lực máy bay — HyperFrames + Three.js

Video dọc 1080×1920, 30 fps, **90,5 giây**, không lời: chữ tiếng Việt, nhạc nền nhẹ, hiệu ứng kiểu thu thật (ElevenLabs, xem `sfx/REQUEST.md`).
Mô hình chung cỡ CFM56-7B / V2500 (hai trục, quạt 1,55 m, tỉ số vòng ngoài ≈ 5,1), không logo, không màu hãng. Nguồn và con số: `research.md`.

## Các cảnh
| # | Giây | Tiêu đề / dòng phụ | Số, nhãn | Hình |
|---|---|---|---|---|
| 1 | 0–9 | Cái gì đẩy máy bay? / Bánh xe chỉ lăn, không hề kéo | ≈ 70 tấn (tốc độ thật) | Sát động cơ trái khi chạy đà 223 km/h; ngóc mũi từ 3,4 s, rời đất 6,0 s |
| 2 | 9–16 | Đẩy khí ra sau / Khí phụt một phía, bóng bay phía kia | hai mũi tên | Kẹp bật ra 11,2 s, bóng bay sang trái, khí phụt sang phải |
| 3 | 16–22,5 | 1. Hút | 24 cánh, quạt rộng 1,55 m · nhãn "quạt" | Nắp vỏ động cơ mở ra, quạt hút khí |
| 4 | 22,5–29,5 | 2. Nén | ≈ 30 lần · "máy nén" | Máy nén lắp vào; hạt khí dày lên, đổi màu |
| 5 | 29,5–36 | 3. Đốt | ≈ 1.400 °C · "buồng đốt" | Buồng đốt vành khăn lắp vào, vòi phun, lửa 31,8 s |
| 6 | 36–42 | 4. Phụt | "cửa xả" | Cửa xả lắp vào, khí nóng lao ra |
| 7 | 42–48,5 | Khí nóng quay tua-bin | "tua-bin" | Trục ngoài sáng cam: tua-bin cao áp → máy nén |
| 8 | 48,5–55 | Khí nóng quay quạt | "tua-bin sau" | Phần cao áp mờ đi, trục trong sáng xanh: tua-bin thấp áp → quạt |
| 9 | 55–61,5 | Đa phần đi vòng ngoài / Cứ 6 phần khí, 5 phần không vào lõi | ≈ 80 % lực đẩy từ vòng ngoài, lúc cất cánh | Vỏ lõi khép lại, luồng xanh đi vòng ngoài |
| 10 | 61,5–80 | **Một cú máy liền**: Bay theo luồng khí → Qua máy nén (68,1) → Qua buồng đốt (71,5) → Qua tua-bin (74,3) → Phụt ra sau (76,5) | chậm lại → tốc độ thật (78,5) | Trước quạt → lách giữa hai cánh quạt → trên các tầng nén → qua lửa → trên tua-bin → cửa xả → ra ngoài, quay nhìn lại |
| 11 | 80–85 | Hút, nén, đốt, phụt / Trở lại tốc độ thật | – | Vẫn cú máy đó, thấy cả máy bay |
| 12 | 85–90,5 | Thẻ kết 5,5 s, 3 ý | – | Vẫn cú máy đó |

## Dựng
- `pl-geo.js`: hình học động cơ (đường khí, 38 hàng cánh). Góc cánh **tính từ tam giác vận tốc** của từng hàng nên chiều vặn, độ cong luôn khớp chiều quay và chiều khí.
- `pl-time.js`: đồng hồ chung (`S`, `T`, tốc độ trục, quãng đường, tư thế máy bay, camera, `TK` = khung khoá cú máy liền, `looks(t)` = bộ phận hiện/mờ/sáng).
- `engine.js`, `aircraft.js`: mô hình (cánh dạng instanced). `gl.js`: thế giới WebGL (khí, lửa, bóng, ánh sáng). `index.html`: chữ SVG.
- Chiều quay: cả hai trục thuận chiều kim đồng hồ nhìn từ sau (`rotation.x = -θ`). Khung động cơ: x hướng ra sau, y lên, z sang trái máy bay.
- Chống ảo giác quay ngược: cánh rắn chỉ vẽ khi mỗi khung đi chưa tới nửa bước cánh (mờ dần từ 0,41 tới 0,50 bước/khung); nhanh hơn thì chuyển thành đĩa nhoè có vệt mờ trôi đúng chiều. Trong cú máy, tốc độ tăng 0,045 → 81 vòng/s ở 75,7–79,0 s, sau khi máy quay đã qua tua-bin.
- Trong cú máy liền, các hàng cánh đứng và vỏ được cắt một rãnh ±0,6 rad ở phía trên để máy quay có lối đi (minh hoạ).

## Lệnh
```
node tools/simcheck.mjs            # chứng minh vật lý và khoảng hở
node tools/layoutcheck.mjs 0.05    # chữ, nhãn, vùng an toàn
npx hyperframes@0.10.9 check
node tools/audio.mjs               # cần đủ file trong sfx/ → audio.wav (−15 LUFS)
# render theo cảnh, tối đa 3 tiến trình, mỗi tiến trình một HOME và TMPDIR riêng; cắt tại 9 29.5 42 61.5 (cú máy liền là một đoạn)
npx hyperframes@0.10.9 render --workers 1 --quality high --start 61.5 --end 90.5 --output seg/s5.mp4   # … s1–s5 = 270 + 615 + 375 + 585 + 870 = 2715 khung
```
`audio.wav` không nằm trong git: phải chạy `tools/audio.mjs` trước khi render.
- Trong cú máy, vỏ lõi từ x = 0,62 m trở ra sau là ống kín (nhóm `.B` trong `engine.js`), nên chỉ thấy trời đất qua miệng ống xả; khi ra ngoài, `poseJets` trong `gl.js` vẽ cùng một luồng phụt cho cả hai động cơ (tốc độ vệt là minh hoạ).
- **Render nhanh trong container này:** hyperframes mở trình duyệt với môi trường rút gọn nên mất biến `CHROMIUM_WEBGL_RENDERER`, mỗi khung của cú máy tốn 10–30 s. Đặt `PRODUCER_HEADLESS_SHELL_PATH` tới một script nhỏ có `export CHROMIUM_WEBGL_RENDERER=swiftshader-llvm-fast` rồi `exec` chrome-headless-shell của Playwright: còn ≈ 1–2 s/khung, hình như cũ (đã so từng khung).
- **Nối:** tách `-c copy -bsf:v h264_mp4toannexb` từng đoạn, `cat` thành một luồng, ghép `audio.wav` (aac 192k) → `renders/final.mp4`; `upload.mp4` = crf 19, giữ nguyên tiếng; `phone-720.mp4` = 720 × 1280.
- Cảnh 9: nửa vỏ lõi phía người xem là cánh cửa bản lề trên (nhóm `.D`), khép xuống thay vì hiện dần.
