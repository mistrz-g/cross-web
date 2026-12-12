#!/usr/bin/env bash
#
# Deploy the CROSS site to GitHub Pages (mistrz-g/cross-web).
#
#   ./deploy.sh ["optional commit message"]
#
# What it does:
#   1. Builds the static site (npm run build -> dist/)
#   2. Commits & pushes any source changes to origin/master
#   3. Publishes dist/ to the gh-pages branch (which GitHub Pages serves)
#
# Requirements: gh (authenticated), node via nvm (v22+). No workflow scope needed.

set -euo pipefail

REPO="mistrz-g/cross-web"
NODE_BIN="$HOME/.nvm/versions/node/v25.4.0/bin"
MSG="${1:-site update}"

# Use the right Node (wrangler/astro need 22+; system default may be older)
[ -d "$NODE_BIN" ] && export PATH="$NODE_BIN:$PATH"

cd "$(dirname "$0")"

echo "==> Node $(node -v), building..."
npm run build

echo "==> Committing source changes (if any)..."
if ! git diff --quiet || ! git diff --cached --quiet; then
  git add -A
  git commit -m "$MSG"
fi
git push origin "$(git rev-parse --abbrev-ref HEAD)"

echo "==> Publishing dist/ to gh-pages..."
TOKEN="$(gh auth token)"
pushd dist >/dev/null
rm -rf .git
git init -q
git checkout -q -b gh-pages
git add -A
git -c user.name="deploy" -c user.email="deploy@local" commit -q -m "Deploy: $MSG"
git push -q -f "https://x-access-token:${TOKEN}@github.com/${REPO}.git" gh-pages
rm -rf .git
popd >/dev/null

echo "==> Done. Live at https://www.crossbm.com (CDN may take ~1-2 min to update)."
