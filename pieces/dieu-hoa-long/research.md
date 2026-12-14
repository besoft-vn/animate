# Nghiên cứu: Điều hoà "đẩy" cái nóng ra ngoài như thế nào?

Ký hiệu: [ĐÃ KIỂM CHỨNG] = đã mở trang nguồn bằng WebFetch và đọc. [CHỈ QUA TÌM KIẾM] = chỉ thấy trong đoạn trích kết quả tìm kiếm. (*) = tự tính từ số liệu có nguồn. [KIẾN THỨC CHUNG] = sách giáo khoa, chưa có trang nguồn riêng.
Phần nguyên lý chu trình nén hơi dùng lại từ `pieces/tu-lanh/research.md` (Penn State EGEE 102, Wikipedia "Vapor-compression refrigeration", Physics Van ĐH Illinois, tất cả đã kiểm chứng ở đợt trước).

## 1. Ý chính một câu

Điều hoà không tạo ra lạnh. Nó cho một chất lỏng (môi chất lạnh) **sôi** trong dàn lạnh để hút nhiệt của phòng, rồi máy nén ép chất đó lại và mang nhiệt ra **dàn nóng ngoài trời** để xả. Cái nóng mà cục nóng thổi ra chính là nhiệt của căn phòng bạn, cộng thêm phần điện máy nén đã dùng.

## 2. Số liệu làm tròn để đọc thành lời (CHỐT lời đọc ↔ nhãn hình)

| Ý | Lời đọc (chữ) | Nhãn trên hình | Trạng thái |
|---|---|---|---|
| Nhiệt hoá hơi của nước | "hơn hai nghìn kilôjun cho mỗi cân nước" (hoặc bỏ đơn vị, chỉ dùng so sánh bên dưới) | "≈2.260 kJ/kg" | ĐÃ KIỂM CHỨNG (Wikipedia: 2257 kJ/kg) |
| So với đun nóng thêm một độ | "gấp hơn năm trăm lần" | "×500+" | (*) 2257 ÷ 4,18 ≈ 540 |
| So với đun nước từ lạnh đến sôi | "gấp hơn năm lần cả việc đun một cân nước từ không độ đến sôi" | "×5" | (*) 2257 ÷ 418 ≈ 5,4 |
| R32 sôi ở áp suất thường | "khoảng âm năm mươi hai độ" | "−52°C" | ĐÃ KIỂM CHỨNG |
| Hiệu quả (COP) | "một phần điện bê được khoảng ba phần nhiệt" | "1 điện → 3 nhiệt" | ĐÃ KIỂM CHỨNG (HyperPhysics: 3–4, ví dụ dùng 3) |
| Cục nóng xả ra | "ba phần nhiệt của phòng cộng một phần điện, tổng là bốn phần" | "3 + 1 = 4" | (*) định luật bảo toàn năng lượng |
| Nhiệt độ khuyến nghị | "hai mươi sáu độ trở lên" | "≥26°C" | ĐÃ KIỂM CHỨNG (Bộ Công Thương: 26–27 độ trở lên; EVNHANOI: 26 trở lên) |
| Mỗi độ đặt thấp hơn | "tốn thêm khoảng ba phần trăm điện" | "+1°C lạnh hơn ≈ +3% điện" | xem mục 7, nguồn dao động 1,5–5% |
| Điều hoà trong hoá đơn điện gia đình | "có thể chiếm tới khoảng bốn mươi phần trăm" | "~40%" | ĐÃ KIỂM CHỨNG (Tạp chí Công Thương 2020: 28–64%, TB 40%) |
| Inverter tiết kiệm | "có thể tới khoảng một phần tư lượng điện" | "tới ~25%" | ĐÃ KIỂM CHỨNG (Tạp chí Công Thương: "tối đa tới 28%") |
| Nước nhỏ ra | "khoảng hai chục lít một ngày, nếu chạy cả ngày ở xứ nóng ẩm" | "~20 lít/ngày" | ĐÃ KIỂM CHỨNG + (*) (Malaysia: 4.781 lít/243 máy ≈ 20 lít/máy/ngày) |
| Năm Carrier vẽ máy | "năm một nghìn chín trăm linh hai" | "1902" | ĐÃ KIỂM CHỨNG |
| Đảo nhiệt Paris | "nửa độ hiện nay, có thể tới hai độ nếu điều hoà tăng gấp đôi" | "+0,5°C → +2°C" | ĐÃ KIỂM CHỨNG (de Munck 2013) |
| Dàn lạnh / dàn nóng (môi chất bên trong) | "dàn lạnh chỉ khoảng năm độ; dàn nóng khoảng năm mươi độ" | "~5°C" / "~50°C" | CHỈ QUA TÌM KIẾM (quy tắc kinh nghiệm thợ) — tuỳ chọn |
| Áp suất dàn nóng so với dàn lạnh | "cao gấp khoảng ba lần" | "×3" | (*) từ bảng áp suất R410A của BPA — tuỳ chọn |

