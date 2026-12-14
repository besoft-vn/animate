# Source of truth for the narration: writes chN/voice/script.json and prints syllable/char counts.
import json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__))
CH = [
 ("ch1-hook", "Mở đầu", [
  ("h1", "Trưa tháng sáu, ngoài trời gần bốn mươi độ."),
  ("h2", "Trong phòng, chiếc điều hoà thổi ra làn gió mát rượi."),
  ("h3", "Nhưng có một sự thật lạ: chiếc máy ấy không hề tạo ra chút lạnh nào."),
  ("h4", "Nó chỉ làm đúng một việc: bê cái nóng trong phòng bạn, rồi ném ra ngoài trời."),
  ("h5", "Hết video này, bạn sẽ biết nó bê nhiệt bằng cách nào."),
  ("h6", "Và cả một chi tiết bất ngờ: cỗ máy điều hoà thời đầu không được làm ra để cho người mát."),
 ]),
 ("ch2-ngo-nhan", "Ai cũng nghĩ thế", [
  ("m1", "Nhiều người nghĩ điều hoà giống một tủ đá biết thổi gió: nó sinh ra hơi lạnh."),
  ("m2", "Lại có người tin gas điều hoà cứ dùng là hao, nên năm nào cũng phải nạp."),
  ("m3", "Nghe thì hợp lý, vì gió thổi ra lạnh thật."),
  ("m4", "Nhưng thật ra, lạnh không phải là một thứ để tạo ra. Lạnh chỉ là thiếu nhiệt."),
  ("m5", "Và nhiệt luôn tự chảy từ chỗ nóng sang chỗ lạnh, như nước chảy xuống dốc."),
  ("m6", "Phòng thì mát, ngoài trời thì nóng. Đẩy nhiệt ra ngoài là bắt nó leo ngược lên dốc."),
  ("m7", "Bằng chứng ở ngay ban công: cục nóng lúc nào cũng phả ra hơi nóng hầm hập."),
  ("m8", "Cái nóng ấy, vài phút trước, còn đang ở trong phòng bạn."),
 ]),
 ("ch3-bay-hoi", "Bay hơi thì lấy nhiệt", [
  ("b1", "Bí mật đầu tiên, thật ra bạn đã biết từ lâu."),
  ("b2", "Xoa chút cồn lên tay, bạn thấy mát lạnh ngay."),
  ("b3", "Vì chất lỏng muốn bay hơi thì phải lấy nhiệt, và nó lấy nhiệt từ chính da bạn."),
  ("b4", "Mồ hôi làm mát cơ thể cũng theo cách đó."),
  ("b5", "Điều hoà dùng một chất lỏng đặc biệt, gọi là môi chất lạnh, quen gọi là gas."),
  ("b6", "Ở áp suất thường, nó sôi ở âm năm mươi hai độ, lạnh hơn cả ngăn đá."),
  ("b7", "Trong cục lạnh treo tường có một dàn ống đồng, gọi là dàn lạnh."),
  ("b8", "Gas chảy vào đó, gặp hơi ấm của phòng là sôi lên, hút nhiệt khỏi không khí."),
  ("b9", "Quạt thổi không khí qua dàn ống, nhiệt bị hút đi, gió ra mát rượi."),
  ("b10", "Nhưng vẫn còn một vấn đề."),
  ("b11", "Gas đã ôm đầy nhiệt. Làm sao ném nhiệt ấy ra ngoài trời còn nóng hơn?"),
 ]),
 ("ch4-may-nen", "Bơm nhiệt lên dốc", [
  ("n1", "Câu trả lời nằm trong cục nóng, ở một khối sắt gọi là máy nén."),
  ("n2", "Nhớ lúc bơm xe đạp không? Nén khí thật mạnh, đầu bơm nóng lên."),
  ("n3", "Máy nén ép gas lại như thế, tới khi gas nóng hừng hực."),
  ("n4", "Giờ gas nóng hơn cả trời bốn mươi độ, nên nhiệt lại tự chảy xuống dốc, ra ngoài."),
  ("n5", "Quạt cục nóng thổi qua dàn ống, nhiệt bay đi, gas nguội bớt và hoá lỏng."),
  ("n6", "Rồi gas lỏng chui qua một đoạn ống rất hẹp, gọi là van tiết lưu."),
  ("n7", "Qua chỗ hẹp, áp suất tụt mạnh, gas lạnh buốt trở lại, rồi quay vào phòng."),
  ("n8", "Giống một miếng bọt biển: trong phòng thì thấm nhiệt, ra ngoài thì bị vắt khô."),
  ("n9", "Gas cứ chạy vòng như thế trong ống kín. Nó không hao, chỉ phải nạp khi bị rò."),
 ]),
 ("ch5-loi-giai", "Lời giải", [
  ("v1", "Giờ thì quay lại cục nóng ngoài ban công."),
  ("v2", "Nó phả ra nhiệt lấy từ phòng, cộng thêm nhiệt từ chính dòng điện chạy máy nén."),
  ("v3", "Mỗi phần điện, máy bê ra ngoài được chừng ba, bốn phần nhiệt."),
  ("v3b", "Tủ lạnh nhà bạn cũng chạy đúng vòng ấy, chỉ là bê nhiệt từ trong tủ ra sau lưng tủ."),
  ("v4", "Còn ống nước nhỏ giọt? Dàn lạnh rất lạnh, nên hơi ẩm đọng lại, như ngoài cốc trà đá."),
  ("v9", "Và chính hơi ẩm là chi tiết bất ngờ đã hứa."),
  ("v9b", "Năm một nghìn chín trăm linh hai, kỹ sư Willis Carrier chế một cỗ máy cho nhà in."),
  ("v10", "Nó hút bớt hơi ẩm, để giấy khỏi co giãn, các lớp mực in khỏi lệch nhau. Làm mát cho người là chuyện về sau."),
 ]),
 ("ch6-tom-lai", "Bật mấy độ thì đúng?", [
  ("t1", "Thế bật mười tám độ có mát nhanh hơn không? Không."),
  ("t2", "Đặt bao nhiêu độ thì máy cũng chỉ bê nhiệt nhanh tới mức tối đa của nó."),
  ("t3", "Đặt thấp quá chỉ làm máy chạy lâu hơn, tốn điện hơn."),
  ("t4", "Nên người ta khuyên đặt từ hai mươi sáu độ trở lên, kèm thêm quạt."),
  ("t5", "Máy inverter còn khéo hơn. Gần tới nhiệt độ đặt, máy nén chỉ chạy chậm lại, chứ không tắt rồi bật liên tục."),
  ("r1", "Tóm lại, điều hoà không tạo ra lạnh."),
  ("r2", "Trong phòng, gas bay hơi để hút nhiệt. Ngoài trời, máy nén ép gas nóng lên để xả nhiệt."),
  ("r3", "Cái giá phải trả là điện, và cục nóng phả ra cả hai thứ."),
  ("r4", "Lần tới, đi ngang một cục nóng ngoài ban công, hãy nhớ:"),
  ("r4b", "luồng hơi nóng ấy vừa được bê ra từ phòng của ai đó."),
  ("r5", "Còn video sau, ta sẽ xem vì sao chiếc máy bay nặng hàng trăm tấn vẫn bay lên được."),
 ]),
]
def syl(s): return len(re.findall(r"[\wÀ-ỹ]+", s))
tot_s = tot_c = 0
for slug, title, lines in CH:
    s = sum(syl(t) for _, t in lines); c = sum(len(t) for _, t in lines); tot_s += s; tot_c += c
    print(f"{slug:18} {title:20} {len(lines):2} lines {s:4} syl {c:5} chars ~{s/2.98:5.1f}s")
    if '--write' in sys.argv:
        vd = os.path.join(D, slug, 'voice'); os.makedirs(vd, exist_ok=True)
        p = os.path.join(vd, 'script.json')
        old = json.load(open(p)) if os.path.exists(p) else {"lines": []}
        files = {l['id']: l.get('file') for l in old['lines'] if l.get('file') and l.get('text') == dict(lines).get(l['id'])}
        J = {"lang": "vi", "lead": 0.7, "tail": 1.0, "level": -16,
             "tts": {"provider": "elevenlabs-api", "voice": "GaEEAHHYlbueVlFfyrPr", "voice_name": "Tuan Khang - Emotional Narrator", "model": "eleven_v3"},
             "lines": [dict({"id": i, "text": t, "after": 0.5}, **({"file": files[i]} if files.get(i) else {})) for i, t in lines]}
        json.dump(J, open(p, 'w'), ensure_ascii=False, indent=1)
print(f"TOTAL {tot_s} syl {tot_c} chars ~{tot_s/2.98/60:.2f} min speech")
