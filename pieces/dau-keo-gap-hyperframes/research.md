# Nghiên cứu: "Vì sao xe đầu kéo bị gập 'con dao gấp'?" (jackknife) (~70 s, 9:16, không lời đọc)
Nhãn: [A] nguồn gốc: quy chuẩn, luật, cơ quan nhà nước (NHTSA, NTSB), sổ tay lái xe chính thức, luận án/bài báo khoa học · [B] nguồn thứ cấp uy tín (báo, Wikipedia, trang hãng/đại lý) · [C] nguồn yếu (trang bán hàng, tóm tắt tìm kiếm, tài liệu chưa mở được) · [E] ước lượng / tự tính (ghi phép tính). Không đưa số [E] lên màn hình như sự thật; nếu bắt buộc thì dùng "≈" và ghi "minh hoạ".

## 0. Xe tham khảo (giữ như các video trước)
Đầu kéo **HOWO 6×4** + **sơ mi rơ moóc 3 trục 40 ft** (THACO), tổ hợp **≤ 48 t**, dài **16,9 m**. Số lấy từ `pieces/xe-tai-vao-cua-hyperframes/research.md` (XTVC), `pieces/mam-keo-dau-keo-hyperframes/research.md` (MK), `pieces/phanh-dong-co-hyperframes/research.md` (PDC), `pieces/dong-co-dau-keo-hyperframes/research.md` (DK).

| Hạng mục | Giá trị | Nhãn |
|---|---|---|
| Trục lái → tâm cụm 2 cầu chủ động | **3,90 m** (3 225 + 1 350 mm) | [E/C] XTVC §1.1 |
| Chốt kéo (mâm kéo) | ngay trên / hơi trước tâm cụm cầu sau | [E] XTVC, MK |
| Chốt kéo → tâm cụm 3 trục rơ moóc | **8,93 m** | [A/B] THACO, XTVC |
| Khối lượng bản thân đầu kéo | **8,1 t** (≈ 4,8 t cầu trước / 3,3 t cụm cầu sau) | 8,1 t [B] MK §3b; chia trục [E] |
| Tải đè lên mâm kéo khi chở đủ 48 t | **≈ 16–17 t** | [E] MK §3b |
| Tải trên cụm 2 cầu chủ động khi chở đủ | **≈ 18 t** (giới hạn cụm trục kép) | [A] TT 39/2024 qua MK |
| Rơ moóc rỗng | **≈ 7 t**, đè lên mâm ≈ **2–3 t** | [E] (không có bảng hãng) |
| Tải trên cụm cầu chủ động khi thùng rỗng | 3,3 + ≈ 2,5 ≈ **≈ 6 t** → **≈ 1/3** so với khi chở đủ | [E-tính] |
| Phanh động cơ (Jacobs, X15 450 hp) | **540 hp = 403 kW ở 1 900 v/ph** | [A] JAKE qua DK §7 |
| Mâm kéo cho xoay ngang | **± 90°** | [A] dự thảo TCVN 2023 (UN R55) qua MK |

