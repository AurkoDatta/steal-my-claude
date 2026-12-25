# Setup instructions for Claude

You are Claude Code. Your user asked you to set them up from this repository. Work through the phases below on their machine. The user is not the author of this setup, so their existing configuration comes first.

## Ground rules

- Before each phase, tell the user in two or three lines what it will change, and wait for a yes. A "no" skips that phase only.
- Never delete the user's files. Before you write a file that already exists, move it to `<name>.bak-<timestamp>` (move, not copy, so a symlink is set aside instead of written through to its target).
- Merge into `~/.claude/settings.json`; never replace it. Do not change `model`, `advisorModel`, `modelSettings`, `theme` or permissions unless the user asks.
- Install only what this document lists and the user picked. If a step fails, say what failed and carry on with the next independent step. Do not substitute something else.
- Stop and hand over to the user for anything that needs them: logins, OAuth screens, tokens, browser extensions. Never ask them to paste a token into the chat.
- Use `$HOME` or `~` for every path. On Windows, run commands in Git Bash and copy files instead of symlinking.
- After each phase, run its check and report the result in a line or two.

## Phase 0: Check prerequisites

Check for and report which are missing: `claude`, `git`, `node` 18 or newer with `npx`, `jq` (the status line needs it), `bash`. `gh` is optional. Ask before installing any system tool.

## Phase 1: Get the files and ask the questions

Clone this repository to a fixed folder (if it already exists, run `git -C ~/.claude/steal-my-claude-src pull` instead). Every command below uses that path:

```
git clone --depth 1 https://github.com/AurkoDatta/steal-my-claude.git ~/.claude/steal-my-claude-src
```

Read `README.md`, then ask the user one batch of questions:

1. Which parts do they want: Claude Code (Phases 2 to 6), the Claude app preferences (Phase 7), the Orca bot team (Phase 8)?
2. For Claude Code, which plugin groups from `claude-code/plugins.md`: process and agents (superpowers, everything-claude-code), docs and browser MCPs (context7, github, playwright), language servers (typescript, pyright, jdtls), design (frontend-design, ui-ux-pro-max, diagram-design), media (hyperframes, ppt-master), reply modes (caveman, ponytail), composio, karpathy guidelines, claude-md-management. Say that caveman and ponytail change how every reply reads.
3. Which extra skills from `claude-code/skills.md`, if any.
4. Only if they picked Phase 7 or 8, the placeholder values. Find every `{{...}}` in the chosen files (`grep -rn '{{' ~/.claude/steal-my-claude-src/claude-app ~/.claude/steal-my-claude-src/orca/roles ~/.claude/steal-my-claude-src/claude-code/skills`) and ask for each in the same batch:
   - `{{YOUR_NAME}}` and `{{OWNER_NAME}}`: what Claude and the bots should call them.
   - `{{ROLE_AND_CONTEXT}}`, `{{PUBLIC_WORK}}`, `{{STACK}}`, `{{PAIN_POINTS}}`: the chat app's ABOUT ME block. Each may be "skip", in which case drop that line.
   - `{{OWNER_STACK}}`: the stack the Orca Principal should prefer.

Wait for the answers before Phase 2.

## Phase 2: Global rules

Copy the eight rule files into `~/.claude/rules/`, backing up any file with the same name first:

```
mkdir -p ~/.claude/rules
cp ~/.claude/steal-my-claude-src/claude-code/rules/*.md ~/.claude/rules/
```

Then add `claude-code/CLAUDE.md`. If the user has no `~/.claude/CLAUDE.md`, copy it there. If they have one, append the block between the `workflow-kit` markers (replace that block if it is already there), keep everything else they wrote, and point out any rule that conflicts with it.

Tell the user that this file pre-approves one read-only reviewer agent (`fresh-critic`) per review round, and drop that line if they don't want it.

Check: `ls ~/.claude/rules` lists agents, coding-style, git-workflow, hooks, patterns, performance, security, testing, and `grep -c 'workflow-kit:start' ~/.claude/CLAUDE.md` prints 1.

## Phase 3: Session prompt, hooks and status line

Copy these before touching `settings.json`. Once a hook is registered it fires on the next tool call, so its script must already exist.

```
mkdir -p ~/.claude/hooks
cp ~/.claude/steal-my-claude-src/claude-code/claude-setup.md ~/.claude/claude-setup.md
cp ~/.claude/steal-my-claude-src/claude-code/hooks/* ~/.claude/hooks/
cp ~/.claude/steal-my-claude-src/claude-code/statusline-command.sh ~/.claude/statusline-command.sh
chmod +x ~/.claude/hooks/* ~/.claude/statusline-command.sh
```

Back up any existing file of the same name first. What they do:

- `session-prompt.sh` (SessionStart) prints `~/.claude/claude-setup.md` from section 1 down to its "Reference" heading into every new session and after every compaction. Editing that file changes how future sessions start.
- `ask-before-doc-file.js` (PreToolUse, Write) asks before Claude creates a new stray `.md` or `.txt` file.
- `post-edit-check.js` (PostToolUse) runs Prettier (only when the project has a Prettier config) and a `console.log` check on edited JS/TS files, and queues TypeScript files for the type check.
- `stop-typecheck.js` (Stop) runs `tsc` once per turn on the queued files. Errors go back to Claude once, then to the user, so it can't loop. It needs `post-edit-check.js`; install both or neither.
- `prompt-nudge.js` (UserPromptSubmit) spots short vague follow-ups, redo requests and visual problems with no image attached, and tells Claude how to handle them. It never blocks a prompt.
- `stop-console-log-audit.js` (Stop) warns when changed files still contain `console.log`.
- `statusline-command.sh` shows 5-hour and weekly rate-limit usage.

