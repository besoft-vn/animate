# Brief cho agent hoạt hình một chương — "Vì sao có mùa?" (video dài 16:9, sketchbook)

Bạn vẽ và hoạt hoạ ĐÚNG MỘT chương: `pieces/mua-long/<CH>/`. Giọng đã có (voice/, voice.json) — KHÔNG sửa lời/giọng.

## Bạn sở hữu (chỉ sửa những file này)
- `<CH>/src/sc.js` — toàn bộ cảnh của chương: `SCENES[id] = () => { ... }` cho MỌI id trong voice.json, và `TITLES[id] = '...'` (mô tả khung ngắn).
- `<CH>/src/bridges.js` — camera (`CAMS[id]`) và (hiếm) `BRIDGES` fade.
- `<CH>/src/score.js` — chỉ THÊM vài sfx nhỏ trên từ (chime/blip/sweep tại `VW(id,'từ')`), giữ nguyên phần pad.
- `<CH>/src/head.html` — chỉ nếu thật cần (vd thêm `cues`). Không đổi FPS/W/H/ERA logic.
KHÔNG sửa `pieces/mua-long/shared/*`, chương khác, voice/, script.py. KHÔNG chạy git (người quản lý commit). Helper riêng: đặt trong sc.js với tiền tố chương (vd `c3_flash`).

## Đọc trước
1. `pieces/mua-long/brief.md` — thế giới hình chung + bảng A/V của chương bạn (bám theo, được sáng tạo thêm trong tinh thần đó).
2. `pieces/mua-long/research.md` — số liệu (chữ trên hình phải khớp).
3. `pieces/mua-long/shared/props.js` — helper dùng chung (hero, heroScarf, drawSun, drawEarth/earthGeom/earthDot, drawOrbit, arrow, beam, flashlight, thermo, calendarPage, vnMap/city, label/labelAt, chTag, breathe, alphaDo, COL, TILT).
4. `plugins/animate/skills/animate/styles/sketchbook/STYLE.md` + `kit.js` (API: gline, gpencil, gfill, ghatch, scribbleFill, loopPts, sketchBox, writeOn, handLetter, highlight, underline, eraserTool, pencilTool, inkStamp, checkMark, sparkle, sweat, doodleStar, doodleBird, smudge, graphiteScribble...). Core: `ev(t,d)`, `seg`, `lerp`, `EZ`, `popS`, `TT` (thời gian hiện tại, bước 2 khung), `B` (boil), `camOf`.
5. Mẫu cách viết cảnh (9:16 nhưng cùng kit): `pieces/cau-vong/src/sc-world.js`, `pieces/cau-vong/src/bridges.js`.
6. Quy tắc kênh: `channel/DAILY.md` mục 5b (khung gọn, không lấm tấm), 5c (không đơ), 5e (chuyển cảnh tiết chế); `channel/LONGFORM.md` §2.

