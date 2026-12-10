# Máy bay nặng hàng trăm tấn sao bay được? — brief (video dài, 16:9, sketchbook, ~4:42)

**Câu hỏi trung tâm:** một khối 575 tấn bám vào không khí bằng cách nào — và vì sao lời giải thích "đường trên dài hơn" lại sai?
**Trả lời:** động cơ chỉ đẩy máy bay tới. Đôi cánh **chếch lên một chút (góc tấn)** và hơi cong, nên hất một khối không khí khổng lồ **xuống** mỗi giây; không khí đẩy cánh **lên** (Newton 3). Cùng lúc đó **áp suất** trên cánh thấp hơn dưới cánh — hai cách nói của cùng một dòng khí (NASA: cả Bernoulli và Newton đều đúng). Lực nâng tăng theo bình phương tốc độ, nên cần đường băng dài, cánh tà, kéo mũi lên; quá ~15° thì thất tốc. Trời nóng không khí loãng → chạy đà xa hơn. Món quà: bay lộn ngược được, vì cánh vẫn chếch đúng góc để hất gió về phía mặt đất.

**Nguồn:** `research.md` (bảng §2 "lời đọc ↔ nhãn hình" — nhãn phải khớp). Lời đã khóa trong `script.py` / `chN/voice/script.json`, giọng đã tạo. **Không đổi lời.**

## Thế giới hình (chung cho cả 6 chương)

- **Khung:** 1920×1080, trang sổ phác thảo (`sketchPage({ grid: 'dots' })`). Mỗi chương là **một trang**; giữ mọi thứ trong 1920×1080 và dùng camera zoom (z 1.0–1.7) vào vùng đang nói rồi lùi ra. Hình cũ vẫn còn trên trang (trừ khi gôm có chủ đích).
- **Nhân vật chính:** "Gió" — `heroAir()` / `hero()`: một cục không khí doodle đất nung (r ≈ 50–80), có tay (`arms`) khi cần nói/chỉ, vạch gió sau lưng (`wind`, `dir`) khi đang bay. Nó cưỡi trên dòng khí qua cánh, bị hất xuống, nói ra ngộ nhận (bong bóng nghĩ), đẩy tay, ngạc nhiên `mood: 'wow'`, `puzzled`. Có mặt ở mọi chương.
- **Vật chính** (`shared/props.js`): `planeSide(x,y,s,{rot,gear,exhaust,part})` máy bay nhìn ngang mũi TRÁI · `planePt()` · `runway({y,x0,x1,slide})` · `airfoil({x,y,c,aoa})` mặt cắt cánh (mép trước TRÁI), mặc định theo `WING` (được gán lại WING.x/y/c/aoa trong sc.js) · `flowLine(h,{down,x0,x1,part})` dòng khí xanh qua cánh (uốn xuống sau mép sau) · `flowChevron(P,u)` chấm/chevron chạy theo dòng · `airZone(cx,cy,rx,ry)` vùng áp suất · `pressArrows(x,y,ang,k)` mũi tên áp suất đẩy lên bề mặt · `forceArrow(x0,y0,x1,y1,{col,w})` mũi tên lực to · `handSide(x,y,L,ang)` bàn tay nhìn ngang (đầu ngón TRÁI, ống tay phải) · `motorbike(x,y,s)` xe máy tay ga · `thoughtBubble(x,y,rx,ry,tx,ty)` · kit: `paperPlane`, `doodleBird`, `eraserTool`, `pencilTool`, `checkMark`, `sparkle`, `sweat` · chung: `label/labelAt`, `arrow`, `drawSun`, `chTag`, `breathe`, `alphaDo`, `COL`.
- **Màu = nghĩa:**
  - đất nung = Gió (nhân vật chính), không gì khác;
  - **xanh dương = KHÔNG KHÍ** (dòng khí, chevron, gió bị hất xuống, áp suất: thấp = xanh nhạt thưa, cao = xanh đậm dày);
  - **xanh lá = LỰC NÂNG** duy nhất (mũi tên lên);
  - **chì xám = trọng lượng (xuống) và lực đẩy động cơ (tới)**;
  - cam = nhiệt (chỉ ch5 v7 trời nóng);
  - vàng = Mặt Trời và bút dạ quang 1 từ/trang;
  - đỏ = 1 con dấu / gạch chéo / gạch chân mỗi trang (gạch chân tag chương đã tính là một — nên chương nào cần gạch chéo đỏ thì đó là ngoại lệ duy nhất);
  - còn lại chì/mực.
