# Lần chạy tự động — một video dài (~5 phút, 16:9, sketchbook)

Bạn là **quản lý team agents** của kênh "Vạn vật vận hành như thế nào". Lần chạy này tự động: không hỏi người dùng giữa chừng; bạn tự duyệt các bước kiểm tra nhưng phải làm đủ.

Đọc trước:
- `channel/LONGFORM.md`: phương pháp, khung 11 nhịp, luật hình, bài học §8.
- `channel/research-longform.md` §7: checklist.
- Video mẫu đã đạt: `pieces/mua-long/`. Gồm: `script.py`, `brief.md`, `AGENT_BRIEF.md`, `shared/`, `mkch.sh`, `assemble.sh`, `youtube.md`, `thumb/`.

## 0. Chuẩn bị
- `bash channel/setup.sh` (font Pangolin, faster-whisper).
- Kiểm tra credit ElevenLabs: cần ≥ 5.000 ký tự. Dùng connector (`account_get_usage`) nếu có. Nếu không có connector thì dùng `tts-elevenlabs.mjs` (key nằm trong bí mật mạng; biến `ELEVENLABS_API_KEY` trống là bình thường).
- Không đủ credit thì dừng ở bước 3 và báo ❌.

## 1. Chủ đề
- Lấy dòng hạng A đầu tiên chưa có ✅ trong `channel/topics-long.md`. Dùng dàn ý mẫu nếu có.
- Slug: `<chu-de>-long`, không dấu. Tạo `pieces/<slug>/` bằng cách copy khuôn từ `pieces/mua-long/`:
  - copy: `shared/`, `mkch.sh`, `assemble.sh`, `AGENT_BRIEF.md`;
  - không copy: các chương, `voice`, `renders`.

## 2. Nghiên cứu (1 agent)
- Agent web-check ghi `research.md` (tiếng Việt, có URL). Nội dung:
  - số liệu làm tròn để đọc;
  - ngộ nhận phổ biến;
  - ví dụ ở Việt Nam;
  - thuật ngữ;
  - bảng claims;
  - cách đọc số.
- Nhắc agent: chốt luôn cách đọc mỗi con số, để lời đọc và nhãn trên hình khớp nhau.

## 3. Kịch bản lời → giọng (bạn)
- Viết `script.py` theo khung 11 nhịp, chia 5–6 chương. Mỗi chương 25–70 s, mỗi câu ≤ 20 âm tiết. Tổng **780–880 âm tiết**: chạy `python3 script.py` để đếm.
- Bắt buộc có:
  - mở đầu bằng nghịch lý;
  - lời hứa và "món quà cuối";
  - ngộ nhận rồi "Nhưng…";
  - câu giữ người xem ở khoảng 2:20;
  - payoff trả lời câu mở đầu;
  - tóm tắt 3 ý;
  - quay lại hình mở đầu;
  - giới thiệu video sau (chủ đề kế tiếp trong topics-long).
- Kiểm từng con số với `research.md`. Rồi chạy:
  - `python3 script.py --write`
  - `./mkch.sh N chN-slug "Tên chương"` cho từng chương
  - `tts-elevenlabs.mjs lines <chương>` cho từng chương
  - `voice.mjs <chương>` cho từng chương (chạy song song được)
- Không dùng eleven_multilingual_v2.

## 4. Thế giới hình
- Viết `shared/props.js`: helper riêng cho chủ đề (các vật chính, nhân vật `hero()`, ý nghĩa màu). Render thử một still có mọi helper để kiểm tra trước khi giao.
- Viết `brief.md`: thế giới hình chung và bảng A/V từng câu, như mẫu.
- Sửa `AGENT_BRIEF.md` nếu cần: bố cục chung cho cảnh mở đầu và cảnh gọi lại ở cuối, kèm các lỗi hay gặp ở LONGFORM §8.

## 5. Hoạt hình (mỗi chương một agent, song song)
- Giao mỗi agent một chương: "đọc và làm đúng `pieces/<slug>/AGENT_BRIEF.md` với <CH> = …".
- Agent xong chương nào thì export chương đó ngay, tuần tự từng chương: `./assemble.sh --render --only <ch>`.

## 6. Ghép và kiểm tra
- `./assemble.sh` → `renders/long.mp4`, `long.srt`, `chapters.txt`. Kiểm tra:
  - ebur128 trong khoảng −15…−13 LUFS;
  - `silencedetect n=-40dB:d=1.2` không có đoạn nào;
  - `python3 channel/stillcheck.py renders/long.mp4` PASS.

## 7. Review độc lập (bắt buộc)
- Làm contact sheet mỗi 3 s vào `review6b/` (lệnh ffmpeg như ở mua-long), kèm `long.srt`.
- Giao cho MỘT agent MỚI, không đọc code, với checklist: khoa học, lời ↔ hình, chữ bị cắt / chồng / lọt dải y > 960, chỗ nối chương, màu = nghĩa, font.
- Gửi MUST-FIX về đúng agent chương (SendMessage). Export lại chương đó, ghép lại, nhờ reviewer soát lại đúng các chỗ đã sửa. Lặp tới khi hết MUST-FIX.

## 8. Đóng gói và giao
- `youtube.md`: tiêu đề ≤ 60 ký tự, 2 tiêu đề dự phòng, mô tả, chương mục lấy từ `chapters.txt`, nguồn, 5 hashtag.
- `thumb/` → `thumbnail.png` 1280×720.
- Giao:
  - `deliver/YYYY-MM-DD — <Tiêu đề>.mp4`
  - `.srt` cùng tên
  - `thumbnail.png`
- Lưu Drive: `bash channel/upload-drive.sh "<file>"` cho cả 3 file.
- Đánh dấu ✅ trong `topics-long.md` (ngày, slug).
- Ghi `LOG.md`: số đo, các MUST-FIX đã sửa, chỗ yếu nhất.
- Commit, push lên nhánh được chỉ định. Không commit video.
- **Tin nhắn cuối** (đây là thông báo đẩy):
  - Dòng đầu: `✅ Video dài DD/MM: <tiêu đề> — đã lưu trên Drive`.
  - Tóm tắt ngắn: thời lượng, chương mục, số đo, lỗi review đã sửa, chỗ yếu nhất, credit ElevenLabs còn lại, chủ đề lần sau.
  - Rồi khối `🎬 YouTube` (tiêu đề + mô tả, copy từ youtube.md).
  - Rồi khối `📣 Bài đăng Facebook`: ≤ 400 ký tự, đúng 5 hashtag không dấu, có #Animation, mời xem video trên YouTube.
- Nếu hỏng: vẫn commit những gì có, dòng đầu là `❌ Video dài DD/MM chưa xong: <dừng ở đâu>`.
