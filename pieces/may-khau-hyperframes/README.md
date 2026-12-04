# Máy khâu tạo mũi chỉ (HyperFrames, không lồng tiếng)

48 s, 1080x1920. Mẫu: máy may công nghiệp 1 kim mũi thắt nút kiểu JUKI DDL-8700 — 5.500 mũi/phút, hành trình kim 30,7 mm,
móc xoay trục ngang quay 2 vòng mỗi mũi, răng cưa 4 chuyển động [V]. Nguồn và nhãn [V]/[C]/[E]: `research.md`.
- `sew-time.js` đồng hồ chung PHI(t) (góc trục chính) + số liệu: kim theo tay quay – con trượt (l/r 3,5 [E]), móc bắt vòng chỉ ở 218°
  (kim nhích lên 2,4 mm), vòng chỉ tuột ở ~330° [E], răng cưa nhô lên 254° → 106°, cần giật chỉ ở đỉnh ~15° [E]; độ dài mũi 2,5 mm [E].
- 0–6 bên ngoài (nhìn trước, tốc độ thật) → xoay sang mặt cắt nhìn từ bên trái (mặt móc nhìn thẳng, vải đi phải → trái)
  → 12–30 một mũi chậm: kim xuống, tạo vòng chỉ, móc kéo vòng chỉ trùm qua thuyền suốt, cần giật chỉ siết, răng cưa đẩy vải
  → 30,5–38,6 nhiều mũi nhanh dần (chuỗi mũi khoá giữa vải) → 39–48 bên ngoài tốc độ thật, 92 mũi/giây.
- Camera chỉ tiến/lùi một chiều trong mỗi cảnh, không trôi qua lại.
Âm thanh `tools/audio.mjs`: tốc độ thật = chuỗi hài trên tần số mũi (vòng/giây) + móc (gấp đôi); chậm lại = "tạch" khi kim vào vải,
"ting" khi móc bắt vòng chỉ, tiếng rơi khi vòng chỉ tuột, tiếng trầm khi siết mũi, tick răng cưa; nhạc nền Rê trưởng.
Chuẩn hoá +3 dB + alimiter → −15,3 LUFS. check 0 lỗi, stillcheck PASS, không lặng > 1 s. Review độc lập: đã sửa 6 lỗi (vòng chỉ mất nét lúc móc bắt, thiếu một nhánh vòng chỉ, nhãn chỉ sai chỗ, kim đè tiêu đề, chữ "mỗi vòng quay" mâu thuẫn).
