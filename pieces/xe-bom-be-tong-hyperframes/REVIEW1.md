# REVIEW 1 — Xe bơm bê tông (3D, dọc, không lời, 92,5 s)

Người duyệt độc lập, không tham gia làm phim. Bản được xem: `renders/upload.mp4` (1080×1920, 30 fps, 92,5 s).
Toạ độ là điểm ảnh của khung 1080×1920.

## Kết luận: **FIX** (2 lỗi nhỏ, chỉ phải dựng lại cảnh 5 và cảnh 6, tổng 11 s)

Cơ cấu chính đúng: ống chữ S, hai xi lanh ngược pha, hộp nước, thứ tự đổi bên. Cú máy theo dòng bê tông liền mạch. Hai lỗi dưới đây sửa nhanh, nhưng một lỗi là chiều quay và một lỗi là câu chữ dễ hiểu sai cơ cấu, nên cần sửa trước khi đăng.

## Phải sửa

### 1. 45,5–50,5 s, cảnh 6 "Sức từ động cơ xe": quạt và trục động cơ quay ngược chiều
- **Thấy gì:** máy quay đứng phía trước đầu xe, nhìn thấy mặt trước của quạt (x ≈ 970, y ≈ 1210). Trong 12 khung liên tiếp từ 48,5 s, cánh ở vị trí 10 giờ hạ dần xuống 9 giờ rồi 8 giờ, tức **ngược chiều kim đồng hồ khi nhìn từ trước**.
- **Vì sao sai:** động cơ ô tô, xe tải theo thông lệ quay **thuận chiều kim đồng hồ khi nhìn từ đầu trước**; tài liệu Cummins ISX và M11 ghi như vậy. Đây là thông lệ, không phải định luật, và cảnh có nhãn "minh hoạ". Nhưng kênh không chấp nhận chi tiết chạy ngược, và thợ máy sẽ nhận ra.
- **Sửa:** trong `index.html`, nhánh `if (sc === 6)`, bỏ dấu trừ ở cả hai chỗ:
  - `truck.shaft.rotation.z = K.engine(t)`
  - `truck.fan.rotation.z = K.engine(t) * 0.8`
- **Sửa kèm:** trong `models.js`, đổi góc nghiêng cánh `b.rotation.set(0, 0.5, 0)` thành `-0.5`. Nếu chỉ đổi chiều quay, cánh sẽ thổi gió ra trước thay vì hút gió về phía động cơ.
- `tools/simcheck.mjs` chỉ kiểm tra "quay một chiều", chưa kiểm tra chiều nào là đúng; nên thêm dấu mong đợi.

### 2. 39,5–45,5 s, cảnh 5: dòng phụ "Hai pít tông nối chung một cần" gây hiểu sai
- **Thấy gì:** cảnh 3 và 4 vừa dạy rằng "hai pít tông" là bên trái và bên phải, chạy ngược nhau. Sang cảnh 5, hình vẫn có hai pít tông bê tông nằm cạnh nhau. Người xem sẽ hiểu là **hai pít tông trái và phải chung một cần**, điều này không thể xảy ra vì chúng chạy ngược chiều.
- **Ý đúng:** mỗi bên có một pít tông dầu và một pít tông bê tông trên cùng một cần.
- **Sửa:** đổi dòng phụ thành **"Pít tông dầu đẩy pít tông bê tông"** (33 ký tự), trong `scene5()` của `index.html`.

## Nên sửa (không bắt buộc)

1. **58,6–78,5 s, số đo độ cao thiếu "≈".** Cảnh 1 ghi "≈ 27 m", cảnh 7 ghi "27 m", trong khi `research.md` ghi 3 m mỗi tầng là minh hoạ. Thẻ kết có ghi "Kích thước, tốc độ: minh hoạ, ≈" nên không xếp vào lỗi bắt buộc. Nên thêm "≈".
2. **72–73 s, số đứng ở "27 m · độ cao"** trong khi bê tông còn lên tiếp tới khoảng 30,5 m ở đầu cần rồi mới xuống sàn (đo từ `xb-time.js`). Nên đổi nhãn sang "sàn tầng 10" ngay khi số chạm 27 (khoảng 71,8 s), không đợi tới 73 s.
3. **4,4–8,5 s, "sàn tầng 10" đi cùng "cao bằng 9 tầng nhà".** Hai câu **không mâu thuẫn**: sàn tầng 10 nằm trên 9 tầng, 9 × 3 = 27 m, và toà nhà vẽ đúng 9 tầng. Nhưng số 9 và số 10 cùng lúc khiến người xem phải nghĩ. Có thể đổi nhãn dưới số thành "độ cao sàn tầng 10".
4. **0–1,5 s, mở đầu hơi tĩnh.** Câu hỏi tốt và hiện sớm, cú lùi máy từ 2 s rất mạnh. Nhưng 1,3 s đầu gần như đứng yên, dòng bê tông nhỏ và tối màu, số 27 m tới 4,4 s mới có. Có thể cho máy lùi từ khoảng 0,6 s và hiện số ở khoảng 3,5 s.
5. **75,5–78,5 s, thợ cầm vòi nhìn gần.** Vẫn ra người: có mũ, găng, ủng, phản quang, đứng đúng tư thế. Nhưng ngực là hai khối tròn, hông có một khối lồi, eo thắt, áo và tay liền một màu. Đây là hình kết quả nên đáng làm mịn thân: một khối ngực phẳng hơn, bỏ khối lồi ở hông, thêm vạt áo.
6. **76–78,5 s, chân cột bê tông.** Đỉnh đống bê tông có khe hình chữ V, vài viên đá nổi ngoài mặt cột. Nên che khe và kéo đá vào sát cột.
7. **80,7–82,1 s, biển "≈ 8,5 m" che bánh sau rồi che phễu và thân xe.** Chữ vẫn rõ, chân chống bên phải không bị che, nên chấp nhận được. Nếu sửa, cho biển mờ đi lúc 81,4 s, khi cần bắt đầu nâng.
8. **15,5–39 s, đá đánh dấu giống nòng nọc.** Đúng là giống, nhưng đuôi luôn ở phía sau nên chỉ hướng đúng và có ích. Có thể thay đuôi chấm bằng vệt mờ thuôn, hoặc giảm số hạt.
9. **51,8–52,4 s, lưới phễu mờ dần.** Khoảng 0,6 s hơi rối vì nhiều lớp trong suốt, nhưng đọc được là "mở phễu ra xem". Nếu sửa, cho lưới tan trước, lớp bê tông tan sau.
10. **64–65,5 s, trên đoạn cần 1:** mép tấm khớp đỏ cắt ngang dải đen, tạo một vạch chéo nhỏ.
11. **33,5–35,3 s:** dòng phụ "dòng chảy gần như liên tục" hiện đúng lúc dòng dừng khoảng 1,5 s vì đang làm chậm. Có thể rút ngắn thời gian đổi bên ở lần này.

