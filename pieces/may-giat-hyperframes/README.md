# Máy giặt — lồng giặt, đảo chiều, vắt ly tâm — HyperFrames (v2)

Video dọc 1080×1920, 55 giây, 30 fps, không lời, chỉ có chữ tiếng Việt trên hình. Máy tham chiếu: máy giặt cửa trên 8 kg, không inverter, động cơ 1 pha có tụ (PSC), dây curoa và bộ ly hợp, kiểu Toshiba AW-M905BV (xem `research.md`). Hình máy không có logo hãng. Kích thước vẽ đúng tỉ lệ thật: vỏ 515 × 525 × 940 mm, thùng ngoài Ø ≈480, lồng Ø ≈440, mâm giặt Ø ≈310 mm.

## v2 khác v1 thế nào, vì sao
Người xem góp ý các video cùng kiểu: "khá rối, không biết chú ý vào đâu". Bản v1 (56,5 s, 10 cảnh) mỗi khung có dòng chủ đề + tiêu đề + phụ đề + thẻ 3 số + dòng ghi chú + ô phụ (băng nhịp, hình nhìn từ trên, ô công thức, biểu đồ chương trình) + hình cắt với 4–6 nhãn 22–28 px, tất cả cùng chuyển động, số đổi liên tục. Dữ kiện và vật lý giữ nguyên (đã duyệt 3 vòng); cách trình bày làm lại theo HYPERFRAMES.md §1b, theo đúng cách đã làm ở `pieces/noi-com-hyperframes/` v3:
- **Một cảnh – một ý:** 7 cảnh, mỗi cảnh một câu ngắn làm tiêu đề (68 px). Bỏ phụ đề, thẻ 3 số, dòng ghi chú, dòng chủ đề (trừ "ĐỒ DÙNG ĐIỆN" ở cảnh 1).
- **Một hình chính:** mỗi cảnh chỉ một hình (máy ngoài, hình cắt, hình động cơ, hình ly hợp, hình nhìn từ trên). Bỏ hết ô phụ chồng lên hình.
- **Một số chính ≥ 64 px** đặt cạnh chỗ nó nói tới, không đổi giá trị: "8 kg", "≈40 lần/phút" (72 px, phụ 32 px "mâm ≈140 v/ph" đặt ngay trên), "≈120 lần / trọng lực" (80 px, hai dòng, không dùng chữ "g" để khỏi đọc thành gam), "E3". Cảnh 3 và 4 không có số.
- **Làm nổi chỗ cần nhìn:** mọi hình vẽ trả về danh sách bộ phận có tên (`parts`); `compose(parts, spot, focus)` giữ sáng bộ phận đang nói tới, phần còn lại mờ ~35 %. Ở cảnh ly hợp, điểm sáng chuyển theo 4 bước: ly hợp + phanh + mâm → mô-tơ xả + cần → van xả + nước → cả lồng.
- **Tối đa 3 nhãn 36 px**, chỉ hiện khi đang nói tới; nhãn đổi chữ/đổi đích khi bộ phận đổi trạng thái ("Phanh giữ lồng" → "Phanh nhả ra", "Chỉ mâm quay" → "Cả lồng quay", "Cuộn qua tụ" chỉ sang cuộn kia khi đổi bên tụ, "Mô-tơ xả kéo" rồi "Van xả mở" cùng một chỗ). Nhãn biến mất khi vật nó chỉ bắt đầu chuyển động ("Đồ dồn một bên"). Mỗi bộ phận một đường chỉ.
- **Hiện lần lượt:** tiêu đề (mốc cảnh) → hình (0,05–0,25 s, hiện ra đã ở mức làm mờ, không sáng rồi tối) → nhãn → số. Mỗi cảnh 7–9 s.
- **Mở bằng câu hỏi, kết bằng câu trả lời:** "Máy giặt giặt sạch / và vắt khô thế nào?" → "Đảo chiều để giặt, / quay nhanh để vắt" + "Sạch và gần khô".
- **Bỏ:** cảnh "Bên trong máy" (tách lớp, 10 nhãn), cảnh "Cấp nước" (phao áp lực), cảnh biểu đồ chương trình 52 phút, băng nhịp tốc độ, hình nhỏ nhìn từ trên ở cảnh giặt, ô công thức a = ω²·r, đoạn xả nước nhìn ngang ở đầu cảnh vắt, dòng "≈540 N khi vắt 700 v/ph", "≈1 200 đ tiền nước", "137 L", "≈10–14 µF", "≈1 400 v/ph", "≈2 : 1 / ≈5 : 1", "≈58 km/h", mũi tên lực lệch tâm ở cảnh 6. Lý do: mỗi thứ là một ý phụ hoặc một số thứ hai; giữ lại thì vượt 7 cảnh hoặc quá 1 số/cảnh. Tất cả vẫn có trong `research.md`. Việc xả nước vẫn thấy ở cảnh 4 (van mở, mực nước rút, nước chảy xuống ống xả), thành một nhịp riêng có tag "tua nhanh".

