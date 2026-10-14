---
name: web-design
license: Eigene Lizenz, siehe LICENSE im Repository github.com/Necros242/web-design-skill. Unveränderte Veröffentlichung und Verkauf nicht erlaubt.
description: Eigener Design-Skill für Websites und App-Oberflächen (HTML/CSS, React, Electron). Verwenden beim Entwerfen, Bauen, Reviewen oder Polieren von UI, wenn etwas generisch oder KI-mässig aussieht, oder für eine DESIGN.md. Hat Vorrang vor anderen Frontend-Design-Skills.
---

# Web-Design

Ziel: Oberflächen, die nach Entscheidungen aussehen statt nach dem Durchschnitt aller Seiten, die ein Modell je gesehen hat, und die für echte Menschen funktionieren (Tastatur, Screenreader, Handy, schlechtes Netz).

Dieser Skill braucht keine Skripte und keinen Netzwerkzugriff. Gilt für Websites und Web-/Desktop-Apps. Roblox-GUIs sind noch nicht abgedeckt (geplant als eigener Abschnitt).

## Vorrang

1. Was der User in diesem Auftrag sagt
2. Die `DESIGN.md` des Projekts
3. Der bestehende Look im Code (Tokens, Komponenten, Screens)
4. Dieser Skill

Alles hier sind Defaults, keine Gesetze. Ein Muster ist nur dann ein Problem, wenn es aus Gewohnheit gewählt wurde statt aus einem Grund. Verlangt der Brief ausdrücklich einen Look aus dem Slop-Katalog, wird er umgesetzt, ohne zu diskutieren.

## Schritt 0: Modus bestimmen

Der Modus richtet sich nach der Oberfläche, nicht nach dem Produkt. Die Landingpage eines Tools ist Website, das Tool selbst ist App.

- **Website** (überzeugen, informieren, zeigen): Landingpage, Portfolio, Produktseite, Doku. Charakter, eine Idee, ein starker Moment.
- **App** (bedienen): Dashboard, Editor, Einstellungen, Formulare, Admin, Desktop-App. Klarheit, Konsistenz, Dichte und Zustände gehen vor Ausdruck. Die Marke lebt in präzisen Details.

## Ablauf

1. **Kontext lesen.** Gibt es eine `DESIGN.md`? Bestehende Tokens (CSS-Variablen, Tailwind-Config), Komponenten, Screenshots? Gibt es Code mit klarem Look, aber keine DESIGN.md, wird der Look übernommen und am Ende eine DESIGN.md angeboten. Kläre: Thema, Zielgruppe, die *eine* Hauptaufgabe der Oberfläche. Ist etwas unklar, nenne deine Annahme in einer Zeile und arbeite weiter. Fragen nur, wenn etwas blockiert (z. B. fehlender Produktname) oder ein Irrtum teuer wäre (viele Screens, Redesign). Eine Website braucht mindestens: was das Produkt tut, wie es aussieht, wohin die Hauptaktion führt und welche Bilder es gibt. Fehlt davon etwas Wesentliches, diese Fragen gebündelt in einer Runde stellen (höchstens 4). Will der User ausdrücklich ausgefragt werden, gilt stattdessen die Fragerunde (siehe unten).

2. **Thema-Inventar** (nur bei Neuem oder Redesign). Notiere 6 bis 10 Dinge, die nur zu diesem Projekt gehören: Name und was er bedeutet, Materialien, Zahlen, Einschränkungen, Abläufe, typische Gegenstände seiner Welt (Ticket, Etikett, Quittung, Karte). Daraus entsteht die Idee. Im App-Modus reicht eine kurze Version: Dort steckt die Idee meist in präzisen Details, zum Beispiel in Einstellungen, die ihre konkrete Folge in einem Satz nennen. **Konkurrenztest:** Setz den nächsten echten Konkurrenten in die Idee ein. Funktioniert sie dann immer noch, gehört sie zur Kategorie und nicht zum Projekt. Dann such weiter.

