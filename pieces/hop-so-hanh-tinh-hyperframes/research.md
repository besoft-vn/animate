# Nghiên cứu: Hộp số hành tinh trong máy khoan pin 2 tốc độ

Ký hiệu: [V] đã kiểm chứng (có URL) · [C] tự tính (có phép tính) · [E] ước lượng (KHÔNG trình bày như sự thật)
Quy ước: S = số răng bánh răng mặt trời, P = bánh răng hành tinh, R = vành răng, N = số bánh hành tinh.

## 1. Máy khoan cụ thể
- DeWalt DCD771 (20V MAX, chổi than, 2 tốc độ): không tải 0–450 / 0–1.500 v/ph, 16 nấc ly hợp, 300 W. [V] https://www.dewalt.com/products/power-tools/drills/drills-and-hammer-drills/20v-max-lithium-ion-compact-drilldriver-kit/dcd771c2 ; https://service.dewalt.co.uk/BD/GB/en-GB/Product/ProductDetail?id=34500
- Makita XFD131 (18V LXT, không chổi than): 0–500 / 0–1.900 v/ph. [V] https://makitatools.com/products/details/XFD131
- Tốc độ động cơ: hãng KHÔNG công bố. Một trang kỹ thuật (nguồn yếu, kiểu marketing) nêu 15.000–25.000 v/ph không tải, tổng tỷ số 20:1–100:1. https://www.firgelliauto.com/blogs/mechanisms/portable-electric-motor-drill-plant → coi là [E] ≈ 20.000 v/ph.
- Tỷ số giữa hai cấp (không phụ thuộc tốc độ động cơ) [C]: DCD771 1500/450 = 3,33; XFD131 1900/500 = 3,8.
  → Đây chính là tỷ số của tầng được "gạt" (tầng đó chuyển giữa giảm tốc và 1:1).
- Tổng tỷ số nếu động cơ 20.000 v/ph [C, dựa trên giả định E]: DCD771 thấp 20000/450 ≈ 44:1, cao 20000/1500 ≈ 13:1; XFD131 thấp 40:1, cao ≈ 10,5:1.

## 2. Cấu trúc hộp số
- Thường 3 tầng hành tinh nối tiếp: bánh mặt trời tầng 1 = bánh răng trên trục động cơ; giá hành tinh tầng 1 dẫn bánh mặt trời tầng 2, v.v.; giá tầng cuối dẫn trục ra/đầu kẹp. [V] patent Black & Decker US6431289 (hộp số 3 tầng, 3 tốc độ): https://patents.google.com/patent/US6431289B1/en ; video mô tả "3 tầng nối tiếp": https://www.dailymotion.com/video/x9kn1d8
- Cơ cấu đổi tốc: vành răng của một tầng trượt dọc trục. [V] US6431289 (link trên):
  - Vành răng khóa vào vỏ (không quay) → tầng đó giảm tốc 1+R/S → TỐC ĐỘ THẤP (số 1).
  - Vành răng nhả khỏi vỏ và ăn khớp với giá hành tinh → cả tầng quay liền khối 1:1 → TỐC ĐỘ CAO (số 2).
  - Patent khác cũng mô tả ống trượt ăn khớp giá hành tinh và vành răng của tầng 1 để chọn chế độ. [V] https://patents.google.com/patent/US6796921
  - Tầng nào được gạt thay đổi theo hãng (US6431289 gạt tầng 2 và 3). Với máy 2 tốc độ cụ thể nào đó: [E] thường là tầng giữa.
- Ly hợp (vòng chỉnh lực siết): mặt vành răng của một tầng có các gờ/rãnh dốc (~18°); chốt + lò xo ép vào mặt đó. Vặn vòng ly hợp = nén lò xo nhiều/ít. Khi mô-men vượt ngưỡng, vành răng TRƯỢT QUAY so với vỏ, chốt nhảy qua gờ (tiếng "tạch tạch"), trục ra dừng. [V] US6431289 (ly hợp trên vành răng tầng 1); ý tương tự ở patent Milwaukee: https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9494200
  → Ý nghĩa: vành răng phải đứng yên thì mới truyền lực; cho nó quay tự do = "nhả" truyền động.

