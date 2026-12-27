# Quy trình làm video 3D (Three.js trong HyperFrames)

Video 3D chỉ là **một trong các loại video** của kênh. Chỉ làm khi anh yêu cầu "3D", không tự chuyển các loại khác sang 3D. Danh sách các loại nằm trong mục 0 của `channel/HYPERFRAMES.md`.

Mọi quy tắc trong `channel/HYPERFRAMES.md` vẫn áp dụng: một cảnh một ý, chữ, vùng an toàn của Reels, âm thanh, duyệt hai vòng, bài FB. File này chỉ ghi phần riêng của 3D.

Mẫu để chép: `pieces/diem-mu-xe-tai-hyperframes/` (21/12/2026, 73 giây). Ghi chú kỹ thuật chi tiết nằm trong README của mẫu này.

## 1. Khi nào nên dùng 3D
- **Hợp:** vật thể có chiều sâu hoặc góc nhìn là chính câu chuyện, ví dụ điểm mù, tầm nhìn, gương, xe quay vòng trong không gian, khối máy xoay; hoặc cảnh cần nhìn từ nhiều phía (từ ghế lái, từ trên cao, bên hông).
- **Không hợp:** sơ đồ phẳng (dòng điện, đồ thị, dải xung, mặt cắt 2D đơn giản). Những thứ này làm 2D đọc nhanh hơn trên điện thoại. Một video 3D vẫn có thể chèn khung 2D bằng lớp SVG.
- **Chi phí:** dựng lại cả video 70 giây mất khoảng **37–40 phút**, so với khoảng 2,5 phút của video 2D. Mỗi vòng sửa vì vậy chậm hơn, nên cần xem kỹ ảnh chụp từng thời điểm trước khi dựng cả video.

## 2. Yêu cầu hình của anh
- **"Người cho ra người, xe cho ra xe"** (góp ý 21/12): không dùng khối hộp tạm thay cho người hay xe.
  - **Người:** có đầu, mũ bảo hiểm có kính, thân, tay, chân, ngồi đúng tư thế; tay nắm tay lái, chân chạm bàn đạp hoặc mặt đất.
  - **Xe:** có lốp và vành, kính, lưới tản nhiệt, gương, đèn, bậc lên, bình dầu, bánh đôi.
  - **Cabin nhìn từ bên trong:** vô lăng đủ vành, nan và tâm; cụm đồng hồ, trụ kính, viền cửa, tay nắm. Táp lô không để trống trơn.
- **Không có vật đi xuyên qua nhau.** Va chạm phải dừng ở lúc chạm, rồi cho thấy hậu quả bằng dấu đỏ hoặc bóng đỏ.
- **Bánh xe chạm đường, có bóng đổ.** Không có lỗi nhấp nháy bề mặt (z-fighting) hay vật lơ lửng.
- **Vật bị che vẫn phải cho người xem thấy:** vẽ "bóng xuyên thấu" màu cam mờ (kỹ thuật ghostPass), kèm nhãn "bạn (bị che)".
- **Đồ vật bên trong cabin không được che vật chính.** Ví dụ lỗi vòng 2 video điểm mù: cụm đồng hồ ngang tầm đầu che mất tài xế.
- **Linh kiện bên trong khớp bản vẽ kỹ thuật thật** (góp ý 23/12): tìm ảnh, bản vẽ thật trước khi dựng; ghi nguồn và kích thước từng bộ phận trong research.md; chưa xác nhận được thì ghi "minh hoạ".
- **Góc quay phải ấn tượng, một mạch theo chuyển động** (góp ý 23/12, video đầu máy): với chuỗi truyền động (máy → máy phát → động cơ → bánh răng → bánh xe…), sau cảnh quay chậm thì tăng về tốc độ thật rồi **lia liên tục một cú máy**, không cắt cảnh, không tối màn, đi theo dòng năng lượng từ điểm đầu tới điểm cuối của chuyển động. Mọi bộ phận dọc đường vẫn chạy đồng bộ. Đường máy quay mượt (spline), không xuyên qua vật đặc; tiêu đề đổi theo từng chặng bằng chuyển chữ mờ.
- **Vật mờ dần không được "chớp" trong một khung hình:** không bật/tắt `depthWrite` hay `castShadow` theo ngưỡng độ mờ; vật liệu hai mặt khi trong suốt đặt `forceSinglePass`; hạt, vệt khí nằm sau vật đang hiện dần phải mờ theo vật đó. Quét từng khung hình ở mọi đoạn mờ dần trước khi dựng cả phim.
- **Không logo, không tên hãng.** Kích thước ước lượng ghi "≈" và gắn nhãn "minh hoạ".

