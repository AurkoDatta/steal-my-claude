# Skills outside plugins

This repo has three skills of its own in `claude-code/skills/` (`handoff`, `round-two`, `pm-brief`); SETUP.md Phase 6 copies them. The skills below also live in `~/.claude/skills/`, but none are copied into this repo; each comes from its upstream source. All are optional. Installing one runs third-party code, so read the repository first if you have not used it.

## Installed with the `skills` CLI

The [`skills` CLI](https://github.com/vercel-labs/skills) (`npx skills`) installs into `~/.agents/skills/` and links into `~/.claude/skills/`. Run `npx skills add --help` first; flags can change. If `-s` does not accept several names, run once per skill.

| Repository | Skills | Used for |
| --- | --- | --- |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | design-taste-frontend | anti-generic frontend rules |
| [Leonxlnx/taste-skill-classics](https://github.com/Leonxlnx/taste-skill-classics) | design-taste-frontend-v1, design-taste-frontend-v2-experimental, gpt-taste, high-end-visual-design, industrial-brutalist-ui, minimalist-ui, stitch-design-taste | alternative design styles |
| [Leonxlnx/imagegen-skills](https://github.com/Leonxlnx/imagegen-skills) | brandkit, image-to-code, imagegen-frontend-mobile, imagegen-frontend-web | image-first design workflows |

```
npx skills add Leonxlnx/taste-skill -s design-taste-frontend -a claude-code -g -y
npx skills add Leonxlnx/taste-skill-classics -s design-taste-frontend-v1 design-taste-frontend-v2-experimental gpt-taste high-end-visual-design industrial-brutalist-ui minimalist-ui stitch-design-taste -a claude-code -g -y
npx skills add Leonxlnx/imagegen-skills -s brandkit image-to-code imagegen-frontend-mobile imagegen-frontend-web -a claude-code -g -y
```

## Plain git clones

`claude-setup.md` (rule 2) runs both of these before any prose is drafted:

```
git clone https://github.com/blader/humanizer.git ~/.claude/skills/humanizer
git clone https://github.com/AIScientists-Dev/academic-humanizer ~/.claude/skills/academic-humanizer
```

If a folder already exists, `git -C <folder> pull` instead.

## Installed by their own tools

- impeccable: from [pbakaus/impeccable](https://github.com/pbakaus/impeccable), a design skill plus four helper agents (`impeccable-asset-producer`, `impeccable-documenter`, `impeccable-finish-reviewer`, `impeccable-manual-edit-applier`). Follow that repository's install instructions. `claude-setup.md` makes it the lead design skill.
- composio-cli: written by the Composio CLI itself when you run `composio login`.

## Empty folders

`mkdir -p ~/.claude/skills/learned` gives the everything-claude-code continuous-learning skill somewhere to save patterns.
