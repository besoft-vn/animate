# Hiệu ứng âm thanh cần tạo (ElevenLabs text-to-sound)

Đặt file mp3 (hoặc wav) đúng tên vào thư mục này rồi chạy `node tools/audio.mjs` (script tự giải mã, đo điểm bắt đầu thật và mức to của từng file, tự lặp, tự căn vào sự kiện, xuất `audio.wav` ở −15 LUFS).
Yêu cầu chung: tiếng thu thật, khô, một nguồn tiếng, không nhạc, không lời nói, không tiếng "whoosh" kiểu trailer. Với file dạng "loop": đều từ đầu tới cuối, không fade in/out.

| File | Prompt (English) | Giây | Kiểu | Dùng ở |
|---|---|---|---|---|
| `takeoff_roar.mp3` | Real field recording of a twin-engine airliner at full take-off thrust heard from beside the runway, deep steady jet roar with crackling low rumble, constant level, no voices, no music | 10 | loop | S1 0–9 s; cuối cú bay 77–90 s (nhỏ) |
| `runway_roll.mp3` | Aircraft tyres rolling fast on a concrete runway, heavy rubber rolling rumble with regular soft thumps over concrete joints, constant speed, no engine, no music | 8 | loop | S1 0–6 s, tắt đúng lúc bánh rời đất (6,0 s) |
| `clip_snap.mp3` | Close-up of a small wooden clothespin snapping open, one short dry click, quiet room | 1 | một lần | S2 11,2 s |
| `balloon_release.mp3` | Untied toy rubber balloon let go, air rushing out of the neck with a fluttering rubber buzz, pitch falling as it empties, close microphone, dry, no laughter | 5 | một lần | S2 11,2–15,9 s |
| `metal_dock.mp3` | Heavy precision metal ring sliding into place and seating with one solid soft clunk, workshop, dry, no reverb | 1.5 | một lần | lúc bộ phận vào chỗ: S3 18,0 · S4 24,4 · S5 31,2 · S6 37,6 · S7 43,6 · S8 50,1 · S9 56,4 s |
| `fan_buzz.mp3` | Large turbofan engine fan turning, low buzz-saw drone with airflow being sucked into a big intake, steady, recorded close to the inlet, no music | 8 | loop | S3, S8, S9; đầu cú bay 61,5–68 s (phát chậm) |
| `compressor_whine.mp3` | Jet engine compressor whine at ground idle, steady high thin turbine whistle with soft air hiss, recorded near the engine, no music, no voices | 8 | loop | S4, S7; cú bay 68–72,5 s |
| `igniter_light.mp3` | Jet engine igniter clicking rapidly two or three times and then fuel lighting with a soft deep whoomp of flame, close, dry | 2 | một lần | S5 31,8 s |
| `combustor_rumble.mp3` | Powerful steady gas burner flame inside a metal chamber, deep continuous combustion roar and rumble, constant level, no crackling wood, no music | 8 | loop | S5–S7; cú bay 71–75 s |
| `exhaust_jet.mp3` | Hot high-speed gas jet rushing out of a nozzle, loud continuous broadband rushing roar, steady, close, no music | 8 | loop | S6, S9; cú bay 76–79 s |
| `spool_up.mp3` | Turbofan engine spooling up from low idle to full power, whine rising smoothly in pitch and loudness over the whole clip, recorded outside near the engine, no music | 8 | một lần, tăng dần | cú bay 73,5–79,5 s (đỉnh ở 78,8 s, khi đồng hồ tới tốc độ thật) |
| `flyby.mp3` | Twin-engine airliner flying past overhead, jet noise swelling to a peak in the middle and then falling in pitch and fading away, outdoors, no voices, no music | 8 | một lần, đỉnh ở giữa | S11: đỉnh căn vào 80,4 s |
