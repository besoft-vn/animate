# LOG — GPS biết bạn đang ở đâu? (2026-12-04, lịch chạy tự động)

- Chủ đề: "GPS biết bạn đang ở đâu?" (công nghệ; tập trước là cơ thể — nấc cụt). Style math (manim), F5 fixed-hero journey (hero = sinh vật pi), 4 morph (→sats 6,75 / →clock 11,25 / →travel 18,5 / →end 51,25), một SƠ ĐỒ liên tục travel→dist→sphere→three→err (nối tiếp, không bridge — 5e), 1 SLAM ở 44,5 s ("vệ tinh thứ tư"). 58,0 s.
- Nghiên cứu (agent) → research.md: vệ tinh GPS là "one-way beacons" (gps.gov); hơn 30 vệ tinh (31–32, nguồn lệch), cao ≈ 20 200 km; đồng hồ nguyên tử; thời gian bay ≈ 0,067–0,086 s → "chừng bảy phần trăm giây"; 1 µs ≈ 300 m (USDA FS); cần ≥ 4 vệ tinh vì 4 ẩn (x, y, z, sai số đồng hồ máy thu) — NOAA/Britannica; smartphone ≈ 4,9 m khi trời thoáng.
- Giọng: Tuan Khang, eleven_v3 qua API (tts-elevenlabs.mjs), 10 câu 726 ký tự + tạo lại câu "err" một lần (Whisper nghe "lệch" thành "lật" ở cả hai take — giới hạn thanh điệu của Whisper, giữ take mới). Whisper nghe 150/168 chữ.
- 3 agent hoạt hình song song: sc-sky (hook, sats, clock, end), sc-geo (travel, dist, sphere, three), sc-fix (err, four). Tất cả motioncheck PASS trước khi báo xong.
- Quản lý sửa sau review tự động: đoạn đơ 13,0–14,8 s (clock) → sóng phát liên tục từ đầu cảnh + vệ tinh nhấp nhô rõ hơn; công thức ở dist chạm vùng UI phải → dời trái 35 px; nền mặt đất bị cắt ngang ở y 1500 → tràn hết khung.

## Review độc lập (6b) — agent mới, không đọc code, chỉ contact sheet + lời
| # | mức | góp ý | xử lý |
|---|---|---|---|
| 1 | MUST | 15–17 s thẻ "giờ phát / tôi ở" đè lên hero | thu hẹp thẻ, dời trái, chữ 50 px — FIXED |
| 2 | MUST | 43–48 s kính lúp chạm tấm pin vệ tinh 3 | dời kính lúp xuống-trái (615, 800), r 105 — FIXED |
| 3 | MUST | 41–48 s cung đỏ/teal chạm đầu hero | rút ngắn cung (0,5 → 0,35 rad) sau 38,9 s — FIXED |
| 4 | MUST | 9–10 s không thấy "≈ 20 200 km" | nhãn hiện sớm hơn (ngay "Đất") — FIXED |
| 5 | NICE | 5 s nét chữ "chỉ nghe" đang viết dở | để lại (đang Write đúng chữ "chỉ") |
| 6 | NICE | 7 s / 11 s khung morph trống | để lại (cầu nối morph 1 s) |
| 7 | NICE | "hơn 30 vệ tinh" lặp ở tag và nhãn | đổi tag thành "bay quanh Trái Đất" — FIXED |
| 8 | NICE | xung tín hiệu lặp lại khi Δt đã 0,07 | để lại (vệ tinh phát liên tục) |
| 9 | NICE | tag "ba mặt cầu" sớm | đổi "thêm mặt cầu" — FIXED |
| 10 | NICE | chấm trắng trong kính lúp không rõ nghĩa | đổi sang vàng cam (= vị trí của bạn) — FIXED |
| 11 | NICE | chữ đỏ lặp tag | đổi tag err thành "đồng hồ lệch..." — FIXED |
| 12–14 | NICE | thanh "sửa giờ" khó hiểu; "≈ 5 m" không đọc; nửa dưới khung trống | để lại |

## Số đo (renders/share.mp4)
| kiểm tra | kết quả |
|---|---|
| cuts on grid | PASS (4 nối tiếp 23,5 / 28,5 / 33,75 / 38,25 + SLAM 44,5) |
| morphs | PASS (4 cầu nối trên lưới 8th) |
| narration | PASS (168 chữ, ≤ 5 chữ/s) |
| STORY ARC | 5/6 — FAIL "silence ≤ peak −15 dB" là chủ ý (5d) |
| TEXT | PASS (0 cắt/chồng, 0 dưới UI) |
| dead beats | PASS |
| stillcheck | PASS (0 đoạn đơ > 1,5 s, bỏ qua nhịp lặng 43,5–44,5) |
| loudest 100 ms | 44,8 s, trong act payoff 44,5–46,75 s |
| loudness | −14,1 LUFS, true peak −2,2 dBFS; nhịp lặng → SLAM ≈ +9 dB / 0,2 s (≤ 12) |

- Shot yếu nhất: err/four — tam giác hở thật nhỏ trên khung chính (đọc chủ yếu qua kính lúp), thanh "sửa giờ" trừu tượng; khung có ~13 vật thể.
- Đơn giản hoá: sơ đồ 2-D (vòng tròn = lát cắt mặt cầu); "vệ tinh thứ tư giải sai số đồng hồ" (thực tế cả 4 phép đo được giải chung).
- Chưa kiểm chứng: không nghe được bằng tai (chỉ đo LUFS và Whisper).
