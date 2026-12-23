# REVIEW 3 — Đầu máy diesel–điện: lia máy một mạch 15,5–46 s

## Phạm vi đã xem
- Video: `renders/final.mp4` (86,0 s) và `git diff HEAD~1`.
- Khung đã trích (trong `scratchpad/dmr4`):
  - 1 khung/s cho 0–8 s, 15–47 s và 73–81 s;
  - 5 khung/s cho cú lao xuống 37,3–39,7 s;
  - 30 khung/s cho trục khuỷu (22,8 s) và rotor máy phát (27,9 s).
- Đo chênh lệch giữa từng cặp khung liền nhau (30 khung/s) trên đoạn 15–47 s để tìm chỗ cắt hoặc nhảy hình.

## Kết luận: **FIX** — một lỗi phải sửa (nhấp nháy ở tốc độ thật). Các phần khác đạt.

---

## (1) Có đúng một mạch không, có ấn tượng không — **ĐẠT**
- **Không có chỗ cắt hay nhảy hình trong đoạn 15,5–46 s.**
  - Chênh lệch giữa hai khung liền nhau chỉ vọt lên ở 15,5 s (lúc vào đoạn) và 46 s (sang cảnh 7).
  - Trong đoạn, mức trung bình mỗi giây đi êm: 1 → 6 → 9 → 5 → 9 → 6, không có khung nào đột biến.
- **Camera đi đúng đường năng lượng:** xi lanh quay chậm → tăng lên tốc độ thật → trục khuỷu, bánh đà → máy phát → tủ chỉnh lưu → cáp → 6 động cơ → bánh răng nhỏ / bánh răng lớn → bánh xe lăn trên ray.
- Tiêu đề và dòng phụ đổi theo từng chặng bằng hiệu ứng mờ dần, hình không bị ngắt.
- Đúng ý anh: "lia liên tục … liền một mạch từ điểm bắt đầu đến điểm cuối".
- Đoạn 30–38 s (máy bay cao lên, rồi dòng điện chạy xuống cả 6 động cơ) và đoạn 39–45 s (sát bánh răng rồi hạ xuống bánh xe) là đẹp nhất video.
- Mở đầu 0–8 s và đoạn 73–80,5 s quay thấp, bám theo tàu:
  - đúng hướng, nhưng còn hiền;
  - ở 73–80 s đầu máy chỉ chiếm khoảng 1/3 bề ngang khung (xem SHOULD 4).

## (2) Có đọc được trên điện thoại không, đoạn bay lên và lao xuống có quá nhanh không — **ĐẠT**
- Mỗi chặng đứng lại đủ lâu để đọc:
  - A — trục khuỷu: 16–22 s;
  - B — máy phát: 25–30 s;
  - C — 6 động cơ: 33,5–37 s;
  - D — bánh răng: 39,5–44 s.
- Đoạn bay lên (30–34 s) chênh lệch mỗi giây chỉ 4–5, chậm hơn cả lúc đứng ở các chặng. **Không nhanh.**
- Đoạn lao xuống 37,3–39,7 s (xem ở 5 khung/s):
  - mỗi bước di chuyển vừa phải, giá chuyển và bánh răng luôn ở trong khung;
  - đủ nhanh để ra cảm giác "lao xuống", vẫn đọc kịp. **Không quá nhanh.**

## (3) Các điểm yếu builder đã tự nhận
- **Trục khuỷu ở tốc độ thật (650 vòng/phút, ≈ 130°/khung):** soi 8 khung liền nhau ở 22,8 s, các pít-tông và cổ khuỷu nhảy lộn xộn, ánh lửa nổ chớp tắt ngẫu nhiên. Đúng là lỗi nhấp nháy do tốc độ quay vượt tốc độ khung hình (strobing) → xem **M1**.
- **Lỗi nặng hơn mà builder không nhắc: rotor máy phát 25–30 s.**
  - Cực đánh dấu màu vàng (thêm ở vòng 2) giờ quay khoảng 11 vòng/giây.
  - Ở 27,9–28,2 s (30 khung/s), một **thanh vàng lớn** nhảy lung tung: trên, giữa, dưới, rồi biến mất, đổi chỗ sau mỗi khung.
  - Đây là vật chính của chặng B, nên trên điện thoại sẽ thấy rõ một mảng vàng nhấp nháy suốt khoảng 5 s → **M1**.
- **Giá chuyển nhỏ chớp lên ở ~38 s:** ở 5 khung/s không thấy giá chuyển nào bật lên đột ngột. Thứ thấy được là **một khối đồng (rotor máy phát đang mờ dần) lơ lửng góc trên phải** ở 38,0–38,4 s → SHOULD 2.
- **Nhãn "tốc độ thật" hiện sớm:**
  - nhãn đổi ở 22,4 s, lúc đồng hồ mới chạy khoảng 36 % tốc độ thật;
  - tăng tốc xong ở 23,5 s;
  - → SHOULD 3.
- **Tủ chỉnh lưu mờ 0,55 ở chặng B:** chấp nhận được vì sang chặng C tủ đã đặc. Nhưng các tấm tản nhiệt trắng của tủ hiện thành một cột khối trắng lơ lửng bên phải máy phát (26–29 s) → SHOULD 2.

## (4) Xuyên vật, bật hiện, luật chữ — **ĐẠT**
- Không thấy camera chui qua vật đặc. Ở chặng B camera nhìn qua vỏ máy phát đã cắt mở, đúng ý đồ.
- Mỗi chặng có đúng 1 nhãn tên:
  - trục khuỷu;
  - máy phát điện;
  - tủ chỉnh lưu;
  - động cơ điện (tắt ở 43,0–43,6 s trước khi xuống bánh xe).
