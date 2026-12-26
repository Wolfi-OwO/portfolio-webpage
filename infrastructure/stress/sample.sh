#!/usr/bin/env bash
# On the VPS: every 5 s print host CPU %, available memory and the replica count of each scaled app.
prev=$(awk '/^cpu /{print $2+$3+$4+$7+$8" "$2+$3+$4+$5+$6+$7+$8}' /proc/stat)
for i in $(seq 1 $1); do
  sleep 5
  now=$(awk '/^cpu /{print $2+$3+$4+$7+$8" "$2+$3+$4+$5+$6+$7+$8}' /proc/stat)
  cpu=$(echo "$prev $now" | awk '{printf "%.0f", ($3-$1)/($4-$2)*100}')
  prev=$now
  mem=$(awk '/MemAvailable/{printf "%.0f", $2/1024}' /proc/meminfo)
  r=$(docker ps --format '{{.Names}}' | awk '/^netviz-netviz-green-/{a++} /^nutrilens-nutrilens-blue-/{b++} /^portfolio-web-green-/{c++} /^burrow-burrow-[0-9]+$/{d++} /^metrion-viewer-[0-9]+$/{e++} END{printf "netviz=%d nutrilens=%d portfolio=%d burrow=%d viewer=%d", a,b,c,d,e}')
  echo "$(date +%H:%M:%S) hostCPU=${cpu}% memAvail=${mem}MB $r"
done