## Sửa theo duyệt v2 vòng 1 (`review-v2-1/REVIEW.md`)
- M-1 đảo chiều: mũi tên trắng dày 16 px, tắt trong lúc nghỉ, đổi đầu; cánh mâm + đồ sát mâm trượt qua lại; vòng nước mờ 40 %; nhãn "Mâm giặt" dời xuống y 1150, không đè đầu mũi tên.
- M-2: số chính cảnh 5 thành "≈120 lần / trọng lực", bỏ chữ "g".
- S-1: thêm nhãn "Ly hợp" trên hộp số (22,6–24,3 s) + vòng sáng lúc thanh khoá gài. S-2: xả là nhịp riêng "tua nhanh ×50", lồng chỉ quay sau khi nước rút (còn lớp mỏng). S-3: đường chỉ "Mô-tơ xả kéo" tới thân mô-tơ, không cắt van; van đổi màu khi mở + nhãn "Van xả mở" thay chỗ. S-4: ≈7 vệt nước ngắn tách rời + vòng bắn ở thùng ngoài, thay cho lưới. S-5: cuối cảnh 2 sáng động cơ + nhãn "Động cơ"; cảnh 3 nhãn "Rơ le đổi chiều". S-6: bàn tay trải đồ ≥ 1 s, quay êm ≈4 s, bỏ mũi tên lực. S-7: "Đồ dồn một bên" tắt trước khi cục đồ chạy.
- NICE: câu hỏi mở "…và vắt khô thế nào?"; không chớp trắng ở đầu; rôto khớp tag ×125; "Phanh…" dời sang trái (không đè trục); "Trải đều" → "Đều quanh lồng"; công tắc chống rung có ở cảnh 5; nhãn dưới y 840 kết thúc ở x 752. Không làm: tín hiệu chu trình ở 4,5–6,9 s, số món đồ thống nhất giữa các cảnh.

## Sửa theo duyệt v2 vòng 2 (`review-v2-2/REVIEW.md`)
- S-1: bàn tay có cánh tay vào từ mép phải (cùng kiểu ngón tay bấm Start), đầu ngón đặt lên cục đồ rồi kéo vòng theo thành lồng; đồ rời ra sau ngón tay; cục đồ và vòng đều đều là 6 món.
- S-2: cảnh ly hợp dùng lại mũi tên trắng của cảnh 2: nhỏ dưới mâm lúc "Chỉ mâm quay", trải hết bề ngang lồng lúc "Cả lồng quay"; đường chỉ "Cả lồng quay" tới thành lồng.
- NICE: đường chỉ "Mâm giặt" dừng trên mặt mâm; hình mỗi cảnh hiện ra đã ở mức làm mờ (bỏ nháy sáng → tối); bỏ vệt nước xanh ở mép khung (khe giữa lồng và thùng nằm ngoài khung); "máy dừng, báo lỗi" sáng hơn; "Dòng nước" có nền tối; "Phanh giữ/nhả" dời sang phải dưới đáy lồng; máy ở cảnh mở gần trắng như cảnh kết; số món đồ là 6 ở mọi cảnh (rơi vào, giặt, vắt, lệch tâm, dây phơi). Cảnh 6 thêm 0,85 s đồ trượt dồn về một bên ở đầu cảnh (vừa kể nguyên nhân, vừa tránh đoạn đứng hình). Vẫn không làm: tín hiệu chu trình ở 4,5–6,9 s.

