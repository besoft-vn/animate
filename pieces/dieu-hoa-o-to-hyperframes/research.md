# Nghiên cứu: Điều hoà ô tô — "Hành trình nhà phát minh"

Thẻ: **[V]** đã kiểm chứng (kèm URL) · **[C]** tính toán (CoolProp 8.1, cùng cách như video điều hoà nhà) · **[E]** ước lượng / kiến thức chung, CHƯA kiểm chứng.
Áp suất: ghi rõ **bar abs** (tuyệt đối) hay **bar g** (đồng hồ thợ = abs − 1,01). 1 bar = 14,5 psi; 1 MPa = 10 bar.
Video gốc (điều hoà nhà): `../dieu-hoa-hyperframes/research.md`. Phần vật lý dùng lại: sôi ở áp thấp để hút nhiệt, nén lên áp cao để ngưng và nhả nhiệt, van tiết lưu làm tụt áp, nước ngưng khi coil lạnh hơn điểm sương. Khác biệt ở ô tô: môi chất **R-134a / R-1234yf** (không phải R32), máy nén **do động cơ kéo bằng dây đai** (tốc độ thay đổi theo vòng tua), dàn nóng **đặt trước két nước**, có **ly hợp**, **két sưởi** và **cửa gió trộn**.

---

## 1. Mốc lịch sử (chỉ những gì có nguồn)

| Năm | Sự kiện | Thẻ / nguồn |
|---|---|---|
| Từ khi xe có mui kín | Người ta đã thử làm mát bằng **đá lạnh** và bay hơi nước. Thiết bị "car cooler" cũng chạy bằng nước **hoặc đá**. Không tìm được nguồn riêng mô tả chi tiết cách "đặt khối đá trong xe" | [V yếu: qua tóm tắt Curbside Classic, ASHRAE] https://www.curbsideclassic.com/blog/cold-comfort/cold-comfort-how-people-kept-cool-in-cars-before-air-conditioning/3 ; https://www.ashrae.org/File%20Library/About/Mission%20and%20Vision/ASHRAE%20and%20Industry%20History/Evolution-of-Automotive-Heating-Riding-in-Comfort-Part-II.pdf (PDF dạng ảnh, chỉ đọc được qua tóm tắt tìm kiếm) |
| 1930s–1960s | **"Car cooler"** (máy làm mát bay hơi, kiểu "swamp cooler") gắn ở cửa sổ ghế phụ. Gió vào lúc xe chạy, thổi qua miếng xốp/lõi thấm nước. Thermador là hãng nổi tiếng nhất. Phổ biến ở **vùng khô** miền Tây Nam nước Mỹ, vì bay hơi nước chỉ hiệu quả khi không khí khô | [V] https://jalopnik.com/1972068/beetle-swamp-coolers-history/ ; https://macsmotorcitygarage.com/swamp-coolers-the-poor-mans-air-conditioning/ ; ASHRAE ở trên. Sử dụng ở VN: **không hợp vì ẩm cao** [C/E, xem §5] |
| 1933 | Một công ty ở New York bắt đầu lắp điều hoà cho xe (dịch vụ lắp sau) | [V Wikipedia] https://en.wikipedia.org/wiki/Automotive_air_conditioning |
| 1939 công bố, đời xe 1940 | **Packard "Weather Conditioner"**: hãng xe **đầu tiên chào bán điều hoà như một tuỳ chọn lắp từ nhà máy** (Wikipedia: "first automobile manufacturer to offer an optional air conditioning unit in its 1940 model year cars"). Do Bishop & Babcock chế tạo. Máy nén 2 xi lanh kéo bằng dây đai chữ V. **Dàn bay hơi + quạt ở phía sau, sau lưng ghế sau / trong cốp** (các nguồn không thống nhất về vị trí chính xác). **Không có ly hợp**, nên không có cách tắt máy nén. **Mùa lạnh phải tháo dây đai.** Giá ≈ 275–310 USD. Chiếm nửa cốp xe | [V] https://www.macsmotorcitygarage.com/1940-packard-air-conditioning-pioneer ; Wikipedia ở trên ; tóm tắt Curbside Classic part 1 (403 với bot): https://curbsideclassic.com/automotive-histories/cold-comfort-history-of-automotive-air-conditioning-part-1-pre-world-war-ii . Số xe: Harrison cho rằng chỉ ~1.500 xe 1939–42 [V yếu, qua tóm tắt] |
| Đời 1953 | **Chrysler Imperial (Airtemp)** và **GM (Cadillac, Buick, Oldsmobile, hệ Frigidaire)** chào bán điều hoà. Hệ GM 1953 vẫn **đặt dàn lạnh trong cốp** | [V Wikipedia; tóm tắt Curbside Classic part 3] https://curbsideclassic.com/automotive-histories/cold-comfort-history-of-automotive-air-conditioning-part-3-post-world-war-ii |
| Đời 1954 | **Nash Ambassador "All-Weather Eye"**: xe Mỹ **đầu tiên có hệ sưởi + thông gió + làm lạnh tích hợp, đặt hoàn toàn ở phía trước** (dưới nắp capô và vùng vách táp-lô). Điều khiển trên táp-lô, **ly hợp đóng ngắt bằng điện**. Giá 345 USD, rẻ hơn các hệ khác | [V] https://en.wikipedia.org/wiki/Weather_Eye ; Curbside Classic part 3 viết rõ là "electromagnetic clutch" [V qua tóm tắt]. Lưu ý: hệ điều hoà đặt trong táp-lô của Pontiac 1954 ra mắt **trước Nash khoảng 6 tháng** → chỉ nói "Nash 1954 có hệ tích hợp đặt phía trước", **không nói "đầu tiên"** chung chung https://macsmotorcitygarage.com/the-first-modern-air-conditioning-1954-nash/ |
| 1957–1958 | Hệ đặt trong cốp dần biến mất; khoảng 1958 các hãng đều chuyển sang **dàn lạnh đặt sau táp-lô** (cowl/dash mounted) | [V yếu, qua tóm tắt] cùng các nguồn Curbside Classic |
| 1960 / 1969 | Mỹ: ~20 % xe có điều hoà (1960); 54 % xe nội địa (1969). Châu Âu 1990: < 8 % xe bán ra | [V Wikipedia] |
| Môi chất R-12 (CFC-12) | Dùng đến giữa thập niên 1990. **Phá huỷ tầng ôzôn** (CFC), GWP ≈ 10.900 | [V Wikipedia; EPA] |
| 1992–1995 | Mỹ: hãng xe bắt đầu chuyển sang **R-134a** từ đời 1992; **cuối 1994 gần như mọi xe mới dùng R-134a; đời 1995 tất cả**. CFC-12 ngừng sản xuất ở Mỹ **31/12/1995** | [V EPA] https://www.epa.gov/mvac/transition-new-refrigerants ; https://webarchive.library.unt.edu/eot2008/20081105232333/http:/www.epa.gov/ozone/title6/609/wantknow.html |
| EU 2011 / 2017 | **Chỉ thị MAC 2006/40/EC**: cấm môi chất GWP > 150 cho **kiểu xe mới từ 1/1/2011**, và cho **mọi xe mới đăng ký từ 1/1/2017** (R-134a có GWP 1.430 → phải thay). Phần lớn hãng chọn **R-1234yf** (GWP < 1, hơi dễ cháy, nhóm A2L). Một vài hãng dùng CO₂ (R-744) từ 2016 | [V] https://www.legislation.gov.uk/eudr/2006/40/article/5 ; https://www.umweltbundesamt.de/en/topics/climate-energy/fluorinated-greenhouse-gases-fully-halogenated-cfcs/application-domains-emission-reduction/mobile-air-conditioning-in-cars-buses-railway . Mỹ: xe con mới hết dùng R-134a từ đời 2021 (luật EPA 2015) [V EPA] |
| 1983–1985 | **Máy nén biến thiên dung tích**: Toyota (2 cấp, Crown 1983); GM-Harrison **V-5** (1985, biến thiên liên tục, khớp với tải nên không phải đóng ngắt ly hợp liên tục) | [V] https://saemobilus.sae.org/papers/v-5-automotive-variable-displacement-air-conditioning-compressor-850040 ; https://saemobilus.sae.org/content/850039 . Sau này có loại **không ly hợp**, điều khiển dung tích bằng van điện tử [V yếu] https://vehicleservicepros.com/service-repair/diagnostics-and-drivability/article/21186875/welcome-to-the-hvac-cafe |
| 2003 | **Denso** (cùng Toyota Industries) sản xuất hàng loạt **máy nén điện có biến tần tích hợp** cho xe hybrid. Lần đầu dùng trên **Prius thế hệ 2 (ra mắt 2003, đời xe 2004)**. Xe điện ngày nay đều dùng máy nén điện | [V] https://www.denso-am.eu/news/deneur19_08_ecompressors-a-guide-to-the-compressors-of-the-future ; https://en.wikipedia.com/wiki/Toyota_Prius_(XW20) |

