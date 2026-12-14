# Vì sao bầu trời xanh mà hoàng hôn lại đỏ? — brief (video dài, 16:9, sketchbook, ~4:52)

**Câu hỏi trung tâm:** nắng gần như trắng, sao trời xanh; cùng Mặt Trời ấy, sao hoàng hôn đỏ; trên Mặt Trăng trời đen.
**Trả lời (một ý duy nhất):** ánh nắng trắng = mọi màu trộn lại; phân tử khí (nhỏ hơn bước sóng > 1.000 lần) **tán xạ** ánh sáng ra mọi hướng, sóng càng ngắn càng mạnh (lam ≈ 6× đỏ, Rây-li 1871) → ánh lam từ khắp trời tới mắt. Không tím: nắng ít tím + mắt kém nhạy tím. Mây trắng: giọt nước to, hất mọi màu như nhau. Mặt Trăng gần như không có khí → trời đen. Hoàng hôn: nắng đi xiên qua lớp khí dày ≈ 40× → lam (rồi lục, vàng) bị hất hết dọc đường, còn cam/đỏ. Ánh lam bị hất đi tô xanh trời cho nơi khác. Món quà: hoàng hôn Sao Hỏa màu xanh lam (bụi mịn đẩy lam về phía trước).

**Nguồn:** `research.md` (§2 cách đọc số ↔ nhãn — nhãn phải khớp). Lời đã khóa (`script.py`, `chN/voice/script.json`), giọng đã tạo. **Không đổi lời.**

## Thế giới hình (chung cho cả 6 chương)
- **Khung:** 1920×1080, trang sổ phác thảo `sketchPage({ grid: 'dots' })`. Mỗi chương là **một trang**; giữ mọi thứ trong 1920×1080 và dùng camera zoom (z 1.0–1.7) vào vùng đang nói rồi lùi ra. Hình cũ còn trên trang trừ khi gôm/mờ có chủ đích.
- **Nhân vật chính:** "Bé" — `hero()` / `heroFeet()` / `heroOpen()`: người doodle đất nung (r 60–80, có chân), người ngắm trời. Có tay (`arms: [angL, angR]`) khi chỉ/ngạc nhiên; `mood: 'wow' | 'puzzled' | 'happy'`; `look: [lx, ly]`. Có mặt ở mọi chương; có thể nói ngộ nhận qua bong bóng nghĩ (tự vẽ bằng `loopPts` + `gline`).
- **Vật chính** (`shared/props.js`): `skyScene({sky:'blue'|'sunset'|'black'|'mars'|'paper', skyPart, part, sea})` khung trời + dải biển + doi cát (OPEN) · `heroOpen()` · `drawSun(x,y,r,{col,clipY,part,rays})` · `sunRay(a,b,{col,part,w,head})` tia nắng (trắng = mực + quầng vàng; màu = vệt màu) · `wavePts/waveLine(x0,x1,y,lam,amp,col,{phase,part,ang})` · `molecule(x,y,r,{rot,shake,part})` · `scatterBurst(x,y,{n≤8,r0,len,col,part,skip})` · `prism(x,y,s)` · `spectrumFan(p,a0,a1,L,{only})` · `eyeDoodle(x,y,s,{col,dir})` · `cloud(x,y,r)` · `blob(x,y,r)` (bụi, giọt nước) · `earthAtmo()` + `earthPt(ang,h)` (gán `EARTH.cx/cy/R/H` trước) · chung: `label/labelAt`, `arrow`, `chTag`, `breathe`, `alphaDo`, `COL`, `SPEC`, `SPEC_NAME`, `OPEN`.
- **Màu = nghĩa:** đất nung = Bé; **vàng = Mặt Trời và ánh nắng trắng** (+ 1 highlight/trang); **xanh lam = ánh lam / sóng lam / trời xanh / mũi tên tán xạ lam**; **đỏ & cam = ánh đỏ/cam, sóng đỏ, trời hoàng hôn, Mặt Trời thấp**; tím chỉ cho ánh tím; lục chỉ trong dải màu; chì = phân tử, bụi, giọt nước, Trái Đất; `COL.night` chỉ trời Mặt Trăng; `COL.dust` chỉ trời Sao Hỏa; đỏ marker (SK.red) 1 dấu/trang (gạch chân tag đã tính — gạch chéo ngộ nhận là ngoại lệ được phép).
- **Hướng nhất quán:** nắng đến từ PHẢI-TRÊN (Mặt Trời bên phải), mắt/Bé bên TRÁI-DƯỚI. Trong sơ đồ sóng: sóng chạy TRÁI → PHẢI.
- **Chữ:** nhãn viết tay 44–64 px, ≤ 5 từ, cạnh vật. KHÔNG chép lời. 1 highlight mỗi trang. `chTag()` mọi era.
- **Vùng an toàn:** chữ trong x 160–1760, y 120–960 (toạ độ MÀN HÌNH sau camera). y > 960 trống. ~10 s cuối ch6 (r7): nửa phải (x > 1100) trống cho end screen.
- **Nhịp:** mỗi câu một nhịp hình; 2–4 s có gì đổi; motioncheck không đứng > 1,5 s. Không lấm tấm: ≤ 10–12 vật nhỏ, phân tử r ≥ 22, ≤ 8 mũi tên tán xạ mỗi chùm.
- **Chuyển cảnh:** nối tiếp trên cùng trang, camera một hướng mỗi câu, liên tục qua ranh giới (camera theo thời gian toàn cục). Khung đầu chương có sẵn hình. 0,5 s cuối chương: lùi ra z = 1.

