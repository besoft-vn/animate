# LOG — đèn LED (2026-12-06, lịch chạy tự động)

- Chủ đề: "Bóng đèn LED phát sáng thế nào?" (công nghệ; tập trước "Máy giặt" là đồ gia dụng). Style **pixel** 270×480, PAL16. F5 fixed-hero journey, 4 màn: A phòng (hook, old | payoff, end) · B mặt cắt chip (chip, push) · C bậc năng lượng (drop, photon, color) · D LED trắng (white). Morph 3 lần (12 · 26,25 · 43,75 s, trên hero), SLAM 51,75 s về phòng (9 W = 60 W), payoff→end nối tiếp.
- Màu = nghĩa: cam hero · lime electron (−) · vòng trắng rỗng = lỗ trống (+) · slate lớp N · tím lớp P · sky ánh sáng xanh/phô-tôn · vàng bột huỳnh quang + ánh sáng vàng · trắng ánh sáng trắng · đỏ ánh sáng đỏ · hồng = nhiệt thải.
- Nghiên cứu (agent) → research.md: DOE SSL, ENERGY STAR (90% nhiệt), FTC (9 W LED ≈ 800 lm ≈ 60 W sợi đốt), Nobel 2014 (LED xanh hiệu suất cao), band gap ~2 eV đỏ / ~3 eV xanh, LED trắng = chip InGaN xanh + YAG:Ce vàng.
- Giọng: Tuan Khang, eleven_v3 qua API (tts-elevenlabs.mjs), 10 câu 734 ký tự, không phải tạo lại. Whisper: "huỳnh quang" nghe "hình quang", "nhảy bậc" nghe "nhảy bật" (nhầm thường gặp của Whisper, chưa nghe bằng tai). 66 s.
- 3 agent hoạt hình song song: sc-room (hook, old, payoff, end), sc-chip (chip, push, white), sc-step (drop, photon, color). Quản lý: head, props (bulbOld/bulbLED, chipSection, energyStep, electron/hole/photon/heatWaves, viText…), bridges, score.
- Lần export 1: stillcheck FAIL 2 đoạn đơ (28,2–30,0 · 44,5–46,2) → nhãn chạy theo electron + vòng sóng khi hợp nhất; hero đi tới soi cốc LED, vòm vẽ dần.

## Review độc lập (6b) — agent mới, không đọc code, chỉ contact sheet + lời
| # | mức | lỗi | cách sửa | re-review |
|---|---|---|---|---|
| 1 | MUST | 32–37 s: phô-tôn vụt khỏi khung < 1 s, nhãn "phô-tôn" chỉ vào chỗ trống | phô-tôn to gấp ~2 (props), bay chậm 50 px/s, mỗi lần rơi phát một; nhãn bám phô-tôn bằng đường dẫn | FIXED |
| 2 | MUST | 39–43 s: bậc cao không thấy phô-tôn xanh, phô-tôn đỏ là chấm ở mép (giống vệt nhiệt hồng) | mỗi lần rơi phát phô-tôn rõ: xanh (bậc cao), đỏ (bậc thấp), phô-tôn xanh còn bay khi đỏ xuất hiện để so | FIXED |
| 3 | MUST | bóng sợi đốt tô xanh trời (= ánh sáng xanh) | kính bóng sợi đốt màu vàng ấm, tia vàng | FIXED |
| 4 | MUST | lỗ trống trông như đĩa đen đặc, "+" 1 px | vòng trắng rỗng 2 px, dấu "+" 5 px | FIXED |
| — | NICE (đã sửa) | hạt chưa di chuyển 21–24 s; mũi tên mảnh ngoài chip; nhãn gõ dở ("đ", "1"); cả bậc dưới loé xanh; bóng cũ bay đè tag ở 58 s; khung phóng to cuối không có phô-tôn; nhãn trục xám nhỏ | trôi ngay khi cắm pin; mũi tên dày trong lớp N/P; gõ ≤ 0,3 s; loé chỉ ở điểm rơi; bóng cũ trượt ra trái; phô-tôn xanh bay ra mỗi lần rơi (thấy ở 61,5 s); nhãn trục màu ice cỡ 14 | FIXED (phô-tôn cuối do quản lý kiểm lại — reviewer lấy mẫu trượt) |
| — | NICE (để lại) | cảnh "chip ~1 mm" hơi trống; không có liên kết hình giữa chip và sơ đồ bậc; "nhảy bậc" gợi đi lên (hình vẽ đúng là rơi); hero nhỏ (r 9 px) | — | NOT FIXED |

## Số đo (renders/share.mp4, 66 s)
| kiểm tra | kết quả |
|---|---|
| cuts on grid | PASS (6, gồm SLAM 51,75 s) |
| morphs | PASS (3: 12 · 26,25 · 43,75 s) |
| narration | PASS (160 chữ, ≤ 5 chữ/s) |
| STORY ARC | 5/6 — FAIL "silence ≤ peak −15 dB" là chủ ý (5d) |
| TEXT | PASS (0 cắt/chồng, 0 dưới UI) |
| dead beats | PASS |
| stillcheck | PASS (0 đoạn đơ > 1,5 s, bỏ qua nhịp lặng 50,75–51,75) |
| motioncheck | PASS mọi era (agent tự đo) |
| loudest 100 ms | 53,2 s, trong act payoff 51,75–54 s |
| loudness | −14,1 LUFS, true peak −2,1 dBFS |
| deterministic | true |

- Shot yếu nhất: "drop" (26–32 s) — sơ đồ bậc năng lượng trừu tượng, chuyển từ mặt cắt chip sang không có liên kết hình; và hero nhỏ trong mọi cảnh.
- Chưa kiểm chứng: không nghe được bằng tai (chỉ LUFS/Whisper).
- ElevenLabs: phiên này 734 ký tự; tài khoản 9 557 / 39 717 ký tự tháng này.
- Drive: đã lưu "2026-12-06 — Bóng đèn LED phát sáng thế nào.mp4".
