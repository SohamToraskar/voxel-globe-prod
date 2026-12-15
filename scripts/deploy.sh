#!/usr/bin/env bash
set -euo pipefail

HOST="deploy@179.67.213.22"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "==> Building frontend..."
npm --prefix "$ROOT_DIR" run build

echo "==> Building backend..."
npm --prefix "$ROOT_DIR/server" run build

echo "==> Syncing frontend dist/ to VPS..."
rsync -az --delete "$ROOT_DIR/dist/" "$HOST:/var/www/voxelglobe/"

echo "==> Syncing backend to VPS..."
rsync -az --delete \
  --exclude 'node_modules' \
  --exclude '.env' \
  "$ROOT_DIR/server/package.json" \
  "$ROOT_DIR/server/package-lock.json" \
  "$ROOT_DIR/server/dist" \
  "$HOST:/opt/voxelglobe-api/"

echo "==> Installing production dependencies & restarting voxelglobe-api..."
ssh -o BatchMode=yes "$HOST" "cd /opt/voxelglobe-api && npm ci --omit=dev && sudo systemctl restart voxelglobe-api && sudo systemctl status voxelglobe-api --no-pager -l | head -n 15"

echo "==> Deploy complete!"
