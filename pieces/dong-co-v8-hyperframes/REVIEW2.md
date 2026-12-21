# REVIEW2: Động cơ V8 (vòng 2, độc lập, chỉ xem khung hình)

Nguồn: `v8r2/f001–f048` (1,5 s/khung, video 72,0 s) và khung dày cảnh 6 `v8r2/s6/g001–g022` (0,5 s/khung, 41,0–52,0 s). Toạ độ là toạ độ canvas 1080×1920.

## Kết luận: **SHIP**

Cả bốn MUST của REVIEW1 đã được sửa. Không có lỗi mới nào đủ nặng để chặn video; còn vài SHOULD nhỏ, sửa được trong một lượt.

## Kiểm lại REVIEW1

### MUST

| # | Lỗi vòng 1 | Kết quả |
|---|---|---|
| 1 | Cảnh 6 không cho thấy nhịp lệch | **Đã sửa.** Ở g002–g012, vạch chạy hết 720° của dải dãy trái.<br>• Mỗi lần vạch qua một vạch xung thì cùng lúc vạch xung sáng, piston dãy trái đổi màu cam và một chấm cam chạy vào ống góp (g002, g006, g009, g010, g013).<br>• Ngoặc "270°" hiện ở g006, "180°" ở g009, khung cam quanh cặp "90°" ở g010–g019; số chính 90° đặt ngay cạnh.<br>• Tốc độ tăng dần ×30 → ×15 → ×4 → ×2 → tốc độ thật (g014–g018).<br>• Kiểm số: 720° trong ≈ 6,6 s ở 650 v/ph tương đương ≈ ×36, khớp với "×30" trong phạm vi làm tròn. |
| 2 | Ống góp xả không giống ống góp | **Đã sửa.** Bốn nhánh đi ra từ phía dãy trái, gom lại thành một ống xuống dưới; có đường chỉ và nhãn. Dãy phải và dải xung của nó đã mờ. |
| 3 | Cảnh 5: "4 chốt" chồng hình, đường chỉ sai | **Đã sửa.** "4 chốt" giờ cách hình đầu trục ≈ 40 px (f026–f027). Đường chỉ "đối trọng" chạm vào phần vàng, ngay ngoài vòng của chốt (f027). |
| 4 | Cảnh 4: vệt nhoè lúc chạy chậm | **Đã sửa.** f018–f022 không còn vệt chồng lớp; cặp hai thanh truyền đã nằm giữa khung. |

### SHOULD

| # | Góp ý vòng 1 | Kết quả |
|---|---|---|
| 1 | Cảnh 2 chưa thấy chữ V | **Đã sửa.** Hình V to có cung 90° ở f009–f010; xem thêm SHOULD 1–2 bên dưới. |
| 2 | Nhãn "minh hoạ" khó hiểu | **Đã sửa,** nay ghi "chiều dài" (f008). |
| 3 | Cảnh 1 khó thấy ống xả và khối V | **Đã sửa.** Vòng sóng âm nằm trong khung (f001–f003); khối V hiện qua nắp capô bằng hai khối xanh lam / hồng (f003–f005). |
| 4 | Cảnh 3 rối | **Đỡ hơn.** Đã có thân ống xi lanh trong mờ (f011–f015). |
| 5 | Cảnh 5 hình nhìn ngang như hình tạm | **Đã sửa.** f023–f025 vẽ 3/4, có má khuỷu và cổ trục. Mũi tên rung vẫn chưa có (không bắt buộc). |
| 6 | Cảnh 6 quá nhiều số, dòng phụ chưa hết ý | **Đã sửa.** Dòng phụ mới "Cùng dãy: lúc cách 90°, lúc 270°"; dãy phải mờ, không còn số. |
| 7 | Cảnh 7 vòng sóng đè nhãn, nhoè hình sao, chưa thấy rung | **Đã sửa.** Vòng sóng không còn đè nhãn. Rung ngang thấy được qua viền đôi ở f038–f041. Ở tốc độ thật, trục phẳng vẫn đọc ra "−" (f040–f041). |
| 8 | Thẻ kết ngắn, cột đèn đè thẻ | **Đã sửa.** Thẻ hiện từ f045 (≈ 66,6 s) tới hết, ≈ 5,5 s. Cột đèn nằm dưới thẻ, không chồng. |

## MUST

Không có.

## SHOULD

1. **Cảnh 2: cần kiểm thời gian giữ "≈ ½" (f007–f009).** "≈ ½ / chiều dài" chưa có ở f007 (9,6 s), có ở f008 (11,1 s), rồi bị hình V che từ 12,3 s. Như vậy phần so sánh đã hoàn chỉnh có thể đứng chưa đủ 2 s. Cần kiểm lúc "≈ ½" xuất hiện; nếu muộn hơn 10,3 s thì dời hình V ra sau 2 s tính từ lúc đó.
2. **Cảnh 2: tấm nền tối có cạnh cứng (f009–f010).** Sau hình V có một hình chữ nhật tối mờ, cạnh trên cắt ngang các thanh truyền của máy thẳng hàng (x≈200–870, y≈810). Nên bo góc hoặc làm mờ dần mép, hoặc làm mờ đều cả phần so sánh thay vì dùng một tấm nền.
3. **Cảnh 6: nhãn "ống góp xả" chạm ống (f029–f035, g003–g022).** Chữ "xả" nằm sát hoặc đè lên đầu nhánh ống trên cùng (x≈290–330, y≈1000–1050). Chữ vẫn đọc được vì vẽ phía trên, nhưng nên dời nhãn sang trái hoặc lên ≈ 20 px.
4. **Xung khí bắt đầu ngay lúc nổ (câu hỏi của người dựng): chấp nhận được.** Thật ra khí xả chỉ ra khi xu páp xả mở, khoảng 130–140° sau khi nổ. Nhưng độ trễ này giống nhau ở mọi xi lanh, nên khoảng cách giữa các xung 270 – 180 – 90 – 180 vẫn đúng hệ. Chỉ có thứ tự nhân quả bị rút gọn. Ở ×30, trễ thật ≈ 1,3 s sẽ làm xung tách khỏi vạch đang sáng và gây rối hơn, nên giữ nguyên là hợp lý. Nếu muốn chặt hơn: cho chấm khí rời xi lanh khi màu cam bắt đầu tắt (trễ ≈ 0,2–0,3 s), chứ không cùng khung hình với lúc sáng.
5. **Cảnh 8: cột đèn lọt vào cột nút bên phải (f048).** Cột đèn ở cuối khung (x≈990, y≈860–1400) rơi vào cột nút Reels. Đó chỉ là hình nền nên không hại; có thể bỏ qua.
