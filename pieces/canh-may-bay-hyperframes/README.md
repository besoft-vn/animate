# Cánh máy bay và cách lái — HyperFrames + Three.js

Video dọc 1080×1920, 30 fps, **136,4 giây**, giọng đọc tiếng Việt 14 câu (`voice.json`, `voice/`: bản cuối, lời đã duyệt, không đổi, không chạy lại bước tạo giọng). Phim nối tiếp `dong-co-phan-luc-long-tieng-hyperframes`, cùng chiếc máy bay. Nguồn và con số: `claims.md`, `research.md`. Không tên hãng, không logo.

## Câu nói → hình
Mọi mốc lấy từ thời điểm từng chữ: `voice.json` → `tools/mklines.py` → `cb-lines.js` → `CB.T`. Không có giây gõ tay.

| Câu | Cảnh, giây | Hình, đúng ở chữ nào |
|---|---|---|
| hook1 | h1a 0,0–5,1 | Lao trên đường băng ngay khung đầu; "lực" → mũi tên đẩy về phía trước |
| | h1b 5,1–8,4 | "nâng" ngóc mũi, rời đất; "bảy mươi tấn" → ≈ 70 tấn |
| hook2 | h2a 8,4–11,6 | Bánh xe treo giữa trời, không còn mặt đường |
| | h2b 11,6–16,3 | Nhìn từ sau: "lên", "xuống", "trái", "phải" bốn mũi tên sáng đúng chữ |
| hand | hd 16,3–24,5 | Quạt bàn và bàn tay; "nghiêng" mép phía quạt nhấc lên; "lùa xuống" vệt gió cụp xuống; "đẩy lên" tay nhấc lên + mũi tên |
| wing1 | w1a 24,5–25,6, w1 từ 25,6 | Cả cánh → lát cắt rộng ≈ 80 % khung chữ, dòng khí liền thành lớp đều; "mặt trên" viền trên sáng; "mép trước" viền mũi sáng; "bẻ hướng" vệt khí; "đẩy không khí xuống" mũi tên xanh; "đẩy cánh lên" mũi tên vàng |
| wing2 | w1 tới 43,7 | "phía trên" mũi tên ép ngắn, "phía dưới" mũi tên dài; "mỗi mét vuông" ô 1 m² sáng; "hơn nửa tấn" chồng cân 560 kg |
| flap | f1 43,7–49,6, f2 49,6–52,6 | "duỗi ra", "cụp xuống" trên cánh thật; "rộng hơn, cong hơn" trên lát cắt, khí bẻ mạnh hơn, mũi tên lớn lên |
| parts | pa 52,6–62,3 | Máy quay tới gần cánh rồi gần đuôi khi gọi tên; "những tấm nhỏ" sáng; "cánh", "đuôi" sáng lần lượt; "lệch đi một chút" lệch thật, máy bay đáp lại |
| up | u1 62,3–65,5, u2 65,5–68,4, u3 68,4–74,9 | "kéo" trụ lái về phía phi công → "vểnh lên" hai tấm đuôi → "ép đuôi xuống" mũi tên → "ngóc lên", "nâng mạnh hơn", "động cơ tăng sức đẩy" |
| down | d1 74,9–79,2, d2 79,2–81,7 | "giảm sức đẩy" cần ga về; "hạ mũi" trụ lái đẩy nhẹ; mũi dưới chân trời 3°, máy bay chìm dần so với mây, quỹ đạo −6° |
| roll | r1 81,7–84,6, r2 84,6–86,5, r3 86,5–88,4, r4 88,4–93,5 | "xoay" vành sang trái; "cánh trái vểnh lên", "cánh phải cụp xuống" hai cận cảnh đối xứng nhau, mỗi cảnh bắt đầu từ vị trí giữa; "hạ thấp", "nâng cao" |
| turn | t1 93,5–98,3, t2 98,3–100,4, t3 100,4–102,6 | "lực nâng" nghiêng; "một phần" kéo ngang; "vòng rộng" vệt đường bay (tua nhanh); "rẽ phải" mọi thứ đảo lại |
| rudder | y1 102,6–104,3 … y5 110,4–113,7 | "tấm đứng" sáng; "đạp bàn đạp" chân trái; "trái", "phải" mũi xoay theo; "vòng rẽ được êm"; "thẳng theo đường băng" gió ngang từ trái, ống gió |
| fly, end | fly 113,7–136,4 | Một cú máy liền tới hết phim, đứng sau đuôi suốt lúc nghiêng và vòng để trái là trái trên hình: cánh tà, ngóc mũi, rời đất, nghiêng trái qua mây, bay thẳng; "động cơ", "đôi cánh", "vài tấm nhỏ" sáng đúng chữ; thẻ kết từ 132,0 |

Minh hoạ, không theo tỉ lệ: mũi tên lực, số vệt khí, góc khí đi xuống sau cánh (phóng đại), tốc độ vệt khí (có ghi "chậm lại"), vòng rẽ và cú bay (có ghi "tua nhanh"), buồng lái chung cỡ này.

## Dựng
- `cb-geo.js`: mặt bằng cánh, đường bản lề, và dòng khí quanh lát cắt (phương pháp tấm Hess–Smith): vệt khí chạy theo đường dòng tính ra, đổi theo góc cánh tà và các tấm.
- `cb-time.js`: danh sách cảnh, mốc chữ, chuyển động bay **tính từ tay lái** (tay lái → tấm → tốc độ xoay → tư thế → đường bay) nên ba thứ không thể lệch nhau; camera (`CK`), sáng/mờ (`fx`).
- `plane.js` máy bay và lát cắt, `cockpit.js` buồng lái + phòng có quạt, `human.js` người, `sets.js` sân bay, ruộng, mây, `air.js` vệt khí, `engine.js` + `pl-geo.js` động cơ của phim trước, `index.html` chữ, mũi tên, ánh sáng, chuyển cảnh.
- Chiều: máy bay bay về −x, +z là bên TRÁI. Góc dương: nghiêng trái, mũi lên, rẽ trái, vành xoay trái, cần kéo về, bàn đạp trái. Bản lề + = mép sau lên.
- Quạt động cơ: góc là tích phân của tốc độ, luôn nhanh nên là đĩa nhoè; quạt bàn quay 1,3 vòng/s (0,22 bước cánh mỗi khung) để không bị ảo giác quay ngược.

## Lệnh
```
python3 tools/mklines.py            # voice.json → cb-lines.js, độ dài phim trong index.html
node tools/simcheck.mjs             # chiều chuyển động: đồng hồ + đo trên mô hình đã vẽ
node tools/layoutcheck.mjs          # chữ, nhãn, vùng an toàn
node tools/fadecheck.mjs [holes]    # vật hiện/mất trong một khung, chỗ thủng khi mờ dần
node tools/shot.cjs thư-mục "w1:0.5,120.2"   # ảnh tĩnh; CLIP=1 … "a-b" cho một đoạn
npx hyperframes@0.10.9 lint
tools/master.sh audio | all | join  # audio.wav (cần đủ sfx/), rồi các đoạn hình, rồi ghép
```
`audio.wav`, `voice/voice.wav` không nằm trong git.
