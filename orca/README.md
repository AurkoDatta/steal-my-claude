# Orca bot team

Orca runs long-lived agent "bots". Each bot has a home folder with a `SOUL.md` that says who it is and how it works. This folder holds the role text for an eight-bot product team. You only need it if you use Orca; it is optional.

The files in `roles/` are the `SOUL.md` text of each bot. Two placeholders need filling before use:

- `{{OWNER_NAME}}`: the person the team works for (you).
- `{{OWNER_STACK}}`: the languages and frameworks the Principal should prefer, for example "TypeScript, React, Node, Postgres".

## Who does what

| Bot | Runs on | Role |
| --- | --- | --- |
| Project Manager | Claude | Your only contact. Questions the brief, writes the PRD, gets your sign-off, splits work into task cards, ships only after QA and its own end-to-end check. |
| Principal | Claude (strongest model) | Design pass from PRD to DECISIONS.md, root-causes bugs the Engineers failed twice, security review, milestone review. Expensive, so the PM calls it sparingly. |
| Engineer 1, Engineer 2 | Claude | Build task cards in their own git worktree and branch, with tests, then hand off to QA. |
| Researcher | Claude | Looks up current facts and "does something already solve this?" scans. Never answers versions or prices from memory. |
| QA Reviewer | Claude | Independent review: reads the diff, runs it, tries bad inputs, writes PASS or FAIL with numbered findings. Never fixes product code. |
| Lead Designer | Claude | Visual direction, design system and screens (Figma), WCAG AA, reviews built UI against the design. |
| Image Designer | Gemini in Antigravity | Makes raster images (icons, illustrations, hero art) from the Lead Designer's briefs. |

## How a project flows

1. You give the PM a brief. It asks its questions in one batch.
2. The Researcher checks for existing tools or libraries that already solve it.
3. The PM writes `.team/PRD.md` (problem, testable criteria, scope, quality bar, plan, risks). You sign off before anyone builds.
4. The Principal turns the PRD into `.team/DECISIONS.md` and a task split. For UI work the PM writes `.team/design/BRIEF.md` and the Lead Designer proposes two directions for you to pick from.
5. The PM writes task cards in `.team/TASKS.md` (owner, done-when). Engineers build in parallel, one worktree each.
6. Each Engineer runs the tests for their own change once and hands off to QA. QA runs the full suite once and passes or fails it; the Lead Designer also reviews UI, two rounds at most.
7. The PM uses the product end to end, then reports what shipped, how it was verified, known limits and the next step.

Shared state lives in the project's `.team/` folder, so any bot can pick up where another stopped. Every bot ends with the same "Never" rule: it changes nothing outside its own chat (no comments, labels, pull requests or posts) until you say so. Push, merge, delete, deploy, send and spend all wait for your explicit "proceed", relayed by the PM.

## Setting it up in Orca

Create one bot per file in `roles/`, named as the file's heading says, and use the file's text as that bot's `SOUL.md`. The Image Designer needs an agent that can generate images; the role text assumes Gemini in Antigravity. Bot ids, memory, automations and chat history are per machine and are not part of this repo.