### Bố cục "hình mở đầu" dùng chung (ch1 h1–h2, ch5 v5–v7, ch6 r4–r6) — callback phải nhận ra ngay
- `skyScene({ sky })` đúng toạ độ OPEN (khung trời x 120–1800, y 110–800, biển 800–940, doi cát bên trái), `heroOpen()` (Bé đứng ở (470, chân y 774)) nhìn lên phải.
- Trưa: `drawSun(...OPEN.sunDay)` (1400, 300, r 85), trời xanh. Hoàng hôn: `drawSun(1400, 800, 95, { col: COL.orange, clipY: 800 })` (hoặc đỏ `COL.red`), `sky: 'sunset'`, dải lấp lánh cam trên biển dưới Mặt Trời (≤ 6 nét).
- Mặt Trăng (ch1 h3, ch4 n6): cùng khung, `sky: 'black'`, `sea: false` (đất xám, miệng hố), Mặt Trời trắng-vàng chói vẫn ở (1400, 300); Bé đội mũ phi hành gia (một vòng tròn mực quanh đầu) là đủ.

## Bảng A/V theo chương
Thời gian từng câu: `chN/voice.json` (`VL(id).t0/t1`, `VW(id,'từ')`).

### Ch1 — Mở đầu (37.2 s) `ch1-hook`
| id | Lời | Hình |
|---|---|---|
| h1 | Ánh nắng Mặt Trời gần như màu trắng. Vậy mà bầu trời lại xanh. | Khung đầu: trang + khung trời trống (paper) + Mặt Trời trưa + Bé. Tia nắng trắng (sunRay) từ Mặt Trời về phía Bé, nhãn "trắng?" cạnh tia. Trên "xanh": trời tô xanh dần (skyPart 0→1), highlight "xanh" (nhãn). |
| h2 | Lúc hoàng hôn, vẫn Mặt Trời ấy, vẫn bầu trời ấy, lại đỏ rực như lửa. | Cùng trang: Mặt Trời trượt xuống chân trời (1400,300 → 1400,800), đổi vàng → cam → đỏ; trời chuyển sang sunset (xanh mờ đi, cam lên). Bé quay theo, `mood:'wow'`. |
| h3 | Còn trên Mặt Trăng, giữa ban ngày nắng chói, bầu trời đen kịt. | Lật nhanh nửa trang/gạt sang: cùng khung nhưng `sky:'black'`, `sea:false`, Mặt Trời trưa chói lại ở trên; Bé có mũ phi hành gia; nhãn "Mặt Trăng". Trái Đất nhỏ xanh treo trên trời đen (một vòng tròn xanh nhỏ). |
| h4 | Vậy màu xanh của trời từ đâu ra? Và vì sao chiều tối nó lại đổi màu? | Camera lùi ra: 3 ô nhỏ cạnh nhau (thumbnail vẽ lại 3 trạng thái: xanh / đỏ / đen) dưới dạng 3 tấm thẻ dán băng dính; dấu "?" to giữa trang trên "đâu ra", "?" thứ hai trên "đổi màu". |
| h5 | Hết video này, bạn sẽ trả lời được cả hai câu, chỉ bằng một ý duy nhất. | Hai "?" nối bằng hai mũi tên chì về một bóng đèn/một chấm sáng "1 ý" (nhãn "1 ý" highlight). Bé gật. |
| h6 | Và có một nơi mà hoàng hôn lại màu xanh. Chuyện đó để dành cho cuối video. | Góc trang: hộp quà doodle; nắp hé ra thấy một Mặt Trời nhỏ với quầng XANH LAM trên nền nâu bụi (đừng ghi "Sao Hỏa" — giữ bí mật), dấu "?" ; nắp đóng lại khi "để dành". Cuối: lùi ra cả trang. |

