# REVIEW 2: Hộp số tự động ô tô (3D, 97,6 s)

Người duyệt độc lập, vòng 2. Bản dựng được duyệt là `renders/final.mp4` của commit `686039e`.

**Đã xem:**
- Khung tự trích vào `scratchpad/atr2`:
  - cứ 1,5 s một khung cho 0–45 s (`a01–03`) và 77,5–97,6 s (`c01–02`);
  - cứ 0,5 s một khung cho cú máy 45–61 s và cảnh 11 61–77,5 s (`b01–07`);
  - 4 khung/s cho lúc vào thẻ kết 92,5–95 s (`card`);
  - ảnh độ phân giải đầy đủ ở 4,6 / 32 / 41,5 / 53,5 / 56 / 58,5 / 60 / 70 / 95,5 s;
  - ảnh phóng to cụm đĩa ở 67,8 s và 70 s (`z.png`).
- Mã và tài liệu: README (mốc cảnh mới), `git diff HEAD~1 --stat`.
- Đo lại: ebur128, silencedetect, stillcheck, layoutcheck, dò cắt cảnh trong cú máy, `facebook.md`.

## Kết luận: **FIX** (còn 1 MUST, ở cảnh 11)

Vòng này sửa được nhiều:
- Màu đường lực trong cú máy đã đúng nghĩa.
- Bộ Ravigneaux đã đọc được.
- Thẻ kết có xe.
- Ga và phanh đã đúng chỗ.
- Biến mô đã có hai quạt khác màu.

Còn lại một lỗi đúng vào ý chính của cảnh 11 "Mỗi số đóng 2 phần tử". Các **ly hợp A, B, E đang đóng vẫn xám**. Trong khi đó, đĩa trong của **phanh C, D đang mở lại sáng cam**, vì chúng quay theo bộ phận nằm trên đường lực. Người xem vì vậy thấy sáng sai cụm.

### Đo lại: đều đạt
| Hạng mục | Kết quả |
|---|---|
| Tổng thời lượng | 97,6 s (≤ 180 s) |
| Thẻ kết | Đọc được từ ≈ 93,5 s đến 97,6 s, ≈ 4,1 s (vừa đủ ≥ 4 s) |
| Âm lượng | −15,1 LUFS, LRA 6,7, đỉnh −1,0 dBFS |
| Đoạn lặng > 1 s | Không có |
| stillcheck | PASS |
| layoutcheck | PASS |
| Cú máy 45–61 s | Không có khung nào điểm đổi cảnh > 0,12, tức không cắt |
| `facebook.md` | 360 ký tự, 5 hashtag không dấu, có #Animation |
| Bảng phần tử đóng (cảnh 11) | Đúng từng số: 1 = A D, 2 = A C, 3 = A B, 4 = A E, 5 = B E, 6 = C E, R = B D. Tỉ số 4,17 … 0,69, −3,40 |
| Nhãn tên vật trong cú máy | Còn 1: "phanh D". Đã bỏ "bánh đà" và "ly hợp A" |
| Cảnh 13 | Số 6 hiện 90,9–93,0 s (≈ 2 s); đồng hồ nền đặc; kim tụt ở mỗi lần lên số |

---

## Đối chiếu MUST của REVIEW1

| MUST | Trạng thái | Bằng chứng |
|---|---|---|
| M1. Cú máy ở tốc độ thật | **Đạt** (còn rối, xem S1) | Xem chi tiết ngay dưới bảng |
| M2. Ravigneaux | **Đạt** | 41,5 s: nhìn dọc trục, vành 85 răng gần tròn. 3 bánh răng dài (be) ăn khớp vành răng, 3 bánh răng ngắn (xanh) cách vành ≈ 16 mm, đúng hình học. Số chính cách vành ≈ 60 px |
| M3. Cảnh 11 | **Chưa đạt**, xem M1 mới | Phanh đỏ rõ. Có đường dẫn từ chữ tới cụm. Khung chữ A–E đã cách vỏ ≈ 30 px |
| M4. Thẻ kết | **Đạt** | 95,5 s: xe nằm dưới thẻ, không còn cây đè. Bánh xe xuống tới y ≈ 1.580, xem S4 |
| M5. Ga và phanh | **Đạt** về vị trí | 4,6 s: phanh treo bên trái, ga (kiểu sàn) bên phải. Cảnh còn tối, xem S2 |
| M6. Biến mô | **Đạt** | 13,5–17 s: bánh bơm cam đồng, tua-bin xanh, có vành lõi |

Chi tiết M1:
- 48–50 s: tua-bin vẫn thấy, thành đĩa xanh mờ.
- 53,5 s: bộ hành tinh trước nằm giữa khung, mặt trời cố định màu đỏ.
- 55–57 s: phanh D màu đỏ, có nhãn.
- 60 s: trục ra và mặt bích màu xanh lá.

---

## MUST

