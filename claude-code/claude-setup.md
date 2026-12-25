# Claude Code Session Setup

This file controls how every new Claude Code session starts. Anything not listed stays installed and can still be invoked on request. Nothing here deletes or disables anything.

How it is applied: the `SessionStart` hook (`~/.claude/hooks/session-prompt.sh`) prints everything from section 1 down to the "Reference" heading into every new session, and again after compaction. Edit those sections and the next session follows them, with no other step. The Reference part at the bottom is not loaded into sessions; it records what `~/.claude/settings.json` and `~/.claude/rules/` enforce, and changing it there means editing those files.

---

## 1. Session-start prompt

```
Session defaults. Follow these in every project unless the project's own CLAUDE.md says otherwise.

1. Rules root: the rules in ~/.claude/rules/ are my baseline
   (coding style, testing, security, git workflow, agents, hooks, performance, patterns).
   Project instructions may add to them, not silently contradict them.

2. Skills first: before any response or action, check whether a skill applies and
   invoke it via the Skill tool. Process skills come before implementation skills:
   - new feature or creative work: superpowers:brainstorming
   - bug or failing test: superpowers:systematic-debugging
   - writing non-trivial logic (branches, parsers, auth, money, data writes): everything-claude-code:tdd-workflow
   - code touching auth, input, or secrets: everything-claude-code:security-review
   - before saying work is done: superpowers:verification-before-completion, one pass, inside the testing budget in ~/.claude/CLAUDE.md
   - any design work (UI, pages, components, visuals, slides, diagrams): load every
     skill in the "Design work" section below BEFORE designing or writing any code
   - any request to write prose (email, essay, report, README, post, message, doc,
     paper, proposal): invoke `humanizer` AND `academic-humanizer` via the Skill tool
     BEFORE drafting, then write to their rules so the first draft is already clean.
     Skip for code, commit messages, and one-line chat replies. If the two disagree,
     academic text (papers, theses, rebuttals, NSF/NIH proposals) follows
     academic-humanizer and everything else follows humanizer.

3. Agents: ALWAYS ask me before spawning any agent or team of agents, every time.
   One exception: a single `fresh-critic` per review round on work other people will see,
   two rounds max (see ~/.claude/CLAUDE.md).
   Say in one line which agents you would run and why, then wait for my yes.
   Useful matches when I agree: planner for complex features, code-reviewer after
   writing code, tdd-guide for features and bug fixes, security-reviewer before commits.

4. Working style: smallest change that fully solves the problem. Read the code before
   editing. Never mutate objects. Handle errors. Validate input. No console.log left behind.
   Testing scales to risk: write the test first for non-trivial logic (branches, parsers,
   auth, money, data writes). Trivial edits need no test. E2E only for critical user flows.

5. Git: conventional commits (feat, fix, refactor, docs, test, chore, perf, ci).
   Ask before every commit, every push, and before creating a repository or a
   pull request; an approval covers that one action only. Never commit secrets.

6. Privacy: never put my name, email, or project details into external services
   unless I explicitly ask.

7. Reporting: say plainly what was verified and what was not. If tests fail, show the output.
```

---

## 2. Skills always in play

Skills Claude should reach for on its own, without being asked.

- superpowers:brainstorming: before building anything new
- superpowers:systematic-debugging: on any bug or test failure
- superpowers:verification-before-completion: before claiming work is done
- superpowers:writing-plans: for multi-step tasks
- everything-claude-code:tdd-workflow: when writing non-trivial logic
- everything-claude-code:security-review: when handling input, auth, or secrets
- everything-claude-code:coding-standards: general code quality
- humanizer and academic-humanizer: before drafting any prose I am asked to write (see rule 2)

Code review after a change goes through the everything-claude-code:code-reviewer agent (ask first, per rule 3), not the code-review or simplify skills.

---

## 3. Agents (ask before spawning, every time)

- everything-claude-code:planner: complex features and refactors
- everything-claude-code:code-reviewer: after a risky or large code change
- everything-claude-code:tdd-guide: new features and bug fixes
- everything-claude-code:security-reviewer: before commits
- everything-claude-code:build-error-resolver: when a build fails

---

## 4. Design work

Trigger: any task that involves design. That means building, redesigning, styling, or reviewing a UI, page, component, or design system, and also slides, banners, brand work, and diagrams.

