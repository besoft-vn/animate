# Research: Pin điện thoại lưu điện ra sao?

## 1. Ý chính một câu
Pin điện thoại không chứa "điện" như cái xô chứa nước. Nó cất năng lượng ở dạng hóa học: lúc sạc, ion liti bị đẩy từ cực dương sang nằm xen giữa các lớp than chì ở cực âm, giống như bị đẩy lên dốc. Lúc dùng, ion trôi ngược về bên trong pin, còn electron phải đi đường vòng qua mạch điện của điện thoại, và chính dòng electron này làm máy chạy.

**Kiểm chứng hook "pin không chứa electron":** đúng về bản chất nhưng cần nói cho khéo.
- Đúng: pin luôn trung hòa điện, sạc xong không có "thêm electron". Nobel 2019 viết rằng pin Li-ion "not based upon chemical reactions that break down the electrodes, but upon lithium ions flowing back and forth between the anode and cathode" (nguồn N1).
- Dễ gây hiểu sai: lúc sạc, electron CŨNG đi sang cực than chì (qua dây sạc) cùng với ion. Nên thứ "đậu" trong than chì thực ra là liti (ion Li+ kèm electron của nó), ở mức năng lượng cao. Vì vậy đừng nói "electron không hề vào pin", và đừng nói "electron chỉ đi đường vòng lúc xả", vì lúc sạc electron cũng đi vòng ngoài.
- Cách nói an toàn: "Pin không phải bình chứa điện. Nó là cái dốc hóa học: sạc là đẩy ion liti lên dốc, còn dùng máy là để chúng lăn về. Mỗi ion đi xuyên qua pin thì có một electron đi đường vòng qua điện thoại."

## 2. Quy trình (dùng tên theo lúc xả: cực âm = anode, cực dương = cathode)
**Cấu tạo**
- Cực âm (−): than chì (graphit) phủ trên lá đồng. Không dùng nhôm vì nhôm tạo hợp kim với liti ở điện thế thấp (S5).
- Cực dương (+): oxit kim loại chứa liti, ví dụ LiCoO2 (LCO, phổ biến ở điện thoại) hoặc NMC, phủ trên lá nhôm (S1, S4, S5).
- Màng ngăn: tấm nhựa xốp (PE/PP), cho ion đi qua nhưng chặn electron và không cho hai cực chạm nhau (S3, S7).
- Chất điện phân: muối liti (thường là LiPF6) hòa trong dung môi hữu cơ, dễ cháy. Nó chỉ dẫn ion, không dẫn electron (S1). *LiPF6 là kiến thức phổ thông trong ngành nhưng tôi chưa lấy được trang nguồn nào ghi rõ. Trên video chỉ nên nói "muối liti".*

**SẠC (nạp năng lượng)**
1. Bộ sạc hút electron ra khỏi cực dương (LiCoO2), cho chạy qua dây rồi đẩy vào cực âm (than chì) (S3).
2. Cùng lúc đó, ion Li+ rời cực dương, đi qua chất điện phân và xuyên qua màng ngăn sang cực âm (S1, S2).
3. Ở than chì, ion chui vào giữa các lớp carbon và gặp electron vừa tới. Quá trình này gọi là xen kẽ (intercalation). Khi đầy, tỉ lệ khoảng 1 liti cho 6 carbon, gọi là LiC6 (S6).
4. Năng lượng điện từ bộ sạc biến thành năng lượng hóa học, vì liti nằm trong than chì "muốn" quay về oxit kim loại hơn (chênh lệch thế hóa học). Hình ảnh "đẩy lên dốc" đúng ở điểm này.