## 1. Nguồn
- **OR-CDL2** = Oregon Commercial Driver Manual §2 (bản sao sổ tay CDL mẫu toàn quốc của Mỹ), https://www.oregon.gov/odot/dmv/pages/online_cdl_manual_2/section_2.aspx — §2.19 trượt bánh: "By far the most common skid is one in which the rear wheels lose traction through excessive braking or acceleration"; "With vehicles towing trailers, a drive-wheel skid can let the trailer push the towing vehicle sideways" → gập đột ngột; xử lý "Stop Braking. This will let the rear wheels roll again…", rồi "Counter-steer". §2.3.4: "When your drive wheels have poor traction, the retarder may cause them to skid… turn the retarder off whenever the road is wet, icy, or snow covered." §2.6.2: "Wet roads can double stopping distance"; "Reduce speed by about one-third (e.g., slow from 55 to about 35 mph) on a wet road"; "Right after it starts to rain, the water mixes with oil left on the road". §2.6.3: "Slow to a safe speed before you enter a curve"; "Braking in a curve is dangerous because it is easier to lock the wheels and cause a skid." §2.6.6: "Shift your transmission to a low gear before starting down the grade". §2.7.1: "at least one second for each 10 feet of vehicle length at speeds below 40 mph… add 1 second". [A]
- **OR-CDL6** = cùng sổ tay §6 xe tổ hợp, https://www.oregon.gov/odot/dmv/pages/online_cdl_manual_2/section_6.aspx — "When the wheels of a trailer lock up, the trailer will tend to swing around", dễ xảy ra khi thùng rỗng/nhẹ; "Once the trailer swings out of your lane, it's very difficult to prevent a jackknife"; "Your tractor can jackknife very quickly"; "Release the brakes to get traction back"; không dùng van tay phanh rơ moóc để kéo thẳng xe; "When lightly loaded, the very stiff suspension springs and strong brakes give poor traction"; "All trailers and converter dollies built on or after March 1, 1998, are required to have ABS"; nếu chỉ rơ moóc có ABS mà đầu kéo bắt đầu gập: "let up on the brakes". [A] (Sổ tay PA tiếng Việt của bang Pennsylvania có bản dịch chính thức cùng nội dung: https://www.pa.gov/content/dam/copapwp-pagov/en/penndot/documents/public/dvspubsforms/bdl/bdl-manuals/commercial-drivers-manual/pub_223v.pdf — chưa mở lại lần này, xem MK.)
- **NTSB89** = NTSB Safety Recommendation H-89-45 (29/11/1989) gửi FHWA, bản lưu https://webarchive.library.unt.edu/eot2008/20090118102708/http:/ntsb.gov/Recs/letters/1989/H89_44.pdf — vụ Decatur, Texas 1985: đầu kéo kéo **rơ moóc rỗng**, dốc ≈ 3 %, ≈ 60 mph, **đường ướt** (mưa đầu mùa sau 40 ngày khô, mặt đường bóng), phanh động cơ Jacobs để mức tối đa; tài xế chỉ nhả ga, **không đạp phanh** → "fast and immediate jackknife", xoay ≈ 120°. Sổ tay Jacobs (trích trong thư): "If the tractor drive wheels lock or there is a fishtail motion, immediately turn off the master switch…". Nghiên cứu UMTRI cho NHTSA (DOT HS 806 672): tài xế thử nghiệm giàu kinh nghiệm "could not recover from the rapid jackknifes that occurred on a slippery surface in an empty vehicle… when decelerating with the engine retarder"; phanh động cơ + rơ moóc rỗng tương đương đạp phanh ≈ 20 psi (đầu kéo 1 cầu sau) / ≈ 10 psi (đầu kéo 2 cầu sau). [A]
- **DUNN** = A. L. Dunn, "Jackknife stability of articulated tractor semitrailer vehicles with high-output brakes and jackknife detection on low coefficient surfaces", luận án TS, Ohio State Univ. (2003), https://etd.ohiolink.edu/acprod/odb_etd/ws/send_file/send?accession=osu1061328963&disposition=inline — mô phỏng TruckSim + đo thật ở NHTSA VRTC; mặt đường: bê tông khô μ ≈ 0,90, nhựa khô ≈ 0,75, Jennite ướt ≈ 0,40, mặt ướt 0,375; kịch bản "medium μ 0,55", "low μ 0,30". Kết luận: tổ hợp nguy hiểm nhất là **thùng nhẹ + mặt đường trơn**; **đầu kéo không có ABS + rơ moóc có ABS → gập (hoặc góc gập > 60°) ở mọi điều kiện**; cả hai có ABS → không gập, không ra khỏi làn; cả hai không ABS → gập 3/16 lần vì các bánh bó cứng gần như cùng lúc (< 0,5 s). [A]
- **VCME18** = Nguyễn Thanh Tùng, Võ Văn Hường và cs., "Ảnh hưởng của cường độ phanh đến hiệu quả phanh đoàn xe sơmi-rơmoóc trên đường khô ở vận tốc 80 km/h", Hội nghị Cơ khí toàn quốc VCME 2018, https://khcn.haui.edu.vn/media/29/uffile-upload-no-title29817.pdf — "Khi phanh đột ngột đoàn xe sơmi-rơmoóc thường mất ổn định và gây tai nạn giao thông"; đường khô hệ số bám φmax = 0,8; phanh 90–100 % thì bánh cầu 3 và 6 bó cứng, "đoàn xe có dấu hiệu mất ổn định". [A] (thuật ngữ tiếng Việt học thuật: "đoàn xe sơmi-rơmoóc", "hệ số bám")
- **KELLER73** = A. T. Keller, "Jackknife Control for Tractor-Trailer", SAE 730643 (1973), https://saemobilus.sae.org/papers/jackknife-control-tractor-trailer-730643 — tóm tắt: thử nghiệm cho thấy khi góc giữa đầu kéo và thùng **≥ 25°** là "angle of no return"; đề xuất thiết bị giới hạn góc còn ± 15°; đường ướt/băng/tuyết làm nặng hơn. [B] (chỉ đọc tóm tắt, bài đầy đủ trả phí; số liệu cũ)
- **FMVSS121** = 49 CFR 571.121, https://www.law.cornell.edu/cfr/text/49/571.121 — S5.1.6.1(b): mọi đầu kéo sản xuất từ **01/3/1997** phải có ABS điều khiển trực tiếp bánh ít nhất một cầu trước và một cầu sau; S5.2.3.1(a): sơ mi rơ moóc từ **01/3/1998** phải có ABS cho ít nhất một trục. [A]
- **FMVSS136** = 49 CFR 571.136, https://www.law.cornell.edu/cfr/text/49/571.136 — ESC (chống xoay thân + chống lật) bắt buộc cho đầu kéo > 11 793 kg: đầu kéo 3 trục (cầu trước ≤ 6 622 kg) từ **01/8/2017**, mọi đầu kéo từ **01/8/2019**. [A]
- **FR2015** = Final rule FMVSS 136, Federal Register 23/6/2015, https://www.govinfo.gov/content/pkg/FR-2015-06-23/pdf/2015-14127.pdf — ESC ngăn **40–56 %** vụ lật không do va chạm và **14 %** vụ mất lái (gồm gập, xô hàng, tránh, đánh lái); khi thử nghiệm dùng **cáp chống gập** (anti-jackknife cables), góc tối thiểu 45°, chỉ để bảo vệ xe thử. [A]
- **WIKI-JK** = https://en.wikipedia.org/wiki/Jackknifing — định nghĩa "folding… resembles the acute angle of a folding pocket knife"; đầu kéo trượt bị rơ moóc đẩy từ phía sau, có thể quay ngược đầu; "trailer swing" (rơ moóc văng) khác với gập, ít nghiêm trọng hơn, hay gặp khi thùng rỗng; ABS trên đầu kéo hiệu quả hơn hẳn thiết bị cơ khí giới hạn góc (thành công hạn chế); phanh riêng rơ moóc ("trolley brake") dùng nhiều sẽ mòn/nóng phanh rơ moóc → phanh gấp thì đầu kéo bó cứng trước. [B]
- **OVERDRIVE** = Overdrive, "Braking News", https://www.overdriveonline.com/business/article/14879654/braking-news — không bao giờ dùng phanh động cơ khi chạy không thùng hoặc thùng rỗng trên đường trơn; đường hơi trơn + chở đủ: thử nhả ga xem xe có ổn không rồi mới bật mức thấp nhất; tắt ngay nếu đầu kéo bắt đầu trượt. [B] (chỉ đọc qua tóm tắt tìm kiếm); Volvo VNL: công tắc phanh động cơ phải tắt khi chạy không thùng hoặc đường trơn (manualslib, tóm tắt tìm kiếm) [C].
- **BXD26** = Báo Xây dựng 25/8/2026, "Thêm nhiều loại xe ô tô bắt buộc phải có phanh ABS", https://baoxaydung.vn/them-nhieu-loai-xe-o-to-bat-buoc-phai-co-phanh-abs-19226082416173763.htm — hiện **QCVN 09:2024/BGTVT chỉ bắt buộc ABS cho ô tô khách giường nằm**; dự thảo quy chuẩn thay thế (Bộ Xây dựng lấy ý kiến): "Ô tô thuộc nhóm M và N trừ loại có từ năm trục trở lên phải được trang bị hệ thống chống bó cứng bánh xe khi phanh" — chưa có ngày hiệu lực. [B]
- **QCVN11** = QCVN 11:2024/BGTVT (rơ moóc, sơ mi rơ moóc; TT 48/2024/TT-BGTVT ngày 15/11/2024), https://static3.luatvietnam.vn/uploaded/others/2025/01/15/qcvn_11_2024_bgtvt_1501093948.docx — mục 2.11 phanh: phanh chính tác động lên tất cả bánh; phanh khí nén có đường cấp + đường điều khiển; **2.11.6.3 "Trong trường hợp hệ thống phanh của xe có thêm các bộ phận phụ trợ khác như ABS thì phải có thêm một đường điện điều khiển"** → **không bắt buộc ABS** cho sơ mi rơ moóc, chỉ quy định đường điện nếu có. [A] (đọc bản docx đăng trên luatvietnam)
- **TP-90** = Tiền Phong 17/3/2026, "Clip: Xe đầu kéo lao lên vỉa hè, rơ moóc quăng gập 90 độ", https://tienphong.vn/clip-xe-dau-keo-lao-len-via-he-ro-mooc-quang-gap-90-do-post1827767.tpo — trời mưa, đường trơn; "Tình huống phanh gấp khiến phần rơ moóc phía sau bị quăng gập 90 độ với đầu xe." [B]
- **MBBD** = mercedesbinhduong.vn, "Xe ô tô kéo theo rơ moóc", https://mercedesbinhduong.vn/bai-viet/xe-o-to-keo-theo-ro-mooc/ — "Tránh phanh gấp đột ngột, dễ gây hiện tượng "đập đuôi" (jackknifing)…" [C]
- **BHT** = Báo Hà Tĩnh, "Những kỹ năng an toàn khi đi gần xe container", https://baohatinh.vn/nhung-ky-nang-an-toan-khi-di-gan-xe-container-post166574.html — nếu rơ moóc phanh chậm hơn đầu kéo có thể bị đẩy lệch ngang (qua tóm tắt tìm kiếm) [C].
- **NHTSA-811734** = NHTSA, "Class 8 Truck-Tractor Yaw Stability Control Testing", https://www.nhtsa.gov/sites/nhtsa.gov/files/811734.pdf — **không tải được (403)**; tóm tắt tìm kiếm nói một đầu kéo dù bật ESC vẫn gập > 30° vì ESC chỉ can thiệp sau khi gập đã bắt đầu. [C, chưa kiểm]

