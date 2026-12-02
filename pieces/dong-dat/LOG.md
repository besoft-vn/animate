# LOG — động đất (2026-12-02, lịch chạy tự động)

- Chủ đề: "Động đất xảy ra như thế nào?" (thiên nhiên; tập trước "pin điện thoại" là công nghệ). Style **sketchbook** (đúng gợi ý). F2 chronology trên 4 màn: A mặt đất cắt ngang (hook, end) · B quả địa cầu với các mảng (plates) · C đứt gãy nhìn từ trên với hàng rào Reid (lock → bend → years liền mạch; SLAM 30,0 s vào payoff: hàng rào bật thẳng nhưng LỆCH ở đứt gãy) · D mặt cắt đứng (chấn tiêu/chấn tâm → sóng P, S → sóng bề mặt, liền mạch). 4 morph (7 / 13,25 / 37,25 / 56 s) + SLAM.
- Màu = một nghĩa: đất nung = hero · nâu nhạt = mảng/khối trái · xanh xám = mảng/khối phải · đỏ cam = lớp đá nóng (manti) · vàng = năng lượng tích/giải phóng · xanh dương = sóng P · tím = sóng S · xanh lá = sóng bề mặt.
- Nghiên cứu (agent) → research.md (USGS FAQ tốc độ mảng "cỡ móng tay mọc", NOAA ~1,5 cm/năm, Reid 1910 / USGS elastic rebound, Britannica + BGS tốc độ P/S, USGS "sóng bề mặt có lẽ gây phần lớn thiệt hại" → câu thoại nói "thường"). Sửa thuật ngữ theo nghiên cứu: **chấn tiêu** = điểm vỡ dưới sâu, **chấn tâm** = điểm trên mặt đất (tránh "tâm chấn" vì báo chí dùng lẫn).
- Giọng: Tuan Khang, eleven_v3 qua API (tts-elevenlabs.mjs), 10 câu 730 ký tự + tạo lại "payoff" một lần (~80 ký tự; Whisper nghe "bậc về" → bản 2 nghe "bật về"). "sóng Pê / sóng Ét" viết theo âm để TTS đọc đúng, Whisper nghe "sóng P / sóng S". Tài khoản sau lần chạy: 8.059 / 39.717 ký tự.
- 3 agent hoạt hình song song: sc-land (hook, plates, end), sc-fault (lock, bend, years, payoff), sc-waves (focus, waves, surface). Quản lý: head, props (landBlock, globe, faultField + fenceY theo đàn hồi Reid, section, burst, waveRing, house, hero), bridges, score.
- Sửa của quản lý: dấu fenceY ngược (khối trái phải đi LÊN, y màn hình hướng xuống) — sửa trước khi giao, kiểm bằng still; đường đứt gãy trong mặt cắt đi qua đúng chấn tiêu; stillcheck báo đơ 38,5–40,2 s → thêm vết nứt lan dọc đứt gãy từ chấn tiêu + quầng năng lượng vàng thở (thước đo 27×48 px không thấy nét mảnh).

## Review độc lập (6b) — agent mới, không đọc code, chỉ contact sheet + lời (+ still tự render)
| # | mức | lỗi | cách sửa | trạng thái |
|---|---|---|---|---|
| 1 | MUST | 49–51 s: sóng P và S không bao giờ cùng khung → "P đến trước, S theo sau" không được thể hiện; nhãn "P nhanh nhất" trên nền trống | P và S cùng phát từ chấn tiêu lúc 46,4 s, P 210 px/s, S 120 px/s (≈ 6 : 3,5 km/s), P luôn ở ngoài S; nhãn P tắt lúc ~49,8 s | FIXED (re-review PASS) |
| 4 | NICE | hero không phản ứng khi P/S đi qua | tự theo thời điểm sóng tới: giật lúc P tới ~48,8 s, lắc lúc S tới ~50,7 s | FIXED |
| 5 | NICE | vành sóng S lượn quá mạnh | wob 1 → 0,45 | FIXED |
| 8 | NICE | phụ đề nói "sóng S theo sau" trước khi có vành S | hệ quả của #1 | FIXED |
| 9 | NICE | mũi tên ↓ khối phải sát vùng UI phải | dời trái 50 px | FIXED |
| 2, 3, 6, 7 | NICE (để lại) | quả cầu gạch chéo tối trong morph 7 s/56 s; mũi tên → ở mặt cắt cạnh khung nhìn-từ-trên ↑/↓; nhãn "bật về" trùng tag; quả địa cầu có xanh hai bên mảng nâu | — | NOT FIXED |
| — | NICE (để lại) | 48,6–49,5 s vành tím chạy qua nhãn P/S | — | NOT FIXED |

## Số đo (renders/share.mp4, 65,25 s)
| kiểm tra | kết quả |
|---|---|
| cuts on grid | PASS (5, gồm SLAM 30,0 s) |
| morphs | PASS (4: 7 / 13,25 / 37,25 / 56 s) |
| narration | PASS (162 chữ, ≤ 5 chữ/s) |
| STORY ARC | 5/6 — FAIL "silence ≤ peak −15 dB" là chủ ý (5d) |
| TEXT | PASS (0 cắt/chồng, 0 dưới UI) |
| dead beats | PASS |
| stillcheck | PASS (0 đoạn đơ > 1,5 s, bỏ qua nhịp lặng 29,25–30,0) |
| motioncheck | PASS mọi era |
| loudest 100 ms | 30,5 s, trong act payoff 30–32,25 s |
| loudness | −14,1 LUFS, true peak −1,8 dBFS |
| bước RMS quanh cú cắt | −26,3 → −19,3 dB tại 30,0 s (+7 dB) |

- Shot yếu nhất: payoff (30–37 s) — hình đã lệch xong ngay khung đầu, ~2,8 s trước khi lời nói "trượt"; bóng mờ hàng rào cong ("bật về") mảnh trên điện thoại. Thứ hai: morph 7 s / 56 s đi qua một quả cầu gạch chéo tối.
- Video dài 65,25 s (dài hơn mục tiêu 45–60 s).
- Chưa kiểm chứng: không nghe được bằng tai (chỉ LUFS/RMS/Whisper). tile.mjs deterministic không chạy lần này.
- Drive: đã tải (rclone cảnh báo client_id dùng chung sắp bị khai tử trong 2026).
