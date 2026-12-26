# Nghiên cứu: hệ thống ống truyền (vận chuyển bằng khí nén) trong bệnh viện

Nhãn: **[V]** có nguồn, đã mở đọc · **[V-]** chỉ đọc được trích đoạn, chưa mở được trang gốc · **[C]** tự tính (có phép tính) · **[E]** ước lượng/minh hoạ, không đưa lên hình như sự thật.
Cập nhật 26/12/2026. Tên hãng chỉ ghi ở đây để dẫn nguồn, **không** đưa lên hình hay lời đọc.

## A. Bảng sự thật (dùng để soát lời đọc)

| # | Sự thật | Số liệu | Nhãn | Nguồn |
|---|---|---|---|---|
| 1 | Khổ ống bệnh viện | "nominal width is usually either 110 or 160 mm" | V | S1 |
| 2 | Ống 160 dày bao nhiêu, bán kính cong | Ø160 × 3,2 mm, bán kính cong 800 mm | V | S2, S1 |
| 3 | Hộp (ống 160) | lòng Ø120 × dài 230/330/350/370 mm; viền dán gai (velcro); nắp trượt | V | S2 |
| 4 | Vật liệu hộp | thân nhựa trong polycarbonate, nắp có màu; dải velcro; loại chống rò có gioăng; ngăn sẵn cho thẻ RFID | V | S3 |
| 5 | Vòng mềm quanh hộp | 2 "wear bands", "sized to snugly fit within the inside surface of the pneumatic tubes" để chặn khí đi qua quanh hộp | V | S4 |
| 6 | Giữ mẫu máu | hộp mẫu/xốp cố định ống nghiệm; đồ y tế thường bọc thêm lớp thứ hai | V | S1 |
| 7 | Tốc độ hộp đầy | trung bình **không quá 6 m/s**; nhiều nơi chạy 5 m/s để giữ mẫu | V | S5 §3.8 |
| 8 | Tốc độ khác | 5,4 m/s (tiêu chuẩn VA); 7,6 m/s = 25 ft/s (UFGS); tới 25 ft/s ≈ 29 km/h (Stanford); hộp rỗng tới 10 m/s | V | S6, S7, S8, S5 §3.9 |
| 9 | Máu | 2 m/s trên 115 m không ảnh hưởng; 3 m/s trên 225 m có tan máu (một hệ thống cụ thể) | V- | S12 |
| 10 | Tải | tới 1,5 kg (S1); 2,27 kg là tải thiết kế của VA (S6) | V | S1, S6 |
| 11 | Quạt | "side channel blower" tạo luồng khí từ không khí xung quanh; thường **một quạt cho một tuyến** | V | S1, S5 §7.1 |
| 12 | Một quạt vừa đẩy vừa hút | quạt "can alter the direction of the air flow"; van khí ("air switch") đổi giữa áp suất và hút; VA gọi là "air shifter" | V | S5, S1, S6, S9 |
| 13 | Van đổi chiều hoạt động ra sao | một tấm chắn/van quay che cửa hút hoặc cửa đẩy, nối ống với phía kia; che cả hai để hãm | V | S9 |
| 14 | Bộ chuyển hướng (diverter) | ống cong lệch hình chữ S, một đầu xoay quanh trục cố định, đầu kia quay tới 1 trong nhiều cửa; mô-tơ quay | V | S4 (Fig. 4A–C, 4 cửa), S10, S11 |
| 15 | Hãm bằng đệm khí | "air column technique": hộp gần tới bật bộ xả áp và bị **cột không khí đứng yên phía trước** hãm lại; hệ thống tăng tốc dần, giảm tốc dần | V | S5 §3.8, §3.10; S13 |
| 16 | Đầu tuyến: chỗ quay đầu | hộp chạy vào ống hãm, van đưa khí đi vòng (bypass); khi hộp dừng, khí được đưa vào sau hộp và **đẩy nó trở lại** | V | S1 ("carrier damper"), S4 |
| 17 | Trạm | nơi đặt/nhận hộp, có bàn phím + màn hình nhập nơi đến; giỏ hứng bên dưới | V | S5 §7.2, §3.11 |
| 18 | Điều khiển | trung tâm (vi xử lý) điều khiển trạm, bộ chuyển hướng, quạt | V | S5 §7.3; S6 |
| 19 | Cảm biến | thẻ RFID trong hộp + đầu đọc dọc tuyến; ngoài ra có cảm biến quang/từ | V | S3, S1, S14 |
| 20 | Quy mô thật của một bệnh viện lớn | 4 dặm ống (≈ 6,4 km), 7.000 lượt/ngày, 124 trạm, 141 bộ chuyển, 99 chỗ nối liên tuyến, 29 quạt; đoạn dài nhất 1.500 ft (≈ 457 m) **dưới 3 phút** | V | S8 |
| 21 | Ống so với người mang | ống **54 s ± 18 s**, người mang **8 phút 28 giây ± 4 phút 15 giây** | V- | S15 |
| 21b | Ống so với người mang (nguồn đã mở đọc) | hệ thống 6 m/s, trạm cách 10–665 m: ống **1,6 s – 1 phút 50 giây**, người mang **5–10 phút** | V | S17 |
| 22 | Chuông báo | trạm báo hộp tới bằng tiếng chuông | V | S8 |

