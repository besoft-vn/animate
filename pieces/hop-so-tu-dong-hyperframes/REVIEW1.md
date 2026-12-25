# REVIEW 1 — Hộp số tự động ô tô (6 cấp kiểu Lepelletier), 3D, 118 s

Người duyệt độc lập, vòng 1.

Đã xem:
- `renders/final.mp4`.
- Khung hình trong `scratchpad/atr1`:
  - 1 khung/s cả phim (`sheet01–12`);
  - 2 khung/s cho cú máy 57,5–77,5 s (`take01–04`) và cảnh từng số 77,5–95 s (`g11_01–04`);
  - 4 khung/s cho vùng chữ số 89–93 s (`lab6`) và 110–113,5 s (`d6`);
  - khung đầy đủ độ phân giải ở 20 / 40,5 / 55 / 66 / 69,5 / 72,5 / 74 / 76 / 84 / 91 / 99 / 104 / 115,5 s.
- Mã: `at-time.js` (đọc hết), `index.html` (`glows()`, `pose()`), `at-models.js` (`buildCabin`), `tools/audio.mjs`.
- Tài liệu: `research.md`, `README.md`, `facebook.md`.
- Đo âm thanh: ebur128, silencedetect, phổ tần cảnh 13, độ phẳng phổ của 8 file `sfx/*.mp3`.
- Dò chỗ cắt trong cú máy bằng `select=gt(scene,0.12)`.

## Kết luận: **FIX**

Phần khung kỹ thuật làm đúng: bảng phần tử đóng, tỉ số, động học Willis và pha ăn khớp răng. Cú máy liền 20 s đúng là một mạch: không cắt, không tối hình, có đoạn chậm rồi tăng lên tốc độ thật.

Chưa giao được vì 3 lý do:
- Ở 4 cảnh trung tâm, người xem **không thấy được thứ cảnh đó nói tới**:
  - biến mô: không phân biệt bánh bơm với tua-bin;
  - Ravigneaux: vành răng 85 răng bị cắt mất, hai mặt trời bị che;
  - cú máy ở tốc độ thật: tua-bin biến mất, màu "ra" sai, không thấy phanh D;
  - cảnh từng số: không thấy 2 cụm nào đang đóng.
- Thẻ kết không có xe.
- Cảnh 2 đặt bàn đạp ga **bên trái** bàn đạp phanh (sai với xe tay lái thuận).

### Các mục đã kiểm và đạt
- **Bảng phần tử đóng** khớp Wikipedia "Lepelletier gear mechanism" / "ZF 6HP":
  - 1 = A+D, 2 = A+C, 3 = A+B, 4 = A+E, 5 = B+E, 6 = C+E, R = B+D.
  - Hàng A–E ở cảnh 11 sáng đúng từng số (đã soi 4 khung/s quanh lúc sang số 5→6→R).
- **Tỉ số:** `solveGear` cho ra 4,171 / 2,340 / 1,521 / 1,143 / 0,867 / 0,691 / −3,403.
  - Tự kiểm lại: số 1 = 85/(31 × 71/108) = 4,171; R = −85/(38 × 0,657) = −3,403.
  - Trên màn hình viết 4,17 · 2,34 · 1,52 · 1,14 · 0,87 · 0,69 · −3,40, đúng.
- **Bố trí:**
  - bộ hành tinh trước: mặt trời 37 răng cố định, vành răng 71 nối trục vào, 4 bánh hành tinh 17 răng (37 + 2 × 17 = 71);
  - Ravigneaux: S2 = 31 ăn bánh răng ngắn, S3 = 38 ăn bánh răng dài, R = 85;
  - thứ tự A/B → C → D → Ravigneaux → E theo trục là hợp lý.