- Chữ ≥ 30 px.
- `layoutcheck` PASS, `stillcheck` PASS.
- Không có vật chính hay chữ dưới y 1500.

## (5) Âm thanh — **ĐẠT**
- Không còn âm tổng hợp giả tiếng máy. Chỉ còn nhạc nền, tiếng pluck, và các bản thu ElevenLabs.
- Tiếng ù máy phát là bản thu tiếng rít động cơ hạ cao độ (×0,55). Đây là bản thu thật, không phải tiếng sin.
- Vòng lặp tiếng rít đã đổi sang đoạn ổn định `mkLoop('motor_whine2.f32', 1.0, 3.6, 0.5)`, tức là đã sửa lỗi A1 vòng 2.
- Tiếng đi theo camera:
  - máy nổ chậm → mở ga khi tăng tốc;
  - nhỏ dần khi camera rời máy;
  - tiếng rít to dần khi điện tới động cơ;
  - tiếng bánh trên ray to dần khi xuống tới bánh.
- −15,0 LUFS, đỉnh −1,6 dBFS, không có đoạn lặng > 1 s.

## (6) Độ thật của bộ phận
Không đổi so với vòng 2. Đầu máy, máy V12, máy phát, tủ, động cơ, bánh răng 16/64, giá chuyển dạng đúc, hộp cát vẫn như lúc đã duyệt.

---

## MUST

### M1. Vật quay ở tốc độ thật nhấp nháy (rotor máy phát 24,5–30 s; trục khuỷu và ánh lửa nổ 22–24,5 s)
- **Bằng chứng:** khung `dmr4/rotor.jpg` (27,9 s, 8 khung liền nhau) và `dmr4/strobe.jpg` (22,8 s).
- **Vi phạm luật kênh** `HYPERFRAMES.md` §3: "ở tốc độ thật vẽ nhoè chuyển động bằng nhiều mẫu dưới khung".
- **Vì sao chặn giao:** anh yêu cầu đúng đoạn "tăng lên tốc độ bình thường". Nếu đoạn đó ra hình nhấp nháy thay vì nhoè quay, cảm giác "tốc độ thật" bị hỏng, và mảng vàng chớp tắt kéo mắt khỏi mọi thứ khác.
- **Cách sửa (chọn một, ưu tiên a + b):**
  - **a. Rotor:** cho cực vàng mờ dần khi tốc độ đồng hồ `rho(t)` > ≈ 0,1, tức là chỉ giữ khi còn quay chậm.
    - Ở tốc độ thật, thay bằng một vòng mờ (nhiều lớp rotor xoay lệch nhau trong 1/30 s, độ mờ chia đều), hoặc một đĩa nhoè có vệt vàng mảnh trải đều.
  - **b. Trục khuỷu, pít-tông, ánh lửa:** khi `rho` > 0,3, vẽ 4–6 mẫu dưới khung, xoay lệch nhau trong 1/30 s, mỗi mẫu đặt độ mờ 1/N.
    - Cách rẻ hơn: thay cụm trục khuỷu bằng một khối nhoè.
    - Ánh lửa nổ: đổi sang chớp đều theo tần số nổ (650 × 6 / 60 ≈ 65 Hz → để sáng đều nhẹ), không chớp ngẫu nhiên theo khung.
  - **c. Thay thế:** giới hạn tốc độ quay **hiển thị** ≤ ≈ 20°/khung, rồi đổi nhãn thành "≈ tốc độ thật (minh hoạ)". Kém hơn a + b.
- **Kiểm lại sau khi sửa:** chụp 30 khung/s ở 22,5–23,5 s và 27,5–28,5 s. Không được còn mảng màu nào xuất hiện/biến mất giữa hai khung liền nhau.
- Có thể dùng `snapshot` ở các mốc này trước khi dựng lại cả video.

## SHOULD

1. **Bánh răng 39–45 s:** bánh xe ≈ 1,06 vòng/s, bánh răng nhỏ ×4 ≈ 51°/khung, tức ≈ 2,3 răng mỗi khung. Răng bánh răng nhỏ có thể trông như quay chậm hoặc quay ngược. Thêm nhoè nhẹ, hoặc giảm `VTAKE` xuống khoảng 8 km/h.
2. **Vật lơ lửng khi chuyển chặng:**
   - 26–29 s: các khối tản nhiệt trắng của tủ chỉnh lưu nổi bên phải máy phát. Ẩn các tấm tản nhiệt (hoặc vẽ chung mức mờ với thân tủ) cho tới chặng C.
   - 38,0–38,4 s: rotor máy phát màu đồng lơ lửng góc trên phải lúc camera lao xuống. Cho `alt/altCut` tắt sớm hơn (trước 37,5 s).
3. **Nhãn "tốc độ thật":** dời mốc từ `RAMP[0] + 1.9` sang khoảng `RAMP[1] − 0.2` (≈ 23,3 s).
4. **Mở đầu và đoạn 73–80 s:** quay thấp đúng hướng nhưng chưa "ấn tượng".
   - 73–80 s: đầu máy nhỏ (≈ 1/3 bề ngang). Cho camera sát hơn (pos z 8,5 → ≈ 6) và thấp hơn, để mũi đầu máy lướt qua ống kính.
   - 0–8 s: có thể cho camera trượt dọc thân nhanh hơn một chút để có cảm giác tốc độ.
5. **Chặng B:** thân máy diesel mờ phía sau máy phát còn hơi rối (lớp xám chồng lớp). Không bắt buộc.
6. Giữ các SHOULD còn lại từ vòng 2: mũi ca-bin, tia cát, cảnh 3 xám.
