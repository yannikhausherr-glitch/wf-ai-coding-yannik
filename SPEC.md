# Minesweeper

> **SPEC.md – Ihr Projektsteckbrief.** Diese Datei beschreibt, *was* Ihre App können soll.
> Sie wächst über alle vier Kurstage und ist Ihr wichtigster Kontext für die KI.
> Ersetzen Sie die Platzhalter in *kursiv*. Ein Beispiel finden Sie ganz unten.

## Idee
Ein Minesweeper-Spiel im Browser, bei dem man alle Felder ohne Mine aufdeckt, ohne eine Mine zu treffen.

## Für wen
Für alle, die in einer kurzen Pause ein einfaches Denkspiel im Browser spielen möchten – ohne Anmeldung und ohne Installation.

## User Stories
- Als Spieler:in möchte ich mit einem Knopf ein neues Spiel starten, damit ich jederzeit von vorne beginnen kann.
- Als Spieler:in möchte ich Felder per Klick aufdecken und sehen, wie viele Minen daneben liegen, damit ich überlegen kann, welches Feld sicher ist.
- Als Spieler:in möchte ich, dass mein erster Klick nie eine Mine trifft, damit das Spiel nicht sofort vorbei ist.
- Als Spieler:in möchte ich sehen, ob ich gewonnen oder verloren habe, damit ich weiss, wann das Spiel zu Ende ist.
- Als Spieler:in möchte ich verdächtige Felder per Rechtsklick mit einer Flagge markieren, damit ich sie nicht aus Versehen aufdecke.

## Datenmodell
Es gibt ein Objekt: das Feld. Das Spiel hat 64 Felder (8 × 8), alle in der Liste `felder`.

| Eigenschaft | Typ | Bedeutung |
| --- | --- | --- |
| `zeile` | Zahl (0–7) | Zeile des Feldes |
| `spalte` | Zahl (0–7) | Spalte des Feldes |
| `hatMine` | Wahr/Falsch | Liegt hier eine Mine? |
| `istAufgedeckt` | Wahr/Falsch | Wurde das Feld aufgedeckt? |
| `hatFlagge` | Wahr/Falsch | Ist das Feld mit einer Flagge markiert? |
| `minenRundherum` | Zahl (0–8) | Anzahl Minen in den Nachbarfeldern |

```
Objekt: Feld · Zweck: ein Kästchen auf dem Spielfeld
{ zeile: 0, spalte: 3,
  hatMine: false,
  istAufgedeckt: true,
  hatFlagge: false,
  minenRundherum: 2 }
```

**Beispieldaten** (drei von 64 Feldern)

```js
const felder = [
  // aufgedeckt, zwei Minen in der Nähe
  { zeile: 0, spalte: 3, hatMine: false, istAufgedeckt: true, hatFlagge: false, minenRundherum: 2 },
  // verdeckt und mit Flagge markiert, hier liegt eine Mine
  { zeile: 0, spalte: 4, hatMine: true, istAufgedeckt: false, hatFlagge: true, minenRundherum: 1 },
  // verdeckt, keine Mine in der Nähe
  { zeile: 5, spalte: 6, hatMine: false, istAufgedeckt: false, hatFlagge: false, minenRundherum: 0 }
];
```

## Datenkarte
| Frage | Meine App |
| --- | --- |
| Welche Daten gibt es? | 64 Felder (Position, Mine, aufgedeckt, Flagge, Minen rundherum) und die Einstellungen: 8 Zeilen, 8 Spalten, 10 Minen |
| Welche Eingaben braucht es? | Klick auf «Neues Spiel», Linksklick auf ein Feld (aufdecken) und Rechtsklick auf ein Feld (Flagge) |
| Welche Entscheidungen werden getroffen? | Ist es der erste Klick? Hat das Feld eine Mine? Liegen Minen daneben? Hat das Feld eine Flagge? Ist das Spiel gewonnen oder verloren? |
| Was wird wiederholt? | Felder anlegen, Minen verteilen (bis 10 gesetzt sind), Nachbarn zählen, Felder zeichnen, leere Nachbarfelder aufdecken |
| Was ist der Zustand? | `felder` (alle Felder), `spielLaeuft` (läuft ein Spiel?), `ersterKlick` (wurde noch kein Feld angeklickt?) |
| Welche Ausgabe entsteht? | Spielfeld mit verdeckten und aufgedeckten Feldern (leer, Zahl, 💣 oder 🚩) und ein Statustext (Minen übrig, gewonnen, verloren), bei Sieg Konfetti, bei Niederlage eine Explosion |

## Offene Fragen
- Zurzeit keine.

## Nicht im Umfang
- Kein Mehrspieler-Modus
- Keine Benutzerkonten und keine Online-Rangliste
- Keine Schwierigkeitsstufen (immer 8 × 8 Felder und 10 Minen)
- Keine Töne

---

<details>
<summary>Beispiel: SPEC.md v0 «Giess-Planer»</summary>

```
# Giess-Planer

## Idee
Erinnert mich, wann welche Zimmerpflanze Wasser braucht.

## Für wen
Mich und meine WG

## User Stories
- Als Nutzer:in möchte ich Pflanzen erfassen, damit ich den Überblick habe.
- Als Nutzer:in möchte ich sehen, welche Pflanze heute Wasser braucht.
- Als Nutzer:in möchte ich eine Pflanze als gegossen markieren,
  damit der nächste Termin neu berechnet wird.

## Datenmodell
// Objekt: Pflanze · Zweck: Giess-Erinnerung
{
  name: "Monstera",
  intervall_tage: 7,
  zuletzt_gegossen: "2026-11-01"
}
```
</details>