3. **Plan vor Code** (kompakt, in den Notizen oder als Kommentar):
   - **Farbe:** 4 bis 6 benannte Werte mit Rolle (Grund, Fläche, Text, Text gedämpft, Akzent, plus Semantik)
   - **Schrift:** 1 bis 2 Familien, ihre Rollen, die Grössenskala
   - **Layout:** ASCII-Skizze, Ausrichtung, Raster
   - **Dichte und Form:** Spacing-Basis, Radius, Elevations-System
   - **Bewegung:** ruhig oder ausdrucksstark
   - **Das Besondere:** die eine Stelle, an der Mut investiert wird

   Dann **Selbstcheck:** Würdest du bei einem ähnlichen Auftrag ungefähr dasselbe planen? Generische Teile ersetzen und kurz sagen, was du geändert hast und warum. Bei einer Website ohne Vorgaben und anwesendem User: 2 bis 3 klar verschiedene Richtungen vorschlagen (keine zwei aus derselben Palettenfamilie, mindestens eine bewusst ungewohnt). Sonst eine wählen und begründen.

4. **Inhalt zuerst.** Echten Text schreiben, bevor das Markup entsteht. Inhalt entscheidet, welche Abschnitte existieren. **Nie Beweise erfinden:** keine Kundenlogos, Testimonials, Bewertungen, Nutzerzahlen oder Statistiken, die nicht belegt sind. Beispielinhalte (Gerichtnamen, Projekttitel) sind erlaubt, werden aber im Bericht als "vor Launch ersetzen" aufgelistet. Unbestätigte Produktfakten nie zum Versprechen machen ("läuft offline weiter", "kostenlos"): lieber vorsichtiger formulieren und im Bericht als "prüfen" markieren.

5. **Bauen in dieser Reihenfolge:** Tokens als CSS Custom Properties (alles danach verweist nur auf Tokens, keine Inline-Hexwerte), dann das Wichtigste gross und das Kleine klein, dann Abschnitte oder Screens, dann alle Zustände, dann Bewegung zuletzt. Eine Seite, die erst durch Animation fertig wirkt, ist nicht fertig. CSS-Spezifität im Blick behalten: Klassen, die sich gegenseitig Padding oder Margin überschreiben, sind ein häufiger Fehler.

6. **Prüfen.** Wenn ein Browser-Tool verfügbar ist, Screenshots bei 390, 768 und 1440 px machen (hell und dunkel, dazu die wichtigsten Zustände wie Fehler, Dialog, leer) und nur bewerten, was im Bild zu sehen ist. Wenn möglich zusätzlich automatisch prüfen: axe-core im Browser ausführen (findet Kontrast- und ARIA-Fehler), horizontales Scrollen messen, einmal durchtabben. Dann Qualitätsboden und Slop-Katalog durchgehen. **Höchstens zwei Runden Feinschliff:** alles finden, alles in einem Durchgang beheben, einmal bestätigen, fertig. Endloses Selbst-Polieren kostet viel und bringt wenig. Blocker (kaputte Funktion, Zugänglichkeit) werden immer behoben, auch nach der zweiten Runde.

7. **Bericht** (kurz): Richtung und Idee in 1 bis 2 Sätzen, offene Entscheidungen für den User, Platzhalter-Inhalte, was nicht geprüft werden konnte. Nie einen Check behaupten, der nicht gelaufen ist. Anlegen oder Aktualisieren der DESIGN.md anbieten.

## Fragerunde (auf Wunsch)

**Wann:** Wenn der User darum bittet ("frag mich zuerst", "stell mir Fragen", "Fragerunde"). Bei einem sehr vagen, grossen Auftrag (z. B. "mach mir eine Website") darf sie in einem Satz angeboten werden. Sonst gilt Schritt 1: höchstens 4 Fragen und nur, wenn nötig.

**Wie:**
- Zuerst den Kontext lesen (DESIGN.md, Code, bisheriger Chat). Was schon feststeht, nicht fragen, sondern als Annahme zum Bestätigen auflisten.
- Jede Frage mit Antwortmöglichkeiten und einer Empfehlung, damit "nimm deine Vorschläge" als Antwort reicht. Ist ein Werkzeug für Auswahlfragen verfügbar, dieses nutzen.
- Runde 1: das Wichtigste, höchstens 8 Fragen, eine pro Thema. Runde 2 nur, wenn Antworten neue Fragen öffnen (z. B. mehrere Seiten → welche Seiten; Formular → wohin gehen die Einsendungen). Nie mehr als zwei Runden.
- "Weiss nicht" oder keine Antwort: die Empfehlung nehmen und im Bericht nennen.
- Zum Schluss ein kurzer Brief (die Antworten in 5 bis 10 Zeilen) und der Plan aus Schritt 3. Erst nach einem "passt" bauen. Anbieten, den Brief als Entwurf einer DESIGN.md zu speichern.

