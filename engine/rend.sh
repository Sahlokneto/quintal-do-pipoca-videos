# sh rend.sh nome  -> quadros, textos, mp4 com cta e áudio (work/nome_final.mp4)
cd /home/claude/quintal-do-pipoca-videos/engine/work
node ../tools/render.js $1.html $1_f 0 2 & node ../tools/render.js $1.html $1_f 1 2 & wait
sh ../fin.sh $1; touch $1.done
