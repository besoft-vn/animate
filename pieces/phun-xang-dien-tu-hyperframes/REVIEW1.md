# REVIEW1 — Phun xăng điện tử (Vios 2NR-FE)

Người review độc lập. Chỉ xem 45 khung `review1/x_001…x_045.png` (1 khung / 1,5 s; toạ độ dưới đây là toạ độ khung gốc 1080×1920).

## Kết luận: **FIX**

Thứ tự câu chuyện đúng (xe → kim phun ở cổ hút → 2,5 ms so với hết ga → 4 xi lanh lần lượt → bơm + ống phân phối → ECU + cảm biến từng cái → oxy/14,7 → xe + ngắt xăng → thẻ kết 5,5 s). Các số 3 bar, 2,5 ms, 10 µL ≈ 1/5 giọt, 1 lần / 2 vòng, 14,7 : 1 khớp research. Không có điện áp cảm biến. Chữ nằm trong vùng an toàn x 120–888, y 288–1248, không có chữ dưới 30 px. Còn 4 lỗi phải sửa trước khi xuất bản.

## MUST (chặn xuất bản)

1. **Số chính "≈ 3 bar" đè lên ống xăng và đặt sai chỗ** — khung 25–26. Chữ ở x 120–410, y ≈ 1010–1080: chữ "bar" cắt qua đoạn ống đứng đi lên từ bơm (x ≈ 345), lại nằm sát mép trên bình xăng, cách xa đồng hồ áp suất là chỗ nó nói tới.
   → Sửa: đặt "≈ 3 bar" ngay cạnh đồng hồ (bên phải hoặc ngay dưới, khoảng x 700, y 1000) hoặc thay mặt đồng hồ bằng số đó. Không cho chạm ống hay bình.

2. **Cảnh "Tự hiệu chỉnh" có 3 vùng tranh chỗ, số chính rời khỏi chỗ nó nói tới** — khung 36–38. "14,7 : 1" nằm dưới khối máy (góc trái dưới, y ≈ 1170), trong khi 14,7 thực ra là vùng xanh của đồng hồ (góc phải trên) mà vùng đó không có số nào. Cảnh có 4 nhãn (giàu, nghèo, cảm biến oxy, xúc tác) cộng chữ ECU, quá giới hạn 3 nhãn. Nhìn 1 giây không biết nên nhìn đồng hồ, ống xả hay con số.
   → Sửa: đặt "14,7 : 1" ngay dưới tâm đồng hồ, có vạch chỉ vào vùng xanh. Bỏ chữ "giàu/nghèo" (màu đỏ/tím đã nói đủ) hoặc chỉ hiện nhãn "xúc tác" khi các chấm đổi màu. Làm mờ ECU và khối máy (~35 %) khi đồng hồ là điểm nhìn.

3. **"Euro 5 (2022)" thiếu ngữ cảnh Việt Nam (gây hiểu sai) và còn sót trên thẻ kết** — khung 42–45. Euro 5 ở châu Âu áp dụng từ 2009. 2022 là mốc **Việt Nam** áp dụng cho xe mới (research §6). Thẻ kết còn giữ con số này cùng nút "Video trước" và dòng phụ, nên có 2 điểm nhìn.
   → Sửa: viết "Euro 5 · VN từ 2022" trong cảnh 8. Thẻ kết chỉ giữ tiêu đề + một câu tóm vai trò ("Đo gió, đong từng giọt xăng") + nút video trước. Bỏ số Euro 5 ở thẻ kết hoặc cho nó thành dòng phụ cỡ nhỏ.

4. **Cảnh 4 xi lanh: số chính lặp nguyên dòng phụ, kèm một số [E] trình bày như sự thật** — khung 18–21. Dòng phụ "Mỗi kim phun 1 lần / 2 vòng" và số chính "1 lần / 2 vòng" ngay dưới nó giống hệt nhau. Thêm dòng "thứ tự phun 1-3-4-2", mà research ghi là [E] (§2.3, §11.5, chưa có tài liệu 2NR).
   → Sửa: đổi dòng phụ thành "Phun ngay trước kỳ nạp của từng máy". Giữ số chính "1 lần / 2 vòng". Bỏ "1-3-4-2" (hoặc chỉ để số thứ tự trên piston nhấp sáng theo lượt, không ghi thành chữ).

## SHOULD

- **Khung 6–10 (kim phun):** không có gì cho thấy "phun **trước khi** xu páp mở". Ở khung 7, xăng xuất hiện cùng lúc xu páp hé. Nên cho tia phun rơi lên xu páp đang đóng ≈ 1 s rồi mới mở, kèm nhãn tạm "phun trước khi xu páp mở" (thay "4 kim phun"). Số "4 kim phun" thuộc ý của cảnh 4 xi lanh hơn.
- **Khung 14–15:** "≈ 2,5 ms" vẫn sáng rõ khi hàng "không tải" đã mờ và hàng "hết ga" sáng. Người xem dễ tưởng 2,5 ms là của hết ga. Nên làm mờ số cùng hàng không tải, hoặc đặt số vào đầu thanh không tải. Vạch con trỏ trắng (x ≈ 520–610) cắt qua thanh "hết ga" và chạm nắp kim phun, nên rút ngắn vạch hoặc bỏ đi.
- **Khung 32–33:** "≈ 10 µL / ≈ 1/5 giọt" nằm sát cảm biến khí nạp (cách ≈ 30 px), như thể là số của cảm biến. Nên chuyển cạnh thanh xung trong ECU và thêm chữ "mỗi lần phun" (dòng phụ: "≈ 1/5 giọt · mỗi lần phun").
- **Dòng phụ khung 34–38** "Giữ đúng 14,7…" nói quá. Hệ thống dao động **quanh** 14,7, nên đổi thành "Giữ quanh 14,7 phần khí : 1 xăng".
- **Xe (khung 1–5, 39–45)** có dáng sedan vuông thập niên 80 (mui thẳng, đuôi dài), không giống Vios XP150 (mui cong liền, đuôi ngắn, đèn vuốt). Nên chỉnh đường mui/đuôi cho gần Vios.
- **Khung 40:** thanh xung đầy khi tăng tốc nhưng không có chữ. Nên thêm nhãn ngắn "đạp ga" (đối xứng với "0 µL · ngắt xăng" ở khung 41) để so sánh trước/sau đọc được trong 1 s.
- **Khung 12:** kim phun lệch trái, nửa phải màn hình trống. Có thể dời kim phun vào giữa, đặt thanh xung phía trên.
- Nhãn tốc độ hợp lý: ×140 (cảnh kim phun) và ×35 (4 xi lanh) khớp nhịp piston ở 700 v/ph, ×100 hợp với xung 2,5 ms, "tốc độ thật" ở cảnh xe và cuối cảnh 4 xi lanh. Không cần sửa.
