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
| Lời đọc | ~820 âm tiết (780–880), ~3.650 ký tự. Giọng Tuan Khang v3 đo được ~2,98 âm tiết/s, ~4,4 ký tự/âm tiết. Một request v3 tối đa 5.000 ký tự |
| Nhạc | nền, −22…−25 dB dưới giọng (ducking); tổng −14 LUFS, TP −1.5 |
| Phụ đề | file .srt tiếng Việt, lấy từ narration (export.mjs tự sinh) |
| Đầu ra | `YYYY-MM-DD — <Tiêu đề>.mp4`, `.srt`, `thumbnail.png`, `youtube.md` |

## 1. Kịch bản lời: beat sheet 11 nhịp

Dùng đúng bảng **7.1 trong `research-longform.md`** (300 s, ~820 âm tiết). Tóm tắt:

| Mốc | Nhịp | Việc phải làm |
|---|---|---|
| 0:00–0:12 | Hook | Nghịch lý hoặc câu hỏi cụ thể, kèm hình mạnh ngay khung đầu. Không chào hỏi, không giới thiệu kênh. |
| 0:12–0:30 | Lời hứa | Vì sao đáng quan tâm. Hứa "cuối video bạn sẽ hiểu… và một chi tiết bất ngờ" (vòng mở #1). |
| 0:30–1:00 | Ngộ nhận | Nhân vật doodle nói ra cách hiểu phổ biến, và lý do nó nghe có vẻ đúng. |
| 1:00–1:20 | "Nhưng…" | Một quan sát bác bỏ cách hiểu đó; gạch chéo bằng màu nhấn. |
| 1:20–2:20 | Cơ chế, tầng 1 | Dựng từ phiên bản đơn giản nhất: lỗi → "vì vậy" thêm bộ phận… |
| 2:20–2:30 | Re-hook | "Nhưng vẫn còn một vấn đề…", lật trang (vòng mở #2). |
| 2:30–3:40 | Leo thang, tầng 2 | Chi tiết đắt giá, con số, trường hợp cực đoan; ví dụ đời sống Việt Nam. |
| 3:40–4:15 | Payoff | Trả lời hook; sơ đồ tổng ghép lại từ các mảnh đã thấy. Đóng vòng #1 và #2. |
| 4:15–4:35 | Tóm tắt | 3 ý thành 3 doodle nhỏ, cộng "lần tới khi bạn…". |
| 4:35–4:45 | Callback | Quay lại hình mở đầu với lớp hiểu biết mới. |
| 4:45–5:00 | Teaser + end screen | Câu hỏi của video sau; chừa vùng trống cho end screen. |

Chương mục YouTube: `0:00 Mở đầu` · `0:30 Ai cũng nghĩ thế…` · `1:20 Bên trong <vật>` · `2:30 Bí mật thật sự` · `3:40 Lời giải` · `4:15 Tóm lại`.
Video dài hơn hoặc ngắn hơn thì co giãn hai tầng cơ chế; giữ nguyên hook, lời hứa, payoff và kết.

**Cơ sở** (chi tiết trong research):
- Nêu rồi bác bỏ ngộ nhận giúp học tốt hơn giải thích "trơn" (luận án của Derek Muller).
- Câu chuyện rõ ràng và có cảm xúc đi kèm độ phổ biến cao hơn (Huang & Grant 2020).
- Vẽ tay giữ chú ý tốt hơn slide (Guo 2014).
- Chữ chỉ là nhãn ngắn đặt cạnh hình (Mayer).
- Chỉ số YouTube "Intro" là % người xem còn ở lại sau 30 giây, nên 30 giây đầu quyết định.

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
2. **Thay hình theo câu.** Một câu (≤ 20 âm tiết, 5–7 s) là một nhịp hình. Cứ 2–4 s phải có thứ gì đổi (nét mới, mũi tên, highlight, nhân vật cử động). Không nhịp nào đứng yên quá 4 s. Đổi bố cục hoặc lật trang mỗi 8–15 s, tức khoảng 50–60 nhịp và 20–25 trang mỗi video.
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

1. **Animatic trước, giọng sau.** Mốc tạm của mỗi câu = số âm tiết ÷ 3 (giây). Dựng animatic thô từ storyboard theo mốc tạm và xem liền một mạch. Chỉ khi kịch bản đã khóa mới gọi ElevenLabs, mỗi chương một lần. Sau đó lấy mốc thật từng câu (voice_words.py) và chỉnh lại mốc hình.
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
  - **MUST-FIX:** chữ đè nhau hoặc tràn vùng an toàn; hình mâu thuẫn với lời; sai khoa học; đứng yên quá 4 giây; chỗ nối chương bị giật.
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
  - Mỗi video khoảng 3.650 ký tự, cộng tới 50% đọc lại câu lỗi, tức khoảng 5.500 ký tự.
  - Tài khoản đang có hạn mức 39.717 ký tự/tháng (bảng giá Starter hiện chỉ ghi 30.000). Mức này đủ **khoảng 5–7 video dài/tháng**, chưa tính short.
  - Gói Creator ($22, 121.000 credit) đủ khoảng 22 video/tháng, tức gần như hằng ngày. Gói Pro ($99) thì dư.
  - Chỉ sinh lại câu lỗi, không sinh lại cả chương.
- **Thời gian máy:** đo được ở video thử khoảng 2,5–3 giờ cho một video, vừa một phiên tự động (xem §8).
- **Lịch:** 2 video dài/tuần (§9).

## 8. Bài học từ video thử "Vì sao có mùa?" (06/12/2026) — đã thành luật

- **Cấu trúc thư mục đã chứng minh:** `pieces/<slug>-long/`
  - `script.py`: nguồn lời duy nhất; đếm âm tiết; ghi `chN/voice/script.json`.
  - `shared/`: `head.html` 16:9, `props.js`, `bridges.js`, `score.js`.
  - `mkch.sh`: tạo chương từ khuôn.
  - `assemble.sh [--render]`: export từng chương, xoá frames, ghép, `long.srt`, `chapters.txt`.
  - `brief.md`: thế giới hình + bảng A/V.
  - `AGENT_BRIEF.md`: luật cho agent chương.
  - Copy nguyên bộ khuôn từ `pieces/mua-long/` cho video mới, thay props theo chủ đề.
- **Mỗi chương một agent, chạy song song**, sở hữu `chN/src/{sc,bridges,score}.js`. Cả 6 agent tự hội tụ về cùng một cách làm, nay là luật:
  - MỘT hàm vẽ cả trang theo thời gian toàn cục (những gì đã vẽ vẫn còn);
  - MỘT hàm camera theo thời gian toàn cục (keyframe + nội suy).
  - Nhờ vậy ranh giới câu không bao giờ giật.
- **Giọng trước:**
  - Khóa lời, tạo giọng cả bài một lượt (khoảng 3.600 ký tự cho 4:54).
  - `voice.mjs` từng chương song song.
  - Mỗi câu thành một era.
- **Thời gian máy (4 nhân):**
  - Agent vẽ song song: 8–15 phút mỗi chương.
  - Export: khoảng 1–1,5 phút cho mỗi 10 giây video, chạy tuần tự từng chương.
  - Ghép: 3 phút.
  - Một vòng review và sửa: khoảng 40 phút.
  - Tổng một video: khoảng 2,5–3 giờ. Vừa một phiên tự động.
- **Các lỗi review hay gặp** (đưa vào AGENT_BRIEF ngay từ đầu):
  - Camera lùi ra quá mép giấy (lộ mặt bàn), gây giật ở chỗ nối chương.
  - Vật hoặc chữ bị cắt ở mép khung khi camera đứng.
  - Chữ lọt vào dải phụ đề y > 960.
  - Hình của câu trước còn sót lại khi đã sang ý khác.
  - Font marker của kit (`inkStamp`, `pageTag`) rơi về font có chân: chỉ dùng `handLetter(..., { face: 'hand' })`.
  - Lửa, bếp tô vàng (vàng chỉ dành cho nắng): dùng cam `#e8913a`.
  - Lời và nhãn lệch số (lời "hai mươi ba độ rưỡi", nhãn 23,4°): chốt cách đọc số trong `script.py` trước khi tạo giọng.
- `channel/motioncheck.mjs` đã đo cả khung 16:9 (trước đây chỉ đo 1080 px bên trái).

## 9. Lịch tự động (2 video/tuần)

- **Lịch:** thứ Hai và thứ Năm, 7:54 giờ VN. Mỗi lần chạy làm trọn MỘT video dài theo `channel/DAILY-LONG.md`.
- **Báo cho anh:** lịch kiểm tra lúc 11:27 cùng ngày. Nếu phiên chưa xong thì hẹn kiểm tra lại mỗi 30 phút, tối đa tới 15:00.
- **Chủ đề:** dòng hạng A đầu tiên chưa có ✅ trong `channel/topics-long.md`.
