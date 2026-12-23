# REVIEW 1 — Đầu máy diesel–điện (D19E / CKD7F), 3D, 86 s

Người duyệt độc lập, vòng 1. Đã xem: `renders/final.mp4` (khung 1,5 s ở `scratchpad/dm1`, khung thêm ở `scratchpad/dmr2`), `index.html`, `dm-time.js`, `models.js`, `tools/audio.mjs`, `sfx/*.mp3` (phổ tần), `research.md`, `README.md`, `facebook.md`; đối chiếu ảnh thật D19E (RailPictures) và tài liệu CRRC / CAT / Wikipedia.

## Kết luận: **FIX**

Phần ngoài (cảnh 1, 11, 12), chữ, vùng an toàn, thời lượng, bài FB và các số chính đều đạt. Nhưng có 4 cảnh bên trong không cho người xem thấy đúng thứ cảnh đó nói tới (4 – máy phát, 5 – điện xuống động cơ, 6 – bánh răng, 10 – cát). Máy diesel cũng sai một điểm bố trí so với tài liệu 3512 (ống xả nằm ngoài hai hàng xi lanh). Đây đúng là yêu cầu số 1 của anh ("khớp bản vẽ kỹ thuật"), nên chưa giao được.

Các mục đã kiểm và đạt:
- 86,0 s ≤ 180 s. Thẻ kết 80,5–86 s = 5,5 s (≥ 4 s).
- Chữ: tiêu đề 64 px, dòng phụ 34 px, nhãn 36–40 px, nhỏ nhất 30 px. `layoutcheck` PASS.
- ≤ 1 nhãn tên vật thể mỗi cảnh. Có "minh hoạ"/"≈" ở chỗ cần, không có logo.
- Âm lượng −14,6 LUFS, không có đoạn lặng > 1 s.
- `facebook.md`: 368 ký tự (`len`), đúng 5 hashtag không dấu, có #Animation.

---

## MUST (phải sửa trước khi giao)

### M1. Cảnh 10 (67–73 s) "Rải cát khi ray trơn": không thấy hộp cát, không thấy dòng cát
- **Khung 68,5 / 70,5 / 72,5 s:** ngay trước bánh đầu có một khối xám sáng hình chữ "T" hai tầng. Đó là bậc lên xuống / tay vịn của `frame`, đậm 100 %. Nó che đúng chỗ bánh chạm ray, nơi cát phải rơi xuống.
- Hộp cát (`P.sand`) đặt **bên trong thân** (y 1,62, sát ca-bin) nhưng vỏ đã mờ (`shell a 0.14`) và tối, nên không nhìn thấy.
- Ống cát chỉ là một ống cong nâu mờ phía sau bậc. Dòng cát không thấy được ở bất kỳ khung nào (đúng như builder lo: "sand stream is thin", thực tế là **không thấy**).
- Cảnh này giới thiệu bộ phận mới nhưng người xem không thấy bộ phận đó.
- **Sửa:**
  - `dm-time.js looks()` cảnh 10: `L.frame = {a: 0.15}`, hoặc ẩn riêng mesh bậc/tay vịn ở đầu máy. Cách khác là xoay camera `cams()` case 10 sang phía trong ray để bậc không chắn.
  - Cho hộp cát hiện rõ: đặt vỏ quanh hộp ở `a ≈ 0.08`, hoặc cắt mở thân ở góc đó. Hộp đổi sang màu thép sơn và có nắp đổ cát; cát bên trong màu nâu nhạt. Ống xả bằng thép đen, miệng ống cách ray ≈ 50 mm, chĩa vào khe bánh–ray.
  - Dòng cát: tăng số hạt (`anim.sandPts`) lên ≥ 300, kích thước điểm ≥ 6–8 px trên màn hình. Thêm một vệt cát đọng trên mặt ray phía trước bánh, rồi bị bánh cán qua.
  - Gắn 1 nhãn "hộp cát" (cảnh này hiện chưa có nhãn).

### M2. Cảnh 6 (38,5–46 s) "Bánh răng → bánh xe": rối, mờ, không thấy bánh răng nhỏ ăn khớp bánh răng lớn
- **Khung 40,5 / 42 / 45 s:**
  - Thấy được bánh răng lớn. **Bánh răng nhỏ (15 răng) không nhận ra được**, nên ý "bánh răng nhỏ đẩy bánh răng lớn" không có hình.
  - Động cơ là khối tối mờ phía sau bánh răng lớn.
  - Góc trên trái có các vòng cáp xanh lơ phát sáng (`cables a 0.7`), là chỗ sáng nhất khung, kéo mắt khỏi bánh răng.
  - Góc dưới phải có một khối **đỏ trong suốt** lớn (dầm đầu/váy đỏ của `frame`/`shell` bị mờ), choán vùng x > 800, y ≈ 1080–1550. Khối này vào cả vùng cột nút Reels.
  - Bánh xe gần camera mờ thành nhiều vòng chồng nhau.
