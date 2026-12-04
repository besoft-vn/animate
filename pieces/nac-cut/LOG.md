# LOG — nấc cụt (2026-12-03, lịch chạy tự động)

- Chủ đề: "Vì sao ta nấc cụt?" (cơ thể; tập trước là thiên nhiên — động đất). Style cut-paper (khung gọn: grain nhẹ, không chấm), F5 fixed-hero journey (hero = cơ hoành màu coral), một sân khấu mổ cắt người nhìn nghiêng liên tục từ dome tới rate (không chuyển cảnh), 3 morph (→dome, →baby, →end), 1 SLAM ở 34,5 s ("thanh môn đóng sập: hức!"). 58,75 s.
- Nghiên cứu (agent) → research.md: tiếng "hức" = thanh môn/dây thanh đóng ~35 ms sau cơn co cơ hoành (Howes 2012, PMC3504071; ca X-quang động 2022: nắp thanh quản đứng yên); cung phản xạ phế vị/hoành → hành não (thân não) → dây thần kinh hoành; tác nhân: ăn no, đồ có ga (Mayo, NHS); 4–60 lần/phút; thai nhi nấc; giả thuyết dấu vết thở bằng mang (Straus 2003) — kịch bản nói "có giả thuyết".
- Giọng: Tuan Khang, eleven_v3 qua API (tts-elevenlabs.mjs), 10 câu, 748 ký tự, không phải tạo lại. Whisper nghe 152/170 chữ ("nấc" hay bị nghe thành "nứt/nước" — giới hạn của Whisper với thanh điệu, đã nghe các câu còn lại đúng).
- 3 agent hoạt hình song song: sc-people (hook, baby, end), sc-torso (dome, full, up, down), sc-hic (jolt, payoff, rate). Tất cả motioncheck PASS trước khi báo xong.
- Quản lý sửa sau review tự động: 4 nhãn chạm vùng UI phải ("hít vào", "dạ dày", "dây thần kinh", "hức!") → dời vào trong; nhịp lặng có nền dày hơn (bước nhảy RMS quanh SLAM 13,4 → 11,9 dB / 0,2 s).

## Review độc lập (6b) — agent mới, không đọc code, chỉ contact sheet + lời
MUST-FIX: không có (hướng khí vào, tín hiệu lên/xuống, cơ hoành dẹt khi co, thanh môn đúng chỗ, số liệu khớp, "giả thuyết" có nhãn).
| # | mức | góp ý | xử lý |
|---|---|---|---|
| 1 | NICE | 20,6–22 s thẻ "dây thần kinh" che đoạn dây ở cổ | để lại (thiếu chỗ trống bên phải thân) |
| 2 | NICE | "0,035 giây" nằm cạnh trán | dời xuống cạnh thanh môn + mũi tên chỉ vào nếp gấp — FIXED |
| 3 | NICE | nhãn "dây thanh" (hook) xa khung phóng to; thẻ "từ dạ dày?" bị gạch khó đọc | để lại |
| 4 | NICE | dạ dày trồi đè lên cơ hoành | hạ dạ dày 15 px — FIXED |
| 5 | NICE | "thân não" hiện trước vòng sáng | để lại |
| 6 | NICE | mũi tên khí ở khung chuyển tiếp 11,5 s | để lại (12,5 s đã đúng) |

## Số đo (renders/share.mp4)
| kiểm tra | kết quả |
|---|---|
| cuts on grid | PASS (6 nối tiếp + SLAM 34,5 s) |
| morphs | PASS (3 cầu nối trên lưới 8th: 6,75 / 44,5 / 51,5 s) |
| narration | PASS (170 chữ, ≤ 5 chữ/s) |
| STORY ARC | 5/6 — FAIL "silence ≤ peak −15 dB" là chủ ý (5d) |
| TEXT | PASS (0 cắt/chồng, 0 dưới UI) |
| dead beats | PASS |
| stillcheck | PASS (0 đoạn đơ > 1,5 s, bỏ qua nhịp lặng 33,7–34,5) |
| loudest 100 ms | 35,0 s, trong act payoff 34,5–36,75 s |
| loudness | −14,0 LUFS, true peak −2,2 dBFS; bước nhảy quanh SLAM 11,9 dB / 0,2 s |

- Shot yếu nhất: sân khấu mổ cắt người nhìn nghiêng (6,75–44,5 s) — giải phẫu rất đơn giản hoá (một lá phổi, dây thần kinh vẽ sơ đồ), thanh môn nhỏ trên điện thoại; nhiều nhãn ở các beat full/up.
- Chưa kiểm chứng: không nghe được bằng tai (chỉ đo LUFS và Whisper).
- Drive: đã lưu (My Drive / Vạn vật vận hành như thế nào — Video).
