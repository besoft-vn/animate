# Nghiên cứu: video giải thích dài ~5 phút (16:9, phong cách sổ phác thảo)

Kênh "Vạn vật vận hành như thế nào" chuyển từ Shorts 60 s dọc sang video 16:9 dài ~5 phút: trang giấy, nét chì graphite + 1 màu nhấn, nét được "vẽ ra", chữ viết tay, một nhân vật doodle nhỏ, giọng AI tiếng Việt (ElevenLabs).

Ký hiệu: **[BẰNG CHỨNG]** = số liệu, tài liệu chính thức của YouTube/ElevenLabs, nghiên cứu đã công bố, phát biểu của chính nhà sáng tạo. **[Ý KIẾN]** = quy tắc kinh nghiệm, blog của các hãng, hoặc quan sát của người viết. **[ĐO TẠI CHỖ]** = số đo từ chính các file trong repo này.

Ngày tra cứu: 06/12/2026. Giá và hạn mức có thể thay đổi, cần kiểm tra lại trước khi mua gói.

---

## 0. Các con số chính

| Chỉ số | Giá trị | Loại |
|---|---|---|
| Chương (chapters) | Mốc đầu tiên là 0:00, ≥ 3 mốc theo thứ tự tăng dần, mỗi chương ≥ 10 s | BẰNG CHỨNG (YouTube Help) |
| Màn hình kết thúc (end screen) | Nằm trong 5–20 s cuối, video phải dài ≥ 25 s, tối đa 4 phần tử ở khung 16:9 | BẰNG CHỨNG |
| Chỉ số "Intro" trong Analytics | % người xem còn lại sau 30 s đầu | BẰNG CHỨNG |
| Tốc độ đọc tiếng Việt tự nhiên (đọc thành tiếng) | 5,22 âm tiết/giây (~313/phút) | BẰNG CHỨNG (Pellegrino 2011) |
| Tốc độ giọng ElevenLabs v3 "Tuan Khang" của kênh | **2,98 âm tiết/s (~180/phút)**, **4,42 ký tự/âm tiết**, **~13,2 ký tự/s (~790 ký tự/phút)** | ĐO TẠI CHỖ (21 Shorts, 1.195 s audio) |
| Kịch bản 5 phút (~4:35 giọng nói) | **~820 âm tiết ≈ 3.300–4.000 ký tự (chuẩn ~3.650)** | Suy ra |
| Credit cho 1 video 5 phút, tính cả lần tạo lại | ~5.500 (×1,5) đến ~7.300 (×2) | Suy ra |
| Thời lượng mỗi khung hình | 1 câu ≈ 1 nhịp hình (5–7 s), có nét mới mỗi 2–4 s, đổi bố cục/trang mỗi 8–15 s | Ý KIẾN, có cơ sở |

---

## 1. Cấu trúc kể chuyện cho video giải thích 4–6 phút

### 1.1 Bằng chứng
- **YouTube (blog chính thức, "Four tips to hook your viewers")**: "The first few seconds of any video are critical". YouTube đưa ra 4 cách: (1) mở bằng câu hỏi (CGP Grey: "how many countries are there?"), vì "The human brain will always want an answer to a question posed"; (2) phần nhận diện thương hiệu gắn liền vào nội dung; (3) cho người xem biết sẽ thấy gì ngay trong 5 s đầu; (4) cold open, tức bắt đầu ngay giữa hành động. https://blog.youtube/creator-and-artist-stories/four-tips-to-hook-your-viewers-on/
- **YouTube Creator Playbook, "the first 15 seconds"**: với video hướng dẫn, nên cho xem trước kết quả cuối ngay từ đầu. https://blog.youtube/creator-and-artist-stories/youtube-creator-playbook-tips-first-15
- **Derek Muller (Veritasium), luận án TS, ĐH Sydney 2008**: người xem mang sẵn quan niệm sai và vẫn giữ nó sau khi xem một video giải thích "rõ ràng, ngắn gọn". Video dạng đối thoại, nêu quan niệm sai rồi bác bỏ, giúp học tốt hơn, dù người xem thấy nó "khó hiểu hơn" và phải cố gắng nhiều hơn. Muller kết luận rằng video giải thích "clear, concise, easy to understand" không thật sự hiệu quả trong dạy khoa học. Tổng cộng hơn 1.000 sinh viên trong 3 năm.
  - https://thejournal.com/articles/2015/05/05/watching-videos-does-not-necessarily-lead-to-learning.aspx
  - https://openjournals.library.sydney.edu.au/IISME/article/view/6345
  - Muller nói trong phỏng vấn: "You have to make the video in a way that engages with people's prior knowledge, which includes talking about misconceptions", và "you need to give people an interesting conundrum, or an interesting problem or question". https://www.creatorhandbook.net/inside-veritasium-an-interview-with-dr-derek-muller-12ad2351a4b3/
