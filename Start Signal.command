#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
signal_port="${PORT:-3001}"
if [ ! -f dist/edit.html ]; then
  echo "Build Signal first: pnpm install --frozen-lockfile && pnpm build"
  exit 1
fi
echo "Open http://127.0.0.1:${signal_port}/edit.html in your browser."
echo "Keep this window open. Press Ctrl+C to stop Signal."
exec python3 -m http.server "$signal_port" --bind 127.0.0.1 --directory dist