## 3. Dựng khung dự án
1. Chép thư mục mẫu, gồm `.gitignore AGENTS.md CLAUDE.md hyperframes.json package.json tools/` và **`node_modules` thật** (symlink làm lỗi khi dựng). Trong `node_modules` phải có `three/build/` bản r170.
2. `package.json`: `"gsap": "^3.13.0", "three": "0.170.0"`. Sửa tên dự án, `meta.json`, và thêm một dòng `[~]` vào `channel/hyperframes-topics.md`.
3. Cấu trúc file:
   - **`<slug>-time.js`:** đồng hồ chung, gồm mốc cảnh, quỹ đạo, camera `{pos, tgt, up, fov, vp}` và hàm `project()`. Các file `index.html`, `tools/audio.mjs` và `tools/layoutcheck.mjs` cùng đọc file này.
   - **`models.js`:** hàm dựng người, xe, đường; PRNG có seed; `makeEnv()` (thiếu ánh sáng môi trường thì kim loại đen sì).
   - **`index.html`:**
     - `<canvas id="gl" class="clip" width=1080 height=1920 data-start=0 data-duration=N>` nằm dưới;
     - `<svg id="stage">` nằm trên, chứa toàn bộ chữ, nhãn, đường dẫn nhãn và số chính;
     - importmap ánh xạ `"three"` tới `./node_modules/three/build/three.module.min.js`; script module dựng cảnh rồi gán `window.GLR(t)`;
     - script thường đăng ký `window.__timelines.main` (gsap đặt paused). Hàm `onUpdate` vẽ SVG rồi gọi `GLR(t)`.
4. **Chỉ phụ thuộc vào t:** không dùng `Math.random`, `Date.now`, mạng hay thời gian thật.

## 4. Giữ cho máy dựng hình chịu nổi
Máy dựng hình không có card đồ hoạ; WebGL2 chạy giả lập bằng phần mềm (SwiftShader).
- **Đèn và bóng:**
  - chỉ một đèn đổ bóng, shadow map tối đa 2048;
  - đặt `shadowMap.autoUpdate = false`, bật `needsUpdate` mỗi khung;
  - mặt trời đi theo vật chính.
- `setPixelRatio(1)`, `antialias:true`, `preserveDrawingBuffer:true`.
- **Hạn chế:** ít vật trong suốt chồng lên nhau, không hậu kỳ (bloom, SSAO), không dùng texture lớn. Bề mặt gợn sóng của container dùng bump map vẽ bằng canvas.
- **Nhiều khung trên một màn hình** (gương, hai ô so sánh): dùng `setViewport` và `setScissor`. Gốc toạ độ ở góc dưới trái, tức `y = 1920 − vy − h`. Ô gương vẽ vào `WebGLRenderTarget` rồi dán lên một mặt phẳng, nhớ lật trái phải.
- **Camera không được đứng yên hẳn,** nếu không bước kiểm tra hình đứng yên sẽ báo lỗi. Luôn cho chuyển động chậm: quay đầu, nhích lên, zoom từ từ.

## 5. Kiểm tra và dựng
1. `npx hyperframes@0.10.9 check`: phải 0 lỗi.
   - Hai cảnh báo này là bình thường: `canvas_content_at_edge` vì canvas phủ kín khung; `line_unread` chập chờn giữa các lần chạy vì SVG được vẽ lại mỗi khung.
2. `node tools/layoutcheck.mjs 0.05`: PASS. Bản trong mẫu còn kiểm tra hộp chiếu 3D của vật chính, nên vật chính cũng không được lọt vào vùng che của Reels.
3. `npx hyperframes@0.10.9 snapshot --at …` ở các mốc vừa sửa. Mở ảnh xem trước khi dựng cả video.
4. Dựng cả video **chạy nền, timeout trên 45 phút**:
   ```bash
   npx hyperframes@0.10.9 render --output renders/final.mp4
   ```
   Thêm worker không làm nhanh hơn.
5. `python3 channel/stillcheck.py renders/final.mp4`, kiểm tra âm lượng bằng ebur128 (−16…−14 LUFS) và `silencedetect=n=-40dB:d=1`.
6. Trích khung mỗi 1,5 giây vào scratchpad, rồi cho duyệt độc lập hai vòng. Người duyệt chỉ xem ảnh và **soi riêng độ chi tiết của người và xe**.
7. Giao như video 2D: lưu Drive, đánh dấu `[x]`, commit (`git add -f index.html`), PR rồi merge, gửi file kèm bài FB.
