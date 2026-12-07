# Rotary bôi trơn thế nào? (HyperFrames)

Video dọc 1080×1920, 52 giây, không lời, chữ tiếng Việt. Động cơ mẫu: Mazda 13B-MSP RENESIS (RX-8 đời 1, 2003–08).
Hình rotor/vỏ/trục lệch tâm chép từ `pieces/rotary-hyperframes` (R = 105 mm, e = 15 mm, 1 mm = 2,6 px, rotor quay cùng chiều trục, bằng 1/3 tốc độ).

- 0–5,6 s, bên ngoài (tốc độ thật): vỏ trước, puli, cacte, lọc dầu, két dầu, bơm định lượng. Nắp trước nhấc ra.
- 5,6–12,2 s, vấn đề:
  - Phớt đỉnh trượt trên vỏ ≈11,5 m/s (trung bình ở 3.000 vòng/phút, [C] trong research.md). Có phớt cạnh.
  - Mặt rotor hứng lửa nên nóng lên.
  - Ba chip: Ổ trục · Làm mát rotor · Phớt đỉnh.
- 12,2–22 s, việc 1: dầu chạy theo thứ tự cacte → lưới lọc → bơm trochoid → lọc dầu → két dầu → mạch dầu chính → ổ trục chính → lỗ khoan trong trục → ổ rotor.
  - Áp suất tăng tới 350 kPa ở 3.000 vòng/phút [V]. Van xả 441–490 kPa luôn đóng.
- 22–31 s, việc 2:
  - Bi một chiều trong vòi phun ở trục lệch tâm mở khi đủ áp, dầu phun vào ruột rotor rỗng. Hạt dầu đổi từ hổ phách sang cam, rotor nguội dần, dầu nóng chảy về cacte.
  - 27,4 s: mặt bên rotor có 2 vòng phớt dầu chặn dầu lại.
- 31–41 s, việc 3:
  - Bơm định lượng do trục lệch tâm dẫn động, động cơ bước/ECU chỉnh hành trình, lấy dầu sau lọc. Mỗi nhịp đưa dầu tới 2 vòi trên vỏ rotor.
  - Giọt dầu đi theo mặt rotor, bám phớt đỉnh và phớt cạnh, cháy ở kỳ nổ, ra cửa xả bên.
  - ≈155 ml / 1.000 km ([C] từ mức Mazda dự kiến 250 ml / 1.000 dặm cho RX-8 mới).
- 41–48,2 s, kết quả (tốc độ thật 3.000 vòng/phút, có vệt nhoè):
  - Danh sách: ổ trục có màng dầu · rotor mát · phớt đỉnh trơn, kín hơi.
  - 44,6–46,6 s "KHÔNG CHÂM DẦU · Mất nén" (quay chậm, ngay trên máy chính): tắt giọt dầu bơm định lượng, phớt đỉnh nháy, mũi tên xanh xám cho hơi nén lọt qua phớt đỉnh sang khoang sau; ẩn hàng số liệu.
  - Ghi chú: "Kiểm tra dầu thường xuyên · dầu theo sổ tay xe (RX-8 đời sau: 5W-20 khoáng)".
  - Ba mạch dầu lần lượt sáng lên theo danh sách, và lặp lại trong thẻ cuối.
- 48,2–52 s, thẻ cuối: "Rotary ăn dầu" + "dầu vừa bôi trơn, làm mát, vừa bị đốt", khung ghi chú dầu.
- Chỉ dùng 2 mức zoom: toàn hệ thống (mọi cảnh giải thích; không cắt cacte, két dầu) và máy to hơn ≈1,15 lần cho phần kết. Vệt nhoè ở tốc độ thật nhẹ, rotor chính vẫn nét.
- Mạch dầu chính đoạn từ mép vỏ lên ổ trục chính và đường dầu hồi về cacte vẽ nét đứt ("trong vỏ bên"), các khoang cháy mờ đi trong lúc dầu chạy qua. Cửa xả bên RENESIS vẽ đặc kèm ống xả ngắn; hạt khói xám đi ra theo ống.
- Màu: hổ phách = dầu · cam/đỏ = nhiệt cháy · xanh xám = hòa khí nạp · vàng = áp suất.

Những chỗ đơn giản hoá:
- Cảnh quay chậm có trục quay 180–240°/s, chậm hơn 3.000 vòng/phút khoảng 75–100 lần.
- Nhịp bơm định lượng trong cảnh chậm là 1 nhịp mỗi vòng trục, phóng đại để thấy được. Ở tốc độ thật là 1 nhịp mỗi 20 vòng (≈2,5 nhịp/s), đây là ước lượng [E]; Mazda không công bố.
- Vị trí 2 vòi ở đỉnh vỏ và đường ống dầu là sơ đồ [E]. Mạch dầu chính (nằm trong vỏ bên, phía sau rotor) vẽ như một đường ống.
- Chiều chạy lọc → két theo thứ tự trong research.md [E].
- Tỉ số truyền bơm trochoid không rõ; bơm vẽ quay theo trục.

Đồng hồ chung: `bt-time.js`. Âm thanh: `node tools/audio.mjs` → `audio-raw.wav`, rồi `ffmpeg -i audio-raw.wav -af "volume=3dB,alimiter=limit=0.89:level=false" audio.wav` → −14,7 LUFS.
- Chỉ dùng âm có cao độ: nốt máy 100 Hz ở 3.000 vòng/phút, tiếng thụp mỗi lần rotor nổ trong cảnh chậm, tông bơm theo áp suất, tiếng gảy khi dầu tới từng bộ phận, tiếng "tách" của bi một chiều, tiếng tích mỗi nhịp bơm định lượng.
- Nhạc nền Mi thứ, 92 BPM.

Số liệu và nguồn: `research.md`. Bài Facebook: `facebook.md`.

## Review 2 fixes
- The gallery and drain lines (dashed, in the side housing) now show only while their own circuit is explained or glows; the chambers dim at those moments. They never cross a full-colour chamber.
- Labels on moving parts hand their leader over to whichever apex, side seal, jet or pocket is on the label's side, so no leader crosses the rotor.
- Bearings get one label at a time with a white ring highlight: "Ổ trục chính" at 17.5–19.1 s, then "Ổ rotor" at 19.1–20.8 s (sub "dầu qua lỗ trong trục"). The separate drilling label is gone.
- **Ending:**
  - The chips light with each circuit glow.
  - The result scene shows chips plus the checklist. The stats row appears only in the "Châm dầu đều" scene.
  - The engine is lifted 20 px.
- The Job 3 title is now "Dầu cháy cùng xăng". Title crossfades overlap.