Tránh số lẻ: không đọc "hai nghìn hai trăm năm mươi bảy", không đọc "năm trăm bốn mươi", không đọc "hai mươi tám phần trăm".

## 3. Chu trình (đúng chiều dòng môi chất)

| # | Bộ phận | Ở đâu | Điều xảy ra |
|---|---|---|---|
| 1 | Máy nén (lốc) | trong cục nóng ngoài trời | Hút hơi áp thấp từ dàn lạnh về, ép thành hơi áp cao, nóng hơn cả trời nắng ngoài kia. Ăn điện nhiều nhất. |
| 2 | Dàn nóng (dàn ngưng) + quạt | cục nóng | Hơi nóng nhả nhiệt ra không khí ngoài trời, **ngưng tụ** thành lỏng. Quạt thổi luồng hơi nóng ra. |
| 3 | Van tiết lưu / ống mao | thường trong cục nóng | Áp suất tụt đột ngột, môi chất lạnh hẳn đi (một phần bay hơi ngay). |
| 4 | Dàn lạnh (dàn bay hơi) + quạt | cục lạnh treo tường | Môi chất **sôi**, hút nhiệt của không khí trong phòng. Quạt thổi không khí đã mất nhiệt trở lại phòng. Hơi về máy nén, lặp lại. |

- Hai cục nối bằng **hai ống đồng** (một ống hơi to, một ống lỏng nhỏ) — vòng kín. [KIẾN THỨC CHUNG]
- Nguyên lý vòng kín, máy nén tạo chênh áp, môi chất sôi hút nhiệt: Penn State https://courses.ems.psu.edu/egee102/node/2402 [ĐÃ KIỂM CHỨNG đợt tủ lạnh]
- Không khí phòng đi qua dàn lạnh và truyền nhiệt cho môi chất; hơi nước ngưng ở dàn lạnh khi không khí xuống dưới điểm sương, nước được dẫn đi: Penn State 10.3 Air Conditioning https://courses.ems.psu.edu/egee102/node/2425 [ĐÃ KIỂM CHỨNG]
- Điểm mấu chốt về áp suất: cùng một chất, áp thấp thì sôi ở nhiệt độ thấp (dàn lạnh), áp cao thì ngưng tụ ở nhiệt độ cao (dàn nóng). Vì thế máy nén là "cái bơm nhiệt": nâng nhiệt độ môi chất lên trên nhiệt độ ngoài trời để nhiệt chịu chảy ra ngoài.

Số áp suất/nhiệt độ (tuỳ chọn, chỉ để làm hình):
- Bảng áp suất–nhiệt độ R410A của BPA (Bonneville Power Administration) [ĐÃ KIỂM CHỨNG, đọc PDF]: 118 psig ↔ 39,5 °F (≈ 4 °C); 390 psig ↔ 115 °F (≈ 46 °C). https://www.bpa.gov/-/media/Aep/energy-efficiency/residential/residential-ptcs-essentials/r-410a-pressure-temperature-chart.pdf
  → (*) ≈ 8 bar (dàn lạnh) và ≈ 27 bar (dàn nóng), áp kế; tỉ lệ ≈ 3 lần. Nếu nói: "áp suất ở dàn nóng cao gấp khoảng ba lần dàn lạnh". Không đọc số bar cụ thể (tuỳ máy, tuỳ trời, R32 cao hơn R410A một chút).