- **Sai tỉ lệ so với động cơ treo mũi thật** (`models.js`, khối BOGIES, dòng ≈ 598–606):
  - Động cơ chỉ Ø 0,60 m, dài 0,60 m (`cyl(0.3, 0.3, 0.6)`). Ở khổ 1 m, khoảng giữa hai lưng bánh ≈ 0,93 m. Động cơ kéo treo mũi thật chiếm gần hết khoảng đó: thân dài ≈ 0,8 m, đường kính ≈ 0,7–0,8 m với bánh Ø 1,0 m. Vì vậy trong bản vẽ thật động cơ to xấp xỉ bánh răng lớn, còn ở đây nó trông như một mô-tơ nhỏ.
  - Hộp che bánh răng là hộp chữ nhật bo góc (`roundedBox`). Hộp thật có dáng "quả lê/hạt đậu" ôm theo hai vòng bánh răng.
- **Sửa:**
  - Cảnh 6 trong `looks()`: `cables {vis:false}`. `frame`, `shell` ẩn hẳn (`vis:false`) thay vì để mờ đỏ. Bánh gần camera `vis:false` hoặc a ≤ 0.1, chỉ giữ bánh phía xa đặc.
  - Đặt camera (`cams` case 6) nhìn thẳng mặt bánh răng, cận hơn ≈ 1,5×, để bánh răng nhỏ + bánh răng lớn chiếm ≥ 45 % bề ngang. Tô sáng bánh răng nhỏ (glow cam hoặc xanh lơ) và cho nó quay nhanh hơn rõ rệt (× 70/15) cạnh bánh lớn quay chậm.
  - Động cơ: Ø ≈ 0,76 m, dài ≈ 0,80 m (ghi minh hoạ). Kiểm lại `gear.cd` để bánh răng nhỏ vẫn ăn khớp: cd ≈ 0,46–0,5 vẫn hợp lý.
  - Hộp che bánh răng: vẽ dáng hai nửa tròn nối tiếp tuyến (extrude một `Shape` ôm R lớn và R nhỏ), vẽ nửa trong suốt ở cảnh này.
  - Bỏ hẳn khối đỏ khỏi vùng x > 960 / y > 1500.

### M3. Cảnh 4 (23,5–31 s) "Quay máy phát điện": cuộn dây chói trắng, không đọc được rotor; không thấy máy diesel nối vào
- **Khung 24,6 s** (trước khi sáng): thấy dây đồng và rotor, tốt.
- **Từ 25,6 s** (`T.glow4`): vật liệu đồng `cu` dùng chung cho cuộn stator, cuộn cực rotor và vành trượt. Khi phát sáng, cả ba thành **khối trắng chói** (khung 27 s, 29 s). Rotor 10 cực chỉ còn là một khối 10 cạnh xám trơn, gần như không thấy nó quay.
- Máy diesel chỉ là bóng mờ ở góc trên trái. **Không thấy bánh đà/vỏ bánh đà nối vào đầu máy phát.** Dòng phụ "Máy diesel không nối với bánh xe" cần hình ngược lại: máy diesel **nối với máy phát**. Ở đầu máy thật, máy phát chính lắp bích thẳng vào vỏ bánh đà trên cùng bệ.
- Khối hộp đấu dây trên nóc máy phát (0,5 × 0,3 × 0,5 m) cùng chân đỡ riêng làm máy phát trông như một mô-tơ công nghiệp đứng một mình.
- **Sửa:**
  - Tách vật liệu: cuộn stator một vật liệu, cuộn cực rotor một vật liệu khác. Glow xanh lơ cường độ ≤ 0,6, giữ màu đồng ở nền. Hoặc chỉ cho stator phát sáng nhấp nháy theo pha (3 pha) khi cực rotor quét qua.
  - Thêm vạch/sọc tương phản trên một cực rotor để thấy quay.
  - `looks()` cảnh 4: `engine {a: 0.5}` và camera lùi chéo một chút cho thấy vỏ bánh đà (cyl r 0.66 tại z 4.8) dính liền mặt bích máy phát.
  - Bỏ "chân" riêng, cho máy phát ngồi chung bệ máy.

