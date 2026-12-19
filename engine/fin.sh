cd /home/claude/quintal-do-pipoca-videos/engine/work; rm -rf $1_t
python3 ../tools/pmtext.py $1_f ../examples/$1/$1_txt.json $1_t
ffmpeg -v error -y -framerate 24 -i $1_t/f%05d.jpg -i $1.wav -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -af loudnorm=I=-15:TP=-1.5 -ar 44100 -c:a aac -b:a 160k -shortest -movflags +faststart $1.mp4
python3 ../tools/cta.py $1.mp4 $1_final.mp4
