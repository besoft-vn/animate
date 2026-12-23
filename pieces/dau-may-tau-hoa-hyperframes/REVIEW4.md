# REVIEW 4 — Đầu máy diesel–điện (bản dựng 4 đoạn ghép, commit 9f44fd9)

**Đã xem:**
- Video `renders/final.mp4`: 2.580 khung, 30 khung/s, 86,0 s.
- Khung trong `scratchpad/dm4`.
- Khung tự trích vào `scratchpad/dmr5`:
  - 30 khung/s ở 23,0 s (trục khuỷu), 27,9 s (rotor) và 41 s (bánh răng);
  - khung ngoài trời có kẻ vạch vùng Reels ở 1–7 s và 79,5–85 s.
- Đo độ chênh từng cặp khung liền nhau trên toàn video.

## Kết luận: **SHIP**

M1 của REVIEW3 đã sửa xong. Không có lỗi mới nào đủ để chặn giao.

## Kiểm tra M1: hết nhấp nháy ở tốc độ thật — **ĐẠT**
- **Rotor máy phát (27,9 s, 8 khung liền):** đã bỏ cực vàng. Rotor nhoè đều, các khung gần như giống nhau, không còn mảng màu bật tắt. Đạt.
- **Trục khuỷu (23,0 s, 8 khung liền):**
  - 4 lớp mẫu chồng nhau ra một khối nhoè xám mờ.
  - Ánh lửa không còn chớp ngẫu nhiên.
  - Hơi rối, nhưng không còn cảm giác nhảy khung: đọc được là "quay rất nhanh".
  - Chấp nhận được vì nhãn "trục khuỷu" vẫn chỉ đúng chỗ và hình chỉ ở dạng này khoảng 1,5 s rồi camera rời đi.
- **Bánh răng (41 s, 8 khung liền):**
  - Bánh răng nhỏ và bánh răng lớn nhoè nhẹ, răng ở mép bánh lớn vẫn thấy.
  - Không còn hiện tượng răng trông như quay ngược. Đạt.
  - Ý "bánh răng nhỏ đẩy bánh răng lớn" giờ chủ yếu dựa vào hình hai bánh đặt cạnh nhau cộng dòng phụ, không còn nhìn thấy răng ăn khớp. Chấp nhận được.

## Chỗ ghép các đoạn dựng và một mạch 15,5–46 s — **ĐẠT**
- **Độ chênh quanh 22 s và 34 s đi đều:**
  - quanh 22 s: 1,7 → 2,7;
  - quanh 34 s: 3,6 → 3,4;
  - không có khung đứng (lặp khung), không có bước nhảy.
- **Quanh 46 s:** độ chênh 10–14 là do chuyển sang cảnh 7, đúng chủ ý, không phải lỗi ghép.
- **Khung lặp duy nhất:** khung đầu tiên (0,03 s).
- **Đồng bộ tiếng:** video bắt đầu ở 0,021 s, tức lệch tiếng < 1 khung, không nhận ra được.
- **Một mạch:** trong đoạn 15,5–46 s không có khung đột biến nào. Vẫn là một cú máy liền.

## Các điểm builder tự nêu
- **Cảnh 1 và 11, thân và giá chuyển lấn vào góc dưới phải** (vạch kiểm x 960 / y 1500 ở 1, 4, 7, 79,5 s):
  - Đầu ca-bin và thanh chắn đỏ nằm ở x > 960, y khoảng 960–1450, nhưng **không xuống dưới y 1500**.
  - Ở góc đó không có chữ, số hay nhãn.
  - Đây là cú máy lia sát nên đầu máy trượt ra mép khung là chủ ý.
  - Không chặn giao (xem SHOULD 1).
- **"120 km/h" ở ≈ 80 s:** ô số che góc trên trái kính ca-bin. Số vẫn đọc rõ nhờ có nền tối. Nhỏ (SHOULD 2).
- **Thẻ kết đè lên thân đầu máy đang chạy qua:** ô nền tối gần đặc, chữ trắng, xanh lơ, vàng tương phản tốt, đọc rõ ở 82 s và 85 s. Đạt.
- **Cát vẫn mờ:** vẫn chỉ thấy hộp cát và vệt cát trên ray, chưa thấy tia cát rơi. Giữ ở mức SHOULD 3.

## Các luật khác — **ĐẠT**
- `layoutcheck` PASS, `stillcheck` PASS.
- Mỗi cảnh/chặng ≤ 1 nhãn tên vật thể; chữ ≥ 30 px.
- Âm lượng −15,0 LUFS, đỉnh −1,6 dBFS, không có đoạn lặng nào (kể cả ngưỡng 0,3 s).
- Không thấy camera xuyên vật mới.
- Bộ phận giữ nguyên như bản đã duyệt ở vòng 2–3.

## MUST
Không có.

## SHOULD (để lần sau, không chặn giao)
1. **Cảnh 1 và 11:** đẩy camera lùi khoảng 0,3–0,5 m hoặc quay mục tiêu sang trái một chút, để mũi ca-bin nằm trong x ≤ 960 lâu hơn trước khi lướt ra mép.
2. **"120 km/h":** dời ô số lên y ≈ 620 hoặc qua trái, để không che kính ca-bin khi đầu máy tới gần (≈ 79–80 s).
3. **Cảnh 10:** cho tia cát rơi thấy được, ≥ 30 hạt/khung nằm giữa vòi và ray.
4. **Trục khuỷu ở tốc độ thật:** tăng lên 6–8 lớp mẫu, hoặc giảm độ đặc mỗi lớp, cho khối nhoè mịn hơn và đỡ thành 4 bóng rõ.
5. **Các mục còn từ vòng 2:** mũi ca-bin hơi phẳng, cảnh 3 còn xám.
