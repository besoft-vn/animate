# Hệ thống khởi động — máy đề (HyperFrames)

Video dọc 54 giây, không lời. Máy đề Toyota 1NZ-FE (12 V 0,8 kW, giảm tốc hành tinh) cạnh vỏ bánh đà và ắc quy 12 V.

- Ngoài → cắt đôi: rơ le gài (cuộn hút, cuộn giữ, lõi thép, đĩa tiếp điểm, cực 30/50/C), càng gạt, khớp một chiều, bánh răng đề 9 răng, bộ hành tinh, phần ứng, cổ góp, chổi than, cuộn kích từ, vành răng (nhãn ngắn); tách rời rồi lắp lại.
- Bước 1, gài bánh răng: dòng điều khiển (xanh) vào cực 50 qua hai cuộn, từ trường kéo lõi, càng gạt đẩy bánh răng theo rãnh xoắn vào vành răng (hành trình bánh răng vẽ phóng to ≈1,5 lần để thấy rõ khe hở lúc nghỉ).
- Bước 2, quay máy: đĩa nối 30–C, dòng lớn ≈150 A (cam) vào mô-tơ, cuộn hút hết dòng (vẽ xám, 0 A), chỉ còn cuộn giữ; hành tinh ≈5 : 1, bánh răng đề – vành răng ≈12,8 : 1; ắc quy tụt về ≈10 V; động cơ ≈200 vòng/phút.
- Bước 3, máy nổ: mặt cắt khớp con lăn — khi đề con lăn kẹt ở đầu hẹp; máy nổ (≈700 vòng/phút) vành trong quay nhanh hơn, con lăn lăn về đầu rộng ép lò xo; không có khớp: phần ứng ≈45.000 vòng/phút. Hình nhỏ bên dưới chỉ vị trí khớp trong máy đề. Đồng hồ: sau khi nổ, còn gài thì ≈11 V / ≤50 A (thử không tải Toyota); nhả chìa thì 0 A, ắc quy được sạc ≈14 V (ước lượng).
- Bước 4, nhả chìa: lò xo đẩy lõi về, đĩa tiếp điện mở, càng gạt rút bánh răng ra.
- Kết (42,6–54 s): mặt cắt đầu động cơ — máy đề → bánh đà → trục khuỷu → piston (từng mắt xích sáng lên, chậm lại); "động cơ không tự quay → phải quay ≈200 vòng/phút". 47–48 s: một giây đề ở tốc độ thật, rồi bugi đánh lửa, máy nổ; 48,2 s nhả chìa, bánh răng đề rút ra, máy đề xám 0 A; động cơ tự chạy ≈700 vòng/phút, ắc quy ≈14 V đang sạc. Thẻ cuối: "Máy đề: mồi cho động cơ tự chạy · quay ≈1 giây → động cơ tự nổ", ghi chú đề ≤ 10 giây/lần, nghỉ 1 phút.
- Âm thanh kết: tiếng rít ăn khớp tắt khi máy nổ; tiếng nổ không tải là âm có cao độ ở tần số nổ thật 2 × 700/60 ≈ 23 Hz kèm hoạ âm.
- Các cảnh làm chậm ≈217 lần (phần ứng 1 vòng/giây trên hình, thật ≈12.800 vòng/phút).
- Đồng hồ chung: `kd-time.js`. Âm thanh: `node tools/audio.mjs` rồi chuẩn hoá (volume 8 dB + alimiter → −15,3 LUFS). Tiếng rít ăn khớp ở tần số thật 115 × 200/60 ≈ 383 Hz, nhịp nén 6,7 Hz.
- Số liệu và nguồn: `research.md` (số vành răng 115 và tỉ số hành tinh là ước lượng, nên trên hình ghi "≈"). Bài Facebook: `facebook.md`.
