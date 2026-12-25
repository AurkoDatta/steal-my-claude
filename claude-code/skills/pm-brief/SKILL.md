---
name: pm-brief
description: Writes a paste-ready project brief for {{OWNER_NAME}}'s Project Manager bot with their standing requirements already filled in, so they never need restating. Use for "prompt for my project manager", "PM prompt", "brief for my bots" or "hand this to the team".
argument-hint: [project idea]
---

# PM brief

Idea: $ARGUMENTS

Before writing, check the idea against the owner's existing repos and planned projects for overlap, and search for tools that already do it (GitHub and the web, since one search misses competitors). If it overlaps or the space is crowded, say so above the brief.

Output one fenced text block, ready to paste, in this shape. Replace every <...>. Put anything you invented in a short list under the block.

```text
New project brief from {{OWNER_NAME}}: <name or "name TBD">

THE PROBLEM
<Who has it, what they do today, why that's bad. 2-4 sentences.>

THE RESULT
<What exists when this is done, described by what a user can do.>

JUDGED ON
1. <Criterion with a number or a pass/fail test>
2. <...>
3. A stranger can run it from a clean clone with one command.
4. I can defend every design decision in an interview.

CHECK YOURSELVES
- Build the scoring check first: <fixed inputs, expected results, one command that prints the score>.
- Commit the results, including failures. Never state a result we have not measured.

STANDING REQUIREMENTS
- A completely new project: no forks, no contributing to an existing one. General libraries are fine.
- Free to build and run: no paid services or cloud deployment. CI on the public repo only.
- Works on macOS and Windows, with Docker. Develop on macOS; do one Windows check at the end.
- Research existing tools first, then a PRD. I sign off before any implementation and on any scope change.
- Ask me before every commit, push, new repository or pull request. Conventional commits, no co-author trailers, no secrets.
- Keep a decisions log: each choice, and the alternatives rejected.
- The Principal plans, designs and reviews; Engineers build.
- Tests first for non-trivial logic. Each Engineer runs the tests for their change once; QA runs the full suite once per task.
- Anything users see gets a second review round from a bot that didn't build it. Two rounds max.

LEFT OPEN ON PURPOSE
<Stack, architecture and method, unless the owner fixed one. Say what outcome matters instead.>

OUT OF SCOPE
<...>

ANSWER BEFORE THE PRD
1. Weekly hours and deadline?
2. Does this replace or run beside <current projects>?
3. Should the README say that AI agents helped build it?
4. <Project-specific question>

START with the research. Do not write code. Bring me the comparison and the draft PRD.
```

If the owner overrides a standing requirement for this project, change it in the block and say which one changed.