- **Hướng gió nhất quán:** không khí chạy TRÁI → PHẢI qua cánh (máy bay bay sang trái). Mép trước cánh luôn bên TRÁI.
- **Chữ:** nhãn viết tay 44–64 px, ≤ 5 từ, cạnh vật. KHÔNG chép lời lên hình. Mỗi trang 1 highlight. `chTag()` mọi era.
- **Vùng an toàn:** chữ trong x 160–1760, y 120–960 (tính theo màn hình sau camera). y > 960 để trống (phụ đề). ~10 s cuối ch6 (r7): nửa phải (x > 1100) trống cho end screen.
- **Nhịp:** mỗi câu một nhịp hình; 2–4 s có gì đó đổi; motioncheck không đứng > 1,5 s. Dòng khí chạy (chevron) giúp không đơ nhưng không được là thay đổi DUY NHẤT trong 4 s.
- **Chuyển cảnh:** nối tiếp trên cùng trang, camera một hướng mỗi câu, liên tục qua ranh giới (camera theo thời gian toàn cục). Khung đầu chương: trang mới có sẵn hình (không trắng trơn). 0,5 s cuối chương: lùi ra thấy cả trang (z = 1, không lộ mép giấy).

### Bố cục "hình mở đầu" dùng chung (ch1 h1–h3, ch5 v1–v5 biến thể đường băng, ch6 r5–r6 — callback phải nhận ra ngay)
- Bầu trời trang: đường chân trời chì mảnh y = 860 từ x 120 tới 1800, 2 đám mây chì (vòng cung) ở (380, 300) và (1500, 220).
- Máy bay hai tầng: `planeSide(860, 380, 1.0, { rot: 0.12, gear: 0 })` đang leo, đuôi phải; dòng khí xanh 3 vạch phía sau-dưới cánh (gió bị hất xuống) khi đã giải thích (ch5/ch6), ở ch1 chỉ là vạch gió chì.
- Nhãn "575 tấn" (highlight ở ch1) dưới bụng máy bay, khoảng (860, 650), cỡ 64.
- Hàng xe máy: 5 `motorbike(…, 0.8)` ở y = 840, x 300→1000, nhãn "≈ 6.000 xe máy" (ch1 h1). Ở callback có thể bỏ hàng xe máy.
- Gió (hero) r 60 tại (1350, 560) nhìn lên máy bay.
- Ch5 v1–v5 dùng cùng máy bay (cùng s 1.0) nhưng đặt trên `runway({ y: 860 })` (RUNWAY_Y = 860), bánh hạ, rồi cất cánh ra đúng tư thế hình mở đầu ở cuối v5.

## Bảng A/V theo chương
Thời gian từng câu: `chN/voice.json` (`VL(id).t0/t1`, `VW(id,'từ')`).

