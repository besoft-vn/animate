# Research: GPS biết bạn đang ở đâu?

## 1. Ý chính một câu
- Điện thoại **không gửi gì lên vệ tinh**, nó chỉ **nghe**. Mỗi vệ tinh liên tục phát "bây giờ là mấy giờ và tôi đang ở đâu". Điện thoại đo xem tín hiệu bay mất bao lâu, nhân với tốc độ ánh sáng để ra khoảng cách, rồi tìm điểm mà các mặt cầu khoảng cách gặp nhau. Cần **ít nhất 4 vệ tinh**, vì đồng hồ trong điện thoại là đồng hồ rẻ: vệ tinh thứ tư dùng để giải ra luôn sai số đồng hồ đó.

## 2. Các bước theo thứ tự
1. **Vệ tinh phát (một chiều).** Mỗi vệ tinh có đồng hồ nguyên tử. Nó liên tục phát tín hiệu vô tuyến chứa **thời điểm phát** và **dữ liệu quỹ đạo** (để biết vệ tinh đang ở đâu). Không vệ tinh nào nhận được gì từ điện thoại.
2. **Điện thoại nghe.** Chip GNSS bắt tín hiệu từ những vệ tinh đang ở trên trời.
3. **Đo thời gian bay.** Thời gian bay = giờ nhận (theo đồng hồ điện thoại) − giờ phát (ghi trong tín hiệu). Con số cỡ 0,07 s.
4. **Đổi ra khoảng cách.** Khoảng cách = tốc độ ánh sáng × thời gian bay. Vậy điện thoại nằm đâu đó trên **một mặt cầu** quanh vệ tinh đó.
5. **Giao các mặt cầu.** 3 mặt cầu cắt nhau ở 2 điểm, và một điểm thường nằm vô lý ngoài không gian. Về lý thuyết, 3 vệ tinh là đủ.
6. **Vấn đề đồng hồ.** Đồng hồ thạch anh của điện thoại lệch so với đồng hồ nguyên tử. Lệch 1 µs thì mọi khoảng cách sai khoảng 300 m, nên các mặt cầu không gặp nhau đúng một điểm. Vì vậy các khoảng cách này chỉ là "giả cự ly" (pseudorange).
7. **Vệ tinh thứ 4.** Có 4 ẩn số (x, y, z và độ lệch đồng hồ) nên cần 4 phương trình, tức 4 vệ tinh. Máy tìm độ lệch đồng hồ sao cho cả 4 mặt cầu gặp nhau tại một điểm. Kết quả là ra vị trí, và đồng hồ điện thoại được chỉnh gần chuẩn nguyên tử. Nhiều vệ tinh hơn 4 thì vị trí chính xác hơn (thường dùng 6–12 vệ tinh).
- **Đơn giản hóa chấp nhận được:** "vệ tinh như ngọn hải đăng biết giờ, điện thoại chỉ nghe". Câu "3 vệ tinh để biết chỗ, cái thứ 4 để sửa đồng hồ" là đơn giản hóa, vì thực ra cả 4 cùng được giải chung. Đọc lên vẫn ổn.
- **Lưu ý nguồn:** một số trang phổ thông (vi.wikipedia, Penn State GEOG160) giải thích rằng "vệ tinh thứ 4 để tính độ cao". Lý do chuẩn theo Britannica, NOAA và IEEE là **sai số đồng hồ máy thu**. Nên dùng lý do đồng hồ.

## 3. Số liệu kèm nguồn
- **Số vệ tinh:**
  - gps.gov (bản lưu): "As of July 3, 2023, there were a total of 31 operational satellites". Hệ thống cam kết tối thiểu 24 vệ tinh hoạt động. https://archive.gps.gov/systems/gps/space/
  - Space Force (4/2026, sau khi phóng GPS III SV‑10): "32 active satellites". DOT&E FY2025 và Defense One (5/2026) ghi 31.
  - NASA Space Place: "30+ navigation satellites". https://spaceplace.nasa.gov/gps/en/
  - **NGUỒN LỆCH (31 hay 32), nên nói "hơn ba mươi vệ tinh".**
  - Nguồn Space Force: https://www.ssc.spaceforce.mil/Newsroom/Article/4465444/us-space-force-delivers-final-gps-iii-to-orbit-advancing-its-most-resilient-con
