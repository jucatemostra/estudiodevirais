set -e;k=$1;cd /home/user/cri/v2
python3 spec.py $k /home/user/work/rumo/clips/$k.mp4 /home/user/work/rumo/clips/$k.json
[ -f fr_$k/done ] || { rm -rf fr_$k;node render.js $k; touch fr_$k/done; }
python3 rgba.py fr_$k
D=$(python3 -c "import json;print(json.load(open('spec_$k.json'))['dur'])")
python3 bed.py spec_$k.json bed_$k.wav
ffmpeg -v error -y -i /home/user/work/rumo/clips/$k.mp4 -framerate 30 -i fr_$k/%04d.png -i bed_$k.wav -filter_complex \
"[0:v]fps=30,scale=1080:1920:flags=lanczos,tpad=stop_mode=clone:stop_duration=10,trim=0:$D,setpts=PTS-STARTPTS[b];[b][1:v]overlay=format=auto,format=yuv420p[v];\
[0:a]aformat=sample_rates=44100:channel_layouts=stereo,highpass=f=80,apad=whole_dur=$D[va];[2:a]aformat=sample_rates=44100:channel_layouts=stereo,volume=0.22[m];[va][m]amix=inputs=2:duration=longest:normalize=0,atrim=0:$D,loudnorm=I=-14:TP=-1.5[a]" \
-map "[v]" -map "[a]" -c:v libx264 -crf 21 -preset medium -c:a aac -b:a 160k -t $D -shortest -movflags +faststart rumo_podcast_$k.mp4
ffprobe -v error -show_entries format=duration,size -of csv rumo_podcast_$k.mp4
