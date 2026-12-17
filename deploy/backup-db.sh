#!/usr/bin/env bash
# Daily compressed PostgreSQL backup for Voxel Globe.
# Installed on the VPS at /opt/voxelglobe-api/backup-db.sh and run by cron (see deploy/README notes in CHANGELOG).
set -euo pipefail

ENV_FILE="/opt/voxelglobe-api/.env"
BACKUP_DIR="/var/backups/voxelglobe"
KEEP_DAYS="${KEEP_DAYS:-14}"

DB_URL="$(grep -E '^DATABASE_URL=' "$ENV_FILE" | head -n 1 | cut -d= -f2-)"
if [ -z "$DB_URL" ]; then
  echo "backup: DATABASE_URL missing in $ENV_FILE" >&2
  exit 1
fi

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

STAMP="$(date -u +%Y%m%d-%H%M%S)"
OUT="$BACKUP_DIR/voxelglobe-$STAMP.sql.gz"
TMP="$OUT.partial"

pg_dump --no-owner --no-privileges "$DB_URL" | gzip -9 > "$TMP"

# Sanity check: refuse to keep an empty/corrupt dump
if ! gzip -t "$TMP" || [ "$(stat -c%s "$TMP")" -lt 2000 ]; then
  rm -f "$TMP"
  echo "backup: dump failed sanity check" >&2
  exit 1
fi

mv "$TMP" "$OUT"
chmod 600 "$OUT"

# Rotate old backups
find "$BACKUP_DIR" -name 'voxelglobe-*.sql.gz' -type f -mtime +"$KEEP_DAYS" -delete

echo "backup: ok $OUT ($(du -h "$OUT" | cut -f1))"