- **Ăn khớp:** pha răng suy từ từng cặp ăn khớp, nên chiều quay tương đối và tốc độ đúng theo Willis.
- **Cú máy 57,5–77,5 s:**
  - không có khung nào có điểm đổi cảnh > 0,12, tức không có chỗ cắt;
  - chậm 1/40, tăng tốc 61,5–64,5 s;
  - camera đi bánh đà → tua-bin → bộ hành tinh trước / ly hợp A → Ravigneaux → trục ra;
  - không thấy camera xuyên vật.
- **Thời lượng:** 118,0 s ≤ 180 s. Thẻ kết 113–118 s = 5 s.
- **Âm thanh:**
  - −15,7 LUFS (LRA 6,9), không có đoạn lặng > 1 s; `stillcheck` PASS.
  - 8 file hiệu ứng là bản thu thật từ ElevenLabs: mỗi file khác nhau (md5), độ phẳng phổ 0,07–0,25. Sóng sin thuần cho ≈ 0.
- **Cảnh 13:** tốc độ phát tiếng máy theo vòng tua (`rpmRate`), có tiếng ly hợp ở mỗi lần lên số. Vòng tua sau khi lên số 1→2 = 1.800 × 2,340/4,171 ≈ 1.010 vòng/phút, đúng.
- **Chữ:**
  - nhỏ nhất 30 px (TX 30–34), tiêu đề 64 px, số chính 58–64 px;
  - nằm trong x 120–886, y 288–1248; `layoutcheck` PASS;
  - không có chữ chồng chữ.
- **Ghi chú ước lượng:** có "≈ / minh hoạ" ở 750, 2×, 9 lít, 8 km/h, cảnh 13 và thẻ kết.
- **Logo, tên hãng:** không có.
- **`facebook.md`:** 360 ký tự (`len`), đúng 5 hashtag không dấu, có #Animation.

---

## MUST (phải sửa trước khi giao)

### M1. Cú máy ở tốc độ thật (64–77,5 s): đường lực không đọc được, màu sai nghĩa
1. **"Dầu quay tua-bin" (64–67,8 s, khung 66 s):** ở tốc độ thật cánh bơm và cánh tua-bin đổi sang bản nhoè trong mờ (`BLUR`). Kết quả là hai nửa biến mô chỉ còn hai vòng xuyến trắng rỗng với vệt dầu vàng: **không có tua-bin nào để nhìn**, đúng lúc tiêu đề gọi tên nó.
2. **Màu "ra" sai.**
   - `index.html` `glows()`, nhánh `sc === 10 || sc === 11`: `path = { …, R: 1 }` → `G.R = ORG`. Vành răng Ravigneaux và trục ra vì vậy **sáng cam**.
   - Trong khi đó chú thích màu ở cảnh 7 và 9, và README, đều quy định "ra = xanh lá".
   - Khung 74 / 76 s: trục ra xám/cam, không có gì xanh lá. Người xem vừa học "xanh lá = ra" sẽ không tìm thấy đầu ra.
3. **Phanh D không thấy.**
   - Dòng phụ ghi "một ly hợp, một phanh đóng", nhưng chỉ ly hợp A có nhãn và có sáng.
   - Cần dẫn bị giữ không đỏ: chỉ mesh `kind === 'gear'` mới nhận màu (`gk`), nên khung cần dẫn vẫn xám.
   - Ngược lại, **bánh răng hành tinh đang quay** lại sáng đỏ (khung 72,5 / 74 s). Vậy là đỏ = "giữ đứng yên" được gán cho vật đang quay.
4. **"Vào bộ hành tinh" (67,8–72,4 s, khung 69,5 s):** bộ hành tinh trước nằm sát mép trái, bị bơm và tang trống che. Khung hình chủ yếu là các cụm đĩa xám/xanh lơ. Đúng như builder lo: "bận rộn" ở tốc độ thật.
5. **72,4–77,5 s:** bánh răng Ravigneaux thành các khối hồng/cam, không thấy vành răng 85 răng. 3 s cuối chỉ có trục ra đứng một mình.