- **Kulgemeyer & Wittwer 2022 (N=149)**: video trình bày quan niệm sai như thể là đúng khiến người xem tự tin y hệt nhóm xem video đúng (1,66 so với 1,71), nhưng hiểu sai nhiều hơn hẳn (0,65 so với 0,35; η²=0,48). Đây là "ảo giác đã hiểu". Bài học: video phải nêu đích danh quan niệm sai rồi bác bỏ, không được để người xem tự suy ra. https://pmc.ncbi.nlm.nih.gov/articles/PMC8932681/
- **Huang & Grant 2020, Frontiers in Communication**: mã hóa 306 video khoa học năm 2019 của 52 kênh, so sánh nhóm nhiều view với nhóm ít view. Các yếu tố liên quan đến độ phổ biến: mức kích thích cảm xúc (V=0,31), "trạng thái câu chuyện" tức mức độ có cốt truyện (0,27), khoảnh khắc thay đổi (0,24), khoảnh khắc vỡ lẽ (insight, 0,18), câu hỏi kịch tính (0,15). Video có cảm xúc từ trung bình trở lên và có cốt truyện rõ thì có odds nhiều view cao gấp ~3 lần. Đây là tương quan, chưa chứng minh nhân quả. https://www.frontiersin.org/journals/communication/articles/10.3389/fcomm.2020.581349/full
- **"But / therefore" (Trey Parker & Matt Stone, lớp NYU, mtvU "Stand In", 2011)**: không viết chuỗi "rồi thì… rồi thì…", mà viết "điều này xảy ra, **vì vậy** điều kia xảy ra, **nhưng** rồi điều này xảy ra, **vì vậy**…". Mối quan hệ nhân quả giữa các nhịp là thứ tạo nên câu chuyện.
  - https://www.cinemablend.com/television/Watch-Trey-Parker-Matt-Stone-Teach-NYU-Students-About-Writing-35698.html
  - https://nofilmschool.com/2015/04/tony-zhou-storytelling-video-essay-f-fake-therefore-but-and-then
- **Tài liệu sản xuất của MrBeast bị rò rỉ năm 2024** (được xác nhận gián tiếp qua nhân viên cũ): "The first minute… is the most important minute". Phút 1–3 là lúc "transition from hype to execution", phút 3–6 dành cho nội dung hấp dẫn mà đơn giản, và giữa video phải "re-engage the viewer". Ví dụ trong tài liệu: 60 triệu lượt click thì mất 21 triệu người trong phút đầu, và đó được coi là kết quả tốt. Tài liệu viết cho kênh giải trí quy mô lớn nên chỉ tham khảo cấu trúc. https://www.alexanderjarvis.com/memo-how-to-succeed-in-mrbeast-production/ , https://www.tubefilter.com/2024/09/17/mrbeast-internal-production-guide-leaked-key-points/
- **Kurzgesagt (trang quy trình chính thức)**: nghiên cứu, có bảng nguồn cho từng video, chuyên gia kiểm tra; kịch bản là xương sống, và **giọng đọc quyết định nhịp thời gian mà đội hoạt hình phải bám theo**. Viết kịch bản là khâu tắc nghẽn, tổng cộng ~1.200 giờ cho mỗi video. https://kurzgesagt.org/youtube/ , https://www.gigazine.net/gsc_news/en/20200217-science-animation-making/

### 1.2 Các kiểu hook trong 5–15 s đầu [Ý KIẾN, tổng hợp]
| Kiểu | Mẫu tiếng Việt | Hợp với |
|---|---|---|
| Câu hỏi | "Tại sao lò vi sóng làm nóng đồ ăn mà không làm nóng cái đĩa?" | hiện tượng đời thường |
| Nghịch lý | "Máy bay nặng 400 tấn, nhưng không khí lại giữ được nó." | lực, năng lượng |
| Sự thật gây sốc | "Mỗi lần bạn phanh, chiếc xe biến động năng thành nhiệt đủ để luộc một quả trứng." | số liệu, quy mô (phải có nguồn) |
| Cold open vào kết quả | Hình vẽ hoàn chỉnh của cỗ máy chạy trước, sau đó lật về trang trắng: "Làm sao để đi tới được cái này?" | máy móc nhiều bộ phận |
| Quan niệm sai | "Hầu hết chúng ta nghĩ… Nhưng điều đó sai." | kiểu Veritasium |

### 1.3 Cách các kênh tham chiếu dựng cấu trúc
Mục này chủ yếu là **quan sát của người viết [Ý KIẾN]**. Không truy xuất được timestamp đáng tin (trang YouTube không trả về phần mô tả hay transcript), nên **không ghi timestamp nào chưa kiểm chứng**. Muốn đo cụ thể thì mở Chapters trong mô tả video và ghi lại.

