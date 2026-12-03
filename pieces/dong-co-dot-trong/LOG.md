# LOG — Động cơ đốt trong hoạt động như thế nào? (02/12/2026, làm theo yêu cầu riêng của anh)

Yêu cầu: "không cần nhiều chi tiết, nhưng mỗi chi tiết phải giống thực tế nhất có thể, và minh hoạ chuyển động phải giống chuyển động thật".

## Cách làm
- Một mặt cắt động cơ duy nhất (props.engine) chạy theo MỘT góc chu trình PHI(t): tay quay–con trượt đúng công thức (l/r = 3,5), trục cam nửa tốc độ, biên dạng vấu cam suy ra từ đường nâng xu páp, cò mổ, thời điểm xu páp thật (nạp mở 10° trước ĐCT, đóng 50° sau ĐCD; xả mở 45° trước ĐCD, đóng 10° sau ĐCT), đánh lửa 10° trước ĐCT, áp suất đỉnh ~14° sau ĐCT rồi giảm theo p ~ V^-1,3. Kích thước theo Honda Wave 110 (50 × 55,6 mm, nén 9:1).
- Cảnh đường phố (agent): xe Wave tỉ lệ thật (0,37 px/mm), bánh lăn không trượt.
- Chỉ 2 morph (đường → mặt cắt, mặt cắt → đường); các beat trên mặt cắt nối liền, một camera liên tục; SLAM ở kỳ nổ giữ nguyên camera.

## Review
- Review độ thật #1 (review-realism-1.md): 6 MUST-FIX (bugi đè xu páp xả, mũi tên trong kim loại, lực ở ĐCT, xích xuyên xi lanh, vấu cam, bộ đếm) → sửa.
- Review độc lập 6b (review6b.md): 8 MUST-FIX → sửa hết; vòng kiểm lại: 8/8 PASS.
- Tự động: cuts/morphs on grid PASS, narration PASS, text PASS, dead beats PASS, motioncheck + stillcheck PASS, loudest 100 ms trong payoff (31,7 s), −14,1 LUFS; story arc 5/6 (silence — chủ ý, 5d).
- Còn yếu: mũi tên áp suất dài ra theo cột khí (độ dày mới là lực); nhãn tag "thẳng → quay" che cửa nạp 45,5–49 s; xi lanh ngoài đường nghiêng ~80° còn mặt cắt đứng thẳng.
- Sự cố: ổ đĩa đầy (frames của 17 tập cũ) làm Chromium sập khi export → đã xoá frames tạm.
