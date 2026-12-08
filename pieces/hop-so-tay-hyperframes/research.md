# Research: "Hộp số tay (số sàn)" · Công nghệ 11 KNTT bài 22 / MĐ20 · xe tham chiếu Toyota Vios 1NZ-FE, 5MT

Nhãn: [V] đã kiểm chứng (kèm URL) · [C] tính toán (có phép tính) · [E] ước lượng / giá trị điển hình, KHÔNG phải số liệu Vios. Ngày: 2026-12-08.
Kế thừa ../ly-hop-hyperframes/research.md: mô men 141 N·m, lốp 185/60R15 (Ø 603 mm, chu vi 1,894 m), i0 = 4,312 [E].

## 0. SGK KNTT so với xe Vios (đọc trước khi vẽ)
- SGK bài 22 vẽ **hộp số 3 trục** (kiểu xe dẫn động cầu sau), gồm: "Trục sơ cấp", "Bánh răng trên trục sơ cấp", "Trục trung gian", "Bánh răng trên trục trung gian", "Bánh răng trung gian số lùi", "Trục thứ cấp", "Bánh răng trên trục thứ cấp", "Bánh răng số lùi", "Cần số" [V] https://loigiaihay.com/giai-bai-22-sgk-cong-nghe-co-khi-11-ket-noi-tri-thuc-a146648.html
- Theo SGK, chức năng là: (1) "Nối hoặc ngắt dòng truyền mô men…"; (2) "Thay đổi tỉ số truyền…"; (3) "Đổi chiều mô men…" (số lùi). Nguyên lý: mở li hợp, rồi dịch cần số "để nối trục thứ cấp với một bánh răng đang quay trên trục đó". Khi lùi, "trục thứ cấp quay ngược chiều với chiều quay của trục sơ cấp" [V cùng URL].
- SGK **không** nêu ống trượt, bộ đồng tốc hay càng gạt (không thấy trong bản lời giải) → các nhãn này lấy theo giáo trình nghề (MĐ20).
- Vios (FWD) dùng **hộp số ngang 2 trục** (transaxle), **không có trục trung gian**. Trục thứ cấp làm luôn nhiệm vụ của trục trung gian và mang bánh răng chủ động truyền lực chính. Gợi ý ghi chú nhỏ: "Xe cầu trước: 2 trục, không có trục trung gian".

