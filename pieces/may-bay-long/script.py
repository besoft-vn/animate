# Source of truth for the narration: writes chN/voice/script.json and prints syllable/char counts.
import json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__))
CH = [
 ("ch1-hook", "Mở đầu", [
  ("h1", "Năm trăm bảy mươi lăm tấn. Nặng ngang gần sáu nghìn chiếc xe máy."),
  ("h2", "Đó là sức nặng tối đa của một chiếc máy bay hai tầng lúc cất cánh."),
  ("h3", "Vậy mà nó rời mặt đất, bay qua cả đại dương, chẳng bám vào thứ gì ngoài không khí."),
  ("h4", "Còn lời giải thích quen thuộc nhất, mà nhiều người từng học, thật ra lại sai."),
  ("h5", "Hết video này, bạn sẽ hiểu cánh máy bay thật sự làm gì với không khí."),
  ("h6", "Và cả một chi tiết bất ngờ: máy bay hoàn toàn có thể bay lộn ngược."),
 ]),
 ("ch2-ngo-nhan", "Ai cũng nghĩ thế", [
  ("m1", "Có người nghĩ động cơ nhấc máy bay lên."),
  ("m2", "Không phải. Động cơ chỉ đẩy máy bay lao về phía trước. Lực nâng đến từ đôi cánh."),
  ("m3", "Còn cánh nâng bằng cách nào? Nhiều sách kể thế này."),
  ("m4", "Cánh cong ở trên, phẳng ở dưới, nên đường đi phía trên dài hơn."),
  ("m5", "Hai luồng khí tách nhau ở mép trước, thì phải gặp lại nhau ở mép sau."),
  ("m6", "Phía trên đi xa hơn nên phải chạy nhanh hơn, áp suất giảm, và cánh bị hút lên."),
  ("m7", "Nghe rất gọn gàng. Nhưng có một vấn đề."),
  ("m8", "Chẳng có luật nào bắt hai luồng khí ấy phải gặp lại nhau."),
  ("m9", "Thổi khói qua cánh trong ống gió, khí phía trên còn tới mép sau sớm hơn hẳn."),
  ("m10", "Và một chiếc máy bay giấy, cánh phẳng lì, vẫn bay vèo vèo."),
 ]),
 ("ch3-hat-gio", "Cánh hất gió xuống", [
  ("b1", "Chắc bạn từng chìa bàn tay ra cửa sổ ô tô đang chạy."),
  ("b2", "Nghiêng mép trước lên một chút, bàn tay bị đẩy bật lên ngay."),
  ("b3", "Vì bàn tay nghiêng đã hất luồng gió đi xuống."),
  ("b4", "Bạn đẩy gió xuống, thì gió đẩy tay bạn lên. Đó là định luật ba Niu-tơn."),
  ("b5", "Cánh máy bay làm đúng việc ấy, chỉ là ở quy mô khổng lồ."),
  ("b6", "Cánh luôn chếch lên một chút so với luồng gió. Góc chếch ấy gọi là góc tấn."),
  ("b7", "Cả mặt dưới lẫn mặt trên đều bẻ luồng gió, để nó trút xuống sau cánh."),
  ("b8", "Ngay cả máy bay nhỏ chừng một tấn cũng hất xuống vài tấn không khí mỗi giây."),
  ("b9", "Máy bay càng nặng, khối gió phải hất xuống càng lớn."),
  ("b10", "Nhưng vẫn còn một câu đố."),
  ("b11", "Mặt trên của cánh đâu có đẩy vào gió. Sao nó lại kéo được gió đi xuống?"),
 ]),
 ("ch4-ap-suat", "Bí mật áp suất", [
  ("n1", "Không khí luôn đè lên mọi thứ, từ mọi phía. Sức đè ấy gọi là áp suất."),
  ("n2", "Khi gió bị uốn cong theo mặt trên của cánh, áp suất ở đó tụt xuống."),
  ("n3", "Còn bên dưới, gió bị dồn lại, áp suất nhích lên."),
  ("n4", "Dưới đẩy mạnh, trên đẩy yếu. Phần chênh lệch ấy đẩy cánh lên."),
  ("n5", "Hất gió xuống, hay chênh áp suất? Cả hai đều đúng, là hai mặt của cùng một dòng khí."),
  ("n6", "Cánh của chiếc máy bay hai tầng rộng hơn tám trăm mét vuông."),
  ("n7", "Chia đều ra, mỗi mét vuông cánh chỉ phải gánh gần bảy trăm ký."),
  ("n8", "Và lực nâng tăng rất nhanh theo tốc độ: nhanh gấp đôi, lực nâng gấp bốn."),
  ("n9", "Nhưng chếch cánh quá dốc, chừng mười lăm độ, gió sẽ bứt khỏi mặt trên."),
  ("n10", "Lực nâng sụt hẳn. Phi công gọi đó là thất tốc."),
 ]),
 ("ch5-loi-giai", "Lời giải", [
  ("v1", "Giờ quay lại chiếc máy bay năm trăm bảy mươi lăm tấn trên đường băng."),
  ("v2", "Động cơ đẩy nó lao đi, nhanh dần, nhanh dần."),
  ("v3", "Cánh tà ở mép sau thò ra, cho cánh cong hơn, rộng hơn, để nâng tốt khi còn chậm."),
  ("v4", "Tới gần ba trăm ki-lô-mét một giờ, phi công kéo mũi lên, góc tấn tăng."),
  ("v5", "Cánh hất gió xuống mạnh hơn, lực nâng vượt sức nặng, và bánh xe rời mặt đất."),
  ("v6", "Vì thế máy bay lớn cần đường băng dài. Đường băng dài nhất ở Tân Sơn Nhất dài gần bốn ki-lô-mét."),
  ("v7", "Trời càng nóng, không khí càng loãng, máy bay càng phải chạy xa mới đủ lực nâng."),
  ("v8", "Còn chi tiết bất ngờ đã hứa: máy bay bay lộn ngược được."),
  ("v9", "Máy bay nhào lộn lật úp, phi công chỉ cần ngóc mũi lên, cho cánh chếch đúng góc."),
  ("v10", "Cánh vẫn hất gió về phía mặt đất, nên vẫn được nâng lên. Thuyết hai luồng khí gặp nhau chịu thua."),
 ]),
 ("ch6-tom-lai", "Tóm lại", [
  ("r1", "Tóm lại, máy bay không được động cơ nhấc lên."),
  ("r2", "Đôi cánh chếch lên, hất những khối không khí khổng lồ xuống dưới."),
  ("r3", "Vì thế áp suất dưới cánh cao hơn trên cánh, và cánh được đẩy lên."),
  ("r4", "Đủ nhanh, đủ rộng, đúng góc, là nâng được cả trăm tấn."),
  ("r5", "Lần tới ngồi cạnh cửa sổ máy bay, hãy ngắm đôi cánh."),
  ("r6", "Mỗi giây, nó đang hất xuống hàng tấn không khí, để giữ bạn lơ lửng trên trời."),
  ("r7", "Video sau: vì sao bầu trời màu xanh, mà hoàng hôn lại đỏ rực?"),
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