**Chú ý #21:** trích đoạn (kho NCI BRD tóm tắt bài Makhlouf và cs., Ann Clin Biochem 2024;61:210) hiện trong ba lượt tìm kiếm, nhưng trang gốc nay chuyển hướng nên chưa mở được; tóm tắt PubMed (PMID 37921518) xác nhận bài có thật, 70 bệnh nhân, "reduces turnaround times", nhưng không in con số. Lên hình nên ghi "≈ 1 phút" và "≈ 8 phút", kèm "một nghiên cứu ở bệnh viện".

| 23 | Cỡ hộp trong bệnh viện | "Our PTS carriers are 160 mm in diameter and 440 mm in length", hệ 6 m/s | V- **chỉ thấy trong trích đoạn kết quả tìm kiếm, chưa mở được trang; không đưa số này lên hình** | S18, S19 |

## B. Chỗ cần sửa so với đề bài / kịch bản

1. **Hộp không đi thẳng một mạch từ trạm gửi tới trạm nhận.** Một tuyến chỉ có một quạt ở một đầu. Quạt **hút** hộp đi lên, qua bộ chuyển hướng, tới chỗ quay đầu gần quạt; hộp dừng; bộ chuyển hướng xoay sang nhánh nơi đến; van đổi chiều; quạt **đẩy** hộp đi xuống nhánh mới (S4: "typically applies a vacuum … reaches a turn-around location where the carrier is stopped. Various transfer devices are then realigned"). Cú máy liền diễn đúng thứ tự này: *hút lên → dừng → xoay ống → đẩy xuống*. Đây cũng là chỗ khán giả thấy rõ "một quạt, hai chiều".
2. Bộ chuyển hướng xoay **khi hộp đã ra khỏi nó**, không xoay khi hộp đang chạy qua (S7 §2.7: khi hộp chưa ra hẳn, không hộp nào khác được đưa vào).
3. Tốc độ: nên nói "**khoảng 5 đến 6 mét mỗi giây**" cho hộp chở mẫu. "7–8 m/s" chỉ là trần của một số hệ thống.
4. Nên nói "**vòng đệm mềm**"; nguồn gọi là velcro/wear band/felt tuỳ hãng, không nói chắc là "nỉ".
5. Không phải mọi hệ thống đều "một tuyến một hộp": có tuyến một chiều cao tải chở nhiều hộp nối đuôi (S1 "PowerLine … more than one carrier at a time, but only in one dedicated direction"). Nói "**tuyến thường**, mỗi lúc chỉ một hộp" là đúng.

6. **Hộp 160 × 440 mm** (S18, S19): "160" là cỡ hệ thống. Hộp cứng Ø160 không thể lọt ống có lòng 153,6. Trong phim: thân Ø122, vòng đệm ép vừa lòng 153,6, dài 400 (dài hơn thì thân phải nhỏ hơn mới lọt cong R800, xem D).

### Soát lời đọc đã duyệt (voice.json, 17 câu)
Không có câu nào sai so với nguồn. Bốn điểm nên biết:
- *launch* "khoảng sáu mét mỗi giây": đúng với S17, S18; hướng dẫn S5 lấy 6 m/s làm mức **trần** cho hộp đầy.
- *divert* "xoay sang đúng đường, nối thẳng tới phòng xét nghiệm": đúng. Lời không nhắc bước hộp chạy qua bộ chuyển hướng, dừng ở cuối tuyến rồi mới được đẩy ngược lại; hình diễn đủ bước này.
- *zones* "không cản trở nhau": đúng vì mỗi tuyến có nguồn khí riêng (S16, S7 j).
- *track* "cảm biến … từng chiếc hộp đang ở đâu": đúng về nguyên tắc (S14, S3); hệ thống thật chỉ biết hộp vừa qua cảm biến nào, không theo dõi liên tục từng mét.

## C. Nhiều người gửi cùng lúc (cảnh mới)

