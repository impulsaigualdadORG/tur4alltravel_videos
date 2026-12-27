#!/bin/sh
# Exporta los másteres 16:9 para LinkedIn y YouTube. Uso: sh scripts/ruta2026_exporta_16x9.sh <master.mp4> <nombre_base> <mezcla.wav>
# YouTube: H.264 High, 2 fotogramas B, GOP cerrado de medio segundo, AAC 384 kb/s a 48 kHz, faststart.
# LinkedIn: H.264 High, máx. 10 Mb/s (por debajo de 200 MB), AAC 192 kb/s a 48 kHz, faststart.
# (sin edit list el vídeo empieza 2 fotogramas más tarde: el audio se retrasa 46 ms para mantener la sincronía)
set -e
COLOR="-pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv"
ffmpeg -v error -y -i "$1" -i "$3" -map 0:v -map 1:a -c:v libx264 -preset medium -profile:v high -crf 14 -maxrate 16M -bufsize 32M -bf 2 -g 15 -flags +cgop $COLOR -af adelay=46:all=1 -c:a aac -b:a 384k -ar 48000 -shortest -use_editlist 0 -movflags +faststart "$2 - YouTube.mp4"
ffmpeg -v error -y -i "$1" -i "$3" -map 0:v -map 1:a -c:v libx264 -preset medium -profile:v high -crf 17 -maxrate 10M -bufsize 20M -bf 2 -g 60 $COLOR -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$2 - LinkedIn.mp4"