## 3. Số răng và công thức
- Điều kiện đồng trục (cùng mô-đun, không dịch chỉnh): R = S + 2P. [V] https://www.firgelliauto.com/blogs/mechanisms/epicyclic-train-form-1 ; https://en.wikipedia.org/wiki/Epicyclic_gearing
- Điều kiện lắp đều N bánh hành tinh: (S + R)/N là số nguyên. [V] https://e-university.tu-sofia.bg/e-conf/files/169/paper_10.47978@TUS.2022.72.01.006.pdf
- Số bánh hành tinh thường 3–6 (tài liệu VN, ĐH Công nghiệp HN). [V] https://khcn.haui.edu.vn/media/29/uffile-upload-no-title29805.pdf ; máy khoan thường 3 bánh/tầng [E].
- Số răng thực tế của máy khoan: không tìm được nguồn teardown đáng tin có đủ S/P/R. Bánh răng động cơ thường nhỏ (~8–14 răng) [E]. Không hiển thị số răng "thật" của hãng nào.
- Kiểm tra bộ minh họa S=24, P=18, R=60, N=3 [C]:
  - 24 + 2×18 = 60 ✓ ; (24+60)/3 = 28 ✓ (lắp đều được). HỢP LỆ.
  - Vành răng cố định, vào mặt trời, ra giá: 1 + R/S = 1 + 60/24 = 3,5 (giảm tốc) ✓ — nằm giữa 3,33 và 3,8 của máy thật, rất hợp lý.
  - Giá cố định, vào mặt trời, ra vành: −R/S = −60/24 = −2,5 (đảo chiều, giảm tốc).
  - Mặt trời cố định, vào giá, ra vành: 1 + S/R = 1 + 24/60 = 1,4 → vành quay nhanh hơn 1,4 lần (tăng tốc/overdrive). Ngược lại vào vành ra giá: 60/84 ≈ 0,714 → giảm 1,4 lần.
  - Khóa hai khâu bất kỳ với nhau: 1:1 (cả bộ quay liền khối).
- Hai tầng 3,5 nối tiếp = 12,25:1; ba tầng = 42,9:1 [C] (minh họa; khớp vùng 40–44:1 ở mục 1 nếu động cơ ~20.000 v/ph [E]).

## 4. Phương trình Willis
- (ωs − ωc)/(ωr − ωc) = −R/S. [V] https://en.wikipedia.org/wiki/Epicyclic_gearing ; dạng tương đương trong patent USPTO (tỷ số tĩnh −zR/zS).
- Bánh hành tinh so với giá: (ωp − ωc)/(ωs − ωc) = −S/P ; (ωp − ωc)/(ωr − ωc) = +R/P. [V] cùng nguồn Wikipedia.
- Bộ minh họa, vành cố định, ωs = 1 [C]: ωc = 1/3,5 = 0,2857.
  ωp − ωc = −(24/18)(1 − 0,2857) = −0,952 (quay ngược chiều so với giá).
  Kiểm tra qua vành: (0 − 0,2857)×60/18 = −0,952 ✓. Tốc độ tuyệt đối ωp = 0,2857 − 0,952 = −0,667.
  → Khi động cơ quay 3,5 vòng: giá quay 1 vòng cùng chiều; mỗi bánh hành tinh tự quay ≈ 3,33 vòng ngược chiều so với giá.

## 5. Ứng dụng khác
- Hộp số tự động ô tô: bộ Ravigneaux (2 bộ hành tinh chung 1 giá), bộ Simpson. [V] https://en.wikipedia.org/wiki/Ravigneaux_planetary_gearset
- Toyota Prius (bộ chia công suất, mọi thế hệ): mặt trời 30, hành tinh 23, vành 78 (số liệu Toyota trích lại trên diễn đàn). [V, nguồn thứ cấp] https://prius.ecrostech.com/original/Understanding/PowerSplitDevice.htm ; https://priuschat.com/goto/post?id=839395
  Lưu ý [C]: 30 + 2×23 = 76 ≠ 78 → bánh răng dịch chỉnh (profile shift); KHÔNG dùng Prius để minh họa R = S + 2P.
