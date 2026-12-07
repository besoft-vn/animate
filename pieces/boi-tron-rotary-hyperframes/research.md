# Nghiên cứu: Hệ thống bôi trơn (lubrication system) động cơ Wankel — Mazda 13B / RENESIS 13B-MSP

Thẻ: [V] đã kiểm chứng (kèm URL) · [C] tính toán (có phép tính) · [E] ước lượng / kiến thức chung, CHƯA kiểm chứng.
Biến thể: **MSP-S1** = RENESIS RX-8 2003–08 · **MSP-S2** = RENESIS RX-8 2009–12 (facelift) · **REW** = 13B-REW RX-7 FD · **12A/13B cũ** = RX-7 đời đầu chế hòa khí.
Hình học (từ video trước): R = 105 mm, e = 15 mm, B = 80 mm [V] https://en.wikipedia.org/wiki/Mazda_Wankel_engine

## 1a. Hệ bôi trơn cưỡng bức (force-fed / pressure-fed lubrication)
- Kiểu: "Force-fed type"; bơm dầu (oil pump) "Trochoid gear" (bơm bánh răng trochoid); lọc dầu (oil filter) "Full-flow" (toàn dòng) — MSP [V] https://www.foxed.ca/rx7manual/2003mazdarx8/esicont/en/srvc/html/BHE010002000T04.html
- Van an toàn bơm dầu (oil pump relief valve) mở ở 441–490 kPa; van an toàn lọc dầu (oil filter relief/bypass valve) mở ở 78–118 kPa — MSP [V] cùng URL
- Các-te ướt (wet sump / oil pan) — đặc điểm sản xuất của động cơ quay Mazda (infobox "wet sump") [V] https://en.wikipedia.org/wiki/Mazda_Wankel_engine
- Bơm dầu do trục lệch tâm (eccentric shaft) dẫn động qua xích ở đầu trước máy [E — không tìm được nguồn trích dẫn; tỉ số truyền không rõ]
- MSP-S2: Mazda thay "new water and oil pumps" khi facelift 2008 [V] https://newsroom.mazda.com/en/publicity/release/2008/200803/080310.html
- Két làm mát dầu (oil cooler): MSP có phiên bản 1 két hoặc 2 két (dung tích khô 5,8 L với 1 két / 6,7 L với 2 két) [V] URL foxed.ca ở trên. Két đặt ở cản trước, làm mát bằng gió [E]
- Đường đi: dầu từ đường dầu chính (main oil gallery) → bạc trục chính (main bearings) → lỗ khoan dọc trục lệch tâm (shaft drillings) → bạc rotor (rotor bearings) [E — sơ đồ chuẩn, không có bản vẽ Mazda để trích]

## 1b. Làm mát rotor bằng dầu (rotor oil cooling)
- Rotor rỗng; trục lệch tâm có vòi phun dầu (oil jets) phun dầu vào lòng rotor để làm mát; dưới mỗi vòi có bi + lò xo một chiều (check ball & spring) [V] https://www.atkinsrotary.com/store/Competition-High-Flow-Eccentric-Shaft-Oil-Jet-8553-11-411.html
- Bi đóng khi áp suất dầu thấp (ví dụ lúc chạy cầm chừng), mở khi áp suất tăng → làm mát rotor tăng theo vòng tua [V, diễn đàn] https://www.nopistons.com/rotary-engine-building-porting-faq-section-85/eccentric-shaft-oil-jets-modification-33449/page2/
- Van nhiệt (thermal bypass pellet) ở đầu trước trục lệch tâm (từ trục 1986–92 trở đi): hạn chế dầu vào rotor khi máy nguội để ấm máy nhanh [V] https://www.racingbeat.com/mazda/performance/rotary-tech-tips/e-shaft-gears-bearings.html (trang chặn bot; nội dung lấy qua tóm tắt tìm kiếm)
  - Nhiệt độ mở khoảng 60 °C (140 °F) [E — chỉ một bài diễn đàn] https://www.rx7club.com/2nd-generation-specific-1986-1992-17/racing-beat-eccentric-shaft-thermal-bypass-pellet-install-997414/
- Dầu hồi về các-te: dầu ra khỏi lòng rotor, văng ra hai bên mặt rotor, chảy xuống các-te bằng trọng lực [E]
- Phớt dầu (oil seal rings): mỗi mặt bên rotor có 1 phớt trong + 1 phớt ngoài (inner/outer oil seal), lò xo ép vào vỏ bên (side housing). Chúng ngăn dầu làm mát rò vào buồng đốt. 13B: "1 inner and 1 outer", 4 bộ mỗi máy [V] https://www.mazdamotorsports.com/?p=6044 ; mục đích ngăn "oil leakage into the combustion chamber" [V] https://patents.google.com/patent/US3827701A/en
- Mỗi máy 2 rotor × 2 mặt = 4 mặt → 4 bộ phớt dầu [C]

