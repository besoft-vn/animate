# Source of truth for the narration: writes chN/voice/script.json and prints syllable/char counts.
import json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__))
CH = [
 ("ch1-hook", "Mở đầu", [
  ("h1", "Ánh nắng Mặt Trời gần như màu trắng. Vậy mà bầu trời lại xanh."),
  ("h2", "Lúc hoàng hôn, vẫn Mặt Trời ấy, vẫn bầu trời ấy, lại đỏ rực như lửa."),
  ("h3", "Còn trên Mặt Trăng, giữa ban ngày nắng chói, bầu trời đen kịt."),
  ("h4", "Vậy màu xanh của trời từ đâu ra? Và vì sao chiều tối nó lại đổi màu?"),
  ("h5", "Hết video này, bạn sẽ trả lời được cả hai câu, chỉ bằng một ý duy nhất."),
  ("h6", "Và có một nơi mà hoàng hôn lại màu xanh. Chuyện đó để dành cho cuối video."),
 ]),
 ("ch2-ngo-nhan", "Ai cũng nghĩ thế", [
  ("m1", "Nhiều người nghĩ, trời xanh là vì nó phản chiếu màu xanh của biển."),
  ("m2", "Nghe cũng hợp lý. Đứng trên bãi biển, trời xanh, biển cũng xanh."),
  ("m3", "Nhưng giữa sa mạc, cách biển cả nghìn cây số, trời vẫn xanh y như thế."),
  ("m4", "Thật ra là ngược lại: mặt biển xanh một phần vì nó phản chiếu bầu trời."),
  ("m5", "Có người lại bảo, trời xanh là do hơi nước và bụi trong không khí."),
  ("m6", "Nhưng ngày càng nhiều bụi, trời càng đục và trắng, chứ đâu có xanh hơn."),
  ("m7", "Thủ phạm thật sự nhỏ hơn hạt bụi rất nhiều, và có mặt ở khắp nơi."),
  ("m8", "Đó chính là không khí. Những phân tử khí mà bạn đang hít thở."),
 ]),
 ("ch3-tan-xa", "Ánh sáng bị hất văng", [
  ("b1", "Bắt đầu với ánh nắng. Chiếu nó qua một lăng kính, ta được cả dải cầu vồng."),
  ("b2", "Ánh sáng trắng thật ra là mọi màu trộn lại với nhau."),
  ("b3", "Mỗi màu là một làn sóng. Đỏ có sóng dài, xanh lam có sóng ngắn hơn."),
  ("b4", "Những con sóng ấy tí hon, nhỏ hơn sợi tóc cả trăm lần."),
  ("b5", "Nhưng phân tử khí còn tí hon hơn nữa, nhỏ hơn bước sóng hơn một nghìn lần."),
  ("b6", "Khi sóng ánh sáng đi qua, phân tử khí rung lên, rồi tỏa ánh sáng ra tứ phía."),
  ("b7", "Ánh sáng bị hất văng ra mọi hướng như thế, gọi là tán xạ."),
  ("b8", "Và sóng càng ngắn thì càng dễ bị tán xạ."),
  ("b9", "Xanh lam bị hất văng mạnh hơn màu đỏ gần sáu lần."),
  ("b10", "Nhà vật lý Anh Rây-li tính ra điều này từ năm một nghìn tám trăm bảy mươi mốt."),
  ("b11", "Nên nhìn về phía nào, ánh xanh cũng từ khắp trời dội vào mắt bạn."),
  ("b12", "Đó là lý do bầu trời xanh. Nhưng vẫn còn một câu đố."),
  ("b13", "Màu tím có sóng còn ngắn hơn màu lam. Vậy sao trời không tím?"),
 ]),
 ("ch4-tim-may", "Tím, mây và Mặt Trăng", [
  ("n1", "Lý do thứ nhất: trong ánh nắng, màu tím vốn đã ít hơn màu lam."),
  ("n2", "Lý do thứ hai: mắt người kém nhạy với màu tím, mà nhạy hơn nhiều với lam và lục."),
  ("n3", "Trộn tất cả lại, não ta thấy một màu xanh da trời nhạt."),
  ("n4", "Còn mây thì sao? Giọt nước trong mây to hơn phân tử khí hàng chục nghìn lần."),
  ("n5", "Hạt to như thế hất mọi màu đi gần như nhau, nên mây có màu trắng."),
  ("n6", "Mặt Trăng gần như không có không khí. Chẳng có gì hất ánh sáng vào mắt, nên trời đen."),
  ("n7", "Vậy bầu trời chính là ánh nắng bị không khí hất lệch đường. Còn hoàng hôn thì sao?"),
 ]),
 ("ch5-hoang-hon", "Lời giải", [
  ("v1", "Giữa trưa, nắng chiếu gần như thẳng đứng, xuyên qua lớp không khí mỏng nhất."),
  ("v2", "Lúc hoàng hôn, nắng phải đi xiên, qua lớp khí dày gấp gần bốn mươi lần."),
  ("v3", "Trên quãng đường dài ấy, màu lam bị hất văng ra dần dần."),
  ("v4", "Rồi tới màu lục, màu vàng. Chỉ còn cam và đỏ, sóng dài, đi thẳng tới mắt bạn."),
  ("v5", "Mặt Trời sát chân trời vì thế ngả vàng, rồi cam, rồi đỏ như một quả cầu lửa."),
  ("v6", "Ánh xanh bị hất đi ấy không hề mất."),
  ("v7", "Nó đang tô xanh bầu trời cho những nơi khác, nơi trời còn sáng."),
  ("v8", "Những ngày có khói hay bụi mịn lơ lửng trên cao, hoàng hôn có thể đỏ rực hơn hẳn."),
  ("v9", "Còn món quà đã hứa: trên Sao Hỏa, hoàng hôn lại màu xanh lam."),
  ("v10", "Bụi mịn ở đó đẩy ánh lam đi thẳng về phía trước, nên quanh Mặt Trời lặn ửng xanh."),
 ]),
 ("ch6-tom-lai", "Tóm lại", [
  ("r1", "Tóm lại, ánh nắng trắng là mọi màu trộn lại."),
  ("r2", "Phân tử khí tí hon hất sóng ngắn, màu lam, văng ra khắp trời."),
  ("r3", "Lúc hoàng hôn, nắng đi đường dài, lam bị hất gần hết, chỉ còn cam và đỏ."),
  ("r4", "Cùng một bầu trời ấy, chỉ khác quãng đường ánh sáng phải đi."),
  ("r5", "Bầu trời xanh, thật ra, là ánh nắng bị lạc đường."),
  ("r6", "Lần tới ngắm hoàng hôn, hãy nhớ: ánh xanh vừa mất ấy đang làm sáng bầu trời ở nơi khác."),
  ("r7", "Video sau: lò vi sóng có thật nấu chín từ trong ra không, và vì sao kim loại tóe lửa?"),
 ]),
]
def syl(s): return len(re.findall(r"[\wÀ-ỹ]+", s))
tot_s = tot_c = 0
for slug, title, lines in CH:
    s = sum(syl(t) for _, t in lines); c = sum(len(t) for _, t in lines); tot_s += s; tot_c += c
    print(f"{slug:18} {title:22} {len(lines):2} lines {s:4} syl {c:5} chars ~{s/2.98:5.1f}s")
    for i, t in lines:
        if syl(t) > 20: print(f"   ! {i} {syl(t)} syl")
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