## 2. Vật lý: gập đầu kéo xảy ra thế nào
### 2a. Chuỗi sự kiện (đúng thứ tự thời gian)
1. **Cầu sau đầu kéo bị hãm quá sức bám** → bánh bó cứng (hoặc gần bó cứng). Nguyên nhân: phanh gấp; **phanh động cơ / phanh khí xả** (chỉ hãm cầu chủ động) trên đường trơn; xuống dốc; **thùng rỗng** (cầu sau đè nhẹ, nhíp cứng, phanh mạnh dư) [A] OR-CDL2 §2.19, §2.3.4; OR-CDL6; NTSB89.
2. **Bánh trượt mất lực bám ngang.** Lốp đang lăn giữ ngang được nhờ góc trượt; lốp bó cứng thì toàn bộ ma sát hướng ngược chiều trượt, gần như không còn lực "giữ làn" [E: lý thuyết lốp chuẩn, giống video ABS `pieces/abs-nguyen-ly-hyperframes/research.md` §μ–độ trượt].
3. **Rơ moóc (khối lớn, còn đà) đẩy chốt kéo về phía trước.** Lực đẩy này đặt ngay trên cầu sau đầu kéo đang không còn bám ngang → chỉ cần lệch một chút (đường cong, mặt đường nghiêng, đánh lái nhẹ) là cầu sau văng ra ngoài: "a drive-wheel skid can let the trailer push the towing vehicle sideways" [A] OR-CDL2.
4. **Đầu kéo xoay quanh chốt kéo**, góc gập tăng nhanh dần (lệch càng lớn, thành phần lực đẩy ngang càng lớn → tự khuếch đại) [E-tính, mô phỏng §2c].
5. Qua **≈ 25°** coi như không cứu được [B] KELLER73; đầu kéo đập vào hông thùng, quay ngang ≥ 90° [A] NTSB89 (≈ 120°), [B] TP-90 (90°).