## Các cảnh
| # | Thời gian | Tiêu đề (tag tốc độ) | Hình chính · điểm sáng | Số / nhãn |
|---|---|---|---|---|
| 1 | 0–7 s | "Máy giặt giặt sạch / và vắt khô thế nào?" (tốc độ thật); dòng chủ đề "ĐỒ DÙNG ĐIỆN" | Máy nhìn ngoài, đẩy chậm 8 %, gần như trắng như ở cảnh kết (làm mờ rất nhẹ, có sẵn từ khung đầu). Nắp kính mở, 6 món đồ rơi vào lồng (0,7–2,5 s), nắp đóng (2,5–3,1 s); đầu ngón tay đặt lên nút Start (3,85 s), ấn (3,95 s, nút sáng xanh, màn hình "52"), rút tay. Sáng: miệng lồng + nắp, rồi bảng điều khiển + ngón tay | "8 kg" (phụ "quần áo") · Bấm Start |
| 2 | 7–15 s | "Mâm giặt quay rồi / đảo chiều" (tốc độ thật) | Hình cắt phóng to (lồng Ø440 ≈ 840 px), mâm giặt ≈140 v/ph quay ≈1 s · nghỉ ≈0,5 s · quay ngược. Mũi tên trắng dày 16 px ôm mép trước mâm, mờ đi trong lúc nghỉ rồi hiện lại theo chiều kia; cánh mâm và mấy món đồ sát mâm trượt sang một bên rồi sang bên kia (≈50 mm). Vòng nước (xanh) mờ 40 % để mắt nhìn mâm trước. 14,1–15 s: điểm sáng chuyển sang động cơ dưới đáy (khung cam) để nối sang cảnh 3 | "≈40 lần/phút" (phụ "mâm ≈140 v/ph") · Mâm giặt (dưới-trái, đường chỉ dừng trên mặt mâm, cách đầu mũi tên), Dòng nước (nền tối để không lẫn với đồ), rồi Động cơ (14,2 s) |
| 3 | 15–22 s | "Đổi bên tụ → / động cơ quay ngược" (làm chậm ×125) | Hình động cơ 2 cuộn giống hệt nhau + rơle + tụ. 15,7 s rơle sang tiếp điểm trái: cuộn A nối thẳng (cam), cuộn B qua tụ (xanh ngọc), rôto quay ngược kim; 17,9 s rơle mở, rôto chậm lại; 18,6 s rơle sang phải: tụ chuyển sang cuộn A, rôto quay xuôi kim. Rôto ≈0,19 v/s ≈67°/s = 1 400 v/ph ÷ 125 (từ trường vẽ ở 1 500 v/ph ÷ 125). Sáng: rơle, tụ, cuộn đang qua tụ, rôto + 2 mũi tên trắng | không số · Tụ, Cuộn qua tụ (đổi đích theo rơle), Rơ le đổi chiều (17,75–19,7 s) |
| 4 | 22–31 s | "Ly hợp: giặt / hay vắt" (làm chậm ×20; "tua nhanh ×50" lúc xả 25,65–27,5 s) | Hình cắt phần dưới thùng (k 2,3 px/mm). Giặt: nước đầy lồng, vệt dòng chảy theo mâm, mũi tên trắng nhỏ dưới mâm (cùng kiểu cảnh 2); băng phanh (vàng, 2 mũi tên ép) giữ trống phanh, lồng đứng yên, chỉ mâm quay. 25,0 s động cơ tắt; 25,4 s mô-tơ xả kéo cần (mũi tên vàng): băng phanh nhả (thấy khe hở), thanh khoá trượt ngang hộp số (vòng sáng); 25,75 s van xả mở (hộp van đổi sang xanh, viền xanh), nước xuống ống, mực nước hạ tới chỉ còn lớp mỏng ở 27,4 s; 27,8 s động cơ chạy lại (tăng tốc 3 s), cả lồng quay — mũi tên trắng lớn trải hết bề ngang lồng; lớp nước mỏng leo lên thành | không số · Ly hợp (22,6–23,9 s, trên hộp số); Chỉ mâm quay → Cả lồng quay (đường chỉ tới thành lồng); Phanh giữ → Phanh nhả (bên phải, dưới đáy lồng, không đè trục hay vạch đáy); Mô-tơ xả kéo (24,5–26,2 s, đường chỉ tới thân mô-tơ, không cắt van) rồi Van xả mở (26,25–27,85 s) cùng chỗ; ≤ 3 nhãn cùng lúc |
| 5 | 31–39 s | "Vắt: cả lồng quay / 700 vòng/phút" (tua nhanh ×60 khi tăng tốc 31,6–33,6 s, rồi làm chậm ×25) | Nhìn từ trên: 6 món đồ dạt ra thành vòng 6 mảnh sát thành lồng; ≈7 vệt nước ngắn cùng lúc, mỗi vệt ra từ một lỗ theo tiếp tuyến, đuôi mờ, chạm thùng ngoài (vành thùng sáng rõ) thành vòng bắn nhỏ. Công tắc chống rung có sẵn ở góc (mờ) cho khớp cảnh 6. Sáng: lồng, vệt nước, thùng ngoài, vòng đồ | "≈120 lần / trọng lực" (vàng, 80 px) · Nước văng qua lỗ, Vải ép vào thành |
| 6 | 39–49,8 s | dòng 1 đỏ "Dồn một bên → rung"; 44,3 s dòng 1 mờ, dòng 2 xanh bạc hà "Trải đều → vắt êm" (tốc độ thật, ≈100 v/ph) | Nhìn từ trên: 6 món đồ trượt dồn về một bên (39,25–40,1 s), cục đồ đỏ (nhãn 39,25–40,85 s, tắt trước khi cục đồ chạy); 40,9 s lồng quay, thùng lắc vòng to dần; 42,7 s thùng chạm vách và công tắc chống rung (góc sau-phải, sáng đỏ), 3 tiếng bíp, máy dừng; 43,75 s bàn tay có cánh tay đưa vào từ mép phải, đầu ngón chạm cục đồ (44,25 s), kéo vòng theo thành lồng, từng món rời ra phía sau ngón tay (44,3–45,5 s, vẫn 6 món), rồi rút ra; 45,7 s quay lại êm tới 49,8 s (≈4 s) | "E3" (đỏ, phụ "máy dừng, báo lỗi", 42,85–44,3 s) · Đồ dồn một bên, Công tắc chống rung, rồi Đều quanh lồng |
| 7 | 49,8–55 s (5,2 s) | "Đảo chiều để giặt, / quay nhanh để vắt" (tốc độ thật) | Máy nhìn ngoài, nắp mở, 6 món đồ bay từ lồng lên dây phơi (50,4–52,4 s), nắp đóng; đồ ẩm nhỏ giọt trên dây. Giữ yên ≥ 2,7 s sau món cuối | dòng kết quả "Sạch và gần khô" (46 px) + "52 phút · ≈100 đ tiền điện" (32 px) + tên kênh |