**Không dùng** câu "ai phát minh ra điều hoà ô tô đầu tiên". Có các ứng viên tranh cãi (dịch vụ New York 1933, Packard 1939–40, nguyên mẫu Cadillac 1939). Chỉ an toàn khi nói "Packard là hãng đầu tiên chào bán điều hoà lắp từ nhà máy" [V].

---

## 2. Hệ thống hiện đại: từng bộ phận theo thứ tự "nhà phát minh"

Xe tham chiếu: **Toyota Vios (XP150, 2013–2022) / sedan hạng B tương tự**. Không tìm được service manual Vios công khai. Số liệu riêng của Vios **chỉ có lịch thay lọc gió**; phần còn lại lấy từ xe Toyota khác hoặc số chung, có ghi rõ.

| # | Bộ phận | Giải quyết vấn đề gì | Số điển hình | Vị trí trên xe (để vẽ) | Thẻ |
|---|---|---|---|---|---|
| 1 | **Dàn lạnh (evaporator) + quạt gió (blower)** | Môi chất sôi ở áp thấp, hút nhiệt của gió thổi qua. Coil lạnh hơn điểm sương nên còn **hút ẩm** | Môi chất sôi ≈ 0–3 °C (R-134a ≈ 3,0–3,2 bar abs = 2 bar g ≈ 28–31 psi g); bề mặt dàn ≈ 3–5 °C | Hộp HVAC **sau táp-lô, giữa xe, phía ghế phụ**; quạt lồng sóc ở bên ghế phụ, sau hộc đựng đồ | [C áp]; [V điều khiển dàn 3–5 °C: Saab] https://saabwisonline.com/9-3-9400/2003/8-body/heating-and-ventilation-a-c/technical-description/anti-freeze-sensor ; vị trí [E/V chung] |
| 2 | **Máy nén** dây đai + **ly hợp điện từ** | Hút hơi áp thấp, nén lên áp cao (để nó ngưng được ở nhiệt độ cao hơn trời). Ly hợp cho phép bật/tắt mà không cần tháo dây đai (đúng bài học Packard → Nash) | Công suất trục: ~**1–2 kW** khi chạy ổn định, đỉnh **~3–5 kW** lúc mới bật trời nóng, vòng tua cao. Wikipedia: "khoảng 4 mã lực (3,0 kW)" | Gắn bên hông động cơ, dưới thấp, phía trước; dây đai phụ kéo từ puly trục khuỷu (Vios: chung dây đai với máy phát) | [V 3 kW Wikipedia]; [C 1,2–1,9 kW cho 3–5 kW lạnh, COP ≈ 2,6]; [E đỉnh]; dây đai Vios [V yếu] https://www.zigwheels.my/car-feature-stories/toyota-vios-maintenance-guide |
| 3 | **Dàn nóng (condenser)** | Hơi nóng áp cao nhả nhiệt ra không khí và **hoá lỏng** | Ngưng ≈ 50–60 °C ↔ R-134a 13–17 bar abs; Toyota (FJ Cruiser) chạy thử: **1,37–1,57 MPa g** (≈ 14–16 bar g) | **Mặt trước xe, trước két nước**, sau lưới tản nhiệt; gió chạy xe thổi qua | [V Toyota FJ manual] https://www.purefjcruiser.com/docs/2007%20Toyota%20FJ%20Cruiser%20Repair%20Manual/Air%20Conditioning/Pressure%20Switch/03301110.pdf ; vị trí [V] https://auto.howstuffworks.com/automotive-air-conditioning.htm |
| 4 | **Quạt điện dàn nóng / két nước** | Kẹt xe, đứng yên thì không có gió chạy xe → áp cao tăng vọt, lạnh yếu. Quạt điện kéo gió qua dàn nóng + két nước | Xe con thường 1–2 quạt ~100–300 W [E] | Sau két nước, giữa két và động cơ | [E kiến thức chung] |
| 5 | **Van tiết lưu (TXV) hoặc ống tiết lưu (orifice tube)** | Tạo chỗ "thắt" giữa áp cao và áp thấp. Lỏng 15 bar đi qua thì tụt áp, tự sôi một phần, lạnh xuống ~0 °C. TXV tự điều chỉnh theo nhiệt độ đầu ra dàn lạnh. Orifice là lỗ cố định (hay gặp trên xe Mỹ/GM) | Sau van: ~35 % hơi, 65 % lỏng theo khối lượng (R-134a, ngưng 55 °C, bay hơi 2 °C) | Toyota/xe Nhật: **van TXV dạng khối** gắn ở **vách ngăn khoang máy** ngay cửa vào dàn lạnh | [V cơ chế] https://freeasestudyguides.com/ac-ccot-vs-txv.html ; [C 35 %]; vị trí Toyota [E] |
| 6 | **Bình lọc ga / hút ẩm** (receiver-drier, đi với TXV) hoặc **bình tích lỏng** (accumulator, đi với orifice) | Hơi ẩm lọt vào sẽ **đóng băng ở lỗ van** và kết hợp với môi chất tạo **axít ăn mòn**. Hạt hút ẩm (desiccant) giữ nước, lưới lọc giữ cặn. Receiver còn trữ phần lỏng dư | Phải thay mỗi khi mở hệ thống để sửa chữa | Receiver-drier: đường lỏng sau dàn nóng. Toyota đời mới hay **tích hợp ống hút ẩm ngay bên hông dàn nóng** (dàn "sub-cool") | [V cơ chế: HowStuffWorks, tóm tắt] ; [V đóng băng ở van do ẩm: freeasestudyguides/tóm tắt]; Toyota tích hợp [E] |
| 7 | **Chống đóng băng dàn lạnh** (cảm biến nhiệt / thermistor, hoặc công tắc áp thấp trên hệ orifice) | Dàn < 0 °C thì nước ngưng thành **băng**, bịt lá nhôm, gió không qua được. Cảm biến ngắt ly hợp rồi đóng lại | Saab 9-3: ngắt < **+3 °C**, đóng lại > **+5 °C**. Valeo: ngắt ~−1 °C, đóng ~4 °C ("tuỳ xe") | Cảm biến cắm vào lá dàn lạnh / ống ra dàn lạnh | [V] Saab ở trên ; https://www.valeoservice.com/passenger-car/air-conditioning/sensors |
| 8 | **Công tắc áp suất an toàn** | Mất ga (áp thấp) → máy nén chạy khô dầu, hỏng. Áp quá cao (quạt hỏng, dàn bẩn) → nổ ống, hỏng máy. Công tắc ngắt ly hợp | Toyota: **ngắt khi < 0,196 MPa (2,0 kgf/cm², 28 psi)** hoặc **> 3,14 MPa (32 kgf/cm², 455 psi)** (áp đồng hồ) | Trên ống phía áp cao, gần dàn nóng / bình lọc ga | [V Toyota FJ manual, đã đọc PDF] |
| 9 | **Cửa gió trộn (blend door) + két sưởi (heater core)** | "Lạnh quá": trộn một phần gió đi qua két sưởi (nước làm mát động cơ ~90 °C). **Chống mờ kính**: gió đã qua dàn lạnh thì khô, hâm ấm lên rồi thổi lên kính → kính hết mờ nhanh. Điều hoà ô tô **bật cả khi mùa lạnh** để sấy kính | Empa: ngay ở 13 °C, xe chạy phố vẫn tốn thêm 1–1,3 L/100 km vì AC chạy để **làm khô gió chống mờ kính** | Trong hộp HVAC, ngay sau dàn lạnh: dàn lạnh → cửa trộn → két sưởi → các cửa gió (mặt, chân, kính) | [V Empa qua tóm tắt tìm kiếm (trang Empa 403)] https://www.empa.ch/web/s604/klimaanlage ; cơ chế [E/giáo khoa] |
| 10 | **Lọc gió điều hoà (cabin air filter)** — xem §2a | | | | |
| 11 | **Ống xả nước ngưng** | Nước ngưng trên dàn lạnh chảy vào khay, theo ống cao su xuyên qua vách ra **gầm xe**. Đó là vũng nước nhỏ dưới xe đỗ, nước sạch, là điều bình thường. Nếu tắc, nước tràn vào sàn xe | Xem §3 về L/h | Ống ngắn chui qua vách ngăn khoang máy, nhỏ xuống phía dưới, khoảng giữa xe, phía ghế phụ | [V] https://auto.howstuffworks.com/automotive-air-conditioning.htm ; https://www.yourmechanic.com/article/how-to-clean-evaporator-drain-tubes-by-tim-charlet |

