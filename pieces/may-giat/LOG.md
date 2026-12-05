# LOG — máy giặt vắt khô (2026-12-05, lịch chạy tự động)

- Chủ đề: "Máy giặt vắt khô quần áo bằng cách nào?" (đồ gia dụng; tập trước "GPS" là công nghệ — bỏ qua "Bóng đèn LED" vì cũng là công nghệ/bán dẫn). Style **isometric** (nét mảnh xám, nền trắng) + 3 màu nghĩa: XANH = nước, CAM = quần áo (hero = chiếc khăn cam có mắt), ĐỎ = lực thành lồng đẩy quần áo vào tâm. F5 fixed-hero journey, 3 màn: A mặt trước máy (hook, end) · B mặt cắt (drain → spread → ramp → wall → force liền mạch; reveal) · C cận cảnh thành lồng (myth → truth liền mạch). Morph 3 lần (5,75 · 27,75 · 42,25 s, theo vành tròn), SLAM 36,75 s (cận cảnh → mặt cắt). Quy tắc quay: lồng quay THEO CHIỀU KIM ĐỒNG HỒ trên màn hình, giọt nước bay thẳng theo tiếp tuyến.
- Nghiên cứu (agent) → research.md: lực hướng tâm của thành lồng giữ quần áo, nước không bị giữ → đi thẳng theo tiếp tuyến qua lỗ lồng; "lực ly tâm" là lực ảo (Britannica); máy cửa trước 1000–1400 vòng/phút; 1200 vòng/phút, r ≈ 0,25 m → a = ω²r ≈ 400 g (đối chiếu Electrolux Professional 452 mm/1450 rpm/G 530); sau vắt còn ~52% nước so với khối lượng khô (1200 rpm) → "chỉ còn ẩm".
- Giọng: Tuan Khang, eleven_v3 qua API (tts-elevenlabs.mjs). 10 câu 580 ký tự + tạo lại "wall", "reveal", "end" (184 ký tự) vì Whisper nghe "Thanh Lông … quần á", "lỗ lòng/thông". Bản mới đúng; "ẩm" Whisper vẫn nghe "ấm" (nhầm hỏi/sắc thường gặp của Whisper — chưa nghe được bằng tai). Thêm khoảng nghỉ 0,65 s giữa câu → 48,25 s.
- 3 agent hoạt hình song song: sc-home (hook, end), sc-section (drain, spread, ramp, wall, force, reveal), sc-close (myth, truth). Quản lý: head (DRUM/TUB/DOOR/CU, DRUM_ANG lượng tử hoá để hero ở đáy lồng tại 9,25 s / 27,75 s / SLAM, RPM, WATER, PUMP, WET), props (heroTowel, washerSection, machineFront, waterDrop, clothBand, hand), bridges, score.
- Sửa của quản lý: vết ướt trên khăn đổi từ xanh (pha cam ra xám) sang cam sẫm; tâm "thở" camera dời lên y 520 để tag không đè nóc máy; thêm COL.redL.

## Review độc lập (6b) — agent mới, không đọc code, chỉ contact sheet + cặp khung chuyển động + lời
Đúng ngay từ đầu: chiều quay nhất quán (kể cả cặp khung 11,0/11,25 và cảnh 9), giọt nước đi theo tiếp tuyến đúng chiều, mũi tên đỏ hướng tâm và nằm trên quần áo, nhãn bơm xả/thùng ngoài/lồng giặt/lỗ lồng đúng chỗ, số 1200/400 khớp lời.

| # | mức | lỗi | cách sửa | re-review |
|---|---|---|---|---|
| 1 | MUST | 33 s: mũi tên ĐỎ trên giọt nước ~2 s chưa gạch → nói ngược "chẳng có gì giữ nước" | mũi tên trên giọt nước thành nét đứt XÁM (bóng ma), gạch chéo trong 0,5 s; nhãn "nước ở lỗ: không ai đẩy" | FIXED |
| 2 | MUST | 7–9 s: giọt nước trong ống xả có đuôi nhọn đọc như mũi tên ngược chiều | dòng chảy vẽ bằng chevron ">" xanh theo chiều thùng → bơm → ống | FIXED |
| 3 | MUST | 25 s: mũi tên "~400 lần" ngắn bằng "sức nặng" | mũi tên đỏ dài ra từ "mạnh", đủ dài trước "bốn trăm" | FIXED |
| 4 | MUST | 29–35 s: bong bóng "lực ly tâm?" không bao giờ bị đánh dấu sai | "Thật ra" → gạch X lớn lên bong bóng rồi vỡ | FIXED |
| 7 | NICE (đã sửa) | 42,6–47 s: "Bơm đẩy nước đi" chỉ có giọt nhỏ, không nhãn | nhãn "bơm xả nước ra" + mũi tên tới ống xả | FIXED |
| 10 | NICE (đã sửa) | "nước: không ai đẩy" quá tuyệt đối | "nước ở lỗ: không ai đẩy" | — |
| — | NICE (để lại) | đường "đi thẳng" bắt đầu trước điểm rời; giọt ở 3 giờ không nằm trên đường có nhãn; tay cầm khăn ở cuối giống tư thế vắt; ở 1200 vòng/phút khăn quay chậm (quay chậm minh hoạ, có vệt tốc độ); chip nhãn/tag hơi nhỏ, tag xám nhạt; quần áo khác màu cam nhạt | — | NOT FIXED |
| 11 | MUST (re-review) | 35 s: giọt nước nằm trên phần thành đặc, trái với "nước ở lỗ" | khe lỗ rộng ~50 px, giọt nhỏ hơn → nằm rõ trong khe | FIXED |

## Số đo (renders/share.mp4, 48,25 s)
| kiểm tra | kết quả |
|---|---|
| cuts on grid | PASS (6 cut, gồm SLAM 36,75 s) |
| morphs | PASS (3 morph: 5,75 · 27,75 · 42,25 s) |
| narration | PASS (129 chữ, ≤ 5 chữ/s) |
| STORY ARC | 5/6 — FAIL "silence ≤ peak −15 dB" là chủ ý (5d) |
| TEXT | PASS (0 cắt/chồng, 0 dưới UI) |
| dead beats | PASS |
| stillcheck | PASS (0 đoạn đơ > 1,5 s, bỏ qua nhịp lặng 36,0–36,75) |
| motioncheck | PASS mọi era (agent tự đo + quản lý đo lại 28–36,75) |
| loudest 100 ms | 37,0 s, trong act payoff 36,75–39 s |
| loudness | −14,1 LUFS, true peak −2,3 dBFS |
| bước RMS quanh cú cắt | +8,5 dB (−28,7 → −20,2 dB) tại 36,75 s |
| deterministic | true |

- Shot yếu nhất: "truth" (32–36,75 s) — khăn trôi dần ra mép trái khung, chữ chú thích dày; và nhãn "chỉ quay" ở hook chỉ ~1 s.
- Chưa kiểm chứng: không nghe được bằng tai (chỉ LUFS/RMS/Whisper; "ẩm" Whisper nghe thành "ấm").
- ElevenLabs: phiên này dùng 764 ký tự; tài khoản 9 264 / 39 717 ký tự tháng này.
- Drive: đã lưu "2026-12-05 — Máy giặt vắt khô quần áo bằng cách nào.mp4".
