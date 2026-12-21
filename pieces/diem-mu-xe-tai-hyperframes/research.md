# Nghiên cứu: "Điểm mù xe tải: đứng đâu thì tài xế không thấy bạn?" (~70 s, 9:16, không lời đọc, dựng 3D bằng Three.js)
Nhãn: [A] nguồn gốc: quy chuẩn, luật, cơ quan nhà nước (FMCSA, UN/EU, TfL, Bộ GTVT/Bộ Công an), sổ tay lái xe chính thức, bài báo khoa học · [B] nguồn thứ cấp uy tín (báo lớn, trang DOT bang, Wikipedia) · [C] nguồn yếu (trang luật sư/bảo hiểm, tóm tắt tìm kiếm, tài liệu chưa mở được) · [E] ước lượng / tự tính (ghi phép tính). Không đưa số [E] lên màn hình như sự thật; nếu bắt buộc thì dùng "≈" và ghi "minh hoạ".
Người xem: người đi xe máy ở Việt Nam. Việt Nam đi bên phải → tài xế ngồi bên TRÁI, vùng mù lớn là bên PHẢI (cửa phụ), cũng là phía bên trong khi xe rẽ phải.

## 0. Xe tham khảo (giữ như các video trước)
Đầu kéo **6×4 cabin bằng (cab-over, loại HOWO)** + **sơ mi rơ moóc 3 trục 40 ft**, dài **16,9 m**, rộng **2,5 m**. Số lấy từ `pieces/xe-tai-vao-cua-hyperframes/research.md` (XTVC). Không vẽ logo/tên hãng.

| Hạng mục | Giá trị | Nhãn |
|---|---|---|
| Dài toàn bộ / rộng | **16,89 m / 2,50 m** (cabin 2,49 m) | [C/E] XTVC §1 |
| Mũi xe → trục lái | 1,5 m | [E] XTVC |
| Trục lái → tâm cụm cầu sau (chốt kéo) | 3,90 m | [E/C] XTVC |
| Chốt kéo → tâm cụm 3 trục | 8,93 m; rơ moóc dài 12,41 m | [A/B] THACO qua XTVC |
| Chiều cao cabin (nóc) | ≈ 3,2 m | [E] (chưa có bản vẽ hãng) |
| **Mắt tài xế cách mặt đường** | **≈ 2,4 m** (khoảng đo được trên 19 mẫu xe châu Âu: 2,0–2,7 m) | [A] Summerskill & Marshall, Loughborough (qua tóm tắt) + chọn [E] |
| Vị trí mắt tài xế (để đặt camera "ghế lái") | ≈ 1,2 m sau mặt trước cabin, ≈ 0,6 m bên trái đường tâm | [E] |
| Mép dưới kính trước / kính cửa phải | ≈ 1,8–2,0 m trên mặt đường | [E] (cab-over cao; không có số hãng) |
| Người đi xe máy (xe số phổ thông) | xe dài ≈ 1,9 m, rộng ≈ 0,7 m; mắt người lái ≈ 1,4 m, đỉnh mũ ≈ 1,55 m | [E] |
| Rẽ phải 90° (bánh trước ngoài R 12,5 m): bánh rơ moóc ăn vào trong | **≈ 3,6 m**; khớp gập tối đa ≈ 36° | [C mô phỏng] XTVC §3.2 |