### M1 (mới, thay M3 cũ). Cảnh 11 (61–77,5 s): ly hợp đang đóng không sáng, phanh đang mở lại sáng cam
- **So sánh `z.png`:** số 3 (A + B, 67,8 s) và số 4 (A + E, 70 s).
  - Cụm A/B (hàng trên, y ≈ 880–960) và cụm E (trong tang trống xanh lá, y ≈ 1.200–1.270) đều **xám**. Chỉ có chấm xanh lơ ở đầu đường dẫn cho biết cụm nào đang đóng.
  - Ngược lại, ở số 3 cả hai hàng phanh C và D (y ≈ 965–1.090) có đĩa **cam rực**. Ở số 4, hàng D cũng cam.
  - Nguyên nhân: đĩa trong của phanh lắp trên S3 / cần dẫn, nên ăn màu đường lực của bộ phận đó. Về cơ khí thì đúng, nhưng trên hình lại thành "phanh C, D đang sáng" đúng lúc hàng chữ ghi A + B.
  - README ghi "cụm khác mờ 30 %", nhưng trên khung không thấy cụm nào mờ.
  - Cảnh này chỉ có một ý, nên lỗi này làm hỏng chính ý đó.
- **Sửa:**
  1. Ở cảnh 11, cụm ly hợp đang đóng (`ap ≥ 0,5`): đĩa ma sát và đĩa thép `emissive #38d8ff`, cường độ ≥ 1,2.
  2. Mọi đĩa của cụm **không** đóng (cả đĩa trong): không nhận màu đường lực, mờ còn 0,3. Chỉ trục, bánh răng và tang trống giữ màu cam.
  3. Kiểm tra lại bằng ảnh phóng to ở số 3, 4 và 5: phải thấy đúng 2 cụm sáng.

---

## SHOULD

### S1. Cú máy 55–60 s: rối ở tốc độ thật; số chính đè lên Ravigneaux
- Builder đã tự nhận chỗ này.
- **Đỏ quá nhiều:** ở 56 s và 58,5 s, các mảng đỏ (phanh D, hai tấm cần dẫn, moay-ơ) chiếm gần nửa khung.
- **Vành răng bị cắt:** vành răng 85 răng (xanh lá) bị nêm cắt bỏ phía camera. Màu xanh lá vì vậy chỉ thấy ở tang trống ra và trục ra.
- **Số đè vật:** khung "4,17 : 1" (x 110–525, y 570–720) đè lên bánh răng hành tinh và tấm cần dẫn ở 57–61 s.
- **Gợi ý:**
  - giảm cường độ đỏ còn ≈ 0,3 trên mặt lớn của phanh D và giữ viền đỏ rõ;
  - thu hẹp nêm cắt trong đoạn 57–61 s để vành xanh lá ôm quanh bánh răng hành tinh;
  - dời số chính xuống y ≈ 1.250, hoặc nâng vật lên 120 px.

### S2. Cảnh 2 (4,5–6 s): tối, vô lăng nằm dưới chữ
- Builder đã tự nhận chỗ này.
- Khung 4,6 s gần như đen. Vành vô lăng chạy ngang ngay sau dòng tiêu đề và dòng phụ, làm giảm tương phản. Bàn đạp ga chỉ sáng từ ≈ 5 s.
- **Gợi ý:** thêm một đèn hắt mềm vào khoang chân, hoặc tăng `environmentIntensity` cho cabin. Hạ camera ≈ 0,1 m để vành vô lăng nằm dưới y 560.

### S3. Cảnh 7 (28–34 s): chữ đè lên bộ hành tinh (lỗi mới)
- Khung 32 s:
  - nhãn "bộ hành tinh" (x 410–700, y 1.190–1.240) nằm giữa bộ bánh răng, che bánh hành tinh và mặt trời;
  - khung chú thích màu (y 760–818) chạm mép trên vành răng (y ≈ 815).
- **Gợi ý:** đặt nhãn ra ngoài vật (bên trái, y ≈ 1.300) với đường chỉ dài hơn; hạ vật xuống ≈ 40 px.

### S4. Thẻ kết (93,5–97,6 s): bánh xe xuống y ≈ 1.580
- Khung 95,5 s: xe là vật chính, nhưng phần thấp nhất của xe nằm trong vùng che của Reels (y > 1.500).
- **Gợi ý:** nâng điểm nhìn ≈ 0,3 m, hoặc thu fov 34 → 31, để bánh xe nằm trên y 1.480 như README đã ghi.

### S5. Cảnh 11: đường dẫn cắt ngang hình hộp số
- Builder đã tự nhận chỗ này.
- Đường từ chữ E (ở các số 4, 5, 6) chạy chéo qua cụm C, D và Ravigneaux rồi mới tới cụm E.
- **Gợi ý:** đi dây vuông góc. Từ chữ đi xuống dọc mép trái vỏ (x ≈ 560), rồi rẽ ngang vào cụm.

### S6. Cảnh 9 (39,5–45 s): hai mặt trời vẫn khó phân biệt
- Sau cần dẫn trong mờ chỉ thấy một khối hồng ở tâm.
- **Gợi ý:** tăng độ sáng S2 (cam) và S3 (đỏ) lên 0,4. Lệch camera thêm ≈ 10° để thấy hai bánh so le theo trục.

---

## Những điểm builder tự nhận còn dở
- **M1, cú máy:** dừng hình thì đọc được, chạy thật thì còn rối. Mức này chấp nhận được (S1).
- **M3, cảnh 11:** đường dẫn cắt ngang hình (S5). Lỗi lớn hơn mà builder chưa thấy là ly hợp không sáng, còn phanh mở lại sáng cam (M1 mới).
- **M5, cảnh 2:** vô lăng và táp lô tối, một phần nằm dưới dải tiêu đề (S2). Vị trí ga và phanh đã đúng.