Tự kiểm tra §1b (che tiêu đề, nhìn 1 giây; đã quét khung mỗi 1,5 s của bản render): 1 máy + đồ rơi vào, rồi ngón tay ở nút Start · 2 mũi tên trắng dày dưới mâm đổi chiều + "≈40 lần/phút", rồi động cơ viền cam · 3 tụ phát sáng xanh ngọc + cuộn xanh ngọc + mũi tên quanh động cơ đổi chiều · 4 băng phanh vàng → mô-tơ xả + mũi tên vàng → van xanh + nước rút → lồng quay · 5 vòng đồ + vệt nước xanh + "≈120 lần trọng lực" · 6 cục đồ đỏ + công tắc đỏ + "E3", rồi bàn tay trải đồ, vòng đồ đều · 7 quần áo trên dây phơi.

## Màu
- Cam: dòng điện (dây, cuộn nối thẳng, vòng sáng quanh động cơ đang chạy).
- Xanh ngọc: dòng đi qua tụ (cùng ký hiệu video quạt).
- Vàng: lực (băng phanh ép, mô-tơ xả kéo, "≈120 lần trọng lực").
- Xanh dương: nước (dòng nước, nước trong ống xả, giọt nước văng).
- Đỏ: chỉ cho cảnh báo (cục đồ dồn, chỗ va, công tắc chống rung khi bị chạm, "E3", dòng tiêu đề cảnh 6).
- Xanh bạc hà: đã ổn ("Trải đều → vắt êm", "Sạch và gần khô").

