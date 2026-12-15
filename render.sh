# bash render.sh cut [jobs]  -> out/<cut>.mp4 with music. Needs serve.mjs running (port 8840).
# Renders 600 frames at a time in headless Chrome, joins them with ffmpeg and deletes the JPEGs, so it needs little disk.
cd "$(dirname "$0")"; C=$1; J=${2:-3}; D="${TMPDIR:-/tmp}"
FREE=$(df -BG --output=avail /c | tail -1 | tr -dc 0-9); echo "free on C: ${FREE} GB"; [ "$FREE" -lt 5 ] && { echo "less than 5 GB free, stopping"; exit 1; }
node build.mjs || exit 1; node timeline.mjs $C | cut -c1-80; python score.py $C; mkdir -p out
N=$(node -e "console.log(Math.round(JSON.parse(require('fs').readFileSync('out/$C.tl.json')).total*30))"); K=0; : > out/$C.list
for LO in $(seq 0 600 $((N-1))); do HI=$((LO+600)); [ $HI -gt $N ] && HI=$N; for j in $(seq 0 $((J-1))); do rm -f out/done-$C$j; "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --no-first-run --user-data-dir="$D/d$j" --use-angle=d3d11 --enable-gpu --ignore-gpu-blocklist --window-size=1000,700 "http://127.0.0.1:8840/film.html?cut=$C&job=$j&of=$J&id=$C$j&lo=$LO&hi=$HI" > "$D/d$j.log" 2>&1 & done
  for i in $(seq 1 2400); do [ "$(ls out/done-$C? 2>/dev/null | wc -l)" = "$J" ] && break; sleep 1; done
  powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | ? { \$_.CommandLine -match '127.0.0.1:8840/film.html.cut=$C' -or \$_.CommandLine -match 'scratchpad/d[0-9]' } | % { Stop-Process -Id \$_.ProcessId -Force -ErrorAction SilentlyContinue }" 2>/dev/null; sleep 2
  ffmpeg -v error -y -framerate 30 -start_number $LO -i out/${C}_%05d.jpg -frames:v $((HI-LO)) -threads 4 -c:v libx264 -preset fast -crf 17 -pix_fmt yuv420p out/${C}_seg$K.mp4; echo "file '${C}_seg$K.mp4'" >> out/$C.list
  python -c "
import os
[os.remove('out/'+f) for f in os.listdir('out') if f.startswith('${C}_') and f.endswith('.jpg')]"; echo "chunk $K to $HI of $N"; K=$((K+1)); done
ffmpeg -v error -y -f concat -safe 0 -i out/$C.list -i out/$C.wav -c:v copy -c:a aac -b:a 224k -shortest -movflags +faststart out/$C.mp4 && ls -la out/$C.mp4; python -c "
import os
[os.remove('out/'+f) for f in os.listdir('out') if f.startswith('${C}_seg')]"
