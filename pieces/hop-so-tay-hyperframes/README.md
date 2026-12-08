# Hộp số tay (số sàn 5 cấp) — HyperFrames

Video dọc 52 giây, không lời. Hộp số ngang 2 trục, dẫn động cầu trước (Toyota Vios 1.5, 1NZ-FE, 5 số sàn). Video ngay sau video ly hợp, cùng một xe.

- 0–5 s, bên ngoài: động cơ, vỏ ly hợp, vỏ hộp số, cụm cần chọn số trên vỏ, 2 cáp số, cần số chữ H (1 2 / 3 4 / 5 R). Cần số lắc nhẹ ở số 0, camera tiến chậm.
- 5–14 s, mở hộp số (mặt cắt ngang qua 2 trục):
  - trục sơ cấp ở trên (từ ly hợp), trục thứ cấp ở dưới;
  - 5 cặp bánh răng nghiêng luôn ăn khớp, vẽ đúng tỉ lệ theo số răng ước lượng (không ghi số răng);
  - bánh răng 1, 2, lùi liền trục sơ cấp; 3, 4, 5 quay trơn trên trục sơ cấp (vòng ổ bi kim);
  - bánh răng 1, 2 quay trơn trên trục thứ cấp; 3, 4, 5 cố định;
  - bộ đồng tốc 1-2 (trên trục thứ cấp, ống trượt có vành răng thẳng cho số lùi), 3-4 và 5 (trên trục sơ cấp), vẽ nửa mặt cắt;
  - càng gạt trên trục càng, bánh răng lùi trung gian (nằm ngoài mặt cắt, vẽ viền nét đứt), bánh răng truyền lực chính ăn với vành răng vi sai, 2 bán trục.
  - Ghi chú: "xe cầu trước: 2 trục, không có trục trung gian".
- 14–20 s, "Số 0": trục sơ cấp 1.000 vòng/phút, trục thứ cấp 0. Cặp 1 và 2 quay lồng trên trục thứ cấp. Cặp 3, 4, 5 đứng yên vì bánh bị động gắn cứng vào trục thứ cấp đang đứng; trục sơ cấp quay bên trong chúng (ổ bi kim lăn).
- 20–30 s, "Vào số 1" (quay chậm):
  - đạp côn, cần số sang trái rồi lên, càng gạt đẩy ống trượt 1-2 sang trái;
  - phóng to bộ đồng tốc: vành đồng tốc (đồng thau) ép lên mặt côn; khung "trải răng" cho thấy răng vành chặn răng ống trượt khi còn chênh tốc độ; chênh lệch giảm về 0 (trục sơ cấp bị hãm về 0 vì xe đang đứng), vành xoay lại, ống trượt lướt qua và ăn vào răng vấu: "tách";
  - nhả côn: dòng mô men màu cam trục sơ cấp → cặp số 1 → răng vấu → ống trượt → trục thứ cấp → truyền lực chính → vi sai → bán trục. 3,545 : 1. Tăng tốc tới 3.000 / 846 vòng/phút.
- 30–38 s, "Lên số 2": cắt côn, ống trượt về giữa, sang số 2. Đồng tốc hãm trục sơ cấp 3.000 → 1.611 vòng/phút; bánh răng số 2 từ 1.576 xuống 846 = tốc độ ống trượt. Gài, nhả côn, dòng mô men qua cặp số 2 (1,904 : 1). Khung phụ "chưa đồng tốc": chênh ≈730 vòng/phút, răng va "cạch", ống trượt bật ra.
- 38–48 s, kết quả, tốc độ thật (chuỗi động cơ → ly hợp → hộp số → bánh xe, xe trên đường):
  - số 1 trên dốc: ≈22 km/h, ≈2.050 N·m ở bánh xe;
  - cùng 3.000 vòng/phút, số 2 → 5: ≈42, 60, 82, 97 km/h; mô men ≈1.100, 760, 560, 470 N·m;
  - số lùi: thêm bánh răng trung gian, bánh ra quay cùng chiều bánh vào (mũi tên chiều quay), xe chạy lùi ≈12 km/h ở 1.500 vòng/phút.
- 48–52 s, thẻ cuối: "Hộp số: đổi lực kéo lấy tốc độ · số thấp kéo khoẻ, số cao chạy nhanh".
- Cảnh 14–38 s làm chậm 90 lần ("quay chậm"); phần kết "tốc độ thật" có nhoè chuyển động.
- Đồng hồ chung: `hs-time.js` (tốc độ trục, vị trí ống trượt, ly hợp, góc quay tích phân, tốc độ xe).
- Âm thanh: `node tools/audio.mjs` → `audio-raw.wav`, rồi `volume=-2.2dB,alimiter` → `audio.wav` (≈ −15 LUFS).
  - Nốt động cơ 8·n/60, tiếng ăn khớp z·n/60 (số 1: 11 răng), tiếng ma sát đồng tốc có cao độ giảm theo chênh lệch tốc độ, "tách" 2,6 kHz, "cạch" 4 xung 1,2 kHz, tiếng rít số lùi 300 Hz (12 răng × 1.500 vòng/phút) kèm hoạ âm. Nhạc nền La thứ 96 BPM.
- Số liệu: `research.md`. Tỉ số truyền [V]; tốc độ xe, mô men [C] dựa trên truyền lực chính 4,312 [E] nên ghi "≈". Số răng chỉ dùng để vẽ.
- Bài Facebook: `facebook.md`.
