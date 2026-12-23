# REVIEW 2: Đầu máy diesel–điện (D19E), bản dựng lại sau REVIEW1

**Đã xem:**
- `renders/final.mp4`: 86,0 s; khung trong `scratchpad/dm2`, khung soi thêm trong `scratchpad/dmr3`.
- `git diff HEAD~1` (commit 0243c74).
- Phổ âm của `sfx/motor_whine2.mp3`.
- Mức âm dải 200–300 Hz trong bản trộn cuối, cảnh 6.
- Đối chiếu lại ảnh D19E thật trong `scratchpad/dmr2/refs.jpg`.

## Kết luận: **FIX** (chỉ sửa tiếng, không cần dựng lại 3D)

Cả 5 mục MUST về hình (M1–M5) đã sửa thật, kiểm bằng khung chứ không dựa vào lời builder. Hình đủ để giao.
Còn **một lỗi âm thanh** đúng vào chỗ anh hay chê "tiếng giả". Sửa chỉ cần chạy lại `tools/audio.mjs` rồi ghép tiếng vào video (vài phút), không phải dựng lại 3D 40 phút.

## Kiểm lại các MUST của vòng 1

| Mục | Kết quả | Bằng chứng (khung) |
|---|---|---|
| M1 cảnh 10, cát | **Đạt (còn yếu)** | 69–72,5 s: đã bỏ bậc xám chắn tầm nhìn. Hộp cát xám đậm, có ô kính thấy cát và nhãn "hộp cát", treo ở đầu giá chuyển. Ống đen cong xuống, vòi sát ray trước bánh, có vệt cát vàng trên mặt ray. Nhưng **không thấy tia cát đang rơi**: soi cận 70,5 s chỉ thấy vệt cát nằm sẵn trên ray (xem SHOULD 2). |
| M2 cảnh 6, bánh răng | **Đạt** | 39–45 s: nhìn thẳng mặt bánh răng. Bánh răng nhỏ 16 răng (màu đồng, có phát sáng) ăn khớp bánh răng lớn 64 răng, rõ trong 1 giây. Không còn cáp xanh, khối đỏ, bánh mờ chồng nhau. Động cơ Ø ≈ 0,72 m, dài ≈ 0,74 m, cân với bánh Ø 1 m. Hộp che hình quả lê thấy mờ (0,36), chấp nhận được. Khung bên giá chuyển đã gồ lên trên hộp trục. |
| M3 cảnh 4, máy phát | **Đạt** | 24–30 s: dây đồng stator giữ màu đồng, quầng sáng xanh lơ vừa phải, không còn khối trắng chói. Rotor 10 cạnh có vạch vàng nên thấy quay (khung 27 s). Máy diesel hiện ở mức 0,55 và nằm liền ngay sau máy phát. Đã bỏ chân đỡ riêng. |
| M4 cảnh 5, điện xuống 6 động cơ | **Đạt** | 31–38 s: camera cao 3/4 nhìn từ đầu ca-bin 2, bỏ hẳn vỏ. Tủ chỉnh lưu tối màu, đặc. Cáp xanh chạy dọc khung, các động cơ sáng lần lượt và đếm được. |
| M5 máy diesel | **Đạt** | 10–14 s: không còn ống xả nâu ở sườn ngoài. Ống góp xả và aftercooler dời vào lòng chữ V. Hai turbo thấp ở đầu bánh đà, khớp mô tả 3512 và trang CAT ("rear mounted", "dry manifold"). |

## Kiểm lại các SHOULD của vòng 1

| # | Nội dung | Kết quả |
|---|---|---|
| 1 | Mặt trước | **Đã sửa phần lớn.** Có đèn tròn giữa trên kính và mũ nóc xám bạc, giống ảnh D19E-921/923. Mũi vẫn gần như phẳng (builder đã tự nhận). |
| 2 | Âm thanh | Đã bỏ hẳn tiếng sin "vút" ở các lần cắt cảnh. Đã sửa cắt vòng lặp của wheels/fan. Cảnh 3 đã phát tiếng máy chậm lại (×0,72→1). Tiếng rít động cơ mới: xem MUST dưới. |
| 3 | research.md | **Đã sửa.** Đã ghi rõ mâu thuẫn trong Wikipedia, ghi bản 3512B công nghiệp chỉ tới 1.231 kW. Đã bỏ số "≈ 1.800 vòng/phút" khỏi màn hình; cảnh 3 giờ là "12 xi lanh / 2 hàng chữ V, mỗi hàng 6". |
| 4 | Khung giá chuyển | **Đã sửa** (khung bên dạng đúc). |
| 5 | Biểu đồ cảnh 7 | **Đã sửa** ("máy diesel nối thẳng"). |
| 6 | Vạch đỏ ≈ 69 s | Không còn. |
| 7 | Cảnh 8 | Đã có tấm nóc xanh dưới quạt, đọc được là quạt trên nóc. |
| 8 | Cảnh 3 | Ngọn lửa nổ đã to hơn. Khung vẫn xám (xem SHOULD 3). |

