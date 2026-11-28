// script.js – das Verhalten der Seite

// Einstellungen
const zeilen = 8;
const spalten = 8;
const anzahlMinen = 10;

// Elemente aus index.html holen
const status = document.getElementById("status");
const spielfeld = document.getElementById("spielfeld");
const neuesSpielKnopf = document.getElementById("knopf");

// Zustand des Spiels
let felder = [];        // Liste aller Feld-Objekte
let spielLaeuft = false;
let ersterKlick = true;  // wurde in diesem Spiel schon ein Feld angeklickt?

// Startet ein neues Spiel (noch ohne Minen – die kommen beim ersten Klick)
function starteNeuesSpiel() {
  erstelleFelder();
  zeichneSpielfeld();
  ersterKlick = true;
  spielLaeuft = true;
  status.textContent = "Spiel läuft – Minen: " + anzahlMinen;
}

// 1. 64 leere Feld-Objekte anlegen
function erstelleFelder() {
  felder = [];
  for (let zeile = 0; zeile < zeilen; zeile = zeile + 1) {
    for (let spalte = 0; spalte < spalten; spalte = spalte + 1) {
      felder.push({
        zeile: zeile,
        spalte: spalte,
        hatMine: false,
        istAufgedeckt: false,
        minenRundherum: 0
      });
    }
  }
}

// 2. Zufällig Minen verteilen, aber nie auf «sicheresFeld» (das zuerst angeklickte Feld)
function verteileMinen(sicheresFeld) {
  let gesetzt = 0;
  while (gesetzt < anzahlMinen) {
    const zufall = Math.floor(Math.random() * felder.length);
    const feld = felder[zufall];
    // Nur setzen, wenn dort noch keine Mine liegt UND es nicht das erste Feld ist
    if (feld.hatMine === false && feld !== sicheresFeld) {
      feld.hatMine = true;
      gesetzt = gesetzt + 1;
    }
  }
}

// 3. Für jedes Feld die Minen in den Nachbarfeldern zählen
function zaehleAlleNachbarn() {
  for (const feld of felder) {
    let anzahl = 0;
    for (const anderes of felder) {
      // Nachbar = höchstens 1 Zeile und 1 Spalte entfernt (aber nicht das Feld selbst)
      const istNachbar =
        Math.abs(anderes.zeile - feld.zeile) <= 1 &&
        Math.abs(anderes.spalte - feld.spalte) <= 1 &&
        anderes !== feld;
      if (istNachbar && anderes.hatMine) {
        anzahl = anzahl + 1;
      }
    }
    feld.minenRundherum = anzahl;
  }
}

// 4. Für jedes Feld-Objekt ein div auf der Seite erstellen
function zeichneSpielfeld() {
  spielfeld.innerHTML = "";
  for (const feld of felder) {
    const kaestchen = document.createElement("div");
    kaestchen.className = "feld";

    // Klick auf dieses Feld: aufdecken
    kaestchen.addEventListener("click", function () {
      // Beim allerersten Klick: jetzt erst Minen verteilen und Nachbarn zählen
      if (ersterKlick) {
        verteileMinen(feld);
        zaehleAlleNachbarn();
        ersterKlick = false;
      }

      feld.istAufgedeckt = true;               // in den Daten merken
      kaestchen.classList.add("aufgedeckt");   // auf der Seite anzeigen

      // Mine oder Zahl anzeigen (bei 0 bleibt das Feld leer)
      if (feld.hatMine) {
        kaestchen.textContent = "💣";
      } else if (feld.minenRundherum > 0) {
        kaestchen.textContent = feld.minenRundherum;
      }
    });

    spielfeld.appendChild(kaestchen);
  }
}

// Klick auf «Neues Spiel» startet alles
neuesSpielKnopf.addEventListener("click", starteNeuesSpiel);