**Sửa:**
- `glows()` cảnh 10–11:
  - `G.R = [GLOW.GRN, 0.4]`, áp cả cho trục ra và mặt bích (`ud.part === 'out'`);
  - giữ cam cho T / C1 / mặt trời đang dẫn;
  - D đóng → tô đỏ **khung cần dẫn** (cho phép mọi mesh có `mem === 'CR'` không phải bánh răng nhận màu), còn bánh răng hành tinh để cam vì chúng truyền lực;
  - C đóng → tô đỏ S3 và moay-ơ phanh C.
- Bản nhoè: không ẩn chi tiết. Thay bằng đĩa trong mờ có vệt hướng tâm cùng màu bộ phận (bánh bơm khác màu tua-bin, xem M6), để vẫn nhận ra "một bánh cánh quạt đang quay".
- `TK`: thêm điểm dừng camera 68,0–70,0 s nhìn thẳng vào bộ hành tinh trước, đặt bộ này ở x 300–800 trên màn hình. Đoạn 70,5–72,4 s cho cụm phanh D chớp đỏ/xanh lơ, kèm một khoảng ≈ 1,5 s nhìn rõ.
- 73–77,5 s: dừng ở Ravigneaux (vành răng xanh lá, bánh răng hành tinh cam) rồi mới lùi ra trục ra.
- Giữ nguyên nguyên tắc một mạch, không cắt.

### M2. Cảnh 9 (51–57,5 s) "Bộ hành tinh kép": vành răng 85 răng bị cắt mất, không thấy hai mặt trời
- **Khung 55 s:**
  - Nêm cắt mặc định (`cut()`: c = 0,3π, β = 0,62π) cắt bỏ gần hết vành răng. Chỉ còn hai mảnh xanh lá ở mép trên phải và dưới, trong khi số chính của cảnh lại là **"85 răng"** (của vành răng).
  - Hai mặt trời (31 và 38 răng), đúng ý của dòng phụ "Hai mặt trời, chung một vành răng", bị bánh răng dài phía trước che hoàn toàn.
  - Bánh răng dài to nhất, ở gần camera, trông giống "mặt trời".
- **Chữ đè vật:** dòng "vành răng · 3 + 3 bánh răng nhỏ" (y ≈ 700, tới x ≈ 720) chạm mép trên vành răng (builder đã tự nhận).
- **Sửa:**
  - `cut()` cảnh 9: thu hẹp nêm còn β ≈ 0,4π, xoay c sang phía sau trên, để vành răng còn ≥ 3/4 vòng.
  - `cams()` case 9: nhìn gần dọc trục (phi ≈ 30–35°), như sơ đồ Ravigneaux chuẩn, để thấy cùng lúc vành răng ngoài, 3 bánh răng dài ăn cả vành răng lẫn bánh răng ngắn, 3 bánh răng ngắn, và hai mặt trời so le theo trục.
  - Cho S2 (cam) và S3 (đỏ) thò ra khỏi cần dẫn, hoặc làm cần dẫn trong mờ 0,4.
  - Hạ vật xuống (`lift`) để mép trên vật cách dòng phụ của số chính ≥ 24 px.

### M3. Cảnh 11 (77,5–95 s) "Mỗi số đóng 2 phần tử": hình 3D không cho thấy 2 phần tử nào đang đóng
- **Khung 84 s (số 3 = A+B) và 91 s (số 6 = C+E):**
  - Hàng A–E sáng đúng, nhưng trên mặt cắt, các cụm đĩa đang đóng chỉ ánh xanh lơ rất nhẹ (`emissiveIntensity 0,55 × ap` trên nền kim loại sáng). Không nhìn ra cụm nào đóng.
  - Không có gì nối chữ A…E với cụm đĩa tương ứng.
  - Vật nhỏ (≈ 450 × 850 px), bánh răng thấy được nhưng không đọc ra được đường lực.
  - Ở số 3, cả bộ Ravigneaux phải quay liền một khối (1 : 1 trong bộ sau), nhưng bánh răng hành tinh lại nửa cam nửa be.
