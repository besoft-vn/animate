#!/bin/bash
# sfx/*.mp3 → .f32, mix, two-pass loudnorm to −15 LUFS → audio.wav
cd "$(dirname "$0")/.." || exit 1
for f in sfx/*.mp3; do [ -e "$f" ] || continue; ffmpeg -loglevel error -y -i "$f" -af loudnorm=I=-20:TP=-2:LRA=11 -ac 1 -ar 48000 -f f32le "${f%.mp3}.f32"; done
node tools/audio.mjs || exit 1
J=$(ffmpeg -hide_banner -i audio-raw.wav -af loudnorm=I=-15:TP=-1.5:LRA=9:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p'); g() { echo "$J" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i audio-raw.wav -af "loudnorm=I=-15:TP=-1.5:LRA=9:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" -ar 48000 audio.wav
ffmpeg -hide_banner -i audio.wav -af ebur128=peak=true:framelog=quiet,silencedetect=n=-40dB:d=1 -f null - 2>&1 | grep -E "I:|Peak:|silence_"
