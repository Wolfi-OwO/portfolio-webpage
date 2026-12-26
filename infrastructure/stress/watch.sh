#!/usr/bin/env bash
# Samples container memory/cpu on the VPS every 2 s for the containers matching $1 and prints the peak.
ssh -i ~/.ssh/contabo_vps -o BatchMode=yes deploy@167.86.115.79 "for i in \$(seq 1 $2); do docker stats --no-stream --format '{{.Name}}|{{.MemPerc}}|{{.CPUPerc}}|{{.MemUsage}}' | grep -E '$1'; sleep 1; done" | awk -F'|' '{m=$2+0; c=$3+0; if(m>pm[$1])pm[$1]=m; if(c>pc[$1])pc[$1]=c; u[$1]=$4} END{for(n in pm) printf "  peak %-30s mem %5.1f%%  cpu %6.1f%%  (last %s)\n", n, pm[n], pc[n], u[n]}'
