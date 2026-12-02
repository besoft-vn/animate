# LOG — pin điện thoại (2026-12-01, lịch chạy tự động)

- Chủ đề: "Pin điện thoại lưu điện ra sao?" (công nghệ; tập trước "kem đánh răng" là đồ gia dụng). Style **crosshatch** (đúng gợi ý). F5 fixed-hero journey (hero = một ion liti có mắt), 3 màn: A điện thoại (hook, end) · B mặt cắt pin (inside → charge → park → uphill → discharge → detour liền mạch; wear) · C điện thoại x-quang với vòng electron (payoff). 3 morph (4,25 / 41,5 / 47,75 s) + SLAM 36,75 s.
- Màu = một nghĩa: đất nung = ion liti · xanh dương = electron · vàng = năng lượng/ánh sáng · đỏ = ✕ bị chặn · xanh xám = cực dương · xám than chì = cực âm.
- Nghiên cứu (agent) → research.md (Nobel 2019, Battery University BU-204/205/808, LG Energy Solution, NASA NTRS, Apple, Peled & Menkin 2017). Sửa góc hook theo nghiên cứu: lúc sạc electron CŨNG đi vòng qua dây (không chỉ lúc xả) → câu "charge" nói cả hai; không ghi "dòng điện" lên dòng electron; "mỏng hơn sợi tóc" (màng < 30 µm, NASA).
- Giọng: Tuan Khang, eleven_v3 qua API (tts-elevenlabs.mjs): 10 câu 647 ký tự + tạo lại uphill/charge/end (~218 ký tự) vì Whisper nghe "Dùn yêu" (Dồn ion), "mảng năng" (màng ngăn), "bẩn chứa" (bình chứa). Bản mới nghe đúng/gần đúng. Tài khoản sau lần chạy: 7.738 / 39.717 ký tự đã dùng.
- 3 agent hoạt hình song song: sc-phone (hook, payoff, end), sc-charge (inside, charge, park), sc-flow (uphill, discharge, detour, wear). Quản lý: head, props (cell, ion, electron, wireDevice, phone, blockX, goArrow, label), bridges, score.
- Sửa của quản lý sau export 1: dấu "+/−" ở hai lá góp dòng lấn vùng UI → bỏ (nhãn đã ghi dương/âm); "cả máy" ở payoff và "con dốc" ở end lấn UI → tách dòng / giảm zoom camera cuối.

## Review độc lập (6b) — agent mới, không đọc code, chỉ contact sheet + lời (+ still tự render)
MUST-FIX: **không có** (hướng ion/electron khi sạc và xả, ✕ ở màng ngăn, vòng electron trong x-quang từ cực âm về cực dương, dốc đi lên về phía cực âm — đều đúng).
| # | mức | lỗi | cách sửa | trạng thái |
|---|---|---|---|---|
| 1 | NICE | 33 s: nhãn "electron" hiện "el" + khung trắng rộng hơn chữ | khung nở theo chữ | FIXED |
| 2 | NICE | 12 s: nhãn "ion liti" có đường dẫn kéo ngang cả pin theo ion | nhãn đứng yên, chỉ vào ion còn ở cực dương | FIXED |
| 3 | NICE | 43–47 s: thanh "dung lượng" giảm quá ít | giảm 25 %, phần mất tô xám | FIXED |
| 4 | NICE | 43–47 s: ion bị kẹt đổi hẳn sang xám, mất mã màu | giữ đất nung nhạt + vòng "lồng" xám | FIXED |
| 5 | NICE | 1–3 s, 51–54 s: bong bóng suy nghĩ chạm vùng UI phải | dời trái 25 px | FIXED |
| 6 | NICE | 38–41 s: electron chạy gần chữ "nuôi cả máy" | tách "nuôi / cả / máy" | FIXED (một phần) |
| — | NICE (để lại) | 25 s: "cực âm" trên thẻ dốc còn đang viết dở; 21–23 s nhãn "than chì / cực âm" chật ở góc dây | — | NOT FIXED |

## Số đo (renders/share.mp4, 55,0 s)
| kiểm tra | kết quả |
|---|---|
| cuts on grid | PASS (6, gồm SLAM 36,75 s) |
| morphs | PASS (3: 4,25 / 41,5 / 47,75 s) |
| narration | PASS (141 chữ, ≤ 5 chữ/s) |
| STORY ARC | 5/6 — FAIL "silence ≤ peak −15 dB" là chủ ý (5d) |
| TEXT | PASS (0 cắt/chồng, 0 dưới UI) |
| dead beats | PASS |
| stillcheck | PASS (0 đoạn đơ > 1,5 s, bỏ qua nhịp lặng 36,0–36,75) |
| motioncheck | PASS mọi era (agent tự đo) |
| loudest 100 ms | 37,3 s, trong act payoff 36,75–39 s |
| loudness | −14,1 LUFS, true peak −2,2 dBFS |
| bước RMS quanh cú cắt | −21,7 → −20,0 dB tại 36,75 s (+1,7 dB) |

- Shot yếu nhất: mặt cắt pin (9–36 s) khá nhiều chi tiết nhỏ trên điện thoại (nhãn 50 px nhưng sơ đồ rộng); lúc 12,5 s hai ion chồng nhau ở khe trên cùng khi ion sau "vượt" ion trước.
- Chưa kiểm chứng: không nghe được bằng tai (chỉ LUFS/RMS/Whisper). tile.mjs deterministic không chạy lại lần này.
- Drive: đã tải (rclone cảnh báo client_id dùng chung sắp bị khai tử trong 2026).