### Ch1 — Mở đầu (32.5 s) `ch1-hook`
| id | Lời | Hình |
|---|---|---|
| h1 | Năm trăm bảy mươi lăm tấn. Nặng ngang gần sáu nghìn chiếc xe máy. | Khung đầu đã có trang + chân trời. "575 tấn" viết to giữa trang (highlight). Hàng xe máy nối đuôi hiện dần, nhãn "≈ 6.000 xe máy". Camera zoom nhẹ vào số. |
| h2 | Đó là sức nặng tối đa của một chiếc máy bay hai tầng lúc cất cánh. | Máy bay hai tầng vẽ dần (chì → mực) phía trên; "575 tấn" trượt xuống dưới bụng nó (vị trí bố cục). Mũi tên chì "trọng lượng" chĩa xuống từ bụng. |
| h3 | Vậy mà nó rời mặt đất, bay qua cả đại dương, chẳng bám vào thứ gì ngoài không khí. | Máy bay leo (rot 0.12), mây trôi, vạch gió; hàng xe máy mờ dần; Gió (hero) xuất hiện tại (1350,560) nhìn lên, `mood:'wow'`. Lùi ra cả bố cục. |
| h4 | Còn lời giải thích quen thuộc nhất, mà nhiều người từng học, thật ra lại sai. | Camera trượt xuống góc dưới phải: trang sách giáo khoa doodle (khung chữ nhật) có mặt cắt cánh + 2 đường khí "trên dài – dưới ngắn"; con dấu/gạch chéo đỏ "SAI?" (dấu đỏ duy nhất ngoài tag). |
| h5 | Hết video này, bạn sẽ hiểu cánh máy bay thật sự làm gì với không khí. | Mặt cắt cánh lớn hơn, dòng khí xanh chạy qua, một dấu "?" lớn ở sau cánh (chỗ gió đi đâu?). Gió cưỡi lên dòng khí. |
| h6 | Và cả một chi tiết bất ngờ: máy bay hoàn toàn có thể bay lộn ngược. | Góc trang: máy bay nhỏ lộn ngược (planeSide nhỏ, xoay 180°) bay vòng, dấu "!"; hộp quà doodle "?" bên cạnh. Cuối câu lùi ra cả trang. |

### Ch2 — Ai cũng nghĩ thế (49.8 s) `ch2-ngo-nhan`
| id | Lời | Hình |
|---|---|---|
| m1 | Có người nghĩ động cơ nhấc máy bay lên. | Gió (hero) với bong bóng nghĩ: máy bay có động cơ phun xuống, mũi tên chì đẩy LÊN từ động cơ. Nhãn "động cơ nhấc?" |
| m2 | Không phải. Động cơ chỉ đẩy máy bay lao về phía trước. Lực nâng đến từ đôi cánh. | Máy bay lớn: mũi tên chì "lực đẩy" từ động cơ chĩa TỚI (trái); rồi mũi tên XANH LÁ "lực nâng" mọc lên từ cánh (lần đầu gọi tên "lực nâng" → highlight). |
| m3 | Còn cánh nâng bằng cách nào? Nhiều sách kể thế này. | Camera đẩy vào cánh; một trang sách doodle mở ra cạnh đó (khung, gáy sách). |
| m4 | Cánh cong ở trên, phẳng ở dưới, nên đường đi phía trên dài hơn. | Trong "sách": mặt cắt cánh kiểu sách (trên cong, dưới phẳng); vạch đường trên (dài) và đường dưới (ngắn) chì, nhãn "dài" / "ngắn". |
| m5 | Hai luồng khí tách nhau ở mép trước, thì phải gặp lại nhau ở mép sau. | Hai chấm khí xanh (r ≥ 18) xuất phát cùng ở mép trước, chạy đôi, gặp nhau ở mép sau (theo thuyết) — có dấu "hẹn gặp" nét đứt. |
| m6 | Phía trên đi xa hơn nên phải chạy nhanh hơn, áp suất giảm, và cánh bị hút lên. | Chấm trên chạy nhanh (vạch tốc độ), mũi tên lên nhỏ "hút lên". Gió gật gù. |
| m7 | Nghe rất gọn gàng. Nhưng có một vấn đề. | Gạch chéo đỏ lên "sách" (dấu đỏ của trang), Gió `puzzled`. |
| m8 | Chẳng có luật nào bắt hai luồng khí ấy phải gặp lại nhau. | Nét đứt "hẹn gặp" bị gôm (eraserTool), dấu "?" — hai chấm không cần chờ nhau. |
| m9 | Thổi khói qua cánh trong ống gió, khí phía trên còn tới mép sau sớm hơn hẳn. | Ống thổi gió (hộp chữ nhật trong suốt) + cánh thật (airfoil chếch); các vệt khói xanh nhạt từng "đoàn" chấm: đoàn trên vượt lên trước hẳn đoàn dưới tại mép sau. Nhãn "trên tới trước!" |
| m10 | Và một chiếc máy bay giấy, cánh phẳng lì, vẫn bay vèo vèo. | `paperPlane` lớn bay vèo qua trang (trái → phải là chiều gió, máy bay giấy bay sang TRÁI hoặc chéo), nhãn "cánh phẳng". Cuối câu lùi ra cả trang. |