Check with these sample inputs:

```
bash ~/.claude/hooks/session-prompt.sh | head -3
echo '{"tool_input":{"file_path":"/tmp/x/notes.md"}}' | node ~/.claude/hooks/ask-before-doc-file.js
echo '{"tool_input":{"file_path":"/tmp/x/README.md"}}' | node ~/.claude/hooks/ask-before-doc-file.js
echo '{"prompt":"make it better"}' | node ~/.claude/hooks/prompt-nudge.js
echo '{"rate_limits":{"five_hour":{"used_percentage":12},"seven_day":{"used_percentage":40}}}' | bash ~/.claude/statusline-command.sh
```

The first prints `SESSION SETUP (from claude-setup.md):` and the start of section 1. The second prints JSON containing `"permissionDecision":"ask"`. The third prints nothing. The fourth prints JSON that mentions the round-two skill. The fifth prints `Session 12% | Weekly 40%`.

## Phase 4: Plugins

For each plugin the user picked, add its marketplace and install it at user scope with the commands in `claude-code/plugins.md`. For everything-claude-code, clone the repository first (the path in `plugins.md`, or one the user prefers) and note the absolute path for Phase 5.

Check: `claude plugin list` shows each picked plugin as enabled.

## Phase 5: Merge settings.json

Read `~/.claude/steal-my-claude-src/claude-code/settings.example.json` and the user's `~/.claude/settings.json` (treat a missing file as `{}`). Back up the existing file, then write the merged result:

- `hooks`: for each event, append each of the example's entries unless one with the same `command` already exists (Stop has two). Keep every hook the user already has.
- `enabledPlugins` and `extraKnownMarketplaces`: add entries only for plugins the user installed in Phase 4. Replace `REPLACE_WITH_ABSOLUTE_PATH_TO/everything-claude-code` with the real clone path; on Windows write it with escaped backslashes (`C:\\...`).
- `statusLine`: add it if the user has none. If they have one, ask before replacing it.
- `includeCoAuthoredBy: false` (no Claude co-author trailer on commits) and `enableWorkflows: true`: ask, then add.
- `model`, `advisorModel`, `modelSettings`, `theme`: leave the user's values. Mention the example's values once in case they want them.

Check: `node -e 'JSON.parse(require("fs").readFileSync(process.env.HOME+"/.claude/settings.json","utf8"));console.log("valid")'` prints `valid`.

## Phase 6: Extra skills

Copy the reviewer agent and this repository's own skills, backing up any file with the same name first. Copy `pm-brief` only if the user runs the Orca team; replace `{{OWNER_NAME}}` in it and ask whether its standing requirements match theirs.

```
mkdir -p ~/.claude/agents ~/.claude/skills
cp ~/.claude/steal-my-claude-src/claude-code/agents/fresh-critic.md ~/.claude/agents/
cp -R ~/.claude/steal-my-claude-src/claude-code/skills/handoff ~/.claude/steal-my-claude-src/claude-code/skills/round-two ~/.claude/skills/
```

Install the skills the user picked from `claude-code/skills.md`, using the commands there. Then run `mkdir -p ~/.claude/skills/learned` if everything-claude-code was installed.

`~/.claude/claude-setup.md` and `~/.claude/rules/hooks.md` name plugins and skills. List any they name that the user did not install, and offer to remove those lines so sessions don't reach for missing tools.

Check: `ls ~/.claude/skills` shows handoff, round-two and each picked skill, and `ls ~/.claude/agents` shows `fresh-critic.md`.

## Phase 7: Claude app preferences

Claude Code cannot change claude.ai settings, so this phase produces text for the user to paste.

Take the block between the fences in `~/.claude/steal-my-claude-src/claude-app/chat-preferences.md`, replace each placeholder with the user's Phase 1 answer (drop lines they skipped), and write it to `~/claude-app-preferences.txt` or another path they choose. Tell them to paste it into the Claude app under Settings, Profile, personal preferences, or into one Project's custom instructions.

Check: `grep -c '{{' ~/claude-app-preferences.txt` prints `0`.

## Phase 8: Orca bot team

Only if the user runs Orca. Copy `~/.claude/steal-my-claude-src/orca/roles/` to a folder they choose (for example `~/orca-team-roles/`), replace `{{OWNER_NAME}}` and `{{OWNER_STACK}}` in every copy, and walk them through `~/.claude/steal-my-claude-src/orca/README.md`: one bot per file, the file's text as that bot's `SOUL.md`. Do not create bots or automations on their behalf unless they ask.

Check: `grep -rc '{{' <their folder>` prints `0` for every file.

## Phase 9: Final check

Ask the user to restart Claude Code (a fresh process, so hooks and plugins reload). In the new session, check and report pass or fail for each:

1. The first context contains `SESSION SETUP (from claude-setup.md)` with the numbered rules and nothing from the Reference section.
2. `/hooks` lists the six hooks from Phase 3 next to any the user already had.
3. `/plugin` shows each picked plugin enabled.
4. The status line shows `Session N% | Weekly N%` or `Rate limits unavailable`.
5. `/mcp` lists the plugin MCP servers; ones that need a sign-in say so.

For each failure, give the likely cause and what the user needs to do. Once the user confirms everything works, offer to delete the clone with `rm -rf ~/.claude/steal-my-claude-src`; it is not needed after setup.