| Kênh | Mô thức | Ví dụ |
|---|---|---|
| Veritasium | Mở bằng câu hỏi hoặc thí nghiệm tưởng tượng → nêu đáp án "ai cũng nghĩ" → "nhưng sai" → lịch sử/nhân vật → giải thích → khoảnh khắc vỡ lẽ | "The Big Misconception About Electricity" (2021) mở bằng thí nghiệm tưởng tượng: mạch điện có dây dài hàng giây ánh sáng, hỏi bao lâu thì bóng đèn sáng. "The Most Misunderstood Concept in Physics" (2023, entropy) mở bằng câu "Trái Đất nhận được gì từ Mặt Trời?", đáp án phổ biến "năng lượng" bị bác bỏ |
| Steve Mould | Cho xem hiện tượng thật trước ("cái này lẽ ra không chạy được") → đoán giải thích trực giác → thử và thấy sai → dựng mô hình đơn giản → giải thích đúng | Chain fountain ("Mould effect") |
| Kurzgesagt | "Hãy tưởng tượng…" hoặc kịch bản quy mô cực lớn, cảm xúc và tính hài hước (những chú chim), các chương có tiêu đề, kết bằng ý nghĩa mang tính hiện sinh | Theo chính kênh: giọng đọc dẫn nhịp hoạt hình |
| MinutePhysics | Vẽ tay bằng bút dạ, tua nhanh time-lapse, 1 câu hỏi = 1 video, thông tin rất dày. Ban đầu ~1 phút, nay thường 4–7 phút (Wikipedia) | Henry Reich nói mình lấy cảm hứng từ RSA Animate, xkcd, Khan Academy (Tubefilter 2011) |
| TED-Ed | Bài học hoạt hình 3–5 phút, thường mở bằng một cảnh cụ thể ("Năm 1854…") hoặc bằng ngôi "bạn". Một tác giả kể kịch bản dài 800–900 từ, "simple and direct", theo hướng dẫn của TED-Ed | https://edsurge.com/news/2018-08-16-behind-the-scenes-of-ted-ed-s-wildly-popular-youtube-channel-for-students |
| Real Engineering | Mở bằng một vấn đề hoặc câu chuyện thực tế → ràng buộc kỹ thuật → con số → giải pháp. Video dài 15–25 phút | |
| Branch Education | Mở bằng vật thể và một con số về quy mô → hình tách lớp (exploded view) → zoom dần từ vĩ mô xuống vi mô, từng lớp một. Có chapters | Người sáng lập nói phương pháp là "tháo rời công nghệ rồi lắp lại" bằng 3D |
| Lesics / Learn Engineering | "Tiến hóa thiết kế": bắt đầu bằng cỗ máy đơn giản nhất → chỉ ra lỗi → thêm bộ phận sửa lỗi → lỗi mới… Đây chính là but/therefore | **Rất hợp với kênh này** |
| Jared Owen | Cắt lớp 3D, xoay chậm, đi từ ngoài vào trong, nhãn chữ ngắn, thường hỏi khán giả nên làm chủ đề gì tiếp | |

### 1.4 Độ dài các phần trong video 5 phút [Ý KIẾN]
Hook 5–15 s · lời hứa/mức độ quan trọng 10–20 s · quan niệm sai và bác bỏ 30–60 s · cơ chế (2–3 bước) 90–120 s · re-hook ngắn quanh 2:00–2:30 · leo thang/chi tiết "đắt" 45–75 s · payoff 20–40 s · tóm tắt 15–20 s · callback + teaser + end screen 20–25 s. Bảng beat cụ thể ở mục 7.

---

## 2. Giữ chân người xem (retention)

### Bằng chứng (YouTube Help)
- Báo cáo Audience retention: đường phẳng nghĩa là người xem xem hết đoạn đó; video thường giảm dần ("Videos on YouTube generally taper off"). Đoạn đồ thị vọt lên (spike) có thể là đoạn hay, nhưng cũng có thể là **đoạn khó hiểu khiến người xem tua lại**. Đoạn tụt xuống (dip) là chỗ bỏ xem hoặc tua qua. Chỉ số **"Intro" = % còn xem sau 30 s đầu**. Muốn cải thiện thì cho tiêu đề và thumbnail khớp với nội dung, và thử nghiệm 30 s đầu. Nên so với "typical retention" của 10 video gần nhất có độ dài tương tự. https://support.google.com/youtube/answer/9314415
- Hệ thống đề xuất dùng "viewing behaviour, likes, dislikes, subscriptions and feedback, including from satisfaction surveys". https://www.youtube.com/howyoutubeworks/product-features/recommendations/
- Chapters: mốc đầu là 00:00, ≥ 3 mốc tăng dần, mỗi chương ≥ 10 s. https://support.google.com/youtube/answer/9884579
- End screen: trong 5–20 s cuối, video ≥ 25 s, tối đa 4 phần tử (16:9). https://support.google.com/youtube/answer/6388789
- **Guo, Kim & Rubin 2014** (6,9 triệu phiên xem trên edX): video ngắn hơn thì tương tác tốt hơn, khuyến nghị dưới 6 phút cho mỗi đoạn. **Video vẽ tay kiểu Khan (tablet drawing) hấp dẫn hơn slide.** Video có cảm giác cá nhân, gần gũi hấp dẫn hơn video studio bóng bẩy. Đây là bối cảnh học trực tuyến, nhưng ủng hộ cả độ dài ~5 phút lẫn phong cách vẽ tay. https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf , tóm tắt: https://flexible.learning.ubc.ca/?p=2444
- Độ dài: không tìm được phát biểu chính thức nào nêu một "độ dài lý tưởng". Các nguồn thứ cấp dẫn lời René Ritchie (YouTube) rằng video nên dài vừa đủ cần thiết và không hơn (chưa kiểm chứng nguồn gốc). https://www.toptal.com/creator/post/youtube-shorts-length

