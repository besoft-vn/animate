#!/usr/bin/env python3
"""Hand-set breaks for subtitles.vi_VN.srt, applied after channel/make-srt.py:
   python3 channel/make-srt.py pieces/xe-tron-be-tong-hyperframes && python3 pieces/xe-tron-be-tong-hyperframes/tools/srt-breaks.py
Each entry of SET replaces the blocks that hold exactly these words. "/" = new line, "|" = new block (starts with the word's own time in voice.json). Words never change."""
import json, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); P = os.path.join(D, 'subtitles.vi_VN.srt')
SET = ['để đá, cát, xi măng và nước/luôn trộn đều với nhau.', 'Bây giờ, hãy cắt đôi chiếc bồn/để nhìn vào trong.', 'Bám dọc theo thành bồn/là hai cánh thép dài,|uốn xoắn từ đáy lên tận miệng.',
       'Mô tơ quay rất nhanh,/nên phải đi qua một hộp bánh răng.|Hộp này làm tốc độ chậm lại,', 'Phía sau, chiếc bồn/tựa lên hai con lăn bằng thép,']
def ts(t): ms = round(t * 1000); return '%02d:%02d:%02d,%03d' % (ms // 3600000, ms // 60000 % 60, ms // 1000 % 60, ms % 1000)
raw = [b.split('\n') for b in open(P, encoding='utf8').read().strip().split('\n\n')]
B = [[*b[1].split(' --> '), '\n'.join(b[2:])] for b in raw]; flat = lambda bs: ' '.join(b[2] for b in bs).split()
W = [w for l in json.load(open(os.path.join(D, 'voice.json'), encoding='utf8'))['lines'] for w in l['words']]
all0 = flat(B); assert len(all0) == len(W), (len(all0), len(W))
for s in SET:
    want = s.replace('/', ' ').replace('|', ' ').split(); n = 0
    for i in range(len(B)):
        j = next((j for j in range(i + 1, min(i + 4, len(B) + 1)) if flat(B[i:j]) == want), None)
        if j: break
        n += len(B[i][2].split())
    else: raise SystemExit('not found: ' + s)
    new = []
    for q in s.split('|'): new.append([ts(W[n]['t0']) if new else B[i][0], B[j - 1][1], q.replace('/', '\n')]); n += len(q.replace('/', ' ').split()); new[-1].append(n)
    for a, b in zip(new, new[1:]): a[1] = ts(W[a[3]]['t0'] - 0.02)
    B[i:j] = [x[:3] for x in new]
assert flat(B) == all0 and max(len(l) for b in B for l in b[2].split('\n')) <= 42
open(P, 'w', encoding='utf8').write('\n\n'.join(f'{k}\n{a} --> {b}\n{t}' for k, (a, b, t) in enumerate(B, 1)) + '\n'); print(len(B), 'blocks')
