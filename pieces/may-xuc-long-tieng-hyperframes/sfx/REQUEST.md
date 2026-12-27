# Âm thanh cần tạo (ElevenLabs, sound effects)

Lưu thành `sfx/<tên>.mp3` (tên đúng như cột đầu). Không giọng nói, không nhạc, không vang phòng lớn. Sau đó chạy `node tools/audio.mjs`
(tự giải mã, cân mức, đo đỉnh đầu tiên của từng file, đặt đúng thời điểm; file thiếu thì báo và bỏ qua).
"Loop" = tiếng đều từ đầu đến cuối, không tăng/giảm cao độ (để nối vòng không nghe thấy).

| File | Giây | Prompt (English) | Dùng ở đâu |
|---|---|---|---|
| `diesel_load.mp3` | 12 | Medium four-cylinder turbo diesel engine of a construction machine running under steady load at constant speed, close exterior recording, even tone, no gear changes, no voices | Loop. Cảnh 1 (0–9,5 s), cuối cảnh 6 (62–71 s), cảnh 8–9 (82,5–95,5 s) |
| `diesel_idle.mp3` | 10 | Diesel engine of an excavator idling steadily, low clatter, engine bay close-up, constant speed, no revving | Loop, nền rất nhỏ cảnh 2–5, cảnh 7; cảnh 6 phát chậm 0,7× khi máy quay chậm |
| `hydraulic_whine.mp3` | 8 | Steady high-pressure hydraulic pump whine of an excavator while cylinders are moving, constant pitch, slightly gritty, close recording | Loop, to nhỏ theo tốc độ xi lanh: cảnh 1, 5, 6, 8 |
| `pump_slow.mp3` | 8 | Slow rhythmic mechanical pumping of a small oil-filled piston pump turned by hand, soft metallic clicks and wet oil squish, about nine soft strokes every three seconds, close-up | Loop, cảnh 3 (19,5–30 s) |
| `oil_flow.mp3` | 6 | Thick hydraulic oil rushing through a steel pipe under pressure, smooth muffled hiss and low rumble, constant, close-up | Loop, chỉ khi dầu chảy: cảnh 2, 4, đoạn dọc ống dầu ở cảnh 6 (57–66 s) |
| `joystick_click.mp3` | 0.5 | Single light plastic and rubber click of a joystick lever being tilted, close-up, dry | Cần gạt nghiêng: 31,35 s; 34,95 s; 38,95 s |
| `valve_clunk.mp3` | 1 | Single dull metallic clunk of a hydraulic spool valve shifting inside a steel block, short, dry | Con trượt mở cửa: 31,95 s; 35,75 s |
| `bucket_dig.mp3` | 4 | Steel excavator bucket teeth biting into packed clay soil with small stones and dragging through it, heavy crunch then continuous scraping, close exterior recording | Răng gầu cắn đất: cảnh 1 (0,35 s), cảnh 6 (≈ 66,1 s), cảnh 8 (≈ 82,8 s) |
| `soil_dump.mp3` | 3 | A full excavator bucket of moist soil and clods falling into an empty steel dump truck bed, heavy thud then clods rattling on steel, exterior | Đất rơi vào thùng xe: cảnh 1 và cảnh 8 |
| `metal_creak.mp3` | 2 | Short heavy metal creak and groan of a loaded excavator arm joint lifting, greasy steel pins, close | Lúc nhấc gầu đầy: cảnh 1, 8; cần nhấc ở 41,5 s |
| `bucket_clank.mp3` | 1 | Single loose clank of an empty steel excavator bucket against its linkage pins, exterior, short | Gầu không quay về; gầu lắp vào ở 49,55 s |
| `tracks.mp3` | 8 | Slow steel crawler tracks of an excavator rolling over dry ground, steady clanking and squeaking of track links at constant slow pace, close-up | Loop, cảnh 7 (71–82,5 s), rõ nhất từ 78,6 s; cảnh 8 khi máy lùi (84,3–87,4 s) |
| `swing_motor.mp3` | 6 | Excavator upper structure swinging, steady hydraulic motor hum with soft gear meshing sound, constant speed, no start or stop | Loop, khi thân quay: cảnh 1, 7, 8 |