### Ý kiến / kinh nghiệm (chưa có nghiên cứu công bố)
- Thường mất ~20% người xem trong 15 s đầu (vidIQ, không có nguồn gốc). https://vidiq.com/blog/post/youtube-intros/
- "Pattern interrupt" (cứ vài giây đổi hình, góc máy hoặc âm thanh): là lời khuyên phổ biến trong giới làm YouTube, **không tìm thấy nghiên cứu nào đưa ra con số chuẩn**. Với hoạt hình phác thảo, tác dụng tương đương đến từ: nét mới được vẽ ra, trang giấy lật, nhân vật doodle phản ứng, màu nhấn xuất hiện, và một nhịp âm thanh.
- Re-hook giữa video (mở một vòng tò mò mới ở khoảng 40–50% thời lượng) cũng chỉ là kinh nghiệm (tài liệu MrBeast ở trên).
- Chapters có thể khiến người xem nhảy qua phần đầu. Vì vậy chương 1 nên bắt đầu sau hook, và tiêu đề chương nên gợi tò mò thay vì tiết lộ đáp án.

---

## 3. Viết kịch bản cho giọng đọc

### Tốc độ
- Tiếng Anh, video giải thích: ~140–160 từ/phút; bài khó hoặc nhiều số thì chậm hơn (125–150). Nguồn là các blog ngành, **[Ý KIẾN]**. TED-Ed: kịch bản 800–900 từ cho 3–5 phút (một giai thoại).
- **Tiếng Việt [BẰNG CHỨNG]**: Pellegrino, Coupé & Marsico 2011 (*Language* 87:3) đo tiếng Việt đọc thành tiếng ở **5,22 âm tiết/s**. Tiếng Anh 6,19, tiếng Quan Thoại 5,18, tiếng Nhật 7,84. Tiếng Việt chậm về âm tiết nhưng mỗi âm tiết chứa nhiều thông tin, nên tốc độ truyền thông tin tương đương các ngôn ngữ khác. https://www.gwern.net/doc/cs/algorithm/information/2011-pellegrino.pdf
- **[ĐO TẠI CHỖ]** 21 Shorts của kênh (`pieces/*/voice`, eleven_v3, giọng "Tuan Khang – Emotional Narrator"): **2,98 âm tiết/s ≈ 180 âm tiết/phút**, chưa tính quãng nghỉ 0,5 s giữa các câu. Như vậy giọng này chậm hơn người Việt đọc tự nhiên khoảng 40%: chậm, giàu cảm xúc, hợp với giải thích. Mỗi âm tiết trung bình 4,42 ký tự (tính dấu cách và dấu câu), tức ~13,2 ký tự/s.
- **Quy đổi cho video 5:00**: trừ ~25 s (end screen, khoảng lặng, nhạc) còn ~4:35 giọng nói. 275 s × 2,98 ≈ 820 âm tiết ≈ **3.600–3.700 ký tự** (khoảng an toàn 3.300–4.000). Nếu tăng tốc độ giọng lên 1,1× thì cần ~4.000 ký tự. Một Shorts hiện tại ≈ 700–750 ký tự, nên **1 video dài ≈ 5 Shorts**.
- Eleven v3 có tiếng Việt và giới hạn **5.000 ký tự/lần gọi**. Multilingual v2 **không có** tiếng Việt, Flash v2.5 có. https://elevenlabs.io/docs/overview/models . Nên tạo theo từng câu hoặc từng đoạn như quy trình hiện tại để sửa lỗi cục bộ.

