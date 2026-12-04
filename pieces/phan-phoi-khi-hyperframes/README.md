# Cơ cấu phân phối khí (HyperFrames, không lồng tiếng)

48 s, 1080x1920. Môn Công nghệ 11 (Động cơ đốt trong, KNTT Bài 19 "Các cơ cấu trong động cơ đốt trong"). Mẫu: Toyota 1NZ-FE (Vios/Yaris),
75 × 84,7 mm, 2 trục cam trên nắp (DOHC), 16 xu páp, xích cam, con đội cốc đẩy thẳng xu páp [V]. Nguồn và nhãn [V]/[C]/[E]: `research.md`.
- `ppk-time.js` đồng hồ chung PHI(t) (góc trục khuỷu, chu kỳ 720°) + số liệu: thải mở 42° trước ĐCD, đóng 2° sau ĐCT [V];
  nạp 225°, vẽ ở vị trí VVT-i giữa: mở 20° trước ĐCT, đóng 25° sau ĐCD [V/E] → trùng điệp 22°; độ nâng ~8 mm [E];
  khe hở nhiệt nguội nạp 0,15–0,25, thải 0,25–0,35 mm [V] (vẽ 0,30 mm, phóng to).
- 0–4,6 xích cam nhìn từ trước, 3.000 vòng/phút → nhìn xuyên (zoom + mờ vỏ) vào mặt cắt → 6,6 tỉ số 2 : 1 (bộ đếm vòng khuỷu/cam,
  xích mờ chồng lên) → 10,5 một chu trình: cam đẩy con đội, lò xo, xu páp, đồ thị độ nâng vẽ dần → 21 mở sớm/đóng muộn/trùng điệp,
  phóng to lúc hai xu páp cùng mở → 27,5 khe hở nhiệt (xu páp nóng dài ra, khe nhỏ lại nhưng không mất) → 33,4 hai kiểu xu páp treo:
  đũa đẩy + cò mổ / trục cam trên nắp → 40,4 tăng tốc → 42,6 bọc vỏ lại: 25 lần mở/giây, mỗi lần ~12,5 ms [C].
- Camera chỉ tiến/lùi một chiều trong mỗi cảnh.
Âm thanh `tools/audio.mjs`: tốc độ thật = chuỗi hài trên tần số nổ 4 xi lanh (vòng/phút ÷ 30 = 100 Hz); chậm lại = nạp mở (âm lên),
đóng (tick), thải mở (âm xuống), đóng (tick trầm), bugi "tách"; cảnh 2:1 = nốt cao mỗi vòng khuỷu, nốt thấp mỗi vòng cam;
nhạc nền Mi thứ. Chuẩn hoá +6,3 dB + alimiter → −15,6 LUFS.
