# Performance Optimization

## Model Selection Strategy

Default model is set in `~/.claude/settings.json` (`/model` to change). Run `/model` for the current lineup.

**Haiku 5.5** (fastest, cheapest):
- Lightweight agents with frequent invocation
- Simple, well-defined edits
- Worker agents in multi-agent systems

**Sonnet 5.6** (balanced, current default; start at medium effort):
- Main development work
- Complex coding tasks

**Opus 5.6** (start at medium effort, low when I check every reply):
- Anything with drawings, screenshots, 3D or a mouse
- Open problems with a score to beat
- Complex architectural decisions
- Maximum reasoning requirements
- Research and analysis tasks

## Context Window Management

Avoid last 20% of context window for:
- Large-scale refactoring
- Feature implementation spanning multiple files
- Debugging complex interactions

Lower context sensitivity tasks:
- Single-file edits
- Independent utility creation
- Documentation updates
- Simple bug fixes

## Ultrathink + Plan Mode

For complex tasks requiring deep reasoning:
1. Use `ultrathink` for enhanced thinking
2. Enable **Plan Mode** for structured approach
3. At most two critique rounds
4. Split-role sub-agents only after the user agrees (see agents.md)

## Build Troubleshooting

If build fails:
1. Analyze error messages
2. Fix incrementally
3. Verify after each fix
4. For stubborn or widespread failures, offer the **build-error-resolver** agent (ask first)