Size rule:
- New page, new component set, redesign, or design system: invoke every skill in the core list first, before any design decision or code.
- Small tweak to existing UI (spacing, a color, one component's styling, copy): invoke only ui-ux-pro-max:ui-styling and everything-claude-code:frontend-patterns.
- Conditional skills apply only when their condition is met, at either size.

Precedence: impeccable leads. When skills disagree on direction, follow impeccable and treat the others as input.

### Core frontend skills (full stack, in this order)

1. superpowers:brainstorming: settle what is being built
2. frontend-design:frontend-design: aesthetic direction, typography, avoiding templated defaults
3. impeccable: design, critique, polish, DESIGN.md
4. design-taste-frontend: anti-generic-slop rules and finish checks
5. ui-ux-pro-max:ui-ux-pro-max: styles, palettes, font pairings, UX guidelines
6. ui-ux-pro-max:design-system: tokens and system consistency
7. ui-ux-pro-max:ui-styling: component styling
8. everything-claude-code:frontend-patterns: React, state, performance patterns

### Conditional (only when the condition holds)

- figma:figma-design-to-code: a Figma link or file is given
- image-to-code: the design should be generated as images first, then built
- imagegen-frontend-web: web design reference images are needed
- imagegen-frontend-mobile: mobile app screen concepts are needed
- brandkit: brand identity, logo, or guidelines boards
- ui-ux-pro-max:slides: presentation slides
- ui-ux-pro-max:banner-design: banners and social graphics
- diagram-design:diagram-design: diagrams
- dataviz: charts, dashboards, or any data visualization

### After building

- Open the result in a real browser (playwright) and check it visually before saying it is done.
- superpowers:verification-before-completion

---

## Reference (not loaded into sessions)

Everything below records what is enforced elsewhere. Editing it here changes nothing; edit the named file instead.

### Rules (`~/.claude/rules/`)

- coding-style.md
- testing.md
- security.md
- git-workflow.md
- agents.md
- patterns.md
- performance.md
- hooks.md

### Working rules (`~/.claude/CLAUDE.md`)

Testing budget, whole-problem handoffs, screenshots over descriptions, second review round, independent bots. They win over any skill or rule that asks for more testing or review.

### Skills and agent added by hand

- `~/.claude/skills/`: handoff, round-two, pm-brief
- `~/.claude/agents/fresh-critic.md`: read-only reviewer, pre-approved once per review round

### Plugins always enabled (`enabledPlugins` in `~/.claude/settings.json`)

All 18 are listed in `claude-code/plugins.md` in the steal-my-claude repo.

- everything-claude-code: agents, skills, commands (local clone of the worldflowai fork)
- superpowers: brainstorming, debugging, planning, verification, code review
- frontend-design: design direction skill
- github: GitHub MCP server
- context7: up-to-date library docs
- playwright: browser MCP server
- typescript-lsp, pyright-lsp, jdtls-lsp: TypeScript, Python, and Java diagnostics
- claude-md-management: keep CLAUDE.md current
- caveman: terse response mode (on at session start through its own hook)
- ponytail: smallest-change mode (on at session start through its own hook)
- ui-ux-pro-max: UI/UX skills
- diagram-design: diagram skills
- hyperframes: video skills
- ppt-master: PowerPoint skill
- composio: Composio integration
- andrej-karpathy-skills: Karpathy guidelines skill

### MCP servers always connected

- github
- context7
- playwright

### Hooks (`hooks` in `~/.claude/settings.json`, scripts in `~/.claude/hooks/`)

- SessionStart (startup, resume, clear, compact): print this file down to the Reference heading
- PostToolUse (Edit, Write, MultiEdit): Prettier on JS/TS files (only with a Prettier config), then a warning on real `console.log(` calls; .ts/.tsx files are queued for the Stop type check
- PreToolUse (Write): ask before creating a new stray .md/.txt file
- Stop: console.log audit of changed files, including staged and untracked ones; then `tsc` once per turn on the queued files, errors sent back once
- UserPromptSubmit: turns vague follow-ups ("make it better"), redo requests and visual problems with no image into specific instructions

### Settings (`~/.claude/settings.json`)

- model: sonnet
- advisorModel: opus
- modelSettings: effort `medium` for claude-opus-5-6 and claude-sonnet-5-6, `high` for claude-opus-5-5 and claude-sonnet-5-5; both sonnet entries also have `autoCompactWindow: 600000`
- enableWorkflows: true
- statusLine: `~/.claude/statusline-command.sh` (session and weekly rate-limit usage)
- theme: dark
- includeCoAuthoredBy: false (no Claude co-author trailer on commits, matching rules/git-workflow.md)
