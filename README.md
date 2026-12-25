# steal-my-claude

My Claude setup, packaged so your Claude can install it for you. By Aurko Datta ([@AurkoDatta](https://github.com/AurkoDatta)).

It covers three places I use Claude:

- Claude Code: a global CLAUDE.md, eight rule files, a session-start prompt, six hooks, a status line, a reviewer agent, 18 plugins and a handful of skills.
- The Claude app (claude.ai and desktop): a personal-preferences block that carries the same habits into chat.
- Orca: role text for an eight-bot product team (PM, Principal, two Engineers, Researcher, QA, Lead Designer, Image Designer).

## Install

Open Claude Code and say:

> Set me up from https://github.com/AurkoDatta/steal-my-claude

Claude reads [SETUP.md](SETUP.md) and works through it one phase at a time. It asks before each phase, backs up anything it would change, and merges into your existing `settings.json` instead of replacing it. Skip any phase you don't want.

To do it by hand, follow SETUP.md yourself; every step is a plain shell command.

## What it does to a session

Every new Claude Code session starts with a short list of defaults (from `claude-code/claude-setup.md`):

- Check for a matching skill before acting: brainstorm before building, find the root cause before fixing, verify before saying done.
- Ask before spawning any subagent, and before every commit, push, new repo or pull request. One exception: a read-only critic reviews work other people will see, two rounds at most.
- Make the smallest change that solves the problem. Scale tests to risk: test first for real logic, none for trivial edits. Run what changed once and the full suite once at the end.
- For design work, load the design skills first. For prose, run the humanizer rules first.
- Say plainly what was and wasn't verified.

The hooks back this up: Prettier after each JS/TS edit, `tsc` once per turn, a warning on leftover `console.log`, a prompt before Claude creates a stray `.md` file, and a nudge that turns "make it better" into an actual review round.

## What's in the repo

| Path | What |
| --- | --- |
| `SETUP.md` | the instructions your Claude follows |
| `claude-code/claude-setup.md` | session-start prompt (the part above "Reference" is injected into every session) |
| `claude-code/CLAUDE.md` | how much to test, how to take on a job, when to do a second review round |
| `claude-code/rules/` | eight global rules: coding style, testing, security, git, agents, hooks, patterns, performance |
| `claude-code/hooks/` | SessionStart, UserPromptSubmit, PreToolUse, PostToolUse and Stop hook scripts |
| `claude-code/agents/` | `fresh-critic`, a read-only reviewer that hasn't seen how the work was made |
| `claude-code/skills/` | `/handoff`, `/round-two` and `/pm-brief` (the last one is for the Orca team) |
| `claude-code/statusline-command.sh` | status line showing 5-hour and weekly usage |
| `claude-code/settings.example.json` | the settings these files expect |
| `claude-code/plugins.md` | marketplaces and plugins, with install commands |
| `claude-code/skills.md` | extra skills, linked to their upstream repos |
| `claude-app/chat-preferences.md` | preferences block for the Claude app, with fill-in fields |
| `orca/` | the bot team: who does what, how work flows, and each role's text |

Third-party plugins and skills are not copied here. The setup installs them from their own repositories.

## Licence

MIT. See [LICENSE](LICENSE).