- Nhiệt độ dàn lạnh ≈ 40 °F (≈ 4–5 °C); môi chất ngưng ở nhiệt độ cao hơn ngoài trời khoảng 30 °F (≈ 15–17 °C) → trời 35 °C thì dàn nóng cỡ 50 °C (*). Nguồn: slide đào tạo thợ, InspectApedia [CHỈ QUA TÌM KIẾM] https://inspectapedia.com/aircond/Air_Conditioner_Temperatures.php . Nếu dùng, nói "khoảng", không nói chính xác.

## 4. Các khẳng định chính (bảng claims)

| Khẳng định | Giá trị | Trạng thái | Nguồn |
|---|---|---|---|
| Nhiệt hoá hơi của nước ở 100 °C | 2257 kJ/kg (40,66 kJ/mol) | ĐÃ KIỂM CHỨNG | https://en.wikipedia.org/wiki/Enthalpy_of_vaporization |
| Ở nhiệt độ da còn lớn hơn: 580 cal/g so với 540 cal/g ở điểm sôi; bay hơi mồ hôi lấy nhiệt của cơ thể | | ĐÃ KIỂM CHỨNG | https://hyperphysics.gsu.edu/hbase/thermo/sweat.html |
| Nhiệt dung riêng nước ≈ 4,18 kJ/kg·°C → tỉ lệ ≈ 540 lần | | (*) + KIẾN THỨC CHUNG | — |
| R32 (difluoromethane) sôi ở −52 °C; dùng trong điều hoà dân dụng ở Nhật, Trung Quốc, Ấn Độ; thay thế R410A; hơi dễ cháy; GWP 677 | | ĐÃ KIỂM CHỨNG | https://en.wikipedia.org/wiki/Difluoromethane |
| R32 sôi −51,7 °C (bảng dữ liệu) | | CHỈ QUA TÌM KIẾM | https://www.kaltra.com/refrigerant-r32 ; NIST WebBook https://webbook.nist.gov/cgi/cbook.cgi?ID=C75105&Mask=4 |
| Bơm nhiệt điển hình chuyển 3–4 kWh nhiệt cho mỗi 1 kWh điện (ví dụ 1 → 3) | | ĐÃ KIỂM CHỨNG | https://hyperphysics.gsu.edu/hbase/thermo/heatpump.html |
| COP thực tế dao động 2–4 (EngineeringToolbox), 2–6 (Penn State) | | CHỈ QUA TÌM KIẾM | https://www.e-education.psu.edu/egee102/node/2112 |
| Nhiệt xả ở dàn nóng = nhiệt lấy từ phòng + điện năng máy nén | | KIẾN THỨC CHUNG (định luật I) | — |
| Môi chất không bị "tiêu thụ"; cần nạp lại nghĩa là có chỗ rò phải sửa | | ĐÃ KIỂM CHỨNG | Carrier: "they do not 'consume' refrigerant the way a car consumes gasoline"; "Because the system is sealed, needing a recharge means there is a physical leak" https://www.carrier.com/us/en/residential/hvac-resources/air-conditioners/home-ac-recharge.html |
| Đặt nhiệt độ thấp hơn bình thường không làm mát nhanh hơn, chỉ gây lạnh quá và tốn tiền | | CHỈ QUA TÌM KIẾM (trang energy.gov trả 404 khi mở) | US DOE Energy Saver https://www.energy.gov/energysaver/thermostats ; Carrier https://carrier.com/residential/en/us/products/air-conditioners/best-temperature-for-ac |
| Bộ Công Thương: nên đặt điều hoà 26–27 độ trở lên, dùng kèm quạt | | ĐÃ KIỂM CHỨNG | https://moit.gov.vn/tin-tuc/tiet-kiem-nang-luong/muon-tiet-kiem-dien-mua-nong-chi-nen-dieu-hoa-o-muc-26-27-do.html |
| EVNHANOI: 26 °C trở lên; "chuyên gia năng lượng": tăng 1 °C giảm khoảng 3–5% điện (26/05/2026) | | ĐÃ KIỂM CHỨNG | https://vtcnews.vn/evnhanoi-phat-thong-diep-huong-dan-nguoi-dan-tiet-kiem-dien-mua-cao-diem-ar1020020.html |
| Điều hoà chiếm 28–64% (TB 40%) điện hộ gia đình; đặt thấp 1 °C tăng 1,5–3% điện; nhiệt độ tốt nhất 26–28 °C; inverter tiết kiệm tối đa 28% (bài 04/05/2020) | | ĐÃ KIỂM CHỨNG | https://tapchicongthuong.vn/dieu-hoa-nhiet-do--thu-pham--chinh-khien-hoa-don-tien-dien-tang-cao-71372.htm |
| Nghiên cứu độc lập: inverter tiết kiệm khoảng 35–45% (Sri Lanka, Jeddah, Riyadh/Seoul) | | CHỈ QUA TÌM KIẾM | https://link.springer.com/article/10.1007/s41825-020-00033-y |
| Điều hoà dân dụng ở xứ ẩm có thể rút 10–30 gallon (≈ 40–110 lít) nước/ngày — **điều hoà trung tâm cả nhà ở Mỹ** | | ĐÃ KIỂM CHỨNG | https://courses.ems.psu.edu/egee102/node/2425 |
| Malaysia (Johor): 243 máy treo tường 1–1,5 HP, tới 4.781 lít/ngày; mỗi máy 2,2–2,5 lít/giờ (đo ban ngày) | ≈ 20 lít/máy/ngày (*) | ĐÃ KIỂM CHỨNG (đọc PDF) | Nasution & Aubaidellah 2024 https://publikasi.mercubuana.ac.id/index.php/ijimeam/article/download/23744/pdf |
| Indonesia (Cirebon): máy 1 HP, 18,5 lít/24 giờ | | CHỈ QUA TÌM KIẾM | (kết quả tìm kiếm, không mở) |
| Carrier vẽ bản thiết kế ngày 17/7/1902 cho nhà in Sackett-Wilhelms (Brooklyn), vì độ ẩm làm giấy nở/co, lệch màu khi in nhiều màu | | ĐÃ KIỂM CHỨNG | https://en.wikipedia.org/wiki/Willis_Carrier ; https://www.carrier.com/us/en/history/invention-of-air-conditioning/ ("to solve a production problem at the Sackett & Wilhelms printing plant") |
| Paris (mô phỏng đợt nóng 8/2003): nhiệt thải điều hoà làm phố ấm thêm 0,5 °C; 1 °C nếu toàn bộ thải dạng nhiệt khô; 2 °C nếu điều hoà tăng gấp đôi; ban đêm rõ hơn ban ngày | | ĐÃ KIỂM CHỨNG (tóm tắt) | de Munck et al. 2013, Int. J. Climatology https://bibliotheque.meteo.fr/pub/DOC00018024-how-much-can-air-conditioning-increase-air-tempera.html |
| Toàn cầu: điều hoà + quạt ≈ 1/5 điện toà nhà, ≈ 10% điện thế giới; ≈ 30% đỉnh phụ tải (IEA) | | CHỈ QUA TÌM KIẾM (iea.org trả 403) | https://www.iea.org/reports/the-future-of-cooling ; https://www.iea.org/commentaries/staying-cool-without-overheating-the-energy-system |
| Kỷ lục nóng Việt Nam 44,2 °C ở Tương Dương (Nghệ An), 7/5/2023 | | CHỈ QUA TÌM KIẾM | https://tuoitrenews.vn/news/society/20230508/vietnam-reports-new-record-high-temperature/73019.html |
| Mở cửa tủ lạnh làm phòng ấm lên chứ không mát | | ĐÃ KIỂM CHỨNG (đợt tủ lạnh) | https://van.physics.illinois.edu/ask/listing/1790 |
| Bơm nhiệt: cùng nguyên lý, bê nhiệt từ không khí ngoài vào (1 kWh điện → 3 kWh nhiệt) | | ĐÃ KIỂM CHỨNG | https://hyperphysics.gsu.edu/hbase/thermo/heatpump.html |

