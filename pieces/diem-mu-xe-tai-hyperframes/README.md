# Điểm mù xe tải — HyperFrames + Three.js

Video dọc 1080×1920, **73,0 giây**, không lời: chữ tiếng Việt, nhạc nền và hiệu ứng âm. Đây là **video 3D đầu tiên** của kênh: thế giới vẽ bằng Three.js (WebGL) bên trong HyperFrames, chữ là lớp SVG phủ lên trên.
Kịch bản theo research.md §9. Luật trình bày theo HYPERFRAMES.md: một ý một cảnh, chữ nằm trong x 120–888 và y 288–1248, vật chính ở trên y 1500.
Xe tham chiếu: đầu kéo cab-over 6×4 cỡ HOWO và sơ mi rơ moóc 3 trục chở container 40 ft. Hình chung chung, không logo. Kích thước cabin là ước lượng.

## Các cảnh
Màu: vùng mù **đỏ trong suốt** · chỗ an toàn **xanh lá** · người lái xe máy **cam**.

| # | Thời gian | Tiêu đề / dòng phụ | Số chính | Hình |
|---|---|---|---|---|
| 1 | 0–8 s | Đứng đâu thì khuất? / Đèn đỏ, bạn dừng sát cửa phải | – | Camera theo mắt người lái xe máy, tốc độ thật, dừng đèn đỏ cạnh cửa phải đầu kéo |
| 2 | 8–17 s | Nhìn từ ghế lái / Bạn nằm dưới mép kính cửa phải | ≈ 2,4 m (mắt tài xế) | Camera đặt ở mắt tài xế nhìn sang cửa phải (kính, ốp cửa, tay nắm, táp-lô, cần số); người lái hiện thành bóng cam xuyên thấu nằm dưới mép kính. Từ 12,6 s chuyển sang mặt cắt, có tia nhìn sượt qua mép kính |
| 3 | 17–26 s | Bốn vùng mù / Trước · phải · sau · trái | (huy hiệu 1–4) | Camera quay quanh xe từ trên cao; 4 khối đỏ hiện lần lượt |
| 4 | 26–34 s | Vùng 1/4 · Trước mũi xe | ≈ 2 m | Nhìn từ ghế lái (vô-lăng 3 chấu, cụm 2 đồng hồ, mép táp-lô, cần gạt nước); xe máy là bóng xuyên thấu dưới mép táp-lô. Rồi ra ngoài: xe máy sát mũi xe, sau đó rời đi |
| 5 | 34–44 s | Vùng 2/4 · Bên phải: lớn nhất / Sát cửa phải: mất khỏi gương | ≈ 1 làn | Ảnh gương phải (camera thật đặt ở gương, lật trái–phải): xe máy chạy lên từ phía sau rồi trượt ra khỏi mép gương khi tới sát cửa → "✗ mất khỏi gương" |
| 6 | 44–53 s | Vùng 3/4 · Sau đuôi xe / Không thấy gương – không được thấy | 0 | Mắt người lái phía sau rơ moóc, nhích sang trái tới khi thấy gương trái |
| 7 | 53–63 s | Rẽ phải · Xe tải rẽ phải / Bánh rơ moóc cắt vào trong | ≈ 3,6 m (nối bằng đường dẫn tới thước đo) | Hai khung nhìn từ trên (✗ chờ bên phải / ✓ chờ phía sau, lệch trái, có vòng xanh), xe chạy nhanh ×2; 54,2 s có tiếng xì phanh hơi; lúc xe chạm tới, người ✗ thành bóng đỏ kèm vòng đỏ (không có lưới xuyên nhau); khung giữ 57,0–59,8 s |
| 8 | 63–68,8 s | Vượt trái, dứt khoát / Thấy cả đầu xe trong gương mới vào | ≈ 2× (quãng dừng: xe tải / xe con) | Camera bám theo xe máy vượt bên trái, có ô gương xe máy |
| – | 68,8–73 s | Thẻ kết: "Không thấy gương tài xế – tài xế không thấy bạn." và 3 dòng ✓ | – | ghi chú "Vùng mù: minh hoạ, số đo ≈" |