- **Chữ đè vật:** khung chứa hàng A–E (x 120–540) đè lên mép trái cụm phanh C/D (vỏ bắt đầu ở x ≈ 470), lấn khoảng 70 px (builder đã tự nhận).
- **Biến mô bị che:** biến mô (đầu vào) nằm dưới dải tiêu đề, y 120–540, bị chữ đè và tối.
- **Sửa:**
  - Cụm đang đóng: `emissiveIntensity ≥ 1,0`, màu đúng nghĩa (ly hợp xanh lơ, phanh đỏ). Các cụm không đóng làm mờ 0,3.
  - Từ mỗi chữ đang sáng trong hàng A–E, kẻ một đường mảnh cùng màu tới cụm 3D của nó. Đây là chỉ dẫn mã chữ, không phải nhãn tên vật.
  - Camera: fov 20 → 15, đặt tâm vật thấp hơn để biến mô bắt đầu dưới y 560 và trục ra kết thúc trên y 1480.
  - Dời vật sang phải (hoặc thu hàng A–E lại, cách nhau 70 px thay vì 82 px) để chừa ≥ 24 px giữa khung chữ và vỏ.

### M4. Thẻ kết (113–118 s): không có xe; cây lớn đè lên thẻ
- **Khung 115,5 s:**
  - Camera (`cams()` default: x tăng 12 m/s) đi ngang sát một cái cây. Tán cây đen choán góc trên phải sau tiêu đề, thân cây chạy dọc qua thẻ (x 740–800) xuống y 1420 (builder đã tự nhận).
  - **Xe đã ra khỏi khung**, chỉ còn bóng mờ sau thẻ. Câu chuyện "quay lại bên ngoài, cho thấy kết quả" vì vậy kết thúc trên một bãi cỏ trống.
- **Sửa:**
  - Camera thẻ kết bám theo xe: `pos.x = cx + 8,5 − 1,5·u`, `tgt = cx`, để xe nằm trong y 1250–1480 dưới thẻ.
  - Ẩn cây trong bán kính 15 m quanh camera ở cảnh 14, hoặc dời camera sang phía đường không có cây.

### M5. Cảnh 2 (6–11,5 s): bàn đạp ga nằm bên trái bàn đạp phanh, sai với xe tay lái thuận
- `at-models.js` `buildCabin`:
  - trục lái x = −0,36 (ghế lái bên trái, vì phía phải xe = +x: xe chạy làn phải z = +1,75);
  - phanh x = −0,28;
  - **ga x = −0,44**, tức ga nằm phía cửa, bên trái phanh.
- Xe ở Việt Nam là tay lái thuận: ga luôn ở **bên phải** phanh. Đây lại là vật chính của cảnh ("chân ga sáng khi nhấn", khung 7 s).
- Khoang để chân tối trơn, không thấy vô lăng hay táp lô trong khung 6–8 s. HYPERFRAMES-3D §2 yêu cầu: "Cabin nhìn từ bên trong: vô lăng đủ vành… táp lô không để trống trơn".
- **Sửa:**
  - đổi chỗ: phanh x ≈ −0,40, ga x ≈ −0,22 (cả hai lệch phải so với trục lái thì càng đúng);
  - đặt camera p0 cao hơn một chút để mép dưới vành vô lăng và táp lô lọt vào phần trên khung.

### M6. Cảnh 4 (17,5–25 s) "Biến mô: hai quạt dầu": không phân biệt được hai "quạt"
- **Khung 20 s:**
  - Bánh bơm và tua-bin cùng một vật liệu trắng bạc. Cánh là các lá rời trôi nổi, không có vành lõi trong (core ring).
  - Dòng dầu vàng phủ lên trên. Người xem không biết quạt nào là của máy, quạt nào đứng yên rồi quay theo lúc 21,8 s.