**Bánh trước bó cứng** thì xe chỉ lao thẳng, không gập [A] OR-CDL2 §2.19.3. **Tất cả bánh bó cứng cùng lúc** thì ít gập (Dunn: 3/16 lần) [A] DUNN; mô phỏng của tôi cũng không gập [E].

### 2b. Hai kiểu "gập" — phân biệt
| | Gập đầu kéo (tractor jackknife) — **chủ đề video** | Rơ moóc văng (trailer swing) |
|---|---|---|
| Bánh bó cứng | Cầu chủ động **đầu kéo** | Các trục **rơ moóc** |
| Cái gì xoay | **Đầu kéo** xoay quanh chốt kéo, gập vào hông thùng | **Thùng** quét ra làn bên, đầu kéo vẫn thẳng |
| Mức độ | Rất nhanh, tài xế mất lái hoàn toàn | Chậm hơn, thường tự thẳng lại khi nhả phanh; nhưng đã văng ra khỏi làn thì rất khó cứu |
| Xử lý theo sổ tay | Nhả phanh để bánh lăn lại, đánh lái ngược | Nhả phanh; **không** dùng van tay phanh rơ moóc |
| Nguồn | [A] OR-CDL2, OR-CDL6 ("Your tractor can jackknife very quickly"), NTSB89 | [A] OR-CDL6; [B] WIKI-JK ("not as serious") |

### 2c. Bao nhiêu giây? — mô phỏng của tôi [E, chỉ để làm hoạt hình]
Không tìm được nguồn công bố "từ lúc bó cứng đến lúc gập mất bao nhiêu giây" cho xe giống xe tham khảo. Nguồn chỉ nói định tính: "very quickly" [A] OR-CDL6, "fast and immediate" [A] NTSB89. Tôi viết một mô hình phẳng 2 khối (đầu kéo 8,1 t, I ≈ 30 000 kg·m²; rơ moóc rỗng 7 t/I ≈ 110 000 hoặc đầy 40 t/I ≈ 540 000; độ cứng lốp 7·N/rad, bão hoà μN; bánh bó cứng = ma sát trượt ngược chiều vận tốc điểm tiếp xúc; khớp chốt kéo lò xo cứng; lái giữ cố định), script ở `/tmp/claude-0/s/842112162524/scratchpad/sim/jk.py` (không lưu vào repo). Đường ướt μ 0,5 (trượt 0,4), 60 km/h, đầu kéo ôm đường cong rất nhẹ (lái 0,3°):

| Kịch bản | 5° | 15° | 30° | 90° | Ghi chú |
|---|---|---|---|---|---|
| Thùng rỗng, cầu sau bó cứng (phanh động cơ), ướt | 1,3 s | 1,7 s | 2,0 s | **2,9 s** | xe còn ≈ 35 km/h khi gập 90° |
| Như trên, cua gắt hơn (lái 1°) | 0,8 s | 1,2 s | 1,6 s | 2,4 s | |
| Như trên, đi thẳng, lệch ban đầu 1° | 3,2 s | 3,7 s | 4,1 s | 5,0 s | thẳng thì "ủ" lâu hơn, nhưng vẫn gập |
| Thùng đầy, cầu sau bó cứng, rơ moóc phanh 0,3 g | 1,2 s | 1,7 s | 2,0 s | 3,0 s | thùng đầy vẫn gập nếu cầu sau bó cứng |
| Khô μ 0,85, thùng rỗng, cầu sau bó cứng | 1,3 s | 1,8 s | 2,2 s | 2,9 s | |
| Cầu sau **không** bó cứng (hãm vừa sức bám) | — | — | — | — | ổn định, góc ≈ 0,7° |
| Bó cứng, **nhả ra ở 1,0 s** (góc ≈ 2,5°) | | | | | **xe thẳng lại** |
| Bó cứng, nhả ở 1,2 s (≈ 5°) | | | | | thẳng lại |
| Bó cứng, nhả ở 1,5 s (≈ 9°) | | 1,9 s | 4,7 s | | không tự thẳng (lái cố định, chưa đánh lái ngược) |
| Rơ moóc bó cứng, đầu kéo lăn (trailer swing) | | | | | góc chỉ ≈ 8° sau 4,5 s — chậm hơn hẳn |