## 1c. Bơm dầu định lượng (metering oil pump, MOP)
- Mục đích: phun một lượng nhỏ dầu máy vào buồng đốt để bôi trơn phớt đỉnh, phớt cạnh, phớt góc (apex/side/corner seals). Dầu cháy cùng nhiên liệu → động cơ quay "ăn dầu" theo thiết kế [V] https://en.wikipedia.org/wiki/Wankel_engine
- **12A/13B cũ (chế hòa khí):** bơm cơ khí nối cần ga (lever + connecting rod); dầu đưa vào bộ chế hòa khí (carburetor). Lưu lượng 2,0–2,4 cc trong 6 phút ở 2.000 v/ph (sách 1983, mục "1.1L rotary" = 12A) [V] https://www.manualslib.com/manual/847472/Mazda-1983-Rx7.html?page=106
  - = 0,33–0,40 cc/phút ≈ 20–24 cc/giờ ở 2.000 v/ph [C: 2,0/6 = 0,33; 2,4/6 = 0,40; ×60]
- **REW (FD):** chỉ 2 vòi phun dầu (oil injectors), FC 13B có 4 [V, qua tóm tắt tìm kiếm] https://motoiq.com/project-fd-rx7-restomod-part-9-air-pump-removal-and-ffe-idler-pulley/5 ; MOP FC/FD có động cơ bước (stepper) do ECU điều khiển (mã lỗi 27 "stepper motor" trên RX-7 Turbo 1991) [V, qua tóm tắt] https://www.iatn.net/techhelp/29/7168/item
- **MSP-S1:** bơm vẫn được trục lệch tâm dẫn động cơ khí (bánh răng → trục vít → piston/plunger), nhưng hành trình piston do động cơ bước 4 cuộn (4-coil stepping motor) của PCM chỉnh: hành trình dài hơn = nhiều dầu hơn mỗi nhịp bơm [V] https://callumdevlin.github.io/ProjectPages/RX8/OMP/how-it-works/
  - Lệnh dựa trên "engine rotation, coolant temperature and intake air amount" (tức theo vòng tua + tải); lưu lượng tăng giảm theo vòng tua [V] cùng URL. Mazda không công bố lưu lượng.
  - Chế độ an toàn (fail-safe) giữ ở bước 7; công tắc vị trí bật trên bước 52 [V] cùng URL
  - Hành trình piston khoảng 0,5–1,5 mm [E — tháo rã cộng đồng, chưa xác minh] cùng URL
  - Số vòi: **2 vòi mỗi rotor = 4 vòi**, nghiêng về phía vỏ bên để bôi trơn phớt cạnh (vì RENESIS có cửa xả bên) [V, trang dẫn lời Mazda] https://callumdevlin.github.io/ProjectPages/RX8/OMP/nozzles-premix/
  - Vòi phun vào vỏ rotor (rotor housing), không vào cửa nạp [E — suy từ "center oil nozzles ... rotor housings" bên dưới]; mỗi vòi có van một chiều (check valve) [V] cùng URL; thử kín vòi: chân không 66,5 kPa, sụt < 2,66 kPa/phút [V] https://foxed.ca/rx7manual/2003mazdarx8/esicont/en/srvc/html/BHE011114100W03.html
- **MSP-S2 (2009+):** đổi sang MOP điện (electric-type / electromagnetic metering oil pump) + thêm "center oil nozzles" phun vào vùng giữa vỏ rotor → **3 vòi mỗi rotor = 6 vòi** [V, qua tóm tắt tìm kiếm của tài liệu "Service Highlights 2009", trang issuu đã 404; motorverso ghi ngược lại, nên coi nguồn có mâu thuẫn] https://motorverso.com/rx8-engine/

## 1d. Tiêu hao dầu & pha nhớt 2 thì (premix)
- Sách hướng dẫn: động cơ "consumes a small amount of engine oil due to its structural design"; kiểm tra dầu mỗi 2 lần đổ xăng — MSP [V] https://www.manualslib.com/manual/455010/Mazda-Rx-8.html?page=344
- Mazda dự kiến RX-8 mới dùng khoảng 250 ml / 1.000 dặm [V, Car Mechanics qua tóm tắt] https://gb.readly.com/magazines/car-mechanics/2024-06-21/666e2fab5274ae69c6040466
  - = 250 / 1,609 ≈ 155 ml / 1.000 km [C]
