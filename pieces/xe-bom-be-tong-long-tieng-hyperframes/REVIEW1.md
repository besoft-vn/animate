# REVIEW 1 — Xe bơm bê tông, bản lồng tiếng (3D, dọc, 119,8 s)

Người duyệt độc lập, không tham gia làm phim. Bản được xem: `renders/upload.mp4` (1080×1920, 30 fps, 3594 khung). Toạ độ theo khung 1080×1920.

## Kết luận: **FIX** (1 lỗi hình, chỉ cần dựng lại đoạn ngắn)

Hình khớp lời, cơ cấu đúng, không thấy gì chạy ngược. Lỗi phải sửa là một cú nhảy hình trong một khung, nằm ngay trong cú máy liền theo dòng bê tông.

## Phải sửa

### 1. 84,77 s (khung 2542 → 2543): mặt phễu nhảy hình trong cú máy liền
- **Thấy gì:** lưới và mặt bê tông đang mờ dần thì đổi hẳn trong đúng một khung. Đá sẫm rõ nét thành mảng trắng đục, thanh lưới nhạt đi, ống chữ S vàng sáng lên. Vùng đổi chiếm khoảng nửa giữa màn hình, đúng chỗ đang nhìn.
- **Đo:** chênh lệch của khung này là 10,0, hai khung bên cạnh là 6,7 và 6,2.
- **Vì sao phải sửa:** đây là cú máy đắt nhất phim và phải liền mạch, nên một cú chớp giữa lúc tan hình trông như lỗi dựng.
- **Nguyên nhân có thể:** hàm `set()` của `part()` trong `models.js` tắt `depthWrite` và `castShadow` khi độ mờ xuống dưới 0,6. Tôi đọc mã chứ chưa thử sửa.
- **Gợi ý sửa:** giữ `depthWrite` không đổi suốt lúc mờ cho `A.full` và `A.grateP` (tham số `keep` có sẵn), rồi xem lại từng khung 84,4–85,2 s. Nếu bóng đổ vẫn nhảy thì đổi bóng ở lúc vật đã gần trong suốt.
- **Bản không lời** có cú nhảy tương tự về số đo ở khoảng 52,07 s (12,0 so với 8,9 và 8,1). Tôi đã bỏ sót khi duyệt bản đó.

## Nên sửa (không bắt buộc)

1. **72,27 s (khung 2168):** máy quay giật một khung, khoảng 1 px ở hộp nước và nhiều hơn một chút ở phía dưới, trong lúc máy gần như đứng yên. Có vẻ do đổi công thức máy ở `t > T.con5 + 0.2` trong `xb-time.js`; nên cho hai công thức khớp nhau tại điểm đổi.
2. **42,1–42,4 s:** khi ống chữ S mọc ra, một mẩu trục xám lơ lửng trên thành phễu khoảng 8 khung trước khi tay đòn vàng tới nơi. Nên cho mẩu trục hiện sau tay đòn.
3. **26,2–27 s:** xi lanh thứ hai hạ xuống phía sau tiêu đề. Chữ vẫn đọc được.
4. **Khoảng 78,4 s:** bóng của ca-bin trên nền biến mất đột ngột khi ca-bin mờ đi. Nhỏ, có thể cùng nguyên nhân với lỗi phải sửa.
5. **81–83 s:** nền của nhãn "máy bơm dầu" hẹp hơn chữ vài điểm ảnh ở bên phải.
6. **71,95–72,05 s, âm thanh:** nền tụt xuống khoảng −64 dB rồi bật lại khoảng 17 dB trong 0,1 s. Trong `voice.json`, "pít" và "tông" có độ dài bằng 0 (cùng ở 72,04 s), nên bộ hạ nền tính sai. Giọng đọc đang ở khoảng −20 dB nên có thể che được.
7. **Phụ đề:** vài khối ngắt giữa cụm từ, ví dụ khối 7–8 ("nên / dòng chảy"), 23–24 ("ống / chữ S"), 19–20 ("hai xi / lanh dầu"). Khối 3 và 4 có dòng chỉ một chữ.

## Trả lời từng mục