## Bố cục
- Chữ chỉ trong y 288–1248, x 120–888; dưới y 840 chữ chỉ tới x 752 (chừa 8 px). Dưới y 1248 chỉ có hình vẽ; hình vẽ kéo xuống tới đáy khung (sàn, đáy vỏ máy, dây phơi + máy).
- Chữ nhỏ nhất 32 px (tag tốc độ, dòng chủ đề, chú thích số, tên kênh). Tiêu đề 68 px, số chính 72–88 px, nhãn 36 px.
- Tiêu đề, nhãn, số cắt gọn đúng mốc cảnh; hình mờ ra 0,15 s trước mốc, hình mới hiện 0,05–0,25 s sau mốc.

## Kỹ thuật
- Đồng hồ chung `mg-time.js` (`window.MG`): mốc cảnh `S`, sự kiện `T`, nhịp giặt ±140 v/ph (1 s quay / 0,5 s nghỉ), rơle/công tắc + dòng hai cuộn + từ trường + rôto (×125), động cơ cảnh ly hợp (×20), vắt 0 → 700 v/ph (×25), lệch tâm ≈100 v/ph + quỹ đạo thùng; góc mâm/lồng/rôto tích phân bước 1 ms; `EVENTS` cho tiếng.
- `index.html`: `machineOut`, `machineCut`, `drive4`, `topView`, `motorSec` trả về `parts` có tên; `compose` làm mờ phần ngoài `focus`. Phóng to bằng hình học (k px/mm), không dùng camera CSS ở các cảnh có nhãn, nên đường chỉ luôn trúng bộ phận. `render(t)` vẽ lại toàn bộ SVG; timeline GSAP gốc chỉ đẩy biến thời gian.
- Âm thanh: `node tools/audio.mjs` → `audio-raw.wav`, rồi (≈ −14,9 LUFS, đỉnh −1 dBFS, không có khoảng lặng > 1 s ở −40 dB):

  `ffmpeg -y -i audio-raw.wav -af "volume=0.8dB,alimiter=limit=0.89:level=false" audio.wav`

  Chỉ âm có cao độ: nhạc nền Sol trưởng 90 BPM; tiếng thịch khi đồ rơi, cạch nắp, tách + 2 tiếng bíp nút Start; tiếng ù 100/200 Hz + tiếng rít theo nhịp giặt, tách rơle mỗi lần đảo, tiếng nước có cao độ; tông từ trường E4 lia trái/phải theo từ trường; cạch khi mô-tơ xả kéo, tiếng nước xuống ống; tông vắt cao dần theo tốc độ lồng, tiếng giọt nhỏ; tiếng thịch mỗi vòng khi lệch tâm, tiếng va, 3 tiếng bíp; nốt lên mỗi món đồ lên dây, nốt kết; tiếng lướt có cao độ ở mỗi mốc cảnh.