- "1 quart / 600 dặm" là mức bảo hành chấp nhận được [E — lời chủ xe dẫn lại, chưa xác minh] URL nozzles-premix ở trên
- Pha nhớt 2 thì (premix): thêm bôi trơn qua hỗn hợp nạp → tới đường quét phớt đỉnh, dự phòng nếu MOP bơm thiếu; Mazda không khuyến nghị cũng không cấm. Liều xe thường: 0,25–0,5 fl oz/gal (≈ 20–39 mL / 10 L xăng) [V] URL nozzles-premix. Lý do khác: nhớt 2 thì cháy sạch hơn dầu máy (ít muội) [E]

## 2. Phớt và vì sao cần dầu
- Phớt đỉnh (apex seal): gang (cast iron) 2 mm cho 13B 1986–95 và RX-8 RENESIS; 13B 1974–85 dùng 3 mm [V] https://mickaircraft.com/ACRE/Website/history.html (bản lưu trang Racing Beat). 3 phớt/rotor [V] https://en.wikipedia.org/wiki/Wankel_engine
- Phớt cạnh (side seal) trên mặt rotor tì vào vỏ bên; phớt góc (corner seal) nối phớt đỉnh với phớt cạnh [V] research.md video trước (§4)
- Không có màng dầu từ các-te nào tới được các phớt này (chúng nằm trong buồng khí) → phải nhờ MOP [V, Wikipedia ở trên]
- **Tốc độ trượt phớt đỉnh** (apex seal sliding speed) [C]: đỉnh chạy theo đường epitrochoid, góc rotor θ:
  - P(θ) = R(cosθ, sinθ) + e(cos3θ, sin3θ) → |dP/dθ| = √(R² + 9e² + 6Re·cos2θ), từ R−3e = 60 mm đến R+3e = 150 mm mỗi radian
  - Chu vi epitrochoid (tích phân số) ≈ 690 mm = quãng đường một đỉnh đi trong 1 vòng rotor
  - 3.000 v/ph trục → rotor 1.000 v/ph = 104,7 rad/s: min 0,060×104,7 = **6,3 m/s**, max 0,150×104,7 = **15,7 m/s**, trung bình 0,690×1000/60 = **11,5 m/s**
  - 7.000 v/ph trục → rotor 2.333 v/ph = 244,3 rad/s: min **14,7**, max **36,7**, trung bình **26,8 m/s**
  - (9.000 v/ph: trung bình 34,5, max 47,1 m/s)
  - So sánh: piston 4 kỳ hành trình ~80 mm ở 7.000 v/ph có tốc độ trung bình 2×0,08×7000/60 ≈ 18,7 m/s [C, giả định hành trình 80 mm là E]
- MOP hỏng: phớt đỉnh và vỏ rotor mòn nhanh → mất nén (loss of compression) → khó nổ máy nóng, hụt công suất, cuối cùng phải đại tu [E — hệ quả chung; nguồn chỉ nói phớt đỉnh mòn/giòn là điểm yếu] https://hpacademy.com/technical-articles/mazda13b

## 3. Bảng số liệu (13B-MSP trừ khi ghi khác)
| Mục | Giá trị | Thẻ |
|---|---|---|
| Dung tích thay dầu / dầu + lọc | 3,3 L / 3,5 L | [V] foxed.ca |
| Đại tu / khô (1 két / 2 két) | 4,7 L / 5,8 L / 6,7 L | [V] foxed.ca |
| Áp suất dầu ở 3.000 v/ph, dầu 100 °C | 350 kPa (3,57 kgf/cm², 50,8 psi) | [V] foxed.ca |
| Áp suất cầm chừng (~800 v/ph, máy nóng) | ~120 kPa (1,2 bar); không có thông số Mazda | [E — 1 log chủ xe qua tóm tắt] |
| Van an toàn bơm / lọc | 441–490 / 78–118 kPa | [V] foxed.ca |
| Bơm dầu | bánh răng trochoid, cưỡng bức | [V] foxed.ca |
| Két dầu | 1 hoặc 2 tùy phiên bản/thị trường | [V] foxed.ca |
| Loại dầu (RX-8 ~2010–11) | SAE 5W-20; "Do not use either synthetic or semi-synthetic" → dầu khoáng (mineral) | [V] manualslib p.344 |
| Loại dầu (MSP-S1, thông số xưởng) | API SG–SL / ILSAC GF-2, GF-3; 5W-30, 10W-30… | [V] foxed.ca |
| Chu kỳ thay dầu + lọc (Mỹ, Schedule 1) | 12.000 km / 7.500 dặm hoặc 6 tháng | [V] https://www.mazdausa.com/siteassets/pdf/owners-optimized/2007/rx8/2007-rx-8-maintenance-schedule.pdf |
| Nhiệt độ rotor có / không làm mát dầu | không tìm được số đo; dầu các-te Wankel có thể ~150 °C ở toàn tải | [E — bằng sáng chế, qua tóm tắt] |

