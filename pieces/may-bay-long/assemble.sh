#!/bin/bash
# assemble.sh [--render] : (optionally) export every chapter, then join them into renders/long.mp4 + long.srt + chapters.txt
#   --render      export each chapter (frames are deleted after each chapter is encoded, to save disk)
#   --only chN    with --render: export just that chapter
set -e
D=$(cd "$(dirname "$0")" && pwd); R=$D/../..; T=$R/plugins/animate/skills/animate/tools
CHS=$(ls -d $D/ch*/ | sort)
if [ "$1" = "--render" ]; then
  for C in $CHS; do
    [ -n "$3" ] && [ "$(basename $C)" != "$3" ] && continue
    echo "== export $(basename $C)"; node $T/build.mjs $C
    node $T/export.mjs $C --no-captions --workers ${WORKERS:-3} 2>&1 | grep -vE "^\s*frame|^\s*[0-9]+/" | tail -3
    rm -rf $C/renders/frames
  done
  [ -n "$3" ] && exit 0
fi
mkdir -p $D/renders; L=$D/renders/list.txt; : > $L
for C in $CHS; do echo "file '$C/renders/final.mp4'" >> $L; done
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i $L -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -r 24 \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k -ar 48000 -movflags +faststart $D/renders/long.mp4
# subtitles + chapter list from voice.json, offset by the real duration of each chapter video
python3 - "$D" <<'PY'
import json, sys, subprocess, os, glob
D = sys.argv[1]; off = 0.0; n = 0; srt = []; chap = []
ts = lambda s: '%02d:%02d:%02d,%03d' % (s // 3600, s // 60 % 60, s % 60, round(s * 1000) % 1000)
for C in sorted(glob.glob(D + '/ch*/')):
    V = json.load(open(C + 'voice.json')); title = json.load(open(C + 'piece.json'))['title'].split(' — ')[-1]
    chap.append('%d:%02d %s' % (off // 60, off % 60, title))
    for l in V['lines']:
        n += 1; srt.append(f"{n}\n{ts(off + l['t0'])} --> {ts(off + l['t1'])}\n{l['text']}\n")
    off += float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', C + 'renders/final.mp4']).decode())
open(D + '/renders/long.srt', 'w').write('\n'.join(srt)); open(D + '/renders/chapters.txt', 'w').write('\n'.join(chap) + '\n')
print('\n'.join(chap)); print('total %.1f s' % off)
PY