| Sự thật | Nhãn | Nguồn |
|---|---|---|
| Tuyến thường "does both directions but **moves only one carrier at a time**. The airstream cannot be controlled and would make the carriers collide." | V | S1 |
| Bệnh viện lớn chia mạng thành nhiều **tuyến/vùng (zone)**; mỗi vùng có quạt riêng "so transmission can take place **at the same time**"; chia nhiều vùng thì chở được nhiều hộp hơn | V | S16; S5 §1.3 |
| "Each zone … act independently with separate power units"; "Direct processing of **simultaneous, multiple transactions**" | V | S7 §1.2 j, r |
| Người gửi có thể đặt hộp vào trạm bất cứ lúc nào: "Carriers may be positioned in senders simultaneously and destination selected"; "A carrier can be stored at a station …, independent of the stage of operation"; xong lượt này thì tự chạy lượt sau | V | S7 p; S16 |
| Một quạt chung: "it can only deliver a single carrier per transaction … a second carrier cannot be transported … at the same time" | V | S20 |
| Yêu cầu xếp hàng, thường ai trước đi trước (**FIFO**); hệ thống mới cho ưu tiên (vd. phòng mổ, máu) | V | S14; S8 ("Blood products get first priority") |
| Sang tuyến khác: qua **chỗ nối liên tuyến / khối chuyển tuyến**; giữa hai tuyến có **làn chờ** ("storage lanes connected directly to every other zone") | V | S7 §2.6; S5 §7.4; S1 "transfer unit" |
| Bộ chuyển hướng: "when a carrier does not clear the diverter completely, **no other carrier can be routed to that diverter**" | V | S7 §2.7 |
| Kiểm tra cả đường đi trước khi nhận hộp ("route proofing") | V | S7 m |
| Một vùng: tối đa ≈ 8 trạm, không quá 11 (VA); khoảng 10 trạm (S1, S16). Lúc cao điểm thiết kế để tuyến bận ≤ 55 % thời gian | V | S6 §9; S1; S16 |

**Cách diễn trên hình (minh hoạ, 3 tuyến, 2 toà nhà):**
- Tuyến 1 (xanh dương, quạt ở toà A): Khoa nội, Cấp cứu, Xét nghiệm. Tuyến 2 (tím, quạt ở toà B): Phòng mổ, Xét nghiệm (trạm thứ hai; S6 §9F: phòng xét nghiệm nhiều hàng có nhiều trạm, mỗi trạm một tuyến). Tuyến 3 (xanh lá, quạt ở toà B): Nhà thuốc, Hồi sức. Tuyến 1 và 2 nối nhau bằng ống liên tuyến có chỗ chờ trên cầu nối.
- Mọi hộp chạy theo một bảng lịch (`TRIPS` trong `ot-time.js`). `node tools/simcheck.mjs` kiểm tra mỗi 1/60 s: không tuyến nào có hai hộp cùng chạy, không hai hộp nào chạm nhau, bộ chuyển hướng không xoay khi có hộp bên trong, hộp luôn nằm trong ống.
- Đoạn nhiều hộp chạy nhanh hơn thật (≈ 9 m/s) cho kịp lời, có ghi "tua nhanh · minh hoạ".

## D. Hình học đã chọn (một mẫu ống 160)

- Ống: ngoài 160, dày 3,2 → lòng **153,6 mm**; cong tâm R **800**. [V: S2]
- Hộp: thân ngoài Ø**122**, dài **400**, 2 vòng đệm ngoài Ø153,4 cách tâm ±155. [E, theo S2, S18]
- Lọt khúc cong [C]: tâm hai vòng nằm trên đường tâm ống; điểm giữa thân lệch vào trong 800·cos(asin(155/800)) = 784,8; mép trong thân 784,8 − 61 = **723,8** > thành trong 800 − 76,8 = **723,2** ✓; góc đầu thân √((784,8+61)² + 200²) = **869,1** < thành ngoài **876,8** ✓. Vậy lọt nhưng sát: đúng là chiều dài hộp do bán kính cong quyết định (S5 §3.12–3.13 nói cùng ý cho ống 110).
- Ống chữ S của bộ chuyển hướng: hai cung R800, lệch 200 mm: θ = acos(1 − 200/1600) = **28,96°**, dài 1600·sin θ = **774,6 mm**. 4 cửa trên vòng tròn bán kính 200, cách 90° → tâm hai cửa kề cách 283 mm > 160 ✓ không chạm nhau. [C; 4 cửa theo S4]

## E. Chênh áp cần bao nhiêu [C]

