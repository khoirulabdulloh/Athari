#!/usr/bin/env bash
# One-time GitHub setup for Athari: tag, release and repository "About" settings.
# Run from a laptop where `gh auth login` has been done (needs repo admin rights).
# Usage: bash scripts/github-setup.sh
set -euo pipefail

REPO="khoirulabdulloh/Athari"
TAG="v0.1.0"
SITE="https://khoirulabdulloh.github.io/Athari/"

git fetch origin
git checkout main
git pull --ff-only origin main

# 1. Tag the current main (skipped if the tag already exists)
if git rev-parse -q --verify "refs/tags/$TAG" >/dev/null; then
  echo "Tag $TAG already exists locally, reusing it."
else
  git tag -a "$TAG" -m "Athari $TAG: first public prototype"
fi
git push origin "refs/tags/$TAG"

# 2. GitHub release with the prepared notes
gh release create "$TAG" \
  --repo "$REPO" \
  --verify-tag \
  --title "Athari $TAG: first public prototype" \
  --notes-file docs/release-notes/v0.1.0.md

# 3. Repository "About": description, website and topics
gh repo edit "$REPO" \
  --description "Turning seasonal visitors into year-round local support for Al Dhafra MSMEs. QR-based web platform, Tatweer Hackathon." \
  --homepage "$SITE" \
  --add-topic al-dhafra --add-topic abu-dhabi --add-topic uae \
  --add-topic hackathon --add-topic msme --add-topic qr-code \
  --add-topic react --add-topic vite --add-topic tailwindcss

echo
echo "Done. Manual step left: upload public/og-image.png as the social preview at"
echo "https://github.com/$REPO/settings (General > Social preview)."
