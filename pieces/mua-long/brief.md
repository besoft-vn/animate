# Vì sao có mùa? — brief (video dài thử nghiệm, 16:9, sketchbook, ~4:53)

**Câu hỏi trung tâm:** Tháng bảy Trái Đất xa Mặt Trời nhất, vậy sao Hà Nội lại nóng nhất?
**Trả lời:** mùa đến từ trục nghiêng 23,4°, không phải từ khoảng cách. Có hai cơ chế:
1. góc nắng thẳng hay xiên;
2. ngày dài hay ngắn.

Hai nửa Trái Đất trái mùa nhau. Sài Gòn gần xích đạo nên không có mùa đông.

**Nguồn:** `research.md`, kèm bảng claims. Lời đọc đã khóa trong `script.py` và `chN/voice/script.json`, giọng đã tạo xong. **Không đổi lời.**

## Thế giới hình (chung cho cả 6 chương)

- **Khung hình:** 1920×1080, trang sổ phác thảo (`sketchPage({ grid: 'dots' })`). Trang giấy là thế giới: mỗi chương là **một trang**, camera trượt trên trang đó. Hình cũ vẫn còn trên trang khi camera đi sang chỗ mới.
- **Nhân vật chính:** `hero()`, quả bóng doodle đất nung, sống ở Hà Nội. Bạn ấy:
  - đổ mồ hôi tháng bảy, quàng khăn tháng một;
  - nói ra ngộ nhận (bong bóng suy nghĩ);
  - cầm đèn pin;
  - đứng ở Bắc Cực;
  - ra biển Úc;
  - phản ứng bằng `?` / `!` / `sweat` / `sparkle`.
  Xuất hiện ở mọi chương, r ≈ 60–90.
- **Mặt Trời:** `drawSun()`, vật duy nhất màu vàng phát sáng. Nắng (beam, vùng được chiếu) cũng màu vàng nhạt.
- **Trái Đất:** `drawEarth()`. Quả cầu vẽ chì, biển xanh xám, 2 lục địa đơn giản, xích đạo, trục có chữ "B" ở đầu Bắc, nửa đêm gạch chì.
  - `tilt` tính bằng độ: dương = cực Bắc nghiêng sang PHẢI.
  - Mặt Trời mặc định ở bên TRÁI. Vì vậy tilt **−23.4** = Bắc ngả VỀ Mặt Trời (hạ chí), **+23.4** = ngả RA XA (đông chí).
  - `earthGeom(...).lat(phi)` trả về vĩ tuyến nhìn nghiêng (đoạn thẳng a→b), dùng cho chương 4.
- **Màu = nghĩa:**
  - đất nung = nhân vật;
  - vàng = Mặt Trời / nắng;
  - xanh xám = nước / lạnh;
  - đỏ = 1 con dấu hoặc gạch chân mỗi trang (gạch chân dưới tag chương đã tính là một);
  - còn lại là chì / mực.
- **Chữ:**
  - nhãn viết tay 44–64 px, ≤ 3–5 từ, đặt cạnh vật. KHÔNG chép lời đọc lên hình (phụ đề do YouTube lo).
  - Mỗi trang tô dạ quang (`highlight`) một con số hoặc thuật ngữ.
  - `chTag()` ở góc trái trên trong 6 s đầu chương.
- **Vùng an toàn:** chữ trong x 160–1760, y 120–960. Dải y > 960 để trống (phụ đề).
- **Nhịp:**
  - Một câu là một nhịp hình. Cứ 2–4 s phải có gì đó đổi: nét mới vẽ dần (chì → mực → màu), mũi tên, highlight, nhân vật cử động.
  - Không đứng yên quá 1,5 s (motioncheck sẽ đo).
  - Bố cục đổi, hoặc camera trượt sang vùng mới của trang, mỗi 8–15 s.
- **Chuyển cảnh:** giữa các câu là nối tiếp trên cùng trang (không bridge). Camera đi một hướng mỗi câu, cùng camera ở hai bên ranh giới. Tối đa 1 lần hoà tan (`fade`) mỗi chương. Không dùng shape-morph.
- **Đầu và cuối chương:** khung đầu chương là trang mới (âm thanh lật trang có sẵn trong score). 0,5 s cuối chương nên lùi camera ra cho thấy cả trang (nhịp thở).

## Bảng A/V theo chương

Thời gian của từng câu nằm trong `chN/voice.json` (`VL(id).t0/t1`, `VW(id, 'từ')`). Era của câu i bắt đầu 0,3 s sau khi câu i−1 kết thúc.

