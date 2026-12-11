# REVIEW2 — Bộ chế hoà khí (độc lập, chỉ xem ảnh)

Tư liệu: review2/x_001…x_045 (mỗi 1,5 s, khung N ≈ (N−1)×1,5 s, thu về rộng 540 px → mọi toạ độ dưới đây đã nhân 2 thành toạ độ khung 1080×1920). Đối chiếu HYPERFRAMES.md §1b, §2, research.md, REVIEW1.md.

## Kết luận: **FIX**

Phần lớn lỗi của REVIEW1 đã sửa tốt: 1.400 không còn đè người lái, có "áp thấp" trước khi xăng dâng, ống thông hơi đã chuyển sang phía cửa gió (trái) và hở ra ngoài trời, ba chế độ ga chỉ sáng đường đang dùng, 10,7 mm nay ghi đúng là "chiều cao phao". Nhưng bản sửa sinh ra một lỗi vật lý mới ở chính ống thông hơi, một nhãn đè lên ống đó, và dải ¾–hết vẫn ngắn. Ba lỗi đều sửa nhanh.

## Kiểm tra MUST của REVIEW1

| # REVIEW1 | Trạng thái | Ghi chú |
|---|---|---|
| 1. Ống thông hơi đúng phía, nhất quán | **Đạt một phần** | Ống ra bên trái (phía lọc gió), cuối ống là miệng hở có mũi tên đỏ "áp khí quyển" (x_012–015), giữ nguyên ở x_011–035, không nối về phía động cơ. Nhưng ống lại cắm vào thành bình **dưới mặt xăng** → lỗi mới, xem MUST 1. |
| 2. "áp thấp" trước khi xăng dâng, "áp khí quyển" ở lỗ thông | **Đạt** | x_012: vùng họng sáng + nhãn "áp thấp", mũi tên đỏ trên mặt xăng và ở miệng ống, xăng chưa lên. x_013: xăng mới dâng và phun sương. x_014: ≈ −0,5 % (khớp research 0,3–1 %). |
| 3. Nhãn không đè thành bình | **Đạt ở cảnh Áp suất giảm** (x_012–015: "áp khí quyển" nằm ngoài, đường chỉ xuống miệng ống). **Lỗi mới ở cảnh Ba chế độ ga**, xem MUST 2. |
| 4. 1.400 không đè người lái | **Đạt** | x_002–003: khối số ở y≈530–660, mũ bảo hiểm bắt đầu từ y≈720. |
| 5. Ba chế độ ga: ≈4,5–5 s/dải, mỗi lần một bộ phận, chỉ sáng đường đang dùng | **Đạt một phần** | Mỗi dải giới thiệu đúng một bộ phận (gíc lơ phụ → kim xăng → gíc lơ chính) và chỉ sáng đường của nó (ống giữa mờ ở 0–¼, ống gíc lơ phụ mờ ở ¼–¾ và ¾–hết). 0–¼ (x_028–030) và ¼–¾ (x_031–033) mỗi dải có 3 khung mẫu, ≈4,5 s. **¾–hết chỉ có 2 khung mẫu** (x_034–035), xem MUST 3. |

## MUST (chặn xuất bản)

| # | Khung | Lỗi | Cách sửa cụ thể |
|---|---|---|---|
| 1 | x_011–035 (16,5–51 s), rõ nhất x_012–015, x_016, x_028 | **Ống thông hơi cắm vào thành trái của buồng phao *dưới* mặt xăng.** Ống nằm ngang ở y≈1150 (x_012) trong khi mặt xăng ở y≈1130, còn miệng hở của ống ở y≈1230, thấp hơn mặt xăng nữa. Theo hình vẽ thì xăng sẽ tự chảy ra miệng ống, và không khí không vào được khoảng trống trên mặt xăng. Đây chính là cơ chế "khí quyển đẩy" mà cảnh muốn giải thích, nên người xem có hiểu biết sẽ thấy sai ngay. | Cho ống cắm vào **khoảng không khí phía trên mặt xăng**: vào thành trái ở y≈1060–1080 (dải tối giữa nắp bình và mặt xăng ở x_012), hoặc vào nắp bình. Phần ống bên ngoài có thể giữ hình chữ L đi xuống, miễn là chỗ nối nằm trên mức xăng cao nhất (kể cả lúc phao nâng ở x_018). Áp dụng giống hệt ở mọi cảnh từ 16,5 s đến 51 s. |
| 2 | x_034–035 (49,5–51 s) | **Nhãn "gíc lơ chính" đè lên ống thông hơi**: chữ nằm đúng trên đoạn ống ngang (y≈1210–1230, x≈120–325), che mất ống, còn chữ "h" cuối thì chạm mép ngoài thành bình (x≈328). Đây là lỗi chồng chữ mà §2 cấm, và cũng làm "mất" lỗ thông hơi trong đúng một cảnh. | Chuyển nhãn lên khoảng trống giữa ống xăng vào (y≈1070) và ống thông hơi, ví dụ y≈1150 (sau khi sửa MUST 1 thì ống thông hơi đã lên cao, nên đặt nhãn **dưới** ống, ở y≈1240, vẫn trong vùng chữ ≤1248). Chữ cách thành bình ≥ 20 px, đường chỉ đi tới gíc lơ chính mà không chạm ống thông hơi. |
| 3 | x_034–036 (49,5–52,5 s) | **Dải ¾–hết vẫn ngắn hơn ≈4,5 s.** x_033 (48 s) còn ở ¼–¾, x_036 (52,5 s) đã sang hẳn cảnh "Vào xi lanh" (không còn hoà tan), nên dải ¾–hết hiện < 4,5 s, và nếu trừ thời gian chuyển cảnh thì có lẽ chỉ ≈3 s. Hai dải trước đều có 3 khung mẫu, dải này chỉ có 2. Đây là đúng lỗi MUST 5 của REVIEW1, mới sửa cho 2/3 dải. | Giữ dải ¾–hết thêm ≈1,5 s, sao cho nó hiện đủ ≥4,5 s **trước khi** bắt đầu hoà tan sang cảnh xi lanh. Lùi các cảnh sau 1,5 s (video ≈69,5 s là chấp nhận được). |