Kết luận dùng cho kịch bản [E]: **gập phát triển trong ≈ 2–3 s; từ 5° lên 90° chỉ ≈ 1,5 s; "cửa sổ cứu" chỉ ≈ 1 s đầu (góc dưới ≈ 5–8°)**. Phù hợp định tính với KELLER73 (≥ 25° là hết cứu) và NTSB89. Trên hình viết **"≈ 1 giây"** kèm "minh hoạ", không viết "2,9 s".

### 2d. Vì sao thùng rỗng / đường ướt / xuống dốc / vào cua làm tệ hơn
- **Thùng rỗng:** cụm cầu chủ động chỉ ≈ 6 t thay vì ≈ 18 t → sức bám ≈ 1/3 [E-tính]; nhíp cứng + phanh thiết kế cho xe đầy → dễ bó cứng [A] OR-CDL6. UMTRI/NTSB: phanh động cơ với thùng rỗng ≈ đạp phanh 10–20 psi chỉ dồn vào cầu sau [A] NTSB89.
- **Phép tính then chốt [E-tính]:** phanh động cơ 403 kW; nếu ở 60 km/h (16,7 m/s) máy đang ≈ 1 900 v/ph thì lực hãm ở bánh ≈ 403 000 / 16,7 ≈ **24 kN**. Sức bám cầu sau khi thùng rỗng, đường ướt μ ≈ 0,45: 6 t × 9,81 × 0,45 ≈ **26 kN**. → **Riêng phanh động cơ đã chạm giới hạn bám**; thêm chút phanh chân là bó cứng. Thùng đầy: 18 t × 9,81 × 0,45 ≈ 79 kN (dư ≈ 3 lần). Khô μ 0,8: rỗng ≈ 47 kN. (Giả định: số đang dùng làm máy quay ≈ 1 900 v/ph; phanh khí xả HOWO yếu hơn Jake ≈ một nửa [A] FleetOwner qua PDC → ≈ 12 kN.)
- **Đường ướt:** μ ướt ≈ 0,4–0,55 so với khô ≈ 0,75–0,9 [A] DUNN; VN khô φ ≈ 0,8 [A] VCME18; mưa đầu sau ngày khô: nước trộn dầu, trơn nhất [A] OR-CDL2, NTSB89 ("first rain in over 40 days"). Quãng phanh có thể gấp đôi [A] OR-CDL2.
- **Xuống dốc:** tài xế dùng phanh động cơ liên tục (đúng khi đường khô), một phần trọng lượng chuyển sang cầu trước, xe khó giảm tốc → dễ phanh mạnh giữa dốc [E]; NTSB89 vụ dốc 3 % [A].
- **Vào cua:** đã có lực ly tâm cần lực bám ngang; phanh trong cua dễ bó cứng [A] OR-CDL2 §2.6.3; mô phỏng: cua gắt hơn → gập sớm hơn [E].

## 3. Hậu quả (để vẽ)
- Đầu kéo quay ngang **≥ 90°** so với thùng [B] TP-90; NTSB89 ≈ 120°. Mâm kéo cho xoay tới ± 90° nên đầu kéo đập vào hông thùng [A] dự thảo TCVN qua MK.
- **Chắn đường:** đầu kéo dài ≈ 6,8 m nằm ngang, làn đường 3,5–3,75 m → chắn **≈ 2 làn** [E-tính]; cả tổ hợp 16,9 m có thể nằm chéo cả mặt đường.
- **Lật:** xe trượt ngang chạm lề/gờ → lật; NTSB89 vụ Mineral Wells "jackknifed out of control, and overturned" [A]. Hơn nửa số tài xế xe tải chết là do lật xe [A] OR-CDL6 (không đưa lên hình).
- **Ép xe bên cạnh:** đầu kéo/thùng quét sang làn bên, lề đường (xe máy ở VN đi sát lề phải) [E; ví dụ vụ ôm cua ở Tuyên Quang chỉ qua tóm tắt tìm kiếm, không dùng chi tiết nạn nhân].
- **Thuật ngữ tiếng Việt:** báo chí dùng "**quăng gập 90 độ**" [B] TP-90, "**đập đuôi**" [C] MBBD, "mất lái", "văng đuôi"; học thuật: "đoàn xe sơmi-rơmoóc mất ổn định" [A] VCME18. Không tìm thấy bài nào dùng nguyên cụm "con dao gấp" — đó là dịch từ "jackknife / folding pocket knife" [B] WIKI-JK. → Tiêu đề: "Vì sao xe đầu kéo bị **gập**?" ổn; "con dao gấp" dùng trong ngoặc như hình ảnh so sánh.