## 1. Mã hộp số & cấu tạo (Toyota C-series, FWD 5 số)
**Mã hộp số:** chưa có nguồn ghi "Vios NCP93 = C5x". Bảng C-series ghi C150 cho Vios 2003–2006 (NCP42), C50 cho Yaris US 2006–08 và Scion xA/xB (1NZ-FE), C154 cho Yaris 1NZ-FE ở "một số thị trường" [V] https://arithmophobia.squarespace.com/information/c-series-ratios. C50, C150 và C154 có chung i1 3,545 · i2 1,904 · i3 1,310 · lùi 3,250 (chỉ C154 khác ở số 4 và 5) [V cùng URL]. → Dùng **"C50/C150-family"** [E]. Không ghi mã hộp số lên màn hình.
**Bố trí điển hình C-series** (theo sơ đồ Toyota C50/C150. Vị trí từng chi tiết của riêng Vios là [E]. Một tài liệu Toyota C141/C150 xác nhận "input shaft is composed of the 1st and 2nd speed gears and the reverse drive gear", đồng tốc cho các số tiến và số lùi kiểu "sliding mesh" [V, search-reported] https://www.slideshare.net/tercelchile/manual-tranaxle):
| Trục | Chi tiết (theo thứ tự từ phía li hợp) | Cố định / quay trơn |
|---|---|---|
| Trục sơ cấp (input shaft) | BR số 1 chủ động · BR lùi chủ động · BR số 2 chủ động | **liền trục** (cắt răng trên trục) |
| | BR số 3 · **ống trượt 3-4** (No.2 hub sleeve) · BR số 4 | BR quay trơn trên **ổ bi kim** (needle roller bearing); moay ơ (hub) ăn then hoa cố định |
| | BR số 5 + **ống trượt số 5** (No.3), ở đầu trục dưới nắp sau | BR 5 quay trơn trên ổ bi kim |
| Trục thứ cấp (output shaft) | **Bánh răng chủ động truyền lực chính** (final-drive pinion), liền trục | cố định |
| | BR số 1 bị động · **ống trượt 1-2** (No.1) · BR số 2 bị động | quay trơn trên ổ bi kim |
| | BR số 3, 4, 5 bị động | then hoa / ép cố định |
| Trục số lùi (reverse idler shaft) | **BR trung gian số lùi** (reverse idler), **răng thẳng** (spur) | trượt dọc trục để gài |
- Mọi cặp số tiến đều là **răng nghiêng, luôn ăn khớp** (constant-mesh helical): tất cả bánh răng luôn quay, chỉ có **ống trượt** chọn bánh nào bị khoá vào trục.
- **Số lùi** dùng răng thẳng, gài trượt (sliding mesh): BR trung gian trượt vào ăn khớp với BR lùi chủ động (trục sơ cấp) và **vành răng thẳng cắt ở mặt ngoài ống trượt 1-2** [E, đặc trưng C-series]. Răng thẳng tiếp xúc theo cả bề rộng răng cùng lúc, nên khi lùi nghe **tiếng rít** (whine). Răng thẳng cũng không có đồng tốc: phải dừng xe hẳn mới vào số lùi. (Một số C-series dùng đồng tốc số 5 để hãm trục sơ cấp, gọi là "reverse brake" [E].)
- **Ống trượt + răng vấu** (hub sleeve, dog teeth / spline): moay ơ ăn then hoa trên trục, ống trượt trượt dọc moay ơ, răng trong của ống trượt ăn vào **vành răng gài** (răng vấu) trên bánh răng → khoá BR vào trục.
- **Cơ cấu điều khiển:** cần số → 2 **cáp** (cáp chọn số / select cable và cáp gài số / shift cable) → cần chọn & cần gài trên hộp số → **trục càng gạt** (shift fork shaft / rail) → **càng gạt** (shift fork) ôm rãnh ống trượt. Hộp số Toyota FWD 1NZ-FE dùng cáp [V, search-reported: cáp 33820-52022 lắp Scion xA C50] https://www.ebay.com/itm/205257205429; với Vios là [E].
- **Bi định vị + lò xo** (detent ball & spring) giữ trục càng ở các nấc N / gài, tạo cảm giác "tách" ở cần số. **Chốt/bi khoá liên động** (interlock pin/ball) chặn để không thể gài 2 số cùng lúc [E: cấu tạo chuẩn].
- **Truyền lực chính & vi sai:** bánh răng chủ động trên trục thứ cấp ăn khớp với **vành răng vi sai** (differential ring gear) bắt trên vỏ vi sai, rồi qua 2 bán trục ra bánh xe.

## 2. Tỉ số truyền
| Số | i | Răng gợi ý (chủ động/bị động) [E*] | i tổng = i × 4,312 [C] |
|---|---|---|---|
| 1 | 3,545 [V] | 11 / 39 (= 3,5455) | 15,29 |
| 2 | 1,904 [V] | 21 / 40 (= 1,9048) | 8,21 |
| 3 | 1,310 [V] | 29 / 38 (= 1,3103) | 5,65 |
| 4 | 0,969 [V] | 32 / 31 (= 0,9688) | 4,18 |
| 5 | 0,815 [V] | 27 / 22 (= 0,8148) | 3,51 |
| Lùi | 3,250 [V] | 12 → BR trung gian → 39 (= 3,25) | 14,01 |
| Truyền lực chính | **4,312 [E]** (bảng ghi 3,722 hoặc 4,312 cho C50; C154 1NZ sedan ghi 3,526) | 16 / 69 (= 4,3125) | – |
Nguồn i1–i5: Yaris 2007 1NZ-FE 5MT [V] https://www.conceptcarz.com/s10858/toyota-yaris.aspx; lùi 3,250 và i0 [V] arithmophobia (URL trên). Các giá trị cũ trong nghiên cứu li hợp (3,545 / 1,904) **đúng**, không cần sửa.
*Số răng: **không có nguồn**. Đây là các cặp số nguyên cho đúng tỉ số tới 3 chữ số thập phân (39/11 = 3,5454 trùng đúng 3,545). Chỉ dùng để vẽ số răng cho có tỉ lệ đúng, không ghi lên màn hình như số thật. Nếu i0 = 3,722, mọi tốc độ ở §5 tăng ×1,159 [C: 4,312/3,722].

## 3. Dòng truyền lực từng số (luôn là: trục sơ cấp → 1 cặp bánh răng → trục thứ cấp → BR truyền lực chính → vành răng vi sai)
- **N:** mọi ống trượt ở giữa → các BR quay trơn đều quay "lồng" trên trục thứ cấp/sơ cấp, trục thứ cấp không nhận mô men.
- **Số 1:** BR1 liền trục sơ cấp → BR1 bị động (quay trơn) → **ống trượt 1-2 sang trái** khoá BR1 vào trục thứ cấp.
- **Số 2:** BR2 liền trục sơ cấp → BR2 bị động → **ống trượt 1-2 sang phải**.
- **Số 3:** **ống trượt 3-4** khoá BR3 (quay trơn) vào trục sơ cấp → BR3 bị động (cố định trên trục thứ cấp).
- **Số 4:** ống trượt 3-4 sang phía kia khoá BR4 → BR4 bị động.
- **Số 5:** **ống trượt số 5** khoá BR5 vào trục sơ cấp → BR5 bị động.
- **Lùi:** BR lùi chủ động (trục sơ cấp) → **BR trung gian** (đảo chiều) → vành răng ống trượt 1-2 → trục thứ cấp quay **ngược** chiều so với khi chạy số tiến.
- **Không có số truyền thẳng 1:1:** ở hộp 3 trục (SGK), số truyền thẳng khoá thẳng trục sơ cấp vào trục thứ cấp (đồng trục). Ở hộp 2 trục, trục sơ cấp và trục thứ cấp **song song, lệch tâm**, nên mô men luôn phải đi qua một cặp bánh răng. Số 4 (0,969) gần bằng 1 nhưng vẫn qua cặp răng. Mỗi cặp ăn khớp đảo chiều quay một lần: số tiến đảo 1 lần, số lùi đảo 2 lần (thêm BR trung gian).

## 4. Bộ đồng tốc kiểu côn, có vành chặn (cone / baulk-ring synchronizer)
Thành phần: moay ơ (hub), ống trượt (sleeve), 3 **then/khoá đồng tốc** (shifting keys) kèm lò xo, **vành đồng tốc** (blocker / synchronizer ring) bằng **đồng thau** (brass) có mặt côn trong xẻ rãnh dầu, và **mặt côn** trên bánh răng.
1. **Đẩy:** càng gạt đẩy ống trượt. Khoá đồng tốc (bị bi/lò xo giữ ở giữa ống trượt) đẩy vành đồng tốc ép lên mặt côn của bánh răng.
2. **Ma sát:** côn đồng thau trượt trên côn thép, ma sát kéo tốc độ BR (và cả trục sơ cấp, đĩa côn) về bằng tốc độ ống trượt. Vành đồng tốc bị kéo lệch nửa bước răng, nên **mặt vát** (chamfer) của răng vành **chặn** răng ống trượt: khi tốc độ còn chênh, ống trượt không thể đi qua dù người lái đẩy mạnh.
3. **Đồng tốc xong:** chênh lệch tốc độ = 0, mô men ma sát mất, vành xoay nhẹ về thẳng hàng, ống trượt lướt qua răng vành.
4. **Khoá:** ống trượt ăn vào **răng vấu** (dog teeth) trên BR, bánh răng bị khoá cứng vào trục. Bi định vị tạo tiếng "tách" ở cần số.
- **Thời gian** đồng tốc ≈ 0,2–0,5 s [E]; cả thao tác sang số ≈ 0,5–1 s [E].
- **Chênh tốc độ khi lên 1→2 ở 3 000 v/ph** (côn đã cắt, xe coi như giữ tốc độ): trục thứ cấp = 3 000/3,545 = **846 v/ph** [C]. BR2 bị động (do trục sơ cấp 3 000 v/ph quay) = 3 000/1,904 = **1 576 v/ph** [C]. → Chênh qua đồng tốc 2 là **≈ 730 v/ph** [C]. Đồng tốc phải hãm trục sơ cấp từ 3 000 xuống 846 × 1,904 = **1 611 v/ph** (giảm ≈ 1 390 v/ph) [C]. Với 2→3 ở 3 000 v/ph: trục sơ cấp phải xuống 3 000 × 1,310/1,904 = **2 064 v/ph** [C].
- **Góc côn** ≈ 6–7° [E, giá trị điển hình; không tìm được số liệu Toyota]. Khe hở mặt sau vành đến răng BR: tối thiểu **0,6 mm** (Toyota S51), tiêu chuẩn 0,8–1,6 mm (Toyota pickup) [V] https://www.manualslib.com/manual/1584608/Toyota-Camry.html?page=2346. Khe hở này mòn hết thì đồng tốc yếu.
- **"Cạch / rè" (gear clash / crunch):** sang số khi chưa đồng tốc xong (đẩy quá nhanh, vành đồng thau mòn, côn chưa cắt hết) → răng ống trượt đập vào răng vấu đang quay khác tốc độ → tiếng rè liên tục hoặc "cạch". Hình: răng va, tia nhỏ, ống trượt bật lại.

## 5. Tốc độ xe & mô men tại bánh xe
v (km/h) = n × 1,894 × 60 / (1 000 × i tổng) = 340,9 / i tổng ở 3 000 v/ph [C].
| Số | v @ 3 000 v/ph [C] | Mô men bánh xe = 141 × i tổng × 0,95 [C] | Lực kéo = M / 0,3015 m [C] |
|---|---|---|---|
| 1 | **22 km/h** | **2 048 N·m** | 6,8 kN |
| 2 | 42 km/h | 1 100 N·m | 3,6 kN |
| 3 | 60 km/h | 757 N·m | 2,5 kN |
| 4 | 82 km/h | 560 N·m | 1,9 kN |
| 5 | **97 km/h** | **471 N·m** | 1,6 kN |
| Lùi | 24 km/h | 1 877 N·m | 6,2 kN |
(hiệu suất 0,95 [E]; i0 4,312 [E]; mô men cực đại thật ở 4 200 v/ph, ở đây dùng 141 N·m cho đơn giản [E]; bán kính lăn thực nhỏ hơn ~3% [E]).
- Số 1 cho mô men ở bánh xe **gấp 4,35 lần** số 5 [C: 15,29/3,51], nhưng tốc độ chỉ bằng **0,23 lần** [C]. Công suất không đổi (bỏ qua tổn hao): bánh răng chỉ "đổi" tốc độ lấy lực.
- **Số thấp** để khởi hành và leo dốc: cần lực kéo lớn, tốc độ nhỏ. **Số cao** để chạy đường trường: cùng 97 km/h, động cơ chỉ cần 3 000 v/ph thay vì vượt vòng tua đỏ, nên êm hơn, ít ma sát và tiết kiệm nhiên liệu.
- Gợi ý chữ trên màn hình: "Số 1: lực ×15" · "Số 5: lực ×3,5" (i tổng làm tròn [C]).

## 6. Âm thanh (chỉ âm có cao độ, không dùng nhiễu)
Tần số ăn khớp f = z × n_trục / 60. Số răng là [E*] ở §2, tốc độ 3 000 v/ph (trục sơ cấp 50 vòng/s):
- Số 1: 11 × 50 = **550 Hz** · Số 2: 21 × 50 = 1 050 Hz · Số 3: 29 × 50 = 1 450 Hz · Số 4: 32 × 50 = 1 600 Hz · Số 5: 27 × 50 = 1 350 Hz [C trên E]. Răng nghiêng nghe êm: phát sine nhỏ.
- Truyền lực chính, số 1: trục thứ cấp 846/60 = 14,1 vòng/s × 16 = **226 Hz** [C trên E]; số 5 ở 3 000 v/ph: 3 681/60 × 16 = 982 Hz [C].
- **Tiếng rít số lùi:** BR lùi 12 răng. Ở 1 500 v/ph: 12 × 25 = **300 Hz**, ở 2 000 v/ph: **400 Hz** [C trên E]. Phát to hơn, thêm bội 2 và bội 3 (sóng răng cưa nhẹ) để ra chất "rít" của răng thẳng. Cao độ tăng theo ga.
- **"Tách" khi gài êm:** click sine ~2–3 kHz, 10–20 ms [E]. **"Cạch" khi va răng:** 3–5 xung sine ~1,2 kHz cách nhau ~15 ms, tắt nhanh [E]. Khi sang số, âm ăn khớp trượt cao độ (glide) theo tốc độ trục sơ cấp khi đồng tốc hãm, ví dụ 1→2: 3 000 → 1 611 v/ph trong ~0,3 s.
- Máy nổ: f = 2 × n/60 (3 000 v/ph → 100 Hz), dùng lại cách làm của video li hợp.

## 7. Nhãn tiếng Việt (1–2 từ) & tiêu đề
Trục sơ cấp · Trục thứ cấp · Bánh răng số 1…5 (gọn: "Số 1"…"Số 5") · Bánh răng lùi · Bánh răng trung gian (lùi) · Ống trượt · Moay ơ · Bộ đồng tốc · Vành đồng tốc · Răng vấu (hoặc Vành răng gài) · Mặt côn · Càng gạt · Trục càng · Bi định vị · Cần số · Cáp số · Truyền lực chính · Vi sai · Ổ bi kim.
Trạng thái: **N** · **Số 1** · **Đồng tốc** · **Đã gài** · "Cạch!" · "730 v/ph" · "22 km/h".
Tiêu đề: **"Hộp số tay hoạt động thế nào?"**. Phụ đề: "Toyota Vios 1.5 · 5 số sàn". Thuật ngữ SGK: "hộp số thường", "cần số", "bánh răng trung gian số lùi". Dùng "li hợp" (theo SGK) cho thống nhất với video trước.

## Chưa kiểm chứng / lưu ý
- Mã hộp số Vios (C50 / C150 / C154) và **i0 (4,312 / 3,722 / 3,526)** chưa có nguồn riêng cho Vios. Tốc độ và mô men ở §5 phụ thuộc i0.
- Số răng, góc côn, thời gian đồng tốc, vị trí chính xác BR5/ống trượt 5, việc Vios dùng cáp: đều là [E] hoặc suy ra từ các xe C-series cùng họ.