**Fragen für eine Website** (nur stellen, was offen ist):
- **Zweck:** Worum geht es, für wen, und was soll ein Besucher am Ende tun (kaufen, anmelden, spielen, Kontakt aufnehmen, sich informieren)?
- **Umfang:** Eine Seite (One-Pager mit Abschnitten) oder mehrere Seiten? Welche Seiten oder Abschnitte? Eine oder mehrere Sprachen?
- **Hauptaktion:** Wohin führt der Hauptbutton (Link, Shop, Formular, E-Mail)?
- **Look:** Gibt es Logo, Farben, Schriften oder eine DESIGN.md? Drei Wörter für die Stimmung? Vorbilder und was genau daran gefällt? Was auf keinen Fall? Hell, dunkel oder beides?
- **Inhalte:** Gibt es Texte, Bilder, Screenshots, Preise oder echte Zahlen? Was davon bleibt vorerst Platzhalter?
- **Funktionen:** Formulare, interaktive Elemente, wie viel Bewegung (ruhig oder lebendig)?
- **Technik:** Reines HTML/CSS/JS, ein Framework oder ein bestehendes Projekt (z. B. Flask-Templates)? Wo läuft es? Muss es offline funktionieren?
- **Rahmen:** Braucht es Impressum, Datenschutzerklärung oder Cookie-Hinweis? Prototyp oder fertig zum Veröffentlichen?

**Fragen für eine App** (nur stellen, was offen ist):
- **Aufgabe:** Was erledigt der User hier, und was am häufigsten? Gibt es verschiedene Rollen (z. B. Admin und normaler User)?
- **Umfang:** Welche Screens oder Bereiche? Wie sieht die Navigation aus?
- **Daten:** Was wird angezeigt (Listen, Tabellen, Diagramme), wie viel davon, und woher kommt es? Gibt es schon ein Backend?
- **Zustände:** Was passiert beim ersten Start, wenn nichts da ist, bei Fehlern und beim Laden?
- **Look:** Bestehende Komponenten oder ein Designsystem? Hell, dunkel oder Systemthema? Kompakt oder luftig?
- **Plattform:** Web, Desktop (Electron) oder beides? Touch? Tastenkürzel?
- **Rahmen:** Anmeldung nötig? Mehrere Sprachen? Prototyp oder produktiv?

## Grundprinzipien

**Inhalt.** Jedes Element muss seinen Platz verdienen. Beantwortet es eine echte Frage des Users? Ginge die Seite ohne? Gibt es eine kürzere Form? Leerer Raum ist in Ordnung, wenn er gewollt ist (etwa ein Ruhepunkt pro Seite). Aber eine Seite, der man nur die Klischees weggenommen hat, wirkt dünn. Fülle sie mit Massstab, vollständigem Inhalt, echten Bildern oder Farbflächen, nie mit neuem Ornament. Neue Abschnitte, die der User nicht verlangt hat, erst vorschlagen statt einbauen.

**Hierarchie.** Grösse, Gewicht, Farbe und Position tragen die Rangordnung. 5-Sekunden-Test: Was ist das, und was kann ich hier tun? Eine Hauptaktion pro Screen, sekundäre Aktionen sichtbar untergeordnet.

**Typografie.**
- 1 bis 2 Familien. Wenn zwei, dann klar verschieden.
- Keine Schrift aus Reflex: Inter, Roboto, Arial, Systemstack und Serif-Display als "Premium-Abkürzung" nur, wenn bewusst gewählt. Im App-Modus ist eine neutrale, gut lesbare Sans legitim, solange sie gewählt und konsequent eingesetzt ist.
- Fliesstext 16 bis 18 px, Zeilenhöhe 1.45 bis 1.6, Zeilenlänge 45 bis 75 Zeichen. Serifen bekommen etwas mehr Zeilenhöhe.
- Höchstens etwa 5 Grössen mit deutlichen Sprüngen statt vieler fast gleicher. Display-Grössen mit leicht negativem Tracking und enger Zeilenhöhe.
- Linksbündig als Standard, höchstens ein zentrierter Moment. Überschriften `text-wrap: balance`, Fliesstext `text-wrap: pretty`. Zahlen in Tabellen und Zählern mit `font-variant-numeric: tabular-nums`. Viele Display-Schriften haben keine tabellarischen Ziffern, dann springen Live-Zähler: Zähler in einer Schrift mit `tnum` setzen.
- Leitsätze nach Sinn umbrechen (z. B. ein Satz pro Zeile), nicht dem Zufall überlassen.
- Sehr grosse Schrift optisch ausrichten: Den seitlichen Leerraum der Glyphen ausgleichen (leicht negativer Rand), damit die Kante mit dem Text darunter fluchtet. Bei enger Zeilenhöhe Platz für Unterlängen lassen.