### 2a. Lọc gió điều hoà (beat riêng, theo yêu cầu)
- **Vấn đề:** quạt hút gió ngoài (chế độ lấy gió ngoài), kéo theo bụi, phấn hoa, khói và khí thải từ xe phía trước vào thẳng cabin. "Bụi đọng trên dàn lạnh lạnh và ẩm là nơi mùi hôi trong hệ thông gió thường bắt đầu": dàn lạnh ướt nước ngưng + bụi hữu cơ → nấm mốc, vi khuẩn → **mùi mốc/chua** [V MANN+HUMMEL] https://www.mann-hummel.com/en/filtration-solutions/mobility-filtration-for-sustainable-mobility/cabin-air-filter-purpose-function-benefits.html
- **Giải pháp:** tấm lọc **giấy/sợi tổng hợp xếp nếp**, đặt **ngay trước quạt gió**, thường **sau hộc đựng đồ** (tháo chốt hạ hộc xuống là thấy). Vị trí khác: hốc dưới kính lái, chỗ hút gió ngoài [V MANN ; filterbuy: "trực tiếp trước motor quạt"] https://filterbuy.com/resources/filters/cabin/location
- **Chu kỳ thay:**
  - MANN-FILTER: **ít nhất mỗi năm một lần hoặc mỗi 15.000 km**; lịch hãng xe thường 25.000–50.000 km; rút ngắn nếu đường bụi, kẹt xe [V MANN].
  - Toyota Vios thế hệ III (bảng bảo dưỡng trên auto.ru): **10.000 km hoặc 1 năm** [V yếu: nguồn thứ ba] https://auto.ru/catalog/cars/toyota/vios/reglament-to/
  - → Câu cho video: "**mỗi năm thay một lần**" [V/E].