## 5. Ngộ nhận phổ biến

1. **"Điều hoà tạo ra / thổi ra hơi lạnh."** Sai. Không khí phòng đi qua dàn lạnh, mất nhiệt vào môi chất, rồi được thổi lại. Nhiệt đó bị mang ra cục nóng. (Penn State 10.3; HyperPhysics heat pump)
2. **"Gas điều hoà hao dần, năm nào cũng phải nạp."** Sai. Vòng kín, môi chất không bị tiêu thụ; cần nạp là có rò rỉ, phải tìm và hàn chỗ rò trước. (Carrier, ĐÃ KIỂM CHỨNG) — Lưu ý: đừng nói "không bao giờ cần nạp" (lắp đặt kém, rò ở rắc co là chuyện có thật).
3. **"Bật mười sáu, mười tám độ cho mau mát."** Sai. Máy làm lạnh với tốc độ tối đa của nó bất kể bạn đặt bao nhiêu; đặt thấp chỉ làm máy chạy lâu hơn, lạnh quá và tốn điện (DOE Energy Saver, Carrier — CHỈ QUA TÌM KIẾM). Mỗi độ đặt thấp hơn tốn thêm vài phần trăm điện (Tạp chí Công Thương).
   - Sắc thái với máy inverter: chênh lệch lớn thì máy nén chạy nhanh hơn, **nhưng chỉ tới mức tối đa của nó**. Vì vậy nói "không làm máy mạnh hơn sức của nó" thay vì "máy chạy y hệt".