- Đây là bộ phận chính đầu tiên của câu chuyện (bước 2–3 của mục 1b), và cũng là mục 1 trong yêu cầu "khớp bản vẽ": bánh bơm, tua-bin, stato, ly hợp khoá.
- **Sửa:**
  - Bánh bơm (gắn vỏ, theo máy) tông cam nhạt, tua-bin tông thép xanh. Giữ nguyên tông này ở cảnh 4–6 và trong cú máy.
  - Thêm vành lõi hình xuyến nối mép trong của cánh, như mặt cắt biến mô thật.
  - Thêm 1 vạch tương phản trên tua-bin để thấy nó đứng yên rồi bắt đầu quay.

---

## SHOULD (nên sửa)

### S1. Nhịp: 118 s là dài cho Reels không lời; đề nghị ≈ 95 s
Loại A của kênh khoảng 55–75 s. Bản 3D này có nhiều cảnh hơn, nhưng vài cảnh đang kéo dài:
- Cảnh 4–6 (biến mô, 20 s): rút còn ≈ 15 s (5 + 5 + 5).
- Cảnh 2 (cabin, 5,5 s): rút còn ≈ 4 s.
- Cảnh 3 (đi vào trong, 6 s): rút còn ≈ 4,5 s.
- Cú máy (20 s): đoạn chậm 57,5–61,5 s rút còn ≈ 2,5 s. Đoạn 75,5–77,5 s chỉ có trục ra, nên gộp vào điểm dừng Ravigneaux ở M1.
- Cảnh 11 (17,5 s): giữ 2,5 s cho mỗi số, cắt 0,5–1 s phần mở đầu.
- Mở đầu 0–1,5 s xe còn rất nhỏ, hook yếu. Bắt đầu ở khoảng cách của giây thứ 2.

### S2. Cảnh 13: số 6 chỉ hiện ≈ 0,8 s; đồng hồ bị cây đè
- D6 hiện từ 112,0 đến 112,8 s rồi thẻ kết mờ vào (khung `d6`), đúng như builder tự nhận. Ở cảnh 11, số 6 vẫn đủ 2,5 s (89,75–92,25 s).
- **Sửa:** cho lên số ở 1.700 vòng/phút, hoặc tăng ACC lên 2,6 m/s², để lần sang số 5→6 rơi vào ≈ 110,8 s; hoặc kéo cảnh 13 thêm 1 s, bù bằng S1.
- Đồng hồ vòng tua là SVG trong mờ: 108–111 s, tán cây đi sau làm mặt đồng hồ tối và loang. Đặt nền đồng hồ đặc (opacity 1).

### S3. Cú máy có 2 nhãn tên vật ("bánh đà", "ly hợp A")
- Nếu tính đúng luật (cú máy là một cảnh, tối đa 1 nhãn), đây là vi phạm.
- **Sửa:** bỏ nhãn "bánh đà", vì dòng phụ "Bánh đà quay vỏ biến mô" đã gọi tên.

### S4. Cảnh 1 (2,8–3,6 s): xe đi qua sát camera, bánh xe xuống y ≈ 1.600 (vùng che của Reels)
- **Sửa:** lùi camera 1–1,5 m, hoặc nâng điểm nhìn để thân xe nằm trên y 1.500.

### S5. Độ chi tiết của mô hình (builder tự nhận "stylised"): chấp nhận được nhưng nên nâng
- Bánh răng hành tinh là răng thẳng. Hộp số tự động thật (kể cả 6HP) dùng **răng nghiêng**. Thêm góc nghiêng ≈ 20° (xoắn hình răng theo x) cho mọi bánh răng hành tinh và vành răng.
- Xe: dạng khối, nhận ra được là xe (bánh có vành, gương, đèn, đường cửa), nhưng lưới tản nhiệt chỉ là một vạch đen, đèn chưa có kính. Thêm lưới và kính đèn.
- Hộp van là một khối hộp với 6 trụ đen: đọc được, giữ ở mức "minh hoạ".