- **Loại lọc:**
  - Lọc hạt thường: chặn bụi, phấn hoa. Đo trên xe thật (Birmingham, Anh): PM2.5 trong cabin **giảm tới ~80 %** so với ngoài đường, như nhau giữa lọc thường và lọc than [V] https://www.sciencedaily.com/releases/2023/03/230306101422.htm ; https://nottingham-repository.worktribe.com/OutputFile/25385034
  - **Lọc than hoạt tính**: hấp phụ **khí** (NO₂, mùi). NO₂ trong cabin **giảm ~87 %** (80–94 %) với lọc mới; hiệu quả **giảm ~6,8 % mỗi tháng**. Lọc thường **không giảm được NO₂** [V cùng nguồn]. Lọc than rẻ tiền ngoài thị trường có thể không giảm NO₂ [V] https://pubs.rsc.org/en/Content/ArticleLanding/2025/EM/D5EM00194C
  - Hãng quảng cáo "PM2.5"/HEPA: MANN có loại lọc tới 99,995 % hạt 0,3 µm (cấp H14), nhưng lọc dày làm gió khó qua hơn [V hãng, quảng cáo].
- **Triệu chứng lọc tắc:** gió yếu (rõ nhất ở số quạt cao), mùi mốc khi mới bật, quạt kêu to hơn, **kính lâu hết mờ**, bụi bám táp-lô [V MANN ; cars.com] https://www.cars.com/articles/whats-a-cabin-air-filter-and-when-should-you-replace-it-1420668943312
- Lịch sử: lọc cabin phổ biến trên xe từ khoảng giữa thập niên 1980–1990 [E, chưa tìm nguồn]. **Beat này là trình tự dạy học**, không phải mốc lịch sử.

---

## 3. Con số