### 1. Lời và hình: khớp
| Lời | Thấy trên hình |
|---|---|
| "đặc sệt… đầy đá" (1,3–2,8 s) | Cận cảnh máng, lưới, đá trong phễu |
| "hai mươi bảy mét" (6,1–6,8 s) | Vạch đo và "≈ 27 m" |
| "lùi… hút", "tiến… đẩy" (14,5–18 s) | Pít tông lùi, xi lanh đầy; rồi tiến, ống chảy |
| "không có gì đẩy", "chạy rồi lại dừng" (21–24,6 s) | Đồ thị về 0, rồi lên, rồi dừng |
| "đặt thêm một xi lanh" (25,9–27,4 s) | Xi lanh thứ hai hạ xuống |
| "chỉ có một đường ống", "rơi trở lại phễu" (34,4–39,8 s) | Vòng sáng và nhãn; bê tông đổ vào phễu, có mũi tên |
| "ống cong hình chữ S", "lắc qua lại" (41,4–48,2 s) | Ống mọc ra; đầu tự do lắc sang rồi về |
| "áp sát", "hút đầy" (51,4–57 s) | Ống ở bên đẩy; bên kia hở và hút |
| "gần như không ngừng" (62–62,8 s) | Một lượt đẩy dài, chưa dừng |
| "hai xi lanh dầu", "thanh thép", "hộp nước" (68,4–77 s) | Viền sáng, cần sáng, nước sáng |
| "động cơ", "máy bơm" (79,1–83 s) | Động cơ sáng, bơm sáng, dầu chạy |
| "năm mươi mét", "vòi mềm", "hướng vòi" (96–101 s) | "≈ 50 m"; nhãn vòi; thợ đưa vòi sang trái |
| "dang rộng", "chống chắc" (106,6–109 s) | Bốn chân dang, chạm tấm kê |

### 2. Chiều chuyển động: không thấy gì chạy ngược
- **Từ khung liên tiếp:** quạt quay thuận chiều kim đồng hồ nhìn từ trước. Dầu chạy từ bơm tới xi lanh. Đá trong ống trên cần đi lên so với đai ống. Pít tông tiến đúng chiều đẩy.
- **Từ dải khung thưa hơn (cách 2–15 khung):** cánh khuấy, ống chữ S và các lượt hút, đẩy.
- **Thùng trộn:** chuyển động quá nhỏ trong dải tôi cắt để tự xác nhận. `tools/simcheck.mjs` báo quay một chiều, vạch chạy về miệng thùng.

### 3. Kỹ thuật: đúng
- Hai xi lanh ngược pha. Ống chữ S ở bên đang đẩy trong mọi lượt đẩy tôi xem. Lúc 47,3–49 s ống lắc khi hai pít tông đứng yên; đó là đoạn minh hoạ.
- Hộp nước nằm giữa xi lanh dầu và xi lanh bê tông. Bơm dầu nhận sức từ động cơ qua trục và hộp số.
- Bốn chân chạm tấm kê trước, sau đó cần mới nâng (`simcheck`: chân xong 108,55 s, cần từ 108,60 s).

### 4. Cú máy liền và các chỗ nối
- **83,4–101,5 s:** ngoài lỗi 84,77 s, không thấy nhảy hình hay máy xuyên vật. Bê tông đọc ra là đi lên, vì đai và sàn trôi xuống nhanh hơn đá.
- **24,9–27,5 s; 41–43,3 s; 62,5–63,5 s:** liền, không có vết nối. Còn mẩu trục lơ lửng ở mục 2 phần nên sửa.

### 5. Chữ
- Đọc được, đúng chính tả, không bị vật che, không có chữ quan trọng ở vùng nút Reels.
- Thẻ kết từ khoảng 115,4 s tới 119,8 s, tức khoảng 4,4 s. Đủ hết các dòng từ khoảng 116,4 s, còn khoảng 3,4 s.

### 6. Âm thanh (chỉ đo, **không nghe được**)
- −15,0 LUFS, đỉnh −3,4 dBFS. Không có khoảng lặng nào từ 0,3 s trở lên dưới −45 dB.
- Giọng cao hơn phần còn lại trung bình 19,7 dB, thấp nhất 10,8 dB ("sạch" 75,24 s; "áp" 51,42 s), đo toàn dải trên các tệp tách do `tools/audio.mjs` tạo ra ở thư mục tạm.
- **Nền nhấp nhô:** có 20 cửa sổ đo mà nền đổi từ 9 dB trở lên trong 0,1 s ở gần chỗ giọng nghỉ. Rõ nhất là 39,80–39,90 s (−45 lên −24 dB). Phần lớn vẫn thấp hơn giọng trên 10 dB, nên tôi không xếp vào lỗi. Cần người nghe thử 39,8 s; 72,0 s; 109,4 s.

### 7. Phụ đề và bài đăng
- Phụ đề khớp từng chữ với `voice/script.json`, thời gian khớp `voice.json`.
- `facebook.md`: 351 ký tự, 5 hashtag không dấu, có #Animation.

`channel/stillcheck.py`: PASS. `tools/simcheck.mjs`: OK.

## Không kiểm tra được
- Chất giọng, độ tự nhiên, và nền nhấp nhô có gây khó chịu hay không.
- Nguồn kỹ thuật không tra lại lần này; dựa vào phần đã đối chiếu ở bản không lời và `research.md`.
- Chưa mở `final.mp4` và `phone-720.mp4`.
