# Kiểm tra lời đọc – cánh máy bay

OK = đúng. **SỬA** = sai hoặc dễ hiểu lầm, nên thay. *HAY HƠN* = bản nháp chấp nhận được, câu thay chính xác hơn, tuỳ chọn.
Ba câu đề nghị dưới đây (wing2, roll, rudder) đã được nhận vào `voice/script.json`; lời đã duyệt và đã thu. Bảng giữ nguyên kết luận về bản nháp. Mã nguồn [..] ở cuối bảng.

| câu | kết luận | lý do | câu đề nghị |
|---|---|---|---|
| hook1 | OK | Cỡ máy bay đang dựng: rỗng 41,4 t, cất cánh tối đa 79,0 t [BOE]; 70 t là một lần cất cánh bình thường. Trên hình ghi "≈ 70 tấn". Lực đẩy gần như dọc thân máy bay. | – |
| hook2 | OK | Trên không không có lực bám của bánh xe; hướng bay đổi nhờ lực khí động [PHAK5]. | – |
| hand | OK | Tấm phẳng nghiêng vẫn bẻ được luồng khí và sinh lực nâng [NASA1]. Bàn tay cũng bị đẩy lùi, câu không nói ngược lại. | – |
| wing1 | OK | "Lực nâng sinh ra khi luồng khí bị bẻ hướng" [NASA2]. Bản nháp không có ngộ nhận "hai dòng khí phải gặp nhau ở mép sau"; hình cũng phải tránh: khí phía trên tới mép sau TRƯỚC khí phía dưới [NASA1]. | – |
| wing2 | *HAY HƠN* | Số đúng: 70.000 kg ÷ 124,6 m² = 562 kg/m² [ELS], tức hơn nửa tấn. Nhưng "cùng lúc đó" làm người nghe tưởng chênh áp suất là nguyên nhân thứ hai cộng thêm. Chênh áp và "đẩy khí xuống" là hai cách nói về cùng một lực [NASA2]. | Lực đẩy ấy đến từ áp suất: không khí phía trên cánh ép yếu hơn không khí phía dưới. Nhờ vậy, mỗi mét vuông cánh đỡ được hơn nửa tấn. |
| flap | OK | Cánh tà chạy ra sau làm tăng diện tích, chúc xuống làm tăng độ cong, lực nâng tăng; lúc cất cánh chỉ dùng nấc vừa phải [NASA3]. Cánh tà được thả trước khi chạy đà. | – |
| parts | OK | Cánh lái liệng ở mép sau cánh, cánh lái độ cao và cánh lái hướng ở mép sau đuôi [PHAK6]. | – |
| up | OK | Kéo cần về phía mình → mép sau cánh lái độ cao vểnh lên → lực ở đuôi hướng xuống → mũi ngóc lên [PHAK6]. Lực nâng chỉ lớn hơn trong lúc bắt đầu lên; khi leo đều, chính lực đẩy dư của động cơ giữ máy bay leo [PHAK5]. Câu nháp có đủ cả hai ý. | – |
| down | OK | Giảm công suất khi bắt đầu hạ thấp; góc tấn giảm trong chốc lát rồi máy bay hạ đều [PHAK5, AFH3]. Mũi chỉ chúc rất ít, không lao xuống; trên hình mũi chúc 3° dưới chân trời, quỹ đạo −6°. | – |
| roll | *HAY HƠN* | Chiều đúng cả: xoay trái → tấm trái vểnh lên, tấm phải cụp xuống → nghiêng trái [PHAK6, NASA4]. Nhưng tấm này nằm GẦN đầu cánh (10,6–14,1 m trên nửa sải 17,2 m [WOL]), không ở tận đầu cánh. | Còn muốn rẽ trái, phi công xoay cần lái sang trái. Tấm gần đầu cánh trái vểnh lên, tấm gần đầu cánh phải cụp xuống. Cánh trái bị hạ thấp, cánh phải được nâng cao, và cả chiếc máy bay nghiêng sang trái. |
| turn | OK | Thành phần ngang của lực nâng làm máy bay rẽ, không phải cánh lái hướng [AFH3, NASA5]. | – |
| rudder | **SỬA** | Hai ý đầu đúng: cánh lái hướng xoay mũi và chống hiện tượng mũi lệch ngược khi vào vòng [AFH3]. Ý cuối dễ hiểu lầm: khi bay bằng có gió ngang, phi công để mũi chếch về phía gió, không cần giữ cánh lái hướng. Nó cần trên đường băng: giữ mũi thẳng khi chạy đà và xoay mũi thẳng theo đường băng ngay trước lúc chạm đất [AFH9]. Thêm nữa, tấm này lái bằng bàn đạp chân, không phải bằng cần lái. | Vậy tấm đứng ở đuôi để làm gì? Phi công đạp bàn đạp để nó xoay mũi máy bay sang trái hoặc sang phải, giúp cho vòng rẽ được êm, và giữ mũi máy bay thẳng theo đường băng khi có gió thổi ngang. |
| fly | OK | Đúng thứ tự: thả cánh tà, chạy đà, ngóc mũi, rời đất. Lời không nói cánh tà thu vào; hình cho thu lại trước khi vào vòng, như thật. | – |
| end | OK | Tóm tắt đúng. | – |

**"Kéo cần lái / xoay cần lái":** hợp với máy bay đang dựng. Mẫu dựng theo cỡ 737-800, loại này có cần lái kiểu vô lăng: kéo, đẩy cả trụ và xoay vành [PHAK6 tả loại này; NTSB tả trên 737]. Loại máy bay dùng cần nhỏ bên hông thì nghiêng cần chứ không xoay, nên phim không nói "mọi máy bay".

**Hình phải đúng thêm (lời không nói):** khi máy bay đã nghiêng đủ, phi công trả cần lái về giữa, máy bay vẫn giữ độ nghiêng và tiếp tục rẽ [AFH3, vòng rẽ vừa]. Nếu cần lái vẫn xoay trái suốt vòng thì sai.

Nguồn
- [BOE] https://www.boeing.com/content/dam/boeing/v2/airports/acaps/737NG_REV_C.pdf mục 2.1.3, 2.2.6, 2.3.2
- [ELS] https://booksite.elsevier.com/9780340741528/appendices/data-a/table-2/table.htm (cột 737-800)
- [WOL] https://reference.wolfram.com/system-modeler/libraries/Aircraft/Aircraft.Physical.FixedWing.Boeing737800.html (mô hình tính toán, không phải số của hãng)
- [NASA1] https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/foilw1/
- [NASA2] https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/bernoulli-and-newton/
- [NASA3] https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/flaps-and-slats/
- [NASA4] https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ailerons/
- [NASA5] https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/banking-turns/
- [PHAK5] https://www.faa.gov/sites/faa.gov/files/07_phak_ch5_0.pdf (Forces in Turns, Climbs, Descents)
- [PHAK6] https://www.faa.gov/sites/faa.gov/files/08_phak_ch6.pdf (Ailerons, Elevator, Flaps)
- [AFH3] https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/04_afh_ch3.pdf
- [AFH9] https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/airplane_handbook/10_afh_ch9.pdf (Crosswind Approach and Landing)
- [NTSB] https://www.ntsb.gov/investigations/AccidentReports/Reports/AAR9901.pdf (737-300)
