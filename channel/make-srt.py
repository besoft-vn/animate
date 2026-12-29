#!/usr/bin/env python3
"""Tạo phụ đề .srt (cho Facebook) từ voice.json của một piece có lồng tiếng.
Dùng: python3 channel/make-srt.py pieces/<slug> [out.srt] [--offset GIÂY]
Mỗi khối ≤ 2 dòng, ≤ 42 ký tự/dòng. Câu dài được tách ở dấu câu, rồi tới ranh giới cụm từ
(không tách từ ghép như "pít tông"), theo thời gian từng chữ (words) trong voice.json."""
import json, sys, os

def ts(t):
    t = max(0.0, t); ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"

W, MIN = 42, 1.2    # ký tự tối đa mỗi dòng; giây tối thiểu mỗi khối
# Từ mở đầu một cụm mới: ngắt trước những từ này nghe tự nhiên.
OPEN = set("và vì rồi nên để còn mà thì khi nếu nhưng với trong trên dưới ở bằng cho tới qua như từ hoặc làm lên theo của".split())
# Từ ghép không được tách đôi.
GLUE = set("""pít tông|xi lanh|tua bin|động cơ|máy bơm|máy xúc|máy nén|máy bay|bê tông|khối van|thanh trượt|thanh thép|bánh răng|vành răng|bánh xích|mô tơ
khung xích|tay gầu|thân máy|cánh tay|ống dầu|ống mềm|ống thép|đường ống|không khí|luồng khí|áp suất|nhiên liệu|lực đẩy|hộp số|ống chữ|chữ s|cùng lúc|một lúc|lên cao
liên tục|gần như|bao giờ|khoảng trống|hơn nhiều|chậm lại|xuống tới|phía sau|phía trước|bên trong|bên ngoài|bên cạnh|bên kia|chiếc xe|cỗ máy|từ từ|chỉ cần
xuyên qua|tạo ra|tăng lên|lao tới|nặng ấy|hàng cánh|cánh quay|cánh đứng|bay lên|leo lên|đưa lên|đẩy lên|bên dưới|bên trên|phần trăm|bảy mươi|tám mươi|hai mươi|ba mươi|năm mươi|bốn mươi|mươi tấn|mươi mét|mươi bốn|mươi bảy|trăm độ|nghìn bốn|mét rưỡi|bám dọc|dọc theo|nặng như|như thế|tựa lên|thép dài|tông tươi|cũng làm|gần hai|vào trong|đúng như
đang chạy|chạy tới|không kịp|kịp phanh|đi được|bật ra|vì sao|người trong|trong ô|ô tô|nằm đúng|đúng trong|trong vùng|vùng khuất|chỉ cho|cho thấy|nhìn thấy""".replace("\n", "|").split("|"))
bare = lambda w: w.strip(",.;:?!…\"“”").lower()

def cut_cost(toks, m):
    """Giá của việc ngắt ngay trước chữ thứ m."""
    if toks[m - 1][-1] in ".?!…": return 0
    if toks[m - 1][-1] in ",;:": return 1
    if bare(toks[m - 1]) + " " + bare(toks[m]) in GLUE: return 60
    if bare(toks[m - 1]) in OPEN or bare(toks[m - 1]) in {"một", "những", "chiếc", "các", "mỗi", "từng", "được", "bị", "không", "khoảng", "hai", "ba", "bốn", "năm"}: return 25
    return 5 if bare(toks[m]) in OPEN else 12

def lay(toks):
    """Xếp một khối vào 1–2 dòng; trả (giá, chữ) hoặc None nếu không vừa."""
    one = " ".join(toks)
    if len(one) <= W: return 0, one
    best = None
    for m in range(1, len(toks)):
        x, y = " ".join(toks[:m]), " ".join(toks[m:])
        if len(x) > W or len(y) > W: continue
        c = cut_cost(toks, m) * 0.7 + abs(len(x) - len(y)) * 0.12
        if best is None or c < best[0]: best = (c, x + "\n" + y)
    return best

def chunks(line):
    """Chia câu thành các khối ≤ 2 dòng, ưu tiên ngắt ở dấu câu rồi tới ranh giới cụm từ."""
    toks, words = line["text"].split(), line.get("words") or []
    n = len(toks); dur = line["t1"] - line["t0"]
    if len(words) == n:
        st = lambda i: words[i].get("t0", words[i].get("start")); en = lambda i: words[i].get("t1", words[i].get("end"))
    else:
        st = lambda i: line["t0"] + dur * i / n; en = lambda i: line["t0"] + dur * (i + 1) / n
    best = [(0, None, None)] + [None] * n
    for j in range(1, n + 1):
        for i in range(j - 1, -1, -1):
            if len(" ".join(toks[i:j])) > 2 * W + 1: break
            if best[i] is None: continue
            l = lay(toks[i:j])
            if l is None: continue
            c = best[i][0] + l[0] + 2 + (cut_cost(toks, j) if j < n else 0) + max(0, MIN - (en(j - 1) - st(i))) * 40
            if best[j] is None or c < best[j][0]: best[j] = (c, i, l[1])
    out, j = [], n
    while j: _, i, t = best[j]; out.append((st(i), en(j - 1), t)); j = i
    return out[::-1]

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    off = 0.0
    if "--offset" in sys.argv: off = float(sys.argv[sys.argv.index("--offset") + 1]); args = [a for a in args if a != str(sys.argv[sys.argv.index("--offset") + 1])]
    piece = args[0]
    data = json.load(open(os.path.join(piece, "voice.json"), encoding="utf-8"))
    out = args[1] if len(args) > 1 else os.path.join(piece, "subtitles.vi_VN.srt")
    blocks = []
    for ln in data["lines"]:
        blocks += chunks(ln)
    with open(out, "w", encoding="utf-8") as f:
        for k, (a, b, t) in enumerate(blocks, 1):
            nxt = blocks[k][0] if k < len(blocks) else b + 1
            f.write(f"{k}\n{ts(a + off)} --> {ts(min(b + 0.25, nxt - 0.02) + off)}\n{t}\n\n")
    print(f"wrote {out}: {len(blocks)} blocks")

main()
