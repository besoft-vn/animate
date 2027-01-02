#!/bin/bash
# Final film: sound, then the picture in segments that start on shot boundaries, then one file.
# usage: tools/master.sh audio          mix → audio.wav (−15 LUFS, true peak ≤ −1 dB)
#        tools/master.sh all            every segment, three at a time (4 CPUs) → seg/sN.mp4
#        tools/master.sh seg N          one segment
#        tools/master.sh join           seg/* + audio.wav → renders/final.mp4 (crf 15), upload.mp4 (crf 19), phone-720.mp4
# CUTS="0 30 60" DIR=segtest OUT=x.mp4 tools/master.sh all|join   try-out on a short range
# PRODUCER_HEADLESS_SHELL_PATH=<wrapper with CHROMIUM_WEBGL_RENDERER=swiftshader-llvm-fast> uses the faster renderer
set -e
cd "$(dirname "$0")/.."
CUTS=${CUTS:-$(node -e "global.window=global;const fs=require('fs'),vm=require('vm');for(const f of ['tt-geo.js','tt-lines.js','tt-time.js'])vm.runInThisContext(fs.readFileSync(f,'utf8'));const s=(i)=>Math.round(TT.SHOT.find((q)=>q.id===i).t0*30);console.log([0,...['h2','b1','l1','q1','q3','s1','u2','c1','t1','d1','p1','a1','a4','e1'].map(s),Math.round(TT.DUR*30)].join(' '))")}
read -r -a C <<< "$CUTS"; N=$(( ${#C[@]} - 1 )); DIR=${DIR:-seg}
count() { ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$1"; }
sec() { node -e "console.log(($1/30).toFixed(6))"; }
case "$1" in
  audio) node tools/audio.mjs;;
  seg) n=$2; mkdir -p "$DIR"; want=$(( C[n] - C[n-1] )); F="$DIR/s$(printf %02d "$n").mp4"
       [ -s "$F" ] && [ "$(count "$F")" = "$want" ] && { echo "segment $n: already there"; exit 0; }
       npx --yes hyperframes@0.10.9 render --workers 1 --quality high --start "$(sec "${C[$((n-1))]}")" --end "$(sec "${C[$n]}")" --output "$F" </dev/null > "$DIR/s$n.log" 2>&1
       got=$(count "$F"); echo "segment $n: frames ${C[$((n-1))]}-${C[$n]}, got $got, want $want"; [ "$got" = "$want" ];;
  all) export CUTS DIR; seq 1 "$N" | xargs -P "${JOBS:-3}" -I{} "$0" seg {};;
  join) mkdir -p renders; for n in $(seq 1 "$N"); do echo "file '$PWD/$DIR/s$(printf %02d "$n").mp4'"; done > "$DIR/list.txt"; F=${OUT:-renders/final.mp4}
       ffmpeg -loglevel error -y -f concat -safe 0 -i "$DIR/list.txt" -ss "$(sec "${C[0]}")" -i audio.wav -map 0:v -map 1:a -vf "setpts=N/30/TB" -fps_mode passthrough -threads 1 -c:v libx264 -preset medium -crf 15 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$F"
       echo "$F: $(count "$F") frames, want $(( C[N] - C[0] ))"; [ -n "$OUT" ] && exit 0
       ffmpeg -loglevel error -y -i "$F" -threads 1 -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a copy -movflags +faststart renders/upload.mp4
       ffmpeg -loglevel error -y -i "$F" -vf scale=720:-2 -threads 1 -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -c:a copy -movflags +faststart renders/phone-720.mp4;;
  *) echo "usage: $0 audio | all | seg N | join   (cuts at frames $CUTS)"; exit 1;;
esac
