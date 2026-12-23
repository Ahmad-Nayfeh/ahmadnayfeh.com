#!/usr/bin/env bash
# Sample media for the pictures of Reel: moving views of this site's own pictures, and soft tones.
set -euo pipefail
mkdir -p samples/Lectures samples/Projects samples/Music
v() { # name picture seconds folder
  ffmpeg -v error -y -loop 1 -i "$2" -f lavfi -i "sine=frequency=220:sample_rate=44100" -t "$3" \
    -vf "scale=1600:900:force_original_aspect_ratio=increase,crop=1600:900,zoompan=z='1+0.0006*on':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1280x720:fps=12" \
    -c:v libx264 -preset ultrafast -crf 26 -pix_fmt yuv420p -c:a aac -b:a 48k -shortest "samples/$4/$1.mp4"
}
I=public/images/projects
P=($I/digital-image-processing-lib.webp $I/distill-ssl.webp $I/frequency-decomposition-explorer.webp $I/ai-bearing-diagnosis.webp $I/wind-power-forecasting.webp $I/mri-tumor-segmentation.webp)
n=${#P[@]}
v "مقدمة في معالجة الصور" "${P[0]}" 340 Lectures
v "كيف تتعلم الآلة أن ترى" "${P[$((1 % n))]}" 415 Lectures
v "الترددات من حولنا" "${P[$((2 % n))]}" 262 Lectures
v "تشخيص المحامل بالاهتزاز" "${P[$((3 % n))]}" 188 Projects
v "طاقة الرياح" "${P[$((4 % n))]}" 233 Projects
v "صور الرنين المغناطيسي" "${P[$((5 % n))]}" 301 Projects
printf '1\n00:00:01,000 --> 00:05:30,000\nالصورة عند الحاسوب جدول من الأرقام\n' > "samples/Lectures/مقدمة في معالجة الصور.srt"
s() { ffmpeg -v error -y -f lavfi -i "sine=frequency=$3" -i "$5" -map 0:a -map 1:v -t "$4" -c:a libmp3lame -b:a 64k -c:v mjpeg -vf "scale=600:600:force_original_aspect_ratio=increase,crop=600:600" -frames:v 1 -id3v2_version 3 -metadata title="$1" -metadata artist="$2" -metadata album="أصوات هادئة" -disposition:v attached_pic "samples/Music/$1.mp3"; }
s "مطر على النافذة" "أصوات الطبيعة" 180 214 "${P[0]}"
s "ريح الصحراء" "أصوات الطبيعة" 200 187 "${P[$((4 % n))]}"
s "موج خفيف" "أصوات الطبيعة" 240 251 "${P[$((2 % n))]}"
s "ليل القرية" "أصوات الطبيعة" 160 305 "${P[$((1 % n))]}"
ls -lhR samples