4. **"Cục nóng thổi hơi nóng là máy đang 'đốt' điện ra nhiệt."** Chỉ đúng một phần nhỏ: phần lớn là nhiệt của căn phòng được bê ra; điện chỉ khoảng một phần tư tổng nhiệt xả (với COP ≈ 3) (*).
5. **"Nước điều hoà nhỏ ra là do hỏng/rò gas."** Sai. Đó là hơi nước trong không khí phòng ngưng tụ trên dàn lạnh (dưới điểm sương), như hơi nước đọng ngoài cốc nước đá. Điều hoà vì thế cũng hút ẩm. (Penn State 10.3)
6. **"Để một cái điều hoà trong phòng kín, không có cục nóng ngoài trời, thì phòng sẽ mát."** Sai — nhiệt lấy ra lại xả vào chính phòng đó, cộng điện máy nén, phòng ấm lên. Giống mở cửa tủ lạnh. (Illinois Physics Van; lập luận năng lượng)

## 6. Ví dụ ở Việt Nam

- Bộ Công Thương khuyến nghị 26–27 °C trở lên, dùng kèm quạt; cao điểm 11:30–15:00 và 20:00–23:00 (bài MOIT, ĐÃ KIỂM CHỨNG). EVNHANOI có chiến dịch "Hà Nội 26+" (nhandan.vn, CHỈ QUA TÌM KIẾM) https://nhandan.vn/ocop/evnhanoi-phat-dong-chien-dich-ha-noi-26-post964714.html
- Điều hoà là "thủ phạm" chính của hoá đơn điện mùa hè: trung bình khoảng 40% điện hộ gia đình (Tạp chí Công Thương 2020; bài không ghi rõ nghiên cứu gốc → nói "có thể tới", không nói "chắc chắn").
- Kỷ lục 44,2 °C ở Tương Dương 5/2023 (CHỈ QUA TÌM KIẾM) — dùng làm bối cảnh "ngày nóng nhất", không bắt buộc.
- Hình ảnh quen thuộc: dãy cục nóng treo kín mặt tiền nhà phố, phả hơi nóng xuống vỉa hè; ống nước điều hoà nhỏ giọt xuống ban công nhà dưới. (Minh hoạ, không cần số.)
- Bình nóng lạnh bơm nhiệt (heat pump) và tủ lạnh: cùng chu trình; bình bơm nhiệt chỉ là "điều hoà chạy ngược" — dàn lạnh ở ngoài trời, dàn nóng nhúng trong bình nước. Điều hoà hai chiều dùng van đảo chiều để đổi vai hai dàn [KIẾN THỨC CHUNG].

## 7. KHÔNG nên nói (mâu thuẫn / yếu nguồn)