### M4. Cảnh 5 (31–38,5 s) "Điện xuống 6 động cơ": cả khung trắng nhạt, không thấy đường đi máy phát → tủ → 6 động cơ
- **Khung 33 / 34 / 36 s:**
  - Camera thấp ở mũi đầu máy nhìn dọc thân. Vỏ trắng mờ (`shellGhost 0.1`) phủ cả khung trên.
  - Tủ chỉnh lưu là khối trắng trong suốt lẫn vào vỏ.
  - Cáp xanh chỉ là một vệt xoắn sát khung. 6 động cơ ở xa, nhỏ, không đếm được, trong khi số chính của cảnh là "6 động cơ".
  - Cảnh còn đưa cùng lúc 2 bộ phận mới (tủ chỉnh lưu + 6 động cơ kéo), trái quy tắc "mỗi lần một bộ phận".
- **Sửa:**
  - Camera nhìn ngang cao (3/4 từ trên, bên hông), thấy trọn từ máy phát tới giá chuyển sau, để đếm được 6 động cơ khi chúng lần lượt sáng (đánh số 1…6 sáng tuần tự theo dòng điện).
  - Ẩn hẳn `shell` (vis:false), giữ `frame` ở mức 0,35.
  - Tủ chỉnh lưu: màu tủ điện xám đậm, đặc, có cửa và tay nắm.
  - Có thể tách thành 5a "Chỉnh lưu" và 5b "6 động cơ", hoặc chấp nhận nhưng chỉ tô sáng một nhóm mỗi lúc.

### M5. Máy diesel (cảnh 2–3): ống xả góp vẽ ở **ngoài** hai hàng xi lanh, sai bố trí 3512
- `models.js` khối DIESEL ENGINE: `exhaust riser` và `exhaust manifold` đặt ở `at(0.58, 0.36)`, phía ngoài hàng, nên ống nâu chạy dọc sườn ngoài thân máy (khung 13 s).
- Tài liệu đào tạo CAT 3512 (nguồn [5]): *"the air inlet system, exhaust manifolds, turbochargers, piping and aftercooler are all located in the center of the vee"*. CAT 3512B industrial (nguồn [3]) ghi "turbocharger, rear mounted" và "dry exhaust manifold".
  - Đúng: turbo ở phía bánh đà, phía trên.
  - Sai: ống góp xả nằm ngoài hàng.
- **Sửa:**
  - Chuyển ống góp xả vào lòng chữ V, sát cạnh trong nắp máy mỗi hàng, có vỏ cách nhiệt sáng màu (dry manifold shield). Két làm mát khí nạp (aftercooler) ở giữa, trên cùng.
  - Hai turbo ở đầu bánh đà, nằm trên đỉnh, nối thẳng với đầu ống góp.
  - Hiện turbo đứng dựng đứng khá cao, ống xả đi thẳng lên nóc. Hạ thấp lại cho gọn trong chiều cao 1,81 m của 3512B.

---

## SHOULD (nên sửa)

1. **Mặt trước D19E so với ảnh thật** (nguồn [6]–[8], loạt 921/923/950):
   - Đầu máy thật có **đèn pha tròn lớn ở giữa, trên kính chắn gió**, chụp nóc ca-bin màu bạc/xám nhạt, mũi hơi vát xuống dưới kính.
   - Mô hình phẳng, trên kính là mảng trắng, không có đèn nóc.
   - Thứ tự dải màu (xanh có 2 đèn → trắng → đỏ → xanh → đỏ dưới) gần đúng.
   - Sửa trong `buildLoco()` phần SHELL / cab: thêm đèn nóc, vát mũi, đổi mảng trên kính sang xám bạc.
2. **Âm thanh:**
   - `glide(…, 440, 880, 0.02)` ở 11 lần cắt cảnh là **tiếng sin vút tổng hợp**, đúng loại âm anh chê "giả". Nên bỏ, hoặc thay bằng một tiếng whoosh ElevenLabs nhẹ.
   - Pad/pluck nhạc nền thì được.
   - `motor_whine.mp3`: phổ gần như dải rộng, **không có vạch cao độ rõ** (không ra tiếng "rít" của động cơ kéo), khả năng nghe như tiếng ồn/gió. Cần nghe lại, nếu đúng vậy thì tạo lại prompt "DC traction motor whine rising in pitch, electric locomotive accelerating".
   - Vòng lặp:
     - `motor_whine` có đoạn tắt dần ≈ 6,7–7,35 s vẫn nằm trong vòng lặp (e0 = 0,7), nên cứ ≈ 6,3 s lại có một lần hụt âm. Tăng e0 lên ≈ 1,3.
     - `wheels` có ≈ 1 s đầu và ≈ 1,4 s cuối không có tiếng mối ray, nên nhịp mối ray bị hẫng mỗi vòng. Cắt s0 ≈ 1,0, e0 ≈ 1,4.
     - `fan` có một tiếng tách ở ≈ 5,7 s. Tăng e0 lên ≈ 0,5.
   - Cảnh 3 (trục khuỷu "chậm lại" 0,3–0,8 vòng/s) đang phát tiếng máy không tải tốc độ thường. Nên hạ tốc độ phát hoặc mức âm, để tiếng không mâu thuẫn với hình quay chậm.
