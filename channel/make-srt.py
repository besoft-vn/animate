#!/usr/bin/env python3
"""Tạo phụ đề .srt (cho Facebook) từ voice.json của một piece có lồng tiếng.
Dùng: python3 channel/make-srt.py pieces/<slug> [out.srt] [--offset GIÂY]
Mỗi câu đọc là một khối phụ đề; câu dài được chia 2 dòng (≤ ~42 ký tự/dòng),
câu rất dài tách thành nhiều khối theo thời gian từng chữ (words) trong voice.json."""
import json, sys, os

def ts(t):
    t = max(0.0, t); ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"

def wrap(text, width=42):
    words, lines, cur = text.split(), [], ""
    for w in words:
        if cur and len(cur) + 1 + len(w) > width:
            lines.append(cur); cur = w
        else:
            cur = (cur + " " + w).strip()
    if cur: lines.append(cur)
    return lines

def chunks(line):
    """Tách câu thành các khối ≤ 2 dòng; dùng thời gian từng chữ nếu có."""
    text = line["text"]; lines = wrap(text)
    if len(lines) <= 2:
        return [(line["t0"], line["t1"], "\n".join(lines))]
    words = line.get("words") or []
    toks = text.split()
    out, i = [], 0
    while i < len(toks):
        cur, n = "", 0
        while i + n < len(toks) and len(wrap(" ".join(toks[i:i + n + 1]))) <= 2:
            n += 1
        piece = toks[i:i + n]
        if len(words) == len(toks):
            a = words[i].get("t0", words[i].get("start")); b = words[i + n - 1].get("t1", words[i + n - 1].get("end"))
        else:
            dur = line["t1"] - line["t0"]
            a = line["t0"] + dur * i / len(toks); b = line["t0"] + dur * (i + n) / len(toks)
        out.append((a, b, "\n".join(wrap(" ".join(piece)))))
        i += n
    return out

MIN = 1.0    # giây: khối ngắn hơn thì chia lại chữ với khối bên cạnh trong cùng câu
def rebalance(line, out):
    """Chỉ đụng tới khối ngắn hơn MIN: chia lại hai khối kề nhau tại từng chữ, ưu tiên chỗ có dấu câu."""
    toks, words = line["text"].split(), line.get("words") or []
    if len(out) < 2 or len(words) != len(toks): return out
    st = lambda i: words[i].get("t0", words[i].get("start")); en = lambda i: words[i].get("t1", words[i].get("end"))
    n = [len(t.split()) for _, _, t in out]; cut = [sum(n[:k]) for k in range(len(n) + 1)]
    for k in range(len(n)):
        if en(cut[k + 1] - 1) - st(cut[k]) >= MIN: continue
        j = k - 1 if k else 0; a, c = cut[j], cut[j + 2]; best = None
        for m in range(a + 1, c):
            if len(wrap(" ".join(toks[a:m]))) > 2 or len(wrap(" ".join(toks[m:c]))) > 2: continue
            d = min(en(m - 1) - st(a), en(c - 1) - st(m))
            if d < MIN: continue
            score = min(d, 2.5) + (1.5 if toks[m - 1][-1] in ",.;:?!…" else 0)
            if best is None or score > best[0]: best = (score, m)
        if best: cut[j + 1] = best[1]
    return [(st(cut[k]), en(cut[k + 1] - 1), "\n".join(wrap(" ".join(toks[cut[k]:cut[k + 1]])))) for k in range(len(n))]

def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    off = 0.0
    if "--offset" in sys.argv: off = float(sys.argv[sys.argv.index("--offset") + 1]); args = [a for a in args if a != str(sys.argv[sys.argv.index("--offset") + 1])]
    piece = args[0]
    data = json.load(open(os.path.join(piece, "voice.json"), encoding="utf-8"))
    out = args[1] if len(args) > 1 else os.path.join(piece, "subtitles.vi_VN.srt")
    blocks = []
    for ln in data["lines"]:
        ch = chunks(ln); blocks += rebalance(ln, ch) if any(b - a < MIN for a, b, _ in ch) else ch
    with open(out, "w", encoding="utf-8") as f:
        for k, (a, b, t) in enumerate(blocks, 1):
            nxt = blocks[k][0] if k < len(blocks) else b + 1
            f.write(f"{k}\n{ts(a + off)} --> {ts(min(b + 0.25, nxt - 0.02) + off)}\n{t}\n\n")
    print(f"wrote {out}: {len(blocks)} blocks")

main()