- **% tiết kiệm mỗi độ**: nguồn dao động 1,5–3% (Tạp chí Công Thương), 3–5% ("chuyên gia", VTC), 8% mỗi °F (Penn State, kiểu Mỹ). Một số báo nhầm 2–3% (do trời nóng thêm 1 độ) thành do chỉnh máy. → Chỉ nói "khoảng ba phần trăm mỗi độ" hoặc "vài phần trăm mỗi độ". Không nói 10%.
- **Inverter tiết kiệm "tới 70%"** (quảng cáo LG, điều kiện thử riêng) → không dùng. Nói "có thể tới khoảng một phần tư" (Tạp chí Công Thương: tối đa 28%); nghiên cứu nước ngoài cao hơn (35–45%) nên con số này là thận trọng.
- **Số bar cụ thể** của R32 trong dàn nóng/dàn lạnh: không có nguồn đọc trực tiếp cho R32 → không đọc. Nếu cần, chỉ "gấp khoảng ba lần".
- **"Carrier phát minh ra điều hoà đầu tiên"**: Wikipedia tự gắn cờ thiếu dẫn nguồn cho các chữ "first". Nói: "hệ thống được coi là điều hoà hiện đại đầu tiên" hoặc tránh chữ "đầu tiên"; tập trung vào chi tiết **làm cho giấy in, không phải cho người**.
- **COP "bốn, năm"**: tuỳ máy và trời; nói "khoảng ba" là an toàn (HyperPhysics). Không nói "luôn luôn".
- **Lượng nước nhỏ "100 lít/ngày"**: đó là điều hoà trung tâm cả nhà ở Mỹ. Cho máy treo tường nói "khoảng hai chục lít nếu chạy cả ngày", kèm "tuỳ độ ẩm".
- **"Điều hoà làm nóng thành phố vài độ"**: nghiên cứu Paris là mô phỏng: +0,5 °C hiện tại, +2 °C chỉ trong kịch bản tăng gấp đôi. Không khái quát cho Hà Nội/TP.HCM.
- **R410A thành phần / điểm sôi**: chưa mở nguồn → không nêu.

## 8. Thuật ngữ tiếng Việt chuẩn và cách nói tự nhiên

| Tiếng Anh | Thuật ngữ chuẩn | Cách nói tự nhiên |
|---|---|---|
| Air conditioner (split) | máy điều hoà (không khí) hai cục; miền Nam: máy lạnh | "điều hoà" (lần đầu có thể thêm "hay máy lạnh") |
| Outdoor unit / condenser | dàn nóng, dàn ngưng | "cục nóng" ngoài trời |
| Indoor unit / evaporator | dàn lạnh, dàn bay hơi | "cục lạnh" treo tường |
| Compressor | máy nén | "máy nén", dân gian "lốc" / "block" |
| Expansion valve / capillary tube | van tiết lưu / ống mao (mao dẫn) | "van tiết lưu", "một đoạn ống đồng rất nhỏ" |
| Refrigerant | môi chất lạnh, chất làm lạnh | "môi chất lạnh, quen gọi là gas" |
| R32 / R410A | | "R ba mươi hai", "R bốn một không A" |
| Inverter | biến tần | "inverter" (đọc "in-vớc-tơ"), giải thích "máy nén chạy nhanh chậm được, không chỉ bật–tắt" |
| COP | hệ số hiệu quả (năng lượng) | "một phần điện bê được mấy phần nhiệt" |
| Condensate | nước ngưng | "nước điều hoà", "nước xả" |
| Dew point | điểm sương | "điểm sương" |
| Heat pump water heater | bình nóng lạnh bơm nhiệt / máy nước nóng bơm nhiệt | "bình nước nóng bơm nhiệt" |
| Urban heat island | hiệu ứng đảo nhiệt đô thị | "đảo nhiệt" |
| Thermostat setpoint | nhiệt độ cài đặt | "nhiệt độ bạn bấm trên điều khiển" |
| Latent heat of vaporization | nhiệt hoá hơi (ẩn nhiệt hoá hơi) | "nhiệt để biến nước thành hơi" |

## 9. Cách đọc số — CHỐT

