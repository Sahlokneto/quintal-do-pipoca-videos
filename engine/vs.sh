# folha do mp4 final, 1 quadro a cada $2 s
cd /home/claude/quintal-do-pipoca-videos/engine/work; ffmpeg -v error -y -i $1_final.mp4 -vf "fps=1/$2,scale=240:-1,tile=${3:-8}x5" -frames:v 1 v_$1.png; ffprobe -v error -show_entries format=duration,size -of csv=p=0 $1_final.mp4