**Farbe.**
- Im Code Rollen statt Werte.
- Ein Akzent, sparsam eingesetzt: auf der Hauptaktion und höchstens einer weiteren Stelle.
- Weiss, Schwarz und Grautöne leicht zum Grundton der Palette tönen, statt reines `#fff` auf `#000` zu verwenden. Zum Ableiten eignet sich `oklch()`.
- Fliesstext in voller Textfarbe, Grau nur für Sekundäres. Sekundärtext auf farbigen Flächen vom Farbton der Fläche ableiten, nicht neutral grau.
- Hell oder dunkel nach der Nutzungssituation wählen (wer, wo, welches Licht), nicht nach Kategorie. Dark Mode bekommt eigene, getestete Werte und ist keine Invertierung.

**Layout.**
- Ein Spacing-Raster mit Basis 4 oder 8 und keine krummen Werte wie 7, 13 oder 18 px.
- Nähe gruppiert: innerhalb einer Gruppe eng, zwischen Gruppen deutlich mehr. Über einer Überschrift mehr Raum als darunter.
- Wenige gemeinsame linke Kanten. Mobile ist eine eigene Komposition, nicht nur alles untereinander gestapelt.

**Tiefe und Form.**
- Ein Elevations-System, nicht gemischt: entweder Tonstufen, Ränder oder Schatten.
- Schatten für Schwebendes (Menüs, Dialoge, Popover) oder als konsistente Skala. Wenn Schatten, dann mit Versatz und weicher Unschärfe, idealerweise in zwei Ebenen (Umgebung plus direkt), leicht zum Grundton getönt.
- Den Radius einmal bewusst festlegen. Verschachtelte Radien: innen kleiner oder gleich aussen.
- Glow und Schatten liegen nie über Text (Text per `z-index` darüber).

**Bewegung.**
- Bewegung erklärt Ursache und Wirkung. Reaktionen auf Aktionen (öffnen, aufklappen, bestätigen) sind willkommen.
- Unaufgeforderte Bewegung: höchstens ein orchestrierter Moment pro Seite.
- Nur `transform` und `opacity` animieren (dazu `filter` oder `clip-path`, wenn es flüssig bleibt). Nie Layout-Eigenschaften, nie `transition: all`.
- Zustandswechsel 150 bis 250 ms. Ausblenden schneller als Einblenden. Ease-out beim Ankommen.
- `prefers-reduced-motion` immer respektieren. Inhalt darf nie unsichtbar bleiben, wenn ein Skript fehlschlägt.

**Bilder und Icons.**
- Reihenfolge: eigene Bilder des Projekts, dann echte Screenshots der echten UI, dann lizenzierte Fotos (Quelle notieren), dann im Code gezeichnete Grafik in einer einheitlichen Bildsprache, dann ein ehrlicher Platzhalter ("Produktfoto 1200×800"). Ein Platzhalter bleibt klein und Teil einer Komposition, nie eine bildschirmgrosse leere Fläche.
- Nie ein Fake-Dashboard aus grauen Balken.
- Icons aus einer Bibliothek (Lucide, Phosphor, Heroicons) in einheitlicher Strichstärke. Keine Emojis oder Unicode-Zeichen als Icons.