## 1. Nguồn
- **FMCSA-NZ** = FMCSA (Bộ GTVT Mỹ), tờ gấp "What is the No-Zone?" (2007), bản lưu tại https://www.knightdalenc.gov/sites/default/files/uploads/nozonebrochure.pdf — đã đọc PDF. Nguyên văn: "SIDE NO-ZONES — Don't 'hang out' on either side of trucks or buses! They have big blind spots on both sides. **If you can't see the driver's face in his side-view mirror, he can't see you.**"; "REAR NO-ZONES — Avoid Tailgating! … trucks and buses have huge No-Zones directly behind them. The truck or bus driver can't see your car back there, and you can't see what's going on ahead of you."; "FRONT NO-ZONES — Pass Safely! Don't cut-in front too soon after passing. Truck and bus drivers need **nearly twice the time and room to stop** as cars. **Look for the whole front of the truck in your rear-view mirror before pulling in front**, and then don't slow down!"; "Truck drivers do not have a rear-view mirror"; "WIDE RIGHT TURNS — Avoid the 'Squeeze Play'! Truck and bus drivers sometimes need to swing wide to the left in order to safely make a right turn. They can't see cars squeezing-in between them and the curb." [A]
- **FMCSA-WEB** = trang FMCSA "Large Blind Spots" (bản lưu 2016) https://webarchive.library.unt.edu/web/20161031222651/https://www.fmcsa.dot.gov/ourroads/large-blind-spots — "limited visibility on all four sides because of large blind spots around the front, back, and sides"; cẩn thận đặc biệt khi xe rẽ, lùi, đổi làn. [A, chỉ qua tóm tắt tìm kiếm; trang không mở được]
- **ODPS** = Ohio Dept. of Public Safety, tờ "Trucking Safety" HSY 7777 (6/2025) https://dam.assets.ohio.gov/image/upload/publicsafety.ohio.gov/hsy7777.pdf — "if the driver can't see the truck mirrors, the truck driver cannot see their vehicle"; "It takes a truck twice as long to stop as a car"; "Directly in front of trucks is another No-Zone. One of the biggest mistakes you can make is to cut in too soon and slow down after passing"; "don't pull in front of the truck unless you can see the whole front of the truck in your rear-view mirror"; "most trailers are 8 1/2 feet wide and can completely hide objects"; con số "35 % of all car and truck fatalities occur in the blind spots" (không ghi nguồn gốc → **không dùng**). [A, cơ quan bang]
- **UDOT** = Utah DOT "Know the No-Zones" https://trucksmart.udot.utah.gov/know-the-no-zones/ — "The front No-Zone area extends **nearly 20 feet** ahead of the truck" (≈ 6 m); phía sau "extends **nearly 200 feet** from the back of the truck" (≈ 61 m); "extremely large blind spots on both sides of the tractor, and the front part of the trailer"; "If you can see the truck driver's face in their side mirrors, then the driver can see you." [A/B, cơ quan bang; số không có giải thích phương pháp]
- **WisDOT** = Wisconsin DOT "Truck blind spots" https://wisconsindot.gov/Pages/dmv/teen-driver/teen-sfty/truck-blind-spots.aspx — 4 No-Zone: trước, sau, hai bên; "if you can't see the truck or bus driver in their side mirror, they can't see you." [A/B]
- **US-30FT** = các trang bảo hiểm/luật sư (Sentry, The Hartford, Arnold & Itkin): trước ≈ 20 ft, sau "at least 30 feet" (≈ 9 m) hoặc 200 ft tuỳ nguồn https://www.sentry.com/what-we-offer/resources/articles/truck-no-zones , https://www.thehartford.com/insights-center/auto/no-zone-truck-driving-safety [C] → số phía sau **không thống nhất** (9 m ↔ 61 m).
- **ORCDL** = Oregon Commercial Driver Manual §2 (bản sổ tay CDL mẫu toàn quốc) https://www.oregon.gov/odot/dmv/pages/online_cdl_manual_2/section_2.aspx — §2.4.2: gương cầu lồi "show a wider area than flat mirrors. But everything appears smaller … Things also seem farther away than they really are"; "There are 'blind spots' that your mirrors cannot show you." §2.6.1: thời gian nhận biết 1¾ s, phản xạ ¾–1 s; **ở 55 mph (88 km/h) tổng quãng dừng tối thiểu 419 ft (≈ 128 m)** = 142 + 61 + 216 ft. §2.7.6 rẽ phải: "Turn slowly…", "Don't turn wide to the left as you start the turn. A following driver may think you are turning left and try to pass you on the right." [A]
- **R46** = UN Regulation No 46 (gương & thiết bị quan sát gián tiếp), bản EU https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:42010X0710(06) — đã đọc bản HTML; trích ở §3. [A]
- **R151** = UN Regulation No 151 (BSIS, cảnh báo xe đạp bên phía cửa phụ), bản EU https://eur-lex.europa.eu/eli/reg/2020/1596/oj/eng — mục đích "avoiding accidents between turning trucks and cyclists"; báo khi xe đạp cách hông xe **0,9–4,25 m**, trong vùng từ **7 m phía trước** tới **30 m phía sau** góc trước–phải của xe. [A]
- **GSR** = Regulation (EU) 2019/2144, https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019R2144 — thuyết minh (22): "the high position of the driver led to an increased blind-spot area and poorer direct visibility around the truck cab. This is a major factor in truck accidents involving vulnerable road users"; Điều 9(3): xe N2, N3 phải có hệ thống phát hiện người đi bộ/xe đạp "in close proximity to the front or nearside"; Phụ lục II: BSIS (B6) và cảnh báo va chạm người đi bộ/xe đạp (B5, R159 MOIS) mã B = mẫu mới từ **6/7/2022**, mọi xe mới từ **7/7/2024**; **tầm nhìn trực tiếp** (B9) mã D = mẫu mới **7/1/2026**, mọi xe mới **7/1/2029**. [A]
- **TfL-DVS** = Transport for London, Direct Vision Standard https://tfl.gov.uk/info-for/media/press-releases/2024/october/world-leading-direct-vision-standard-for-hgvs-strengthened-in-the-capital-helping-to-reduce-road-danger-and-save-lives — xe tải > 12 t vào London cần giấy phép an toàn; từ **28/10/2024** mức tối thiểu nâng từ 1 sao lên **3 sao** (0–5 sao theo tầm nhìn trực tiếp từ ghế lái); xe dưới mức phải lắp "Progressive Safe System" (gương/camera/cảm biến bên phụ, cảnh báo rẽ). [A, qua tóm tắt tìm kiếm — trang TfL chặn truy cập tự động]
- **TfL-2014** = TfL/Loughborough 9/2014 https://tfl.gov.uk/info-for/media/press-releases/2014/september/new-research-points-to-improved-hgv-safety — "The average cyclist is invisible to the eye of an HGV driver up to **1.9m** from the base of the cab"; thiết kế "Direct Vision" tăng tầm nhìn trước và hai bên ≈ 50 %. [B, qua tóm tắt tìm kiếm; trang 403]
- **LBORO** = Summerskill, Marshall et al., "Defining the requirement for a direct vision standard for trucks using a DHM based blind spot analysis" (Design Society, 2017) https://designsociety.org/download-publication/39851/ — đã đọc PDF: mô phỏng 3 tình huống (xe đạp sát cửa tài xế, người đi bộ trước mũi, xe đạp sát cửa phụ), **chiều cao mắt tài xế là yếu tố chính**, nhưng mép dưới cửa kính cũng quan trọng (xe mắt cao hơn 281 mm vẫn che bằng nhau nếu kính hạ thấp hơn). Khoảng 2,0–2,7 m chiều cao mắt lấy từ tóm tắt tìm kiếm bài 2015 cùng nhóm [B]. Loughborough 2016: 19 mẫu xe, "the height of the cab above the ground is the key vehicle factor" https://www.sciencedaily.com/releases/2016/07/160729111040.htm [B].
- **QCVN33** = QCVN 33:2019/BGTVT + Sửa đổi 01:2024 (TT 19/2024/TT-BGTVT, hiệu lực 5/12/2024) về gương dùng cho ô tô, "xây dựng trên cơ sở tham khảo UNECE R46 (Revision 7)"; nay có QCVN 33:2024/BGTVT. https://english.luatvietnam.vn/cong-nghiep/circular-19-2024-tt-bgtvt-amendment-012024-qcvn-332019-bgtvt-mirrors-for-automobiles-346403-d1.html [B — chỉ đọc trang tóm tắt; chưa đọc được phần quy định **lắp đặt** gương loại V/VI trên xe N3 ở VN, xem §9].
- **TT38** = Thông tư 38/2024/TT-BGTVT, Điều 11 (hiệu lực 1/1/2025), qua VietnamPlus (Thượng tá Trịnh Thị Thu Hà, Cục CSGT) https://www.vietnamplus.vn/khoang-cach-an-toan-giua-cac-xe-tren-duong-cao-toc-duoc-xac-dinh-nhu-the-nao-post1132955.vnp — khoảng cách tối thiểu: **60 km/h → 35 m**; 60–80 → 55 m; 80–100 → 70 m; 100–120 → 100 m; dưới 60 km/h "chủ động giữ khoảng cách phù hợp". [B dẫn A]
- **TT-HCM** = Tuổi Trẻ 4/9/2025, CSGT TP.HCM (PC08) https://tuoitre.vn/canh-sat-giao-thong-tp-hcm-canh-bao-diem-mu-cua-xe-tai-trong-lon-xe-may-de-bi-nuot-chung-20250904170725021.htm — định nghĩa điểm mù: "vùng không gian bên ngoài, xung quanh xe mà người lái xe không thể quan sát trực tiếp hoặc thông qua gương chiếu hậu"; vị trí: trước đầu xe, hai bên hông, phía sau. Khuyến cáo: không đi ngay trước đầu xe tải, không đi sát hai bên thành xe; ở cua/chuyển hướng giảm tốc, nhường xe ô tô đi trước, **không chuyển hướng song song cùng xe ô tô**; vượt thì báo hiệu, nhanh, dứt khoát; **chờ đèn đỏ không đứng quá sát đuôi xe và hông xe**. Tài xế: lắp gương cầu lồi trước đầu xe, camera 360°. Không có số mét. [B dẫn A]
- **TT-DL** = Tuổi Trẻ 2/3/2026, CSGT Đắk Lắk sau vụ container rẽ phải va xe máy ở vòng xuyến https://tuoitre.vn/csgt-dak-lak-khuyen-cao-ve-diem-mu-sau-vu-nguoi-phu-nu-bi-cuon-vao-gam-container-20260302103429231.htm — phía sau xe có khoảng "vài mét" từ đuôi xe là điểm mù khi lùi; khuyến cáo giảm tốc, giữ khoảng cách, chỉnh gương ở giao lộ, vòng xuyến. [B, qua tóm tắt tìm kiếm] (Không dùng chi tiết nạn nhân.)
- **PLO-2012** = PLO 4/12/2012 "Tránh xa điểm mù của xe tải" https://tuoitre.vn/plo/nhung-dieu-it-biet-ve-tngt-bai-1-tranh-xa-diem-mu-cua-xe-tai-post230436.html — CSGT: khi rẽ nhiều người xe máy "bám sát xe, chạy đúng vào điểm mù"; không chen lên trước xe tải đang rẽ hoặc vào vòng xuyến; tài xế chỉnh gương thấy vùng sát thân xe. [B, cũ]
- **LC-2026** = Báo Lào Cai 7/12/2026 dẫn Cục CSGT (số liệu tới 4/12/2026) https://baolaocai.vn/tinh-den-thang-12-nam-2026-ca-nuoc-xay-ra-hon-15000-vu-tai-nan-giao-thong-post916353.html — **15.130 vụ, 9.259 người chết**; mô tô/xe máy/xe máy điện liên quan **84,3 %** số vụ; xe khách, xe tải, đầu kéo, container liên quan **38,9 % số vụ và 43,1 % số người chết**. [B dẫn A]
- **BNA** = Báo Nghệ An (EN) "Deadly blind spots of container trucks" https://baonghean.vn/en/print/10191962.html — "The biggest blind spot is behind the container truck"; nếu không thấy mặt tài xế trong gương thì đang ở điểm mù. [B/C, không nêu chuyên gia]