| Đại lượng | Giá trị dùng cho video | Thẻ / nguồn |
|---|---|---|
| Công suất máy nén (lấy từ trục khuỷu) | Wikipedia: ~**3 kW (4 mã lực)**. Tính: lạnh 3–5 kW với COP ≈ 2,6 → **1,2–1,9 kW** trục khi ổn định. Lúc mới bật, trời 35 °C, vòng tua cao: **3–5 kW** đỉnh | [V Wikipedia, không rõ điều kiện]; [C]; [E đỉnh]. **Không đưa số kW lên màn hình**, hoặc ghi "vài kilowatt" |
| Công suất lạnh xe con | ~3–6 kW (≈ 10.000–20.000 BTU/h) | [E, chưa có nguồn] |
| Tốn xăng | **Empa (Thuỵ Sĩ, 6 xe, 2010)**: xe xăng **+10 % trong phố**, +2,8 % ngoại ô, +1,3 % cao tốc; ngày hè 27 °C / 60 % RH: **~+18 %**. Bản tin tiếng Đức của Empa: ở 30 °C **+1,8–3,7 L/100 km trong phố (14–30 %)**, **+0,3–1 L/100 km cao tốc** | [V] https://phys.org/news/2010-06-air-conditioning-fuel-swiss.html ; [V qua tóm tắt] https://www.empa.ch/web/s604/klimaanlage |
| | fueleconomy.gov: trời rất nóng, đi quãng ngắn: **giảm hơn 25 %** quãng đường/lít; ảnh hưởng còn lớn hơn với hybrid/EV | [V] https://www.fueleconomy.gov/feg/hotweather.shtml |
| | NREL: điều hoà xe con ở Mỹ ngốn **~7 tỉ gallon/năm ≈ 5,5 %** nhiên liệu xe con (bản 2018: 7,6 tỉ, 5,7 %) | [V] https://www.osti.gov/biblio/1492505 |
| Lượng gas nạp | Xe con R-134a: thường **~400–600 g** (Toyota Matrix 425–482 g; Avalon 539–624 g theo bảng tham khảo; Camry V6 850 g). **Vios: chưa tìm được nhãn.** Câu an toàn: "khoảng nửa cân" | [V yếu: bảng thứ ba] ; [V Camry] https://workshop-manuals.com/toyota/camry_coupe_2-door/v6-3.0l_(1mz-fe)/heating_and_air_conditioning/refrigerant/component_information/specifications/capacity_specifications/ ; Vios [E] |
| Áp thấp (đang chạy) | **~2 bar g (≈ 3 bar abs, 25–45 psi g)** ↔ bão hoà R-134a 0–5 °C | [V dải thợ] https://www.electronicshub.org/ac-pressure-chart/ ; [C] |
| Áp cao (đang chạy) | **~14–16 bar g (≈ 15–17 bar abs, 150–250 psi g)**; Toyota chạy thử 1,37–1,57 MPa g | [V Toyota] ; [C] |
| Công tắc áp suất (Toyota) | Ngắt < 0,196 MPa g (28 psi) / > 3,14 MPa g (455 psi) | [V Toyota FJ] |
| Nhiệt độ dàn lạnh | Môi chất sôi ≈ 0–3 °C; bề mặt dàn được giữ ≈ 3–5 °C (Saab: ngắt 3 °C / đóng lại 5 °C) | [V Saab]; [C] |
| Gió ra cửa gió | **~5–8 °C** ("trong khoảng 40–49 °F" theo nguồn thợ ≈ 4–9 °C) | [V yếu] https://ricksfreeautorepairadvice.com/normal-ac-pressure-gauge-readings/ ; [E] |
| Nhiệt độ ống đẩy máy nén | ~80 °C (tính: R-134a, ngưng 55 °C, bay hơi 2 °C, hiệu suất 0,65) | [C] |
| Tỉ số nén | 14,9 / 3,15 ≈ **4,7** (so với 2,7 của điều hoà nhà R32: ô tô kéo nhiệt "dốc" hơn vì dàn nóng nóng hơn, sát động cơ) | [C] |
| Một vòng ga | 500 g ÷ 23–38 g/s ≈ **13–22 giây** mỗi vòng (lạnh 3–5 kW) | [C] |
| Nước ngưng | Trời ẩm VN (32 °C, RH 75 % → điểm sương **27 °C**), lấy gió ngoài: tính lý thuyết tối đa ~4 L/h với 250 kg/h gió (cần ~2,8 kW nhiệt ẩn, gần hết công suất). Thực tế, nhất là khi gió quay vòng trong xe: **~0,5–2 L/h** | [C điểm sương, giới hạn]; [E dải thực tế]; nguồn hỏi đáp ghi 1–2 L/h khi nóng ẩm [V rất yếu] https://us.ok.com/ask/how-much-water-is-normal-to-leak-from-a-car-ac/ . **Không đưa số L/h lên màn hình** |
| Xe phơi nắng | **Arizona (Vanos 2018, 6 xe)**: không khí trong xe **trung bình 47,6 °C** sau ~1 giờ (bóng râm 39,5 °C); **táp-lô 68,9 °C**, vô lăng 53,3 °C, ghế 50,6 °C (trời 33–42 °C) | [V] https://pmc.ncbi.nlm.nih.gov/articles/PMC6204985 |
| | Brisbane (Pediatrics 1981): trời 36 °C, đóng kín cửa → **67 °C** trong 15 phút | [V yếu, qua tóm tắt PubMed] https://pubmed.ncbi.nlm.nih.gov/7322691/ |
| | → "60–70 °C" đúng cho **bề mặt táp-lô**; **không khí** trong xe thường ~45–55 °C. Video: nói "nóng như lò nướng", hoặc ghi "táp-lô ~70 °C" | [V/C] |
| Môi chất (bão hoà) | R-134a: sôi −26 °C ở 1 atm; 0 °C ↔ 2,93 bar abs; 55 °C ↔ 14,9 bar abs. R-1234yf gần như giống: 0 °C ↔ 3,16; 55 °C ↔ 14,65 bar abs | [C CoolProp] |

### Bối cảnh Việt Nam [E/C]
- Hè Hà Nội / TP.HCM: 33–38 °C, RH 70–80 % → điểm sương ~26–27 °C [C]. Không khí vừa nóng vừa ẩm nên "car cooler" bay hơi nước gần như vô dụng: chỉ hạ được vài độ và làm không khí ẩm thêm [C/E]. Điều hoà ô tô ở VN **vừa làm lạnh vừa hút ẩm**; phần lớn công suất có thể dùng để ngưng nước khi lấy gió ngoài [C].
- Kẹt xe giờ cao điểm → quạt điện dàn nóng rất quan trọng [E].
- Ô tô ở VN hầu như vẫn dùng **R-134a** (chưa có quy định như EU) [E, chưa kiểm chứng; không đưa lên màn hình].

---

## 4. Hành trình nhà phát minh: 9 beat vấn đề → giải pháp

