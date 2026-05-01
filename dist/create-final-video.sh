#!/bin/bash
cd /home/workspace/tejaswini-portfolio/public
AUDIO="/home/.z/chat-uploads/AUDIO-2026-04-23-14-34-05-1553f7d4efc3.mp3"
FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

echo "Creating 8 segments with text overlays..."

# Segment 1: 0-5s "A force awakens..."
ffmpeg -y -ss 0 -i story-intro-no-text.mp4 -i "$AUDIO" -t 5 \
  -vf "drawtext=fontfile=$FONT:text='A force awakens when the world stays silent':fontsize=48:fontcolor=white:x=(w-text_w)/2:y=h-220" \
  -map 0:v -map 1:a -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 192k -shortest s01.mp4 2>/dev/null

# Segment 2: 5-11s "She builds..."
ffmpeg -y -ss 5 -i story-intro-no-text.mp4 -i "$AUDIO" -t 6 \
  -vf "drawtext=fontfile=$FONT:text='She builds through every shadow':fontsize=48:fontcolor=white:x=(w-text_w)/2:y=h-220" \
  -map 0:v -map 1:a -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 192k -shortest s02.mp4 2>/dev/null

# Segment 3: 11-16s "The unseen sees..."
ffmpeg -y -ss 11 -i story-intro-no-text.mp4 -i "$AUDIO" -t 5 \
  -vf "drawtext=fontfile=$FONT:text='The unseen sees further than any eye can see':fontsize=44:fontcolor=white:x=(w-text_w)/2:y=h-220" \
  -map 0:v -map 1:a -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 192k -shortest s03.mp4 2>/dev/null

# Segment 4: 16-21s "Every wall she hit..."
ffmpeg -y -ss 16 -i story-intro-no-text.mp4 -i "$AUDIO" -t 5 \
  -vf "drawtext=fontfile=$FONT:text='Every wall she hit was a door opening inward':fontsize=42:fontcolor=white:x=(w-text_w)/2:y=h-220" \
  -map 0:v -map 1:a -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 192k -shortest s04.mp4 2>/dev/null

# Segment 5: 21-27s "Innovation rises..."
ffmpeg -y -ss 21 -i story-intro-no-text.mp4 -i "$AUDIO" -t 6 \
  -vf "drawtext=fontfile=$FONT:text='Innovation rises from the darkness':fontsize=52:fontcolor=yellow:x=(w-text_w)/2:y=h-220" \
  -map 0:v -map 1:a -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 192k -shortest s05.mp4 2>/dev/null

# Segment 6: 27-33s "NOT DISCOVERED. BUILT."
ffmpeg -y -ss 27 -i story-intro-no-text.mp4 -i "$AUDIO" -t 6 \
  -vf "drawtext=fontfile=$FONT:text='NOT DISCOVERED. BUILT.':fontsize=64:fontcolor=yellow:x=(w-text_w)/2:y=h-220" \
  -map 0:v -map 1:a -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 192k -shortest s06.mp4 2>/dev/null

# Segment 7: 33-38s "From idea to impact..."
ffmpeg -y -ss 33 -i story-intro-no-text.mp4 -i "$AUDIO" -t 5 \
  -vf "drawtext=fontfile=$FONT:text='From idea to impact':fontsize=52:fontcolor=white:x=(w-text_w)/2:y=h-220" \
  -map 0:v -map 1:a -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 192k -shortest s07.mp4 2>/dev/null

# Segment 8: 38-46s "INTRODUCING TEJASWINI ABBURI"
ffmpeg -y -ss 38 -i story-intro-no-text.mp4 -i "$AUDIO" -t 7 \
  -vf "drawtext=fontfile=$FONT:text='INTRODUCING TEJASWINI ABBURI':fontsize=64:fontcolor=white:x=(w-text_w)/2:y=h-220" \
  -map 0:v -map 1:a -c:v libx264 -preset fast -crf 18 -c:a aac -b:a 192k -shortest s08.mp4 2>/dev/null

echo "Concatenating segments..."
cat > concat.txt << 'CONCATEOF'
file 's01.mp4'
file 's02.mp4'
file 's03.mp4'
file 's04.mp4'
file 's05.mp4'
file 's06.mp4'
file 's07.mp4'
file 's08.mp4'
CONCATEOF

ffmpeg -y -f concat -safe 0 -i concat.txt -c copy story-intro-final.mp4 2>/dev/null
rm -f concat.txt s*.mp4
echo "Done! Final video: story-intro-final.mp4"
ls -lh story-intro-final.mp4