### S6. Cảnh 7 (37,5–44,5 s): chữ đè lên vật; có một khối trắng lạ
- **Chữ đè vật** (khung 40,5 s):
  - khung số chính "1,52 : 1" (tới x 520) đè lên vành răng, mép vành ở x 455–520;
  - chú thích "vào · giữ đứng yên · ra" (y 1.225) chạy ngang nửa dưới bộ bánh răng.
- **Khối trắng lạ:** một khối trắng không có bóng ở moay-ơ (x 410–530, y 950–1.030), xuất hiện 38–43 s. Có thể là bản nhoè hoặc then hoa chưa gán vật liệu. Khối tương tự xuất hiện ở cảnh 9, 55–56 s, góc dưới.
- **Sửa:**
  - dời vật sang phải ≈ 80 px;
  - đặt chú thích màu dưới vật (y ≈ 1.400–1.450);
  - tìm mesh trắng (vật liệu Basic hoặc không có `envMap`) và gán thép.

### S7. Cảnh 3 (11,5–17,5 s): hộp số quá nhỏ
- Hộp số chỉ chiếm ≈ 30 % bề ngang khung, và nhãn "hộp số tự động" chỉ vào vùng biến mô.
- **Sửa:** 15–17 s cho camera tiến thêm ≈ 40 %.

### S8. Cảnh 13 (102–113 s): đuôi xe bị cắt ở mép trái khung
- **Sửa:** lùi camera thêm 0,8 m, hoặc dời điểm nhìn về phía đuôi xe 0,4 m.

### S9. Cảnh 13: tiếng máy bị nhạc nền lấn
- Mã có đổi tốc độ phát theo vòng tua. Nhưng trên phổ tần 101–114 s, dải 250–400 Hz (pad nhạc) trội nhất, còn bước tụt cao độ của tiếng máy ở 104,3 / 105,8 / 107,7 / 109,5 / 111,8 s không thấy rõ (chỉ thấy các tiếng "cạch" ly hợp).
- **Sửa:** hạ nhạc −4…−6 dB trong 102–113 s, tăng `REV` lên ≈ 0,7, để người xem nghe được "vòng tua tụt" khớp với kim.

### S10. Nhãn "tốc độ thật" bật sớm
- Nhãn đổi ở ≈ 63,5 s, lúc hình mới chạy khoảng 50–70 % tốc độ thật. Tăng tốc xong ở 64,5 s.
- **Sửa:** đổi nhãn ở `T.ramp10[1]`.

---

## Đối chiếu các điểm yếu builder tự nhận

| Điểm builder nêu | Kết quả soi |
|---|---|
| Cú máy rối ở tốc độ thật | **Đúng, nặng hơn mô tả.** Ngoài rối còn mất tua-bin, sai màu "ra", không thấy phanh D → M1 |
| Số 6 chỉ ≈ 1 s | Đúng ở cảnh 13 (≈ 0,8 s) → S2. Ở cảnh 11 số 6 đủ 2,5 s |
| Vành răng Ravigneaux bị cắt ở cảnh 9, "85 răng" sát vật | **Đúng.** Gần như mất cả vành răng, và hai mặt trời cũng bị che → M2 |
| Hàng A–E ở cảnh 11 đè vỏ | Đúng, lấn ≈ 70 px. Lỗi lớn hơn là 3D không chỉ ra cụm nào đóng → M3 |
| Thân cây ở thẻ kết | **Đúng**, thêm tán cây lớn, và xe không còn trong khung → M4 |
| Mô hình "stylised" | Chấp nhận được, trừ: biến mô hai quạt cùng màu (M6), ga/phanh đổi chỗ (M5), răng thẳng (S5) |
