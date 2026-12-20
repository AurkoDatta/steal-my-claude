# Plugins and marketplaces

Eighteen plugins from ten marketplaces. Every one is optional; SETUP.md asks which groups to install. Install at user scope:

```
claude plugin marketplace add <source>
claude plugin install <plugin>@<marketplace> --scope user
```

Inside a session the equivalents are `/plugin marketplace add ...` and `/plugin install ...`. Check names with `claude plugin marketplace list` if a marketplace registers under a different one.

## Marketplaces

| Name | Add with |
| --- | --- |
| claude-plugins-official | `anthropics/claude-plugins-official` (usually present already) |
| caveman | `JuliusBrussee/caveman` |
| ui-ux-pro-max-skill | `nextlevelbuilder/ui-ux-pro-max-skill` |
| composio | `https://github.com/ComposioHQ/composio-plugin-cc.git` |
| hyperframes | `https://github.com/heygen-com/hyperframes.git` |
| ppt-master | `hugohe3/ppt-master` |
| diagram-design | `cathrynlavery/diagram-design` |
| ponytail | `DietrichGebert/ponytail` |
| karpathy-skills | `multica-ai/andrej-karpathy-skills` |
| everything-claude-code | a local clone: `git clone https://github.com/worldflowai/everything-claude-code.git ~/Code/everything-claude-code`, then `claude plugin marketplace add ~/Code/everything-claude-code` |

## Plugins

| Plugin | Marketplace | What it adds |
| --- | --- | --- |
| superpowers | claude-plugins-official | process skills (brainstorming, debugging, planning, verification); SessionStart hook |
| frontend-design | claude-plugins-official | design direction skill |
| context7 | claude-plugins-official | current library docs (MCP) |
| github | claude-plugins-official | GitHub MCP |
| playwright | claude-plugins-official | browser MCP |
| claude-md-management | claude-plugins-official | keep CLAUDE.md current |
| typescript-lsp, pyright-lsp, jdtls-lsp | claude-plugins-official | TypeScript, Python and Java diagnostics |
| everything-claude-code | everything-claude-code | agents (planner, code-reviewer, tdd-guide, security-reviewer, ...), skills, commands |
| caveman | caveman | terse reply mode, on at every session start; subagents |
| ponytail | ponytail | smallest-change mode, on at every session start |
| ui-ux-pro-max | ui-ux-pro-max-skill | UI/UX, design system, slides and banner skills |
| diagram-design | diagram-design | diagram skills |
| hyperframes | hyperframes | HTML-to-video skills |
| ppt-master | ppt-master | PowerPoint decks |
| composio | composio | Composio app integrations (needs a Composio account) |
| andrej-karpathy-skills | karpathy-skills | coding guidelines skill |

## Notes

- caveman and ponytail change how every reply reads (very short, minimal diffs). Try them before keeping them.
- The everything-claude-code clone is the `worldflowai` fork. Its `rules/` folder is not used; `claude-code/rules/` replaces it. Its own `hooks/hooks.json` uses matcher strings Claude Code does not accept, so those hooks never fire; the hooks in `claude-code/hooks/` cover the same ground.
- Plugin-provided MCP servers need their own sign-in: github (a token or login), context7 (its authenticate step), playwright (`npx playwright install` if browsers are missing).
