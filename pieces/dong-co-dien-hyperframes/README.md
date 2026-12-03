# Động cơ điện một chiều — bản HyperFrames thử (không lồng tiếng, chỉ âm có cao độ + nhạc nền nhẹ)

Nhìn dọc trục một động cơ chổi than cỡ động cơ đồ chơi: vỏ thép, 2 nam châm (N trái, S phải), rotor, cổ góp, chổi than, pin.
- Lực F = I·L × B: ⊗ (vào màn hình) bị đẩy xuống, ⊙ (ra) bị đẩy lên → rotor quay theo chiều kim đồng hồ; khe cổ góp đi qua chổi than đúng lúc cuộn dây dựng đứng (cánh tay đòn = 0) và đảo chiều dòng → lực không bao giờ đổi chiều quay; tia lửa nhỏ ở chổi than mỗi lần đổi phiến.
- 1 vòng dây có điểm chết (mô-men ~ |cos θ|) → rotor 3 cực luôn có mô-men; các cực phía trên là N (bị nam châm S bên phải hút), phía dưới là S.
- Khởi động: dòng = (V − kω)/R lớn lúc đứng yên, giảm khi quay nhanh; thêm tải → chậm lại, dòng tăng; đảo cực pin → dòng, lực và chiều quay đảo (lúc đầu dòng đảo hãm động cơ).
- `motor-time.js`: tốc độ rotor là đại lượng gốc, góc = tích phân; dùng chung cho hình và tiếng.
- `tools/audio.mjs`: KHÔNG có lớp tiếng ồn. Tiếng rít động cơ có cao độ = số lần đổi phiến mỗi giây (tốc độ thật tương đương), trầm xuống khi có tải; khi làm chậm thì mỗi lần đổi phiến là một tiếng "tích" gỗ; chuyển cảnh bằng tiếng lướt có cao độ; nhạc nền La thứ 84 BPM rất nhẹ.
