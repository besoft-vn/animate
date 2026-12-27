# Máy xúc thuỷ lực, bản có lời đọc — HyperFrames + Three.js

Video dọc 1080×1920, 30 khung/s, **129,2 giây**, lời đọc tiếng Việt (17 câu, giọng đã duyệt: `voice/`, `voice.json`; không sửa lời, không tạo lại giọng). Bản không lời ở `may-xuc-hyperframes/` (đã giao, không đụng tới). Nguồn và bảng số: `research.md`. Bài đăng: `facebook.md`. Phụ đề: `python3 channel/make-srt.py pieces/may-xuc-long-tieng-hyperframes`.
Mốc hình lấy theo **từ** trong lời đọc: `tools/mklines.py` → `mx-lines.js` (`MXL`) → bảng `T` trong `mx-time.js` (`W('cyl2', 'khoảng')` = lúc bắt đầu từ đó). Chỗ cắt (s): 12,62 · 31,6 · 48,85 · 62,56 · 77,08 · 94,8 · 116,88 (đều nằm giữa hai câu); thẻ kết từ 124,6.

## Câu đọc → hình
| câu | thời gian (s) | hình, đúng lúc từ được đọc |
|---|---|---|
| hook1 | 0,5–6,2 | xúc, nâng cần, gập gầu, xoay thân; vỏ mờ đi ở "bên trong", động cơ sáng ở "một động cơ" |
| hook2 | 6,6–12,6 | đổ đất, quay về, xúc gầu thứ hai; "dòng dầu chảy bên trong": xi lanh trong suốt, ống sáng cam/xanh |
| cyl1 | 13–18,9 | xi lanh cắt đôi; "bơm vào đầu này": dầu cam vào, cần pít tông đi ra |
| cyl2 | 19,3–25,6 | xi lanh dựng đứng, hai máy xúc nhỏ trên bàn nâng, tiếp tục duỗi; "≈ 40 tấn" ở từ "khoảng", tắt trước khi hết duỗi |
| cyl3 | 26–31,5 | bỏ tải, đổi màu dầu, thanh thép rụt; thùng dầu hiện ở "còn dầu ở đầu này", sáng + nhãn ở "thùng chứa" |
| pump1 | 31,9–39,5 | bơm cắt vỏ; vòng pít tông sáng ở "vòng pít tông", đĩa sáng ở "chiếc đĩa" |
| pump2 | 39,9–48,8 | máy quay lên cao, vỏ mờ; một pít tông vàng: thò ra (hút, xanh) rồi thụt vào (đẩy, cam) đúng hai cụm từ; đĩa 5° → 17°, dầu ra nhanh 3,5 lần |
| valve1 | 49,2–56,9 | dầu bơm chạy tới van, đầy khoang giữa rồi bị con trượt đóng chặn lại (áp suất nhịp tại chỗ); sau đó tay gạt ở "gạt", dầu điều khiển lục, con trượt sáng ở "thanh trượt", dịch ở "dịch sang", dầu chạy, cần ra |
| valve2 | 57,3–62,4 | gạt ngược, trượt sang bên kia, dầu đổi bên, cần rụt |
| arm1 | 62,8–67,9 | các xi lanh bay vào chỗ lắp ở "lắp"; hai xi lanh dưới sáng cam rồi đẩy cần lên |
| arm2 | 68,3–76,9 | xi lanh lưng cần sáng, duỗi, tay gầu về phía máy; xi lanh gầu sáng, thanh nối sáng ở "thanh nối", gầu gập trong đống đất, đầy ở "giữ đất" |
| flow1 | 77,3–86,2 | cú máy liền: động cơ, bơm, khối van sáng theo từ; rồi tới người lái |
| flow2 | 86,6–94,6 | vẫn cú máy đó: ống dọc cần, ống mềm vòng qua khớp, xi lanh gầu, răng chạm đất ở "răng thép" |
| swing1 | 95–100,9 | thân đang quay, vỏ mờ; mô tơ quay, bánh răng nhỏ, vành răng lần lượt sáng |
| swing2 | 101,3–108,1 | khối van và ống trên quay theo thân, ống dưới đứng yên; khớp xoay sáng; dầu xuống ống dưới ở "dầu đi qua", xích bắt đầu chạy |
| track | 108,5–116,7 | bánh sao, nắp mở ở "bộ bánh răng": bánh răng giữa nhanh, bánh sao chậm; thân hiện lại, cả máy lăn bánh ở "kéo cả cỗ máy" |
| end | 117,1–124,7 | nhìn xuyên: động cơ, bơm, rồi dầu ra các xi lanh; vỏ đóng lại, nâng + gập + xoay cùng lúc; thẻ kết 4,6 s |

