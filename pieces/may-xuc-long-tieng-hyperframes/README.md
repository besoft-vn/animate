# Máy xúc thuỷ lực — HyperFrames + Three.js

Video dọc 1080×1920, 30 khung/s, **95,5 giây**, không lời. Three.js r170 trong HyperFrames, chữ là lớp SVG phủ lên. Nguồn và bảng số: `research.md`. Luật: `channel/HYPERFRAMES.md`, `HYPERFRAMES-3D.md`.
Câu hỏi: chỉ một động cơ diesel, không hộp số tới cánh tay, sao vừa nâng cần, gập gầu, quay thân, chạy xích?

## Các cảnh
| # | Thời gian | Tiêu đề | Hình |
|---|---|---|---|
| 1 | 0–9,5 | Một động cơ, bốn việc | Mở đầu cận răng gầu đang cắn đất, lùi máy ra (chữ hiện từ ≈ 1,6 s); tốc độ thật: xúc, nhấc, quay 90°, đổ vào xe ben |
| 2 | 9,5–19,5 | Dầu đẩy xi lanh (≈ 40 tấn) | Một xi lanh cắt đôi: dầu vào khoang đáy → duỗi; đổi bên → co |
| 3 | 19,5–30 | Bơm: đĩa nghiêng (≈ 440 lít/phút) | Bơm pít tông cắt vỏ, chậm lại; đĩa nghiêng 6° → 16° thì hành trình dài ra |
| 4 | 30–40,5 | Van chia dầu | Tay gạt → dầu điều khiển (lục) → con trượt → đổi bên xi lanh |
| 5 | 40,5–54 | Hai xi lanh nâng cần / Xi lanh kéo tay gầu / Xi lanh gập gầu | Lắp từng bước; chỉ xi lanh đang nêu tên duỗi ra và sáng lên |
| 6 | 54–71 | Động cơ quay bơm / Van mở đường dầu / Dầu chạy dọc cần / Răng gầu cắn đất | **Một cú máy liền**: động cơ → bơm → van → ống dọc cần → xi lanh gầu → răng vào đất; chậm lại rồi tăng lên tốc độ thật (nhãn đổi ở 64,9 s) |
| 7 | 71–82,5 | Thân quay tròn 360° / Dầu vẫn xuống xích / Mô tơ dầu quay xích | Vành răng + bánh răng nhỏ, khớp xoay giữa, mô tơ và bộ hành tinh trong bánh sao, xích chạy |
| 8 | 82,5–90 | Nhiều việc cùng lúc | Ngoài trời, tốc độ thật: nâng, gập gầu, quay thân và lùi xích 0,75 m cùng lúc, đổ thêm một gầu |
| 9 | 90–95,5 | Thẻ kết (5,5 s) | 3 ý ✓ |

Màu: dầu cao áp **cam**, dầu về **xanh**, dầu điều khiển **lục**, số **vàng**.

## Tệp
- `mx-time.js`: nguồn duy nhất của mọi chuyển động (động học cần–tay gầu–gầu giải từ chiều dài 3 xi lanh, đất bị cắt, đồng hồ chậm/thật, bánh răng, xích, camera `CK`). Dùng chung cho hình, tiếng và các bài kiểm tra.
- `models.js`: máy xúc, xe ben, xi lanh/bơm/van cắt đôi, đất, ống dầu, cảnh ngoài trời. `index.html`: chữ, đèn, vẽ (`GLR(t)`), nhoè chuyển động 4 lần vẽ/khung ở cảnh 1, 8, 9 và cảnh 6 sau 63,5 s.
- `tools/simcheck.mjs`: kiểm vật lý cả phim (chiều dài xi lanh, thanh nối, pít tông theo đĩa nghiêng, chiều dầu, pha răng, tốc độ xích, va chạm, đất, hiệu ứng bánh xe quay ngược).
- `tools/layoutcheck.mjs`: chữ và vật chính trong vùng an toàn. `tools/audio.mjs`: trộn tiếng (xem `sfx/REQUEST.md`). `tools/jumpscan.py`: tìm khung nhảy sau khi render.

## Chạy
```
node tools/simcheck.mjs && node tools/layoutcheck.mjs
node tools/audio.mjs                       # cần sfx/*.mp3; thiếu file nào thì báo và bỏ qua
npx hyperframes@0.10.9 check
# render theo cảnh, tối đa 3 tiến trình, mỗi tiến trình một HOME và TMPDIR riêng; cắt tại 9.5 19.5 30 40.5 54 71 82.5 (cú máy liền là một đoạn)
npx hyperframes@0.10.9 render --workers 1 --quality high --start 54 --end 71 --output seg/s6.mp4   # s1–s8 = 285 + 300 + 315 + 315 + 405 + 510 + 345 + 390 = 2865 khung
```
Nối: tách từng đoạn `-c copy -bsf:v h264_mp4toannexb`, `cat`, ghép audio.wav → `renders/final.mp4`; `upload.mp4` = crf 19, giữ nguyên tiếng; `phone-720.mp4`. Render nhanh trong container: xem mục cùng tên ở `dong-co-phan-luc-hyperframes/README.md` (đã so 6 khung: giống hệt từng điểm ảnh).
Trước khi render phải có đủ `sfx/*.mp3` và chạy lại `node tools/audio.mjs`.
