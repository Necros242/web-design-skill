# web-design

[Auf Deutsch lesen](README.md)

A skill for Claude that makes websites and app interfaces look decided instead of like generic AI output, without forgetting accessibility, states and details.

The skill is a single Markdown file, in English (`en/`) and German (`de/`). It needs no scripts, no package installs and no network access.

![Example: Energy One home page](examples/screenshots/energy-one-start.png)

## What it does

- **Two modes.** *Website* (persuade, show) and *App* (operate). A landing page gets one idea and one strong moment; a settings screen gets clarity and clean states.
- **Question round on request.** Say "ask me first" and the skill asks about everything that matters: one page or several, primary action, look, content, tech. Every question comes with a suggestion, at most two rounds, ending with a short brief to confirm.
- **Plan before coding.** A subject inventory, an idea with a competitor test, then a compact plan (color, type, layout, shape, motion) and a self-check against generic solutions.
- **Slop catalog.** Spot and replace typical AI patterns: rows of identical icon cards, eyebrow labels, purple gradients, decorative glass, fade-up everywhere, the models' well-known house styles. A pattern is only a problem when it was picked without a reason.
- **Quality floor.** Contrast, keyboard, focus, forms, empty and error states, robustness with long content, performance, browser details.
- **Check and report.** Screenshots at three widths, axe-core where possible, at most two rounds of polish, then a short report with open decisions. No invented proof (customer logos, ratings, user counts).
- **DESIGN.md.** A template in Google Stitch's format, so a project can pin down its look.

## Installation

Pick one language and install only that one. Both versions are named `web-design`.

**Claude Code:** Copy the folder `en/web-design` (or `de/web-design`) to `~/.claude/skills/` (for all projects) or to `.claude/skills/` in a project.

```
~/.claude/skills/web-design/SKILL.md
```

**claude.ai:** Upload the folder `en/web-design` (or `de/web-design`) as a ZIP file to your skills.

**Other tools (Cursor, Codex and others):** Use the contents of `SKILL.md` as a project rule or in `AGENTS.md`.

## Usage

Claude uses the skill on its own whenever the task involves web pages or app interfaces. To ask for it explicitly:

> Use the web-design skill and build me a landing page for …

> Review `index.html` with the web-design skill.

> Create a DESIGN.md for this project with the web-design skill.

Whatever the skill decides can be overridden. The order is: what you say in the request, then the project's `DESIGN.md`, then the existing look in the code, then the skill.

## Example

[`examples/energy-one`](examples/energy-one) is a five-page website for a made-up energy drink, built with the skill (in German). Open `index.html` in a browser to view it.

- **Fabelwesen (mythical creatures):** switch between three creatures; the can and the stage adapt.
- **Grössen (sizes):** choose a size and a creature and look at your can.
- **Placeholders in square brackets** like `[CHF Preis]` are intentional: the skill doesn't invent prices or nutrition facts.

The fonts (Unbounded, Manrope) are loaded from Google Fonts.

![Example: Energy One creatures page](examples/screenshots/energy-one-fabelwesen.png)

## Origins

These projects were read and compared for the skill. Ideas were taken, not text. Everything was rewritten and sharpened through tests (see the [CHANGELOG](CHANGELOG.md), in German).

- [Trystan-SA/claude-design-system-prompt](https://github.com/Trystan-SA/claude-design-system-prompt) (MIT)
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable) (Apache 2.0)
- [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (MIT)
- [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)
- [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) (MIT)
- Google Stitch's DESIGN.md format and Anthropic's `frontend-design` skill (ideas only)

## Planned

- A section for Roblox GUIs

## License

Custom license, see [LICENSE](LICENSE). In short:

- **Allowed:** using the skill for anything, including paid work, and adapting it for yourself. What you build with it is yours.
- **Not allowed:** publishing it unchanged or nearly unchanged, and selling the skill itself.
- **Modified versions** may be published if they are substantially changed and link back to this repository.
- **No warranty, no liability.**

This is not an open source license.
