# Máy cày tay — HyperFrames + Three.js

Video dọc 1080×1920, 30 fps, **155,7 giây**, giọng đọc 16 câu (`voice.json`, không chạy lại bước tạo giọng). Số liệu và chiều quay: `research.md`; kiểm tra lời: `claims.md`. Trạng thái: **giai đoạn B**: hình và tiếng đã xong, đã xem qua bản nhỏ; chưa dựng bản đầy đủ. `audio.wav` tạo bằng `node tools/audio.mjs` (−15 LUFS).

## Câu nói → hình
Mọi mốc lấy từ từng chữ: `voice.json` → `tools/mklines.py` → `mc-lines.js` → `MC.T`. Không có giây gõ tay (giây dưới đây chỉ để tra).

| Câu | Cảnh, giây | Hình, đúng ở chữ nào |
|---|---|---|
| hook1 | h1 0, h2 3,4, h3 4,8 | Bình minh ở bờ ruộng, máy đứng im, bác nông dân cầm tay quay đi tới; "tay quay" → lắp vào lỗ trục, tay quay sáng cam; "làm sao" → máy quay thấp vòng ra trước |
| lever | l1 8,5, l2 11,4 | "giữ", "cần" → tay trái kéo cần giảm áp; "hé mở" → cắt dọc đầu máy, xu páp hút sáng, "thoát ra" → hạt không khí ra ống; ô nhỏ: tay phải vẫn quay |
| flywheel | f1 15,4 | "nhanh dần" quay nhanh dần; máy quay vòng ra trước; "bánh đà" → bánh đà sáng; "con quay" → ô nhỏ có con quay cùng chiều |
| compress | c1 24,1, c2 27,6 | "thả" → cần bật lại; "đóng kín" → hai xu páp đóng; "lao tới", "ép" → pít tông ép các hạt khí; "hai mươi" → ≈ 20 lần |
| ignite | c2 (tiếp), i3 43,4 | "nóng lên" → khí xanh → cam → đỏ rực; "năm trăm" → ≈ 500 °C; "phun" → tia dầu trong buồng xoáy; "bốc cháy" → cháy vàng; "máy nổ" → các tiếng nổ đầu, mỗi tiếng một cụm khói đen |
| crank | k1 45,0, k2 49,3 | "rãnh xoắn" → vấu xoắn sáng, trục chạy vượt, "đẩy … ra" → chốt trượt ra theo mặt dốc; "nắm", "rút" → tay không rời tay quay, rút về người |
| cyl | cy 54,7 | Mặt cắt lớn, chậm lại: "bùng" → cháy; "đẩy mạnh" → pít tông sáng; "thanh truyền", "trục khuỷu" → từng bộ phận sáng; "quay tròn" → trục khuỷu |
| four | cy (tiếp) | "hút", "nén", "cháy", "xả" → tiêu đề 1–4, đúng kỳ của pít tông; mũi tên: khí vào, đẩy, khói ra; "nổ một lần" → hai vòng rồi mới cháy; cuối câu cháy đều 0,8 giây một lần (trục khuỷu khoảng 30° mỗi khung, nhanh hơn sẽ nhìn như giật lùi), trùng "bạch" thứ 1 và thứ 3 |
| belt | p1 82,9–109,0 | MỘT cú máy liền: pít tông → trục khuỷu → "puly" → "ba sợi" → "bộ ly hợp" → "nhả" cần (ô nhỏ có tay) → đĩa ép lại → "hộp số" |
| gear | p1 (tiếp) | "bánh răng nhỏ" → chậm lại, cặp đầu 17 kéo 36 răng, răng ăn khớp nhìn rõ; "nhiều cặp" → lùi ra, từng cặp sáng theo đường truyền lực; "chậm lại" → tăng tốc trở lại, răng quay nhanh thì vẽ nhoè |
| wheel | p1 (tiếp) | "bánh xe" → vỏ và bánh hiện lại; ≈ 20 vòng/phút, ≈ 100 lần chậm hơn; "kéo lưỡi cày" → lùi ra thấy cả cày |
| cage | g1 109,0, g2 111,4 | "trượt" → bánh cao su quay nhanh hơn đường đi; "bánh lồng" → 14 thanh ngang bám bùn, bùn văng ra phía sau |
| plough | pl 116,7 | Mở cảnh ở đầu luống còn trống nên thấy rõ lưỡi và tấm cong; "cắt ngang" → lưỡi gặp đất chưa cày; "nâng", "lật nghiêng" → dải đất lên tấm cong và lật sang phải; "vùi" → gốc rạ, cỏ úp xuống dưới |
| steer | s1 128,9, s2 133,7 | "cần bóp" → hai cần sáng; "bóp bên trái" → ô nhỏ; bánh bên trái chậm lại, bánh phải đi tiếp (mũi tên), máy rẽ trái |
| end | e1 139,7 | Toàn cảnh: đất đã cày phía sau, cả máy và bác nông dân đi tới |
| cta | e1, thẻ từ 146,3 | Thẻ cuối 9 giây trên nền trời, phía trên máy đang cày |

Minh hoạ, không theo tỉ lệ: độ hé của xu páp khi giảm áp (vẽ ≈ 2,8 mm cho thấy được), hình buồng xoáy, số răng và vị trí trục trong hộp số, cò mổ đơn giản hoá. Tay quay vẽ quay 1:1 với trục khuỷu (nguồn không có số răng). Khí, tia dầu là hạt tượng trưng.

## Dựng
- `mc-geo.js`: kích thước, tay quay–thanh truyền–pít tông, thời điểm xu páp, tỉ số truyền (1 : 92,4), dải đất lật.
- `mc-time.js`: cảnh, mốc chữ, góc trục khuỷu của từng cảnh, lần cháy `FIRE` (âm thanh phải dùng đúng danh sách này), đường đi, camera `CK`, sáng/mờ `fx`, tiêu đề.
- `motor.js` máy nổ cắt dọc; `may.js` khung, dây đai, ly hợp, hộp số, bánh, tay lái, cày; `bac.js` bác nông dân; `sets.js` trời, ruộng, bùn, dải đất, khói; `human.js`, `kit.js` chép từ phim trực thăng (`kit.js`: kim loại được nhấn bằng viền sáng `rimOf`, giữ nguyên màu thép).
- Trục của máy: +x về trước, +y lên, +z bên PHẢI. Mọi góc tăng = theo chiều kim đồng hồ nhìn từ bên phải, vẽ bằng `rotation.z = -góc`.

## Lệnh
```
python3 tools/mklines.py            # voice.json → mc-lines.js, độ dài phim trong index.html
node tools/simcheck.mjs             # chiều chuyển động: đồng hồ + đo trên mô hình đã vẽ, từng khung
node tools/layoutcheck.mjs          # chữ, nhãn, vùng an toàn
node tools/fadecheck.mjs [holes]    # vật hiện/mất trong một khung
node tools/shot.cjs out "h1:0.5,55.5"   # ảnh tĩnh; CLIP=1 … "86-87" từng khung; Q=4 vẽ nhỏ cho nhanh
node tools/audio.mjs                # sfx/ + giọng + nhạc nền → audio.wav, tự đo độ lệch từng tiếng nổ
python3 tools/jumpscan.py bản.mp4 "3.4,4.8"   # hình nhảy trong một khung; sau mp4 là các chỗ cắt
tools/master.sh all && tools/master.sh join   # dựng bản đầy đủ
```