### Ch2 — Ai cũng nghĩ thế (44.9 s) `ch2-ngo-nhan`
| id | Lời | Hình |
|---|---|---|
| m1 | Nhiều người nghĩ, trời xanh là vì nó phản chiếu màu xanh của biển. | Bé + bong bóng nghĩ: biển xanh, mũi tên cong từ biển ngược lên trời, nhãn "phản chiếu biển?" |
| m2 | Nghe cũng hợp lý. Đứng trên bãi biển, trời xanh, biển cũng xanh. | Bãi biển doodle (dải cát, sóng biển xanh, trời xanh trên). Bé đứng gật gù; nhãn nhỏ "xanh = xanh". |
| m3 | Nhưng giữa sa mạc, cách biển cả nghìn cây số, trời vẫn xanh y như thế. | Camera trượt sang phải: sa mạc (đồi cát chì, xương rồng), trời vẫn tô xanh; nhãn "cách biển ~1.000 km"; dấu gạch chéo ĐỎ lên bong bóng "phản chiếu biển?" (dấu đỏ của trang). |
| m4 | Thật ra là ngược lại: mặt biển xanh một phần vì nó phản chiếu bầu trời. | Quay về bãi biển: mũi tên đổi chiều (từ trời xuống mặt biển), nhãn "ngược lại!". |
| m5 | Có người lại bảo, trời xanh là do hơi nước và bụi trong không khí. | Bong bóng nghĩ thứ hai: vài hạt bụi (blob, ≤ 8, r ≥ 16) + giọt nước, nhãn "bụi? hơi nước?". |
| m6 | Nhưng ngày càng nhiều bụi, trời càng đục và trắng, chứ đâu có xanh hơn. | Khung trời nhỏ: thêm bụi → trời nhạt dần sang xám trắng đục (gfill trắng/xám đè lên xanh); nhãn "càng bụi → càng trắng". |
| m7 | Thủ phạm thật sự nhỏ hơn hạt bụi rất nhiều, và có mặt ở khắp nơi. | Kính lúp doodle quét ngang; bụi to trong lúp, Bé `puzzled`; dấu "?" nhỏ. |
| m8 | Đó chính là không khí. Những phân tử khí mà bạn đang hít thở. | Trong kính lúp hiện 3–4 phân tử khí (molecule, r ≥ 26) rung nhẹ, nhãn "ni-tơ", "ô-xi" (highlight "không khí"). Bé hít vào (bụng phồng). Cuối: lùi ra. |