## 2. Bốn vùng mù — số đo để dựng 3D
Quy ước toạ độ giống XTVC: x (m) dọc xe, 0 = trục lái, + về trước; y ngang, + sang trái (phía tài xế); mặt đường z = 0. Vùng mù trực tiếp tính bằng tia nhìn từ mắt (x ≈ +0,3; y ≈ +0,6; z = 2,4) qua mép kính [E].

### 2a. Vì sao cabin cao lại che chỗ ngay sát xe
Tia nhìn từ mắt cao **2,4 m** đi qua mép dưới kính (≈ 1,8–2,0 m) dốc xuống rất thoải: mọi thứ thấp hơn tia đó và gần cabin đều khuất. Vật càng thấp thì khuất càng xa. Công thức [E]: khoảng khuất ngoài mép kính d = L·(e − h)/(H − e), L = khoảng ngang từ mắt tới mép kính, e = độ cao mép kính, H = độ cao mắt, h = độ cao vật.

| Vùng | L | e | Mặt đường (h = 0) | Thân xe máy / trẻ em (h ≈ 1,0 m) | Đầu người ngồi xe máy (h ≈ 1,5 m) | Nhãn |
|---|---|---|---|---|---|---|
| Trước mũi | 1,2 m | 1,75 → 2,0 m | 3,2 → 6,0 m | 1,4 → 3,0 m | 0,5 → 1,5 m | [E] |
| Cửa phải | 1,9 m | 1,8 → 2,0 m | 5,6 → 9,4 m | 2,5 → 4,7 m | 0,9 → 2,3 m | [E] |
| Cửa trái (tài xế) | ≈ 0,7 m | ≈ 1,9 m | ≈ 2,7 m | ≈ 1,3 m | ≈ 0,6 m (tài xế còn nghiêng đầu ra được) | [E] |