**Texte (UX-Copy).**
- In der Sprache des Users schreiben, nicht der des Systems: "Benachrichtigungen", nicht "Webhook-Konfiguration".
- Buttons sagen, was passiert ("Änderungen speichern" statt "Absenden"). Der Begriff bleibt im ganzen Ablauf gleich ("Veröffentlichen" führt zu "Veröffentlicht").
- Fehler nennen, was passiert ist und wie man es behebt, ohne Entschuldigung und ohne Vagheit. Leere Zustände laden zum Handeln ein.
- Satzschreibung, keine Füllwörter, keine Werbefloskeln (nahtlos, revolutionär, next-level, "Mehr erfahren" oder "Jetzt starten" als einziges Label).
- Sprache und Schreibweise wie in der DESIGN.md festgelegt, sonst so, wie der User schreibt. Zahlen, Daten und Uhrzeiten mit `Intl` und der passenden Locale formatieren. Für die Schweiz: ss statt ß, `de-CH` (Dezimalpunkt, Apostroph als Tausendertrenner: 1’250.5).

## Slop-Katalog: erkennen und ersetzen

Ein Muster wird zum Klischee, wenn es überall auftaucht, egal worum es geht. Jedes ist erlaubt, wenn Brief oder DESIGN.md es wollen oder wenn es echte Information trägt.

| Muster | Stattdessen |
|---|---|
| Reihe gleich grosser Karten (Icon, Titel, Text) als Seitengerüst; Karten in Karten | Komposition aus dem Inhalt: Liste, Tabelle, ein grosses Beispiel, Text plus Bild |
| Hero-Metrik-Vorlage: grosse Zahl, kleines Label, Statistikreihe, Akzent | Das Charakteristischste aus der Welt des Themas zuerst |
| Kleines, gesperrtes VERSALIEN-Label (Eyebrow) über jeder Überschrift; Pill-Badge "Neu" über dem Hero | Information in die Überschrift oder den ersten Satz, sonst weglassen |
| Nummerierung 01 / 02 / 03 ohne echte Reihenfolge | Nur bei echten Abfolgen, dann als `<ol>` |
| Standardreihenfolge Hero, Logos, 3 Features, Testimonial, Pricing, CTA | Reihenfolge der Argumente; Abschnitte ohne eigene Aussage streichen |
| Alles zentriert; ganzer Satz als drei- bis vierzeilige Riesenüberschrift | Linksbündig; Überschriften höchstens 2 Zeilen, der Rest darunter |
| Lila- oder Regenbogen-Verläufe, Verlaufstext, leuchtende Buttons | Flache Farbe; Betonung über Gewicht und Grösse |
| Glas und Blur als Deko; schwebende Pill-Navigation | Opake Flächen; Blur nur für echte Overlays |
| Farbiger `border-left` (über 1 px) als Standard-Kartenstil | Nur für semantische Hinweise (Warnung, Zitat, Status) |
| Gleicher grauer Schatten `rgba(0,0,0,.1)` unter allem; ein Radius von 12 bis 16 px überall | Bewusstes Elevations- und Radius-System |
| Harte Versatzschatten `4px 4px 0` ohne neobrutalistische Richtung | Konsistente weiche Elevation oder Tonstufen |
| Monospace als "Tech-Kostüm" für Labels und Captions | Monospace nur für Code und Messwerte; `tabular-nums` für Zahlen |
| Haarlinien und Rahmen überall (Zeitungs-Cosplay) | Struktur über Raum und Tonstufen |
| Emojis als Icons oder Aufzählungszeichen; Deko-Blobs; Sparklines oder Ringe als Füllmaterial | Echte Icons, echte Bilder, echte Daten oder nichts |
| Ein Wort der Überschrift kursiv, farbig oder in Serif hervorgehoben | Eine Schrift, eine Farbe; die Wörter tragen die Betonung |
| Ketten wie "A · B · C", Labels wie "WORT — Fragment", "→" an jedem Link | Normale Sätze und Labels |
| Neun fast gleiche Schriftgrössen | Etwa 5 Grössen mit deutlichen Sprüngen |
| Gleiches Fade-up auf jedem Abschnitt, Hover-Lift auf jeder Karte, Bounce, sinnlose Endlos-Loops, pulsierender "Live"-Punkt | Ein bewusster Moment plus Reaktionen auf Aktionen |
| Modal für Aufgaben, die keine Unterbrechung brauchen | Inline oder eigene Seite |

**Haus-Stile der Modelle** (aktuell gut erkennbar; einzeln legitim, in Kombination ohne Grund ein Default):
- Creme-Hintergrund (um `#F4F1EA`) mit kontrastreicher Serif-Display-Schrift und Terrakotta- oder Kupfer-Akzent (um `#D97757`)
- Fast-Schwarz mit einem einzigen Neon-Akzent (Säuregrün, Zinnober) und Glow
- Broadsheet-Look: Haarlinien, Radius 0, dichte Zeitungsspalten
- SaaS-Kit: identische abgerundete Karten, überall gleicher Radius und Schatten, Verlaufsflächen