## 4. Phòng tránh
| Biện pháp | Nội dung | Nhãn |
|---|---|---|
| **ABS đầu kéo + rơ moóc** | Mỹ bắt buộc: đầu kéo **01/3/1997**, rơ moóc **01/3/1998** | [A] FMVSS121, OR-CDL6 |
| Vì sao cần ABS **trên đầu kéo** | Đầu kéo không ABS → gập ở mọi điều kiện mô phỏng; cả hai có ABS → góc gập không quá 5°, không ra khỏi làn | [A] DUNN |
| **VN** | QCVN 09:2024: ABS chỉ bắt buộc cho **xe khách giường nằm**; dự thảo mới mở rộng ra nhóm M, N (đầu kéo thuộc N3) trừ xe ≥ 5 trục, chưa có hiệu lực. QCVN 11:2024 (rơ moóc): **không bắt buộc ABS**, chỉ yêu cầu đường điện điều khiển nếu có ABS | [B] BXD26; [A] QCVN11 |
| **Tắt phanh động cơ / phanh khí xả khi đường trơn** | sổ tay CDL: "turn the retarder off whenever the road is wet, icy, or snow covered"; Jacobs: bánh cầu sau bó cứng hoặc lắc đuôi → tắt công tắc ngay; thùng rỗng/không thùng trên đường trơn: không dùng | [A] OR-CDL2, NTSB89; [B] OVERDRIVE |
| Phanh động cơ tích hợp ABS | X15 Intebrake: ABS cắt phanh động cơ khi bánh trượt | [A] JAKE qua PDC §5 |
| **Giảm tốc trước cua, không phanh trong cua** | "Slow to a safe speed before you enter a curve" | [A] OR-CDL2 §2.6.3 |
| **Phanh khi xe đang thẳng, nhẹ và sớm**, tránh phanh hoảng loạn | "allow lots of following distance… brake early"; "avoid panic stops" | [A] OR-CDL6 |
| **Về số thấp trước khi xuống dốc** | "Shift… to a low gear before starting down the grade" | [A] OR-CDL2 §2.6.6 |
| **Đường ướt giảm ≈ 1/3 tốc độ** | 55 → 35 mph; với xe tham khảo 60 → 40 km/h | [A] OR-CDL2; quy đổi [E] |
| **Khoảng cách** | ≥ 1 s cho mỗi 10 ft chiều dài (< 40 mph), nhanh hơn thì +1 s → xe 16,9 m ≈ 55 ft → **≈ 6–7 s** | [A] OR-CDL2 §2.7.1; [E-tính] |
| Không dùng van tay phanh rơ moóc khi chạy | chỉ để thử phanh | [A] OR-CDL6 |
| **ESC / RSC** | Mỹ bắt buộc ESC đầu kéo từ 01/8/2017 (3 trục) – 01/8/2019 (tất cả); ngăn 40–56 % vụ lật, 14 % vụ mất lái (gồm gập) | [A] FMVSS136, FR2015 |
| ESC không phải phép màu | Thử nghiệm NHTSA: có ESC vẫn gập > 30° vì can thiệp muộn | [C] NHTSA-811734 (chưa đọc được) |
| **Thiết bị "chống gập"** | Có thật nhưng ít dùng: SAE 1973 đề xuất giới hạn góc ± 15° (thành công hạn chế theo Wikipedia); hiện chủ yếu là **cáp chống gập trên xe thử nghiệm** (NHTSA, góc tối thiểu 45°), không phải trang bị phổ biến trên xe chạy đường | [B] KELLER73, WIKI-JK; [A] FR2015 |
| Phanh rơ moóc không trễ hơn đầu kéo | cân chỉnh van, đường hơi; nếu đầu kéo hãm trước, rơ moóc dồn | [C] BHT, romooc.vn; [E] |

## 5. Khi xe bắt đầu gập: tài xế làm gì (chỉ theo sổ tay)
- **Gập đầu kéo:** "**Stop Braking.** This will let the rear wheels roll again" → "**Counter-steer**" (đánh lái ngược hướng trượt, rồi trả lái nhanh để không trượt sang phía kia) [A] OR-CDL2 §2.19.2. Nếu chỉ rơ moóc có ABS: "let up on the brakes until you regain control" [A] OR-CDL6.
- **Tắt phanh động cơ** ngay khi bánh sau bó cứng / lắc đuôi [A] NTSB89 (trích sổ tay Jacobs); [B] OVERDRIVE (tắt hoặc đạp ly hợp).
- **Rơ moóc văng:** "Release the brakes to get traction back"; không dùng van tay phanh rơ moóc [A] OR-CDL6.
- Thời gian để làm: rất ngắn — mô phỏng ≈ 1 s đầu [E]; tài xế thử nghiệm giàu kinh nghiệm vẫn không cứu được khi thùng rỗng trên đường trơn với phanh động cơ [A] NTSB89. → Thông điệp chính của video: **phòng hơn chữa** (tắt phanh động cơ, giảm tốc trước).

