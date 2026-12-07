# Điều hoà "đẩy" cái nóng ra ngoài thế nào? — brief (video dài, 16:9, sketchbook, ~4:47)

**Câu hỏi trung tâm:** Điều hoà không tạo ra lạnh — vậy nó làm phòng mát bằng cách nào?
**Trả lời:** nó là một cái **bơm nhiệt**. Trong phòng, môi chất lạnh (gas) **bay hơi** ở dàn lạnh và hút nhiệt của không khí. Máy nén ở cục nóng **ép** gas cho nóng hơn trời ngoài, để nhiệt tự chảy ra ngoài ở dàn nóng; gas hoá lỏng, qua **van tiết lưu** thì lạnh buốt trở lại, quay vào phòng. Vòng kín, gas không hao. Cục nóng phả ra nhiệt của phòng + nhiệt của điện. Đặt 18 °C không mát nhanh hơn; khuyên ≥ 26 °C + quạt. Món quà: máy của Willis Carrier năm 1902 làm cho một nhà in, để khử ẩm.

**Nguồn:** `research.md` (bảng "lời đọc ↔ nhãn hình" ở §2 — nhãn trên hình phải khớp). Lời đã khóa trong `script.py` và `chN/voice/script.json`, giọng đã tạo. **Không đổi lời.**

## Thế giới hình (chung cho cả 6 chương)

- **Khung:** 1920×1080, trang sổ phác thảo (`sketchPage({ grid: 'dots' })`). Mỗi chương là **một trang**; giữ mọi thứ trong 1920×1080 và dùng camera zoom (z 1.0–1.7) vào vùng đang nói rồi lùi ra. Hình cũ vẫn còn trên trang.
- **Nhân vật chính:** `hero()` — người doodle đất nung, sống trong căn phòng. Nóng thì `sweat`, mát thì `mood: 'happy'`; nói ra ngộ nhận (bong bóng nghĩ); xoa cồn lên tay; bơm xe đạp; cầm điều khiển. r ≈ 60–90. Có mặt ở mọi chương.
- **Vật chính** (`shared/props.js`): `roomBox` (phòng cắt ngang + tường dày gạch chéo bên phải), `indoorUnit` (cục lạnh; `open` lộ dàn lạnh xanh, `blow` gió mát), `outdoorUnit` (cục nóng; quạt quay `spin`, `open` lộ dàn nóng cam + máy nén, `blow` gió nóng), `compressor` (`squeeze` ép), `coil` (dàn ống zig-zag), `pipe` (ống + chấm gas chạy, màu theo trạng thái), `valve` (ống thắt hẹp), `heatBlob` (hạt nhiệt cam), `airArrow` (gió lượn sóng: cam nóng / xanh mát), `waterDrop`, `thermo` (cam khi nóng, `cold:true` xanh), `hill` (dốc: nhiệt chảy xuống dốc), `sponge` (bọt biển thấm nhiệt / bị vắt), `remote` (điều khiển hiện "26°C"), `bolt` (điện), `drawSun`, `arrow`, `label/labelAt`, `chTag`, `breathe`.
- **Màu = nghĩa:**
  - đất nung = nhân vật chính, không gì khác;
  - **cam = NHIỆT** (hạt nhiệt, gió nóng, gas nóng, dàn nóng, nhiệt kế nóng);
  - **xanh xám = LẠNH và NƯỚC** (gas lạnh, gió mát, dàn lạnh, giọt nước);
  - vàng = chỉ Mặt Trời ngoài trời (và bút dạ quang highlight 1 từ/trang);
  - đỏ = 1 con dấu hoặc gạch chân mỗi trang (gạch chân tag chương đã tính là một);
  - còn lại chì/mực.
