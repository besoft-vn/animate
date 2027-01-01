# Hiệu ứng âm thanh cần tạo (ElevenLabs text-to-sound)

Đặt file mp3 (hoặc wav) đúng tên vào thư mục này rồi chạy `node tools/audio.mjs` (script tự đo điểm bắt đầu thật và mức to, tự lặp, tự căn vào sự kiện, xuất `audio.wav` ở −15 LUFS). Thiếu file nào thì script báo tên file đó.
Yêu cầu chung: tiếng thu thật, khô, một nguồn tiếng, không nhạc, không lời nói, không tiếng "whoosh" kiểu trailer. File "loop": đều từ đầu tới cuối, không fade.

## Đã tạo (8 file)
Đoạn đều dùng để lặp: table_fan 3,0–6,5 s, wind_flow 0,5–6,9 s, wind_gusts 2,4–6,4 s, cockpit_hum 0,8–6,7 s (script cắt và nối chéo).

| File | Prompt (English) | Giây | Kiểu | Dùng ở (giây phim) |
|---|---|---|---|---|
| `table_fan.mp3` | Small electric table fan running at high speed, close, steady motor hum with soft airflow, quiet room, constant level, no voices, no music | 8 | loop | 16,3–24,5 |
| `wind_flow.mp3` | Smooth steady airflow rushing over a surface in a wind tunnel, soft even broadband air noise, no whistle, no gusts, constant level, no music | 8 | loop | 25,6–43,7 · 49,6–52,6 · 65,5–68,4 · 84,6–88,4 · 106,2–108,7 |
| `wind_gusts.mp3` | Real outdoor crosswind on an open airfield, strong wind with natural gusts, no birds, no voices, no aircraft, no music | 8 | loop | 110,4–113,7 |
| `cockpit_hum.mp3` | Airliner cockpit in cruise, steady muffled air conditioning and electronics hum, constant level, no voices, no alarms, no music | 8 | loop | 62,3–65,5 · 74,9–79,2 · 81,7–84,6 · 104,3–106,2 |
| `flap_motor.mp3` | Airliner wing flaps extending heard from the cabin, electric-hydraulic drive whirring for two seconds and stopping, dry, no music | 2.5 | một lần | bắt đầu ở 48,0 · 115,6 |
| `surface_servo.mp3` | Short soft hydraulic actuator moving a metal panel, one brief smooth whirr with a gentle stop, close, dry | 1 | một lần | 59,5 · 65,7 · 85,7 · 87,5 · 106,3 · 110,7 |
| `yoke_move.mp3` | Aircraft control column moved by hand, soft mechanical creak and light leather grip sound, one slow movement, close, dry, quiet cockpit | 1.5 | một lần | 63,8 (kéo) · 83,3 (xoay) |
| `pedal_press.mp3` | Heavy metal foot pedal pressed slowly by a shoe, soft mechanical travel ending in one dull thud, close, dry | 1 | một lần | 105,2 |

## Dùng lại (đã chép vào thư mục này)
| File | Từ phim | Dùng ở (giây phim) |
|---|---|---|
| `takeoff_roar.mp3` | động cơ phản lực | 0,0–11,6 to; các cảnh bay nhỏ, theo lực đẩy trong hình; 110,4–hết |
| `runway_roll.mp3` | động cơ phản lực | chỉ khi bánh còn trên đường băng: 0,0–6,5 · 43,7–49,6 · 110,4–113,7 · 113,7–118,5 |
| `flyby.mp3` | động cơ phản lực | đỉnh ở 9,5 |
| `lever_click.mp3` | xe cứu hoả | 77,2 (kéo cần ga về) |
| `metal_dock.mp3` | động cơ phản lực | 42,6 (chồng quả cân treo vào cánh) |