**XẢ (dùng điện thoại)**
1. Liti trong than chì nhả electron (bị oxi hóa) và trở thành ion Li+ (S3).
2. Ion Li+ đi qua chất điện phân và màng ngăn về cực dương, rồi chui vào lại mạng oxit (S1, S2).
3. Electron không xuyên được màng ngăn, nên phải đi đường ngoài: lá đồng, rồi mạch điện thoại (màn hình, chip), rồi lá nhôm, rồi về cực dương (S3).
4. Ở cực dương, electron và ion gặp lại nhau, kim loại (ví dụ Co) bị khử. Năng lượng giải phóng là phần chênh lệch thế giữa hai cực, khoảng 3,6 đến 3,85 V.
- Lưu ý: dòng điện quy ước chạy ngược chiều electron. Video chỉ nên vẽ chiều electron và đừng ghi chữ "dòng điện" lên mũi tên đó.
- Lưu ý thuật ngữ: về mặt điện hóa, lúc sạc thì than chì mới là "cathode". Dùng "cực âm/cực dương" sẽ tránh được nhầm lẫn này.

**Lớp SEI (nói ngắn gọn):** ở lần sạc đầu, một ít chất điện phân bị phân hủy trên bề mặt than chì và tạo thành một lớp màng mỏng gọi là SEI. Lớp này bảo vệ cực âm nhưng giữ mất một phần liti vĩnh viễn (S8).
**Vì sao pin chai:** lớp SEI dày dần lên, liti bị "nhốt" lại không quay về được nữa (S8). Nhiệt độ cao, điện áp sạc cao và để pin đầy lâu đều làm pin lão hóa nhanh hơn (S9, A2).

## 3. Con số (kèm nguồn)
| Mục | Giá trị | Nguồn |
|---|---|---|
| Điện áp danh định một cell | 3,6 V (LCO, BU); 3,6 đến 3,7 V (NMC); khoảng 3,8 V với LCO đời mới | S4, S10 |
| Điện áp sạc đầy | 4,20 V (đa số cell); LCO đời mới khoảng 4,35 V. *Mức 4,4 V chưa có nguồn mạnh, tránh dùng* | S4, S10 |
| Than chì đầy | LiC6 = 1 Li / 6 C, khoảng 372 mAh/g | S6 |
| Dung lượng pin điện thoại | khoảng 3.500 đến 5.000 mAh (Galaxy S25 Ultra 5.000 mAh; iPhone 16 Pro Max khoảng 4.685 mAh, Apple không công bố) | S11 |
| Tuổi thọ (Apple) | iPhone 14 trở về trước: còn 80% dung lượng sau 500 chu kỳ sạc đầy; iPhone 15 trở đi: 80% sau 1000 chu kỳ, "under ideal conditions" | A1 |
| Chu kỳ LCO (BU) | 500 đến 1000 | S4 |
| Độ dày màng ngăn | thường dưới 30 µm (NASA); 20 đến 50 µm (tổng quan chung). Không tìm được số riêng cho điện thoại | S7 |
| Nobel Hóa 2019 | Goodenough, Whittingham, Yoshino "for the development of lithium-ion batteries" | N1 |
| Lịch sử | Whittingham: cực dương TiS2 + liti kim loại, "just over two volts". Goodenough 1980: oxit coban "as much as four volts". Yoshino 1985: than cốc dầu mỏ làm cực âm, "first commercially viable". Ra thị trường năm 1991 | N1 |

## 4. Hiểu lầm phổ biến
- **"Pin chứa electron/điện như cái xô."** Sai. Pin trung hòa điện, năng lượng nằm ở chỗ liti đang ở cực nào (N1, S3). Pin "hết" là khi liti đã về hết cực dương, chứ electron không hề mất đi.
- **"Phải xả cạn 0% rồi mới sạc."** Sai với Li-ion. Battery University viết "The battery has no memory" (S1) và "does not need periodic full discharge cycles" (S9). Apple: "There's no need to let it discharge 100% before recharging" (A2). Hiệu ứng nhớ là chuyện của pin NiCd/NiMH (S12). Xả sâu còn làm pin mòn nhanh hơn: theo bảng BU, xả 100% mỗi lần cho khoảng 300 chu kỳ, xả 40% cho khoảng 1000 chu kỳ (NMC, tính đến khi còn 70%) (S9).
- **"Sạc qua đêm làm hỏng pin."** Phần lớn là sai. Điện thoại có mạch tự ngắt và sạc chậm lại sau 80% (A2). iPhone còn có Optimized Battery Charging: máy học thói quen của bạn và "delay charging past 80 percent", nhằm "reduce the wear on your battery" (A3). Cái có thật là để pin đầy 100% lâu ở nơi nóng thì hại pin ("the worst situation is keeping a fully charged battery at elevated temperatures", S9). Cách nói đúng: "Sạc qua đêm không làm nổ pin, nhưng nằm đầy lâu và nóng thì pin già nhanh hơn".
- **"Pin chai là do hết electron."** Sai. Pin chai là do liti bị nhốt trong lớp SEI và vật liệu điện cực bị xuống cấp (S8).

