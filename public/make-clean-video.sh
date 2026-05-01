#!/bin/bash
cd /home/workspace/tejaswini-portfolio/public

FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
INPUT="story-intro-no-text.mp4"
AUDIO="AUDIO-2026-04-23-14-34-05-1553f7d4efc3.mp3"

declare -A scenes=(
  ["0:6"]="A FORCE AWAKENS:where data meets purpose"
  ["6:11"]="THE JOURNEY BEGINS:Through shadows and shapes"
  ["11:17"]="THE STRUGGLE:Seeing beyond the ordinary"
  ["17:23"]="SCIENCE THE BREAKTHROUGH:Innovation emerges from darkness"
  ["23:29"]="NOT DISCOVERED. BUILT.:She engineered her own path"
  ["29:35"]="FROM IDEA TO IMPACT:Every rejection a lesson"
  ["35:42"]="THE HUMAN ELEMENT:Research meets heart"
  ["42:46"]="INTRODUCING TEJASWINI ABBURI:AI/ML Researcher · Engineer · Founder"
)

rm -f seg_*.mp4 concat.txt

for scene in "${!scenes[@]}"; do
  IFS=':' read -r start end <<< "$scene"
  
  output="seg_${start}.mp4"
  
  ffmpeg -y -ss "$start" -i "$INPUT" -t $((end-start)) \
    -vf "drawtext=fontfile=$FONT:text='${scenes[$scene]}':fontcolor=white:fontsize=52:x=(w-text_w)/2:y=h-130:borderw=2:bordercolor=black@0.8" \
    -c:v libx264 -preset fast -crf 18 -c:a copy \
    -movflags +faststart "$output" 2>/dev/null
  
  echo "seg_${start}.mp4 done"
done

echo "file 'seg_0.mp4'" > concat.txt
echo "file 'seg_6.mp4'" >> concat.txt
echo "file 'seg_11.mp4'" >> concat.txt
echo "file 'seg_17.mp4'" >> concat.txt
echo "file 'seg_23.mp4'" >> concat.txt
echo "file 'seg_29.mp4'" >> concat.txt
echo "file 'seg_35.mp4'" >> concat.txt
echo "file 'seg_42.mp4'" >> concat.txt

ffmpeg -y -f concat -safe 0 -i concat.txt -i "$AUDIO" \
  -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 192k \
  -movflags +faststart story-intro.mp4 2>/dev/null

echo "DONE"
rm -f seg_*.mp4 concat.txt
ls -lh story-intro.mp4