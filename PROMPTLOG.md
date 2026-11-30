# Prompt-Log

> **Ihr KI-Journal.** Halten Sie hier **jeden** KI-Einsatz fest – kurz, aber ehrlich.
> Das Prompt-Log ist Teil der Bewertung. Am wichtigsten ist die letzte Zeile:
> **Was habe ich selbst geprüft, geändert oder verworfen?**
>
> **Modus:** Browser-Chat · Ask · Inline-Chat · Agent · Cloud-Agent
>
> Diese Datei schreiben Sie selbst – nicht die KI.

## Vorlage (kopieren für jeden neuen Eintrag)

```
### #N · Tag X
Ziel:      Was wollte ich erreichen?
Modus:     Welcher KI-Modus / welches Werkzeug?
Prompt:    (kurz, oder die wichtigste Zeile)
Ergebnis:  Was kam heraus – brauchbar?
Korrektur: Was habe ich geprüft, geändert, verworfen?
```

---

## Einträge

### #1 · Tag 1

Ziel: Funktion erstellen um neues Spiel zu starten.
Modus: Ask (Claude)
Prompt: Wie sieht eine Funktion die ein neues Minesweeperfeld erstellt aus?
Ergebnis: Funktion welche ein neues Spiel startet.
Korrektur: Ich habe den Code eingebaut und es hat alles funktioniert.

### #2 · Tag 1

Ziel: Felder aufdecken
Modus: Ask (Claude)
Prompt: Wie sieht eine Funktion die die Felder in meinem Spielfeld aufdeckt?
Ergebnis: Funktion welche die Felder aufdeckt.
Korrektur: Ich habe den Code eingebaut und es hat alles funktioniert, ich habe nur die Farbe der aufgedeckten Felder angepasst.

### #3 · Tag 1

Ziel: Minen verteilen
Modus: Ask (Claude)
Prompt: Wie sieht eine Funktion aus, die mir die Minen in meinem Spielfeld verteilt?
Ergebnis: Funktion welche die Minen verteilt.
Korrektur: Ich habe das Bombensymbol angepasst

### #1 · Tag 3

Ziel: Datenmodell prüfen
Modus: Ask
Prompt: Prüfe das Datenmodell in SPEC.md gegen meine User Stories …
Ergebnis: Der erste Klick kann momentan noch eine Mine sein.
Korrektur: Ich habe dies korrigiert.

### #… · Tag 3

Ziel: Die Funktionalität des Spiels hinzufügen
Modus: Agent (Plan → Umsetzen)
Prompt: Füge bitte die gesamten Spielfunktionen für ein richtiges Minesweeperspiel hinzu.
Ergebnis: Spiel funktioniert, aber es hat keine Anleitung
Korrektur: Anleitung hinzugefügt

Mein Agent heute: Geholfen hat er die Funktionalitäten des Spiels einzubauen. Eingreifen musste ich damit keine überflüssigen Elemente eingebaut werden. Für Tag 4 nehme ich mit: …