3. **research.md §6 đọc sai Wikipedia:**
   - Phần chữ của bài Wikipedia D19E ghi động cơ là "16V280ZJG … except with 12 cylinders" **cho cả lớp**, không riêng lô 981–1000.
   - Riêng lô 981–1000 thì ghi "CAT 3512B 2.380 kW".
   - Bảng thông số (infobox) và loco-info ghi CAT 3512B.
   - Trang CAT 3512B industrial chỉ tới 1.231 kW (1.650 hp), thấp hơn 1.455 kW của D19E. Như vậy D19E dùng bản 3512B công suất cao hơn (rail/genset), hoặc nguồn chưa nhất quán.
   - Nên ghi rõ các mâu thuẫn này. Video chỉ nói "12 xi lanh", không ghi tên hãng, nên vẫn an toàn.
   - Riêng "≈ 1.800 vòng/phút" chỉ đúng nếu là CAT 3512B. Nếu là dòng 280 của Trung Quốc thì ≈ 1.000 vòng/phút. Nên thêm "minh hoạ" hoặc đổi số chính cảnh 3 sang một số đã chắc chắn (12 xi lanh, Ø 170 mm).
   - Góc chữ V 60° vẫn chưa có nguồn chính thức (đã gắn [E], được).
4. **Giá chuyển Co'Co':** khung bên là thanh thẳng (`roundedBox` 4,6 m). Khung hàn thật có chỗ nhô lên trên mỗi hộp trục và chỗ hạ thấp giữa các trục, kèm gối đỡ lò xo. Nên vẽ khung bên bằng `sideExtrude` theo đường cong đó. Khoảng cách trục 1,65 m (cứng 3,30 m) khớp loco-info.
5. **Cảnh 7, biểu đồ:** đường "máy diesel" hình bướu bắt đầu từ tốc độ > 0. Nên ghi rõ "máy diesel nối thẳng bánh xe" để không bị hiểu là đặc tính của chính đầu máy này.
6. **Khung ≈ 69 s:** có một vạch đỏ đứng sát mép phải (x ≈ 1075, y ≈ 560–980). Có lẽ là dầm đầu đỏ lọt vào khung. Nên kiểm lại.
7. **Cảnh 8 (két nước + quạt):** két và quạt đứng trên sàn trống. Thêm bóng mờ của vỏ nóc có lưới quạt sẽ cho thấy quạt nằm **trên nóc** đầu máy. Bố trí két hai bên sườn, quạt hút lên nóc hợp với kiểu đầu máy Trung Quốc (DF) và chấp nhận được với nhãn minh hoạ.
8. **Cảnh 3:** thân máy mờ (0,14) cộng sàn xám làm khung khá xám. Tăng tương phản cho pít-tông đang nổ (chớp cam to hơn một chút).

---

## Nguồn tham khảo đã dùng
1. CRRC Ziyang, CKD7F (81 t, 1.455 kW, 250 kN, 3.500 L, cát 400 kg, 2 ca-bin, hành lang trong, AC–DC): https://www.crrcgc.cc/zyjcen/2021-07/15/article_7DA1AF3010F74FCA881D87449BC4D178.html
2. Wikipedia D19E (infobox CAT 3512B, JF221, 81 t; phần chữ nói 16V280ZJG 12 xi lanh; lô 981–1000): https://en.wikipedia.org/wiki/D19E
3. CAT 3512B industrial (V12, 170 × 190 mm, turbo đặt phía sau, ống góp xả khô, tối đa 1.231 kW): https://www.cat.com/en_US/products/new/power-systems/industrial/industrial-diesel-engines/18398034.html
4. loco-info D19E (CAT 3512B, 78 t, khoảng cách trục cứng 3,30 m): https://loco-info.com/view.aspx?id=12425
5. Tài liệu đào tạo CAT, hệ thống nạp khí 3512 (ống góp xả, turbo, aftercooler ở lòng chữ V): https://mech-engineer.blogspot.com/2008/10/cat-engine-course-part-3.html
6. Ảnh D19E-921 (mặt trước, dải màu, đèn nóc): https://www.railpictures.net/photo/429066
7. Ảnh D19E-923: https://www.railpictures.net/photo/475803
8. Ảnh D19E-977 (thân tròn) và D19E-906 (nhìn ngang): https://www.railpictures.net/photo/849618 , https://www.railpictures.net/photo/280064
9. Wikipedia Traction motor (động cơ treo mũi, bánh răng nhỏ – bánh răng lớn): https://en.wikipedia.org/wiki/Traction_motor
