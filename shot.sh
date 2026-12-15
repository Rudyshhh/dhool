# bash shot.sh name "query"  -> out/name.jpg (headless Chrome against serve.mjs on 8840)
cd "$(dirname "$0")"; D="${TMPDIR:-/tmp}"; rm -f out/$1.jpg
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --no-first-run --user-data-dir="$D/shot2" --use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist --window-size=1300,800 --enable-logging=stderr "http://127.0.0.1:8840/still.html?name=$1&$2" > "$D/shot.log" 2>&1 & P=$!
for i in $(seq 1 240); do [ -f out/$1.jpg ] && break; sleep .5; done; sleep .5; taskkill //F //T //PID $(cat /proc/$P/winpid) >/dev/null 2>&1; grep -a "CONSOLE\|rror" "$D/shot.log" | grep -v "GPU\|gpu" | cut -c1-260 | head -8
