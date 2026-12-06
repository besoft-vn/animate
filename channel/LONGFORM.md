# LONGFORM — quy trình video dài YouTube (~5 phút, 16:9, sketchbook)

Tài liệu này thay cho DAILY.md khi lịch hằng ngày chuyển sang video dài. DAILY.md vẫn giữ nguyên cho short.
Chủ đề lấy từ `channel/topics-long.md`. Nghiên cứu nền nằm ở `channel/research-longform.md`.

## 0. Thông số cố định

| Hạng mục | Giá trị |
|---|---|
| Thời lượng | 4:30–5:30 (mục tiêu 5:00) |
| Khung hình | 16:9, 1920×1080, 24 fps |
| Style | sketchbook: giấy #f2ead8, mực #2a2420, chì #6f6a63, đất nung #d97757 chỉ dành cho nhân vật chính, dạ quang #f7d64a cho một từ hoặc một vật đang sáng |
| Giọng | Tuan Khang `GaEEAHHYlbueVlFfyrPr`, eleven_v3 |
| Lời đọc | 650–800 âm tiết, khoảng 3.200–3.900 ký tự |
| Nhạc | nền, −22…−25 dB dưới giọng (ducking); tổng −14 LUFS, TP −1.5 |
| Phụ đề | file .srt tiếng Việt, lấy từ narration (export.mjs tự sinh) |
| Đầu ra | `YYYY-MM-DD — <Tiêu đề>.mp4`, `.srt`, `thumbnail.png`, `youtube.md` |

## 1. Kịch bản lời: khung 7 nhịp

Tổng 5:00. Chỉ số thời gian là đích, chênh ±15 giây cũng được.

| Nhịp | Thời gian | Việc phải làm | Mẹo |
|---|---|---|---|
| **H — Hook** | 0:00–0:20 | Một nghịch lý hoặc câu hỏi cụ thể, kèm hình bất ngờ ngay khung đầu. Không chào hỏi, không giới thiệu kênh. | Câu đầu ≤ 12 âm tiết. Hình khớp tiêu đề và thumbnail để người xem thấy "đúng thứ mình bấm vào". |
| **P — Lời hứa** | 0:20–0:40 | Nói rõ cuối video người xem sẽ hiểu điều gì. Hé lộ một "món quà cuối" (một chi tiết thú vị để dành cuối video). | "Và cuối video, bạn sẽ biết vì sao…" |
| **M — Ngộ nhận** | 0:40–1:10 | Nêu cách giải thích phổ biến, rồi chỉ ra chỗ nó hỏng. | Vẽ ngộ nhận rồi gạch chéo bằng bút chì. Đó là khoảnh khắc "lật". |
| **C1–C3 — Giải thích** | 1:10–4:00 | 3 chương, mỗi chương 50–60 giây. Mỗi chương là một câu hỏi con, một cơ chế, một ví dụ đời thường. Chương sau xây trên chương trước. | Cuối mỗi chương cài một câu hỏi mở dẫn sang chương sau (vòng tò mò). |
| **E — Ví dụ / ứng dụng** | 4:00–4:30 | Áp vào đời sống Việt Nam: xe máy, nồi cơm, mưa bão, TP.HCM, Hà Nội… | Đây là chỗ trả "món quà cuối". |
| **R — Tóm tắt + kết** | 4:30–4:55 | Tóm lại 3 ý trong 3 câu. Quay lại hình ở hook, giờ người xem nhìn nó bằng con mắt mới. | Kết bằng hình, không kết bằng lời kêu gọi dài. |
| **N — Màn hình cuối** | 4:55–5:15 | Một câu gợi video tiếp theo (cùng loạt), chừa vùng trống cho end screen của YouTube. | Không có chữ quan trọng trong 20 giây cuối, vì end screen sẽ che. |

**Luật viết lời:**
- Câu ngắn, 8–20 âm tiết. Mỗi câu một ý. Viết để **nghe**, không viết để đọc: tránh mệnh đề lồng, tránh số lẻ (nói "gần 3%", không nói "3,34%").
- Mỗi chương có **đúng một** thuật ngữ mới. Gọi tên nó sau khi đã cho thấy nó bằng hình.
- Ẩn dụ phải vẽ được. Mỗi chương một ẩn dụ chính, ví dụ "đèn pin chiếu xiên", "miếng bọt biển hút nhiệt".
- Kiểm chứng mọi con số bằng nguồn trong `research.md` của piece. Ghi nguồn vào mô tả YouTube.
- Đọc to toàn bộ kịch bản và bấm giờ (hoặc chạy voice thử một chương) trước khi khóa.
- Trước khi gọi TTS: `node tools/textcheck.mjs` (chính tả, dấu câu, số đọc thành chữ).

