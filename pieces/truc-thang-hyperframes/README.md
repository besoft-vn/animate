# Trực thăng bay thế nào — HyperFrames + Three.js

Video dọc 1080×1920, 30 fps, **152,8 giây**, giọng đọc 17 câu (`voice.json`, lời đã duyệt, không chạy lại bước tạo giọng). Nguồn số liệu: `research.md`; kiểm tra lời: `claims.md`. Trạng thái: **đã dựng xong**: `tools/master.sh audio`, `tools/master.sh all`, `tools/master.sh join` → `renders/upload.mp4` (không đưa lên git). Phụ đề `subtitles.vi_VN.srt`, bài đăng `facebook.md`.

## Câu nói → hình
Mọi mốc lấy từ từng chữ: `voice.json` → `tools/mklines.py` → `tt-lines.js` → `TT.T`. Không có giây gõ tay (giây dưới đây chỉ để tra).

| Câu | Cảnh, giây | Hình, đúng ở chữ nào |
|---|---|---|
| hook1 | h1 0–7,5 | Trực thăng treo ngay khung đầu; "đôi cánh" → đôi cánh nét chấm hiện rồi tan; "đẩy" máy quay ra sau, không có động cơ đẩy; "đứng yên" đứng yên |
| hook2 | h2 7,5, h3 10,2 | "tới", "lùi", "ngang" bay thật theo hướng đó, đĩa nghiêng theo; "bộ phận nhỏ" → đĩa nghiêng sáng |
| blade | b1 13,8, b2 17,8, b3 21,0 | "chiếc cánh máy bay" → tiết diện đầu cánh quạt, lớn, giữa khung; "dài" lùi ra thấy cả cánh; "máy bay" → máy bay nhìn từ trên, đôi cánh sáng cam, gió qua cánh; "tự quay" → cánh quay, gió qua từng cánh |
| lift | l1 25,4 | "hơn sáu vòng" ≈ 6,5 vòng/giây; "đẩy gió xuống" vệt khí xuống; "nâng" mũi tên; "hai tấn" ≈ 2 tấn; "khỏi mặt đất" rời bãi |
| torque | q1 33,6 | Không có cánh quạt đuôi; "một phía" mũi tên xanh, "xoay tít" thân quay ngược, mũi tên cam; so với mặt đất cánh quạt vẫn quay thuận chiều kim đồng hồ (simcheck đo từng hình) |
| tail | q2 41,4, q3 46,6, q4 49,1, q5 50,5 | Cánh quạt đuôi gắn vào, "giữ cho thân đứng yên" thân dừng; "trái", "phải" mũi quay theo; "bàn đạp" nhìn từ mắt phi công; "mạnh hơn", "nhẹ hơn" góc cánh đuôi, gió và mũi tên đổi |
| swash | s1 53,5 | "đĩa nghiêng" tiêu đề + cả đĩa sáng; "nửa dưới" xanh, đứng yên; "nửa trên" cam, quay; "thanh đẩy" ba thanh sáng |
| up | u1 61,8, u2 64,5, u3 68,8 | "kéo" tay trái kéo cần; "nâng lên" cả đĩa lên đều, tay và đĩa cùng khung; "ngửa" mọi cánh; trực thăng lên; "hạ cần" đi xuống |
| cyclic | c1 72,8, c2 76,4 | "đẩy" cần giữa hai chân; "nghiêng" đĩa nghiêng, tay ở ô nhỏ; "ngửa nhiều" / "ngửa ít" đúng lúc cánh vàng ở góc lớn nhất / nhỏ nhất; hai góc thật vẽ cạnh nhau để so; ô tay ở góc dưới trái |
| tilt | t1 82,9 | Nhìn ngang: "phía sau" cao, "phía trước" thấp; "ngả về trước" mũi tên vàng; "giữ" mũi tên trắng; "kéo" mũi tên cam, bay tới |
| dirs | d1 91,4, d2 93,1, d3 95,0 | "về sau" bay lùi; "sang bên" bay ngang, quay từ phía trước nên cần lái và máy bay đi cùng một phía trên hình; "cả hai tay và hai chân" tay, chân chỉnh liên tục (bỏ bệ giữa buồng lái để thấy chân) |
| power1, power2 | p1 99,7–117,4 | MỘT cú máy liền: "tua-bin" ≈ 39.000 vòng/phút → "bánh răng" trong động cơ → đi dọc trục (sáng vàng) tới hộp số, "một trăm lần" (≈ 100 lần chậm hơn) → "trục chính" → "đĩa nghiêng" → "đầu cánh" → trục đuôi → cánh quạt đuôi |
| auto1 | a1 117,4, a2 119,6 | "khớp một chiều": vành ngoài (phía động cơ) dừng, trục trong quay tiếp |
| auto2 | a3 124,5, a4 126,4, a5 132,1 | "hạ ngay cần"; "từ dưới lên" vệt khí lên; "chong chóng" ô nhỏ có gió từ dưới lên; ngóc mũi; "kéo cần ấy lên"; "đáp" chạm bãi |
| end | e1 137,1 | "đĩa nhỏ", "nâng lên", "nghiêng đi" trên đĩa; "cánh quạt đuôi" sáng; "cả chiếc trực thăng" lùi ra |
| ask | e1, thẻ từ 143,3 | Thẻ cuối 9 giây phía trên trực thăng đang bay |

Minh hoạ, không theo tỉ lệ: mũi tên lực, vệt khí, số răng và số cánh tua-bin, cú bay có ghi "tua nhanh".

## Dựng
- `tt-geo.js`: kích thước, đĩa nghiêng → thanh đẩy → góc cánh → độ vung → mặt phẳng cánh quạt; tỉ số bánh răng theo số răng.
- `tt-time.js`: cảnh, mốc chữ, mô phỏng bay (tay lái → đĩa → lực → đường bay), camera `CK`, sáng/mờ `fx`, tiêu đề.
- `heli.js` thân, đầu rô-to, đĩa nghiêng; `drive.js` động cơ, hộp số, khớp một chiều; `cabin.js` buồng lái, phi công, chong chóng; `sets.js` cảnh; `air.js` vệt khí; `human.js`, `plane.js`, `engine.js`, `pl-geo.js`, `cb-geo.js` chép từ phim cánh máy bay.
- Trục: +x về sau, +y lên, +z bên TRÁI. Góc rô-to ψ: 0 trên đuôi, 90° trái, tăng = theo chiều kim đồng hồ nhìn từ trên.

## Lệnh
```
python3 tools/mklines.py            # voice.json → tt-lines.js, độ dài phim trong index.html
node tools/simcheck.mjs             # chiều chuyển động: đồng hồ + đo trên mô hình đã vẽ
node tools/layoutcheck.mjs          # chữ, nhãn, vùng an toàn
node tools/fadecheck.mjs [holes]    # vật hiện/mất trong một khung, chỗ thủng khi mờ dần
node tools/shot.cjs out "h1:0.5,55.5"   # ảnh tĩnh
```