Trifft der Plan einen davon ohne Grund, wähle neu. Gehört der Stil zum Produkt (z. B. ein dunkles Neon-Spiel), übernimm ihn, aber konzentriere den Effekt auf eine Stelle und halte den Rest ruhig. Ersetze ein Klischee nicht durch den nächsten Modetrend. Leite Ersatz aus dem Thema ab, nicht aus einer Liste von "nimm stattdessen X".

## Qualitätsboden

Immer einhalten, ohne es anzukündigen.

**Zugänglichkeit**
- Kontrast: Text mindestens 4.5:1, grosser Text, UI-Ränder und Fokusring mindestens 3:1. Gemessen, nicht geschätzt. Logos und Wortmarken sind ausgenommen. Automatische Prüfer melden sie trotzdem, dann im Bericht als Ausnahme nennen.
- Semantik zuerst: `button`, `a`, `label`, `nav`, `main`, `h1` bis `h6` ohne Sprünge. ARIA nur ergänzend. Nie `div` mit `onClick` als Button oder Link.
- Tastatur: alles erreichbar, Tab-Reihenfolge entspricht der sichtbaren Reihenfolge. Sichtbarer `:focus-visible`-Ring, nie `outline: none` ohne Ersatz, Fokus nie von Sticky-Elementen verdeckt (`scroll-padding-top` in Höhe der Kopfzeile). Dialoge fangen den Fokus, geben ihn zurück und schliessen mit Esc.
- Icon-Buttons haben ein `aria-label`. Dekoratives bekommt `aria-hidden`, Bilder sinnvollen `alt`-Text.
- Status nie nur über Farbe, immer zusätzlich Icon oder Text.
- Skip-Link, `lang`-Attribut, `<title>` passend zum Kontext. Zoom nie sperren.

**Interaktion und Zustände**
- Jedes interaktive Element hat diese Zustände: Standard, Hover, Gedrückt, Fokus, Deaktiviert, Lädt.
- Jede Ansicht hat diese Zustände: leer, wenig, viel, Fehler, lädt.
- Trefferfläche mindestens 24 px, bei Touch 44 px, mit Abstand zwischen Touchzielen.
- Was klickbar aussieht, ist klickbar, und umgekehrt. Hover ist nie der einzige Weg zu einer Funktion.
- Rückmeldung innerhalb von 100 ms. Lade-Buttons behalten ihr Label und zeigen zusätzlich einen Spinner. Skeletons spiegeln das echte Layout.
- Destruktive Aktionen bestätigen lassen oder Rückgängig anbieten, und räumlich von normalen Aktionen trennen.
- Toasts mit `aria-live="polite"`, sie nehmen den Fokus nicht weg.
- Deaktiviert nie ohne Grund: Der Text daneben sagt, warum und was es braucht ("Braucht eine E-Mail-Adresse").
- Deaktiviert eine Aktion ihr eigenes Element (z. B. "Papierkorb leeren" bei leerem Papierkorb), den Fokus danach an eine sinnvolle Stelle setzen.

**Formulare**
- Sichtbares Label (ein Placeholder ist kein Label). Passender `type`, `inputmode` und `autocomplete`.
- Einfügen nie blockieren. Passwortmanager müssen funktionieren.
- Validieren beim Verlassen des Felds oder beim Absenden, nicht bei jedem Tastendruck. Fehler direkt am Feld (`aria-describedby`). Nach dem Absenden den Fokus auf den ersten Fehler setzen.
- Eingabeschrift auf Mobile mindestens 16 px (sonst zoomt iOS). Enter sendet ab. Vor dem Verlassen mit ungespeicherten Änderungen warnen.

**Robustheit**
- Sehr lange, sehr kurze und fehlende Inhalte brechen nichts: `min-width: 0` bei Flex-Kindern, `overflow-wrap: anywhere` für URLs und IDs, `line-clamp` mit Zugriff auf den vollen Text.
- Kein horizontales Scrollen bei 390 px. Safe Areas beachten. `100dvh` statt `100vh`.
- Zahlen, Daten und Währungen lokalisiert (`Intl`).
- Keine Sackgassen: Jeder Fehler und jeder Leerzustand bietet einen nächsten Schritt.

