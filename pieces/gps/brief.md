# Brief — GPS biết bạn đang ở đâu? (2026-12-04)

- **Idea (một câu):** Điện thoại không gửi gì lên vệ tinh — nó chỉ NGHE giờ mà hơn ba mươi vệ tinh mang đồng hồ nguyên tử liên tục phát; đo tín hiệu bay mất bao lâu → ra khoảng cách → giao các mặt cầu; vệ tinh thứ tư giải luôn sai số đồng hồ rẻ của điện thoại.
- **Device:** một điện thoại dưới bầu trời đi một vòng: chỉ nghe → đo → giao mặt cầu → lệch → chốt; kết bằng chính hình mở đầu nhưng màn hình hiện ghim vị trí vàng.
- **Format:** F5 fixed-hero journey. Hero = sinh vật pi (piHero) ở HOME = [860, 1130, 80] (góc dưới phải), theo dõi, phản ứng. 4 morph (→sats, →clock, →travel, →end), một SƠ ĐỒ liên tục travel→dist→sphere→three→err (nối tiếp, không bridge), 1 SLAM (cắt cứng) vào "four" tại 44,5 s.
- **Style:** math (manim): nền gần đen phẳng, nét vector sạch, chữ serif Written, không grain/boil/sao lấm tấm. Chữ ≥ 50 px, x 60–940, nội dung y 380–1250, không gì quan trọng dưới y 1260.
- **Màu = nghĩa** (props.js COL): xanh dương = tín hiệu vệ tinh; vàng = thời gian/đồng hồ; teal = khoảng cách & mặt cầu; đỏ = sai số; vàng cam (gold) = vị trí của bạn (ghim); xám = vệ tinh, điện thoại, mặt đất; xanh pi = hero.