## Luật bắt buộc
- 1920×1080. Chữ trong x 160–1760, y 120–960; KHÔNG gì quan trọng ở y > 960. Nhãn 44–64px, ≤ 5 từ, cạnh vật; không chép lời đọc lên hình. Một highlight (dạ quang) mỗi trang. `chTag()` gọi trong mọi era (nó tự mờ sau 6 s).
- Màu = nghĩa: đất nung chỉ cho hero; vàng chỉ cho Mặt Trời/nắng; xanh xám = nước/lạnh; đỏ marker 1 lần/trang (tag đã dùng gạch chân đỏ — con dấu đỏ thêm 1 cái là tối đa); còn lại chì/mực.
- Trái Đất: Mặt Trời mặc định bên TRÁI; `tilt: -TILT` = Bắc ngả VỀ Mặt Trời (hạ chí), `+TILT` = ra xa (đông chí). Nếu đặt Mặt Trời bên phải thì đổi `sunAng: 0` và dấu tilt ngược lại — kiểm tra bằng still.
- Chương = MỘT trang. Mọi era vẽ cùng một trang: những gì đã vẽ ở câu trước vẫn còn (vẽ lại ở trạng thái đã xong) trừ khi bị gôm/xoá có chủ đích; câu mới vẽ dần thứ mới (chì → mực → màu, `part`/`reveal` theo `ev(VW(id,'từ'), d)`). Camera trượt sang vùng mới của trang khi cần chỗ (tọa độ thế giới có thể vượt 1920 — vẽ trang bằng `sketchPage()` một lần mỗi frame; nếu trang rộng hơn khung, tự vẽ thêm nền giấy ở vùng ngoài bằng `ctx.fillRect` màu SK.paper + vẽ lại lưới chấm, hoặc giữ mọi thứ trong 1920×1080 và dùng zoom camera — cách dễ: giữ trong khung, camera zoom vào vùng đang nói (z 1.0–1.6) rồi lùi ra).
- Camera: mỗi era một hướng đi; tại ranh giới era camera PHẢI liên tục (giá trị cuối era trước = đầu era sau) — viết camera theo thời gian toàn cục, không theo era, là cách chắc nhất. Không giật.
- Không đơ: mỗi 2–4 s có thay đổi; motioncheck PASS (không đoạn đứng > 1.5 s). Không lấm tấm: ≤ 10–12 vật nhỏ, r ≥ 18.
- Tất định: chỉ `RNG(...)`/`hash`, không Math.random/Date.
- Chữ tiếng Việt: dùng `label()` / `handLetter(..., { face: 'hand' })` (font Pangolin có dấu).

## Công cụ (chạy từ /home/user/animate)
```
T=plugins/animate/skills/animate/tools; C=pieces/mua-long/<CH>
node $T/build.mjs $C
node $T/still.mjs $C 2,6,10,14 /tmp/claude-0/<CH>-look.png --scale 0.5     # xem bằng Read tool
node $T/textcheck.mjs $C --every 12                                         # 0 cắt / 0 chồng
node channel/motioncheck.mjs $C 0 <duration>                                 # PASS
```
Xem still ở NHIỀU thời điểm (ít nhất 1 khung mỗi câu, và 2 khung sát mỗi ranh giới era để chắc không giật). Máy chỉ 4 nhân và 6 agent chạy song song: dùng `--scale 0.5`, đừng render cả video, KHÔNG chạy export.mjs.

## Xong khi
build OK, textcheck sạch, motioncheck PASS cả chương, bạn đã xem still mọi câu và mọi ranh giới. Báo lại: danh sách cảnh (id → hình), đường dẫn ảnh contact sheet cuối, kết quả motioncheck/textcheck, chỗ bạn thấy yếu nhất.

## Bố cục "hình mở đầu" dùng chung (ch1 h1–h2, ch5 v1–v2, ch6 r4 — callback phải nhận ra ngay)
- Lịch: `calendarPage(430, 360, 0.9, 'Tháng 7')`.
- Hero ở phố Hà Nội: hero tại (430, 760) r 80, `mood: 'calm'` + `sweat`, nhà ống chì phía sau x 200–700, y 560–860; nhiệt kế `thermo(700, 860, 240, 0.85)`.
- Sơ đồ quỹ đạo (bên phải): Mặt Trời `drawSun(1240, 470, 62)`; quỹ đạo `drawOrbit(1270, 470, 400, 330)` (gần tròn; Mặt Trời lệch tâm một chút); Trái Đất tháng 7 ở điểm xa `drawEarth(1670, 470, 58, { tilt: -TILT })` — chú ý Mặt Trời ở bên TRÁI Trái Đất ⇒ tilt âm = Bắc ngả về Mặt Trời (đúng cho tháng 7); Trái Đất tháng 1 ở điểm gần `(870, 470)`, khi đó Mặt Trời ở bên PHẢI của nó ⇒ dùng `sunAng: 0` và Bắc vẫn nghiêng cùng hướng không gian (tilt −TILT: cực Bắc lệch sang trái = ra xa Mặt Trời ⇒ đông). Nhãn "xa nhất" / "gần nhất" dưới Trái Đất.