### Ch1 — Mở đầu (25.7 s) `ch1-hook`

| id | Lời | Hình |
|---|---|---|
| h1 | Tháng bảy, Trái Đất ở xa Mặt Trời nhất trong cả năm. | Trái trang: lịch "Tháng 7" vẽ dần. Phải trang: sơ đồ nhỏ, Mặt Trời và quỹ đạo, Trái Đất ở điểm xa, có mũi tên khoảng cách và nhãn "xa nhất" (highlight). |
| h2 | Vậy mà đúng lúc ấy, Hà Nội lại đang nóng nhất. | Hero ở phố Hà Nội (vài nét nhà ống) dưới nắng gắt, đổ mồ hôi, nhiệt kế dâng cao. Nhãn "Hà Nội". |
| h3 | Còn đầu tháng một, khi Trái Đất ở gần Mặt Trời nhất, thì Hà Nội lại rét run. | Lịch lật sang "Tháng 1". Sơ đồ: Trái Đất trượt về điểm gần, nhãn "gần nhất". Hero quàng khăn xanh xám, run, hơi thở lạnh; nhiệt kế tụt (`cold`). |
| h4 | Vậy rốt cuộc, điều gì tạo ra mùa hè và mùa đông? | Hai khung nhỏ hè / đông cạnh nhau, ở giữa một dấu "?" lớn vẽ tay. Hero `puzzled`. |
| h5 | Hết video này… vì sao Sài Gòn chẳng bao giờ có mùa đông. | Bản đồ Việt Nam (`vnMap`) vẽ dần. Hà Nội: ☀/❄ luân phiên. Sài Gòn: luôn nắng. Tiêu đề viết tay "Vì sao có mùa?" với `underline` đỏ (thay cho tag). |

### Ch2 — Ai cũng nghĩ thế (39.5 s) `ch2-ngo-nhan`

| id | Lời | Hình |
|---|---|---|
| m1 | gần lửa thì nóng, xa lửa thì lạnh | Hero cạnh bếp lửa trại (lửa vẽ vàng, thuộc họ "nắng / nhiệt"): đứng gần thì `sweat`, lùi xa thì run. Bong bóng suy nghĩ. |
| m2 | sách vở vẽ quỹ đạo thành hình bầu dục dẹt | Trang sách giáo khoa (noteCard to): quỹ đạo elip RẤT dẹt vẽ chì, Trái Đất ở hai đầu, nhãn "hè?" (gần), "đông?" (xa). |
| m3 | hỏi các tân cử nhân Harvard… | 3–4 doodle mũ tốt nghiệp (chì, không màu đất nung) với bong bóng "gần hơn!". Nhãn "1987". |
| m4 | quỹ đạo gần như là một vòng tròn | Gôm (`eraserTool`) xoá elip dẹt. Vẽ lại quỹ đạo đúng tỉ lệ: gần tròn, Mặt Trời gần tâm. Nhãn "gần như tròn". |
| m5 | chỉ chênh nhau khoảng ba phần trăm | Hai thanh đo: 147 và 152 (triệu km), chênh "≈ 3%" (highlight). Hero nhún vai. |
| m6 | khi Hà Nội vào hè, thì nước Úc lại đang giữa mùa đông | Quả cầu: chấm Hà Nội ở trên (nhãn "hè", nắng), chấm Úc ở dưới (nhãn "đông", khăn / gió xanh xám). |
| m7 | cùng một khoảng cách, vậy mà hai nửa lại trái mùa nhau | Mũi tên hai chiều giữa hai chấm, con dấu đỏ "trái mùa!" (`inkStamp`). Lùi camera ra cả trang. |

### Ch3 — Trái Đất nghiêng (61.3 s) `ch3-truc-nghieng`