### Ch3 — Cánh hất gió xuống (51.3 s) `ch3-hat-gio`
| id | Lời | Hình |
|---|---|---|
| b1 | Chắc bạn từng chìa bàn tay ra cửa sổ ô tô đang chạy. | Trang mới: khung cửa sổ ô tô doodle (bên phải), bàn tay `handSide` thò ra, gió xanh thổi từ trái sang. |
| b2 | Nghiêng mép trước lên một chút, bàn tay bị đẩy bật lên ngay. | Bàn tay nghiêng (ang tăng 0 → 0.25), nảy lên; mũi tên xanh lá nhỏ lên. |
| b3 | Vì bàn tay nghiêng đã hất luồng gió đi xuống. | Dòng khí xanh gặp tay bị bẻ xuống sau tay; Gió (hero) cưỡi dòng khí bị hất xuống. |
| b4 | Bạn đẩy gió xuống, thì gió đẩy tay bạn lên. Đó là định luật ba Niu-tơn. | Cặp mũi tên bằng nhau: xanh dương xuống (gió) / xanh lá lên (tay). Nhãn "Newton 3". |
| b5 | Cánh máy bay làm đúng việc ấy, chỉ là ở quy mô khổng lồ. | Camera trượt sang vùng mới: bàn tay "biến" thành mặt cắt cánh lớn (đặt cạnh, cùng góc). |
| b6 | Cánh luôn chếch lên một chút so với luồng gió. Góc chếch ấy gọi là góc tấn. | Mặt cắt cánh, đường dây cung nét đứt + phương gió, cung góc nhỏ; nhãn "góc tấn" (highlight). |
| b7 | Cả mặt dưới lẫn mặt trên đều bẻ luồng gió, để nó trút xuống sau cánh. | 4 `flowLine` (2 trên, 2 dưới) vẽ dần, uốn xuống sau mép sau; chevron chạy; mặt trên tô nhấn nhẹ. |
| b8 | Ngay cả máy bay nhỏ chừng một tấn cũng hất xuống vài tấn không khí mỗi giây. | Máy bay nhỏ cánh trên (vẽ đơn giản: planeSide s 0.4 được) nhãn "~1 tấn"; dưới nó cột gió xanh đổ xuống, nhãn "2,5–5 tấn/giây". |
| b9 | Máy bay càng nặng, khối gió phải hất xuống càng lớn. | Máy bay lớn cạnh đó, cột gió xuống to hơn nhiều (mũi tên xanh rộng). |
| b10 | Nhưng vẫn còn một câu đố. | Re-hook: camera khựng, lùi; Gió `puzzled`, dấu "?" to. |
| b11 | Mặt trên của cánh đâu có đẩy vào gió. Sao nó lại kéo được gió đi xuống? | Zoom vào mặt trên cánh: dòng khí trên bám theo mặt cong (nét xanh), dấu "?" ngay trên mặt trên. Cuối câu lùi ra. |

