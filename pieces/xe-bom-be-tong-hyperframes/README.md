# Xe bơm bê tông — HyperFrames + Three.js

Video dọc 1080×1920, 30 fps, **92,5 giây**, không lời đọc: chữ tiếng Việt, nhạc nền nhẹ và tiếng máy (hiệu ứng ElevenLabs). Thế giới 3D vẽ bằng Three.js r170 trong HyperFrames, chữ là lớp phủ phía trên.
Nguồn, con số, phần minh hoạ: `research.md`. Luật trình bày: `channel/HYPERFRAMES.md`, `channel/HYPERFRAMES-3D.md`.

**Trạng thái: chờ duyệt hình tĩnh và chờ hiệu ứng âm thanh; chưa render bản đầy đủ.** `audio.wav` hiện chỉ có nhạc nền.

## Các cảnh
| # | Thời gian | Tiêu đề / dòng phụ | Hình |
|---|---|---|---|
| 1 | 0–8,5 s | Bê tông tự leo cao? / Đặc sệt, đầy đá, vẫn lên sàn tầng 10 | Sát phễu, bê tông rơi từ máng; máy lùi ra tới toàn cảnh; ≈ 27 m |
| 2 | 8,5–15,5 s | Thử với một xi lanh / Hút rồi đẩy: dòng chảy bị ngắt quãng | Bộ thí nghiệm hai cửa trượt, đồ thị dòng chảy (minh hoạ) |
| 3 | 15,5–23 s | Thêm xi lanh thứ hai → Nối vào ống cách nào? | Hai piston ngược pha, chưa có van nên bê tông rơi lại phễu |
| 4 | 23–39,5 s | Ống chữ S lắc qua lại | Ống chữ S cắt mở, máy quay cố định; cam = đẩy, xanh = hút |
| 5 | 39,5–45,5 s | Dầu ép đẩy piston | Xi lanh dầu, hộp nước, cần chung |
| 6 | 45,5–50,5 s | Sức từ động cơ xe | Động cơ → trục → bơm thuỷ lực → ống dầu |
| 7 | 50,5–78,5 s | Theo dòng bê tông + số đo độ cao | **Một cú máy liền**: phễu → xi lanh → ống chữ S → ống → 4 đoạn cần → vòi → sàn; 56,2–59,2 s tăng từ chậm lên tốc độ thật |
| 8 | 78,5–86,5 s | Vì sao xe không lật? / Bốn chân xoè rộng trước, cần mới vươn | Chân dang (≈ 8,5 m), bàn chân chạm đệm ở 80,9 s, cần mở từ 81,0 s (tua nhanh) |
| 9 | 86,5–92,5 s | Thẻ kết 6 s | 3 ý chính |

## Tệp
- `xb-time.js`: đồng hồ và toàn bộ hình học (hành trình, góc ống chữ S, đường ống, động học cần, máy quay). Hình, âm thanh và kiểm tra đều đọc từ đây.
- `models-base.js` (vật liệu, bánh xe, người, ca-bin), `models.js` (cụm bơm, ống, cần, hai xe, công trình), `index.html` (chữ và vòng vẽ).
- `sfx/REQUEST.md`: 12 hiệu ứng cần tạo. `tools/audio.mjs`: trộn âm.

## Kiểm tra và render
```
node tools/simcheck.mjs          # cơ học, khe hở, chiều quay, đường máy quay
node tools/layoutcheck.mjs 0.1   # vùng an toàn, cỡ chữ, chồng chữ
node tools/audio.mjs             # sau khi có sfx/*.mp3 → audio.wav, −15 LUFS
npx hyperframes@0.10.9 check
npx hyperframes@0.10.9 render --output renders/xe-bom-be-tong.mp4
```
Lưu ý khi sửa: đừng tắt/bật `scene.fog` (chỉ đổi màu), vì mọi shader sẽ biên dịch lại và SwiftShader treo vài phút.