## Dựng 3D (để dùng lại)
- **Nạp Three.js**: `three` r170 (chỉ có bản ES module) trong `node_modules`. Dùng `<script type="importmap">` ánh xạ `"three"` → `./node_modules/three/build/three.module.min.js`. Phải chép `node_modules` thật vào thư mục, vì symlink không tải được khi render.
- **Canvas**: `<canvas id="gl" class="clip" width=1080 height=1920 data-start=0 data-duration=73>` ở track 0, `<svg id="stage">` phủ lên ở track 1. Khởi tạo bằng `WebGLRenderer({canvas, antialias:true, preserveDrawingBuffer:true})` và `setPixelRatio(1)`. Khi render, trình duyệt headless chạy WebGL2 qua SwiftShader (dựng hình bằng phần mềm).
- **Hai script**: script thường giữ `render(t)` của lớp SVG và đăng ký timeline gsap tạm dừng `window.__timelines.main`, với `onUpdate: () => render(clock.t)`. `render` vẽ SVG xong thì gọi `window.GLR(t)`. Script module dựng cảnh 3D rồi gán `window.GLR`. Mọi thứ chỉ phụ thuộc vào t: không `Math.random` (dùng `prng` có seed trong models.js), không mạng.
- **`dm-time.js`**: đồng hồ thuần dùng chung cho lớp SVG, lớp GL, `tools/audio.mjs` và `tools/layoutcheck.mjs`. Gồm mốc cảnh, quỹ đạo xe và người, camera dạng `{pos, tgt, up, fov, vp}`. `DM.project()` dùng cùng phép phối cảnh với `lookAt` của Three, nên đường dẫn nhãn SVG chạm đúng điểm 3D.
- **`models.js`**: hàm dựng người (khớp con nhộng, IK hai đoạn, mũ có kính), xe máy, đầu kéo (đủ gương II/IV/V/VI, bậc lên, bình dầu, mâm kéo, bánh đôi), rơ moóc (vách container sóng bằng bump map vẽ bằng canvas), ngã tư, và `makeEnv()` (PMREM từ bầu trời gradient; thiếu nó thì crôm đen sì).
- **Bóng xuyên thấu** (`ghostPass` trong index.html): vẽ lại một nhóm vật thể sau khung chính, trong một Scene phụ: xoá depth, prepass chỉ ghi depth (`colorWrite:false`), rồi một lớp màu trong suốt `depthFunc: LessEqual`, nên bóng đều màu và tự che đúng. Dùng cho người bị che (cảnh 2, 4) và bóng đỏ khi va chạm (cảnh 7).
- **Nhiều khung nhìn**: `setViewport` và `setScissor`, gốc toạ độ ở góc dưới trái (`y = 1920 − vy − h`). Ô gương vẽ vào `WebGLRenderTarget` (HalfFloat, 4 mẫu) rồi dán lên quad ortho với UV lật, giữ tone mapping trên quad để màu khớp.
- **Nhẹ cho SwiftShader**: một đèn đổ bóng, shadow map 2048, `shadowMap.autoUpdate = false` và đặt `needsUpdate` mỗi khung, mặt trời bám theo vật chính. Render 73 s mất ≈ 38 phút (4 worker cũng không nhanh hơn 2, vì SwiftShader là nút thắt). Lệnh render chạy nền cần timeout dài hơn 30 phút. Cảnh có camera đứng yên phải có chuyển động chậm (quay đầu, nhích, zoom), nếu không stillcheck báo đơ.
- **layoutcheck**: ngoài hộp chữ, còn phát marker `<!--F:id-->` tại góc hộp chiếu của người lái, nên vật chính trong 3D cũng được kiểm tra vùng an toàn.
- **Âm thanh**: chạy `node tools/audio.mjs` → `audio-raw.wav`, rồi `ffmpeg -y -i audio-raw.wav -af "volume=0.4dB,alimiter=limit=0.89:level=false" audio.wav`. Gồm nhạc La thứ 84 BPM, tiếng máy diesel (hài của 32,5 Hz), tiếng máy xe máy theo tốc độ, tích xi-nhan, xì phanh hơi ≤ 0,75 s, tiếng "ping" cho từng vùng, hợp âm kết.

## Chỗ sơ đồ / chưa chắc
- Hình học cabin (mắt tài xế ≈ 2,4 m, vị trí gương) là ước lượng, nên vùng mù ghi "≈" và "minh hoạ". Không ghi số mét cho vùng sau. Trường nhìn gương theo R46 không được mô phỏng đủ.
- Vùng 4 (sau gương trái) chỉ xuất hiện ở cảnh tổng quan, không có cảnh riêng.
- Rẽ phải: quỹ đạo dùng mô phỏng tractrix (bán kính bánh trước 11,5 m), cho độ cắt góc 3,66 m và góc gập lớn nhất 37°, khớp research ≈ 3,6 m / 36°. Xe chạy ≈ 16 km/h, chiếu nhanh ×2. Người chờ sai chỗ né lên vỉa hè (minh hoạ, không có va chạm).
- Cảnh 5 dựa vào việc gương cầu lồi làm người nhỏ đi. Video không nói luật VN bắt buộc loại gương nào.
- Kiểm tra: `npx hyperframes@0.10.9 check` (0 lỗi), `node tools/layoutcheck.mjs 0.05` (PASS), render `renders/final.mp4`, `python3 ../../channel/stillcheck.py renders/final.mp4`, ebur128 và silencedetect.
