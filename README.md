# Link-Cleaner (QuickAdd Script)

Ein QuickAdd-JavaScript-Script für Obsidian zur **automatischen Bereinigung eines gesamten Vaults**.
Das Script entfernt ungültige interne Links und filtert unerwünschte Tags aus YAML-Frontmatter, ohne den restlichen Inhalt der Dateien zu verändern.

---

## Zweck

Dieses Script dient der langfristigen Pflege und Konsistenz eines Obsidian-Vaults, insbesondere bei:

* Umstrukturierungen von Ordnern
* Umbenennungen oder Löschungen von Notizen
* Importen großer Mengen an Markdown-Dateien
* Vaults mit gewachsener, historischer Linkstruktur

Ziel ist es, **tote Links zu entfernen**, ohne funktionierende Verweise oder Inline-Tags zu beschädigen.

---

## Funktionsweise

Das Script verarbeitet **alle Markdown-Dateien** im Vault sequenziell:

1. YAML-Frontmatter wird isoliert
2. In YAML:

   * Ungültige Wikilinks werden entfernt
   * Unerwünschte Tags werden aus `tags: [...]` gefiltert
3. Im Haupttext:

   * Ungültige Wikilinks werden ersetzt

     * Falls ein Alias existiert, bleibt der Alias als Klartext erhalten
     * Andernfalls bleibt der Linktext ohne Wikilink
4. Inline-Tags (`#tag`) bleiben unverändert
5. Dateien werden nur dann gespeichert, wenn tatsächlich Änderungen vorgenommen wurden

Die gesamte Logik befindet sich in `Link-Cleaner.js` .

---

## Konfiguration

Am Anfang des Scripts kann die Liste unerwünschter Tags angepasst werden:

```js
const UNWANTED_TAGS = [
  "theorie",
  "aufgaben",
  "übungsaufgaben",
  "projekt",
  "projekte"
];
```

Die Filterung erfolgt **case-insensitiv** und anhand von Teilstrings.

---

## Voraussetzungen

* Obsidian (Desktop)
* QuickAdd Plugin
* Schreibrechte auf alle Markdown-Dateien im Vault

Es werden keine weiteren Plugins benötigt.

---

## Installation

1. `Link-Cleaner.js` in einen geeigneten Ordner im Vault kopieren
   (z. B. `Scripts/QuickAdd/`)
2. QuickAdd öffnen
3. Unter **Macros** ein neues Macro anlegen
4. Das Script `Link-Cleaner.js` auswählen
5. Optional einen Shortcut definieren

---

## Verwendung

1. Sicherstellen, dass der Vault gesichert ist
   (empfohlen: Git oder Backup)
2. QuickAdd-Macro ausführen
3. Das Script läuft automatisch über alle Markdown-Dateien
4. Am Ende erscheint eine Meldung mit der Anzahl der geänderten Dateien

Die Ausführung erfolgt ohne weitere Rückfragen.

---

## Verhalten bei Links

### Gültiger Link

```markdown
[[Zielseite]]
```

Bleibt unverändert.

### Ungültiger Link ohne Alias

```markdown
[[NichtVorhanden]]
```

Wird zu:

```markdown
NichtVorhanden
```

### Ungültiger Link mit Alias

```markdown
[[NichtVorhanden|Anzeige]]
```

Wird zu:

```markdown
Anzeige
```

---

## Verhalten bei Tags (YAML)

### Vorher

```yaml
tags: [Projekt, Theorie, Notizen]
```

### Nachher

```yaml
tags: [Notizen]
```

Falls keine Tags übrig bleiben, wird die `tags:`-Zeile vollständig entfernt.

---

## Technische Details

* Sprache: JavaScript
* API-Nutzung:

  * `app.vault`
  * `app.metadataCache`
* Reguläre Ausdrücke:

  * Zur Erkennung von YAML-Frontmatter
  * Zur Erkennung von Wikilinks
* Änderungen erfolgen atomar pro Datei
* Logging über `console.log` für Debug-Zwecke

---

## Einschränkungen

* Keine Vorschau oder Dry-Run-Funktion
* Keine Rückgängig-Funktion
* YAML wird nur in der klassischen `---`-Notation erkannt
* Mehrzeilige oder komplexe YAML-Strukturen werden nicht semantisch geparst

---

## Git-Empfehlung

Dieses Script ist ein ausführbares Endprodukt.

Ins Git aufnehmen:

* `Link-Cleaner.js`
* `README.md`
* optional `LICENSE`

Nicht ins Git aufnehmen:

* `.obsidian/`
* Vault-Inhalte
* generierte oder bereinigte Markdown-Dateien

---

## Autor

Elodin