### Ch4 — Bí mật áp suất (55.3 s) `ch4-ap-suat`
| id | Lời | Hình |
|---|---|---|
| n1 | Không khí luôn đè lên mọi thứ, từ mọi phía. Sức đè ấy gọi là áp suất. | Trang mới: Gió (hero) đứng giữa, các mũi tên xanh nhỏ ép vào từ mọi phía (`pressArrows` 4 hướng). Nhãn "áp suất" (highlight). |
| n2 | Khi gió bị uốn cong theo mặt trên của cánh, áp suất ở đó tụt xuống. | Mặt cắt cánh lớn; dòng khí trên uốn theo mặt trên; vùng áp suất thấp xanh nhạt thưa trên cánh; mũi tên áp suất trên NGẮN. Nhãn "thấp". |
| n3 | Còn bên dưới, gió bị dồn lại, áp suất nhích lên. | Dưới cánh vùng xanh đậm dày, mũi tên áp suất dưới DÀI. Nhãn "cao". |
| n4 | Dưới đẩy mạnh, trên đẩy yếu. Phần chênh lệch ấy đẩy cánh lên. | Mũi tên xanh lá lớn "lực nâng" mọc từ cánh; cánh nhích lên nhẹ. |
| n5 | Hất gió xuống, hay chênh áp suất? Cả hai đều đúng, là hai mặt của cùng một dòng khí. | Hai ô nhỏ cạnh nhau: (gió hất xuống) và (áp suất thấp/cao), dấu "=" giữa, `checkMark` cả hai. |
| n6 | Cánh của chiếc máy bay hai tầng rộng hơn tám trăm mét vuông. | Camera trượt: nhìn từ trên xuống — hình chiếu bằng máy bay (thân + 2 cánh xuôi) đơn giản; cánh tô ô lưới; nhãn "845 m²". |
| n7 | Chia đều ra, mỗi mét vuông cánh chỉ phải gánh gần bảy trăm ký. | Zoom vào 1 ô vuông trên cánh; trên ô có quả tạ doodle "≈ 680 kg"; mũi tên xanh lá nhỏ đỡ dưới ô. |
| n8 | Và lực nâng tăng rất nhanh theo tốc độ: nhanh gấp đôi, lực nâng gấp bốn. | Hai hàng: đồng hồ/kim tốc độ "×1" → mũi tên xanh lá 1 đơn vị; "×2" → 4 mũi tên (hoặc mũi tên dài gấp 4). Nhãn "×2 → ×4". |
| n9 | Nhưng chếch cánh quá dốc, chừng mười lăm độ, gió sẽ bứt khỏi mặt trên. | Mặt cắt cánh xoay dần lên ~15° (cung góc "~15°"); dòng khí trên tách khỏi mặt, cuộn xoáy rối (nét chì xoắn) sau cánh. |
| n10 | Lực nâng sụt hẳn. Phi công gọi đó là thất tốc. | Mũi tên xanh lá co lại; Gió hoảng (`wow`); nhãn "thất tốc". Cuối câu lùi ra. |

