# bash page.sh name [ms] [w,h] -> out/name.png : a headless screenshot of the live page after some virtual time
cd "$(dirname "$0")"; D="${TMPDIR:-/tmp}"
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --no-first-run --user-data-dir="$D/page" --use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist --window-size=${3:-1440,900} --virtual-time-budget=${2:-9000} --enable-logging=stderr --screenshot="$(pwd -W)/out/$1.png" "http://127.0.0.1:8840/index.html$4" > "$D/page.log" 2>&1; grep -a "CONSOLE" "$D/page.log" | grep -v toNonIndexed | cut -c1-260 | head -8