### Viết cho tai nghe [Ý KIẾN + nguyên tắc Mayer]
- Câu ≤ ~20 âm tiết (khoảng 6–7 s), mỗi câu một ý, mỗi câu một nhịp hình. Thỉnh thoảng chen một câu rất ngắn để tạo nhịp ("Sai rồi.", "Và đây là mấu chốt.").
- Dùng từ nối nhân quả thay cho "và": **"nhưng… / vì vậy… / thế nên… / hóa ra…"** (but/therefore).
- Viết số bằng chữ (đã là quy ước của kênh). Làm tròn ("khoảng bốn mươi hai độ"). Mỗi câu tối đa 1 con số. Đưa số về đơn vị đời thường ("bằng ba chiếc xe máy").
- Ẩn dụ: một ẩn dụ chính xuyên suốt video, giới thiệu sớm và quay lại ở payoff. Nói rõ chỗ ẩn dụ không còn đúng.
- Thuật ngữ: giới thiệu khi hình đã cho thấy nó, nói tối đa 2 lần, có chữ viết tay trên màn hình (xem phần redundancy ở dưới).
- Gọi trực tiếp "bạn". Tránh câu bị động dài, tránh chuỗi danh từ ghép kiểu Hán Việt liên tiếp.
- Đọc to toàn bộ kịch bản trước khi tạo giọng. Đánh dấu chỗ giọng AI dễ đọc sai (từ đồng âm, tên riêng, đơn vị như "kWh", "°C") và viết lại thành chữ.

---

## 4. Kịch bản hình / storyboard

### Quy trình [Ý KIẾN, theo thông lệ ngành]
1. **Kịch bản A/V hai cột**: cột trái là LỜI (từng câu, có ID), cột phải là HÌNH (vẽ gì, nét nào xuất hiện, màu nhấn ở đâu, nhân vật làm gì, chữ trên màn hình).
2. **Shot list / beat list**: mỗi câu = 1 dòng, gồm ID, thời lượng ước tính (số âm tiết ÷ 3), loại hình (sơ đồ / cảnh đời thường / nhân vật / chữ), chuyển cảnh.
3. **Storyboard**: 1 khung cho mỗi nhịp hình (~50–60 khung cho 5 phút), vẽ nhanh bằng que diêm.
4. **Animatic**: ghép giọng thật (hoặc giọng tạm `--scratch`) với các khung tĩnh theo đúng thời gian. Xem liền một mạch để tìm đoạn chết hình hoặc đoạn khó hiểu **trước** khi làm hoạt hình. Kurzgesagt: giọng đọc quyết định thời gian, và hoạt hình bám theo giọng.

### Nhịp đổi hình
- [Ý KIẾN, blog ngành] Lời dẫn không lộ mặt: 3–5 s/cảnh; giải thích dày: 3–6 s; phim tài liệu: 4–7 s; phim Mỹ trung bình 5–7 s/shot. https://www.overseeros.com/blog/how-often-should-visuals-change-youtube-video . Không có nghiên cứu chuẩn cho dạng video giải thích.
- **Khuyến nghị cho kênh**: 1 câu = 1 nhịp hình (5–7 s). Trong mỗi nhịp, **cứ 2–4 s có một thay đổi** (nét mới được vẽ, mũi tên, màu nhấn, nhân vật cử động). **Đổi bố cục hoặc lật trang mỗi 8–15 s**. Riêng sơ đồ tổng ở payoff có thể giữ 15–25 s nếu các bộ phận lần lượt sáng lên. Cả video 5 phút ≈ 50–60 nhịp, ≈ 20–25 trang.
- **Đồng bộ với lời (temporal contiguity, Mayer)**: nét bắt đầu vẽ đúng lúc lời nhắc tới vật đó, hoặc sớm hơn 0,2–0,5 s. Không để hình đi trước lời quá 1 s.

### Nguyên tắc học đa phương tiện [BẰNG CHỨNG, Mayer]
- **Redundancy**: hình + lời dẫn tốt hơn hình + lời dẫn + chữ đầy đủ trên màn hình. Chữ trên màn hình chỉ nên là **từ khóa ngắn, đặt cạnh phần hình nó mô tả**. Có ngoại lệ khi gặp thuật ngữ lạ hoặc nhịp chậm. https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
- **Signaling**: làm nổi bật phần đang được nói tới, đúng vai trò của **màu nhấn duy nhất**. Phần không được nói tới để xám hoặc mờ đi.
- **Coherence**: bỏ hết chi tiết trang trí không phục vụ ý. Phong cách graphite tối giản có lợi ở điểm này.
- **Segmenting**: chia video thành các chương ngắn (khớp với chapters).

