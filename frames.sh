# bash frames.sh cut "t1,t2,.." cols [width]  -> out/sheet.jpg : renders single film frames to check framing
cd "$(dirname "$0")"; node build.mjs || exit 1; D="${TMPDIR:-/tmp}"; rm -f out/done-f; python -c "
import os
[os.remove('out/'+f) for f in os.listdir('out') if f.startswith('o') and f[1:-4].isdigit() and f.endswith('.jpg')]"
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --no-first-run --user-data-dir="$D/shotprof" --use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist --window-size=1000,700 --enable-logging=stderr "http://127.0.0.1:8840/film.html?cut=$1&only=$2&id=f" > "$D/f.log" 2>&1 & P=$!
for i in $(seq 1 400); do [ -f out/done-f ] && break; sleep .5; done; taskkill //F //T //PID $(cat /proc/$P/winpid) >/dev/null 2>&1; grep -a "CONSOLE\|Uncaught" "$D/f.log" | grep -v toNonIndexed | cut -c1-220 | head -5
n=$(echo $2 | tr ',' '\n' | wc -l); ffmpeg -v error -y -framerate 1 -i out/o%d.jpg -frames:v 1 -vf "scale=${4:-640}:-1,tile=$3x$(( (n+$3-1)/$3 ))" out/sheet.jpg
