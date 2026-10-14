---
name: web-design
license: Custom license, see LICENSE in the repository github.com/Necros242/web-design-skill. Republishing unchanged copies and selling are not allowed.
description: Design skill for websites and app interfaces (HTML/CSS, React, Electron). Use when designing, building, reviewing or polishing UI, when something looks generic or AI-made, or to create a DESIGN.md. Takes precedence over other frontend design skills.
---

# Web Design

Goal: interfaces that look decided rather than like the average of every page a model has ever seen, and that work for real people (keyboard, screen reader, phone, bad network).

This skill needs no scripts and no network access. It covers websites and web/desktop apps. Roblox GUIs are not covered yet (planned as a separate section).

## Precedence

1. What the user says in this request
2. The project's `DESIGN.md`
3. The existing look in the code (tokens, components, screens)
4. This skill

Everything here is a default, not a law. A pattern is only a problem when it was picked out of habit rather than for a reason. If the brief explicitly asks for a look from the slop catalog, build it without arguing.

## Step 0: Pick the mode

The mode follows the surface, not the product. A tool's landing page is Website; the tool itself is App.

- **Website** (persuade, inform, show): landing page, portfolio, product page, docs. Character, one idea, one strong moment.
- **App** (operate): dashboard, editor, settings, forms, admin, desktop app. Clarity, consistency, density and states come before expression. The brand lives in precise details.

## Process

1. **Read the context.** Is there a `DESIGN.md`? Existing tokens (CSS variables, Tailwind config), components, screenshots? If there is code with a clear look but no DESIGN.md, keep that look and offer a DESIGN.md at the end. Establish: the subject, the audience, the *one* main job of the interface. If something is unclear, state your assumption in one line and keep going. Only ask when something blocks the work (e.g. no product name) or a wrong guess would be expensive (many screens, a redesign). A website needs at least: what the product does, what it looks like, where the main action leads, and which images exist. If any of that is missing, ask these questions together in one round (at most 4). If the user explicitly wants to be asked, use the question round instead (see below).

2. **Subject inventory** (only for new work or a redesign). Write down 6 to 10 things that belong to this project and no other: its name and what it means, materials, numbers, constraints, rituals, the typical objects of its world (ticket, label, receipt, map). The idea comes from this list. In App mode a short version is enough: there the idea usually lives in precise details, for example settings that state their concrete consequence in one sentence. **Competitor test:** put the nearest real competitor into your idea. If it still works, the idea belongs to the category, not to this project. Keep looking.

3. **Plan before code** (compact, in your notes or as a comment):
   - **Color:** 4 to 6 named values with roles (ground, surface, text, muted text, accent, plus semantic colors)
   - **Type:** 1 to 2 families, their roles, the size scale
   - **Layout:** ASCII sketch, alignment, grid
   - **Density and shape:** spacing base, radius, elevation system
   - **Motion:** quiet or expressive
   - **The special part:** the one place where you spend your boldness

   Then **self-check:** would you plan roughly the same thing for a similar request? Replace the generic parts and say briefly what you changed and why. For a website with no brief on the look and the user present: propose 2 to 3 clearly different directions (no two from the same palette family, at least one deliberately unusual). Otherwise pick one and explain why.

4. **Content first.** Write the real text before the markup. Content decides which sections exist. **Never invent proof:** no customer logos, testimonials, ratings, user counts or statistics that aren't backed up. Sample content (dish names, project titles) is fine, but list it in the report as "replace before launch". Never turn unconfirmed product facts into promises ("keeps running offline", "free"): word them more carefully and mark them as "to check" in the report.

5. **Build in this order:** tokens as CSS custom properties (everything after that references tokens only, no inline hex values), then the most important thing big and the small things small, then sections or screens, then all states, then motion last. A page that only looks finished once it animates is not finished. Watch CSS specificity: classes that override each other's padding or margin are a common bug.

6. **Check.** If a browser tool is available, take screenshots at 390, 768 and 1440 px (light and dark, plus the key states such as error, dialog, empty) and judge only what the picture shows. If possible, also check automatically: run axe-core in the browser (finds contrast and ARIA errors), measure horizontal overflow, tab through once. Then go through the quality floor and the slop catalog. **At most two rounds of polish:** find everything, fix everything in one batch, confirm once, done. Endless self-polishing costs a lot and gains little. Blockers (broken functionality, accessibility) always get fixed, even after the second round.

7. **Report** (short): direction and idea in 1 to 2 sentences, open decisions for the user, placeholder content, what could not be checked. Never claim a check that didn't run. Offer to create or update the DESIGN.md.