### Ch3 — Ánh sáng bị hất văng (67.7 s) `ch3-tan-xa`
| id | Lời | Hình |
|---|---|---|
| b1 | Bắt đầu với ánh nắng. Chiếu nó qua một lăng kính, ta được cả dải cầu vồng. | Trang mới: Mặt Trời nhỏ góc trái trên, tia trắng vào lăng kính (prism), dải 6 màu (spectrumFan) xòe ra bên phải trên "cầu vồng". |
| b2 | Ánh sáng trắng thật ra là mọi màu trộn lại với nhau. | Nhãn "trắng = mọi màu"; 6 tia màu chụm ngược lại thành tia trắng (vẽ phép cộng nhỏ: 6 vạch màu → "+" → vạch vàng-trắng). |
| b3 | Mỗi màu là một làn sóng. Đỏ có sóng dài, xanh lam có sóng ngắn hơn. | Camera xuống: sóng đỏ (lam bước sóng dài ~280 px) và sóng lam (~180 px) chạy trái→phải (phase theo TT); ngoặc đo 1 bước sóng mỗi cái, nhãn "~700 nm" / "~450 nm". |
| b4 | Những con sóng ấy tí hon, nhỏ hơn sợi tóc cả trăm lần. | Một sợi tóc doodle khổng lồ (dải chì dày) cạnh sóng; nhãn "sợi tóc ~70 µm", "> 100×". |
| b5 | Nhưng phân tử khí còn tí hon hơn nữa, nhỏ hơn bước sóng hơn một nghìn lần. | Phóng to vào một bước sóng lam: phân tử khí là chấm nhỏ trên đó (molecule r 22); nhãn "> 1.000×". |
| b6 | Khi sóng ánh sáng đi qua, phân tử khí rung lên, rồi tỏa ánh sáng ra tứ phía. | Một phân tử LỚN giữa trang (r ~50); sóng lam đi tới, phân tử rung (shake), rồi scatterBurst lam (8 mũi tên). Bé đứng cạnh `wow`. |
| b7 | Ánh sáng bị hất văng ra mọi hướng như thế, gọi là tán xạ. | Nhãn thuật ngữ "tán xạ" (highlight dạ quang — từ duy nhất của trang). Chùm mũi tên nhấp nhô. |
| b8 | Và sóng càng ngắn thì càng dễ bị tán xạ. | Hai phân tử song song: trên nhận sóng lam → chùm 8 mũi tên lam đậm; dưới nhận sóng đỏ → đi thẳng qua, chỉ 2 mũi tên đỏ mảnh. |
| b9 | Xanh lam bị hất văng mạnh hơn màu đỏ gần sáu lần. | Thẻ so sánh: cột lam cao ×6, cột đỏ ×1; nhãn "≈ 6×". |
| b10 | Nhà vật lý Anh Rây-li tính ra điều này từ năm một nghìn tám trăm bảy mươi mốt. | Khung chân dung doodle (người có râu, mực) dán băng dính, nhãn "Rayleigh · 1871". Không viết công thức. |
| b11 | Nên nhìn về phía nào, ánh xanh cũng từ khắp trời dội vào mắt bạn. | Vòm trời lớn (nửa elip) trên Bé; 6–7 phân tử rải trên vòm, mỗi cái gửi 1 mũi tên lam về mắt Bé; vòm tô xanh dần. |
| b12 | Đó là lý do bầu trời xanh. Nhưng vẫn còn một câu đố. | Lùi ra thấy cả trang; Bé `happy` rồi `puzzled`. |
| b13 | Màu tím có sóng còn ngắn hơn màu lam. Vậy sao trời không tím? | Sóng tím (ngắn hơn lam) vẽ thêm dưới sóng lam; vòm trời có dấu "?" tím; nhãn "tím?". |

