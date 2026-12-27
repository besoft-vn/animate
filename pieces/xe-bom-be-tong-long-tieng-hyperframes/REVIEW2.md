# Xe bơm bê tông (bản lồng tiếng): thẩm định độc lập, vòng 2

**Kết luận: SHIP.** Lỗi bắt buộc của vòng 1 (84,77 s) đã hết. Không có lỗi bắt buộc mới.

Bản xem: `renders/upload.mp4`, 119,8 s, 1080x1920, 3594 khung.

## Phải sửa
Không có.

## Kiểm lại các mục của vòng 1

| Mục | Kết quả |
|---|---|
| 84,77 s, mặt phễu đổi đột ngột | **Đã sửa.** Khung 2526–2568: độ khác giữa hai khung lên xuống đều (8,9 → 8,7 → 8,3 quanh khung 2543), không còn đỉnh nhọn. Đã xem từng khung 2526–2573: lưới và mặt bê tông mờ dần, ống chữ S hiện dần. |
| 72,27 s, máy quay giật | **Đã sửa.** Đo dịch chuyển hình: đứng yên đến khung 2170, sau đó tăng dần từ 0. |
| 42,1–42,4 s, mẩu trục lơ lửng | **Đã sửa.** Trục chỉ hiện khi tay nối đã che nó. |
| 78,4 s, bóng cabin tắt đột ngột | **Đã sửa.** Bóng nhạt dần cùng cabin. |
| 81–83 s, nền nhãn "máy bơm dầu" | **Đã sửa.** Nền phủ hết chữ, dư lề phải. |
| 71,95–72,05 s, tiếng nền tụt rồi bật | **Đã sửa.** Nền đi từ khoảng −31 xuống −46 dB rồi lên lại từ từ. |
| Phụ đề ngắt giữa cụm | **Đã sửa.** |
| 26,2–27 s, xi lanh hạ xuống sau tiêu đề | Giữ nguyên, chữ vẫn đọc được. |

## Các đoạn dựng lại và mối nối
Sáu đoạn 1256–1289, 2164–2211, 2336–2371, 2430–2495, 2530–2561, 2674–2715: ở cả 12 mối nối, độ khác giữa hai khung và độ sáng trung bình không có bậc đáng thấy. Không thấy nhảy hình hay lệch màu.

## Tuỳ chọn (không cần sửa để đăng)
1. **65,90 s, 67,97 s, 71,40 s:** dầu màu cam trong xi lanh dầu chuyển sang xám trong đúng một khung khi hết hành trình. Đúng ý nghĩa (hết áp) nhưng hơi gắt; cho chuyển màu trong 3–4 khung sẽ êm hơn. Vòng 1 tôi chưa nêu.
2. **42,07 s (khung 1262):** nắp tay nối màu vàng hiện ra trong một khung rồi mới mọc lên. Rất nhỏ.
3. **25,90 s (khung 777):** một mảng bóng ở thành trái phễu hiện ra trong một khung. Rất nhỏ.
4. **Phụ đề 7:** khoảng 20,6 ký tự/giây, hơi nhanh.

## Quét cả phim
So từng cặp khung liền nhau (ảnh thu nhỏ 108x192, tính cả trung bình lẫn từng ô). Ngoài các mục 1–3 ở trên chỉ còn 12,30 s, là chỗ chuyển cảnh qua nền tối.

## Âm thanh (chỉ đo, tôi không nghe được)
- −15,0 LUFS, đỉnh −3,2 dBFS; không có khoảng lặng từ 0,3 s dưới −45 dB.
- Lời so với phần còn lại, toàn dải: trung bình 18,7 dB, thấp nhất 10,0 dB ("áp", 51,42 s).
- Số chỗ nền đổi từ 9 dB trở lên trong 0,1 s: còn 10 (vòng 1 là 20), phần lớn ở lúc không có lời. Lớn nhất ở 39,85 s: −40 lên −25 dB, trong khoảng nghỉ (vòng 1: −45 lên −24). Quanh 109,4 s nền lên từ từ đến −26 dB rồi xuống.
- Độ lợi của nền đổi nhiều nhất 7 dB trong 0,1 s, nên các bậc còn lại chủ yếu do chính tiếng động.

## Phụ đề
33 khối, lời giống hệt `voice/script.json`, đủ 440 từ. Khối bắt đầu sớm nhất 0,1 s trước lời, không khối nào chồng nhau. Chỗ ngắt hợp lý.

## Chưa kiểm
Chất lượng giọng và cảm giác khi nghe; `final.mp4` và `phone-720.mp4`; không tra lại nguồn kỹ thuật vì nội dung không đổi. `simcheck.mjs`: OK.