**Kiểm tra chung, đều đạt:**
- Thời lượng 86 s ≤ 180; thẻ kết 5,5 s.
- `layoutcheck` PASS; `stillcheck` PASS.
- Mỗi cảnh ≤ 1 nhãn tên vật thể. Cảnh 10 vừa thêm "hộp cát" (38 px) và đó là nhãn duy nhất của cảnh.
- Chữ ≥ 30 px.
- Âm lượng −14,8 LUFS, đỉnh −1,6 dBFS, không có đoạn lặng > 1 s.
- `facebook.md` không đổi (368 ký tự, 5 hashtag).

---

## MUST

### A1. Tiếng rít động cơ kéo bị "phập phồng" theo chu kỳ ≈ 1,9 s
**Nguyên nhân:**
- `tools/audio.mjs`: `WHINE = mkLoop('motor_whine2.f32', 5.8, 0.45, 0.3)` chỉ lấy đoạn 5,8 → 7,6 s của file 8,05 s, nên vòng lặp dài ≈ 1,5 s.
- Theo phổ, đúng đoạn đó là phần cao độ **đang lên** (≈ 270 → 330 Hz) và **tiếng tắt đột ngột ở ≈ 7,45 s**. Đuôi vòng lặp (7,3–7,6 s) vì vậy gần như im lặng, và cứ mỗi vòng cao độ lại nhảy ngược về thấp.

**Đo trên bản trộn cuối:**
- Cảnh 6 (39–46 s), dải 200–300 Hz: mức âm lên xuống đều 6–10 dB (−45 ↔ −34 dB).
- Chu kỳ ≈ 1,87 s (= 1,5 s / tốc độ phát 0,8).
- Tức là một tiếng "huuu-uu" rít lên rồi tụt, lặp như máy. Đó đúng kiểu tiếng giả anh đã chê.
- Lỗi này có ở cảnh 6 (là tiếng chính của cảnh) và nền cảnh 1, 11, 12.

**Sửa (chỉ trộn lại tiếng):**
- Cách 1: lấy đoạn ổn định, không có phần đang lên, ví dụ `mkLoop('motor_whine2.f32', 1.0, 3.6, 0.6)` (đoạn ≈ 1–4,4 s, dài ≈ 3 s). Hoặc dùng đoạn 6,0–7,3 s nhưng giữ cố định cao độ và `e0 ≥ 0,75` để không lấy phần đã tắt.
- Cách 2: ở cảnh 6 phát **một lần** (`shot`) đoạn 0,5–7,4 s với tốc độ 0,8, kéo âm lượng nhỏ dần ở cuối cảnh, không lặp.
- Sau đó chạy lại `node tools/audio.mjs` → `volume/alimiter` → ghép tiếng vào `final.mp4` (`-c:v copy`). Đo lại LUFS và kiểm khoảng lặng.
- Nghe thử cảnh 6 và cảnh 11.

---

## SHOULD

1. **Mũi ca-bin:** vẫn là khối phẳng. Ảnh D19E-921/923 cho thấy phần dưới kính vát vào và mép đầu bo. Nên làm lúc có lần dựng 3D sau, không chặn giao.
2. **Tia cát (cảnh 10):** 600 hạt cỡ 11 px nhưng soi khung 70,5 s không thấy hạt rơi nào giữa vòi và ray, chỉ thấy vệt cát vàng trên mặt ray. Có lẽ hạt bị bánh/ống che, hoặc rơi quá nhanh. Nếu dựng lại: dời vòi ra phía camera một chút, hoặc cho tia rơi chậm (cảnh đã ghi "chậm lại"), mỗi khung ≥ 30 hạt nhìn thấy.
3. **Cảnh 3:** thân máy mờ 0,32 + sàn xám nên cả khung vẫn xám, pít-tông chưa nổi. Có thể ẩn `frame` hoặc làm nền tối hơn ở cảnh này.
4. **Cảnh 2:** hai ống xả nâu từ turbo lên nóc cao, khi vỏ đã ẩn trông như ống thở. Có thể hạ mờ phần ống phía trên turbo khi vỏ ẩn.
5. **Cảnh 6:** bánh răng được nhìn từ phía đã bỏ bánh gần, nên người xem có thể tưởng bánh răng nằm ngoài bánh xe. Có thể cho bánh gần hiện mờ 0,15 để thấy bánh răng nằm phía trong.
6. **Tiếng rít mới vẫn chủ yếu dải rộng:** chỉ có dải cao độ rõ ở 5,3–7,4 s. Sau khi sửa A1, nếu nghe vẫn ra tiếng gió thì giảm thêm mức âm ở cảnh 1/11/12 (đang 0,2).

## Nguồn tham khảo
Giữ như REVIEW1:
- Ảnh D19E: https://www.railpictures.net/photo/429066 , https://www.railpictures.net/photo/475803 , https://www.railpictures.net/photo/849618 , https://www.railpictures.net/photo/280064
- CAT 3512B: https://www.cat.com/en_US/products/new/power-systems/industrial/industrial-diesel-engines/18398034.html
- Tài liệu đào tạo CAT 3512: https://mech-engineer.blogspot.com/2008/10/cat-engine-course-part-3.html
- CRRC CKD7F: https://www.crrcgc.cc/zyjcen/2021-07/15/article_7DA1AF3010F74FCA881D87449BC4D178.html
- Wikipedia D19E: https://en.wikipedia.org/wiki/D19E