### Ch4 — Tím, mây và Mặt Trăng (44.0 s) `ch4-tim-may`
| id | Lời | Hình |
|---|---|---|
| n1 | Lý do thứ nhất: trong ánh nắng, màu tím vốn đã ít hơn màu lam. | Thẻ "1": biểu đồ cột phổ nắng (6 cột màu, cột tím thấp nhất, lục–lam cao); nhãn "ít tím". |
| n2 | Lý do thứ hai: mắt người kém nhạy với màu tím, mà nhạy hơn nhiều với lam và lục. | Thẻ "2": eyeDoodle lớn + đường cong độ nhạy (đỉnh ở lục, tụt ở tím); nhãn "mắt kém nhạy tím". |
| n3 | Trộn tất cả lại, não ta thấy một màu xanh da trời nhạt. | Hai thẻ trượt vào một "=": mẫu màu xanh da trời nhạt (COL.blueL) lớn, highlight "xanh da trời". |
| n4 | Còn mây thì sao? Giọt nước trong mây to hơn phân tử khí hàng chục nghìn lần. | Camera sang phải: đám mây lớn (cloud); kính lúp: một giọt nước to (blob r ~90) cạnh một phân tử bé tí; nhãn "giọt mây 10–20 µm" và "≈ chục nghìn ×". |
| n5 | Hạt to như thế hất mọi màu đi gần như nhau, nên mây có màu trắng. | Tia trắng vào giọt → tỏa ra 6 tia đủ màu (đỏ…tím) ngang nhau; mây sáng trắng; nhãn "mọi màu → trắng". |
| n6 | Mặt Trăng gần như không có không khí. Chẳng có gì hất ánh sáng vào mắt, nên trời đen. | Camera sang: khung Mặt Trăng (như ch1 h3, có thể nhỏ hơn): trời đen, Mặt Trời chói; tia nắng đi thẳng xuống đất, không mũi tên lam nào bật ra; Bé mũ phi hành gia nhìn lên. |
| n7 | Vậy bầu trời chính là ánh nắng bị không khí hất lệch đường. Còn hoàng hôn thì sao? | Lùi ra cả trang; một tia nắng gãy khúc khi gặp phân tử (nhãn "lệch đường"); góc phải hiện Mặt Trời cam nửa chìm với "?" cho câu cuối. |

