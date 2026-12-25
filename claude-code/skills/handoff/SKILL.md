---
name: handoff
description: Turns a rough or partial request into one full-problem brief (result, what it is judged on, self-check, what must not change), then does the work. Use for "handoff", for the first step of a job with obvious later steps, or when a request has no way to tell whether it succeeded. Not for quick questions or one-line edits.
argument-hint: [rough request]
---

# Handoff

Request: $ARGUMENTS

1. Read what is available first: attached files, the repo, memory, earlier work on the same thing. Never ask for something you can look up.
2. Write the brief, at most 12 lines:
   - **Result:** the finished thing, for whom, in what format, and where it goes.
   - **Judged on:** 3 to 5 checks a stranger could mark pass or fail. Use a number, a failing test, a rubric or a deadline when one exists.
   - **Self-check:** how you will test each one yourself (run it, open it, screenshot it, recompute it).
   - **Fixed:** what must not change, plus standing limits that apply (free to build, sign-off gates, submission format).
   - **Open:** only questions whose answer changes the result, at most 3, each with your default.
3. Leave the method out. If a step seems required, state the outcome it protects.
4. If the work needs a PRD, the brief is its first section and you wait for sign-off. If an open question blocks the work, ask all of them at once. Otherwise show the brief and start.
5. Do the whole job, not the first step. If several sources were given, report what in them doesn't match up.
6. Finish by marking each "Judged on" line pass, fail or not checked, with the evidence.

If a source says something different from the request, say so before building on it.