## Đã kiểm tra và cách kiểm tra

**Cách xem:** cả phim mỗi 0,5 s; khung lớn ở các mốc chính; dải khung liên tiếp hoặc cách 2–9 khung cho chuyển động. Có đọc `xb-time.js`, `index.html` và chạy `tools/simcheck.mjs` (đạt tất cả).

**Cơ cấu, so với nguồn công khai**
| Điều kiểm tra | Kết quả | Nguồn |
|---|---|---|
| Đầu ra ống chữ S nằm yên ở ống dẫn, đầu kia lắc sang miệng xi lanh đang đẩy, quanh trục đầu ra | Đúng | US 5,180,294 |
| Hai xi lanh lệch pha 180°, bên không nối ống hút từ phễu | Đúng | US 5,180,294; US 6,821,097; Wikipedia "Concrete pump" |
| Ống chữ S lắc ở cuối hành trình, rồi pít tông mới đổi chiều | Đúng (28,6–30,25 s và 34–35,5 s) | Wikipedia |
| Hai xi lanh dầu chạy ngược nhau; dầu áp cao màu cam ở đúng bên đang đẩy | Đúng (41,6–44 s) | EP 1306550 (hai xi lanh dầu chạy luân phiên); liên kết phía cần: chỉ theo `research.md` |
| Hộp nước nằm sau pít tông bê tông, làm mát | Đúng | US 4,303,378 và một bằng sáng chế khác về hộp nước (đọc trích đoạn) |
| Ống 125 mm, vòi 3 m, lòng 230 mm, hành trình 1600 mm, 30 lần/phút, 120 m³/h | Có trong tài liệu Sany | PDF Sany C8 |
| Bề ngang chân: trước 6,11 m, sau 8,50 m; cách nhau 7,115 m; tầm cao 36,5 m | Khớp số trên phim (≈ 8,5 m) | PDF Sany C8, dòng xe 37 m |

**Chiều chuyển động**
- Đúng chiều: bê tông rơi từ máng, thùng trộn (vạch chạy về miệng), đá trong phễu, pít tông so với nhãn hút/đẩy, hai cửa trượt ở cảnh 2, bê tông trong ống chữ S và ống dẫn, dầu trong ống, chân chống, cần mở, bê tông rơi khỏi vòi.
- Miệng xi lanh mở luôn khớp vị trí ống chữ S. Bánh xe đứng yên, đúng vì xe đang đỗ.
- Sai: quạt và trục động cơ (mục 1).
- Ở tốc độ thật, mỗi lần đổi bên dòng dừng khoảng 0,28 s còn máy vẫn đi, nên đá trôi lùi trên màn hình cùng với ống. So với đai ống thì đá không lùi.

**Cú máy 50,5–78,5 s:** một cú liền. Đo chênh lệch giữa các khung liên tiếp không thấy bước nhảy nào. Hộp phễu và sàn xe mờ đi rồi hiện lại có chủ ý, không thấy máy xuyên vật.

**Chữ:** tiếng Việt đúng, dùng "pít tông", chữ nằm trong vùng an toàn, đủ thời gian đọc. Không thấy logo.

**Bài Facebook:** 365 ký tự, đúng 5 hashtag không dấu. "Khoảng 50 m ống" khớp mô hình (49,9 m).

**Âm thanh (đo, không nghe):** −15,2 LUFS, đỉnh −2,0 dBFS, không có khoảng lặng từ 0,5 s trở lên dưới −40 dB. Tiếng đập ống chữ S trùng lúc ống tới nơi (30,25; 35,5; 40,1; 55,1; 58,5 s…), tiếng chân chống trùng 80,9 s.

**`channel/stillcheck.py`:** PASS.

## Không kiểm tra được
- Không nghe được, nên không đánh giá chất âm, độ hay hoặc độ chói.
- Chiều quay của thùng trộn khi xả: nguồn tìm được không thống nhất hoặc không nói nhìn từ phía nào. Phim tự nhất quán (vạch chạy về miệng thùng).
- Chiều quay động cơ chỉ đọc qua trích đoạn tìm kiếm, chưa mở tài liệu gốc của Cummins.
