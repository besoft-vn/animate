# Lệnh của lịch video dài (từ 06/12/2026: thứ 2 và thứ 5)

- **Lịch sản xuất** "Vạn vật vận hành — video dài (thứ 2 & thứ 5)" (trig_01DHmjDeYcjAPte7Pzpk8XVs):
  - Cron `CRON_TZ=Asia/Ho_Chi_Minh 54 7 * * 1,4`.
  - Làm theo `channel/DAILY-LONG.md` và `channel/LONGFORM.md`; mẫu là `pieces/mua-long/`.
  - Chủ đề lấy từ `channel/topics-long.md` (dòng hạng A đầu tiên chưa có ✅).
- **Lịch gửi** "Gửi video dài cho anh" (trig_0145yyaat9UofC3iaMTQnFWG):
  - Cron `CRON_TZ=Asia/Ho_Chi_Minh 27 11 * * 1,4`, chạy trong phiên quản lý.
  - Kiểm tra lại mỗi 30 phút, tới 15:00.
  - Gửi mp4 và thumbnail, khối 🎬 YouTube và khối 📣 Facebook.

Lệnh đã nạp vào các lịch là bản chính; khi sửa lệnh thì cập nhật cả file này.

---

## Lưu trữ: lịch video ngắn hằng ngày (đã dừng 06/12/2026)

# Lệnh của lịch chạy hằng ngày (đã nạp vào lịch "Vạn vật vận hành — video hằng ngày", 7:54 sáng giờ VN)

Lịch có repo besoft-vn/animate (nhánh push được chỉ định: `claude/magical-bardeen`), connector ElevenLabs, môi trường có bí mật mạng ElevenLabs và RCLONE_DRIVE_TOKEN. Mỗi lần chạy: lấy nhánh `claude/magical-bardeen` (tạo từ `main` nếu chưa có), gộp `main` vào (quy tắc/công cụ mới — phiên quản lý review rồi merge vào main), làm theo `channel/DAILY.md`, lưu Drive, push lên `claude/magical-bardeen`, gửi video cho người dùng.

Phiên quản lý (tay) làm việc trên `claude/nifty-keller-b05bpw`; khi cần xem các tập tự động, đọc từ `origin/claude/magical-bardeen`.