## 4. Thứ tự dòng dầu (cho hoạt hình)
- **Mạch chính:** các-te (sump) → lưới lọc (strainer) → bơm trochoid (pump) → [van an toàn xả về các-te] → lọc dầu (filter) → két dầu (cooler) → đường dầu chính (gallery) → bạc trục chính (main bearings) → lỗ trong trục lệch tâm → bạc rotor + vòi phun làm mát (oil jets, mở khi đủ áp/nóng) → lòng rotor → hồi các-te.
- Thứ tự lọc ↔ két thực tế có thể khác (két thường nằm sau lọc trên vỏ trước) [E]; với hoạt hình, dùng thứ tự trên.
- **Mạch MOP:** đường dầu chính → MOP (có bộ bước/van điện) → ống nhỏ → van một chiều → vòi phun trên vỏ rotor (S1: 4 vòi; S2: 6 vòi) → bám vào phớt đỉnh/cạnh → cháy cùng xăng → ra ống xả (exhaust). Dầu này không quay về.
- Gợi ý màu: dầu mạch chính hổ phách; dầu MOP vàng sáng dạng giọt; khi cháy chuyển cam rồi khói xám.

## 5. Âm thanh (chỉ tông có cao độ, không noise)
- Tần số trục f = rpm/60: 3.000 v/ph → 50 Hz; rotor 16,7 Hz [C]
- Phớt đỉnh quét qua một điểm cố định: 3 đỉnh × 16,7 = 50 lần/s mỗi rotor; 2 rotor → 100/s ≈ G2 (98 Hz) [C] — dùng làm nốt nền "máy chạy".
- Bơm trochoid: giả định rotor trong 4 răng, quay 1:1 với trục → 4 × 50 = 200 Hz ≈ G3 (196 Hz) [E — số răng và tỉ số truyền chưa xác minh]. Dùng quãng tám của nốt nền cho hài hòa.
- Tick MOP: là bơm piston (plunger) dẫn động từ trục qua trục vít; tỉ số truyền không công bố. Nếu giả định 1 nhịp mỗi ~20 vòng trục → 2,5 tick/s ở 3.000 v/ph [E]. Gợi ý: tick cao (~1,5–2 kHz, sine ngắn 20 ms), 2–3 tick/s, nhanh dần khi tăng ga.
- S2 MOP điện: mỗi xung solenoid = 1 tick [E]. Nếu làm chậm thời gian (slow-mo ×10), chia mọi tần số cho 10 rồi nâng quãng tám để còn nghe được.

## 6. Nhãn tiếng Việt (1–2 từ)
- Các-te (sump) · Lưới lọc (strainer) · Bơm dầu (oil pump) · Van xả (relief valve) · Lọc dầu (filter) · Két dầu (oil cooler) · Mạch dầu (gallery) · Bạc trục (main bearing) · Bạc rotor (rotor bearing) · Trục lệch tâm (eccentric shaft)
- Vòi phun (oil jet) · Làm mát rotor (rotor cooling) · Van nhiệt (thermo pellet) · Phớt dầu (oil seal) · Bơm định lượng (MOP) · Vòi châm dầu (oil nozzle) · Phớt đỉnh (apex seal) · Phớt cạnh (side seal) · Phớt góc (corner seal) · Đốt dầu (oil burned) · Ra xả (exhaust)
- Tiêu đề: **"Rotary bôi trơn thế nào?"**; phụ đề: "Hai mạch dầu: làm mát & đốt bỏ". Số liệu "wow": "Phớt đỉnh trượt 27 m/s ở 7.000 v/ph" [C]; "3,5 bar ở 3.000 v/ph" [V]; "~155 ml dầu bị đốt mỗi 1.000 km" [C từ V].

## Điểm chưa chắc chắn
- Số vòi MOP S1 (2 hay 3/rotor) và S2 (3 hay 2/rotor): nguồn mâu thuẫn; chọn S1 = 2, S2 = 3 theo trang dẫn Mazda + tài liệu dịch vụ 2009 (qua tóm tắt).
- Không có thông số Mazda cho áp suất cầm chừng, lưu lượng MOP của RENESIS, tỉ số truyền bơm, nhiệt độ rotor.
