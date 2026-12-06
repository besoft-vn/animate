# Research: Bóng đèn LED phát sáng thế nào?

Ngày kiểm tra: 2026-12-06. Số liệu nào cũng có link nguồn. Phạm vi số dùng cách nói thận trọng ("khoảng", "tới", "thường").

## 1. Ý chính (một câu)
Đèn LED tạo ánh sáng trực tiếp: electron trong chip bán dẫn "rơi" vào lỗ trống ở lớp tiếp giáp P–N và nhả phần năng lượng thừa thành photon (hiện tượng điện phát quang), chứ không nung nóng sợi dây tóc đến phát sáng như bóng sợi đốt.

## 2. Các bước theo thứ tự
1. Trái tim của đèn là một **chip bán dẫn** rất nhỏ. Chip LED chiếu sáng công suất cỡ **1 mm × 1 mm** (Lumileds Luxeon Rebel); LED chỉ thị thường cỡ **0,25–0,5 mm**; micro-LED dưới 0,1 mm.
   - https://www.digikey.com/en/articles/the-incredible-shrinking-led ; https://jlcpcb.com/blog/led-sizes-explained
2. Chip có hai lớp: **lớp N** (dư electron) và **lớp P** (dư "lỗ trống", tức chỗ thiếu electron). Chỗ hai lớp gặp nhau gọi là **lớp tiếp giáp P–N**.
3. Cấp điện **một chiều, đúng chiều** (thuận) thì electron và lỗ trống bị đẩy về lớp tiếp giáp. LED là một điốt: đấu ngược chiều thì không sáng.
4. Electron gặp lỗ trống và **tái hợp**: nó tụt từ mức năng lượng cao (vùng dẫn) xuống mức thấp (vùng hóa trị), nhả phần năng lượng chênh lệch ra thành **một photon**.
   - https://eng.libretexts.org/Bookshelves/Materials_Science/Supplemental_Modules_(Materials_Science)/Semiconductors/Light_Emitting_Diodes
5. **Độ rộng vùng cấm** (độ cao "bậc thang") quyết định năng lượng photon, tức **màu**: vùng cấm khoảng 2 eV cho ánh sáng đỏ (~620 nm), khoảng 3 eV cho tím/xanh (~414 nm) (LibreTexts, link trên). Đổi thành phần vật liệu là đổi màu: AlGaInP cho dải lục đến đỏ cam, GaN/InGaN cho xanh lam (Britannica).
   - https://www.britannica.com/technology/LED
6. **LED trắng** thường là chip xanh lam (InGaN, ~450 nm) phủ một lớp **phốt-pho/bột huỳnh quang** màu vàng (YAG:Ce). Một phần ánh sáng xanh xuyên qua, phần còn lại bị phốt-pho hấp thụ rồi phát lại thành màu vàng. Mắt trộn xanh với vàng và thấy **trắng**. DOE: "LEDs are not inherently white light sources" (LED vốn không phát ánh sáng trắng); cách khác là trộn LED đỏ, lục, lam.
   - https://www.energy.gov/eere/ssl/led-basics ; https://www.energystar.gov/products/learn-about-led-lighting ; cơ chế xanh + YAG vàng: US patent 6538371 https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/6538371
7. Bóng LED gia dụng có **mạch driver** bên trong, đổi điện xoay chiều 220 V thành điện một chiều điện áp thấp cho chip. Có **tản nhiệt** để kéo nhiệt ra khỏi chip.
   - Tản nhiệt: https://www.energystar.gov/products/learn-about-led-lighting (lưu ý: chi tiết về driver là kiến thức kỹ thuật phổ thông, trang DOE chỉ nói gián tiếp rằng hỏng điện tử là nguyên nhân hỏng đèn thường gặp)

