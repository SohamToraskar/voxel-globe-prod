#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   npm run release:patch -- "Fix pin alignment on mobile"
#   npm run release:minor -- "Add live explorer presence on 3D globe"
#   npm run release:major -- "Voxel Globe 2.0"
# Add --push at the end to automatically push main + tag (triggers VPS auto-deploy).

BUMP="${1:-}"
if [[ "$BUMP" != "patch" && "$BUMP" != "minor" && "$BUMP" != "major" ]]; then
  echo "Usage: bash scripts/release.sh <patch|minor|major> [\"Release note\"] [--push]"
  exit 1
fi
shift

NOTE=""
AUTO_PUSH=false
for arg in "$@"; do
  if [[ "$arg" == "--push" ]]; then
    AUTO_PUSH=true
  elif [[ -z "$NOTE" ]]; then
    NOTE="$arg"
  fi
done

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [[ -n "$(git status --porcelain)" ]]; then
  echo "Working tree has uncommitted changes. Commit or stash your changes first before running a release bump."
  exit 1
fi

echo "==> Bumping $BUMP version in root and server/..."
NEW_VER=$(npm version "$BUMP" --no-git-tag-version | tr -d 'v')
npm --prefix server version "$NEW_VER" --no-git-tag-version >/dev/null

TODAY=$(date +%Y-%m-%d)
ENTRY_NOTE="${NOTE:-Maintenance release.}"

# Prepend new release section right under the header in CHANGELOG.md
node -e "
const fs = require('fs');
const file = 'CHANGELOG.md';
const content = fs.readFileSync(file, 'utf8');
const marker = '\n## [';
const block = '\n## [${NEW_VER}] - ${TODAY}\n- ${ENTRY_NOTE.replace(/'/g, "\\'")}\n';
const idx = content.indexOf(marker);
const updated = idx !== -1
  ? content.slice(0, idx) + block + content.slice(idx)
  : content.trimEnd() + '\n' + block;
fs.writeFileSync(file, updated);
"

git add package.json package-lock.json server/package.json server/package-lock.json CHANGELOG.md
git commit -m "chore(release): v${NEW_VER}"
git tag -a "v${NEW_VER}" -m "Release v${NEW_VER}: ${ENTRY_NOTE}"

echo "==> Created release commit & tag v${NEW_VER}"

if [[ "$AUTO_PUSH" == true ]]; then
  echo "==> Pushing main and tag v${NEW_VER} to origin..."
  git push --follow-tags origin main
  echo "==> Pushed! GitHub Actions will deploy v${NEW_VER} to https://voxelglobe.tech."
else
  echo "Run: git push --follow-tags origin main   (to deploy v${NEW_VER} to https://voxelglobe.tech)"
fi