## 2. Kịch bản hình: bảng A/V hai cột

Mỗi piece có `script.md` dạng bảng. Mỗi dòng là một **shot** dài 4–12 giây. Một câu lời dài thì tách thành 2 shot.

```
| # | t | LỜI (audio) | HÌNH (video) | Camera | Chữ trên hình |
|---|---|---|---|---|---|
| C2.3 | 2:14 | Trục Trái Đất nghiêng hai mươi ba độ rưỡi. | Quả địa cầu vẽ chì, trục được tô mực rồi nghiêng dần; cung góc 23,4° hiện ra | đẩy chậm vào trục | "23,4°" (highlight) |
```

**Luật hình** (nối tiếp FRAME.md, STORY.md, FORMATS.md):
1. **Trang giấy là thế giới.** Mỗi chương là một trang (hoặc một vùng lớn) của cuốn sổ. Chuyển chương bằng lật trang hoặc camera trượt sang trang mới, có tiêu đề chương viết tay ở góc. Chuyển shot trong chương bằng camera đi tiếp trên cùng trang, để người xem thấy hình cũ vẫn còn đó. Đó là "bản đồ" giúp nhớ.
2. **Thay hình theo câu.** Hình đổi khi câu đổi. Không giữ một hình tĩnh quá 8 giây; nếu câu dài thì thêm nét vẽ dần, mũi tên, highlight.
3. **Một nhân vật chính xuyên suốt** (doodleHero, tô màu đất nung), ví dụ giọt nước, tia sáng, hạt electron. Nó dẫn mắt người xem qua các chương.
4. **Ba lớp chữ:**
   - nhãn viết tay ngắn (≤ 3 từ) đặt cạnh vật;
   - tiêu đề chương ở góc trên trái;
   - một con số hoặc thuật ngữ tô dạ quang mỗi chương.
   Không viết lại nguyên câu lời lên hình. Phụ đề để YouTube lo.
5. **Vùng an toàn 16:9:** chữ nằm trong x 160–1760, y 120–960. Phần y 960–1080 để trống cho thanh phụ đề. 20 giây cuối, góc phải và giữa (x > 1100) để trống cho end screen.
6. **Nhịp nghỉ:** cứ khoảng 60 giây có 1–2 giây "thở": camera lùi ra cho thấy cả trang, chỉ có nhạc. Thường đặt ở cuối chương.
7. **Mỗi chương một "khoảnh khắc đẹp"** để cắt làm short dọc hoặc làm thumbnail: một hình lớn, rõ, có màu nhấn.
8. Chuyển động vẽ theo nhịp 2 (on 2s) với boil. Camera đẩy một hướng trong mỗi shot, không lắc qua lại.

## 3. Storyboard trước khi dựng

- Từ bảng A/V, vẽ storyboard bằng `tools/storyboard.mjs`: 1 khung cho mỗi shot, ghép thành lưới theo chương.
- Kiểm 3 điều trước khi code chuyển động:
  - Nhìn riêng các khung, không nghe tiếng, vẫn hiểu được mạch chuyện.
  - Không có hai shot liền nhau trông giống hệt nhau.
  - Mỗi chương có khoảnh khắc đẹp.
- Gửi lưới storyboard + bảng A/V cho reviewer độc lập (agent chỉ xem khung hình) trước khi dựng chuyển động. Sửa hướng lúc này rẻ nhất.

## 4. Dựng theo chương (bắt buộc)

5 phút ở 24 fps là 7.200 khung PNG 1080p, quá nặng cho đĩa phiên (mỗi khung khoảng 2–4 MB) và quá dài cho một lần render. Vì vậy:

```
pieces/<slug>-long/
  research.md   script.md   youtube.md
  voice/        # mp3 + timing từng chương (tts-elevenlabs.mjs)
  ch0-hook/     # piece con, mỗi cái ≤ 75 s, có index.html riêng
  ch1-.../  ch2-.../  ch3-.../  ch4-example/  ch5-outro/
  shared/       # nhân vật chính, palette, hàm dùng chung (copy vào từng chương)
  renders/      # chỉ giữ mp4 từng chương, xoá frames sau khi encode
```

1. **Giọng trước, hình sau.** Sinh giọng từng chương, lấy mốc thời gian từng câu (voice_words.py), rồi đặt mốc hình theo câu.
2. Mỗi chương build và export riêng ở 16:9: `--formats 16:9`. Encode xong thì xoá `renders/frames` ngay.
3. Ghép bằng ffmpeg concat (cùng codec, cùng fps). Trộn nhạc nền cả bài một lần sau khi ghép, để nhạc liền mạch qua chỗ nối chương. Normalize −14 LUFS.
4. Giữa các chương có 0,5–1 giây lật trang (âm thanh giấy) để che chỗ nối.
5. Kiểm tra cuối:
   - stillcheck PASS;
   - không im lặng quá 1,5 giây (trừ nhịp nghỉ có nhạc);
   - ebur128 trong khoảng −15…−13 LUFS;
   - .srt khớp lời (trễ dưới 0,3 giây).

## 5. Review (hai vòng)

- **Vòng 1, storyboard** (trước khi dựng chuyển động): mạch chuyện, ẩn dụ, khoảnh khắc đẹp, chữ.
- **Vòng 2, bản dựng:** reviewer độc lập xem khung cắt mỗi 3 giây và nghe bản ghép.
  - **MUST-FIX:** chữ đè nhau hoặc tràn vùng an toàn; hình mâu thuẫn với lời; sai khoa học; đứng hình quá 8 giây; chỗ nối chương bị giật.
  - Sửa hết MUST-FIX rồi mới giao.

## 6. Đóng gói YouTube (`youtube.md`)

- **Tiêu đề:** ≤ 60 ký tự, có câu hỏi hoặc nghịch lý; từ khóa chính đứng đầu. Ví dụ: "Vì sao có mùa hè? Không phải vì gần Mặt Trời".
- **Thumbnail 1280×720:**
  - một hình lớn lấy từ khoảnh khắc đẹp, nền giấy;
  - tối đa 3–4 từ viết tay, cỡ rất to;
  - một màu nhấn;
  - đọc được ở cỡ 160 px.
- **Mô tả:**
  - 2 câu tóm tắt;
  - chương mục (mốc 0:00 bắt buộc, ≥ 3 chương, mỗi chương ≥ 10 giây);
  - nguồn tham khảo;
  - link loạt và playlist;
  - 3–5 hashtag.
- **Chương mục** lấy thẳng từ mốc C1/C2/C3/E/R trong script.md.
- **Màn hình cuối:** 1 video cùng loạt và nút đăng ký, đặt vào vùng trống của 20 giây cuối.
- **Short quảng bá:** cắt khoảnh khắc đẹp của 1–2 chương, dựng lại 9:16 30–45 giây bằng pipeline short (DAILY.md). Bài FB dùng mẫu 📣 cũ, kèm link video dài.

## 7. Ngân sách và nhịp làm

- **Giọng đọc:**
  - Mỗi video khoảng 3.500–4.000 ký tự, cộng 20% dự phòng đọc lại, tức khoảng 4.500 ký tự.
  - Gói ElevenLabs hiện tại 39.717 ký tự/tháng → **tối đa khoảng 8 video dài/tháng** (2/tuần), chưa tính short.
  - Muốn làm hằng ngày (khoảng 30 video, khoảng 135k ký tự/tháng) cần gói cao hơn.
  - Chỉ sinh lại câu lỗi, không sinh lại cả chương.
- **Thời gian máy:** mỗi video gồm 6 chương con, mỗi chương render khoảng 10–20 phút. Một phiên tự động làm trọn một video là sát giới hạn, nên chia hai ngày:
  - **Ngày 1:** nghiên cứu, kịch bản, storyboard, review vòng 1.
  - **Ngày 2:** giọng, dựng, review vòng 2, giao.
- **Lịch đề xuất:** 2–3 video dài/tuần (thứ 3, thứ 5, thứ 7). Các ngày còn lại làm short HyperFrames hoặc short cắt từ video dài.