## 3. Số liệu và nguồn
| Mục | Giá trị (thận trọng) | Nguồn |
|---|---|---|
| Hiệu suất sáng của bóng sợi đốt | ~16 lm/W (Nobel 2014; EIA: bóng 60 W ~16 lm/W). Nói "khoảng 15 lumen mỗi oát" hoặc "dưới 20" | https://www.nobelprize.org/prizes/physics/2014/press-release/ ; https://www.eia.gov/TodayinEnergy/detail.php?id=15471 |
| Nhiệt thải của sợi đốt | 90% năng lượng thành nhiệt | https://www.energystar.gov/products/learn-about-led-lighting ; https://www.energy.gov/energysaver/articles/led-lighting |
| Hiệu suất LED thương mại | "lên tới 150 lm/W hoặc hơn" (DOE); kỷ lục phòng thí nghiệm năm 2014 hơn 300 lm/W | https://www.energy.gov/eere/ssl/led-basics ; Nobel press release |
| Đèn huỳnh quang (để so sánh) | gần 70 lm/W | Nobel press release |
| Tiết kiệm điện | LED gia dụng dùng **ít hơn ít nhất 75%** điện (DOE); "tới 90%" (energy.gov/lighting, ENERGY STAR). Nói "ít hơn khoảng 75 đến 90 phần trăm" | https://www.energy.gov/energysaver/articles/led-lighting ; https://www.energy.gov/lighting |
| Ví dụ quy đổi | ~800 lumen: sợi đốt 60 W tương đương LED khoảng 9 W | https://consumer.ftc.gov/articles/0164-shopping-light-bulbs |
| Tuổi thọ sợi đốt | ~1.000 giờ | Nobel press release ; https://www.energy.gov/eere/ssl/led-basics |
| Tuổi thọ LED | ENERGY STAR: ít nhất 15.000 giờ; thường 15.000–25.000 giờ; DOE: "tới 25 lần" sợi đốt; Nobel: "tới 100.000 giờ" (mức trần). Tuổi thọ LED tính đến khi độ sáng giảm 30%, không phải lúc cháy | https://www.energystar.gov/sites/default/files/asset/document/Lifetime%20Savings_16Mar2020.pdf ; https://www.masssave.com/shop/lighting/light-bulbs/ |
| Điện áp thuận | Đỏ ~1,8–2,2 V (Vishay); xanh lam/trắng ~2,8–3,4 V, điển hình ~3,2 V | https://www.vishay.com/en/leds/standards/ ; https://www.farnell.com/datasheets/4807540.pdf |
| Nobel Vật lý 2014 | Isamu Akasaki, Hiroshi Amano, Shuji Nakamura, "vì phát minh ra điốt phát quang màu xanh lam hiệu suất cao, mở đường cho nguồn sáng trắng sáng và tiết kiệm năng lượng" | https://www.nobelprize.org/prizes/physics/2014/press-release/ |

Gợi ý lời thoại an toàn: "chỉ khoảng một phần mười điện năng của bóng sợi đốt thành ánh sáng"; "LED tốn ít điện hơn khoảng ba phần tư hoặc hơn"; "bền gấp khoảng mười lăm đến hai mươi lăm lần".

## 4. Hiểu lầm thường gặp
- **"LED không tỏa nhiệt."** Sai. LED vẫn sinh nhiệt ở chip và driver, chỉ là gần như không phát tia hồng ngoại ra phía trước như sợi đốt, nên ánh sáng "mát". Nhiệt là lý do bóng LED cần tản nhiệt và hỏng sớm nếu quá nóng (ENERGY STAR, link trên).
- **"LED trắng phát ra màu trắng trực tiếp."** Sai. Chip phát xanh lam, lớp phốt-pho vàng trộn thành trắng (DOE LED basics).
- **"LED là bóng đèn tí hon có dây tóc."** Sai. Không có dây tóc nào được nung nóng. Ánh sáng đến từ tái hợp electron và lỗ trống trong tinh thể. (Bóng "LED filament" kiểu cổ điển chỉ là dải nhiều chip LED nhỏ xếp thành hình sợi, không phải dây tóc nóng sáng.)
- **"Cắm điện xoay chiều thẳng vào chip LED."** Không đúng. Chip cần điện một chiều điện áp thấp, đúng chiều; driver lo việc đổi điện.
- **"Watt càng cao càng sáng."** Với LED, độ sáng tính bằng lumen; 9 W LED có thể sáng ngang 60 W sợi đốt (FTC).