## 5. Thuật ngữ tiếng Việt
- **pin lithium-ion / pin Li-ion** (đọc "pin li-ti-um i-on" hoặc "pin Li-ion"). Báo công nghệ (tinhte, vnreview) dùng "pin lithium-ion" là chủ yếu (V1).
- **liti vs lithium:** SGK cũ và bảng tên Việt hóa dùng "liti" (V2). Chương trình mới đang chuyển sang tên IUPAC (sodium, potassium…) (V3), nhưng tôi chưa thấy văn bản nào nói riêng về lithium. Đề xuất: viết "pin lithium-ion" vì đó là tên sản phẩm quen thuộc, còn với hạt thì gọi "ion liti" hoặc "ion lithium" và giữ một cách gọi xuyên suốt video. "Ion liti" ngắn và dễ đọc hơn.
- cực âm (than chì / graphit), cực dương (oxit kim loại chứa liti, ví dụ liti coban oxit), chất điện phân, màng ngăn (separator), lá đồng / lá nhôm (bộ góp dòng), xen kẽ / cài xen (intercalation), lớp SEI ("lớp màng SEI"), chu kỳ sạc, dung lượng (mAh), điện áp (vôn).
- **Cách đọc số:** 3,7 V là "ba phẩy bảy vôn"; 4,2 V là "bốn phẩy hai vôn"; 5.000 mAh là "năm nghìn mi-li-am-pe giờ" (miền Nam: "năm ngàn"); 80% là "tám mươi phần trăm"; 500 chu kỳ là "năm trăm lần sạc đầy"; 20 µm là "hai mươi mi-crô-mét"; LiC6 là "sáu nguyên tử carbon giữ một liti"; 2019 là "năm hai nghìn không trăm mười chín".

## 6. Ẩn dụ hình ảnh
1. **Bãi đỗ xe nhiều tầng bằng than chì (TỐT):** các lớp than chì là các sàn đỗ, ion liti là xe chạy vào đỗ giữa các sàn, tối đa 1 xe cho 6 ô carbon. Ẩn dụ này đúng với intercalation và LiC6. Lưu ý: xe đỗ "giữa các tầng", không đỗ trên mái.
2. **Đẩy bóng lên dốc (TỐT nếu vẽ thêm đường vòng):** sạc là bơm bóng (ion) lên đồi than chì, dùng máy là bóng lăn xuống về oxit. Phải vẽ thêm một "bạn đồng hành" là electron đi đường vòng qua điện thoại, nếu không người xem sẽ nghĩ chính ion chạy qua điện thoại.
3. **Hai người đi hai đường (TỐT):** ion đi "đường hầm" xuyên qua màng ngăn, electron bị chặn nên phải đi "cầu vượt" qua điện thoại, rồi hai bên gặp lại ở cực dương. Màng ngăn trông như cổng soát vé chỉ cho ion qua. Ẩn dụ này rất trung thực.
4. **Ghế bập bênh ("rocking chair") (TỐT, thuật ngữ có thật trong ngành):** liti lắc qua lắc lại giữa hai cực, đúng tinh thần câu "flowing back and forth" của Nobel (N1).
- **TRÁNH:** xô/bình chứa electron, vì gợi ý pin bị "rỗng điện". TRÁNH vẽ electron chui qua màng ngăn. TRÁNH vẽ mũi tên ion chạy qua dây điện. TRÁNH "pin chai vì hết điện". TRÁNH để mũi tên ion đi cùng chiều lúc sạc và lúc xả. TRÁNH gọi than chì là "cực dương".

