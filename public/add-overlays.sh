#!/bin/bash
cd /home/workspace/tejaswini-portfolio/public

AUDIO="/home/.z/chat-uploads/AUDIO-2026-04-23-14-34-05-1553f7d4efc3.mp3"

# Poetic overlays - one file per time segment
mkdir -p /tmp/overlays

# 0-5s: AWAKENING
ffmpeg -y -ss 0 -i story-intro-no-text.mp4 -t 5 -vf "
drawtext=text='A force awakens':fontsize=52:fontcolor=white:x=(w-text_w)/2:y=h-180:borderw=2:bordercolor=black@0.5,
drawtext=text='when the world stays silent':fontsize=28:fontcolor=0x67e8f9:x=(w-text_w)/2:y=h-120:borderw=1:bordercolor=black@0.3,
drawtext=text='The Unseen Force':fontsize=24:fontcolor=0x67e8f9:x=(w-text_w)/2:y=50:borderw=2:bordercolor=black@0.5,
drawtext=text='where data meets purpose':fontsize=18:fontcolor=0xD1D5DB:x=(w-text_w)/2:y=85:borderw=1:bordercolor=black@0.3
" -an /tmp/overlays/seg1.mp4 2>/dev/null

# 5-10s: THE BUILDING
ffmpeg -y -ss 5 -i story-intro-no-text.mp4 -t 5 -vf "
drawtext=text='She builds':fontsize=56:fontcolor=0xfbbf24:x=(w-text_w)/2:y=h-200:borderw=2:bordercolor=black@0.5,
drawtext=text='through every shadow':fontsize=28:fontcolor=0xD1D5DB:x=(w-text_w)/2:y=h-130:borderw=1:bordercolor=black@0.3
" -an /tmp/overlays/seg2.mp4 2>/dev/null

# 10-15s: THE VISION
ffmpeg -y -ss 10 -i story-intro-no-text.mp4 -t 5 -vf "
drawtext=text='The unseen sees further':fontsize=46:fontcolor=white:x=(w-text_w)/2:y=h-180:borderw=2:bordercolor=black@0.5,
drawtext=text='than any eye can see':fontsize=28:fontcolor=0x67e8f9:x=(w-text_w)/2:y=h-120:borderw=1:bordercolor=black@0.3
" -an /tmp/overlays/seg3.mp4 2>/dev/null

# 15-20s: THE STRUGGLE
ffmpeg -y -ss 15 -i story-intro-no-text.mp4 -t 5 -vf "
drawtext=text='Every wall she hit':fontsize=46:fontcolor=0xfbbf24:x=(w-text_w)/2:y=h-200:borderw=2:bordercolor=black@0.5,
drawtext=text='was a door opening inward':fontsize=28:fontcolor=0xD1D5DB:x=(w-text_w)/2:y=h-130:borderw=1:bordercolor=black@0.3
" -an /tmp/overlays/seg4.mp4 2>/dev/null

# 20-26s: BREAKTHROUGH
ffmpeg -y -ss 20 -i story-intro-no-text.mp4 -t 6 -vf "
drawtext=text='Innovation rises':fontsize=56:fontcolor=0xfbbf24:x=(w-text_w)/2:y=h-200:borderw=3:bordercolor=black@0.6,
drawtext=text='from the darkness':fontsize=32:fontcolor=white:x=(w-text_w)/2:y=h-130:borderw=2:bordercolor=black@0.4
" -an /tmp/overlays/seg5.mp4 2>/dev/null

# 26-32s: REVELATION
ffmpeg -y -ss 26 -i story-intro-no-text.mp4 -t 6 -vf "
drawtext=text='NOT DISCOVERED. BUILT.':fontsize=64:fontcolor=0xfbbf24:x=(w-text_w)/2:y=h-200:borderw=4:bordercolor=black@0.7,
drawtext=text='She engineered her own path':fontsize=32:fontcolor=0x67e8f9:x=(w-text_w)/2:y=h-120:borderw=2:bordercolor=black@0.4
" -an /tmp/overlays/seg6.mp4 2>/dev/null

# 32-37s: THE FUTURE
ffmpeg -y -ss 32 -i story-intro-no-text.mp4 -t 5 -vf "
drawtext=text='From idea to impact':fontsize=38:fontcolor=0xfbbf24:x=(w-text_w)/2:y=h-200:borderw=3:bordercolor=black@0.6,
drawtext=text='the journey continues':fontsize=24:fontcolor=0xD1D5DB:x=(w-text_w)/2:y=h-130:borderw=1:bordercolor=black@0.3
" -an /tmp/overlays/seg7.mp4 2>/dev/null

# 37-45s: FINALE
ffmpeg -y -ss 37 -i story-intro-no-text.mp4 -t 8 -vf "
drawtext=text='INTRODUCING':fontsize=72:fontcolor=0x67e8f9:x=(w-text_w)/2:y=h-260:borderw=4:bordercolor=black@0.7,
drawtext=text='TEJASWINI ABBURI':fontsize=80:fontcolor=white:x=(w-text_w)/2:y=h-180:borderw=4:bordercolor=0x92400e@0.8,
drawtext=text='AI/ML Researcher · Engineer · Founder':fontsize=24:fontcolor=0xD1D5DB:x=(w-text_w)/2:y=h-110:borderw=2:bordercolor=black@0.4,
drawtext=text='Healthcare · Intelligence · Impact':fontsize=20:fontcolor=0xfbbf24:x=(w-text_w)/2:y=50:borderw=2:bordercolor=black@0.5
" -an /tmp/overlays/seg8.mp4 2>/dev/null

# Join all segments with audio
echo "Joining segments with narration..."
cat > /tmp/concat.txt << 'EOF'
file '/tmp/overlays/seg1.mp4'
file '/tmp/overlays/seg2.mp4'
file '/tmp/overlays/seg3.mp4'
file '/tmp/overlays/seg4.mp4'
file '/tmp/overlays/seg5.mp4'
file '/tmp/overlays/seg6.mp4'
file '/tmp/overlays/seg7.mp4'
file '/tmp/overlays/seg8.mp4'
EOF

ffmpeg -y -f concat -safe 0 -i /tmp/concat.txt -i "$AUDIO" -itsoffset 0.2 \
  -c:v libx264 -preset fast -crf 23 \
  -c:a aac -b:a 192k \
  -shortest story-intro.mp4 2>&1 | tail -3

echo "Done! Video created with poetic narration."