## 5. Thuật ngữ tiếng Việt và cách đọc
| Thuật ngữ | Ghi chú / cách đọc |
|---|---|
| điốt phát quang (LED) | đọc "đi-ốt phát quang"; "LED" đọc "lét" hoặc "e-lờ-đê"; lời thoại nên dùng "đèn LED" và đọc là "lét" |
| chất bán dẫn | |
| lớp N / lớp P | đọc "lớp en" / "lớp pê" |
| lỗ trống | chỗ trống thiếu electron, mang điện dương |
| electron | đọc "e-lếch-trôn" (hoặc "ê-léc-trôn"); văn bản tiếng Việt cũng viết "êlectron". Chọn một cách và dùng thống nhất |
| photon | "phô-tôn", nói là "hạt ánh sáng" |
| lớp tiếp giáp P–N | đọc "lớp tiếp giáp pê-en" |
| vùng cấm | độ rộng vùng cấm = "độ cao bậc năng lượng" |
| tái hợp | electron gặp lỗ trống |
| lớp phốt-pho / bột huỳnh quang | "phốt-pho" ở đây là chất phát quang, KHÔNG phải nguyên tố photpho (P). Nên nói "lớp bột huỳnh quang màu vàng" để tránh nhầm |
| mạch driver / bộ nguồn | "mạch điều khiển" hoặc "bộ chuyển đổi điện" |
| hiệu suất sáng | "lumen trên oát" |

Đọc số thành chữ: 1.000 giờ = "một nghìn giờ"; 15.000 giờ = "mười lăm nghìn giờ"; 25.000 = "hai mươi lăm nghìn"; 90% = "chín mươi phần trăm"; 75% = "bảy mươi lăm phần trăm"; 16 lm/W = "mười sáu lumen mỗi oát"; 150 lm/W = "một trăm năm mươi lumen mỗi oát"; 1 mm = "một mi-li-mét"; 3,2 V = "ba phẩy hai vôn"; 2014 = "năm hai nghìn không trăm mười bốn".

## 6. Tránh các khẳng định "đầu tiên / duy nhất"
- Không nói "Nakamura phát minh ra LED" hay "LED xanh đầu tiên". Giải Nobel trao cho LED xanh **hiệu suất cao**; LED đỏ và lục đã có từ trước. Nói "ba nhà khoa học đoạt Nobel năm 2014 nhờ LED xanh hiệu suất cao".
- Không nói "LED là nguồn sáng hiệu quả nhất mọi thời đại". DOE chỉ nói LED "already the most energy-efficient lighting technology" (đã là công nghệ chiếu sáng tiết kiệm năng lượng nhất); có thể dẫn đúng như vậy.
- Không nói "LED không bao giờ hỏng". ENERGY STAR nói LED thường không "cháy" đột ngột mà mờ dần.

## 7. Phép so sánh gợi ý
1. **Quả bóng rơi xuống bậc thang**: electron là quả bóng ở bậc trên, lỗ trống là chỗ trống ở bậc dưới. Bóng rơi xuống thì lóe một tia sáng. Bậc càng cao thì tia càng "mạnh": đỏ là bậc thấp, xanh lam là bậc cao. *Đơn giản hóa:* thực tế là các vùng năng lượng chứ không phải một bậc duy nhất; và không phải lần "rơi" nào cũng ra photon, một phần thành nhiệt.
2. **Ghế trống trong rạp**: electron là người đi tìm ghế trống (lỗ trống). Ngồi xuống thì "thở phào" nhả năng lượng thành một chớp sáng. *Đơn giản hóa:* lỗ trống cũng di chuyển (về phía lớp tiếp giáp), không đứng yên như ghế.
3. **Sợi đốt và LED như lò sưởi và đèn pin**: sợi đốt giống nung thanh sắt đến đỏ rực, phần lớn năng lượng thành hơi nóng (90%). LED đổi điện thẳng thành ánh sáng. *Đơn giản hóa:* LED vẫn sinh nhiệt, chỉ ít hơn nhiều.
Hình ảnh cho trắng: "đèn xanh mặc áo vàng", tức chip xanh khoác lớp bột vàng nên ra ánh sáng trắng (cơ chế thật là hấp thụ rồi phát lại, không phải lọc màu).
