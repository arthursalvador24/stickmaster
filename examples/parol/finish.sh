#!/usr/bin/env bash
# parol finish: frames/ + Claude/mix.wav + captions.ass -> Rendered/<name>.mp4, with the kit's RENDER.bat line
# (glow screen 0.4, captions with tools/fonts, x264 crf 18, AAC 192k). Run from projects/parol: bash finish.sh [name] [frames dir]
# Never overwrites: a re-finish takes a new name (parol_v2).
set -e
NAME=${1:-parol}; FR=${2:-frames_bx}; OUT=Rendered/$NAME.mp4
[ -e "$OUT" ] && { echo "$OUT exists: pass a new name"; exit 1; }
[ "$(ls $FR | wc -l)" -ge 2150 ] || { echo "$FR is incomplete"; exit 1; }
ffmpeg -v error -framerate 30 -i $FR/f%04d.jpg -i Claude/mix.wav -filter_complex "[0:v]format=gbrp,split[a][b];[b]curves=all='0/0 0.5/0 1/1',gblur=sigma=20[g];[a][g]blend=all_mode=screen:all_opacity=0.4,format=yuv420p,ass=captions.ass:fontsdir=../../tools/fonts[v]" -map "[v]" -map 1:a -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
echo "$OUT"