### Ch5 — Lời giải (59.1 s) `ch5-loi-giai`
| id | Lời | Hình |
|---|---|---|
| v1 | Giờ quay lại chiếc máy bay năm trăm bảy mươi lăm tấn trên đường băng. | Callback biến thể: cùng máy bay s 1.0 đứng trên `runway({y:860})`, nhãn "575 tấn" dưới bụng. |
| v2 | Động cơ đẩy nó lao đi, nhanh dần, nhanh dần. | Exhaust, vạch đường băng trượt nhanh dần, mũi tên chì "lực đẩy" tới. |
| v3 | Cánh tà ở mép sau thò ra, cho cánh cong hơn, rộng hơn, để nâng tốt khi còn chậm. | Ô phóng to (vòng tròn lúp hoặc zoom camera) mặt cắt cánh: cánh tà trượt ra ở mép sau, cánh cong hơn; nhãn "cánh tà". |
| v4 | Tới gần ba trăm ki-lô-mét một giờ, phi công kéo mũi lên, góc tấn tăng. | Nhãn "gần 300 km/h" (highlight); máy bay ngóc mũi (rot 0 → 0.12). |
| v5 | Cánh hất gió xuống mạnh hơn, lực nâng vượt sức nặng, và bánh xe rời mặt đất. | Gió xanh hất xuống sau cánh; mũi tên xanh lá dài hơn mũi tên chì trọng lượng; bánh rời đất, khe hở giữa bánh và đường băng; cất cánh ra đúng tư thế hình mở đầu. |
| v6 | Vì thế máy bay lớn cần đường băng dài. Đường băng dài nhất ở Tân Sơn Nhất dài gần bốn ki-lô-mét. | Camera lùi: đường băng dài, thước đo nét chì có nhãn "≈ 3.800 m" và "Tân Sơn Nhất". |
| v7 | Trời càng nóng, không khí càng loãng, máy bay càng phải chạy xa mới đủ lực nâng. | Mặt Trời (vàng) + gợn nóng cam trên đường băng; các chấm khí xanh thưa ra; vạch chạy đà dài thêm (mũi tên chì kéo dài). |
| v8 | Còn chi tiết bất ngờ đã hứa: máy bay bay lộn ngược được. | Hộp quà từ ch1 mở ra (hoặc trang mới): máy bay nhào lộn nhỏ. |
| v9 | Máy bay nhào lộn lật úp, phi công chỉ cần ngóc mũi lên, cho cánh chếch đúng góc. | Máy bay lộn ngược (planeSide lật dọc, sy = −1), mặt cắt cánh đối xứng lộn ngược cạnh đó, chếch góc tấn. |
| v10 | Cánh vẫn hất gió về phía mặt đất, nên vẫn được nâng lên. Thuyết hai luồng khí gặp nhau chịu thua. | Dòng khí xanh vẫn bị hất XUỐNG (về phía mặt đất), mũi tên xanh lá LÊN; góc trang: "sách" thuyết cũ có dấu gạch đỏ (dấu đỏ của trang). Cuối câu lùi ra. |

### Ch6 — Tóm lại (34.3 s) `ch6-tom-lai`
| id | Lời | Hình |
|---|---|---|
| r1 | Tóm lại, máy bay không được động cơ nhấc lên. | Trang tóm tắt: 3 ô doodle (khung chì) trống; ô 1 hiện: động cơ + mũi tên chì tới (không lên). |
| r2 | Đôi cánh chếch lên, hất những khối không khí khổng lồ xuống dưới. | Ô 2: mặt cắt cánh + dòng khí xanh trút xuống. |
| r3 | Vì thế áp suất dưới cánh cao hơn trên cánh, và cánh được đẩy lên. | Ô 3: thấp/cao + mũi tên xanh lá lên (highlight "lực nâng" hoặc "áp suất"). |
| r4 | Đủ nhanh, đủ rộng, đúng góc, là nâng được cả trăm tấn. | Ba nhãn nhỏ dưới ô: "nhanh", "rộng", "đúng góc" có `checkMark`. |
| r5 | Lần tới ngồi cạnh cửa sổ máy bay, hãy ngắm đôi cánh. | Callback: bố cục mở đầu (máy bay leo trên chân trời, mây), zoom vào cánh; một ô cửa sổ, Gió nhìn ra. |
| r6 | Mỗi giây, nó đang hất xuống hàng tấn không khí, để giữ bạn lơ lửng trên trời. | Dòng khí xanh trút xuống sau cánh máy bay (giờ đã hiểu); mũi tên xanh lá lên. Gió vẫy tay. |
| r7 | Video sau: vì sao bầu trời màu xanh, mà hoàng hôn lại đỏ rực? | Teaser NỬA TRÁI (x < 1000): Mặt Trời (vàng) lặn trên chân trời, nửa trời xanh nhạt / nửa cam đỏ (tô nhẹ), nhãn "trời xanh? hoàng hôn đỏ?". Nửa phải TRỐNG (giấy) cho end screen; lùi ra z = 1. |