So với nguồn: TfL 2014 "xe đạp khuất tới **1,9 m** tính từ chân cabin" [B]; Utah/FMCSA-style "trước ≈ 20 ft ≈ 6 m" (xe Mỹ có mũi dài) [A/B]; gương loại VI ở EU phải phủ **2 m** trước mũi (§3) → con số an toàn để lên hình: **trước mũi ≈ 2 m**. Bên phải lớn hơn bên trái vì mắt tài xế cách cửa phải ≈ 1,9 m (gần gấp 3 cửa trái), nên cùng một khung kính thì tia nhìn qua cửa phải "rơi" xa hơn.

### 2b. Bốn vùng (gom cả trực tiếp và gương)
| # | Vùng | Kích thước để dựng (khối đỏ trên mặt đường) | Căn cứ | Nhãn |
|---|---|---|---|---|
| 1 | **Trước mũi** | rộng bằng xe + lấn sang phải; sâu **≈ 2 m** (tới ≈ 3 m ở góc trước–phải) | R46 loại VI 2 m; TfL 1,9 m; tính §2a | [A]+[E] |
| 2 | **Bên phải (cửa phụ) — lớn nhất** | dọc hông từ ngang cửa (x ≈ +1) tới giữa rơ moóc (x ≈ −8), rộng **≈ 1 làn (≈ 3 m)**; sát cửa (0–2 m) là phần nguy hiểm nhất | FMCSA-NZ "big blind spots on both sides"; UDOT "both sides of the tractor, and the front part of the trailer"; R151 chọn đúng phía này 0,9–4,25 m; tính §2a | [A]+[E] |
| 3 | **Sau đuôi** | dải thẳng sau đuôi rộng bằng thùng (2,5 m), hẹp dần; xe máy đi giữa dải khuất tới **≈ 45 m** sau đuôi | Không có gương nhìn thẳng ra sau (FMCSA-NZ); tính hình nêm §2c; UDOT "≈ 200 ft"; trang khác "≥ 30 ft" | [A]+[E] |
| 4 | **Bên trái, sau cửa tài xế** | dải hẹp ≈ 1 làn sau gương trái, từ cuối cabin tới đầu rơ moóc (x ≈ −1 → −6) | UDOT; FMCSA-NZ; R46 loại II chỉ phủ 1 m từ 4 m sau mắt | [A/B]+[E] |

### 2c. Sau đuôi: hình nêm [E]
Gương chính hai bên nằm ≈ 0,3 m ngoài thân (y ≈ ±1,55), cách đuôi ≈ 15,9 m. Tia từ gương trái lướt qua góc sau–trái của thùng (y = +1,25) cắt đường tâm ở ≈ 82 m sau gương → **≈ 66 m sau đuôi**. Xe máy rộng 0,8 m đi đúng giữa: chỉ hiện trong gương khi cách đuôi **> ≈ 45 m**. Lệch sang trái ≈ 1 m (mép ngoài y ≈ 1,4) thì hiện ngay khi cách đuôi ≈ 8 m → đúng quy tắc FMCSA: dịch sang để **thấy gương tài xế** thì tài xế thấy mình. (Khớp bậc độ lớn với UDOT ≈ 61 m; con số 9 m "30 ft" có lẽ chỉ nói phần sát đuôi.) Không đưa "45 m" lên hình như sự thật; nếu dùng thì "≈ vài chục mét".