- **Hướng dòng gas (luôn nhất quán):** dàn lạnh (trong phòng) → ống hơi → **máy nén** (cục nóng) → **dàn nóng** → ống lỏng → **van tiết lưu** → về dàn lạnh. Gas lạnh = xanh, sau máy nén = cam, sau dàn nóng = cam nhạt (`warm`), sau van = xanh.
- **Chữ:** nhãn viết tay 44–64 px, ≤ 5 từ, cạnh vật. KHÔNG chép lời lên hình. Mỗi trang 1 highlight. `chTag()` mọi era.
- **Vùng an toàn:** chữ trong x 160–1760, y 120–960. y > 960 để trống (phụ đề). 20 s cuối của ch6: nửa phải (x > 1100) trống cho end screen.
- **Nhịp:** mỗi câu là một nhịp hình; 2–4 s có gì đó đổi; không đứng > 1,5 s (motioncheck). Gió, quạt, chấm gas chạy giúp không đơ nhưng đừng để chúng là thay đổi DUY NHẤT trong 4 s.
- **Chuyển cảnh:** nối tiếp trên cùng trang, camera một hướng mỗi câu, liên tục qua ranh giới. Khung đầu chương: trang mới. 0,5 s cuối: lùi ra thấy cả trang (không lộ mép giấy).

### Bố cục "hình mở đầu" dùng chung (ch1 h1–h4, ch5 v1, ch6 r4–r4b — callback phải nhận ra ngay)
- Phòng: `roomBox(180, 220, 1060, 860)` → tường ngoài x 1060–1100.
- Cục lạnh: `indoorUnit(600, 340, 1)`; hero tại (430, 700) r 80, ngồi/đứng dưới gió mát; nhiệt kế trong phòng `thermo(250, 820, 200, 0.35, { cold: true })` nhãn "mát".
- Ngoài trời (ban công): `outdoorUnit(1420, 600, 0.85)` thổi gió nóng sang PHẢI (`dir: 1`), có giá đỡ chì gắn vào tường; `drawSun(1640, 230, 62)`; nhiệt kế ngoài `thermo(1720, 880, 240, 0.9)` nhãn "40°C".
- Ống đôi nối cục lạnh (đầu phải ~ (860, 340)) xuyên tường tại y ≈ 360 tới nóc cục nóng (~ (1330, 460)).

## Bảng A/V theo chương

Thời gian từng câu: `chN/voice.json` (`VL(id).t0/t1`, `VW(id,'từ')`).

### Ch1 — Mở đầu (30.6 s) `ch1-hook`
| id | Lời | Hình |
|---|---|---|
| h1 | Trưa tháng sáu, ngoài trời gần bốn mươi độ. | Bắt đầu zoom vào phía ngoài trời: Mặt Trời vẽ dần, nhiệt kế ngoài dâng lên, nhãn "40°C" (highlight). Vài hạt nhiệt lơ lửng. |
| h2 | Trong phòng, chiếc điều hoà thổi ra làn gió mát rượi. | Camera trượt sang trái vào phòng: phòng vẽ dần, cục lạnh, gió xanh thổi xuống, hero mát (happy), nhiệt kế trong phòng xanh. |
| h3 | Nhưng có một sự thật lạ: chiếc máy ấy không hề tạo ra chút lạnh nào. | Lùi ra thấy cả bố cục mở đầu. Gió xanh dừng/khựng; con dấu đỏ hoặc gạch chéo "tạo ra lạnh?" cạnh cục lạnh (nhãn ngắn). Hero nhướng `?`. |
| h4 | Nó chỉ làm đúng một việc: bê cái nóng trong phòng bạn, rồi ném ra ngoài trời. | Hạt nhiệt cam trong phòng được hút vào cục lạnh, chạy theo ống qua tường, cục nóng phả gió nóng ra ngoài. Mũi tên lớn cong "trong → ngoài". |
| h5 | Hết video này, bạn sẽ biết nó bê nhiệt bằng cách nào. | Zoom vào đường ống qua tường; dấu "?" lớn trên ống, nhãn "bằng cách nào?". |
| h6 | Và cả một chi tiết bất ngờ: cỗ máy điều hoà thời đầu không được làm ra để cho người mát. | Một góc trang: phong bì/hộp quà doodle có nhãn "1902" chưa mở (bí mật), dấu "?"; cuối câu lùi ra cả trang. |

