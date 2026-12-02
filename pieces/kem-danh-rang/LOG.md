# LOG — kem đánh răng có sọc (2026-11-30, lịch chạy tự động)

- Chủ đề: "Vì sao kem đánh răng có sọc?" (đồ gia dụng; tập trước "lá cây đổi màu" là thiên nhiên). Style **isometric** (nét mảnh xám trên nền trắng) + đúng 2 màu sọc (đỏ = kem sọc đỏ, xanh = kem sọc xanh). F5 fixed-hero journey: hero = MỘT ống kem có mắt, qua 3 màn: A kệ nhà tắm (hook, reveal, end) · B nhà máy (fill → nozzle → slices → seal, liền mạch) · C phòng thí nghiệm dòng chảy (myth → thick → plug, liền mạch). Morph chỉ ở 7,0 s và 30,0 s; SLAM 45,75 s (lab → kệ, ống giữ nguyên chỗ); hoà tan 0,3 s vào "end" (nhảy thời gian).
- Nghiên cứu (agent) → research.md (16 nguồn): ống hiện đại KHÔNG có vách ngăn/ống chèn (Colgate, AIP Inside Science 2021); ống dựng ngược nắp xuống, vòi chia ngăn rút dần lên, nhìn từ trên như miếng pizza (US 3,881,529); thiết kế 1955 của Marraffino (US 2,789,731) có ống chèn đục lỗ → hook nói "Hầu hết"; độ nhớt ~10–100 Pa·s ≈ 10⁴–10⁵ lần nước → "hàng chục nghìn lần"; ứng suất chảy → chảy dạng nút, chỉ lớp sát thành bị cắt trượt.
- Giọng: Tuan Khang, eleven_v3 qua API (tts-elevenlabs.mjs), 10 câu 701 ký tự + tạo lại "thick" và "reveal" (~130 ký tự) vì Whisper nghe "đặt/nhìn/ngước/cụm" và "thành sáng" (thay "sọc"). Bản mới Whisper nghe đúng. 57,75 s.
- 3 agent hoạt hình song song: sc-home (hook, reveal, end), sc-factory (fill, nozzle, slices, seal), sc-flow (myth, thick, plug). Quản lý: head (TUBE_H/TUBE_V, TUBE(t)), props (heroTube có x-ray, pasteRibbon, pizzaSlices, fillNozzle), bridges, score.
- Sửa của quản lý: đường nạp kem bắt đầu nhanh (ease-out) để vòi rút lên đúng lúc "rút dần lên"; stillcheck ban đầu FAIL 5 đoạn (nét mảnh trên nền trắng gần như không đổi ở 27×48) → camera thở mạnh hơn (hook kéo ra từ z 1,14; fill đẩy vào 13%; reveal/end trôi ngang), thêm dòng "Sọc từ đâu ra?" dưới kệ ở hook; bỏ gạch trang trí trên phụ đề.

## Review độc lập (6b) — agent mới, không đọc code, chỉ contact sheet + lời
| # | mức | lỗi | cách sửa | re-review |
|---|---|---|---|---|
| 1 | MUST | 43,5 s: khối kem trượt về phía nắp khi nắp vẫn đóng | nắp trượt ra 40,9–41,4 s, vòi mở suốt cú ép mạnh | FIXED |
| 2 | MUST | 45,5 s: nhãn "chỉ lớp sát thành ống trượt" mâu thuẫn "trượt cả khối"; lớp cắt trượt không thấy | đổi "chỉ lớp mỏng sát thành / bị cắt trượt" + dải xám rõ dọc hai thành với mũi tên ngắn, lõi giữ 5 mũi tên dài bằng nhau | FIXED |
| 3 | MUST | 37,5–39,5 s: "đặc gấp ~10 000 lần nước" dính dưới cột "nước" → đọc thành nước đặc | dòng riêng "kem đặc gấp ~10 000 lần nước" dưới cả hai cột | FIXED |
| 4 | MUST | số cảnh lẫn "1 —", "02", "9 —" | thống nhất 01…10 | FIXED |
| — | NICE (đã sửa) | "vách ngăn?" bị X che; nhãn màu mờ; bong bóng suy nghĩ nhỏ; mũi tên lực mảnh; nhãn ribbon dưới UI + leader cắt lông bàn chải; "lần bóp cuối" chưa rõ; mất liên kết x-ray ở cú cắt; gạch lạ trên phụ đề | gạch ngang + ✕; nhãn 54px; bong bóng ×1,4; mũi tên dày; thẻ chú giải màu; ống dẹt + cuộn thêm; chớp x-ray 0,4 s sau SLAM; bỏ gạch | FIXED |
| — | NICE (để lại) | thẻ chú giải đỏ/trắng/xanh xếp trên→dưới ngược với ribbon trên bàn chải (xanh trên); ✕ sát nhãn "đỏ" ở 5 s; mũi tên "chưa đủ" dài bằng mũi tên ép mạnh ở 42,5 s; mũi tên lực hơi lơ lửng trên tấm đẩy; ô "3 ngăn" vẽ phẳng còn "pizza" là hình quạt | — | NOT FIXED |

## Số đo (renders/share.mp4, 57,75 s)
| kiểm tra | kết quả |
|---|---|
| cuts on grid | PASS (7 cut, gồm SLAM 45,75 s) |
| morphs | PASS (2 morph: 7,0 s, 30,0 s) |
| narration | PASS (158 chữ, ≤ 5 chữ/s) |
| STORY ARC | 5/6 — FAIL "silence ≤ peak −15 dB" là chủ ý (5d) |
| TEXT | PASS (0 cắt/chồng, 0 dưới UI) |
| dead beats | PASS |
| stillcheck | PASS (0 đoạn đơ > 1,5 s, bỏ qua nhịp lặng 45,0–45,75) |
| motioncheck | PASS mọi era (agent tự đo) |
| loudest 100 ms | 47,1 s, trong act payoff 45,75–48 s |
| loudness | −14,1 LUFS, true peak −2,3 dBFS |
| bước RMS quanh cú cắt | ≈ +10 dB (−30 → −20 dB) tại 45,75 s |
| deterministic | true |

- Shot yếu nhất: "thick" (35,5–40 s) — thẻ so sánh giọt nước / cục kem khá nhỏ trên điện thoại; và nhãn ✕ "vách ngăn?" hơi chật ở 5 s.
- Chưa kiểm chứng: không nghe được bằng tai (chỉ LUFS/RMS/Whisper).