- **Độ cao quỹ đạo:** "approximately 20,200 km (12,550 miles)", 6 mặt phẳng quỹ đạo, và "users can view at least four satellites from virtually any point on the planet". https://archive.gps.gov/systems/gps/space/
- **Chu kỳ:** "Each satellite circles the Earth twice a day" (gps.gov ở trên). Chính xác hơn là ½ ngày sao ≈ 11 giờ 58 phút (NRC: https://www.nationalacademies.org/read/4920/chapter/89 ; https://www.johndcook.com/blog/2024/11/15/gps-satellite-orbits/). **Nói an toàn:** "khoảng mười hai tiếng một vòng".
- **Tốc độ tín hiệu:** bằng tốc độ ánh sáng, c = 299 792 458 m/s ≈ 300 000 km/s. https://physics.nist.gov/cuu/Constants/Value/c.html
- **Thời gian bay vệ tinh → mặt đất** (tự tính từ 20 200 km và c, không có nguồn trích nguyên văn):
  - Vệ tinh ngay trên đầu: 20 200 / 299 792 ≈ **0,067 s**.
  - Vệ tinh sát chân trời: khoảng 25 800 km → ≈ **0,086 s**.
  - Tài liệu USDA Forest Service ghi "something like 0.06 seconds" cho vệ tinh trên đỉnh đầu. https://www.fs.usda.gov/t-d/programs/gps/aboutgps/documents/howgpswo.doc
  - **Nói an toàn:** "chưa tới một phần mười giây" hoặc "khoảng 0,07 giây".
- **Đồng hồ nguyên tử trên vệ tinh:** "Every GPS satellite is equipped with an atomic clock". https://courses.ems.psu.edu/geog160/node/1923 . Vệ tinh dùng đồng hồ cesium/rubidium, máy thu dùng đồng hồ rẻ hơn (Britannica). https://www.britannica.com/technology/GPS
- **1 µs sai = ~300 m:** c × 10⁻⁶ s = 299,79 m (phép tính trực tiếp). USDA Forest Service: "at the speed of light a microsecond is almost 300 meters of error!" https://www.fs.usda.gov/t-d/programs/gps/aboutgps/documents/howgpswo.doc
- **Thuyết tương đối:** đồng hồ vệ tinh chạy nhanh hơn mặt đất khoảng **38 µs/ngày**. Con số này là +45 µs (tương đối rộng) trừ 7 µs (tương đối hẹp). Nếu không bù, sai số tích lũy "about 10 kilometers each day" (Ohio State). https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps
  - Physics Today ghi ">11 km". https://physicstoday.aip.org/features/relativity-and-the-global-positioning-system
  - (38 µs × c ≈ 11,4 km.) **Nói an toàn:** "khoảng mười ki-lô-mét mỗi ngày".
- **Độ chính xác điện thoại:** "GPS-enabled smartphones are typically accurate to within a 4.9 m (16 ft.) radius under open sky". Độ chính xác kém đi gần nhà cao tầng, cầu, cây cối. https://archive.gps.gov/systems/gps/performance/accuracy/ . **Nói:** "khoảng năm mét, khi trời thoáng".
- **Tối thiểu 4 vệ tinh:** Britannica nói về lý thuyết 3 vệ tinh là đủ, nhưng "in practice at least four" để bù sai số đồng hồ máy thu. NOAA viết: "since the user's receiver clock will not be synchronized to the satellite clock". https://geodesy.noaa.gov/PUBS_LIB/Geodesy4Layman/TR80003D.HTM
- **Tần số L1:** 1575,42 MHz. https://gssc.esa.int/navipedia/index.php/GPS_Signal_Plan
- **Công suất tín hiệu tới mặt đất:** khoảng −158,5 dBW (≈ 10⁻¹⁶ W, tức 0,1 phần triệu tỷ oát).
  - Inside GNSS: "nominal signal power of -158.5dBW". https://insidegnss.com/?p=22057
  - Bảng của Bowditch App. C ghi −158,5 dBW là mức tối thiểu cho C/A L1. Bản đặc tả gốc là IS‑GPS‑200, mục 3.3.1.6.
  - **Hơi lệch (danh định hay tối thiểu), nên nói "yếu hơn cả tiếng ồn nền vô tuyến" hoặc "cỡ một phần mười triệu tỷ oát".** Tốt nhất là tránh đọc con số dBW.
- **A-GPS và các hệ khác (ngắn):**
  - Điện thoại có thể tải sẵn dữ liệu quỹ đạo qua mạng (A-GPS/A-GNSS) để bắt vệ tinh nhanh hơn. Không có mạng thì GPS **vẫn chạy**, chỉ chậm hơn lúc mới bật.
  - Điện thoại hiện đại nghe cả GLONASS (Nga), Galileo (châu Âu), BeiDou (Trung Quốc).
  - Nguồn: https://en.wikipedia.org/wiki/Assisted_GNSS ; u-blox AssistNow https://content.u-blox.com/sites/default/files/products/documents/AssistNow_ProductSummary_UBX-13003352.pdf

## 4. Ngộ nhận phổ biến
- **"Vệ tinh theo dõi bạn / điện thoại gửi vị trí lên vệ tinh."** Sai. gps.gov viết: "The government's GPS satellites are one-way beacons that cannot track you or anything on the ground." https://archive.gps.gov/policy/privacy/
  - Ai biết vị trí của bạn thì đó là do **ứng dụng hoặc nhà mạng** gửi vị trí qua Internet hay sóng di động, không phải do vệ tinh GPS.
- **"GPS dùng phép tam giác đạc (triangulation)."** Không chuẩn. Triangulation đo **góc**. GPS đo **khoảng cách**, gọi là trilateration (đúng hơn là multilateration khi dùng ≥ 4 vệ tinh). https://courses.ems.psu.edu/geog160/node/1923 (gọi là "trilateration")
- **"Không có Internet thì GPS không chạy."** Sai. Tín hiệu vệ tinh miễn phí và không cần mạng. Internet chỉ giúp bắt vệ tinh nhanh hơn (A-GPS) và tải bản đồ. Bản đồ offline vẫn hiện được chấm xanh.
- **"3 vệ tinh là đủ."** Chỉ đúng khi đồng hồ máy thu chuẩn tuyệt đối. Thực tế cần ≥ 4.
- **"Vệ tinh đứng yên trên trời."** Sai. Vệ tinh GPS bay khoảng 2 vòng mỗi ngày, không phải vệ tinh địa tĩnh.
- Tránh nói GPS là hệ "đầu tiên/duy nhất" (chưa có nguồn cho câu này).

## 5. Thuật ngữ tiếng Việt
- vệ tinh; **đồng hồ nguyên tử**; **quỹ đạo**; **máy thu GPS** (vi.wikipedia "Hệ thống định vị toàn cầu"); tín hiệu; **định vị**; tốc độ ánh sáng; mặt cầu; **giả cự ly** (pseudorange, tài liệu trắc địa VN/HPU); sai số đồng hồ; thuyết tương đối.
- **Trilateration:**
  - Không tìm thấy thuật ngữ thống nhất trong nguồn phổ thông tiếng Việt. Đôi khi gặp "định vị ba cạnh" hoặc "phép đo ba cạnh", nhưng không phổ biến.
  - **Khuyên dùng lời thường:** "định vị bằng khoảng cách" hoặc "tìm điểm giao của các mặt cầu".
  - **Không** dịch là "tam giác đạc" (từ đó dành cho triangulation, tức đo góc).
- "Hệ thống định vị toàn cầu" = GPS. GNSS = "hệ thống vệ tinh định vị toàn cầu" (nói chung, gồm cả GLONASS, Galileo, BeiDou).
- Vi.wikipedia viết: "máy thu GPS so sánh thời gian tín hiệu được phát đi từ vệ tinh với thời gian nhận được chúng". https://vi.wikipedia.org/wiki/Hệ_thống_định_vị_toàn_cầu

### Cách đọc số
| Số | Đọc |
|---|---|
| 20 200 km | hai mươi nghìn hai trăm ki-lô-mét (hoặc "hơn hai mươi nghìn ki-lô-mét") |
| 31 / 32 vệ tinh | hơn ba mươi vệ tinh |
| 12 h | khoảng mười hai tiếng |
| 300 000 km/s | ba trăm nghìn ki-lô-mét mỗi giây |
| 0,067 s | sáu mươi bảy phần nghìn giây (hoặc "khoảng không phẩy không bảy giây") |
| 0,086 s | tám mươi sáu phần nghìn giây |
| 1 µs | một phần triệu giây (một micrô giây) |
| 300 m | ba trăm mét |
| 38 µs/ngày | ba mươi tám phần triệu giây mỗi ngày |
| 10 km | mười ki-lô-mét |
| 4,9 m | khoảng năm mét (chính xác: bốn phẩy chín mét) |
| 4 vệ tinh | bốn vệ tinh |
| 1575,42 MHz | một nghìn năm trăm bảy mươi lăm phẩy bốn hai mê-ga-héc (nên tránh đọc) |