### Ch2 — Ai cũng nghĩ thế (43.8 s) `ch2-ngo-nhan`
| id | Lời | Hình |
|---|---|---|
| m1 | Nhiều người nghĩ điều hoà giống một tủ đá biết thổi gió: nó sinh ra hơi lạnh. | Hero với bong bóng nghĩ: cục lạnh vẽ như tủ đá có gió + bông tuyết. Nhãn "sinh ra lạnh?" |
| m2 | Lại có người tin gas điều hoà cứ dùng là hao, nên năm nào cũng phải nạp. | Bong bóng thứ hai: bình gas, vạch tụt dần, lịch "mỗi năm" / mũi tên nạp. |
| m3 | Nghe thì hợp lý, vì gió thổi ra lạnh thật. | Hero gật gù dưới gió xanh, tay chạm gió. |
| m4 | Nhưng thật ra, lạnh không phải là một thứ để tạo ra. Lạnh chỉ là thiếu nhiệt. | Gạch chéo đỏ hai bong bóng (1 dấu đỏ của trang). Hai ô: "nóng" đầy hạt nhiệt cam, "lạnh" chỉ còn ít hạt. Highlight "thiếu nhiệt". |
| m5 | Và nhiệt luôn tự chảy từ chỗ nóng sang chỗ lạnh, như nước chảy xuống dốc. | `hill`: đỉnh "nóng", chân "lạnh"; hạt nhiệt lăn xuống dốc. |
| m6 | Phòng thì mát, ngoài trời thì nóng. Đẩy nhiệt ra ngoài là bắt nó leo ngược lên dốc. | Dốc lật nhãn: chân "phòng mát", đỉnh "ngoài trời nóng"; hạt nhiệt phải bị đẩy lên dốc (hero đẩy, đổ mồ hôi). |
| m7 | Bằng chứng ở ngay ban công: cục nóng lúc nào cũng phả ra hơi nóng hầm hập. | Camera trượt sang cục nóng trên ban công, quạt quay, gió cam hầm hập, hero đứng cạnh nhăn mặt. |
| m8 | Cái nóng ấy, vài phút trước, còn đang ở trong phòng bạn. | Một hạt nhiệt có nét đứt nối ngược từ gió nóng về phòng (đường đi). Lùi ra cả trang. |

### Ch3 — Bay hơi thì lấy nhiệt (54.2 s) `ch3-bay-hoi`
| id | Lời | Hình |
|---|---|---|
| b1 | Bí mật đầu tiên, thật ra bạn đã biết từ lâu. | Trang mới: hero cầm lọ cồn. |
| b2 | Xoa chút cồn lên tay, bạn thấy mát lạnh ngay. | Bàn tay to: giọt cồn (nét chì nhạt, KHÔNG xanh nước — vẽ chì trong suốt) trên da; hero rùng mình vui. |
| b3 | Vì chất lỏng muốn bay hơi thì phải lấy nhiệt, và nó lấy nhiệt từ chính da bạn. | Hơi bay lên (nét chì lượn), mỗi sợi hơi mang theo một hạt nhiệt cam rời khỏi da; nhãn "bay hơi = lấy nhiệt" (highlight "lấy nhiệt"). |
| b4 | Mồ hôi làm mát cơ thể cũng theo cách đó. | Hero chạy bộ đổ mồ hôi (giọt xanh), hơi bay mang hạt nhiệt đi. |
| b5 | Điều hoà dùng một chất lỏng đặc biệt, gọi là môi chất lạnh, quen gọi là gas. | Bình/ống nghiệm chứa chất lỏng xanh; nhãn "môi chất lạnh (gas)". |
| b6 | Ở áp suất thường, nó sôi ở âm năm mươi hai độ, lạnh hơn cả ngăn đá. | Nhiệt kế xanh xuống sâu, nhãn "−52°C" cạnh, so với ngăn đá "−18°C" nhỏ hơn bên cạnh; bong bóng sôi lăn tăn. |
| b7 | Trong cục lạnh treo tường có một dàn ống đồng, gọi là dàn lạnh. | Zoom vào cục lạnh lớn, `open` → lộ dàn ống; nhãn "dàn lạnh". |
| b8 | Gas chảy vào đó, gặp hơi ấm của phòng là sôi lên, hút nhiệt khỏi không khí. | Chấm gas xanh chạy trong dàn; hạt nhiệt cam từ không khí bị hút vào ống, bong bóng sôi. |
| b9 | Quạt thổi không khí qua dàn ống, nhiệt bị hút đi, gió ra mát rượi. | Gió vào (cam nhạt) từ trên, đi qua dàn, ra dưới thành gió xanh; hero dưới gió happy. |
| b10 | Nhưng vẫn còn một vấn đề. | Re-hook: camera khựng, lùi ra; dàn lạnh giờ ĐẦY hạt nhiệt (gas ôm nhiệt, chấm chuyển cam nhạt). |
| b11 | Gas đã ôm đầy nhiệt. Làm sao ném nhiệt ấy ra ngoài trời còn nóng hơn? | Ống dẫn ra tường, bên ngoài là Mặt Trời + "40°C"; dấu "?" lớn; hạt nhiệt dừng ở tường (dốc ngược). |

