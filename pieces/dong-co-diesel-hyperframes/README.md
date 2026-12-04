# Động cơ diesel 4 kỳ (HyperFrames, không lồng tiếng)

48 s, 1080x1920. Môn Công nghệ 11 (Động cơ đốt trong); nghề sửa chữa ô tô / máy nông nghiệp. Mẫu: máy nổ 1 xi lanh nằm ngang
kiểu Yanmar TF120 — 92 × 96 mm, ε 17,7, 2.400 vòng/phút, phun trực tiếp, phun 17° trước ĐCT, kim phun mở ở 200 kg/cm² [V].
Nguồn và nhãn [V]/[C]/[E]: `research.md`.
- `diesel-time.js` đồng hồ chung PHI(t) (góc trục khuỷu, chu kỳ 720°) + số liệu: thời điểm xu páp điển hình [E], trễ cháy ~1 ms ≈ 14° [E],
  nhiệt độ/áp suất khí nén theo đa biến n = 1,35 → 556 °C, 48 bar ở ĐCT [C].
- 0–5,6 bên ngoài (tốc độ thật, rung máy) → mặt cắt vẽ dựng đứng → 9,3 nạp (chỉ không khí) → 13,5 nén (đồng hồ áp suất + nhiệt kế,
  vạch dầu tự cháy ~210 °C) → 20,2 phun dầu (phóng to buồng cháy ω, 4 tia) → 23,5 tự cháy nhiều điểm (tiếng gõ) → 25,5 nổ → 29,5 xả
  → 33 bơm cao áp + vòi phun (cam, piston bơm che cửa dầu, rãnh xoắn mở cửa → hết phun; van một chiều; kim phun nhấc khi áp suất thắng lò xo;
  thanh răng xoay piston bơm = chỉnh ga, không có bướm ga) → 40,6 bên ngoài, tăng tốc về 2.400 vòng/phút: 20 lần nổ/giây.
- Camera chỉ tiến/lùi một chiều trong mỗi cảnh, không trôi qua lại.
Âm thanh `tools/audio.mjs`: tốc độ thật = chuỗi hài trên tần số nổ (vòng/phút ÷ 120 = 20 Hz) + tiếng lách cách cao độ mỗi lần nổ;
chậm lại = tiếng nạp, âm nén cao dần theo nhiệt độ khí, "tích" phun dầu, tiếng gõ tự cháy, tiếng xả; cảnh bơm: tick cửa dầu + kim phun;
nhạc nền Rê thứ. Chuẩn hoá +10,5 dB + alimiter.