## SHOULD

- **x_043–045, thẻ kết:** Các cột đèn/cọc bên đường (x≈210, 520, 830) bị vẽ đè lên bánh xe và lốc máy của xe đã làm mờ. Nên đưa các cột ra sau xe hoặc làm mờ chúng cùng xe.
- **x_038 (55,5 s):** Nhãn đã đổi sang "tốc độ thật" nhưng trục khuỷu chưa nhoè. Đổi nhãn cùng lúc với lúc bắt đầu nhoè (x_039 thì đã khớp).
- **x_017–021, Buồng phao:** Phao vẫn nối bằng một thanh trượt trên ống giữa, không có chốt/càng đẩy kim phao (vẫn còn từ REVIEW1). Khe kim phao vẫn nhỏ, nên phóng to vùng kim phao thêm để đọc được "phao lên → kim đóng" trong 1 s.
- **x_017–018:** Đường chỉ của nhãn "phao" cắt ngang ống thông hơi. Sau khi sửa MUST 1, kiểm tra lại cho đường chỉ không chạm ống.
- **x_018–021:** "chiều cao phao ≈ 10,7 mm" đã đúng nghĩa (thông số phao, không phải độ sâu xăng). Có thể thêm chữ nhỏ "(thông số)" nếu muốn, nhưng không bắt buộc.
- **x_006–010, Họng khuếch tán:** Ống vẫn chiếm y≈600–960 nên nửa dưới khung trống. Có thể phóng to ≈1,3×.
- **x_005 (6 s):** Lúc zoom, bánh trước chạm mép phải (x≈1060) ở nửa dưới. Đó chỉ là bánh xe, không phải chữ hay bộ phận chính, nên chấp nhận được.
- **x_022–026:** Ống xăng từ bình chính chạy ngang sát đáy ống gió (y≈1070) và có thể bị đọc nhầm thành một phần ống gió. Có thể hạ ống xăng xuống hoặc đổi màu đậm hơn.

## Các quy tắc chung đã kiểm (đạt)

- **Một ý mỗi cảnh, tiêu đề + đúng một dòng phụ, ≤ 3 nhãn:** đạt ở mọi cảnh. Nhiều nhất là 2 nhãn + 1 số chính (x_014, x_018, x_025).
- **Cỡ chữ:** chữ nhỏ nhất ("chiều cao phao", "gió : xăng (khối lượng)", "họng mở hết") ≈15–16 px trong ảnh, tức ≈30–32 px ở khung thật. Tiêu đề ≈64 px, số chính ≈90 px.
- **Vùng an toàn:** mọi chữ nằm trong x≈120–880, y≈300–1240. Không có bộ phận hay chữ quan trọng nào dưới y 1500.
- **Thẻ kết:** từ x_043 (63 s) đến hết, ≥ 4,5 s. Đạt.
- **Dữ kiện:** 1.400 vòng/phút cầm chừng, ≈30 m/s, ≈ −0,5 %, 10,7 mm chiều cao phao, ≈15 mm họng, ba dải ga (xanh lá/vàng/cam), 3.000 vòng/phút, 14,7 : 1 theo khối lượng đều khớp research.md. Thứ tự xu páp (nạp phía bộ chế hoà khí) đúng.