## 3. Gương: loại nào, thấy gì, còn sót gì (UN R46, EU; [A] R46)
Xe N3 (tải > 12 t, gồm đầu kéo) theo R46: bắt buộc 2 gương chính loại II, 2 gương góc rộng loại IV, 1 gương nhìn gần loại V bên phụ, 1 gương trước loại VI (gương V, VI lắp cao ≥ 2 m). Có thể thay bằng camera–màn hình. Gương V không bắt buộc nếu IV + VI đã phủ vùng đó.

| Gương | Số lượng | Vùng phải thấy trên mặt đường (R46 §15.2.4) | Lên hình (3D) |
|---|---|---|---|
| **Gương chính (II)**, phẳng/cầu lồi nhẹ | 2 (trái, phải) | dải **5 m** rộng cạnh thân, từ **30 m** sau mắt tới chân trời + dải **1 m** sát thân từ **4 m** sau mắt | hình nêm hẹp, dài dọc rơ moóc |
| **Gương góc rộng (IV)**, cầu lồi | 2 | dải **15 m** rộng từ 10 tới 25 m sau mắt + dải **4,5 m** sát thân từ **1,5 m** sau mắt | quạt rộng hơn, ảnh nhỏ |
| **Gương nhìn gần (V)**, cầu lồi | 1 bên phải | ô sát cửa phải: rộng **2 m** ra ngoài, từ **1,75 m sau** tới **1 m trước** mắt tài xế | ô vuông nhỏ ≈ 2 × 2,75 m dưới cửa phải |
| **Gương trước (VI)**, cầu lồi | 1 trên kính trước | ô trước mũi: sâu **2 m**, ngang từ hông trái tới **2 m ra ngoài hông phải**, góc trước–phải bo tròn R 2 m | ô trước mũi, lấn sang phải |

Còn sót gì [E, suy luận + ORCDL]:
1. **Gương cầu lồi làm vật nhỏ và có vẻ xa hơn** (ORCDL): một xe máy ở mép gương IV chỉ là vài pixel; nên trên video vẽ ảnh trong gương nhỏ đúng tỉ lệ.
2. **Mỗi lúc chỉ nhìn được một gương**: 6 gương + kính trước + 2 cửa; khi rẽ phải tài xế còn phải nhìn đường phía trước, người đi bộ, đèn. (Lập luận, không có số đo.)
3. **Khi rẽ phải, rơ moóc quay vào vùng nhìn của gương phải**: góc gập ≈ 36° (XTVC) → dải 1 m của gương chính phải (y −1,25…−2,25 m, cách mắt > 4 m) bị chính hông rơ moóc chiếm (hông rơ moóc cắt dải này ở x ≈ −3,5…−5 m). Khoảng "lưỡi liềm" giữa bánh rơ moóc và lề đường nằm ở ngoài rìa gương chính, chỉ còn gương góc rộng nhìn xiên [E — hình học tự tính, nên dựng thử bằng camera Three.js đặt ở gương phải để kiểm].
4. **Gương lệch, bẩn, xe cũ thiếu gương V/VI**: CSGT TP.HCM khuyên doanh nghiệp *lắp thêm* gương cầu lồi trước đầu xe và camera 360° → hàm ý nhiều xe ở VN chưa có (TT-HCM). Không có số liệu tỉ lệ.
5. **Không có gương nhìn ra sau qua thùng** (FMCSA-NZ: "Truck drivers do not have a rear-view mirror").

Việt Nam: QCVN 33 (gương ô tô) tham khảo R46; **chưa đọc được** điều khoản nói xe tải/đầu kéo đang lưu hành ở VN *bắt buộc* gương loại V và VI → video **không** nói "luật VN bắt buộc 6 gương". Có thể nói trung tính: "xe tải hiện đại có tới 6 gương".

## 4. Rẽ phải ở Việt Nam: vùng mù + đường cắt của bánh rơ moóc
- Video trước (XTVC): rẽ phải 90°, bánh rơ moóc ăn vào trong **≈ 3,6 m** so với bánh trước; chỗ hẹp nhất tới **sau khi** cabin đã rẽ xong ≈ 8 m; ở 10 km/h bánh rơ moóc tới góc lề **≈ 4–5 s sau cabin** [C].
- Xe máy đứng chờ bên phải xe tải ở ngã tư nằm **cùng lúc** trong vùng mù số 2 **và** trong "lưỡi liềm" bánh rơ moóc quét qua → hai cái nguy chồng lên nhau. Đây là ý chính của cảnh so sánh.
- Xe tải hay đánh rộng sang trái trước khi rẽ phải → mở ra khe bên phải, xe máy chen vào ("squeeze play", FMCSA-NZ: "They can't see cars squeezing-in between them and the curb"). Sổ tay CDL lại dặn tài xế *đừng* đánh rộng sang trái lúc bắt đầu rẽ (ORCDL) — thực tế cả hai kiểu đều gặp; thông điệp cho người đi xe máy giống nhau: **xe tải bật xi nhan phải = đừng đứng/chen bên phải**.
- CSGT VN (TT-HCM, PLO-2012): không chuyển hướng song song cùng xe ô tô, nhường xe lớn rẽ trước, không đứng sát hông/đuôi khi chờ đèn đỏ, không chen lên trước xe tải đang rẽ.
- EU coi đây là tình huống đủ lớn để có quy chuẩn riêng: R151 BSIS "avoiding accidents between turning trucks and cyclists", bắt buộc trên mọi xe tải mới bán ở EU từ 7/7/2024 (GSR) [A].
- Số liệu VN: **không tìm thấy** thống kê riêng "xe tải rẽ phải – xe máy" hay "điểm mù". Chỉ có tổng: xe khách/tải/đầu kéo/container liên quan **38,9 % số vụ, 43,1 % số người chết** (Cục CSGT, 2026, tới 4/12) [B dẫn A] — có thể dùng trong bài FB, **không** gắn với điểm mù.