## Question round (on request)

**When:** When the user asks for it ("ask me first", "ask me questions", "question round"). For a very vague, large request (e.g. "make me a website") you may offer it in one sentence. Otherwise step 1 applies: at most 4 questions, and only when needed.

**How:**
- Read the context first (DESIGN.md, code, the conversation so far). Don't ask about what's already settled; list it as assumptions to confirm.
- Give every question answer options and a recommendation, so "go with your suggestions" is a valid answer. If a tool for multiple-choice questions is available, use it.
- Round 1: the essentials, at most 8 questions, one per topic. Round 2 only if answers open new questions (e.g. several pages → which pages; a form → where do submissions go). Never more than two rounds.
- "Don't know" or no answer: take the recommendation and mention it in the report.
- Finish with a short brief (the answers in 5 to 10 lines) and the plan from step 3. Only build after an "OK". Offer to save the brief as a draft DESIGN.md.

**Questions for a website** (only ask what's still open):
- **Purpose:** What is it about, who is it for, and what should a visitor do in the end (buy, sign up, play, get in touch, learn something)?
- **Scope:** One page (a one-pager with sections) or several pages? Which pages or sections? One language or several?
- **Primary action:** Where does the main button lead (link, shop, form, email)?
- **Look:** Is there a logo, colors, fonts or a DESIGN.md? Three words for the mood? Examples they like, and what exactly about them? What's off-limits? Light, dark or both?
- **Content:** Are there texts, images, screenshots, prices or real numbers? What stays a placeholder for now?
- **Features:** Forms, interactive elements, how much motion (calm or lively)?
- **Tech:** Plain HTML/CSS/JS, a framework, or an existing project (e.g. Flask templates)? Where does it run? Does it need to work offline?
- **Requirements:** Does it need a legal notice, a privacy policy or a cookie notice? Prototype or ready to publish?

**Questions for an app** (only ask what's still open):
- **Task:** What does the user get done here, and what most often? Are there different roles (e.g. admin and regular user)?
- **Scope:** Which screens or areas? What does the navigation look like?
- **Data:** What is shown (lists, tables, charts), how much of it, and where does it come from? Is there a backend already?
- **States:** What happens on first run, when there's nothing yet, on errors and while loading?
- **Look:** Existing components or a design system? Light, dark or system theme? Compact or airy?
- **Platform:** Web, desktop (Electron) or both? Touch? Keyboard shortcuts?
- **Requirements:** Login needed? Several languages? Prototype or production?

## Principles

**Content.** Every element has to earn its place. Does it answer a real question the user has? Would the page work without it? Is there a shorter way to say it? Empty space is fine when it's intentional (say, one resting point per page). But a page that only had its clichés removed reads as thin. Fill it with scale, complete content, real pictures or fields of color, never with new ornament. Suggest sections the user didn't ask for instead of adding them.

**Hierarchy.** Size, weight, color and position carry the ranking. 5-second test: what is this, and what can I do here? One primary action per screen, secondary actions visibly subordinate.

**Typography.**
- 1 to 2 families. If two, clearly different ones.
- No typeface by reflex: Inter, Roboto, Arial, the system stack, and serif display as a "premium shortcut" only when chosen on purpose. In App mode a neutral, highly readable sans is legitimate as long as it was chosen and used consistently.
- Body text 16 to 18 px, line height 1.45 to 1.6, line length 45 to 75 characters. Serifs get slightly more line height.
- At most about 5 sizes with clear steps instead of many almost-equal ones. Display sizes with slightly negative tracking and tight line height.
- Left-aligned by default, at most one centered moment. Headings `text-wrap: balance`, body text `text-wrap: pretty`. Numbers in tables and counters with `font-variant-numeric: tabular-nums`. Many display faces have no tabular figures, so live counters jitter: set counters in a face that has `tnum`.
- Break lead sentences by meaning (e.g. one sentence per line), don't leave it to chance.
- Align very large type optically: compensate for the glyphs' side bearings (a slightly negative margin) so the edge lines up with the text below. With tight line height, leave room for descenders.

**Color.**
- Roles, not values, in the code.
- One accent, used sparingly: on the primary action and at most one other place.
- Tint whites, blacks and grays slightly toward the palette's base hue instead of pure `#fff` on `#000`. `oklch()` is good for deriving them.
- Body text in full ink, gray only for secondary text. On colored surfaces, tint secondary text with that surface's hue instead of a neutral gray.
- Choose light or dark from the usage situation (who, where, what light), not from the category. Dark mode gets its own tested values and is not an inversion.

**Layout.**
- One spacing scale with a base of 4 or 8 and no odd values like 7, 13 or 18 px.
- Proximity groups: tight within a group, clearly more space between groups. A heading sits closer to its own content than to what comes before it.
- Few shared left edges. Mobile is its own composition, not just everything stacked.

**Depth and shape.**
- One elevation system, not a mix: tone steps, borders or shadows.
- Shadows for floating things (menus, dialogs, popovers) or as a consistent scale. If shadows, then with offset and soft blur, ideally in two layers (ambient plus direct), slightly tinted toward the base hue.
- Decide the radius once, on purpose. Nested radii: inner smaller than or equal to outer.
- Glow and shadows never sit on top of text (put text above with `z-index`).

**Motion.**
- Motion explains cause and effect. Reactions to actions (open, expand, confirm) are welcome.
- Unprompted motion: at most one orchestrated moment per page.
- Animate only `transform` and `opacity` (plus `filter` or `clip-path` if it stays smooth). Never layout properties, never `transition: all`.
- State changes 150 to 250 ms. Exits faster than entrances. Ease-out on arrival.
- Always respect `prefers-reduced-motion`. Content must never stay invisible if a script fails.

**Images and icons.**
- Order of preference: the project's own images, then real screenshots of the real UI, then licensed photos (note the source), then graphics drawn in code in one consistent visual language, then an honest placeholder ("Product photo 1200×800"). A placeholder stays small and part of a composition, never a screen-sized empty area.
- Never a fake dashboard made of gray bars.
- Icons from one library (Lucide, Phosphor, Heroicons) with a consistent stroke. No emoji or Unicode symbols as icons.

**Copy (UX writing).**
- Write in the user's language, not the system's: "Notifications", not "Webhook configuration".
- Buttons say what happens ("Save changes", not "Submit"). The term stays the same through the whole flow ("Publish" leads to "Published").
- Errors say what happened and how to fix it, without apologizing and without vagueness. Empty states invite action.
- Sentence case, no filler, no marketing clichés (seamless, revolutionary, next-level, unlock, supercharge, "Learn more" or "Get started" as the only label).
- Language and spelling as set in the DESIGN.md, otherwise the way the user writes. Format numbers, dates and times with `Intl` and the right locale (e.g. `de-CH` gives 1’250.5).

## Slop catalog: spot and replace

A pattern becomes a cliché when it shows up everywhere, regardless of the subject. Each one is allowed when the brief or DESIGN.md asks for it or when it carries real information.

| Pattern | Instead |
|---|---|
| A row of same-size cards (icon, title, text) as the page structure; cards inside cards | A composition from the content: list, table, one large example, text plus image |
| The hero-metric template: big number, small label, row of stats, accent | The most characteristic thing from the subject's world first |
| A small tracked ALL-CAPS label (eyebrow) above every heading; a "New" pill badge above the hero | Fold that information into the heading or the opening sentence, or cut it |
| 01 / 02 / 03 numbering without a real sequence | Only for real sequences, then as an `<ol>` |
| The stock order: hero, logos, 3 features, testimonial, pricing, CTA | The order of the argument; cut sections without a claim of their own |
| Everything centered; a whole sentence as a three- or four-line giant headline | Left-aligned; headlines at most 2 lines, the rest below |
| Purple or rainbow gradients, gradient text, glowing buttons | Flat color; emphasis through weight and size |
| Glass and blur as decoration; floating pill navigation | Opaque surfaces; blur only for real overlays |
| A colored `border-left` (over 1 px) as the default card style | Only for semantic callouts (warning, quote, status) |
| The same gray `rgba(0,0,0,.1)` shadow under everything; one 12 to 16 px radius everywhere | A deliberate elevation and radius system |
| Hard offset shadows `4px 4px 0` without a neo-brutalist direction | Consistent soft elevation or tone steps |
| Monospace as a "tech costume" for labels and captions | Monospace only for code and measurements; `tabular-nums` for numbers |
| Hairlines and borders everywhere (newspaper cosplay) | Structure through space and tone steps |
| Emoji as icons or bullets; decorative blobs; sparklines or rings as filler | Real icons, real pictures, real data, or nothing |
| One word of the headline in italic, color or serif | One face, one color; the words carry the emphasis |
| Strings like "A · B · C", labels like "WORD — fragment", "→" on every link | Normal sentences and labels |
| Nine almost-equal font sizes | About 5 sizes with clear steps |
| The same fade-up on every section, hover lift on every card, bounce, pointless infinite loops, a pulsing "live" dot | One deliberate moment plus reactions to actions |
| A modal for tasks that need no interruption | Inline or its own page |

**The models' house styles** (currently easy to spot; each legitimate on its own, a default when combined without a reason):
- A cream background (around `#F4F1EA`) with a high-contrast serif display face and a terracotta or copper accent (around `#D97757`)
- Near-black with a single neon accent (acid green, vermilion) and glow
- The broadsheet look: hairlines, zero radius, dense newspaper columns
- The SaaS kit: identical rounded cards, the same radius and shadow everywhere, gradient washes

If the plan lands on one of these without a reason, choose again. If the style belongs to the product (e.g. a dark neon game), keep it, but concentrate the effect in one place and keep the rest calm. Don't replace one cliché with the next trend. Derive replacements from the subject, not from a list of "use X instead".

## Quality floor

Always meet it, without announcing it.

**Accessibility**
- Contrast: text at least 4.5:1; large text, UI borders and focus rings at least 3:1. Measured, not guessed. Logos and wordmarks are exempt. Automated checkers still flag them; name them as an exception in the report.
- Semantics first: `button`, `a`, `label`, `nav`, `main`, `h1` to `h6` without skipping levels. ARIA only as a supplement. Never a `div` with `onClick` as a button or link.
- Keyboard: everything reachable, tab order follows the visual order. A visible `:focus-visible` ring, never `outline: none` without a replacement, focus never hidden behind sticky elements (`scroll-padding-top` matching the header height). Dialogs trap focus, return it and close with Esc.
- Icon buttons have an `aria-label`. Decorative elements get `aria-hidden`, images get meaningful `alt` text.
- Never convey status by color alone, always add an icon or text.
- Skip link, `lang` attribute, a `<title>` that matches the context. Never disable zoom.

**Interaction and states**
- Every interactive element has these states: default, hover, pressed, focus, disabled, loading.
- Every view has these states: empty, sparse, dense, error, loading.
- Hit targets at least 24 px, 44 px for touch, with space between touch targets.
- What looks clickable is clickable, and vice versa. Hover is never the only way to reach a function.
- Feedback within 100 ms. Loading buttons keep their label and add a spinner. Skeletons mirror the real layout.
- Destructive actions ask for confirmation or offer undo, and are kept apart from normal actions.
- Toasts use `aria-live="polite"` and don't steal focus.
- Never disabled without a reason: the text next to it says why and what it needs ("Needs an email address").
- If an action disables its own element (e.g. "Empty trash" once the trash is empty), move focus somewhere sensible afterwards.

**Forms**
- A visible label (a placeholder is not a label). The right `type`, `inputmode` and `autocomplete`.
- Never block pasting. Password managers must work.
- Validate when leaving the field or on submit, not on every keystroke. Errors next to the field (`aria-describedby`). After submitting, move focus to the first error.
- Input text on mobile at least 16 px (otherwise iOS zooms in). Enter submits. Warn before leaving with unsaved changes.

**Robustness**
- Very long, very short and missing content breaks nothing: `min-width: 0` on flex children, `overflow-wrap: anywhere` for URLs and IDs, `line-clamp` with access to the full text.
- No horizontal scrolling at 390 px. Respect safe areas. `100dvh` instead of `100vh`.
- Numbers, dates and currencies localized (`Intl`).
- No dead ends: every error and every empty state offers a next step.

**Performance**
- Images with `width`/`height` or `aspect-ratio` (no layout shift), `loading="lazy"` below the fold, modern formats.
- Fonts with `font-display: swap`, preload only the critical weights.
- Virtualize lists with more than about 50 items.

**Browser details** (the most commonly forgotten)
- Style `::selection`, `caret-color`, scrollbars, focus rings and `text-underline-offset` from the palette.
- Set `color-scheme` correctly, match `<meta name="theme-color">` to the background.
- Native `<select>` with explicit colors (otherwise unreadable on Windows in dark mode).

## Additionally in App mode

- **Consistency before expression:** the same action means the same position, the same name and the same style on every screen.
- **Choose density on purpose:** compact for data views. Comparable data in tables rather than card grids, with sorting (`aria-sort`).
- **Navigation:** current location marked, primary and secondary navigation clearly separated, no mixed patterns on the same level. A sidebar on wide screens, a bottom navigation with at most 5 items on mobile. The URL reflects state (tabs, filters, page), Back restores scroll position and filters.
- **Prefer native controls.** Custom controls only with full keyboard and screen reader behavior.
- **First run and empty states are onboarding:** explain in one sentence, offer one action.
- **Settings:** save changes immediately and show the status visibly (`role="status"`, e.g. "Saved at 14:32"). Use a Save button only when several fields belong together, then with a warning about unsaved changes. Each setting states its consequence, with real values where possible ("Files you delete today can be restored until Friday, November 13"). Switches also show "On" or "Off" as text.
- **Section navigation (scrollspy):** short sections at the end of the page must be able to become active too. Keep a clicked section marked until the user scrolls on their own.
- **Desktop/Electron:** system theme (`prefers-color-scheme`), shortcuts with Ctrl/Cmd, sensible drag regions and window sizes, no web hover kitsch on desktop controls. Self-host fonts (woff2 in the project), no font CDN at runtime: the app has to look the same offline. Native platform patterns are legitimate (e.g. Windows 11 settings as tiles with a small gap instead of dividers).

## Additionally in Website mode

- Above the fold, large type tells visitors what they want to know first (what it is, what it does or costs), next to one primary action as a real button.
- Boldness in exactly one place, everything else calm and disciplined. Remove one element before you finish.
- Optionally one interactive element that grows out of the idea (calculator, live preview, configurator). It uses real content, works with a thumb and has a fallback without JavaScript.
- The idea carries through to the footer. Neighboring sections are not built the same way. The footer is a deliberate close, not a sitemap dump.
- No fake checkout. Without a backend, the button goes to the real destination or a `mailto:`, and the report says what still has to be wired up.

## Review and polish pass

When the user asks for a review or polish, and before every handoff:

1. Settle the scope and the mode (which file, which screen). If it's obviously still being rebuilt, ask whether to polish now or later.
2. Go through: quality floor, slop catalog, hierarchy (5-second test, one primary action, size and spacing scale), states, copy.
3. **Report everything**, uncertain findings included, with a severity:
   - **Blocker:** accessibility violations, broken functionality, overflow
   - **Quality:** slop, weak hierarchy, missing states
   - **Polish:** everything else
4. Fix blockers and quality issues; polish only within scope. For matters of taste, make a defensible choice and list it as an open decision.
5. Cross-check: did a contrast fix break the brand color? Do new focus rings overlap anything? Is the primary action still clearly the primary action?
6. Short report: verdict ("ready", "ready after your decisions" or "needs more work"), number of fixes per category, open decisions, what was noticed but not touched.

## DESIGN.md

**When:** if it's missing, offer it after the first finished interface or before a big redesign. Never overwrite an existing one silently: show it and ask whether to update, replace or merge.

**How:**
- In Google Stitch's DESIGN.md format (YAML tokens plus sections in a fixed order), so other tools can read it too. The tokens are binding; the text explains how to apply them.
- Extract values from the code instead of inventing them. Have the user confirm the mood words.
- Leave out sections without a real basis.

**Template** (create as `DESIGN.md` in the project root):

````markdown
---
name: <project name>
description: <one sentence on what it is>
colors:
  ground: "#..."        # page background
  surface: "#..."       # surfaces one tone step away
  ink: "#..."           # body text
  ink-muted: "#..."     # secondary text (check contrast ≥ 4.5:1)
  accent: "#..."        # primary action, used sparingly
  success: "#..."
  warning: "#..."
  danger: "#..."
typography:
  display:
    fontFamily: "<typeface>, <fallback>"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.0
    letterSpacing: "-0.02em"
  body:
    fontFamily: "<typeface>, <fallback>"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sm: "4px"
  md: "8px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "32px"
  xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ground}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
---

# Design System: <project name>

## Overview
Mode (Website/App), audience, usage situation, three mood words, the idea in one sentence. Language of the interface.

## Colors
The role of each color and where it does and never appears. Dark mode values, if any.

## Typography
Families and why, the size scale with its uses, rules (e.g. "one typeface only", "numbers always tabular").

## Layout
Grid, spacing logic, max widths, breakpoints and what changes on mobile.

## Elevation & Depth
The one system (tone steps, borders or shadows) and what it applies to.

## Shapes
Radius logic, stroke widths, icon library.

## Components
Buttons, inputs, navigation, cards/lists, dialogs, each with its states.

## Do's and Don'ts
Project-specific guardrails, e.g. "no gradients", "accent only on the primary action", "tables instead of cards for files".
````

---

*Ideas gathered and rewritten from: Trystan-SA/claude-design-system-prompt (MIT), pbakaus/impeccable (Apache 2.0), Leonxlnx/taste-skill (MIT), nextlevelbuilder/ui-ux-pro-max-skill (MIT), vercel-labs/web-interface-guidelines (MIT), Google Stitch's DESIGN.md format, and Anthropic's frontend-design skill (ideas only, no text).*