| Nhãn hình | Lời đọc |
|---|---|
| 26°C | "hai mươi sáu độ" |
| ≥26°C | "hai mươi sáu độ trở lên" |
| 16°C / 18°C | "mười sáu độ", "mười tám độ" |
| −52°C | "âm năm mươi hai độ" |
| ≈2.260 kJ/kg | "khoảng hai nghìn hai trăm sáu mươi kilôjun mỗi cân" — khuyên KHÔNG đọc, chỉ hiện trên hình; lời đọc dùng "×500+" |
| ×500+ | "hơn năm trăm lần" |
| ×5 | "hơn năm lần" |
| 1 điện → 3 nhiệt | "một phần điện, bê được ba phần nhiệt" |
| 3 + 1 = 4 | "ba cộng một là bốn phần nhiệt xả ra ngoài" |
| ≈3% / 1°C | "khoảng ba phần trăm mỗi độ" |
| ~40% | "khoảng bốn mươi phần trăm" / "gần một nửa" (không: "một nửa") |
| tới ~25% | "có thể tới khoảng một phần tư" |
| ~20 lít/ngày | "khoảng hai chục lít mỗi ngày" |
| 1902 | "năm một nghìn chín trăm linh hai" |
| +0,5°C → +2°C | "nửa độ … có thể tới hai độ" |
| ~5°C / ~50°C | "khoảng năm độ" / "khoảng năm mươi độ" |
| ×3 (áp suất) | "gấp khoảng ba lần" |
| 44,2°C (tuỳ chọn) | "hơn bốn mươi bốn độ" (nhãn "44°C+") |

## 10. Món quà cuối (đề xuất)

1. **Carrier 1902** (mạnh nhất, ĐÃ KIỂM CHỨNG 2 nguồn): chiếc "điều hoà hiện đại" đầu tiên được làm ra không phải để người mát, mà để giấy trong một nhà in ở New York thôi nở ra co vào, in màu khỏi lệch.
2. **Đảo nhiệt Paris** (ĐÃ KIỂM CHỨNG tóm tắt): cái nóng bị đẩy ra không biến mất — ở Paris, nó làm phố ấm thêm khoảng nửa độ, ban đêm rõ nhất.

## 11. Nguồn

Đã đọc trực tiếp (WebFetch):
- Wikipedia, Enthalpy of vaporization: https://en.wikipedia.org/wiki/Enthalpy_of_vaporization
- HyperPhysics, Perspiration: https://hyperphysics.gsu.edu/hbase/thermo/sweat.html
- HyperPhysics, Heat pump: https://hyperphysics.gsu.edu/hbase/thermo/heatpump.html
- Wikipedia, Difluoromethane: https://en.wikipedia.org/wiki/Difluoromethane
- Wikipedia, Willis Carrier: https://en.wikipedia.org/wiki/Willis_Carrier
- Carrier, Invention of Air Conditioning: https://www.carrier.com/us/en/history/invention-of-air-conditioning/
- Carrier, Home AC Recharge: https://www.carrier.com/us/en/residential/hvac-resources/air-conditioners/home-ac-recharge.html
- Penn State EGEE 102, 10.3 Air Conditioning: https://courses.ems.psu.edu/egee102/node/2425
- Bộ Công Thương (moit.gov.vn): https://moit.gov.vn/tin-tuc/tiet-kiem-nang-luong/muon-tiet-kiem-dien-mua-nong-chi-nen-dieu-hoa-o-muc-26-27-do.html
- Tạp chí Công Thương (04/05/2020): https://tapchicongthuong.vn/dieu-hoa-nhiet-do--thu-pham--chinh-khien-hoa-don-tien-dien-tang-cao-71372.htm
- VTC News, EVNHANOI (26/05/2026): https://vtcnews.vn/evnhanoi-phat-thong-diep-huong-dan-nguoi-dan-tiet-kiem-dien-mua-cao-diem-ar1020020.html
- Météo-France thư viện, tóm tắt de Munck et al. 2013: https://bibliotheque.meteo.fr/pub/DOC00018024-how-much-can-air-conditioning-increase-air-tempera.html
- Nasution & Aubaidellah 2024 (PDF): https://publikasi.mercubuana.ac.id/index.php/ijimeam/article/download/23744/pdf
- BPA, bảng áp suất–nhiệt độ R410A (PDF): https://www.bpa.gov/-/media/Aep/energy-efficiency/residential/residential-ptcs-essentials/r-410a-pressure-temperature-chart.pdf
- (Đợt tủ lạnh) Penn State 6.4; Illinois Physics Van: xem `pieces/tu-lanh/research.md`

Chỉ qua tìm kiếm: energy.gov Thermostats (404 khi mở); IEA Future of Cooling (403); Springer nghiên cứu inverter (chặn đăng nhập); InspectApedia; Kaltra R32; NIST WebBook; Tuổi Trẻ News 44,2 °C; nhandan.vn "Hà Nội 26+".