## 5. Quy tắc cho người đi xe máy (có nguồn)
| Quy tắc | Câu ngắn cho màn hình | Nguồn |
|---|---|---|
| Không thấy mặt tài xế trong gương → tài xế không thấy bạn | "Không thấy gương – không được thấy" | FMCSA-NZ, WisDOT, UDOT, ODPS [A] |
| Không đứng/chạy sát hông, nhất là bên phải | "Đừng chờ sát cửa phải" | FMCSA-NZ "Don't hang out", TT-HCM [A/B] |
| Không dừng ngay trước mũi | "Trước mũi ≈ 2 m là khuất" | TT-HCM; R46 VI; TfL 1,9 m |
| Xe tải xi nhan phải: đứng sau, đừng chen bên phải | "Chờ phía sau, lệch trái" | FMCSA-NZ squeeze play; TT-HCM; PLO |
| Vượt: bên trái, nhanh, dứt khoát | "Vượt bên trái, dứt khoát" | TT-HCM; FMCSA-NZ |
| Sau khi vượt: chỉ cắt vào khi thấy **cả đầu xe tải** trong gương, rồi đừng giảm tốc | "Thấy cả đầu xe mới cắt vào" | FMCSA-NZ, ODPS [A] |
| Xe tải cần **gần gấp đôi** quãng để dừng | "Dừng xa ≈ 2×" | FMCSA-NZ "nearly twice", ODPS "twice as long" [A] |
| Đi sau: giữ khoảng cách, lệch để thấy gương | 60 km/h ≥ **35 m** (luật) | TT38 [B dẫn A]; FMCSA-NZ "Avoid tailgating" |

Quãng dừng [E] ở 50 km/h (13,9 m/s), phản xạ 1,5 s: xe máy/ô tô con giảm tốc 7 m/s² → ≈ 35 m; đầu kéo chở đầy giảm tốc ≈ 4,5 m/s² + trễ phanh hơi 0,4 s → ≈ 48 m. Sổ tay CDL: 88 km/h → ≥ 128 m [A]. Trên hình chỉ dùng "≈ 2×" (có nguồn A), không dùng số [E].

## 6. Bảng số chính
| Số | Ý nghĩa | Nhãn | Lên hình? |
|---|---|---|---|
| ≈ 2,4 m | mắt tài xế cao hơn mặt đường (người đi xe máy ≈ 1,4 m) | [A khoảng 2,0–2,7] + chọn [E] | có, "≈" |
| 4 | bốn vùng mù trước–phải–sau–trái | [A] FMCSA | có |
| ≈ 2 m | vùng khuất trước mũi; gương trước phải phủ 2 m | [A] R46, [B] TfL 1,9 m | có |
| ≈ 1,5–2 m | đầu người ngồi xe máy khuất sát cửa phải | [E] §2a | có, "≈", minh hoạ |
| 6 gương | II ×2, IV ×2, V ×1, VI ×1 | [A] R46 | có |
| 2 m × 2,75 m | ô gương nhìn gần V phủ dưới cửa phải | [A] R46 | phụ (kích thước ô vẽ) |
| ≈ 3,6 m | bánh rơ moóc ăn vào trong khi rẽ phải 90° | [C] XTVC | có |
| ≈ 2× | xe tải cần gần gấp đôi quãng dừng | [A] FMCSA, ODPS | có |
| 35 m | khoảng cách tối thiểu ở 60 km/h | [B dẫn A] TT38 | có thể (cảnh cuối) |
| ≈ 45–66 m | khuất thẳng sau đuôi | [E]; UDOT ≈ 61 m | không (số không thống nhất) |
| 0,9–4,25 m | vùng BSIS phải báo bên phụ | [A] R151 | không (FB/ghi chú) |
| 38,9 % / 43,1 % | xe lớn liên quan số vụ / số chết, VN 2026 | [B dẫn A] | chỉ bài FB |

## 7. Kịch bản cảnh 3D (≈ 72 s; dòng nhỏ trên tiêu đề: "AN TOÀN GIAO THÔNG")
Màu: **đỏ trong mờ** = vùng mù (khối thấp phủ mặt đường, cao ≈ 1,6 m, mờ 30 %); **xanh lá** = chỗ an toàn; **vàng** = tia nhìn / vùng gương thấy; **xe tải xám trắng, không logo**; **xe máy + người màu cam** (luôn là "bạn"). Mặt đường, vạch kẻ ở y > 1500 px chỉ làm nền.
Camera chỉ đổi giữa các cảnh (chuyển mượt) + dolly chậm một chiều trong cảnh; không lắc. Tỉ lệ thật: dựng bằng mét, Three.js 1 đơn vị = 1 m. Cảnh nhìn từ trên: xe theo trục dọc màn hình (đầu xe hướng lên) để 16,9 m vừa khung 9:16.