## Chỗ ước lượng / thoả hiệp
- Kích thước lồng, mâm, thùng ngoài là ước lượng theo máy 8 kg.
- ≈140 v/ph (1 400 ÷ 2 ÷ ≈5; bằng sáng chế cho 120–150) và nhịp ≈1 s / ≈0,5 s lấy từ bằng sáng chế, không phải số của đúng mẫu máy. ≈40 lần đảo/phút = 60 ÷ 1,5 s.
- Động cơ vẽ kiểu 2 cực đơn giản (máy thật 4 cực): từ trường trên hình quay ở tốc độ đồng bộ 1 500 v/ph ÷ 125 và rôto ở 1 400 v/ph ÷ 125, nên tag "làm chậm ×125" khớp với rôto; dòng điện hai cuộn vẽ theo nhịp đó (không phải 50 Hz ÷ 125). Công tắc vẽ là một lưỡi đảo, ghi "Rơ le đổi chiều"; trên bo mạch thật là 2 rơle/triac "thuận / nghịch" không bao giờ đóng cùng lúc. Chiều quay của rôto trên hình là nhìn từ dưới (động cơ treo dưới đáy thùng) — không ghi chữ vì cảnh chỉ nói "quay ngược".
- Ly hợp vẽ dạng sơ đồ: đúng thứ tự tác động (một lần kéo của mô-tơ xả: nhả phanh, khoá trục, mở van) theo bằng sáng chế, không phải hình dạng chi tiết thật; chưa xác nhận cho đúng mẫu AW-M905BV. Xả nước thật mất 1–2 phút; trên hình rút trong ≈1,65 s nên đoạn đó đổi tag sang "tua nhanh ×50", rồi về "làm chậm ×20" khi lồng quay. Lồng chỉ quay khi nước đã rút, còn lớp mỏng (7 %) leo lên thành và ra qua lỗ.
- ≈120 lần trọng lực (≈120 g) tính cho r ≈ 0,22 m, 700 v/ph; trên hình không dùng chữ "g".
- Cảnh lệch tâm chạy ở ≈100 v/ph (tốc độ thật, gần cộng hưởng của thùng); lực ≈540 N ở 700 v/ph không còn ghi trên hình. Bỏ mũi tên lực lệch tâm (nó quay 1,6 vòng/s nên không gắn nhãn được; người xem đọc nó như con trỏ). Khe hở thật giữa thùng và vỏ nhỏ (≈15 mm) nên độ lắc nhìn thấy nhỏ, có chấm đỏ ở chỗ chạm. Công tắc chống rung đặt ở góc sau-phải để nhãn và số "E3" nằm trong vùng chữ; vị trí thật tuỳ máy ("dưới nắp trên"). Bàn tay trải đồ là cách sửa theo research ("tắt máy, dàn đều quần áo"); nắp không vẽ trong hình nhìn từ trên.
- E3 là mã lỗi Toshiba theo tài liệu người bán; hãng khác dùng mã khác.
- Cảnh 6 có hai ý nối nhau (lỗi → cách sửa) dưới một tiêu đề hai dòng; ý thứ nhất 5,3 s (39–44,3 s), ý thứ hai 5,5 s (44,3–49,8 s, trong đó quay êm ≈4,1 s).
- ≈100 đ tiền điện từ 4,15 Wh/kg × 8 kg = 33 Wh (nhãn năng lượng), giá bậc 3; không dùng 400 W × 52 phút.
- Tag cảnh 7 "tốc độ thật" dù đồ bay lên dây phơi là cách nói hình ảnh (giữ như v1, đã được duyệt).
- Giọt nước bay được vẽ trong khung đã làm chậm ×25; lúc tăng tốc chỉ có tag "tua nhanh ×60", sau đó chỉ có "làm chậm ×25" (mỗi lúc một tag).

## Kiểm tra
```
node tools/layoutcheck.mjs 0.05     # vùng an toàn, cỡ chữ ≥ 30 px, đường chỉ không cắt chữ/nhau/không sát < 24 px, chữ không chồng chữ
npx hyperframes@0.10.9 check
npx hyperframes@0.10.9 render --output renders/final.mp4
python3 ../../channel/stillcheck.py renders/final.mp4
ffmpeg -nostats -i renders/final.mp4 -af ebur128=peak=true -f null -
ffmpeg -nostats -i renders/final.mp4 -af silencedetect=n=-40dB:d=1 -f null -
```

Kết quả lần render cuối (sau duyệt v2 vòng 2): check 0 lỗi (1 cảnh báo composition_file_too_large, 6 info container_overflow); layoutcheck PASS; stillcheck PASS; −15,0 LUFS, đỉnh thật −1,0 dBFS; silencedetect: không có đoạn lặng.