## 6. Bảng số chính
| Số | Ý nghĩa | Nhãn | Lên hình? |
|---|---|---|---|
| 60 km/h | tốc độ cảnh mở (đổ dốc, trời mưa) | chọn | có |
| ≈ 6 t vs ≈ 18 t | tải trên cầu chủ động: thùng rỗng vs đầy | [E-tính] / 18 t [A] | có, kèm "≈" ("≈ 1/3") |
| ≈ 24 kN ≈ 26 kN | lực phanh động cơ ≈ sức bám cầu sau (rỗng, ướt) | [E-tính] | có thể, dạng 2 thanh bằng nhau, chữ "≈ bằng nhau" |
| μ ≈ 0,8 khô / ≈ 0,45 ướt | hệ số bám | [A] DUNN, VCME18 | phụ |
| ≈ 1 giây | cửa sổ nhả phanh còn cứu được | [E, mô phỏng] | có, "≈", "minh hoạ" |
| ≈ 25° | "góc không quay lại" | [B] KELLER73 | có, vạch đỏ đồng hồ góc gập |
| 90° | gập vuông góc (tin VN), mâm kéo cho ± 90° | [B] TP-90, [A] TCVN | có |
| ≈ 2 làn | đầu kéo nằm ngang chắn đường | [E-tính] | có, "≈" |
| 1997 / 1998 | Mỹ bắt buộc ABS đầu kéo / rơ moóc | [A] FMVSS121 | FB/không |
| 40–56 % | ESC ngăn vụ lật (Mỹ) | [A] FR2015 | không |
| 60 → 40 km/h | giảm 1/3 tốc độ khi đường ướt | [A] + quy đổi | có thể (cảnh cuối) |
| 6–7 s | khoảng cách theo sau | [E-tính từ A] | không (rối) |

## 7. Kịch bản cảnh (≈ 72 s; dòng nhỏ trên tiêu đề: "XE ĐẦU KÉO")
Màu: xanh lam = nước/đường ướt; vàng = lực bám lốp; đỏ = lực đẩy / nguy hiểm / bánh bó cứng; xanh lá = cách đúng; xám = rơ moóc (mờ 35 % khi không nói tới). Đồng hồ góc gập (cung 0–90°, vạch đỏ từ 25°) dùng từ cảnh 4 tới cảnh 7, cùng vị trí trên màn hình.
Toạ độ vẽ theo XTVC (x mm, 0 = trục lái): cầu sau −3 225/−4 575, chốt kéo −3 900, trục rơ moóc −11 520/−12 830/−14 140.

| # | Thời gian | Tiêu đề | Dòng phụ (≤ 36) | Số chính | Nhãn (≤ 3) | Hình / chuyển động |
|---|---|---|---|---|---|---|
| 1 | 0–8 s | Đổ dốc trời mưa | 60 km/h, thùng rỗng, mặt đường ướt | **60 km/h** | mưa · thùng rỗng | NGOÀI, tốc độ thật: nhìn ngang 3/4, đầu kéo + sơ mi rơ moóc rỗng (khung xương, không container) xuống dốc nhẹ, mặt đường loang nước phản chiếu, vệt mưa. Bánh quay nhoè. Cuối cảnh: đèn hậu không sáng (chưa đạp phanh) nhưng tiếng máy đổi giọng "phanh động cơ". |
| 2 | 8–16 s | Cầu sau đầu kéo | Thùng rỗng: cầu sau đè rất nhẹ | **≈ 6 t** (đầy: 18 t) | cầu chủ động · chốt kéo | VÀO TRONG: zoom vào cụm 2 cầu sau + mâm kéo; phần còn lại mờ 35 %. Mũi tên tải trọng đè xuống cầu sau: rỗng mũi tên nhỏ, so nhanh với hình bóng xe đầy mũi tên to gấp 3 (cùng khung, giữ 2 s). Lốp vàng = "vùng bám" nhỏ lại. |
| 3 | 16–25 s | Phanh động cơ hãm | Đường ướt: bánh sau bó cứng, trượt | **≈ 24 kN ≈ sức bám** (hai thanh bằng nhau) | phanh động cơ · bánh bó cứng | Cùng cận cảnh. Thanh đỏ "lực hãm" mọc lên bằng thanh vàng "sức bám"; vạch quay trên lốp chậm dần rồi đứng hẳn (0 v/ph) trong khi mặt đường vẫn trôi; vệt nước toé dài sau lốp. Chậm lại ×4, nhãn "chậm lại". |
| 4 | 25–34 s | Thùng đẩy chốt kéo | Bánh trượt thì không giữ được ngang | **≈ 1 giây** (để kịp nhả phanh) | chốt kéo · lực đẩy | NHÌN TỪ TRÊN XUỐNG, chậm lại: mũi tên đỏ to từ rơ moóc dồn vào chốt kéo; cầu sau đầu kéo (đỏ, bó cứng) bắt đầu dạt ngang; đồng hồ góc gập 0° → 5°. Đồng hồ đếm "≈ 1 s". |
| 5 | 34–43 s | Đầu kéo xoay quanh chốt | Qua ≈ 25° thì gần như hết cứu | **25°** | góc gập · vạch đỏ | Từ trên xuống, vẫn chậm rồi nhanh dần: đầu kéo quay quanh chốt; kim đồng hồ qua 15° → vạch đỏ 25° (nháy) → 60°. Vệt lốp cầu sau vẽ cung trên đường. Thời gian trôi thật ≈ 1,5 s kéo dài thành ≈ 8 s. |
| 6 | 43–52 s | Gập vuông góc | Đầu kéo quay ngang, chắn hai làn | **90°** | làn bên · lề đường | Từ trên xuống, góc 90°: đầu kéo nằm ngang đường, vạch kẻ 2 làn bị chắn; một xe con trên làn bên phanh gấp (chỉ bóng, không người). Đầu kéo nghiêng nhẹ (nguy cơ lật), tiếng va "cạch" khi cabin chạm hông thùng. Không máu, không người bị nạn. |
| 7 | 52–62 s | Nhả phanh kịp lúc | Nhả phanh để bánh lăn và bám lại | **≈ 1 giây** hoặc góc **≈ 5° → 0°** | ✗ giữ phanh · ✓ nhả phanh | SO SÁNH cùng khung trên–dưới (hoặc trái–phải), cùng thời điểm, giữ ≥ 2 s: ✗ đỏ: phanh động cơ vẫn bật → kim 90°, đầu kéo gập; ✓ xanh lá: nhả phanh / ABS ở ≈ 1 s → lốp quay lại, đồng hồ về ≈ 0°, xe thẳng. Chênh lệch lớn: 90° vs 0°. |
| 8 | 62–72 s | Đường trơn: phòng trước | Tắt phanh động cơ khi đường trơn | **60 → 40 km/h** | ✓ tắt phanh động cơ · ✓ giảm tốc trước cua | NGOÀI, tốc độ thật: cùng đoạn dốc mưa cảnh 1, công tắc phanh động cơ (biểu tượng chung, không logo) gạt OFF, xe giảm tốc trước khúc cua, phanh khi xe thẳng, đi qua cua thẳng hàng. Thẻ kết: **"Bánh còn lăn, xe còn thẳng."** |