## Nguồn
- N1. Royal Swedish Academy of Sciences, "Press release: The Nobel Prize in Chemistry 2019" – https://www.kva.se/app/uploads/2019/10/presskeen19.pdf (cũng ở https://www.nobelprize.org/prizes/chemistry/2019/press-release/)
- A1. Apple, "About the battery and performance of iPhone 11 and later" – https://support.apple.com/en-us/106348
- A2. Apple, "Why Lithium-ion?" (Batteries) – https://www.apple.com/batteries/why-lithium-ion/
- A3. Apple, "About Charge Limit and Optimized Battery Charging on iPhone" – https://support.apple.com/en-us/108055
- S1. Battery University, "BU-204: How do Lithium Batteries Work?" – https://batteryuniversity.com/article/bu-204-how-do-lithium-batteries-work
- S2. U.S. DOE, "How Lithium-ion Batteries Work" – https://www.energy.gov/eere/articles/how-does-lithium-ion-battery-work (chỉ đọc được qua đoạn trích tìm kiếm)
- S3. LG Energy Solution, Battery Inside (charge/discharge explainer) – https://inside.lgensol.com/en/?p=48695
- S4. Battery University, "BU-205: Types of Lithium-ion" – https://batteryuniversity.com/article/types-of-lithium-ion
- S5. Samsung SDI, current collector explainer – https://news.samsungsdi.com/global/articleView?seq=272 (chỉ đọc qua đoạn trích tìm kiếm)
- S6. "Graphite intercalation compound" (LiC6, 372 mAh/g) – https://en.wikipedia.org/wiki/Graphite_intercalation_compound
- S7. NASA NTRS, battery separator review – https://ntrs.nasa.gov/api/citations/20090017842/downloads/20090017842.pdf ; "Towards separator safety of lithium-ion batteries: a review" – https://pubs.rsc.org/en/content/articlehtml/2016/y7/d3qm00951c
- S8. Peled & Menkin, "Review—SEI: Past, Present and Future", J. Electrochem. Soc. 2017 – https://www.doi.org/10.1149/2.1441707JES
- S9. Battery University, "BU-808: How to Prolong Lithium-based Batteries" – https://batteryuniversity.com/article/bu-808-how-to-prolong-lithium-based-batteries
- S10. Qnovo, "LCO, LFP, NMC: cryptic lives of the cathode" – https://qnovo.com/blogs/lco-lfp-nmc-cryptic-lives-of-the-cathode
- S11. PhoneArena, "Galaxy S25 Ultra vs iPhone 16 Pro Max specs" – https://www.phonearena.com/phones/compare/Samsung-Galaxy-S25-Ultra,Apple-iPhone-16-Pro-Max/phones/12343,12238
- S12. Battery University, "BU-807: How to Restore Nickel-based Batteries" – https://batteryuniversity.com/article/bu-807-how-to-restore-nickel-based-batteries
- V1. Tinhte, "[Infographic] Bên trong một viên pin Lithium-ion có gì?" – https://tinhte.vn/thread/infographic-ben-trong-mot-vien-pin-lithium-ion-co-gi.3755087/
- V2. "Danh pháp IUPAC hóa học" (bảng Li = Liti) – https://www.scribd.com/document/613167810/DANH-PHAP-IUPAC-HOA-HỌC
- V3. hoahoc.org, "Trao đổi vấn đề thuật ngữ và danh pháp… Na và K" – https://hoahoc.org/trao-doi-van-de-thuat-ngu-va-danh-phap-trong-hoa-hoc-cua-nguyen-to-na-va-k.html
