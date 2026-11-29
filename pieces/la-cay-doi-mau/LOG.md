# LOG — lá cây đổi màu (2026-11-29, lịch chạy tự động)

- Chủ đề: "Vì sao lá cây đổi màu vào mùa thu?" (thiên nhiên; tập trước "Mã QR" là công nghệ). Style **cut-paper**. F5 fixed-hero journey: hero = MỘT chiếc lá có mặt, làm từ 3 lớp giấy (tấm nền vàng cam ca-rô-tê-nô-ít · ô đỏ an-tô-xi-a-nin · ô xanh diệp lục giữa các gân). Cú lật: màu vàng không mới — nó nằm sẵn dưới diệp lục cả mùa hè; SLAM (35,5 s) khi diệp lục tan hết → vàng cam hiện ra; đỏ là mới làm; kết: cùng cành như mở đầu, tầng rời bịt cuống, lá đỏ rơi xuống cỏ, chồi chờ xuân.
- Nghiên cứu (agent) → research.md. Chỉnh kịch bản theo nghiên cứu: kích hoạt chính là ngày ngắn (Keskitalo 2005), nên lời là "ngày ngắn lại, đêm dài ra"; tầng rời bịt cuống ở GIAI ĐOẠN CUỐI (không phải bước đầu "cắt dòng chảy"); "phân giải diệp lục, thu hồi chất đạm" (không "hút diệp lục về"); bỏ magie; tỉ lệ diệp lục : carotenoid ≈ 4 : 1 ghi "≈"; đỏ chỉ ở một số loài ("những cây như phong").
- Giọng: Tuan Khang, eleven_v3 qua API (tts-elevenlabs.mjs), 10 câu 714 ký tự + tạo lại "drain" và "end" (≈150 ký tự) vì Whisper nghe "đàm/Cần", "trời non". Take "drain" mới có 5,5 s lặng cuối (do "...") → cắt bằng ffmpeg (fade 0,2 s). Whisper vẫn nghe "dịp lục" cho "diệp lục" (lỗi nhận dạng quen thuộc) và "tầng rơi" cho "tầng rời" — chấp nhận. 60,0 s.
- 3 agent hoạt hình song song: sc-light (hook, green, hidden), sc-season (renew, signal, drain, reveal), sc-red (red, weather, end). Quản lý: head, props (heroLeaf 3 lớp, branchWorld, cast), bridges, score.

## Review độc lập (6b) — agent mới, không đọc code, chỉ contact sheet + lời
| # | mức | lỗi | cách sửa | re-review |
|---|---|---|---|---|
| 1 | MUST | 11,5–13 s: mũi tên ánh sáng xanh lục đi thẳng từ mặt trời qua đỉnh lá tới mắt → như ánh sáng xuyên qua lá, không phải "hắt lại" | đỏ/lam/lục cùng tới mặt lá; trên "hắt lại" một mũi tên lục MỚI rời đúng điểm đó đi lên mắt (hình chữ V), mắt dời lên [868, 440] | FIXED |
| 2 | MUST | 57–60 s: lá rơi nằm vắt ngang cành | lá rơi thẳng rồi trôi sang phải, nằm phẳng trên cỏ bên phải đầu cành [765, 1202], không chồng lên cành | FIXED |
| — | NICE (đã sửa) | mũi tên lam dừng ở mép lá; gói đạm không thấy đi xuống cuống, chồng đống ở mép trái; "× làm mới" bị cắt + vệt xám thừa; đường → đỏ chưa rõ; bông tuyết nhỏ, tag "băng giá" bị cắt; mũi tên "chồi xuân" thoáng chỉ vào lá đang rơi | mũi tên lam vào hẳn phiến lá; gói đi men mép lá, xuống cuống ≥ 0,6 s, chui vào vỏ cành ở x≈120; đổi tag sạch; khối đường đổi màu thành đỏ đúng chỗ ô đỏ mọc + tag "đường → đỏ"; bông tuyết r 72 + tag đủ; tag "chồi xuân" dời sang trái, mũi tên từ trái | FIXED |
| — | NICE (để lại) | vòng xanh chỗ ánh sáng lục chạm lá (10,5 s) có thể đọc thoáng là "bị hút"; nhãn số cảnh hơi nhỏ trên điện thoại | — | NOT FIXED |

## Số đo (renders/share.mp4, 60,0 s)
| kiểm tra | kết quả |
|---|---|
| cuts on grid | PASS (1 cut, 35,5 s) |
| morphs | PASS (8 cầu nối trên lưới 8th) |
| narration | PASS (167 chữ, ≤ 5 chữ/s) |
| STORY ARC | 5/6 — FAIL "silence ≤ peak −15 dB" là chủ ý (5d) |
| TEXT | PASS (0 cắt/chồng, 0 dưới UI) |
| dead beats | PASS |
| stillcheck | PASS (0 đoạn đơ > 1,5 s, bỏ qua nhịp lặng 34,75–35,5) |
| motioncheck | PASS mọi era (agent tự đo) |
| loudest 100 ms | 36,0 s, trong act payoff 35,5–37,75 s |
| loudness | −14,3 LUFS, true peak −2,3 dBFS |
| bước RMS quanh cú cắt | ≈ +8,5 dB (−31 → −23 dB) tại 35,5 s |

- Shot yếu nhất: "renew" (18–23,75 s) — ô diệp lục "hỏng" (giấy xám nhạt + vết nứt) khá kín đáo ở cỡ điện thoại; ý "làm mới liên tục" dựa nhiều vào vòng mũi tên.
- Chưa kiểm chứng: không nghe được bằng tai (chỉ LUFS/Whisper).
- Drive: đã lưu (My Drive / Vạn vật vận hành như thế nào — Video). rclone vẫn cảnh báo client_id dùng chung sắp bị khai tử.
