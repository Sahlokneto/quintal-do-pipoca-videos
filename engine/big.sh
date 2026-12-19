# sh big.sh nome t1,t2,t3  -> work/big.png (quadros grandes lado a lado)
cd work && rm -f cz*.jpg && node ../tools/shots.js $1.html $2 && montage cz*.jpg -tile 4x -geometry 480x854+3+3 big.png
