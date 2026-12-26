# Hộp số tự động ô tô: nguồn, bảng phần tử đóng, tỉ số

Tags: **[V]** đã đối chiếu với nguồn, **[C]** tính ra từ số đã kiểm (công thức Willis), **[E]** ước lượng / minh hoạ (trên màn hình có "≈" hoặc "minh hoạ").

## Bố trí được mô phỏng
Hộp số 6 cấp kiểu **Lepelletier**: một bộ hành tinh đơn phía trước + một bộ **Ravigneaux** (hai mặt trời, một vành răng, bánh răng dài + ngắn) phía sau, **3 ly hợp + 2 phanh** (5 phần tử, mỗi số đóng đúng 2). Đây là bố trí của ZF 6HP (6HP19/26/32) và của nhiều hộp 6 cấp phổ biến khác ra đời sau đó. Không ghi hãng, không logo trên màn hình.

Nguồn:
1. Wikipedia, "Lepelletier gear mechanism" (https://en.wikipedia.org/wiki/Lepelletier_gear_mechanism): sơ đồ, nguyên lý (bộ hành tinh đơn phía trước có mặt trời cố định, cần dẫn của nó giảm tốc vào hai mặt trời của Ravigneaux qua ly hợp A và B; ly hợp E nối thẳng trục vào với cần dẫn Ravigneaux; phanh C giữ mặt trời lớn, phanh D giữ cần dẫn) và bảng phần tử đóng. **[V]**
2. Wikipedia, "ZF 6HP transmission" (https://en.wikipedia.org/wiki/ZF_6HP_transmission): số răng và tỉ số của 6HP26. **[V]**
3. Willis, công thức bộ hành tinh: (ω_S − ω_C)/(ω_R − ω_C) = −Z_R/Z_S (đơn) — sách giáo khoa cơ khí; dùng để kiểm lại mọi tỉ số trong `at-time.js` (`solveGear`). **[C]**

### Số răng (6HP26) [V]
| bộ | mặt trời | vành răng | ghi chú |
|---|---|---|---|
| hành tinh đơn (trước) | S1 = 37 (cố định vào vỏ) | R1 = 71 (nối trục vào/tua-bin) | 4 bánh răng hành tinh |
| Ravigneaux | S2 = 31 (mặt trời nhỏ, ăn bánh răng ngắn); S3 = 38 (mặt trời lớn, ăn bánh răng dài) | R3 = 85 (nối trục ra) | 3 dài + 3 ngắn |

Điều kiện lắp được (số răng chia hết cho số bánh hành tinh): (37+71)/4 = 27, (38+85)/3 = 41, (85−31)/3 = 18 → đều nguyên. **[C]**
Bánh răng dài 23 răng, bánh răng ngắn 19 răng: chọn để khớp khoảng cách tâm với mô-đun 2,1 mm (dịch chỉnh nhẹ) — **[E]** (chi tiết hình học, không có trong nguồn).

### Động học [C]
- Bộ trước: mặt trời đứng yên, vành răng = trục vào → cần dẫn C1 = 71/(71+37) = **0,657 × trục vào** (giảm tốc 1,52 : 1 — số chính cảnh 7).
- Ravigneaux (C = cần dẫn chung, R = vành răng = trục ra):
  - S2 − C = (85/31)(R − C) (qua bánh răng ngắn + dài, cùng chiều vành)
  - S3 − C = −(85/38)(R − C)
- Mỗi số đóng 2 phần tử → 2 điều kiện, cùng 2 phương trình trên → giải được tốc độ của mọi bộ phận (`solveGear` trong at-time.js); mọi bánh răng trong hình quay đúng tỉ lệ này, pha răng tính theo từng cặp ăn khớp nên răng luôn khớp.

### Bảng phần tử đóng và tỉ số
A: ly hợp C1 → S2 · B: ly hợp C1 → S3 · E: ly hợp trục vào → cần dẫn Ravigneaux · C: phanh giữ S3 · D: phanh giữ cần dẫn Ravigneaux.

| số | A | B | E | C | D | tỉ số (nguồn) [V] | tính lại [C] |
|---|---|---|---|---|---|---|---|
| 1 | ● | | | | ● | 4,171 | 4,171 |
| 2 | ● | | | ● | | 2,340 | 2,340 |
| 3 | ● | ● | | | | 1,521 | 1,521 |
| 4 | ● | | ● | | | 1,143 | 1,143 |
| 5 | | ● | ● | | | 0,867 | 0,867 |
| 6 | | | ● | ● | | 0,691 | 0,691 |
| R | | ● | | | ● | −3,403 | −3,403 |

(Dấu thập phân trên màn hình viết kiểu Việt: 4,17 : 1, 2,34 : 1, 1,52 : 1, 1,14 : 1, 0,87 : 1, 0,69 : 1, −3,40 : 1.)

## Biến mô
- Bánh bơm (gắn vỏ, quay theo máy), tua-bin (nối trục vào), stato trên khớp một chiều (con lăn), ly hợp khoá ép tua-bin vào vỏ khi chạy đều — cấu tạo chuẩn của biến mô ô tô (Wikipedia "Torque converter"). **[V]**
- Hệ số nhân mô-men lúc tua-bin đứng yên ("stall torque ratio") thường ≈ 1,8–2,5 với xe con → trên màn hình "≈ 2×". **[E]**
- Số cánh và hình học (vòng 3, theo TECHSPEC.md A1 của kiểm định viên): bơm 31 cánh (góc cánh 0° → −15°), tua-bin 29 (+35° → −55°), stato 16 cánh hình cánh máy bay (100° → 25°) lấp vòng trong của xuyến, khớp một chiều con lăn; xuyến dẹt hình elip (bán trục 36 × 46 mm, lõi × 0,38); giảm chấn 8 lò xo xoắn tiếp tuyến r ≈ 80 mm — **[E]** (giá trị hay gặp, không lấy từ một hộp cụ thể).
- Quy tắc stato (TECHSPEC B5): ν = n_tua-bin / n_bơm < 0,85 → khớp một chiều giữ stato (đứng yên, nhân mô-men; tô đỏ); từ ν ≈ 0,85 tới 0,93 stato nhả dần và quay tự do (điểm ghép). **[V]** về nguyên lý, ngưỡng **[E]**.
- Dòng dầu: 24 dải, tốc độ vòng quanh lõi Ω = 2π·1,5·(n_bơm − n_tua-bin) (tỉ lệ với độ trượt), trôi theo góc với cánh đang đi qua — minh hoạ **[E]**.
- Máy nổ không tải ≈ 750 vòng/phút — **[E]**.

## Con số khác
- Dầu hộp số ≈ 9 lít (6HP26 đổ đầy cỡ 9–10 lít) — **[E]**, ghi "≈ 9 lít".
- Cú máy liền: số 1, xe bò chậm ≈ 8 km/h (lốp bán kính 0,33 m, truyền lực cuối 3,15 — minh hoạ): trục ra 3,4 vòng/s, tua-bin = 4,171 × 3,4 ≈ 14,1 vòng/s (845 vòng/phút), máy ≈ 1.400 vòng/phút (ν ≈ 0,6: biến mô còn nhân mô-men, stato bị giữ). **[C]** trên giả định **[E]**. Hình chạy đúng tốc độ thật này từ 49,6 tới 51,4 s; trước và sau đó chậm đúng 40 lần.
- Bố trí dọc trục và bán kính (TECHSPEC A0, theo sơ đồ 6HP): bộ hành tinh trước m = 1,7 mm trong tang trống A; Ravigneaux m = 2,1 mm, bánh răng dài 23 răng dịch chỉnh x = +0,25 (S3–L = L–R = 30,75 m, L–SH = 21,25 m → góc lệch bánh ngắn 43,3°). Đĩa A/E: r 64,5–85,5 mm; B: 60–79,5 mm; C/D: 103,5–127,5 mm — **[E]** theo tỉ lệ đường kính vỏ.
- Cảnh 13: tăng tốc 2,8 m/s², lên số ở 1.800 vòng/phút → các lần sang số ≈ 84,5 / 85,8 / 87,4 / 89,0 / 90,9 s; vòng tua sau khi lên số = vòng tua trước × (tỉ số mới / tỉ số cũ), ví dụ 1→2: 1.800 × 2,340/4,171 ≈ 1.010 vòng/phút. **[C]** trên giả định **[E]** (pill "minh hoạ").
- Hộp van: 6 van điện từ, dầu đi theo rãnh tới piston ly hợp — số van là minh hoạ **[E]**; nguyên lý (máy tính hộp số điều khiển van điện từ → áp suất dầu đóng/mở ly hợp, phanh) **[V]** (Wikipedia "Automatic transmission", mục Hydraulic system / Electronic control).

## Phim lồng tiếng "thử lắp từng món" (bổ sung)
- **Ba bánh hành tinh ở bộ trước (sai lệch có chủ ý, ghi rõ):** hộp 6HP thật có **4** bánh hành tinh ở bộ trước (bảng trên, TECHSPEC A2). Lời thoại (đã chốt, không đổi) nói "ba bánh nhỏ", nên hình vẽ 3 bánh để khớp lời. Điều kiện lắp vẫn thoả: (37 + 71)/3 = 36 → nguyên **[C]**. Động học không đổi: số bánh hành tinh không ảnh hưởng tỉ số (C1 = 71/108 × trục vào, 1,52 : 1). Đây là chỗ lời thoại khác xe thật; nên sửa lời ("mấy bánh nhỏ") nếu thu lại.
- "Gần gấp đôi" lực kéo (cảnh stato): hệ số nhân mô-men lúc xe đứng ≈ 1,8–2,5 → đúng **[V]** về cỡ, **[E]** về con số; màn hình ghi "≈ 2×".
- "Khoẻ hơn khoảng một lần rưỡi": 108/71 = 1,521 **[C]** (giữ mặt trời, quay vành, lấy ra ở cần dẫn).
- Số 1 = A + D, số 2 = nhả D ép C, lùi = B + D: khớp bảng trên **[V]**. Trong cảnh "đổi số", tỉ số đọc từ tốc độ vẽ ra (trục vào / vành ra) khớp bảng tới 3 chữ số; mỗi số đúng 2 chồng đĩa sáng (kiểm bằng script, xem README).
- Bố cục sân khấu "lắp từng món" là minh hoạ: khúc máy thu nhỏ 0,65 lần, bánh xe bán kính 0,2 m đặt ngay sau trục ra (thật ra còn vi sai, láp); các trục trơn ở cảnh đầu và cảnh biến mô là trục minh hoạ, không có trong hộp số thật **[E]**.
- Cặp bánh răng trơn (cảnh "va gãy răng"): mô-đun 4 mm, 24 và 36 răng, thân khai thật — minh hoạ việc gài bánh răng đang quay không có đồng tốc **[E]**.
- Quạt bàn, kẹp cứng, dấu đếm trên vành và cần dẫn: đạo cụ minh hoạ.
- Tốc độ trong phim là tốc độ chậm lại để nhìn rõ răng (góc trên ghi "chậm lại"); tỉ lệ giữa các bộ phận luôn đúng Willis.