Tiết diện lòng ống π·0,0768² = 0,01853 m². Hộp + hàng ≈ 2,5 kg [E] treo trong ống đứng: 2,5 × 9,81 / 0,01853 ≈ 1.320 Pa ≈ **13 mbar ≈ 1,3 % áp suất khí quyển** (chưa kể ma sát). Có thể nói "chỉ cần chênh lệch áp suất chừng một, hai phần trăm khí quyển" kèm "≈". Lực đẩy do **chênh lệch** áp suất hai phía hộp, không do áp suất tuyệt đối.
Độ dốc: tụt 9 m với 6 m/s ≈ 1,5 s. Đường đi của chiếc hộp chính trong mô hình ≈ 31 m [C, minh hoạ].

## F. Nguồn

- S1 Swisslog Healthcare, "Pneumatic tube planning": https://swisslog-healthcare.com/en-gb/company/blog/pneumatic-tube-planning
- S2 Air-Log, hộp nắp trượt / nắp lật: https://www.air-log.com/en/carrier-with-sliding-lid.html · https://www.air-log.com/en/carrier-with-flip-cap.html
- S3 Swisslog Healthcare, TranspoNet carriers: https://swisslog-healthcare.com/en-sg/products/transport-automation/transponet-pneumatic-tube-system/transponet-carriers
- S4 US 9,650,214 B2 (Translogic), Fig. 3, 4A–4C: https://patents.google.com/patent/US9650214B2/en
- S5 NHSScotland SHTM 2009 Part 2, Pneumatic air tube transport systems (2001, bản lưu trữ): https://www.nss.nhs.scot/media/2884/shtm-2009-part-2-v2-jun-2001-jul-2015-archived.pdf
- S6 US Dept. of Veterans Affairs PG 18-10, Pneumatic Tube System Design Manual (1/5/2023): https://cfm.va.gov/cfm/til/dManual/dmAT-PTS.pdf
- S7 UFGS 14 92 00 Pneumatic-Tube System (US DoD): https://legacy.wbdg.org/FFC/DOD/UFGS/UFGS%2014%2092%2000.pdf
- S8 Stanford Medicine News, 1/2010: https://med.stanford.edu/news/all-news/2010/01/gone-with-the-wind-tubes-are-whisking-samples-across-hospital.html
- S9 US 12,221,297 B2, valve blower module: https://patents.google.com/patent/US12221297B2/en
- S10 EP 2233414 A1, Rohrpostweiche ("S-förmig gebogenes Rohrstück … Etagenbogen", một đầu xoay): https://data.epo.org/publication-server/rest/v1.2/patents/EP2233414NWA1/document.pdf
- S11 EP 0203912 B1, trạm/bộ chuyển ống chữ S 3 cửa, hãm trên đệm khí: https://data.epo.org/publication-server/rest/v1.2/patents/EP0203912NWB1/document.pdf
- S12 Clin Chem Lab Med 2011, tốc độ ống và tan máu (tóm tắt NCI BRD): https://www.degruyterbrill.com/document/doi/10.1515/cclm.2011.779/html
- S13 US 4,256,418, trạm có đệm khí: https://patents.google.com/patent/US4256418A/en
- S14 US 9,656,815 B2, RFID, hàng đợi FIFO, ưu tiên, nhiều vùng chạy cùng lúc: https://patents.google.com/patent/US9656815B2/en
- S15 Makhlouf R. và cs., Ann Clin Biochem 2024;61(3):210–217, PMID 37921518: https://pubmed.ncbi.nlm.nih.gov/37921518/ (số giờ: tóm tắt NCI BRD, xem Chú ý #21)
- S16 Dubai Health Authority, Health Facility Guidelines Part E-9 (PTS): https://services.dha.gov.ae/tahpi-app/HealthFacilityGuidelines/Guidelines/FileContent/Preview/DHAHFG/Part%20E_9%20-%20Public%20Health%20-%20Pneumatic%20Tube%20System%20Design%20(PTS)
- S17 PMC4562145 (vận chuyển hồng cầu bằng ống): https://pmc.ncbi.nlm.nih.gov/articles/PMC4562145/
- S18 Biochemia Medica 2013, ống và công thức máu/đông máu: https://hrcak.srce.hr/file/152614
- S19 PMC4841356, hộp 160 × 440 mm, mút xốp, 6 m/s, 185 m: https://pmc.ncbi.nlm.nih.gov/articles/PMC4841356/
- S20 US 9,352,914 B2, một quạt chung chỉ chở một hộp mỗi lượt: https://patents.google.com/patent/US9352914B2/en
- S21 US 4,325,660, hãm bằng đệm khí (người điều phối đưa; đã mở, mô tả van trên đường ống tạo đệm khí trước hộp): https://patents.google.com/patent/US4325660A/en
