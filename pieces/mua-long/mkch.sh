#!/bin/bash
# mkch.sh <num> <slug> "<title>" : create/refresh a chapter piece from the shared templates (head/bridges/score
# are only copied when missing, so a chapter agent's edits are kept). Scenes: src/sc.js (the chapter agent's file).
set -e; D=$(cd "$(dirname "$0")" && pwd); N=$1; S=$2; T=$3; C=$D/$S
mkdir -p $C/src $C/voice
[ -f $C/src/head.html ] || sed -e "s/__CHNUM__/$N/g" -e "s/__CHSLUG__/$S/g" -e "s/__CHTITLE__/$T/g" $D/shared/head.html > $C/src/head.html
[ -f $C/src/bridges.js ] || cp $D/shared/bridges.js $C/src/bridges.js
[ -f $C/src/score.js ] || cp $D/shared/score.js $C/src/score.js
[ -f $C/src/sc.js ] || printf '// SCENES — chapter %s "%s" (owned by the chapter agent)\nfor (const id of IDS) SCENES[id] = SCENES[id] || ((id) => { sketchPage({ grid: "dots" }); chTag(); handLetter(id, CX, 540, 90, { face: "hand", key: "ph" + id }); });\n' "$N" "$T" > $C/src/sc.js
cat > $C/piece.json <<J
{
  "name": "mua-long-$S",
  "title": "Vì sao có mùa? — $T",
  "series": "Vạn vật vận hành như thế nào",
  "format": { "width": 1920, "height": 1080, "fps": 24, "bpm": 120 },
  "formats": ["16:9"],
  "storyFormat": "long-form chapter $N of 6: one sketchbook page, continuous camera",
  "style": "sketchbook",
  "scenes": ["../shared/props.js", "src/sc.js"],
  "voice": { "file": "voice/voice.wav", "music": -22 },
  "captions": { "font": "Pangolin", "size": 44 },
  "review": { "safe": { "top": 120, "bottom": 120, "right": 160 }, "refs": {}, "wpsMax": 5.0 }
}
J
echo "chapter $N ready: $C"