Màu: dầu cao áp **cam**, dầu về **xanh**, dầu điều khiển **lục**, số **vàng**. "≈ 40 tấn": π/4·0,12² m² × 34,3 MPa ≈ 388 kN; "hai máy xúc" = 2 × ≈ 20 t.
Minh hoạ: động cơ, bơm, quay thân và xích ở các cảnh cắt vỏ chạy chậm lại (nhãn "chậm lại"); bàn nâng với hai máy xúc nhỏ và đống đất trong cảnh 5 là hình minh hoạ; bộ hành tinh vẽ một tầng (máy thật hai tầng).

## Tệp
- `mx-lines.js` (sinh ra từ `voice.json`), `mx-time.js`: nguồn duy nhất của mọi chuyển động (động học cần–tay gầu–gầu giải từ chiều dài 3 xi lanh, đất bị cắt, đồng hồ chậm/thật, bánh răng, xích, camera `CK`). Dùng chung cho hình, tiếng và các bài kiểm tra.
- `models.js`: máy xúc, xe ben, xi lanh/bơm/van cắt đôi, đất, ống dầu, cảnh ngoài trời. `index.html`: chữ, đèn, vẽ (`GLR(t)`), nhoè chuyển động 4 lần vẽ/khung ở cảnh 1, 8, 9 và cảnh 6 sau 84,5 s (8–10 lần ở các chỗ máy quay đi nhanh: 0,6–2,6 · 84,5–92,4 · 112,8–115,4 · 116,9–121,6 s).
- `tools/simcheck.mjs`: kiểm vật lý cả phim (chiều dài xi lanh, thanh nối, pít tông theo đĩa nghiêng, chiều dầu, pha răng, tốc độ xích, va chạm, đất, hiệu ứng bánh xe quay ngược) và lời nói khớp chuyển động.
- `tools/layoutcheck.mjs`: chữ và vật chính trong vùng an toàn. `tools/audio.mjs`: trộn tiếng: lời trước, tiếng máy và nhạc hạ xuống ≥ 14 dB dưới từng từ (xem `sfx/REQUEST.md`). `tools/jumpscan.py`: tìm khung nhảy sau khi render.

## Chạy
```
python3 tools/mklines.py                   # khi voice.json đổi
node tools/simcheck.mjs && node tools/layoutcheck.mjs
node tools/audio.mjs                       # cần sfx/*.mp3; thiếu file nào thì báo và bỏ qua
npx hyperframes@0.10.9 check
# render theo cảnh, tối đa 3 tiến trình, mỗi tiến trình một HOME và TMPDIR riêng; đoạn = khung giữa hai chỗ cắt gần nhất (cú máy liền 77,08–94,8 là một đoạn)
npx hyperframes@0.10.9 render --workers 1 --quality high --start 77.1 --end 94.8 --output seg/s6.mp4   # tổng 3876 khung
```
Nối: tách từng đoạn `-c copy -bsf:v h264_mp4toannexb`, `cat`, ghép audio.wav → `renders/final.mp4`; `upload.mp4` = crf 19, giữ nguyên tiếng; `phone-720.mp4`. Render nhanh trong container: xem mục cùng tên ở `dong-co-phan-luc-hyperframes/README.md` (đã so 6 khung: giống hệt từng điểm ảnh).
Trước khi render phải có đủ `sfx/*.mp3` và chạy lại `node tools/audio.mjs`.
