# Git Workflow

## Commit Message Format

```
<type>: <description>

<optional body>
```

Types: feat, fix, refactor, docs, test, chore, perf, ci

Note: Attribution disabled globally via `"includeCoAuthoredBy": false` in ~/.claude/settings.json. Never add a Claude co-author trailer.

Always ask before every `git commit` and every `git push`, and before creating repositories or pull requests.

## Pull Request Workflow

When creating PRs:
1. Analyze full commit history (not just latest commit)
2. Use `git diff [base-branch]...HEAD` to see all changes
3. Draft comprehensive PR summary
4. Include test plan with TODOs
5. Push with `-u` flag if new branch

## Feature Implementation Workflow

Agents named below are proposals: ask before spawning any of them (see agents.md).

1. **Plan First**
   - For complex work, offer the **planner** agent
   - Identify dependencies and risks
   - Break down into phases

2. **Test Approach** (scaled to risk, see testing.md)
   - Write tests first for non-trivial logic (RED)
   - Implement to pass tests (GREEN)
   - Refactor (IMPROVE)

3. **Code Review**
   - Offer the **code-reviewer** agent after writing code
   - Address CRITICAL and HIGH issues
   - Fix MEDIUM issues when possible

4. **Commit & Push** (only when the user says so)
   - Detailed commit messages
   - Follow conventional commits format
