# Agent Orchestration

## Available Agents

From the everything-claude-code plugin (`everything-claude-code:<name>`):

| Agent | Purpose | When to Use |
|-------|---------|-------------|
| planner | Implementation planning | Complex features, refactoring |
| architect | System design | Architectural decisions |
| tdd-guide | Test-driven development | New features, bug fixes |
| code-reviewer | Code review | After writing code |
| security-reviewer | Security analysis | Before commits |
| build-error-resolver | Fix build errors | When build fails |
| e2e-runner | E2E testing | Critical user flows |
| refactor-cleaner | Dead code cleanup | Code maintenance |
| doc-updater | Documentation | Updating docs |

## Ask Before Spawning (ALWAYS)

Never spawn an agent or a team of agents without asking first, every time. Say in one line which agents you would run and why, then wait for a yes. Typical proposals:
1. Complex feature request: **planner**
2. Code just written/modified: **code-reviewer**
3. Bug fix or new feature: **tdd-guide**
4. Architectural decision: **architect**

If the user says no, do the work inline.

One standing exception: a single `fresh-critic` per review round on work other people will see, two rounds max. No need to ask for that one.

## Parallel Task Execution

Once agents are approved, run independent ones in parallel:

```markdown
# GOOD: Parallel execution
Launch 3 agents in parallel:
1. Agent 1: Security analysis of auth.ts
2. Agent 2: Performance review of cache system
3. Agent 3: Type checking of utils.ts

# BAD: Sequential when unnecessary
First agent 1, then agent 2, then agent 3
```

## Multi-Perspective Analysis

For complex problems, propose split-role sub-agents (ask first):
- Factual reviewer
- Senior engineer
- Security expert
- Consistency reviewer
- Redundancy checker