### Ch4 — Bơm nhiệt lên dốc (50.6 s) `ch4-may-nen`
| id | Lời | Hình |
|---|---|---|
| n1 | Câu trả lời nằm trong cục nóng, ở một khối sắt gọi là máy nén. | Cục nóng lớn, `open` → máy nén; nhãn "máy nén". |
| n2 | Nhớ lúc bơm xe đạp không? Nén khí thật mạnh, đầu bơm nóng lên. | Hero bơm xe đạp (ống bơm chì), đầu bơm đổi cam, hạt nhiệt nhỏ. |
| n3 | Máy nén ép gas lại như thế, tới khi gas nóng hừng hực. | `compressor` squeeze nhịp nhàng; chấm gas đi vào xanh nhạt, ra CAM. |
| n4 | Giờ gas nóng hơn cả trời bốn mươi độ, nên nhiệt lại tự chảy xuống dốc, ra ngoài. | Hai nhiệt kế: gas cao hơn "40°C"; dốc nhỏ (gọi lại ch2): đỉnh "gas nóng", chân "ngoài trời"; hạt nhiệt lăn ra. |
| n5 | Quạt cục nóng thổi qua dàn ống, nhiệt bay đi, gas nguội bớt và hoá lỏng. | Dàn nóng cam, quạt quay, gió cam phả ra; chấm gas chuyển cam nhạt, nhãn "dàn nóng". |
| n6 | Rồi gas lỏng chui qua một đoạn ống rất hẹp, gọi là van tiết lưu. | `valve` lớn; nhãn "van tiết lưu" (highlight). |
| n7 | Qua chỗ hẹp, áp suất tụt mạnh, gas lạnh buốt trở lại, rồi quay vào phòng. | Chấm qua chỗ thắt: trước cam nhạt, sau XANH, giãn ra; mũi tên về phòng. |
| n8 | Giống một miếng bọt biển: trong phòng thì thấm nhiệt, ra ngoài thì bị vắt khô. | `sponge`: bên trái (phòng) thấm cam, bên phải (ngoài) bị bàn tay/hai tấm ép vắt, hạt nhiệt rơi ra. |
| n9 | Gas cứ chạy vòng như thế trong ống kín. Nó không hao, chỉ phải nạp khi bị rò. | Sơ đồ vòng kín đầy đủ: dàn lạnh → máy nén → dàn nóng → van → về; chấm chạy vòng màu đổi đúng chỗ. Nhãn "vòng kín". Lùi ra. |