| # | Thời gian | Camera | Tiêu đề | Dòng phụ (≤ 36) | Số chính | Nhãn (≤ 3) | Thấy / khuất · chuyển động |
|---|---|---|---|---|---|---|---|
| 1 | 0–8 s | **Ngoài, thấp, mắt người đi xe máy (1,4 m)**, ngước lên cabin; dolly lùi chậm | Đứng đâu thì khuất? | Đèn đỏ, bạn dừng sát cửa phải | — (câu hỏi) | đèn đỏ | Ngã tư, đầu kéo đang chờ, xi nhan phải nhấp nháy; xe máy cam lăn vào sát cửa phải và dừng. Cabin cao chiếm nửa khung. Tốc độ thật. |
| 2 | 8–17 s | **Vào ghế lái** (camera chuyển mượt lên mắt tài xế, x +0,3, y +0,6, z 2,4), nhìn sang cửa phải | Nhìn từ ghế lái | Bạn nằm dưới mép kính cửa phải | **≈ 2,4 m** (mắt tài xế) | mép kính · bạn | Xe máy cam biến mất dưới mép kính; đường tia vàng từ mắt lướt qua mép kính xuống mặt đường xa hơn ≈ 1,5–2 m — người nằm bên dưới tia. Chỉ mũ bảo hiểm ló ra/không ló khi xe máy dịch ra ngoài 2 m (so sánh nhanh). |
| 3 | 17–26 s | **Bird's-eye, orbit chậm một chiều** quanh xe đứng yên | Bốn vùng mù | Trước · phải · sau · trái | **4** | 1 · 2 · 3 · 4 (số nhỏ trên khối) | Danh mục: 4 khối đỏ mọc lên lần lượt 1→4 (mỗi khối 1,5 s); khối 2 bên phải to nhất. Ghi nhớ màu/số dùng lại ở các cảnh sau ("VÙNG 1/4"…). |
| 4 | 26–34 s | **Ghế lái nhìn qua kính trước**, cắt sang góc thấp ngang mũi xe | Vùng 1: trước mũi | Sát mũi xe: tài xế không thấy | **≈ 2 m** | gương trước · bạn | Xe máy cắt lên đứng ngay trước mũi → khuất dưới kính. Bật ô vàng gương trước (2 m) trên mặt đường: trong ô gương nhỏ thấy xe máy bé tí. Cuối cảnh xe máy lùi ra khỏi khối đỏ. |
| 5 | 34–44 s | **Qua gương phải** (camera đặt tại gương, khung tròn/chữ nhật bo góc ở giữa màn hình như "ảnh trong gương"), xen bird's-eye nhỏ | Vùng 2: bên phải | Lớn nhất – gương cũng có kẽ hở | **6 gương** | gương nhìn gần · gương rộng | Xe máy đi dọc hông phải từ đuôi lên cửa. Vùng các gương thấy là quạt vàng trên mặt đường; xe máy lọt vào khe giữa hai quạt thì ảnh trong gương trống. Ảnh trong gương cầu lồi nhỏ, đúng tỉ lệ. |
| 6 | 44–52 s | **Bird's-eye sau đuôi**, rồi cắt sang **góc nhìn người đi xe máy** thấy (hoặc không thấy) gương trái | Thấy gương tài xế? | Không thấy gương – không được thấy | **0** gương nhìn ra sau | gương trái · ✓ lệch trái | Vùng 3 + 4: xe máy đi thẳng sau đuôi (khối đỏ hình nêm) → góc người lái: chỉ thấy cửa thùng, không thấy gương. Xe máy lệch sang trái ≈ 1 m → gương trái hiện ra, khối đỏ quanh xe máy tắt, chuyển xanh. |
| 7 | 52–62 s | **Bird's-eye trên ngã tư**, chia đôi trên/dưới cùng góc, cùng thời điểm | Xe tải rẽ phải | Bánh rơ moóc cắt vào trong | **≈ 3,6 m** | ✗ chờ bên phải · ✓ chờ phía sau | SO SÁNH giữ ≥ 2 s ở đúng khoảnh khắc bánh rơ moóc tới góc lề: ✗ (đỏ, trên) xe máy đứng cạnh cửa phải → nằm trong cả vùng mù lẫn "lưỡi liềm" vết bánh (dừng hình ngay trước chạm, không vẽ va chạm/người bị nạn); ✓ (xanh, dưới) xe máy chờ sau đuôi, lệch trái, thấy gương → xe tải rẽ xong, xe máy an toàn. Vết bánh rơ moóc vẽ bằng dải đỏ cong. |
| 8 | 62–72 s | **Ngoài, mắt người đi xe máy**, đường thẳng, tốc độ thật | Vượt bên trái, dứt khoát | Thấy cả đầu xe trong gương mới vào | **≈ 2×** (quãng dừng xe tải) | ✓ vượt trái | Xe máy vượt nhanh bên trái, nhìn gương xe máy: đầu xe tải lọt trọn → mới vào làn, không phanh. Thẻ kết: **"Không thấy gương tài xế – tài xế không thấy bạn."** |