| id | Lời | Hình |
|---|---|---|
| c1 | Trái Đất vừa quay, vừa hơi nghiêng | Quả cầu lớn ở giữa, đang quay (lục địa trượt nhẹ, mũi tên quay). Trục lúc đầu thẳng đứng (chì), rồi nghiêng dần. |
| c2 | lệch khoảng hai mươi ba độ rưỡi | Cung góc giữa trục và đường thẳng đứng, nhãn "23,4°" (highlight). |
| c3 | trục luôn chỉ về cùng một hướng trong không gian | Lùi ra: Mặt Trời ở giữa, quỹ đạo, Trái Đất ở 4 vị trí. Trục ở cả 4 vị trí song song, cùng chỉ về một ngôi sao (doodleStar "sao Bắc Cực"). Trái Đất đi vòng quanh. |
| c4 | nửa phía Bắc ngả về Mặt Trời… ngả ra xa | Trục cố định −23.4 ở mọi vị trí. Vị trí PHẢI (Mặt Trời ở bên trái Trái Đất): Bắc ngả về, nhãn "Bắc ngả về". Vị trí TRÁI: Bắc ngả ra xa, nhãn "ngả ra xa". (Đã sửa theo phát hiện của agent ch3: bản nháp trước ghi ngược.) |
| c4b | hạ chí, khoảng 21/6… đông chí, cuối tháng 12 | Hai nhãn "hạ chí 21/6" và "đông chí 22/12" viết dưới hai vị trí đó. |
| c5 | Hãy thử với một chiếc đèn pin. | Camera trượt sang vùng mới của trang. Hero cầm `flashlight`, mặt sàn kẻ ô vuông (lưới chì). |
| c6 | chiếu thẳng: vòng nhỏ, rất sáng | Đèn chiếu thẳng xuống: vệt vàng đậm, nhỏ, phủ khoảng 4 ô. Nhãn "4 ô". |
| c7 | chiếu xiên: rộng gấp đôi, mỗi chỗ một nửa | Đèn nghiêng: vệt elip dài, vàng NHẠT hơn, phủ khoảng 8 ô. Nhãn "8 ô = ½" (highlight "gấp đôi"). |
| c8 | Mùa hè nắng thẳng đứng. Mùa đông nắng xiên. | Hai ô cạnh nhau: mặt đất với Mặt Trời cao, tia gần đứng, bóng hero ngắn (nhãn "hè"); Mặt Trời thấp, tia xiên, bóng dài (nhãn "đông"). |
| c9 | góc nắng mới chỉ là một nửa câu chuyện | Hero giơ 1 ngón tay, "½" lớn viết tay. Góc trang hơi cong như sắp lật (gợi chương sau). |

### Ch4 — Ngày dài, ngày ngắn (65.4 s) `ch4-ngay-dai`

| id | Lời | Hình |
|---|---|---|
| d1 | độ dài của ngày | Đồng hồ doodle lớn, kim quay. Nhãn "độ dài ngày". |
| d2 | mỗi vòng quay, nó ở lâu hơn trong vùng sáng | Quả cầu lớn, tilt −23.4, Mặt Trời bên trái, nửa phải là đêm. Vĩ tuyến Hà Nội (`lat(21)`) nhìn nghiêng: phần nằm trong vùng sáng dài hơn phần tối. Một chấm đi dọc vĩ tuyến (quay), sáng lâu hơn tối. |
| d3 | Hà Nội: hạ chí gần 13 tiếng rưỡi, đông chí chưa tới 11 tiếng | Hai thanh ngày / đêm (vàng / chì) kiểu thanh pin. Nhãn "13 giờ 25" và "10 giờ 51" (highlight số hạ chí). |
| d4 | thủ đô Na Uy, hạ chí gần 19 tiếng | Trên quả cầu, vĩ tuyến 60° (Oslo) gần như nằm hết trong vùng sáng. Nhãn "Oslo · gần 19 giờ". |
| d5 | Bắc Cực: không lặn sáu tháng, rồi biến mất sáu tháng | Hero quàng khăn đứng trên băng Bắc Cực. Mặt Trời đi vòng tròn sát chân trời không lặn (nhãn "6 tháng ngày"), rồi trời tối với vài ngôi sao (nhãn "6 tháng đêm"). Không quá 10 sao. |
| d6 | Nắng thẳng hơn, lại chiếu lâu hơn… mùa hè | Phương trình viết tay: [biểu tượng tia thẳng] + [đồng hồ dài] = "HÈ" (highlight). |
| d7 | nửa phía Nam ngả ra xa… đổi ngược lại | Quả cầu: nửa Nam nhãn "đông". Rồi Trái Đất sang vị trí đối diện (tilt +23.4), nhãn đổi chỗ. |
| d8 | người Úc đón Giáng sinh giữa mùa hè, trên bãi biển | Hero đội mũ Noel (chì / đỏ marker cho quả cầu mũ), trên bãi biển với cây dừa, sóng xanh xám, Mặt Trời. |
| d9 | Nếu Trái Đất không hề nghiêng… gần như không còn mùa | Quả cầu trục thẳng đứng (tilt 0). Bốn vị trí quanh Mặt Trời giống hệt nhau, nhãn "= = = =". |
| d10 | sao Thiên Vương nghiêng gần 98 độ… đêm 21 năm | Hành tinh xanh xám (Thiên Vương) nằm lăn, trục gần nằm ngang. Một nửa tối, nhãn "98°" và "21 năm đêm". Hero `wow`. |

