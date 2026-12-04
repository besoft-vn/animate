# Mũi may thắt nút: máy may tạo mũi như thế nào (nghiên cứu cho hoạt hình 45–50 s)

Ký hiệu: [V] có nguồn kèm URL · [C] tính toán (có ghi phép tính) · [E] ước lượng (dùng cho dựng hình, không đưa lên màn hình như số liệu đã kiểm chứng)

## 0. Máy được chọn: JUKI DDL-8700 (máy may công nghiệp 1 kim mũi thắt nút, móc xoay)
Lý do chọn: đây là máy 1 kim mũi thắt nút phổ biến nhất ở các xưởng may Việt Nam, và là máy duy nhất có thông số chính thức (hành trình, tốc độ, khe hở móc, độ cao răng cưa) công bố công khai.
Nguồn S1 = tờ thông số JUKI (PDF) https://www.college-sewing.co.uk/pub/media/productfileupload/d/d/ddl8700.pdf
Nguồn S2 = trang sản phẩm JUKI https://juki.com/ddl-8700
Nguồn S3 = sách hướng dẫn sử dụng DDL-8700 (tr. 9–10 của sách) https://manualslib.com/manual/884997/Juki-Ddl-8700.html?page=11 và ?page=12

| Thông số | Giá trị | Tag |
|---|---|---|
| Tốc độ may tối đa | 5.500 mũi/phút (bản H/A: 4.000) | [V] S1, S2 |
| Hệ kim | DB×1 (#14, Nm90), dải #9–#18 | [V] S1, S2 |
| Hành trình trụ kim | 30,7 mm (bản H: 35 mm) | [V] S1 |
| Độ dài mũi may | 0–5 mm (tối đa 5 mm) | [V] S1, S2 |
| Độ dài mũi mặc định cho hoạt hình | 2,5 mm (≈ 4 mũi/cm) | [E] |
| Nâng chân vịt | bằng tay 5,5 mm; bằng gối 13 mm | [V] S1 |
| Răng cưa (feed dog) | 4 hàng (3 hàng), cấp vải kiểu "drop feed" bốn chuyển động | [V] S1 |
| Độ cao răng cưa trên mặt nguyệt | 0,75–0,85 mm (theo bảng trong hình của sách; chữ trong sách không ghi rõ đại lượng) | [V] S3 p.11 |
| Thoi/móc | móc xoay toàn vòng (full-rotary), tự tra dầu, trục ngang | [V] S1 |
| Khe hở mũi móc – kim | 0,04–0,10 mm (bản H/L: 0,06–0,17 mm) | [V] S3 p.11 |
| Tỉ số móc : trục chính | 2 : 1 (móc quay 2 vòng mỗi mũi) | [V] https://www.firgelliauto.com/blogs/mechanisms/sewing-machine-rotary-hook ; sổ tay PIA: "Hook makes 2 rotations for each cycle of needle bar" https://www.apf.com.au/ArticleDocuments/1211/2007%20PIA-Sewing-WS.pdf.aspx (đọc qua đoạn trích của kết quả tìm kiếm, máy chủ trả 403) |

Số suy ra:
- Số mũi mỗi giây: 5500/60 = **91,7 mũi/s** [C]
- Thời gian một mũi: 60/5500 = **10,9 ms** [C]
- Tốc độ móc: 2 × 5500 = 11.000 vòng/phút = **183 vòng/s** [C]
- Tốc độ trung bình của kim: 2 × 30,7 mm × 91,7/s = **5,6 m/s** [C]
- Hệ số làm chậm nếu kéo 1 mũi ra 8 s trên màn hình: 8 / 0,0109 ≈ **730×** [C]

## 1. Hành trình kim (cơ cấu tay quay – con trượt), 0° = kim ở điểm chết trên (TDC)
- Bán kính tay quay r = 30,7/2 = 15,35 mm [C]. Tỉ số thanh truyền λ = L/r không được công bố; dùng **λ ≈ 3,5** (L ≈ 54 mm) [E].
- Độ cao kim tính từ điểm chết dưới: y(θ) = r·cosθ + √(L² − r²sin²θ) − (L − r) [C, công thức tay quay – con trượt chuẩn].
- Kim tới **điểm chết dưới (BDC) ở 180°** [C].
- y(90°) = y(270°) ≈ 13,1 mm trên BDC, tức hơn một nửa hành trình, do ảnh hưởng của thanh truyền [C].
- Lưu ý dựng hình: thời gian kim nằm dưới mặt nguyệt ngắn hơn rất nhiều so với thời gian nằm trên.

## 2. Thời điểm trong một vòng trục chính (λ = 3,5; mọi góc là [C] từ công thức trên trừ khi có ghi khác)
| Góc | Sự kiện | Tag |
|---|---|---|
| 0° | Kim ở điểm cao nhất; vòng chỉ của mũi trước đã được siết; răng cưa đang ở giữa nhịp cấp vải | [C]/[E] |
| ~106° | Lỗ kim đi xuống ngang mặt nguyệt; răng cưa chìm xuống ngang mặt nguyệt cùng lúc. Đây là quy tắc chỉnh chuẩn của JUKI: "the top surface of feed dog and the top end of needle eyelet are flush with the top surface of throat plate". Góc tính với giả định đỉnh lỗ kim nằm ~9 mm dưới mặt nguyệt khi kim ở BDC [E] | quy tắc [V] S3 p.12; góc [C] |
| 180° | Kim ở BDC | [C] |
| 180→218° | Kim nhích lên 2,2–2,4 mm. Ma sát với vải giữ phần chỉ ở phía rãnh ngắn lại, nên chỉ phồng thành một **vòng chỉ** ở phía có vát (scarf), ngay trên lỗ kim | độ nâng: 2,4 mm [V] (AMF LW 7001: "When the needle rises 2.4 mm above from the bottom dead point, the rotary hook point should be 1-1.5 mm above the needle eye" https://www.manualslib.com/manual/3430393/Amf-Lw-7001.html ; Mitsubishi cũng ghi 2,4 mm https://manualslib.com/manual/1848231/Mitsubishi-Electric-Lt2-2250-B1t.html?page=12 ); cơ chế vòng chỉ [V] patent US3447499A https://patents.google.com/patent/US3447499A/en |
| **~218°** | **Mũi móc đi qua tâm kim** (độ nâng 2,4 mm ⇒ 217,9°; 2,2 mm ⇒ 216,3°), cách mép trên lỗ kim 1–1,5 mm, khe hở 0,04–0,1 mm, rồi móc lấy vòng chỉ | [C]; khe hở [V] S3 |
| 218→~330° | Móc kéo vòng chỉ mở rộng và trượt vòng qua thuyền (bobbin case), tức là vòng quanh chỉ dưới. Cần giật chỉ đi xuống để thả chỉ cho vòng | [E] |
| ~254° | Lỗ kim ra khỏi vải đi lên; răng cưa nhô lên khỏi mặt nguyệt (đối xứng với 106°) | [C]/[E] |
| ~300–340° | Vòng chỉ tuột khỏi thuyền ở phía đối diện; cần giật chỉ giật lên nhanh | [E] |
| ~0–30° (tiếp) | **Cần giật chỉ ở điểm cao nhất** và siết mũi chỉ, kéo điểm thắt vào giữa lớp vải. Các nguồn mâu thuẫn nhau ("lúc kim ở đỉnh" hay "vừa lúc kim bắt đầu đi xuống"); không có tài liệu hãng | [E] https://sewingmachineman.substack.com/p/the-reason-for-thread-nests-on-the |
| 38° (= 218° + 180°) | Mũi móc đi qua vị trí kim lần thứ hai (vòng quay không tải của tỉ số 2:1), lúc kim đã ở trên cao | [C] |

Răng cưa (bốn chuyển động, mỗi mũi một chu trình): lên khỏi mặt nguyệt (~254°) → đẩy vải về phía sau một đoạn bằng độ dài mũi khi kim ở ngoài vải (~254°→~106°, giữa nhịp quanh 0°) → chìm xuống (~106°) → trở về phía trước dưới mặt nguyệt khi kim đang ở trong vải (~106°→254°). Thứ tự bốn chuyển động [V] https://en.wikipedia.org/wiki/Feed_dog ; các góc [C]/[E]. Chân vịt luôn ép vải xuống răng cưa (lực lò xo) [V] (Wilson 1854, cùng trang).

## 3. Móc xoay so với móc lắc/thuyền đặt nằm
- DDL-8700: móc xoay toàn vòng, **trục ngang, mặt móc đứng**, quay 2 vòng mỗi mũi [V] (xem bảng). Vòng thứ nhất bắt và đưa vòng chỉ quanh thuyền, vòng thứ hai không tải.
- Móc lắc (oscillating, ví dụ máy gia đình Singer 15-class) quay qua lại, 1 chu kỳ mỗi vòng trục chính [V] sổ tay PIA (URL ở trên, qua đoạn trích tìm kiếm).
- Máy gia đình thuyền đặt nằm (drop-in) dùng móc xoay nằm ngang. Không áp dụng cho máy được chọn, nên không đưa vào hoạt hình.
- Đường đi của vòng chỉ: mũi móc vào vòng chỉ ở phía vát, kéo vòng xuống và vòng quanh rổ móc. Thuyền đứng yên (được chặn bằng ngón chặn, có khe cho chỉ đi qua), nên vòng chỉ trùm qua toàn bộ thuyền và ôm chỉ dưới đúng một lần, rồi tuột khỏi đuôi móc. Cần giật chỉ kéo phần chỉ thừa lên [V] https://en.wikipedia.org/wiki/Lockstitch ; mô tả "taken along by the rotary hook beak over the basket" [V] US3447499A.

## 4. Vì sao gọi là "mũi thắt nút" (lockstitch, ISO 4915 kiểu 301)
- Hai sợi chỉ, chỉ trên và chỉ dưới, "khóa" (quấn) vào nhau trong lỗ kim trên vải [V] https://en.wikipedia.org/wiki/Lockstitch
- Lý tưởng là điểm thắt nằm **giữa chiều dày lớp vải**. Lực căng hai chỉ cân bằng thì không sợi nào kéo được điểm thắt ra mặt vải [V] cùng nguồn.
- Hệ quả để minh họa: chỉ trên căng quá thì chỉ dưới nổi lên mặt trên; chỉ trên lỏng quá thì chỉ trên nổi vòng ở mặt dưới (rối chỉ "tổ chim") [E/V] https://sewingmachineman.substack.com/p/the-reason-for-thread-nests-on-the
- Mặt trên và mặt dưới nhìn giống nhau (mỗi mặt là một đường chỉ liền) [E].

## 5. Lượng chỉ và lực căng
- Coats: kiểu 301 tốn **2,5 cm chỉ cho mỗi cm đường may** (50% chỉ trên, 50% chỉ dưới) ở mật độ 7 mũi/cm; cộng thêm 10–15% hao hụt [V] https://coats.com/en/?p=13061 (theo bản sao hướng dẫn tiêu hao chỉ của Coats)
- Với mũi 2,5 mm: 2,5 × 2,5 = 6,25 mm chỉ mỗi mũi, khoảng **3,1 mm chỉ trên + 3,1 mm chỉ dưới** [C], áp tỉ lệ đo ở 7 mũi/cm cho 4 mũi/cm nên sai số vài phần trăm.
- Tuy chỉ tiêu tốn ít như vậy, vòng chỉ trên phải mở to để trùm qua thuyền. Chu vi khoảng π × ~22 mm ≈ 70 mm chỉ được kéo ra rồi thu về trong mỗi mũi [E] (đường kính thuyền ~20–22 mm [E]).
- Lực căng: núm căng chỉ trên vặn theo chiều kim đồng hồ là tăng; lò xo cần giật có chỉnh được hành trình và áp lực [V] S3 p.10. Không có số đo lực (N) từ nguồn hãng nên không đưa lên màn hình.
- Amann: tăng mật độ từ 4 lên 6 mũi/cm làm lượng chỉ tăng khoảng 15% [V] https://knowledgehub.amann.com/amann-wiki/stitch-types-sewing-thread-requirement/

## 6. Chi tiết đáng nhớ có thể đưa lên màn hình
1. "Hơn 90 mũi mỗi giây": 5.500 mũi/phút = 91,7 mũi/s [V+C] (S2)
2. "Móc quay 11.000 vòng/phút, nhanh gấp đôi kim" [C] (2:1 [V])
3. "Mỗi mũi chỉ mất 11 phần nghìn giây" [C]
4. "Mũi móc lướt sát kim chỉ 0,04–0,1 mm, mỏng hơn một sợi tóc" [V] S3 (tóc ~0,05–0,1 mm [E])
5. Elias Howe nhận bằng sáng chế Mỹ số 4.750 ngày 10/9/1846 cho máy may mũi thắt nút: kim có lỗ ở đầu nhọn, thoi bên dưới vải, cấp vải tự động [V] https://en.wikipedia.org/wiki/Elias_Howe
6. 1845: máy của Howe may xong 5 đường may trước khi 5 thợ may tay hoàn thành một đường [V] https://historycambridge.org/innovation/Sewing%20Machine.html ; Smithsonian https://www.si.edu/object/nmah_630930 (con số "250 mũi/phút" chỉ có một nguồn, không dùng)
7. Allen B. Wilson: móc xoay 1851; cấp vải bốn chuyển động, bằng sáng chế Mỹ 12.116 ngày 19/12/1854 [V] https://en.wikipedia.org/wiki/Allen_B._Wilson
8. Kim máy có lỗ xỏ chỉ ở đầu nhọn, ngược với kim khâu tay có lỗ ở đuôi [V] (Howe, mục 5)

## 7. Ghi chú cho dựng hình
- Thứ tự trong hoạt hình: kim xuống (0→180°) → nâng 2,4 mm tạo vòng chỉ → mũi móc bắt vòng chỉ (218°) → vòng chỉ trùm qua thuyền → tuột → cần giật chỉ siết mũi (~0–30°) → răng cưa đẩy vải 2,5 mm.
- Ba góc chủ chốt dùng làm keyframe: 180° (BDC), 218° (móc bắt chỉ), ~0–30° (cần giật chỉ ở đỉnh). Răng cưa ở trên mặt nguyệt khoảng 254°→106°.
- Độ tin cậy thấp nhất: góc cần giật chỉ ở đỉnh và khoảng thời gian vòng chỉ đi quanh thuyền đều là [E]. Chỉ diễn tả định tính, không ghi số độ lên màn hình.