### Hoạt hình trắng / phác thảo
- [BẰNG CHỨNG yếu] Richard Wiseman và Cognitive Media (RSA Animate): bản hoạt hình bảng trắng so với bản người nói trước camera, cùng một âm thanh, khoảng 2.000 người tự chọn tham gia. Kết quả được báo cáo: nhớ thông tin nhiều hơn ~15%, thấy giải trí hơn 33%, sẵn lòng chia sẻ hơn 66%. **Chưa qua bình duyệt, không có dữ liệu thô.** https://cognitive-media.squarespace.com/whiteboard-animation-research
- [BẰNG CHỨNG] Guo 2014: video vẽ tay kiểu Khan có tương tác cao hơn slide (xem mục 2).
- [Ý KIẾN] Điều làm phác thảo hấp dẫn: thấy bàn tay hoặc nét vẽ hình thành (dự đoán xem nó sẽ thành hình gì, một vòng tò mò rất nhỏ), ẩn dụ thị giác, hài hước nhẹ. Điều gây chán: vẽ quá chậm so với lời, toàn chữ, trang tĩnh quá 6–8 s, tay vẽ che hình, mọi trang cùng một bố cục.
- **Nhân vật doodle**: dùng làm người hỏi thay khán giả (nói ra quan niệm sai, giống "học sinh" trong video đối thoại của Muller), phản ứng ở các điểm re-hook và payoff, chỉ tay vào chỗ cần nhìn. Không xuất hiện liên tục, chỉ ở ~20–30% số nhịp.
- **Sơ đồ hay cảnh thật**: mở bằng cảnh đời thường (người dùng, bối cảnh) để có tính cụ thể và cảm xúc → chuyển sang mặt cắt hoặc sơ đồ để giải thích → quay lại cảnh đời thường ở payoff, kèm hiểu biết mới.
- **Lượng chữ**: ≤ 3–5 từ mỗi nhãn, ≤ 2 nhãn mới mỗi nhịp, chữ viết tay. Con số quan trọng thì viết lên màn hình đúng lúc đọc.

---

## 5. Đóng gói (packaging)

- [BẰNG CHỨNG] Thumbnail 16:9, khuyến nghị 3840×2160 (tối thiểu rộng 640), JPG/PNG, ≤ 50 MB, tài khoản phải được xác minh. https://support.google.com/youtube/answer/72431
- [BẰNG CHỨNG] Có thể A/B test tối đa 3 tiêu đề và/hoặc thumbnail. YouTube chọn phương án thắng theo **watch time**, không theo CTR. Không áp dụng cho Shorts, video "made for kids" hay video riêng tư. https://support.google.com/youtube/answer/16391400
- [BẰNG CHỨNG] Muller: "My goal with the title and thumbnail is always to help people understand what is this video actually about". Theo ông, rõ ràng quan trọng hơn câu click. YouTube cũng gắn chỉ số Intro với việc tiêu đề và thumbnail có khớp nội dung hay không.
- [Ý KIẾN] Công thức cho kênh:
  - Tiêu đề ≤ ~60 ký tự, có vật thể cụ thể + khoảng trống tò mò: "Vì sao lò vi sóng không làm nóng cái đĩa?", "Cái phanh biến tốc độ thành gì?". Tránh tiêu đề chung chung kiểu "Cách hoạt động của X" (dùng làm tên series hoặc từ khóa trong mô tả).
  - Thumbnail: 1 vật thể vẽ to + 1 chi tiết màu nhấn (chỗ "bí ẩn") + nhân vật doodle với biểu cảm. Tối đa 3 từ viết tay, không lặp lại tiêu đề. Kiểm tra ở kích thước nhỏ (~168 px).
  - Mô tả: 1–2 câu tóm tắt đầu tiên có từ khóa (tiếng Việt có dấu, thêm biến thể không dấu nếu tự nhiên), sau đó chapters, rồi nguồn tham khảo (lấy từ `research.md`, giống bảng nguồn của Kurzgesagt), rồi hashtag.
  - Cắt 1–2 Shorts dọc từ hook/payoff để dẫn về video dài.
- **Khán giả Việt Nam**: không tìm thấy số liệu đáng tin về hành vi xem video khoa học/giáo dục tại Việt Nam (chỉ có bảng xếp hạng kênh như Playboard). Nên tự đo bằng YouTube Studio: tỷ lệ xem trên di động, nguồn traffic, phần trăm còn lại ở 0:30.

---

## 6. Ngân sách ElevenLabs

[BẰNG CHỨNG] https://elevenlabs.io/pricing (tra ngày 06/12/2026). Trên website mọi model tốn 1 credit/ký tự. Qua API: v2/v3 tốn 1 credit/ký tự, Flash/Turbo tốn 0,5. Lưu ý `channel/README.md` ghi Starter "~40.000 ký tự", **trang giá hiện tại ghi 30.000**, nên cần cập nhật README.

Giả định: 1 video 5 phút ≈ **3.650 ký tự** (eleven_v3, 1 credit/ký tự). Tạo lại ×1,5 nghĩa là thêm 50% để làm lại câu hỏng, ×2 là làm lại nhiều.

| Gói | Giá/tháng | Credit/tháng | Video 5' (tạo 1 lần) | ×1,5 | ×2 | Ghi chú |
|---|---|---|---|---|---|---|
| Free | $0 | 10.000 | 2 | 1 | 1 | Không có giấy phép thương mại (theo README kênh) |
| Starter | $6 ($1 tháng đầu) | 30.000 | 8 | **~5** | ~4 | Có giấy phép thương mại |
| Creator | $22 ($11 tháng đầu) | 121.000 | 33 | **~22** | ~16 | Mua thêm credit được (~$0,18/phút) |
| Pro | $99 | 600.000 | 164 | ~109 | ~82 | |
| Scale | $299 | 1.800.000 | — | — | — | Dư thừa |

