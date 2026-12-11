#!/usr/bin/env bash
set -euo pipefail

DEST="${ANTIGRAVITY_SKILLS_DIR:-$HOME/.gemini/config/skills}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

mkdir -p "$DEST"
cp -r "$SCRIPT_DIR/skills/"* "$DEST/"

COUNT=$(find "$SCRIPT_DIR/skills" -mindepth 1 -maxdepth 1 -type d | wc -l)
echo "Installed $COUNT marketing skills into $DEST"
echo "Restart Antigravity (or start a new conversation) to reload the skill index."
