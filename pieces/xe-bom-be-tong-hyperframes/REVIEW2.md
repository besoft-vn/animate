# REVIEW 2 — Xe bơm bê tông (3D, dọc, không lời, 92,5 s)

Người duyệt độc lập, không tham gia làm phim. Bản được xem: `renders/final.mp4` (dựng lúc 11:56, 1080×1920, 30 fps, 2775 khung). Kết luận dựa trên khung hình đã dựng.
Toạ độ là điểm ảnh của khung 1080×1920.

## Kết luận: **FIX** (1 lỗi mới, do lần sửa thân thợ tạo ra)

Hai lỗi bắt buộc của REVIEW 1 đã sửa đúng. Chỗ nối 70,5 s sạch. Còn một lỗi hình: vai của các thợ thành quả cầu rời khỏi thân, thấy rõ ở phần mở đầu và ở cảnh kết quả.

## Phải sửa

### 1. 2,5–4 s (cảnh 1) và 74,5–78,5 s (cuối cảnh 7): vai thợ là quả cầu rời
- **Thấy gì, 2,7–3,3 s:** thợ áo vàng chanh cạnh phễu (x ≈ 690, y ≈ 1600) có hai quả cầu vàng chanh nằm hai bên cổ, cao ngang mép áo. Có khe giữa quả cầu và thân áo, trông như búp bê khớp cầu.
- **Thấy gì, 76–78,5 s:** thợ áo cam cầm vòi có quả cầu cam lồi ra ngoài thân ở x ≈ 790, y ≈ 900. Mép tay áo xanh cắt vào quả cầu thành đường răng cưa. Thợ áo vàng chanh bên phải cũng vậy (x ≈ 990, y ≈ 870).
- **Vì sao phải sửa:** bản cũ có vai liền với thân, nên đây là lỗi mới. Nó nằm ở 4 giây đầu và ở hình kết quả, còn kênh đòi người phải ra người. Phần thân, áo và tay áo khác màu thì đẹp hơn bản cũ rõ rệt, nên giữ.
- **Gợi ý sửa** (`models-base.js`, mảng `sec` của `trunk` và `delt`): nới phần trên của áo ra tới khớp vai để thân áo phủ quả cầu, hoặc thay quả cầu bằng một khối thuôn nối từ thân sang bắp tay. Cho tay áo bắt đầu bên trong vai để không lộ mép răng cưa.
- **Dựng lại:** cảnh 1 và đoạn từ 70,5 s. Xem lại thợ ở khung lớn 2,85 s; 74 s; 77,2 s, và liếc qua các cảnh khác có thợ.

## Nên sửa (không bắt buộc)

1. **58,8–78,5 s:** số độ cao vẫn là "27 m", thiếu "≈", trong khi cảnh 1 ghi "≈ 27 m".
2. **71,5–78,5 s:** nền tối sau "27 m" hẹp hơn chữ, chữ "m" lòi ra mép phải vài điểm ảnh (x ≈ 336–342). Vẫn đọc rõ.
3. **76–77 s:** biển "27 m · sàn tầng 10" đè lên đầu cần đỏ và đai ống trong khoảng 1 s khi máy hạ xuống. Chữ vẫn rõ, chỗ cần nhìn là vòi và thợ nên chấp nhận được.
4. Các đoạn không dựng lại vẫn như REVIEW 1:
   - 15,5–39 s: đá đánh dấu giống nòng nọc
   - 33,5–35,3 s: dòng dừng dưới chữ "gần như liên tục"
   - 51,8–52,4 s: lưới phễu mờ dần hơi rối
   - 64–65,5 s: vạch chéo trên dải đen của cần
   - 80,7–82,1 s: biển "≈ 8,5 m" che một phần xe

## Đối chiếu từng mục REVIEW 1

| Mục | Kết quả | Thấy trên khung hình |
|---|---|---|
| Phải sửa 1: quạt và trục, 45,5–50,5 s | **Đã sửa** | Từ 48,5 s, cánh ở 9 giờ đi lên 10–11 giờ: thuận chiều kim đồng hồ nhìn từ trước. Từ 48,0 s, vạch vàng trên trục đi qua phía trên từ trái sang phải, cùng chiều với quạt |
| Phải sửa 2: dòng phụ cảnh 5 | **Đã sửa** | "Pít tông dầu đẩy pít tông bê tông" |
| Nên sửa 1: thiếu "≈" | Chưa | Xem trên |
| Nên sửa 2: nhãn khi số chạm 27 | Đã sửa | "sàn tầng 10" hiện từ khoảng 71,5 s |
| Nên sửa 3: số 9 và số 10 | Đã sửa | "≈ 27 m · độ cao sàn tầng 10" |
| Nên sửa 4: mở đầu tĩnh | Đã sửa | Máy lùi sớm hơn, số hiện từ khoảng 3,7 s |
| Nên sửa 5: thân thợ | Một phần | Thân và áo tốt hơn, vai hỏng (lỗi phải sửa 1) |
| Nên sửa 6: chân cột bê tông | Đã sửa | Hết khe chữ V, đá bám sát cột |
| Nên sửa 7–11 | Chưa | Không dựng lại |

## Đã kiểm tra thêm

- **Chỗ nối 70,5 s (khung 2115):** máy, ống, đai, đá và số 23 → 24 m đi liền. Chênh lệch giữa các khung liên tiếp đều 9–13, không có bước nhảy.
- **Chớp một khung:** đo cả phim, không thấy khung lạc. Các điểm đột biến đều là đáy của đoạn chuyển cảnh tối dần rồi sáng dần.
- **Phần không báo là đã đổi:** so với bản trước ở khung thu nhỏ, chỉ khác rõ ở 0,6–8,5 s và 71,4–78,5 s. Các thay đổi nhỏ ở cảnh 5 và 6 được xem riêng bằng mắt.
- **Chiều chuyển động ở đoạn dựng lại:** bê tông từ máng, pít tông và màu dầu ở cảnh 5, quạt, trục, bê tông rơi khỏi vòi đều đúng. Các đoạn khác giữ kết quả REVIEW 1.
- **Chữ:** các chữ mới đúng chính tả, nằm trong vùng an toàn, đọc được. Chân cột bê tông ở y ≈ 1450 lúc 77,2 s, trên mốc 1500.
- **Âm thanh (đo, không nghe):** −15,0 LUFS, đỉnh −1,1 dBFS, không có khoảng lặng từ 0,5 s trở lên dưới −40 dB. Tiếng bật lên trùng lúc ống chữ S tới nơi, lệch không quá khoảng 0,06 s, ở 40,10; 43,16; 48,10; 70,54; 72,54; 74,54; 76,54 s.
- **`channel/stillcheck.py`:** PASS.
- **`upload.mp4`:** âm thanh giải mã giống hệt `final.mp4`; hình chỉ thử một đoạn ngắn quanh 86,5 s, `phone-720.mp4` cũng vậy.

## Không kiểm tra được
- Không nghe được, nên không đánh giá chất âm.
- Tiếng nhấn khi số "≈ 27 m" hiện (khoảng 3,5 s): chỉ đo được mức tăng nhỏ lẫn trong nền, không khẳng định được độ trùng.
- Chiều quay thật của thùng trộn khi xả: nguồn không thống nhất, như REVIEW 1.
- Không chạy lại `tools/simcheck.mjs`.
