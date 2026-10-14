# web-design

[Read this in English](README.en.md)

Ein Skill für Claude, der Websites und App-Oberflächen nach Entscheidungen aussehen lässt statt nach KI-Einheitslook, und der dabei Zugänglichkeit, Zustände und Details nicht vergisst.

Der Skill ist eine einzige Markdown-Datei, auf Deutsch (`de/`) und Englisch (`en/`). Er braucht keine Skripte, keine Installation von Paketen und keinen Netzwerkzugriff.

![Beispiel: Startseite von Energy One](examples/screenshots/energy-one-start.png)

## Was er macht

- **Zwei Modi.** *Website* (überzeugen, zeigen) und *App* (bedienen). Eine Landingpage bekommt eine Idee und einen starken Moment, ein Einstellungsscreen Klarheit und saubere Zustände.
- **Fragerunde auf Wunsch.** Sag "frag mich zuerst", und der Skill fragt alles Wichtige ab: eine Seite oder mehrere, Hauptaktion, Look, Inhalte, Technik. Jede Frage mit Vorschlag, höchstens zwei Runden, am Ende ein kurzer Brief zum Bestätigen.
- **Planen vor dem Coden.** Thema-Inventar, eine Idee mit Konkurrenztest, dann ein kompakter Plan (Farbe, Schrift, Layout, Form, Bewegung) und ein Selbstcheck gegen generische Lösungen.
- **Slop-Katalog.** Typische KI-Muster erkennen und ersetzen: Reihen gleicher Icon-Karten, Eyebrow-Labels, Lila-Verläufe, Glas-Deko, Fade-up überall, die bekannten Haus-Stile der Modelle. Ein Muster ist nur dann ein Problem, wenn es ohne Grund gewählt wurde.
- **Qualitätsboden.** Kontrast, Tastatur, Fokus, Formulare, leere und fehlerhafte Zustände, Robustheit bei langen Inhalten, Performance, Browser-Details.
- **Prüfen und Bericht.** Screenshots in drei Breiten, wenn möglich axe-core, höchstens zwei Runden Feinschliff, dann ein kurzer Bericht mit offenen Entscheidungen. Erfundene Beweise (Kundenlogos, Bewertungen, Nutzerzahlen) gibt es nicht.
- **DESIGN.md.** Vorlage im Format von Google Stitch, damit ein Projekt seinen Look festhalten kann.

## Installation

Wähle eine Sprache und installiere nur diese. Beide Versionen heissen `web-design`.

**Claude Code:** Den Ordner `de/web-design` (oder `en/web-design`) nach `~/.claude/skills/` kopieren (für alle Projekte) oder nach `.claude/skills/` im Projekt.

```
~/.claude/skills/web-design/SKILL.md
```

**claude.ai:** Den Ordner `de/web-design` (oder `en/web-design`) als ZIP-Datei bei deinen Skills hochladen.

**Andere Tools (Cursor, Codex und Co.):** Den Inhalt von `SKILL.md` als Projektregel oder in `AGENTS.md` verwenden.

## Benutzen

Claude nutzt den Skill von selbst, sobald es um Webseiten oder App-Oberflächen geht. Ausdrücklich geht es so:

> Nutze den web-design-Skill und bau mir eine Landingpage für …

> Mach mit dem web-design-Skill ein Review von `index.html`.

> Leg mit dem web-design-Skill eine DESIGN.md für dieses Projekt an.

Was der Skill entscheidet, lässt sich übersteuern. Die Reihenfolge ist: was du im Auftrag sagst, dann die `DESIGN.md` des Projekts, dann der bestehende Look im Code, dann der Skill.

## Beispiele

[`examples/energy-one`](examples/energy-one) ist eine Website mit fünf Seiten für einen erfundenen Energy Drink, gebaut mit dem Skill. Zum Ansehen `index.html` im Browser öffnen.

- **Fabelwesen:** Wechsel zwischen drei Wesen, Dose und Bühne passen sich an.
- **Grössen:** Grösse und Fabelwesen wählen und die eigene Dose ansehen.
- **Platzhalter in eckigen Klammern** wie `[CHF Preis]` sind gewollt: Der Skill erfindet keine Preise oder Nährwerte.

Die Schriften (Unbounded, Manrope) werden von Google Fonts geladen.

![Beispiel: Fabelwesen-Seite von Energy One](examples/screenshots/energy-one-fabelwesen.png)

## Herkunft

Für den Skill wurden diese Projekte gelesen und verglichen. Übernommen wurden Ideen, kein Text. Alles ist neu formuliert und an Tests geschärft (siehe [CHANGELOG](CHANGELOG.md)).

- [Trystan-SA/claude-design-system-prompt](https://github.com/Trystan-SA/claude-design-system-prompt) (MIT)
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable) (Apache 2.0)
- [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (MIT)
- [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT)
- [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) (MIT)
- Das DESIGN.md-Format von Google Stitch und Anthropics `frontend-design`-Skill (nur Ideen)

## Geplant

- Abschnitt für Roblox-GUIs

## Lizenz

Eigene Lizenz, siehe [LICENSE](LICENSE). Kurz gesagt:

- **Erlaubt:** den Skill für alles benutzen, auch für bezahlte Arbeit, und ihn für dich anpassen. Was du damit baust, gehört dir.
- **Nicht erlaubt:** ihn unverändert oder fast unverändert veröffentlichen und ihn selbst verkaufen.
- **Veränderte Fassungen** dürfen veröffentlicht werden, wenn sie wesentlich verändert sind und auf dieses Repository verweisen.
- **Keine Gewähr, keine Haftung.**

Das ist keine Open-Source-Lizenz.