### Ch5 — Lời giải (68.2 s) `ch5-loi-giai`

| id | Lời | Hình |
|---|---|---|
| v1 | quay lại câu hỏi ban đầu | Sơ đồ quỹ đạo của ch1 (Mặt Trời, quỹ đạo gần tròn, Trái Đất ở điểm xa tháng 7) vẽ lại, cùng lịch "Tháng 7". |
| v2 | xa hơn một chút, nhưng nửa Bắc ngả hẳn về phía nó | Trái Đất ở điểm xa phóng to: tilt −23.4, Bắc ngả về Mặt Trời. Nhãn "xa hơn 3%" nhỏ và "nghiêng về!" to. |
| v3 | Nắng đứng bóng, ngày dài. Độ nghiêng thắng khoảng cách. | Cán cân doodle: bên "nghiêng" nặng hơn bên "khoảng cách". Con dấu đỏ "nghiêng thắng!". |
| v3b | sao tháng bảy nóng hơn tháng sáu? | Lịch tháng 6 và tháng 7 cạnh nhau. Hero `puzzled`. |
| v3c | đất và biển cần thời gian tích nhiệt, như nồi nước… | Đồ thị viết tay hai đường: "nắng" (vàng) đỉnh ở 21/6, "nhiệt độ" (chì) đỉnh muộn hơn ở tháng 7. Cạnh bên: nồi nước trên bếp, lửa nhỏ dần nhưng hơi nước vẫn bốc. |
| v3d | dưới chí tuyến Bắc, hai lần Mặt Trời lên đỉnh đầu (cuối tháng 5, giữa tháng 7) | Hero đứng, Mặt Trời ngay trên đỉnh đầu, bóng tròn nhỏ dưới chân. Nhãn "cuối 5" và "giữa 7". |
| v4 | Sài Gòn gần xích đạo | Bản đồ Việt Nam (`vnMap`) lớn ở bên phải, chấm Sài Gòn; đường xích đạo chì ở phía dưới (nhãn "xích đạo"). |
| v5 | Mặt Trời luôn lên cao, ngày đêm gần bằng nhau | Ở Sài Gòn: Mặt Trời cao quanh năm, vòng 12 tháng nhỏ. Thanh ngày / đêm gần bằng nhau "12 giờ 45 / 11 giờ 30". |
| v6 | 27–29 độ, chia mùa theo mưa: mùa mưa và mùa khô | Nhiệt kế gần như đứng yên. Hai biểu tượng: mây mưa (xanh xám) "mùa mưa" và nắng khô "mùa khô". |
| v7 | Hà Nội xa xích đạo hơn, gió mùa đông bắc… đủ xuân, hạ, thu, đông | Mũi tên gió lạnh xanh xám từ phía Bắc tràn xuống Hà Nội. Bốn doodle nhỏ quanh Hà Nội: hoa đào, nắng, lá vàng (chì / vàng nhạt), khăn len. Nhãn "xuân · hạ · thu · đông". |

### Ch6 — Tóm lại (32.9 s) `ch6-tom-lai`

| id | Lời | Hình |
|---|---|---|
| r1 | mùa không đến từ khoảng cách | Thước đo khoảng cách bị gạch chéo bằng bút đỏ. |
| r2 | độ nghiêng: nắng thẳng hay xiên, ngày dài hay ngắn | Ba doodle nhỏ thành hàng, viết dần: trục nghiêng 23,4° · đèn pin thẳng / xiên · đồng hồ ngày dài / ngắn. Mỗi cái một dấu tích xanh (`checkMark`). |
| r3 | hai nửa nghiêng ngược nhau, mùa cũng ngược nhau | Quả cầu nhỏ: nửa trên "hè", nửa dưới "đông", mũi tên hai chiều. |
| r4 | Lần tới, khi tháng bảy nắng như đổ lửa… xa Mặt Trời nhất | CALLBACK: đúng hình mở đầu ch1 (lịch "Tháng 7", hero đổ mồ hôi, sơ đồ Trái Đất ở điểm xa), giờ thêm trục nghiêng ngả về Mặt Trời. Hero `happy`, `sparkle`. |
| r5 | Video sau: chiếc điều hoà bê cái nóng ra khỏi phòng… | Hero quạt tay. Doodle cục điều hoà ở phía TRÁI giữa trang, kèm "?". **15 s cuối: nửa PHẢI trang (x > 1000) để trống** cho end screen của YouTube. |