## Beat table (era từ voice.json; giây)
| id | era | câu thoại | hình | ranh giới vào | owner |
|---|---|---|---|---|---|
| hook | 0–6,75 | Điện thoại của bạn không hề gửi gì lên vệ tinh GPS. Nó chỉ lặng lẽ lắng nghe. | Điện thoại lớn giữa-trái (≈x 420, y 950); 3 vệ tinh phía trên (y ≈ 450–560). Trên "gửi gì lên": mũi tên ĐỎ từ điện thoại đi LÊN rồi bị gạch chéo (đỏ). Trên "lắng nghe": các cung sóng XANH đi XUỐNG từ vệ tinh tới điện thoại; trên màn hình biểu tượng tai/nhận. | — | sc-sky |
| sats | 6,75–11,25 | Hơn ba mươi vệ tinh bay quanh Trái Đất, cao hai mươi nghìn ki-lô-mét. | Trái Đất (vòng xám, r≈95, tâm ≈[480,800]) + MỘT vòng quỹ đạo r≈400 (tỉ lệ thật ~4,2×); 6 vệ tinh (đại diện) chạy chậm trên vòng (CÙNG chiều ngược kim đồng hồ). Nhãn "hơn 30 vệ tinh"; ngoặc từ mặt đất tới quỹ đạo "≈ 20 200 km". | morph | sc-sky |
| clock | 11,25–18,5 | Mỗi vệ tinh mang đồng hồ nguyên tử, và liên tục phát: bây giờ là mấy giờ, tôi đang ở đâu. | Cận một vệ tinh (lớn, giữa trên); đồng hồ nguyên tử VÀNG bên cạnh, kim giây chạy; nó phát cung sóng xanh xuống; thẻ tin nhắn Written lần lượt: "giờ phát: 08:00:00,000000" (vàng) và "tôi ở: (x, y, z)" (trắng/xám). | morph | sc-sky |
| travel | 18,5–23,5 | Tín hiệu bay với tốc độ ánh sáng, tới tay bạn sau chừng bảy phần trăm giây. | SƠ ĐỒ (GEO): đường mặt đất (groundArc), bạn tại P (điện thoại nhỏ), S1 phía trên trái. Một xung xanh bay S1 → P (trên "bay"), readout vàng "Δt" đếm 0,00 → 0,07 s khớp với xung, chạm đất trên "bảy phần trăm". Nhãn "c ≈ 300 000 km/s". | morph | sc-geo |
| dist | 23,5–28,5 | Lấy thời gian trễ nhân với tốc độ ánh sáng, ra khoảng cách tới vệ tinh ấy. | Đoạn S1–P sáng teal, nhãn "d"; công thức Written: "d = c × Δt" rồi "≈ 300 000 × 0,07 ≈ 21 000 km". | nối tiếp | sc-geo |
| sphere | 28,5–33,75 | Vậy bạn đang ở đâu đó trên một mặt cầu, có tâm là vệ tinh. | Vòng tròn teal tâm S1 bán kính d (lát cắt của mặt cầu) vẽ dần quanh S1, tô rất nhạt; dấu tâm ở S1; nhãn "mặt cầu". Một chấm hỏi "?" trượt dọc vòng (bạn có thể ở bất cứ đâu trên đó). | nối tiếp | sc-geo |
| three | 33,75–38,25 | Thêm vệ tinh thứ hai, thứ ba, các mặt cầu cắt nhau gần một điểm. | S2 (trên "hai"), S3 (trên "ba") hiện + vòng tròn teal của mỗi cái; ba vòng (giữ cung gần P, phần xa mờ đi) cắt nhau gần P; kính lúp/inset nhỏ quanh P. | nối tiếp | sc-geo |
| err | 38,25–44,5 (lặng 43,5–44,5) | Nhưng đồng hồ điện thoại lệch một phần triệu giây, là sai tới ba trăm mét... | Đồng hồ nhỏ của điện thoại (vàng, có vạch đỏ lệch) cạnh P; cả ba cung chuyển ĐỎ và cùng lớn thêm một chút → không gặp nhau: một tam giác hở nhỏ quanh P (inset phóng to). Readout: "lệch 1 phần triệu giây → sai 300 m" (đỏ). Nhịp lặng: tam giác đỏ nhấp nháy nhẹ, chờ. | nối tiếp | sc-fix |
| four | 44,5–51,25 (SLAM) | Vệ tinh thứ tư giải luôn sai số đồng hồ, và chốt đúng chỗ bạn đứng! | Cắt cứng: cùng sơ đồ + S4 (trái) và cung của nó (đỏ, lệch). Một "núm sửa giờ" (thanh trượt vàng) chạy: CẢ BỐN cung co lại cùng lúc, đổi đỏ → teal, gặp nhau đúng P; ghim vàng cắm xuống P + flash; nhãn "4 vệ tinh: x, y, z + giờ". Hero vui (hop). | SLAM | sc-fix |
| end | 51,25–58 | Vậy đấy: bạn chẳng gửi đi gì cả, chỉ nghe giờ từ bầu trời mà biết mình ở đâu. | Lại cảnh hook, đã khác: không còn mũi tên đỏ; cung xanh đi xuống; màn hình điện thoại là bản đồ đơn giản với ghim vàng; nhãn "≈ 5 m" nhỏ (độ chính xác khi trời thoáng). | morph | sc-sky |

## Sound plan
Pad đêm mát + motif hero; pluck chậm (quỹ đạo); tick nhẹ (đồng hồ); pulse đều trong sơ đồ, chime khi mặt cầu hiện; pad hơi chua ở err; nhịp lặng có nền mỏng + âm dâng nhỏ; payoff = hợp âm nở mềm (attack 0,3 s) + sub nhẹ; pad ấm; motif kết.

## Claims + nguồn (research.md)
- Vệ tinh GPS là "one-way beacons that cannot track you" — archive.gps.gov/policy/privacy.
- Hơn 30 vệ tinh hoạt động (31–32), độ cao ≈ 20 200 km — archive.gps.gov/systems/gps/space.
- Đồng hồ nguyên tử trên mỗi vệ tinh; tín hiệu chứa thời điểm phát + quỹ đạo — PSU GEOG160, Britannica.
- c ≈ 300 000 km/s (NIST); thời gian bay ≈ 0,067–0,086 s → "chừng bảy phần trăm giây" (USDA FS: "something like 0.06 s").
- 1 µs ≈ 300 m (USDA FS). Cần ≥ 4 vệ tinh: 4 ẩn (x, y, z, sai số đồng hồ máy thu) — NOAA, Britannica.
- ≈ 4,9 m cho smartphone khi trời thoáng — archive.gps.gov/systems/gps/performance/accuracy.
- Đơn giản hóa: sơ đồ 2D (vòng tròn = lát cắt mặt cầu); "vệ tinh thứ tư giải sai số đồng hồ" (thực tế cả 4 cùng được giải chung).