Ghi chú bố cục: hình chính trong y 300–1500; mặt đường dưới y 1500 chỉ làm nền; không có logo HOWO/THACO/Jacobs. Cảnh từ trên xuống: xe chạy theo trục dọc màn hình (đầu xe hướng lên) để 16,9 m vừa khung 9:16 — đúng tỉ lệ thật (16,9 m ≈ 1 200 px → 1 m ≈ 71 px).
Âm: tiếng máy có cao độ theo vòng tua; phanh động cơ = tiếng "bập bập" có cao độ theo tần số xả (6 xi lanh × 1 900/120 ≈ 95 Hz); bánh bó cứng = âm rít có cao độ ngắn (không noise); va chạm = sin trầm tắt nhanh; xì hơi phanh (âm đặc trưng, ≤ 1 s) khi nhả phanh ở cảnh 7.

## 8. Chỗ chưa chắc chắn
1. **Thời gian gập (≈ 1 s cửa sổ, ≈ 3 s tới 90°)** chỉ từ mô phỏng đơn giản của tôi [E]: tải trọng tĩnh (không tính chuyển tải khi phanh), lái giữ cố định, lốp tuyến tính–bão hoà, khối lượng/quán tính rơ moóc rỗng ước. Không tìm được nguồn đo thật. Trên hình chỉ ghi "≈ 1 giây" + "minh hoạ".
2. **Ngưỡng 25°** từ một bài SAE 1973 (chỉ đọc tóm tắt) [B]. Dùng làm vạch đỏ, ghi "≈ 25°".
3. **Lực phanh động cơ ≈ 24 kN ở 60 km/h** giả định máy ở ≈ 1 900 v/ph ở số đang chạy và dùng số liệu Jacobs cho X15 (kênh đã dùng); HOWO thực tế ở VN thường có **phanh khí xả** yếu hơn (≈ ½). Khi dùng phanh khí xả thì riêng nó có thể chưa đủ bó cứng — cần thêm phanh chân hoặc đường rất trơn. Nên ghi "≈ bằng nhau" thay vì số chính xác.
4. **Tải cầu sau khi thùng rỗng ≈ 6 t**: chia tải trục đầu kéo (4,8/3,3 t) và tải mâm khi rỗng (2–3 t) là ước lượng [E]. "≈ 1/3" là chắc về bậc độ lớn.
5. **Việt Nam:** QCVN 09:2024 chỉ biết qua báo (bắt buộc ABS cho xe giường nằm); dự thảo mở rộng chưa có hiệu lực. QCVN 11:2024 đã đọc: không bắt buộc ABS rơ moóc. Không tìm thấy quy định VN bắt buộc ESC cho đầu kéo. → Video **không** nói "luật VN bắt buộc ABS cho đầu kéo".
6. **"Con dao gấp"** không phải thuật ngữ báo chí VN; báo dùng "gập 90 độ", "đập đuôi", "văng đuôi". Dùng như hình ảnh so sánh.
7. NHTSA 811734 (ESC vẫn gập > 30°) và bài Overdrive chỉ đọc qua tóm tắt tìm kiếm [C]. Không đưa lên hình.
8. **Xử lý khi gập**: sổ tay Mỹ (OR-CDL) — chưa tìm được giáo trình đào tạo lái xe VN nói riêng về gập đầu kéo.
9. Trailer swing trong mô phỏng phát triển chậm hơn hẳn — phù hợp Wikipedia, nhưng không có số đo; video chỉ nói tới gập đầu kéo.

## 9. Bài Facebook (nháp, 399 ký tự theo `printf '%s' … | wc -m`)
```
Vì sao xe đầu kéo bị gập như con dao gấp? 🚛
Đường ướt, thùng rỗng, bật phanh động cơ: cầu sau bị hãm quá sức bám, bánh bó cứng. Thùng còn đà đẩy chốt kéo, đầu kéo xoay ngang chỉ trong vài giây. Cách phòng: tắt phanh động cơ khi đường trơn, giảm tốc trước cua.
#Animation #XeDauKeo #Container #AnToanGiaoThong #KhoaHoc
```