| # | Vấn đề | Giải pháp (1 câu vật lý) | Lịch sử thật hay trình tự dạy học? |
|---|---|---|---|
| 0 | Xe phơi nắng nóng như lò; mở cửa sổ chỉ có gió nóng, bụi | (đặt vấn đề) | Thật: trước điều hoà người ta mở cửa, dùng đá, dùng car cooler [V] |
| 1 | Cần thứ gì hút nhiệt khỏi gió | **Dàn lạnh + quạt** sau táp-lô: môi chất sôi ~0 °C hút ẩn nhiệt | Dàn lạnh có thật từ 1939, nhưng đặt **trong cốp**; chuyển ra sau táp-lô từ 1954–1958 [V]. Đặt ngay sau táp-lô là **rút gọn để dạy** |
| 2 | Hơi môi chất bay đi mất, phải dùng lại | **Máy nén** dây đai nén hơi lên áp cao | Thật (Packard 1939–40) [V] |
| 3 | Máy nén quay mãi, muốn tắt phải tháo dây đai | **Ly hợp điện từ** | **Thật**: Packard không có ly hợp; Nash 1954 có ly hợp điện [V] |
| 4 | Hơi nén nóng, cần nhả nhiệt và hoá lỏng | **Dàn nóng trước két nước**: ngưng ở ~55 °C > trời 35 °C | Vật lý thật; thứ tự là dạy học |
| 5 | Kẹt xe, không có gió chạy xe | **Quạt điện** cho dàn nóng | Dạy học (không có mốc rõ) [E] |
| 6 | Cần tụt áp để môi chất lại sôi lạnh | **Van tiết lưu**: 15 → 3 bar abs, ~35 % tự bay hơi, lạnh xuống ~0 °C | Vật lý thật; thứ tự dạy học (thực tế phải có ngay từ đầu, nên có thể gộp vào beat 4) |
| 7 | Hơi ẩm đóng băng ở van, sinh axít | **Bình lọc ga hút ẩm** | Vật lý thật; thứ tự dạy học |
| 8 | Dàn lạnh đóng băng; áp quá cao / mất ga | **Cảm biến nhiệt** ngắt ly hợp ~3 °C; **công tắc áp suất** | Dạy học; số Saab / Toyota [V] |
| 9 | Bụi, khói, mùi mốc | **Lọc gió điều hoà** sau hộc đựng đồ, thay mỗi năm | Dạy học (beat bắt buộc theo yêu cầu) |
| 10 | Lạnh quá / kính mờ | **Cửa gió trộn + két sưởi**; gió đã khô nên sấy kính nhanh | Nash 1954 là hệ sưởi + lạnh tích hợp đầu tiên ở phía trước [V] |
| 11 | Nước ngưng đi đâu? | **Ống xả** xuống gầm xe | Dạy học |

(Ngoài lề, không đưa vào lời đọc: máy nén biến thiên dung tích 1983–85 và máy nén điện trên Prius 2003–04 / xe điện. Có thể làm 1 khung chữ nhỏ ở cảnh cuối nếu muốn.)

---

## 5. Kịch bản lời đọc (22 câu, ≈ 281 âm tiết, ≈ 94 s ở 3 âm tiết/s)

Hình nền cố định: **mặt cắt một chiếc sedan (kiểu Vios), nhìn ngang từ phía trước bên trái**: đầu xe bên trái khung hình, khoang máy hở, táp-lô hở. Mỗi câu chỉ thêm **một** bộ phận, mọc ra đúng chỗ. Khung dọc: xe chiếm nửa dưới, nửa trên để nhãn số / phóng to chi tiết.

