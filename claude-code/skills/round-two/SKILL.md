---
name: round-two
description: Runs a real second review round on finished work instead of a vague polish. Use when asked to "make it better", "improve it", "polish this" or "another pass" with no specifics, and after finishing anything other people will see (UI, slides, README, portfolio page, document). Two rounds max. Not for code only the repo sees.
argument-hint: [what to review]
---

# Round two

Work: $ARGUMENTS (if empty, the last thing produced in this conversation)

Treat the current version as a first draft.

1. **Look at it as its audience does.** Render or open it at full size: screenshots for UI at phone and desktop width, every slide as an image, the README as GitHub shows it. Click through anything interactive. Don't review from source alone.
2. **Get fresh eyes.** Call one `fresh-critic` agent with the paths, the audience and what it is judged on. Leave out your own opinion and what you changed. If that agent isn't available, or the user's rules require asking before any agent, do the critique yourself from the rendered output and say that it wasn't independent.
3. **Ask the questions for this kind of work.**
   - **UI:** What looks templated? Which empty, loading, error and long-text states are broken? What overlaps, clips or misaligns? Does the main action stand out?
   - **Slides:** Can each slide be read from the back of a room? Does its title state the point? Which number has no source? Which two slides repeat each other? Can the file be edited in the required format?
   - **README or portfolio:** Does the first screen say what it is and why it's hard? Do the commands work from a clean clone? Which claim has no evidence in the repo?
   - **Document or email:** What would the reader ask next? Which sentence could be cut? Is every name, date and number right?
   - **Brief for another agent:** Could two readers build different things from it? Which criterion can't be tested?
4. **Fix the worst thing first**, then the rest in order. Check a critic's point before acting on it; reject it with a reason if it's wrong. Whatever wasn't flagged stays as it was, and every fact stays unchanged.
5. **Look again**, only at what changed. Run a second round only if the critic said "One more round". Stop after two.
6. **Report:** what was worst and is now fixed, points you rejected and why, what is still weak, what you couldn't check.