### Ch5 — Lời giải (45.9 s) `ch5-loi-giai`
| id | Lời | Hình |
|---|---|---|
| v1 | Giờ thì quay lại cục nóng ngoài ban công. | Callback: bố cục mở đầu (chung), zoom vào cục nóng. |
| v2 | Nó phả ra nhiệt lấy từ phòng, cộng thêm nhiệt từ chính dòng điện chạy máy nén. | Gió nóng tách hai phần: hạt nhiệt từ phòng + hạt nhiệt từ `bolt` (điện). |
| v3 | Mỗi phần điện, máy bê ra ngoài được chừng ba, bốn phần nhiệt. | Cân/phép tính doodle: 1 tia điện → 3–4 hạt nhiệt; nhãn "1 điện → 3–4 nhiệt" (highlight). |
| v3b | Tủ lạnh nhà bạn cũng chạy đúng vòng ấy, chỉ là bê nhiệt từ trong tủ ra sau lưng tủ. | Tủ lạnh cắt ngang, dàn sau lưng cam, gió ấm phía sau. |
| v4 | Còn ống nước nhỏ giọt? Dàn lạnh rất lạnh, nên hơi ẩm đọng lại, như ngoài cốc trà đá. | Cục lạnh: ống thoát nước nhỏ giọt xanh; bên cạnh cốc trà đá đọng giọt. |
| v9 | Và chính hơi ẩm là chi tiết bất ngờ đã hứa. | Hộp quà "1902" (từ ch1) mở ra. |
| v9b | Năm một nghìn chín trăm linh hai, kỹ sư Willis Carrier chế một cỗ máy cho nhà in. | Nhà in doodle: máy in trục, tờ giấy; nhãn "1902" và "Willis Carrier". |
| v10 | Nó hút bớt hơi ẩm, để giấy khỏi co giãn, các lớp mực in khỏi lệch nhau. Làm mát cho người là chuyện về sau. | Tờ giấy phồng/co (lượn), các lớp màu lệch → thẳng hàng khi máy hút ẩm (giọt xanh rời đi); cuối câu hero đứng mát dưới gió. |

### Ch6 — Bật mấy độ thì đúng? (61.9 s) `ch6-tom-lai`
| id | Lời | Hình |
|---|---|---|
| t1 | Thế bật mười tám độ có mát nhanh hơn không? Không. | Hero bấm `remote` "18°C"; chữ "Không" — dấu đỏ (1 lần/trang). |
| t2 | Đặt bao nhiêu độ thì máy cũng chỉ bê nhiệt nhanh tới mức tối đa của nó. | Đồng hồ công suất kim chạm "max" như nhau cho 18° và 26°. |
| t3 | Đặt thấp quá chỉ làm máy chạy lâu hơn, tốn điện hơn. | Đồng hồ thời gian dài hơn, nhiều `bolt` hơn. |
| t4 | Nên người ta khuyên đặt từ hai mươi sáu độ trở lên, kèm thêm quạt. | Remote "26°C" (highlight "≥26°C"), quạt đứng cạnh hero. |
| t5 | Máy inverter còn khéo hơn. Gần tới nhiệt độ đặt, máy nén chỉ chạy chậm lại, chứ không tắt rồi bật liên tục. | Hai đồ thị nhỏ: loại thường bật/tắt răng cưa, inverter đường êm hạ dần; nhãn "inverter". |
| r1 | Tóm lại, điều hoà không tạo ra lạnh. | Trang tóm tắt: 3 ô doodle trống. |
| r2 | Trong phòng, gas bay hơi để hút nhiệt. Ngoài trời, máy nén ép gas nóng lên để xả nhiệt. | Ô 1: dàn lạnh + hạt nhiệt bị hút; ô 2: máy nén + gió nóng. |
| r3 | Cái giá phải trả là điện, và cục nóng phả ra cả hai thứ. | Ô 3: bolt + hạt nhiệt = gió nóng. |
| r4 | Lần tới, đi ngang một cục nóng ngoài ban công, hãy nhớ: | Callback: bố cục mở đầu (vẽ nhanh/đã có), zoom cục nóng. |
| r4b | luồng hơi nóng ấy vừa được bê ra từ phòng của ai đó. | Hạt nhiệt đi từ phòng qua ống ra gió nóng; hero vẫy tay. |
| r5 | Còn video sau, ta sẽ xem vì sao chiếc máy bay nặng hàng trăm tấn vẫn bay lên được. | Teaser: máy bay doodle chì bay chéo lên ở NỬA TRÁI (x < 1000), nhãn "máy bay?"; nửa phải trống cho end screen. |
