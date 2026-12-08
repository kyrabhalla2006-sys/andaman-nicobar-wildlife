#!/bin/bash
# Double-click launcher for Andaman & Nicobar Wildlife-First Ecotourism Platform
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

URL="http://127.0.0.1:4173"

# Start local Python server only if port 4173 is not already running
if ! lsof -i :4173 >/dev/null 2>&1; then
  nohup python3 "$DIR/server.py" >/tmp/andaman_wildlife_server.log 2>&1 &
  sleep 1
fi

open "$URL"
