# Source of truth for the narration: writes chN/voice/script.json and prints syllable/char counts.
import json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__))
CH = [
 ("ch1-hook", "Mở đầu", [
  ("h1", "Tháng bảy, Trái Đất ở xa Mặt Trời nhất trong cả năm."),
  ("h2", "Vậy mà đúng lúc ấy, Hà Nội lại đang nóng nhất."),
  ("h3", "Còn đầu tháng một, khi Trái Đất ở gần Mặt Trời nhất, thì Hà Nội lại rét run."),
  ("h4", "Vậy rốt cuộc, điều gì tạo ra mùa hè và mùa đông?"),
  ("h5", "Hết video này, bạn sẽ trả lời được, và còn biết vì sao Sài Gòn chẳng bao giờ có mùa đông."),
 ]),
 ("ch2-ngo-nhan", "Ai cũng nghĩ thế", [
  ("m1", "Hầu hết chúng ta đều đoán: gần lửa thì nóng, xa lửa thì lạnh."),
  ("m2", "Sách vở lại hay vẽ quỹ đạo Trái Đất thành một hình bầu dục dẹt, nên nghe càng hợp lý."),
  ("m3", "Người ta từng hỏi các tân cử nhân Harvard, và phần lớn họ cũng trả lời như vậy."),
  ("m4", "Nhưng thật ra, quỹ đạo của Trái Đất gần như là một vòng tròn."),
  ("m5", "Lúc gần nhất và lúc xa nhất chỉ chênh nhau khoảng ba phần trăm."),
  ("m6", "Và có một bằng chứng rất rõ: khi Hà Nội vào hè, thì nước Úc lại đang giữa mùa đông."),
  ("m7", "Cùng một Trái Đất, cùng một khoảng cách, vậy mà hai nửa lại trái mùa nhau."),
 ]),
 ("ch3-truc-nghieng", "Trái Đất nghiêng", [
  ("c1", "Bí mật nằm ở một chi tiết nhỏ: Trái Đất vừa quay, vừa hơi nghiêng."),
  ("c2", "Trục quay của nó lệch khoảng hai mươi ba độ rưỡi."),
  ("c3", "Và trục ấy luôn chỉ về cùng một hướng trong không gian, suốt cả năm."),
  ("c4", "Nên có nửa năm, nửa phía Bắc ngả về phía Mặt Trời. Nửa năm còn lại, nó ngả ra xa."),
  ("c4b", "Ngày nửa phía Bắc ngả về Mặt Trời nhiều nhất gọi là hạ chí, khoảng hai mươi mốt tháng sáu. Ngày ngả ra xa nhất là đông chí, cuối tháng mười hai."),
  ("c5", "Ngả về phía Mặt Trời thì khác gì? Hãy thử với một chiếc đèn pin."),
  ("c6", "Chiếu thẳng xuống, ánh sáng dồn vào một vòng nhỏ, rất sáng."),
  ("c7", "Chiếu xiên, cùng lượng ánh sáng ấy trải ra một vùng rộng gấp đôi, nên mỗi chỗ chỉ nhận được một nửa."),
  ("c8", "Mùa hè, nắng chiếu gần như thẳng đứng. Mùa đông, nắng chiếu xiên."),
  ("c9", "Nhưng góc nắng mới chỉ là một nửa câu chuyện."),
 ]),
 ("ch4-ngay-dai", "Ngày dài, ngày ngắn", [
  ("d1", "Nửa còn lại là độ dài của ngày."),
  ("d2", "Khi nửa phía Bắc ngả về Mặt Trời, mỗi vòng quay, nó ở lâu hơn trong vùng sáng."),
  ("d3", "Ở Hà Nội, ngày hạ chí dài gần mười ba tiếng rưỡi, còn ngày đông chí chưa tới mười một tiếng."),
  ("d4", "Càng lên phía Bắc càng rõ: ở thủ đô Na Uy, ngày hạ chí dài gần mười chín tiếng."),
  ("d5", "Còn ở Bắc Cực, Mặt Trời không lặn suốt sáu tháng, rồi biến mất suốt sáu tháng."),
  ("d6", "Nắng thẳng hơn, lại chiếu lâu hơn, nên mặt đất nhận nhiều nhiệt hơn hẳn. Đó là mùa hè."),
  ("d7", "Cùng lúc ấy, nửa phía Nam ngả ra xa, nên đang là mùa đông. Sáu tháng sau thì đổi ngược lại."),
  ("d8", "Vì thế người Úc đón Giáng sinh giữa mùa hè, trên bãi biển."),
  ("d9", "Nếu Trái Đất không hề nghiêng, ngày nào cũng giống ngày nào, và gần như không còn mùa."),
  ("d10", "Còn sao Thiên Vương nghiêng gần chín mươi tám độ, gần như nằm lăn ra, nên mỗi nửa của nó chìm trong đêm suốt hai mươi mốt năm."),
 ]),
 ("ch5-loi-giai", "Lời giải", [
  ("v1", "Giờ thì quay lại câu hỏi ban đầu."),
  ("v2", "Tháng bảy, Trái Đất xa Mặt Trời hơn một chút, nhưng nửa phía Bắc đang ngả hẳn về phía nó."),
  ("v3", "Nắng gần như đứng bóng, ngày lại dài. Độ nghiêng thắng khoảng cách."),
  ("v3b", "Nhưng sao tháng bảy lại nóng hơn tháng sáu, khi ngày dài nhất là hạ chí?"),
  ("v3c", "Vì đất và biển cần thời gian để tích nhiệt, như nồi nước vẫn nóng thêm một lúc, dù bạn đã bắt đầu vặn nhỏ lửa."),
  ("v3d", "Hà Nội còn nằm dưới chí tuyến Bắc, nên mỗi năm có hai lần Mặt Trời lên đúng đỉnh đầu, khoảng cuối tháng năm và giữa tháng bảy."),
  ("v4", "Còn Sài Gòn thì sao? Sài Gòn nằm gần đường xích đạo."),
  ("v5", "Ở đó, quanh năm Mặt Trời luôn lên cao, ngày và đêm gần như dài bằng nhau."),
  ("v6", "Nên nhiệt độ chỉ loanh quanh hai mươi bảy, hai mươi chín độ, và người ta chia mùa theo mưa: mùa mưa và mùa khô."),
  ("v7", "Còn Hà Nội ở xa xích đạo hơn, lại đón gió mùa đông bắc lạnh tràn xuống, nên có đủ xuân, hạ, thu, đông."),
 ]),
 ("ch6-tom-lai", "Tóm lại", [
  ("r1", "Tóm lại, mùa không đến từ khoảng cách."),
  ("r2", "Mùa đến từ độ nghiêng của Trái Đất: nắng chiếu thẳng hay xiên, ngày dài hay ngắn."),
  ("r3", "Hai nửa Trái Đất nghiêng ngược nhau, nên mùa cũng ngược nhau."),
  ("r4", "Lần tới, khi tháng bảy nắng như đổ lửa, hãy nhớ: lúc đó ta đang ở xa Mặt Trời nhất."),
  ("r5", "Còn nắng như đổ lửa thì làm sao cho mát? Video sau, ta sẽ xem chiếc điều hoà bê cái nóng ra khỏi phòng bạn như thế nào."),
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
