# Động đất xảy ra như thế nào — bản HyperFrames (không lồng tiếng: nhạc nền nhẹ + hiệu ứng âm thanh)

- Số liệu: `pieces/dong-dat/research.md` (USGS, Britannica, BGS).
- Nhìn từ trên: đứt gãy trượt ngang có hàng rào + con đường bắc qua. Giữa hai trận, vùng xa trôi đều còn đứt gãy bị khóa → hàng rào cong theo đường arctan (biến dạng đàn hồi); khi đứt gãy trượt, phần gần đứt gãy bật về → các đoạn thẳng, LỆCH tại đứt gãy (thuyết bật đàn hồi, Reid 1910). Vân cỏ hai bên trôi đúng bằng độ dịch chuyển của vùng xa.
- Mặt cắt: chấn tiêu dưới sâu, chấn tâm ngay trên; sóng P / S lan đúng tỉ lệ tốc độ 6 : 3,5; sóng bề mặt (~3,1 km/s) bắt đầu ở chấn tâm, đến trạm sau cùng; băng địa chấn ghi đúng thứ tự P nhỏ → S lớn hơn → sóng bề mặt lớn nhất (hình làm chậm).
- `quake-time.js`: mốc thời gian chung cho hình và tiếng. `tools/audio.mjs`: nhạc nền Rê thứ 80 BPM (pad + arpeggio + bass, dày lên khi đá căng, lắng xuống dưới cú trượt, không có khoảng lặng dài) + hiệu ứng (đá kẽo kẹt dồn dập dần, tiếng nứt + rền + sub khi trượt, tiếng gõ khi sóng P tới, rung khi sóng S, cuộn dài khi sóng bề mặt, ngòi bút máy đo).
- Dựng lại: `npm i gsap@3.13.0` → `node tools/audio.mjs` → chuẩn hoá (volume + alimiter, ~−16 LUFS) → `npx hyperframes@0.10.9 check` → `npx hyperframes@0.10.9 render --output renders/final.mp4`.