Bố cục câu chuyện: ngoài (1) → ý chính: mắt tài xế cao, nhìn từ ghế lái (2) → danh mục 4 vùng (3) → từng vùng (4–6) → tình huống VN rẽ phải, sai vs đúng (7) → quay lại ngoài, cách làm đúng (8).
Mỗi cảnh chỉ một hình chính; cảnh 5 ảnh gương là hình chính, bird's-eye nhỏ mờ 35 %. Chữ trong y 288–1248; xe/khối đỏ chính trong y 300–1500.
Âm: nhạc nền nhẹ; tiếng máy diesel không tải có cao độ (6 xi lanh, ≈ 650 v/ph → 32,5 Hz nổ, dùng hoạ âm); xi nhan "tích–tắc" có cao độ ≈ 1,5 Hz; xì hơi phanh (≤ 1 s) khi xe tải nhả phanh ở cảnh 7; "ping" ngắn khi khối đỏ bật/tắt.
Ghi chú Three.js: dựng mặt phẳng đường + xe bằng hộp bo góc (cabin 2,49 × 2,3 × 3,2 m trên khung cao 1,4 m; thùng container 12,2 × 2,44 × 2,6 m trên sàn 1,4 m); vùng mù = `ShapeGeometry` đùn thấp, `MeshBasicMaterial` đỏ, opacity 0,3, `depthWrite:false`. Tính "thấy/khuất" thật bằng raycast từ mắt tài xế tới 5 điểm trên người + xe máy (cả qua gương: phản xạ tia trên mặt gương) để màu khối khớp hình học, không đặt tay. Ảnh trong gương: render-to-texture từ camera đặt tại gương (gương cầu lồi = FOV rộng + lật ngang). Mọi chuyển động là hàm của t (tất định).

## 8. Chỗ chưa chắc chắn
1. **Kích thước vùng mù không có con số chuẩn duy nhất.** FMCSA (nguồn gốc) không ghi mét; "20 ft trước" và "30 ft / 200 ft sau" là từ trang DOT bang và trang bảo hiểm, xe Mỹ có mũi dài. Xe cab-over như HOWO khuất trước mũi ít hơn ở tầm cao người ngồi xe máy nhưng nhiều ở sát mặt đường. → Trên hình chỉ dùng "≈ 2 m" (khớp R46 + TfL) và vẽ hình nêm sau đuôi không ghi số.
2. **Hình học cabin (mắt 2,4 m, mép kính 1,8–2,0 m, mắt cách cửa phải 1,9 m) là ước lượng [E]**; chưa có bản vẽ cabin HOWO. Kết quả rất nhạy theo mép kính (bảng §2a). Khi dựng 3D nên dùng raycast thật trên mô hình và ghi "minh hoạ".
3. **VN có bắt buộc gương loại V/VI trên đầu kéo không**: chưa đọc được (QCVN 33:2024 và QCVN 09:2024 không tải được; chỉ biết QCVN 33 tham khảo R46). → Không nói "luật VN bắt buộc".
4. **Gương phải khi rẽ bị hông rơ moóc chiếm chỗ**: lập luận hình học của tôi [E], chưa có nguồn đo. Kiểm bằng camera Three.js trước khi đưa lên hình.
5. **Không có thống kê VN riêng cho va chạm xe tải rẽ phải – xe máy / điểm mù.** Chỉ có tổng 38,9 % số vụ và 43,1 % số chết liên quan xe lớn (2026). Con số "35 % tử vong ở điểm mù" của Ohio không có nguồn gốc → bỏ.
6. TfL (2014, 2024) và chiều cao mắt 2,0–2,7 m chỉ đọc qua tóm tắt tìm kiếm (trang TfL trả 403).
7. Quãng dừng 35 m / 48 m ở 50 km/h là [E]; trên hình chỉ dùng "≈ 2×" (FMCSA).
8. Câu "không thấy mặt tài xế trong gương thì tài xế không thấy bạn" là quy tắc kinh nghiệm: điều ngược lại không chắc (thấy gương chưa chắc tài xế đang nhìn gương đó). Trên thẻ kết dùng chiều phủ định như FMCSA.
9. Sổ tay CDL Mỹ dặn tài xế *không* đánh rộng sang trái khi rẽ phải, trong khi tờ No-Zone nói tài xế "sometimes need to swing wide to the left". Thực tế VN thường thấy đánh rộng; video chỉ dùng thông điệp cho người đi xe máy (đừng chen bên phải), không dạy tài xế.

## 9. Bài Facebook (nháp, 390 ký tự theo `printf '%s' … | wc -m`)
```
Đứng đâu cạnh xe tải thì tài xế không thấy bạn? 🚛
Mắt tài xế cao ≈ 2,4 m: sát mũi xe, sát cửa phải, ngay sau đuôi và sau gương trái đều là vùng mù. Khi rẽ phải, bánh rơ moóc còn cắt vào trong ≈ 3,6 m, đúng chỗ xe máy hay đứng chờ.
Mẹo nhớ: không thấy mặt tài xế trong gương thì tài xế không thấy bạn. Chờ phía sau, vượt bên trái, dứt khoát.
#Animation #DiemMu #XeTai #AnToanGiaoThong #XeMay
```