| # | Câu (đọc) | Âm tiết | Cảnh | Bộ phận mới |
|---|---|---|---|---|
| 1 | Trưa hè, bạn ngồi trong chiếc xe phơi nắng, nóng như lò nướng. | 13 | Mặt trời gay gắt, xe tô đỏ cam, sóng nhiệt bốc lên; nhãn "táp-lô ~70 °C" | — |
| 2 | Mở cửa sổ chỉ đón thêm gió nóng. Hãy tự phát minh điều hoà! | 14 | Kính hạ xuống, gió nóng + bụi ùa vào; bóng đèn ý tưởng bật sáng; mặt cắt "mở" ra | — |
| 3 | Đầu tiên, giấu sau táp lô một dàn lạnh và một quạt gió. | 13 | Dàn lá nhôm + quạt lồng sóc mọc ra sau táp-lô, bên ghế phụ | **Dàn lạnh + quạt** |
| 4 | Môi chất lạnh sôi trong dàn ở gần không độ, hút nhiệt của gió. | 14 | Bọt sôi xanh trong ống; mũi tên gió đỏ vào, xanh ra | (môi chất) |
| 5 | Muốn dùng lại hơi đó, bạn gắn máy nén cho động cơ kéo. | 13 | Máy nén mọc cạnh động cơ, dây đai nối puly trục khuỷu, quay | **Máy nén + dây đai** |
| 6 | Rắc rối: máy nén quay mãi, muốn tắt phải tháo dây đai! | 12 | Tay nhân vật tháo dây đai, mồ hôi; chú thích nhỏ "Packard 1940" | — |
| 7 | Thêm ly hợp điện từ, bấm nút là máy nén nhả ra. | 12 | Puly có cuộn điện từ; nút A/C trên táp-lô bật/tắt, mâm ly hợp hút/nhả; chú thích "Nash 1954" | **Ly hợp điện từ** |
| 8 | Hơi nén nóng rực, nên bạn đặt dàn nóng trước két nước cho gió thổi nguội. | 16 | Ống đỏ từ máy nén ra đầu xe; dàn nóng mọc trước két nước; gió chạy xe thổi qua, hơi nóng toả ra | **Dàn nóng** |
| 9 | Kẹt xe, không có gió? Thêm quạt điện cho dàn nóng. | 11 | Xe đứng giữa hàng xe; gió tắt, dàn nóng đỏ rực; quạt điện mọc sau két nước, quay | **Quạt điện** |
| 10 | Hơi hoá lỏng, chui qua van tiết lưu, áp tụt từ mười lăm bar xuống ba bar. | 17 | Phóng to van ở vách khoang máy; đồng hồ áp 15 → 3; lỏng cam → sương xanh | **Van tiết lưu** |
| 11 | Nhưng hơi ẩm lọt vào sẽ đóng băng ở van, còn sinh axít ăn mòn. | 15 | Giọt nước nhỏ trong ống → tinh thể băng bịt lỗ van; vết gỉ xanh lá | — |
| 12 | Thêm bình lọc ga có hạt hút ẩm. | 8 | Ống trụ mọc cạnh dàn nóng, mặt cắt thấy hạt hút ẩm hút giọt nước | **Bình lọc ga (receiver-drier)** |
| 13 | Dàn lạnh quá lạnh sẽ đóng băng; cảm biến ngắt máy nén ở chừng ba độ. | 16 | Dàn lạnh phủ tuyết trắng, gió tắc; que cảm biến cắm vào dàn, nhãn "3 °C", ly hợp nhả | **Cảm biến nhiệt dàn lạnh** |
| 14 | Áp quá cao hay mất ga, công tắc áp suất cũng ngắt máy. | 13 | Kim đồng hồ vọt đỏ / tụt về 0; công tắc trên ống áp cao bật tắt | **Công tắc áp suất** |
| 15 | Quạt hút gió ngoài vào, kéo theo bụi, phấn hoa và khói xe. | 13 | Xe tải phía trước nhả khói; hạt bụi, phấn hoa (chấm vàng) theo gió vào quạt | — |
| 16 | Bụi bám dàn lạnh ẩm ướt còn sinh mùi mốc. | 10 | Dàn lạnh xám đi, chấm mốc xanh, biểu tượng mùi bốc lên | — |
| 17 | Bạn đặt tấm lọc gió xếp nếp sau hộc đựng đồ, mỗi năm thay một lần. | 16 | Hộc đựng đồ hạ xuống, tấm lọc xếp nếp trượt vào trước quạt; hạt bụi bị chặn; lịch "12 tháng" | **Lọc gió điều hoà** |
| 18 | Lạnh quá, hay kính mờ? Cửa gió trộn thêm hơi ấm từ két sưởi. | 14 | Nhân vật run, kính lái mờ trắng; két sưởi + cánh cửa trộn xoay trong hộp HVAC | **Cửa gió trộn + két sưởi** |
| 19 | Gió đã khô nên kính hết mờ nhanh. | 8 | Gió ấm khô thổi lên kính, lớp mờ tan từ dưới lên | — |
| 20 | Nước ngưng chảy theo ống xả, nhỏ tong tong dưới gầm xe. | 12 | Giọt nước trên lá dàn lạnh → khay → ống xuyên vách → vũng nước nhỏ dưới xe | **Ống xả nước ngưng** |
| 21 | Giờ gió ra cửa chỉ còn năm đến tám độ. | 10 | Toàn hệ chạy, vòng môi chất sáng đỏ–cam–xanh; nhiệt kế ở cửa gió "5–8 °C"; nhân vật mát mẻ | — (toàn cảnh) |
| 22 | Chúc mừng, bạn vừa phát minh ra điều hoà ô tô! | 11 | Thu nhỏ toàn bộ mặt cắt có nhãn tên bộ phận, pháo giấy | — |
| | **Tổng** | **281** | ≈ 94 s ở 3 âm tiết/s (≈ 90 s nếu đọc 3,1 âm tiết/s) | |

Ghi chú TTS:
- "bar" có thể bị đọc thành "ba". Nếu thế, đổi câu 10 thành "áp tụt từ mười lăm xuống còn ba át-mốt-phe" (≈ +3 âm tiết), hoặc bỏ số: "áp suất tụt mạnh" (−6 âm tiết).
- "táp lô" viết tách để TTS đọc đúng; "axít" đọc "a-xít".
- Muốn rút về ≈ 85 s: bỏ câu 19 (gộp ý "gió khô" vào câu 18) và câu 6 → ≈ 261 âm tiết.
- Số áp ở câu 10 là **bar tuyệt đối** (15 abs ≈ 14 bar g; 3 abs ≈ 2 bar g). Nếu nhãn trên màn hình ghi kiểu thợ thì viết "≈ 14 / 2 bar (đồng hồ)".

---

## 6. Điểm còn chưa chắc (cờ đỏ)
1. **Vị trí dàn lạnh Packard**: các nguồn nói "trong cốp" hoặc "sau lưng ghế sau". Vẽ ở phía sau xe, không ghi chữ "cốp" thì an toàn.
2. **"Đầu tiên"**: Packard là hãng đầu tiên *chào bán* (Wikipedia). Ly hợp điện từ "đầu tiên" của Nash 1954 chỉ có nguồn hâm mộ xe (Curbside Classic, Wikipedia). Pontiac 1954 ra trước Nash ~6 tháng. Trên màn hình chỉ ghi năm, không ghi "đầu tiên".
3. **Lượng gas Vios**: chưa có; dải 400–600 g là [E] từ xe Toyota khác.
4. **Công suất máy nén**: chỉ có Wikipedia ~3 kW; dải 1–5 kW là tính/ước lượng.
5. **Nước ngưng L/h**: không có phép đo ô tô đáng tin; 0,5–2 L/h là [E].
6. **Nhiệt độ cắt cảm biến chống đóng băng**: khác nhau theo hãng (Saab 3/5 °C, Valeo −1/4 °C). Câu "chừng ba độ" dựa trên Saab.
7. **Số L/100 km của Empa** đọc qua tóm tắt tìm kiếm (trang Empa 403); số % đã kiểm qua phys.org.
8. Vị trí van TXV dạng khối và bình hút ẩm tích hợp dàn nóng trên Toyota: [E], đúng với phần lớn xe Nhật đời mới nhưng chưa xem tài liệu Vios.
9. Brisbane 1981 (67 °C trong 15 phút): chỉ đọc qua đoạn trích tìm kiếm; PubMed chặn bot.
10. Lịch thay lọc gió Vios (10.000 km / 1 năm) lấy từ trang thứ ba auto.ru, không phải Toyota Việt Nam.

