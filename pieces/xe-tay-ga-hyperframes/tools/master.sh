#!/bin/bash
# Final film: sound, then the picture in segments that start on shot boundaries, then one file.
# usage: tools/master.sh audio            mix only → audio.wav (−15 LUFS, true peak ≤ −1 dB)
#        tools/master.sh seg N            render segment N (1…4) → seg/sN.mp4   (run at most two at once on 4 CPUs)
#        tools/master.sh join             seg/s1…s4 + audio.wav → renders/xe-tay-ga.mp4
cd "$(dirname "$0")/.." || exit 1
set -e
CUTS=$(node -e "global.window=global;const fs=require('fs'),vm=require('vm');for(const f of ['tg-lines.js','tg-time.js'])vm.runInThisContext(fs.readFileSync(f,'utf8'));const s=(i)=>Math.round(TG.SHOT.find((q)=>q.id===i).t0*30);console.log([0,s('front1'),s('rear2'),s('fly'),Math.round(TG.DUR*30)].join(' '))")
read -r -a C <<< "$CUTS"; TOTAL=${C[4]}; f() { node -e "console.log(($1/30).toFixed(6))"; }
case "$1" in
  audio) node tools/audio.mjs;;
  seg) n=$2; mkdir -p seg; npx --yes hyperframes@0.10.9 render --workers 1 --quality high --start "$(f "${C[$((n-1))]}")" --end "$(f "${C[$n]}")" --output "seg/s$n.mp4" </dev/null
       got=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "seg/s$n.mp4"); echo "segment $n: $got frames, want $(( C[n] - C[n-1] ))"; [ "$got" = "$(( C[n] - C[n-1] ))" ];;
  join) mkdir -p renders; for n in 1 2 3 4; do echo "file '$PWD/seg/s$n.mp4'"; done > seg/list.txt
       ffmpeg -loglevel error -y -f concat -safe 0 -i seg/list.txt -i audio.wav -map 0:v -map 1:a -vf "setpts=N/30/TB" -r 30 -fps_mode passthrough -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart renders/xe-tay-ga.mp4
       echo "frames: $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 renders/xe-tay-ga.mp4), want $TOTAL"
       ffmpeg -hide_banner -i renders/xe-tay-ga.mp4 -af ebur128=peak=true:framelog=quiet -vn -f null - 2>&1 | grep -E "I:|Peak:";;
  *) echo "usage: $0 audio | seg N | join   (cuts at frames $CUTS)"; exit 1;;
esac
