# Hooks System

## Hook Types

- **SessionStart**: When a session starts, resumes, clears, or compacts (inject context)
- **UserPromptSubmit**: On every user message (inject reminders)
- **PreToolUse**: Before a tool runs (validate, ask, or block)
- **PostToolUse**: After a tool runs (auto-format, checks)
- **Stop**: When Claude finishes a response (final checks)

## Current Hooks

### From `~/.claude/settings.json` (scripts in `~/.claude/hooks/`)

- **SessionStart** (`session-prompt.sh`): prints `~/.claude/claude-setup.md` down to its "Reference" heading
- **PreToolUse, Write** (`ask-before-doc-file.js`): asks the user before creating a new stray .md/.txt file
- **PostToolUse, Edit/Write/MultiEdit** (`post-edit-check.js`): Prettier on JS/TS (only when the project has a Prettier config), warning on real `console.log(` calls; queues .ts/.tsx files for the Stop type check
- **Stop** (`stop-typecheck.js`): runs `tsc` once per turn for the queued files and sends errors back once
- **UserPromptSubmit** (`prompt-nudge.js`): turns "make it better", redo requests and undescribed visual problems into specific instructions
- **Stop** (`stop-console-log-audit.js`): warns if changed JS/TS files (unstaged, staged, or untracked) still contain `console.log(` calls

### From plugins

- **caveman**: SessionStart and UserPromptSubmit, terse response mode
- **ponytail**: SessionStart, smallest-change mode
- **superpowers**: SessionStart, loads the using-superpowers skill

Note: the Everything Claude Code repo's own `hooks/hooks.json` uses matcher strings like `tool == "Write" && ...`, which Claude Code does not accept, so those hooks do not fire. The settings.json hooks above replace them. There is no tmux reminder and no git push review hook.

## Auto-Accept Permissions

Use with caution:
- Enable for trusted, well-defined plans
- Disable for exploratory work
- Never use dangerously-skip-permissions flag
- Configure allowed tools with `permissions.allow` in `~/.claude/settings.json` instead

## Task List Best Practices

Use the task list tool for multi-step work to:
- Track progress on multi-step tasks
- Verify understanding of instructions
- Enable real-time steering
- Show granular implementation steps

The list reveals:
- Out of order steps
- Missing items
- Extra unnecessary items
- Wrong granularity
- Misinterpreted requirements
