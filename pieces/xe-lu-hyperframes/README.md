# Bánh xe lu có phải là cục thép đặc không?

Phim 3D dọc 1080×1920, 30 hình/giây, 128,6 giây, có lời đọc (15 câu, `voice.json`). HyperFrames + Three.js. Nguồn và số liệu: `research.md`, `claims.md`.
Tình trạng: **đã dựng phim cỡ đầy đủ** (`renders/final.mp4`, 128,63 giây, 3859 khung, −15,0 LUFS; bản đăng `renders/upload.mp4`). `jumpscan.py` trên phim cuối báo 73 chỗ; đã xem khung liền nhau ở cả 73, đều là chuyển cảnh, chữ hiện dần hoặc chuyển động liên tục. Chưa nghe và xem phim ở tốc độ thật.

## Câu đọc → hình

| Câu | Cảnh, giây | Hình |
|---|---|---|
| hook1 | h1 0,0 | Xe lu chạy thẳng về phía máy quay đặt sát đất, trống thép lớn dần tới khi choán hình; câu hỏi là tiêu đề |
| hollow | c1 7,1 | Đường cắt sáng chạy dọc trống, nửa trên bật lên: bên trong chỉ có vỏ và hai vách; "khoảng ba xăng ti mét" → ≈ 3 cm giữa hai mũi tên ở mép cắt |
| solid | s1 14,1 | Khối thép đặc vào đĩa cân từ bên trái, ≈ 30 tấn; hai chiếc xe lu đủ xe vào đĩa bên kia từ bên phải, bên thép vẫn nặng hơn |
| secret | k1 19,8, k2 23,1 | Xe chậm dần rồi đứng; "bí mật" trống hiện mặt cắt, "chiếc trục" sáng lên |
| ecc | e1 26,7 | Cận hai khối lệch màu cam; "khi trục quay" quay chậm, mũi tên đỏ theo phía nặng và kéo trống (chậm lại, phóng to) |
| washer | w1 34,2 | Máy giặt lồng ngang đang vắt, quần áo dồn một bên, cả máy lắc về phía đó |
| force | f1 40,6, f2 45,8 | Trục tăng tốc tới mức nhoè, sỏi nảy, ≈ 30 vòng → ≈ 30 lần mỗi giây; 25 khối thép 1 tấn xếp lên trống, ≈ 25 tấn |
| grain | g1 50,8 | Mặt cắt cát và đá; "khe hở" tối, sáng nhạt lên khi được gọi tên; "nước" là màng xanh nhỏ ở chỗ hạt chạm nhau; chỉ đè: lớp trên khít lại, dưới sâu vẫn hở |
| settle | g2 64,9 | Trống rung: hạt nhỏ (vàng) tụt xuống khe, không khí thoát lên, mặt đất hạ dưới vạch cũ |
| power | p1 74,9 | Một đường máy quay liền: động cơ dầu → hai máy bơm → ống (cam đi, xanh về) → mô tơ làm lăn bên trái → mô tơ rung bên phải → trục lệch |
| rubber | r1 87,1, r2 90,7, r3 95,2 | Trống rung, người lái ngồi yên; cục cao su bị kéo lệch giữa càng quay và vách trống; đệm dưới sàn và ghế sáng lên |
| steer | t1 98,4 | Nhìn từ trên: khớp nối sáng, thân xe gập, vệt trống và vệt lốp cong theo |
| asphalt | a1 105,6, a2 109,5 | Xe hai bánh thép trên nhựa nóng bốc hơi; giàn phun nước lên trống |
| end | z1 113,6 | Ra ngoài, trống đang lăn rồi lùi ra cả xe |
| cta | z1 118,3 | Thẻ kết 10 giây: câu hỏi vừa đọc, bình luận, theo dõi |

## Chỗ vẽ khác thật

- Trục lệch quay chậm hơn thật; độ rung vẽ lớn hơn thật (thật khoảng 2 mm). Trên hình ghi "chậm lại", "phóng to".
- Cảnh cắt đôi bỏ ổ trục và trục để thấy vỏ rỗng; vách trong vẫn có. Cảnh đường truyền lực bỏ cabin, nắp máy; lốp trái làm trong.
- Lớp đất là mặt cắt một hàng hạt (ghi "minh hoạ"), phía sau là lớp hạt tối làm nền.
- Hạt được tính bằng lực chạm thật (trọng lượng, ma sát), nhưng rung mạnh và nhanh hơn thật để kịp thấy.
- `fadecheck.mjs holes` báo lỗi ở cảnh p1 (82,4–87,1 giây) và đoạn chuyển sang r1: 4–5 lớp trong suốt mờ (vỏ trống, hai vách, càng) chồng lên nhau, tổng mạnh hơn mức cho phép của một lớp. Đã xem 16 khung liền nhau ở cỡ đầy đủ: không có lỗ, không có nháy.
- Cân là hình so sánh; không có chiếc cân nào như vậy.

## Tệp

`xl-geo.js` kích thước, động học · `xl-lines.js` giờ từng chữ (sinh ra) · `xl-time.js` đồng hồ, cảnh, máy quay, tiêu đề · `roller.js`, `drum.js`, `tandem.js` xe · `soil.js`, `grain-data.js` lớp hạt (sinh ra) · `sets.js` bối cảnh · `streaks.js` giọt nước, khí · `human.js`, `kit.js` người, khối cơ bản · `index.html` chữ, ánh sáng, chuyển cảnh.

## Lệnh

```
python3 tools/mklines.py              # voice.json → xl-lines.js, độ dài phim
node tools/grains.mjs                 # dịch và chạy tools/grains.c (lực chạm giữa các hạt) → grain-data.js
node tools/shot.cjs thumuc "e1:0.5"   # ảnh tĩnh; CLIP=1 … "30-31" từng khung hình
node tools/simcheck.mjs               # chiều quay, lăn không trượt, đo trên vật đã vẽ
node tools/audio.mjs                  # lời đọc + 17 tiếng trong sfx/ → audio.wav
node tools/layoutcheck.mjs            # vùng chữ an toàn
node tools/fadecheck.mjs [holes]      # vật hiện/mất trong một khung
npx --yes hyperframes@0.10.9 lint     # và check
```