- Moay-ơ líp nhiều tầng xe đạp (Shimano Nexus: các bộ hành tinh nối tiếp trong moay-ơ). [V] https://en.wikipedia.org/wiki/Shimano_Nexus
- Hộp số tuabin gió: các tầng hành tinh răng nghiêng chịu tải rất lớn, tăng tốc rotor chậm lên máy phát. [V] https://uspto.report/patent/app/20210277876

## 6. Thuật ngữ tiếng Việt
- Sun gear: "bánh răng mặt trời" (phổ biến nhất, sách ô tô/hộp số tự động); giáo trình cơ khí dùng "bánh (răng) trung tâm". [V] https://muaban.net/blog/banh-rang-hanh-tinh-141138/ ; HaUI (link trên)
- Planet gear: "bánh răng hành tinh" (thống nhất mọi nguồn). [V] như trên
- Ring gear: "bánh răng bao" (tài liệu ô tô, đào tạo Toyota) hoặc "vành răng"; giáo trình cơ khí: "bánh (răng) vòng". [V] muaban.net, HaUI. "Vành răng" dễ hiểu nhất cho khán giả phổ thông [E].
- Planet carrier: "cần dẫn" (phổ biến nhất trong tài liệu ô tô); giáo trình cơ khí: "cần". "Giá hành tinh" ít gặp hơn nhưng dễ hiểu. [V] muaban.net, HaUI
- Gợi ý cho video: bánh răng mặt trời · bánh răng hành tinh · vành răng (bánh răng bao) · cần dẫn.

## 7. Âm thanh (tiếng rít bánh răng)
- Tần số ăn khớp (GMF) của tầng hành tinh dùng tốc độ TƯƠNG ĐỐI so với giá: f = S × (ns − nc) = R × nc (vành cố định). [V] khái niệm GMF: https://en.wikipedia.org/wiki/Epicyclic_gearing (động học); áp dụng là [C].
- Giả định [E]: động cơ 20.000 v/ph = 333,3 v/s; tầng 1 = bộ minh họa S=24, R=60.
  [C] nc = 333,3/3,5 = 95,2 v/s; f = 60 × 95,2 = 24 × (333,3 − 95,2) ≈ 5.714 Hz ≈ 5,7 kHz.
  (Cách tính ngây thơ 24 × 333,3 = 8.000 Hz là SAI cho bộ hành tinh vì giá cũng quay.)
- Với bánh động cơ nhỏ hơn, ví dụ S=12, R=48 (tỷ số 5) [C]: 12 × 333,3 × 0,8 = 3.200 Hz. → Tiếng rít thực tế khoảng vài kHz [E].

## Số liệu an toàn để hiện trên màn hình
- "0–450 / 0–1.500 v/ph" (DeWalt DCD771) hoặc "0–500 / 0–1.900 v/ph" (Makita XFD131) [V]
- Tỷ số giữa hai cấp ≈ 3,3–3,8 [C từ số liệu V]
- Bộ minh họa: 24 / 18 / 60 răng, 3 bánh hành tinh; 24 + 2×18 = 60; (24+60)/3 = 28 [C]
- Tỷ số: vành cố định 1 + 60/24 = 3,5 · cần dẫn cố định −2,5 · mặt trời cố định ×1,4 · khóa liền 1:1 [C]
- 3 tầng × 3,5 ≈ 43:1 (ghi rõ "minh họa") [C]
- Phương trình Willis (ωs − ωc)/(ωr − ωc) = −R/S [V]
- Prius 30/23/78 chỉ nên hiện kèm chú thích "dịch chỉnh" hoặc bỏ qua [V thứ cấp]
- KHÔNG hiện như sự thật: tốc độ động cơ 20.000 v/ph, tần số rít 5,7 kHz, số răng "thật" của máy khoan (đều là [E]/[C trên giả định]).
