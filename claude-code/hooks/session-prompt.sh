#!/bin/bash
# SessionStart: print the live part of the setup file (section 1 down to the "Reference" heading).
# Source of truth: ~/.claude/claude-setup.md (copied there by SETUP.md, Phase 4).
SETUP_FILE="$HOME/.claude/claude-setup.md"
if [ ! -f "$SETUP_FILE" ]; then
  echo "WARNING: session setup file not found at $SETUP_FILE, so the user's session defaults were NOT loaded. Tell the user at the start of your first reply."
  exit 0
fi
echo "SESSION SETUP (from claude-setup.md):"
awk '/^## Reference/{exit} /^## 1\./{p=1} p' "$SETUP_FILE"