- Lịch 1 video dài/tuần (~4–5/tháng) cộng 2–4 Shorts cắt từ video dài (không cần tạo giọng mới): **Starter vừa đủ nhưng sát nút**. **Creator thoải mái**, còn chỗ cho Shorts độc lập (~750 ký tự/Shorts).
- Tiết kiệm: chỉ tạo lại câu hỏng (đã chia theo câu sẵn). Dùng giọng tạm `--scratch` cho animatic, chỉ tạo giọng ElevenLabs khi kịch bản đã chốt.

---

## 7. Mẫu đề xuất cho kênh

### 7.1 Beat sheet 5:00 (300 s, ~820 âm tiết, ~3.650 ký tự)

| # | Mốc | Thời lượng | Beat | Mục đích / nội dung hình | ~Âm tiết |
|---|---|---|---|---|---|
| 1 | 0:00–0:12 | 12 s | **Hook** | Câu hỏi, nghịch lý hoặc cold open vào kết quả. Trang đầu có 1 hình mạnh, màu nhấn vào "chỗ bí ẩn" | 30 |
| 2 | 0:12–0:30 | 18 s | **Lời hứa + mức độ quan trọng** | Vì sao đáng quan tâm (đời thường, an toàn, tiền, quy mô). Hứa "cuối video bạn sẽ hiểu… và thấy một chi tiết bất ngờ" (vòng mở #1). Có thể có tên kênh viết tay ≤ 2 s | 50 |
| 3 | 0:30–1:00 | 30 s | **Quan niệm sai** | Nhân vật doodle nói ra cách hiểu phổ biến, hình minh họa cách hiểu đó, kèm lý do nó nghe có vẻ đúng | 85 |
| 4 | 1:00–1:20 | 20 s | **"Nhưng…"** | Một quan sát hoặc thí nghiệm bác bỏ cách hiểu đó. Gạch chéo bằng màu nhấn | 55 |
| 5 | 1:20–2:20 | 60 s | **Cơ chế, tầng 1** | Dựng cỗ máy từ đơn giản nhất: phiên bản 1 → lỗi → "vì vậy" thêm bộ phận → … Mini-payoff ở ~2:00 | 170 |
| 6 | 2:20–2:30 | 10 s | **Re-hook** | "Nhưng vẫn còn một vấn đề…" hoặc "Và đây mới là phần thú vị". Lật trang, nhân vật phản ứng (vòng mở #2) | 25 |
| 7 | 2:30–3:40 | 70 s | **Leo thang, tầng 2** | Chi tiết đắt giá: con số, tối ưu kỹ thuật, trường hợp cực đoan. Zoom vào trong | 200 |
| 8 | 3:40–4:15 | 35 s | **Payoff** | Trả lời hook. Sơ đồ tổng hợp được ghép lại, từng phần sáng màu nhấn theo lời. Đóng vòng #1 và #2 | 95 |
| 9 | 4:15–4:35 | 20 s | **Tóm tắt** | 3 ý thành 3 doodle nhỏ, cộng 1 hệ quả thực tế ("lần tới khi bạn…") | 55 |
| 10 | 4:35–4:45 | 10 s | **Callback** | Quay lại hình mở đầu, giờ có thêm lớp hiểu biết mới | 25 |
| 11 | 4:45–5:00 | 15 s | **Teaser + end screen** | Câu hỏi của video sau, kèm đề nghị đăng ký. Chừa chỗ cho 2 phần tử end screen (video tiếp theo + subscribe), không đặt chữ quan trọng ở đó | 30 |

Chapters gợi ý: `0:00 Mở đầu` · `0:30 Ai cũng nghĩ thế…` · `1:20 Bên trong <vật>` · `2:30 Bí mật thật sự` · `3:40 Lời giải` · `4:15 Tóm lại`. Đủ ≥ 3 chương và mỗi chương ≥ 10 s.

Video dài 4–6 phút: co giãn beat 5 và beat 7. Hook, lời hứa, payoff và kết giữ nguyên độ dài.

### 7.2 Checklist kịch bản
- [ ] Viết được câu hỏi trung tâm thành 1 câu. Payoff trả lời đúng câu đó.
- [ ] Hook ≤ 15 s, không chào hỏi, không giới thiệu kênh trước hook.
- [ ] Trong 30 s đầu người xem biết sẽ được gì (lời hứa), và tiêu đề/thumbnail khớp với 30 s này.
- [ ] Có quan niệm sai được nêu đích danh rồi bác bỏ rõ ràng (không để người xem tự suy ra).
- [ ] Giữa các nhịp dùng "nhưng / vì vậy", gần như không có "và rồi". Thử đọc lướt: mỗi đoạn mở đầu bằng một từ nối nhân quả.
- [ ] ≥ 2 vòng mở, mọi vòng đều được đóng trước 4:35. Có 1 re-hook ở khoảng 2:00–2:40.
- [ ] Một ẩn dụ chính, quay lại ở payoff, có nói chỗ ẩn dụ không còn đúng.
- [ ] Câu ≤ ~20 âm tiết. Số viết bằng chữ, mỗi câu tối đa 1 con số, số đã làm tròn và quy về đơn vị đời thường.
- [ ] Mỗi con số hoặc khẳng định đều có nguồn trong `research.md`.
- [ ] Tổng ~780–880 âm tiết (~3.400–3.900 ký tự). Đếm bằng script trước khi tạo giọng.
- [ ] Đã đọc to toàn bộ. Đã viết lại tên riêng, đơn vị và từ viết tắt thành chữ để TTS đọc đúng.
- [ ] Có kết callback về hook và có teaser cho video sau.

### 7.3 Checklist storyboard / hình
- [ ] Kịch bản 2 cột: mỗi câu có ID và mô tả hình, ước tính thời lượng = số âm tiết ÷ 3 (s).
- [ ] Không nhịp nào tĩnh quá 4 s: luôn có nét mới, mũi tên, màu nhấn hoặc nhân vật cử động.
- [ ] Đổi bố cục hoặc lật trang mỗi 8–15 s. Không có 2 trang liền nhau dùng cùng một bố cục.
- [ ] Nét vẽ khớp với lời (bắt đầu ngay lúc nhắc tới hoặc sớm hơn ≤ 0,5 s). Tay hoặc bút không che phần đang giải thích.
- [ ] Màu nhấn duy nhất chỉ dùng cho "thứ đang được nói tới" (signaling), không dùng để trang trí.
- [ ] Chữ trên màn hình: nhãn ≤ 3–5 từ, ≤ 2 nhãn mới mỗi nhịp, đặt cạnh vật. Không chép lại lời dẫn.
- [ ] Nhân vật doodle có vai rõ ràng (người hỏi, người nói ra quan niệm sai, người phản ứng) và xuất hiện ở hook, quan niệm sai, re-hook, payoff.
- [ ] Mở và đóng bằng cảnh đời thường. Phần giữa là mặt cắt/sơ đồ, đi từ đơn giản đến phức tạp.
- [ ] Sơ đồ tổng ở payoff được ghép lại từ các mảnh đã thấy trước đó (không xuất hiện bộ phận mới).
- [ ] 15 s cuối chừa vùng trống cho end screen. Khung 16:9 an toàn cho tiêu đề chương.
- [ ] Animatic với giọng tạm được xem liền một mạch trước khi làm hoạt hình. Đánh dấu chỗ khó hiểu hoặc chết hình.
- [ ] Sau khi đăng (1–2 ngày): xem Intro (%) ở 0:30, các dip và spike. Spike có thể là đoạn khó hiểu, nên sửa ở video sau.

---

## Nguồn chính
- YouTube Help: chapters https://support.google.com/youtube/answer/9884579 · retention https://support.google.com/youtube/answer/9314415 · end screens https://support.google.com/youtube/answer/6388789 · thumbnails https://support.google.com/youtube/answer/72431 · A/B test https://support.google.com/youtube/answer/16391400 · recommendations https://www.youtube.com/howyoutubeworks/product-features/recommendations/
- YouTube blog: https://blog.youtube/creator-and-artist-stories/four-tips-to-hook-your-viewers-on/ · https://blog.youtube/creator-and-artist-stories/youtube-creator-playbook-tips-first-15
- Pellegrino et al. 2011: https://www.gwern.net/doc/cs/algorithm/information/2011-pellegrino.pdf
- Guo, Kim, Rubin 2014: https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf
- Huang & Grant 2020: https://www.frontiersin.org/journals/communication/articles/10.3389/fcomm.2020.581349/full
- Muller: https://thejournal.com/articles/2015/05/05/watching-videos-does-not-necessarily-lead-to-learning.aspx · https://openjournals.library.sydney.edu.au/IISME/article/view/6345 · https://www.creatorhandbook.net/inside-veritasium-an-interview-with-dr-derek-muller-12ad2351a4b3/
- Kulgemeyer & Wittwer 2022: https://pmc.ncbi.nlm.nih.gov/articles/PMC8932681/
- Mayer: https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
- Parker & Stone: https://www.cinemablend.com/television/Watch-Trey-Parker-Matt-Stone-Teach-NYU-Students-About-Writing-35698.html
- Kurzgesagt: https://kurzgesagt.org/youtube/
- MrBeast memo: https://www.alexanderjarvis.com/memo-how-to-succeed-in-mrbeast-production/
- Wiseman/Cognitive: https://cognitive-media.squarespace.com/whiteboard-animation-research
- TED-Ed: https://edsurge.com/news/2018-08-16-behind-the-scenes-of-ted-ed-s-wildly-popular-youtube-channel-for-students
- MinutePhysics: https://en.wikipedia.org/wiki/MinutePhysics · https://www.tubefilter.com/2011/10/14/minute-physics/
- ElevenLabs: https://elevenlabs.io/pricing · https://elevenlabs.io/docs/overview/models