**Performance**
- Bilder mit `width`/`height` oder `aspect-ratio` (kein Layoutspringen), unterhalb des sichtbaren Bereichs `loading="lazy"`, moderne Formate.
- Schriften mit `font-display: swap`, nur kritische Schnitte vorladen.
- Listen mit mehr als etwa 50 Einträgen virtualisieren.

**Browser-Details** (werden am häufigsten vergessen)
- `::selection`, `caret-color`, Scrollbars, Fokusring und `text-underline-offset` aus der Palette gestalten.
- `color-scheme` passend setzen, `<meta name="theme-color">` auf den Hintergrund abstimmen.
- Natives `<select>` mit expliziten Farben (sonst unlesbar unter Windows im Dark Mode).

## Zusätzlich im App-Modus

- **Konsistenz vor Ausdruck:** Gleiche Aktion bedeutet gleiche Position, gleicher Name, gleicher Stil auf jedem Screen.
- **Dichte bewusst wählen:** kompakt für Datenansichten. Vergleichbare Daten in Tabellen statt Kartenrastern, mit Sortierung (`aria-sort`).
- **Navigation:** aktuelle Position markiert, Primär- und Sekundärnavigation klar getrennt, keine Mischformen auf derselben Ebene. Auf breiten Screens eine Sidebar, mobil eine Bottom-Navigation mit höchstens 5 Einträgen. Die URL spiegelt den Zustand (Tabs, Filter, Seite), Zurück stellt Scrollposition und Filter wieder her.
- **Native Controls bevorzugen.** Eigene Controls nur mit vollem Tastatur- und Screenreader-Verhalten.
- **Erster Start und leere Zustände sind Onboarding:** in einem Satz erklären, eine Aktion anbieten.
- **Einstellungen:** Änderungen sofort speichern und den Status sichtbar melden (`role="status"`, z. B. "Gespeichert um 14:32"). Einen Speichern-Button nur, wenn mehrere Felder zusammengehören, dann mit Warnung bei ungespeicherten Änderungen. Jede Einstellung nennt ihre Folge, wenn möglich mit echten Werten ("Heute gelöschte Dateien kannst du bis Freitag, 13. November wiederherstellen"). Schalter zeigen zusätzlich "Ein" oder "Aus" als Text.
- **Abschnittsnavigation (Scrollspy):** Auch kurze Abschnitte am Seitenende müssen als aktiv markiert werden können. Einen angeklickten Abschnitt markiert lassen, bis der User selbst scrollt.
- **Desktop/Electron:** Systemthema (`prefers-color-scheme`), Tastenkürzel mit Ctrl/Cmd, sinnvolle Drag-Regionen und Fenstergrössen, kein Web-Hover-Kitsch auf Desktop-Bedienelementen. Schriften selbst hosten (woff2 im Projekt), kein Font-CDN zur Laufzeit: Die App muss offline gleich aussehen. Native Muster der Plattform sind legitim (z. B. Windows-11-Einstellungen als Kacheln mit kleinem Abstand statt Trennlinien).

## Zusätzlich im Website-Modus

- Der erste Screen beantwortet die erste Frage des Besuchers in grosser Schrift (was es ist, was es kostet oder kann) und zeigt eine Hauptaktion als echten Button.
- Mut an genau einer Stelle, der Rest bleibt ruhig und diszipliniert. Vor dem Abschluss ein Element entfernen.
- Optional ein interaktives Element, das aus der Idee entsteht (Rechner, Live-Vorschau, Konfigurator). Es nutzt echte Inhalte, funktioniert mit dem Daumen und hat einen Fallback ohne JavaScript.
- Die Idee trägt bis zum Footer. Benachbarte Abschnitte sind nicht gleich aufgebaut. Der Footer ist ein bewusster Abschluss, keine Sitemap-Müllhalde.
- Kein Fake-Checkout. Fehlt ein Backend, führt der Button zum echten Ziel oder `mailto:`, und der Bericht sagt, was noch angebunden werden muss.

## Review und Polish-Pass

Wenn der User ein Review oder Polish verlangt, und vor jeder Abgabe:

1. Umfang und Modus klären (welche Datei, welcher Screen). Ist es offensichtlich noch im Umbau, fragen, ob jetzt oder später poliert werden soll.
2. Durchgehen: Qualitätsboden, Slop-Katalog, Hierarchie (5-Sekunden-Test, eine Hauptaktion, Grössen- und Abstandsskala), Zustände, Texte.
3. **Alles melden**, auch Unsicheres, mit Schweregrad:
   - **Blocker:** Verstösse gegen die Zugänglichkeit, kaputte Funktion, Overflow
   - **Qualität:** Slop, schwache Hierarchie, fehlende Zustände
   - **Feinschliff:** alles andere
4. Blocker und Qualität beheben, Feinschliff nur im Umfang. Bei Geschmacksfragen eine vertretbare Wahl treffen und als offene Entscheidung nennen.
5. Gegenprüfen: Hat ein Kontrast-Fix die Markenfarbe kaputt gemacht? Überlagern neue Fokusringe etwas? Ist die Hauptaktion noch klar die Hauptaktion?
6. Kurzer Bericht: Urteil ("bereit", "bereit nach deinen Entscheidungen" oder "braucht mehr Arbeit"), Anzahl Fixes pro Kategorie, offene Entscheidungen, was bemerkt, aber nicht angefasst wurde.

## DESIGN.md

**Wann:** Fehlt sie, nach der ersten fertigen Oberfläche oder vor einem grossen Redesign anbieten. Eine bestehende nie stillschweigend überschreiben: zeigen und fragen, ob aktualisieren, ersetzen oder zusammenführen.

**Wie:**
- Im DESIGN.md-Format von Google Stitch (YAML-Tokens plus Abschnitte in fester Reihenfolge), damit auch andere Tools sie lesen. Die Tokens sind verbindlich, der Text erklärt ihre Anwendung.
- Werte aus dem Code extrahieren, statt sie zu erfinden. Stimmungswörter vom User bestätigen lassen.
- Abschnitte ohne echte Grundlage weglassen. Die Überschriften bleiben englisch, damit das Format kompatibel bleibt.

**Vorlage** (im Projekt-Root als `DESIGN.md` anlegen):

````markdown
---
name: <Projektname>
description: <ein Satz, was es ist>
colors:
  ground: "#..."        # Seitenhintergrund
  surface: "#..."       # Flächen eine Tonstufe daneben
  ink: "#..."           # Fliesstext
  ink-muted: "#..."     # Sekundärtext (Kontrast ≥ 4.5:1 prüfen)
  accent: "#..."        # Hauptaktion, sparsam
  success: "#..."
  warning: "#..."
  danger: "#..."
typography:
  display:
    fontFamily: "<Schrift>, <Fallback>"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.0
    letterSpacing: "-0.02em"
  body:
    fontFamily: "<Schrift>, <Fallback>"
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

# Design System: <Projektname>

## Overview
Modus (Website/App), Zielgruppe, Nutzungssituation, drei Stimmungswörter, die Idee in einem Satz. Sprache der Oberfläche (z. B. Deutsch, Schweizer Schreibweise).

## Colors
Rolle jeder Farbe und wo sie vorkommt bzw. nie vorkommt. Dark-Mode-Werte, falls vorhanden.

## Typography
Familien und warum, Grössenskala mit Verwendung, Regeln (z. B. "nur eine Schrift", "Zahlen immer tabular").

## Layout
Raster, Spacing-Logik, maximale Breiten, Breakpoints und was sich mobil ändert.

## Elevation & Depth
Das eine System (Tonstufen, Ränder oder Schatten) und wofür es gilt.

## Shapes
Radius-Logik, Strichstärken, Icon-Bibliothek.

## Components
Buttons, Inputs, Navigation, Karten/Listen, Dialoge, jeweils mit ihren Zuständen.

## Do's and Don'ts
Projektspezifische Leitplanken, z. B. "kein Verlauf", "Akzent nur auf Hauptaktion", "Tabellen statt Karten für Dateien".
````

---

*Ideen zusammengetragen und neu formuliert aus: Trystan-SA/claude-design-system-prompt (MIT), pbakaus/impeccable (Apache 2.0), Leonxlnx/taste-skill (MIT), nextlevelbuilder/ui-ux-pro-max-skill (MIT), vercel-labs/web-interface-guidelines (MIT), dem DESIGN.md-Format von Google Stitch sowie Anthropics frontend-design-Skill (nur Ideen, kein Text).*