## 7. Nguồn (URL)
- Wikipedia, Automotive air conditioning: https://en.wikipedia.org/wiki/Automotive_air_conditioning
- Wikipedia, Weather Eye (Nash 1954): https://en.wikipedia.org/wiki/Weather_Eye
- Mac's Motor City Garage, Packard 1940: https://www.macsmotorcitygarage.com/1940-packard-air-conditioning-pioneer ; Nash/Pontiac 1954: https://macsmotorcitygarage.com/the-first-modern-air-conditioning-1954-nash/ ; car coolers: https://macsmotorcitygarage.com/swamp-coolers-the-poor-mans-air-conditioning/
- Curbside Classic "Cold Comfort" part 1 & 3 (403 với bot, đọc qua tóm tắt): https://curbsideclassic.com/automotive-histories/cold-comfort-history-of-automotive-air-conditioning-part-1-pre-world-war-ii ; https://curbsideclassic.com/automotive-histories/cold-comfort-history-of-automotive-air-conditioning-part-3-post-world-war-ii
- Jalopnik, swamp coolers: https://jalopnik.com/1972068/beetle-swamp-coolers-history/
- EPA, chuyển đổi môi chất: https://www.epa.gov/mvac/transition-new-refrigerants
- Chỉ thị MAC 2006/40/EC điều 5: https://www.legislation.gov.uk/eudr/2006/40/article/5 ; UBA: https://www.umweltbundesamt.de/en/topics/climate-energy/fluorinated-greenhouse-gases-fully-halogenated-cfcs/application-domains-emission-reduction/mobile-air-conditioning-in-cars-buses-railway
- SAE 850040 (GM V-5): https://saemobilus.sae.org/papers/v-5-automotive-variable-displacement-air-conditioning-compressor-850040 ; SAE 850039 (Toyota 2 cấp): https://saemobilus.sae.org/content/850039
- Denso eCompressor: https://www.denso-am.eu/news/deneur19_08_ecompressors-a-guide-to-the-compressors-of-the-future
- Toyota FJ Cruiser repair manual, pressure switch: https://www.purefjcruiser.com/docs/2007%20Toyota%20FJ%20Cruiser%20Repair%20Manual/Air%20Conditioning/Pressure%20Switch/03301110.pdf
- Saab WIS, anti-freeze sensor: https://saabwisonline.com/9-3-9400/2003/8-body/heating-and-ventilation-a-c/technical-description/anti-freeze-sensor
- Valeo, cảm biến dàn lạnh: https://www.valeoservice.com/passenger-car/air-conditioning/sensors
- TXV vs orifice: https://freeasestudyguides.com/ac-ccot-vs-txv.html
- HowStuffWorks, điều hoà ô tô: https://auto.howstuffworks.com/automotive-air-conditioning.htm
- Empa/phys.org, tốn nhiên liệu: https://phys.org/news/2010-06-air-conditioning-fuel-swiss.html ; https://www.empa.ch/web/s604/klimaanlage
- fueleconomy.gov: https://www.fueleconomy.gov/feg/hotweather.shtml
- NREL/OSTI: https://www.osti.gov/biblio/1492505
- Vanos et al. 2018 (xe phơi nắng): https://pmc.ncbi.nlm.nih.gov/articles/PMC6204985
- Pediatrics 1981 (Brisbane): https://pubmed.ncbi.nlm.nih.gov/7322691/
- Áp suất R-134a (thợ): https://www.electronicshub.org/ac-pressure-chart/ ; https://ricksfreeautorepairadvice.com/normal-ac-pressure-gauge-readings/
- MANN+HUMMEL, lọc gió cabin: https://www.mann-hummel.com/en/filtration-solutions/mobility-filtration-for-sustainable-mobility/cabin-air-filter-purpose-function-benefits.html
- Lọc than và NO₂ (Birmingham): https://www.sciencedaily.com/releases/2023/03/230306101422.htm ; https://nottingham-repository.worktribe.com/OutputFile/25385034 ; RSC 2025: https://pubs.rsc.org/en/Content/ArticleLanding/2025/EM/D5EM00194C
- Vị trí lọc gió: https://filterbuy.com/resources/filters/cabin/location ; triệu chứng: https://www.cars.com/articles/whats-a-cabin-air-filter-and-when-should-you-replace-it-1420668943312
- Lịch bảo dưỡng Vios (auto.ru): https://auto.ru/catalog/cars/toyota/vios/reglament-to/
- Toyota Camry V6 gas nạp: https://workshop-manuals.com/toyota/camry_coupe_2-door/v6-3.0l_(1mz-fe)/heating_and_air_conditioning/refrigerant/component_information/specifications/capacity_specifications/
- Ống xả nước ngưng: https://www.yourmechanic.com/article/how-to-clean-evaporator-drain-tubes-by-tim-charlet