### Ch5 — Lời giải (58.0 s) `ch5-hoang-hon`
| id | Lời | Hình |
|---|---|---|
| v1 | Giữa trưa, nắng chiếu gần như thẳng đứng, xuyên qua lớp không khí mỏng nhất. | Trang lớn: earthAtmo (cung Trái Đất + vỏ khí xanh nhạt). Bé nhỏ đứng trên đỉnh cung; tia nắng vàng thẳng đứng từ trên xuống qua vỏ khí — đoạn trong vỏ khí ngắn, đánh dấu ngoặc "ngắn". |
| v2 | Lúc hoàng hôn, nắng phải đi xiên, qua lớp khí dày gấp gần bốn mươi lần. | Tia thứ hai đi gần như nằm ngang từ phải, lướt qua vỏ khí một quãng rất dài tới Bé; ngoặc "dài", nhãn "≈ 40×" (highlight). |
| v3 | Trên quãng đường dài ấy, màu lam bị hất văng ra dần dần. | Dọc tia dài: các mũi tên lam bật ra ngoài từng cái một (≤ 6); tia đổi màu dần từ trắng-vàng → vàng. |
| v4 | Rồi tới màu lục, màu vàng. Chỉ còn cam và đỏ, sóng dài, đi thẳng tới mắt bạn. | Thêm vài mũi tên lục, vàng bật ra; đoạn cuối tia thành cam → đỏ khi chạm mắt Bé; nhãn "còn cam, đỏ". |
| v5 | Mặt Trời sát chân trời vì thế ngả vàng, rồi cam, rồi đỏ như một quả cầu lửa. | Chuyển về hình mở đầu (OPEN): trời sunset, Mặt Trời trượt xuống chân trời đổi vàng → cam → đỏ; dải lấp lánh trên biển; Bé ngắm. KHOẢNH KHẮC ĐẸP. |
| v6 | Ánh xanh bị hất đi ấy không hề mất. | Mũi tên lam từ trời hoàng hôn bay sang trái (ra ngoài khung trời) |
| v7 | Nó đang tô xanh bầu trời cho những nơi khác, nơi trời còn sáng. | Camera lùi/ trượt: quả địa cầu nhỏ có đường ranh ngày–đêm; Bé ở rìa (hoàng hôn), mũi tên lam bay sang vùng còn sáng tô xanh trời ở đó; nhãn "nơi còn chiều". |
| v8 | Những ngày có khói hay bụi mịn lơ lửng trên cao, hoàng hôn có thể đỏ rực hơn hẳn. | Lớp bụi mỏng (≤ 8 blob nhỏ) trên cao trong khung hoàng hôn; trời đỏ đậm hơn; nhãn "bụi mịn → đỏ rực". |
| v9 | Còn món quà đã hứa: trên Sao Hỏa, hoàng hôn lại màu xanh lam. | Hộp quà (từ ch1) mở ra: khung Sao Hỏa — `sky:'mars'`, đất đỏ nâu, Mặt Trời nhỏ trắng sát chân trời với quầng XANH LAM; nhãn "Sao Hỏa" (highlight). Bé mũ phi hành gia `wow`. |
| v10 | Bụi mịn ở đó đẩy ánh lam đi thẳng về phía trước, nên quanh Mặt Trời lặn ửng xanh. | Phóng vào một hạt bụi (blob màu dust): tia trắng tới, ánh lam đi tiếp thẳng về phía trước (chùm hẹp về phía Bé), màu khác tỏa rộng; nhãn "lam đi thẳng". Cuối: lùi ra. |

### Ch6 — Tóm lại (40.6 s) `ch6-tom-lai`
| id | Lời | Hình |
|---|---|---|
| r1 | Tóm lại, ánh nắng trắng là mọi màu trộn lại. | Ô 1 (trái): lăng kính nhỏ + dải màu. Ba ô tóm tắt dán băng dính ngang trang, thấy đủ 3 ô (x 200–1720). |
| r2 | Phân tử khí tí hon hất sóng ngắn, màu lam, văng ra khắp trời. | Ô 2 (giữa): phân tử + chùm mũi tên lam. |
| r3 | Lúc hoàng hôn, nắng đi đường dài, lam bị hất gần hết, chỉ còn cam và đỏ. | Ô 3 (phải): tia dài qua vỏ khí, cuối tia đỏ. |
| r4 | Cùng một bầu trời ấy, chỉ khác quãng đường ánh sáng phải đi. | Callback: hình mở đầu OPEN, chia đôi theo thời gian: trời xanh + Mặt Trời trưa, rồi trượt thành hoàng hôn. Nhãn "khác quãng đường" (highlight). |
| r5 | Bầu trời xanh, thật ra, là ánh nắng bị lạc đường. | Một tia nắng "lạc" (gãy khúc lam) vẽ ngang trời; Bé `happy`. |
| r6 | Lần tới ngắm hoàng hôn, hãy nhớ: ánh xanh vừa mất ấy đang làm sáng bầu trời ở nơi khác. | Hoàng hôn OPEN (như ch5 v5) Bé ngồi ngắm; vài mũi tên lam bay ra khỏi khung trời sang trái. |
| r7 | Video sau: lò vi sóng có thật nấu chín từ trong ra không, và vì sao kim loại tóe lửa? | Camera dời sang trái/thu nhỏ hình: nửa TRÁI (x < 1000): lò vi sóng doodle + cái nĩa có tia lửa nhỏ + "?"; nửa PHẢI (x > 1100) TRỐNG giấy cho end screen trong ~10 s cuối. |
