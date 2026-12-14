// script.js – das Verhalten der Seite

// Einstellungen
const zeilen = 9;
const spalten = 9;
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
  entferneAnimation();
  erstelleFelder();
  zeichneSpielfeld();
  ersterKlick = true;
  spielLaeuft = true;
  zeigeMinenZaehler();
}

// 1. 81 leere Feld-Objekte anlegen
function erstelleFelder() {
  felder = [];
  for (let zeile = 0; zeile < zeilen; zeile = zeile + 1) {
    for (let spalte = 0; spalte < spalten; spalte = spalte + 1) {
      felder.push({
        zeile: zeile,
        spalte: spalte,
        hatMine: false,
        istAufgedeckt: false,
        hatFlagge: false,
        minenRundherum: 0
      });
    }
  }
}

// 2. Zufällig Minen verteilen, aber nie auf «sicheresFeld» (das zuerst angeklickte Feld)
function verteileMinen(felder, sicheresFeld) {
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
function zaehleAlleNachbarn(felder) {
  for (const feld of felder) {
    let anzahl = 0;
    for (const nachbar of holeNachbarn(felder, feld)) {
      if (nachbar.hatMine) {
        anzahl = anzahl + 1;
      }
    }
    feld.minenRundherum = anzahl;
  }
}

// Gibt eine Liste mit allen Nachbarn eines Feldes zurück
function holeNachbarn(felder, feld) {
  const nachbarn = [];
  for (const anderes of felder) {
    // Nachbar = höchstens 1 Zeile und 1 Spalte entfernt (aber nicht das Feld selbst)
    const istNachbar =
      Math.abs(anderes.zeile - feld.zeile) <= 1 &&
      Math.abs(anderes.spalte - feld.spalte) <= 1 &&
      anderes !== feld;
    if (istNachbar) {
      nachbarn.push(anderes);
    }
  }
  return nachbarn;
}

// 4. Für jedes Feld-Objekt ein div auf der Seite erstellen
function zeichneSpielfeld() {
  spielfeld.innerHTML = "";
  for (const feld of felder) {
    const kaestchen = document.createElement("div");
    kaestchen.className = "feld";

    // Linksklick: Feld aufdecken
    kaestchen.addEventListener("click", function () {
      klickeFeld(feld);
    });

    // Rechtsklick: Flagge setzen oder entfernen
    kaestchen.addEventListener("contextmenu", function (ereignis) {
      ereignis.preventDefault();   // das Browser-Menü nicht öffnen
      if (spielLaeuft === false || feld.istAufgedeckt) {
        return;
      }
      wechsleFlagge(feld);
      zeigeFeld(feld);
      zeigeMinenZaehler();
    });

    spielfeld.appendChild(kaestchen);
  }
}

// 5. Ein einzelnes Feld auf der Seite neu anzeigen
function zeigeFeld(feld) {
  // Das Kästchen hat auf der Seite die gleiche Nummer wie das Feld im Array
  const kaestchen = spielfeld.children[felder.indexOf(feld)];
  kaestchen.textContent = "";

  if (feld.istAufgedeckt) {
    kaestchen.classList.add("aufgedeckt");
    if (feld.hatMine) {
      kaestchen.textContent = "💣";
    } else if (feld.minenRundherum > 0) {
      kaestchen.textContent = feld.minenRundherum;
    }
  } else if (feld.hatFlagge) {
    kaestchen.textContent = "🚩";
  }
}

// 6. Was passiert bei einem Linksklick auf ein Feld?
function klickeFeld(feld) {
  // Nichts tun, wenn das Spiel vorbei ist oder das Feld nicht aufgedeckt werden darf
  if (spielLaeuft === false || feld.istAufgedeckt || feld.hatFlagge) {
    return;
  }

  // Beim allerersten Klick: jetzt erst Minen verteilen und Nachbarn zählen
  if (ersterKlick) {
    verteileMinen(felder, feld);
    zaehleAlleNachbarn(felder);
    ersterKlick = false;
  }

  if (feld.hatMine) {
    zeigeAlleMinen();
    // Die getroffene Mine rot hervorheben
    spielfeld.children[felder.indexOf(feld)].classList.add("getroffen");
    beendeSpiel("Verloren! Du hast eine Mine getroffen.");
    zeigeVerlorenAnimation();
    return;
  }

  const aufgedeckteFelder = deckeFeldAuf(felder, feld);
  for (const aufgedecktesFeld of aufgedeckteFelder) {
    zeigeFeld(aufgedecktesFeld);
  }

  if (pruefeGewonnen(felder)) {
    beendeSpiel("Gewonnen! Du hast alle Felder ohne Mine aufgedeckt.");
    zeigeGewinnAnimation();
  }
}

// 7. Feld aufdecken – leere Felder decken auch ihre Nachbarn auf
function deckeFeldAuf(felder, feld, aufgedeckteFelder = []) {
  // Hier stoppen, damit kein Feld zweimal drankommt
  if (feld.istAufgedeckt || feld.hatFlagge) {
    return aufgedeckteFelder;
  }

  feld.istAufgedeckt = true;   // in den Daten merken
  aufgedeckteFelder.push(feld);

  // Keine Mine rundherum: die Funktion ruft sich für jeden Nachbarn selbst auf
  if (feld.minenRundherum === 0) {
    for (const nachbar of holeNachbarn(felder, feld)) {
      deckeFeldAuf(felder, nachbar, aufgedeckteFelder);
    }
  }
  return aufgedeckteFelder;
}

// 8. Flagge setzen oder wieder entfernen
function wechsleFlagge(feld) {
  feld.hatFlagge = !feld.hatFlagge;   // aus true wird false und umgekehrt
}

// 9. Im Status anzeigen, wie viele Minen noch nicht markiert sind
function zeigeMinenZaehler() {
  let anzahlFlaggen = 0;
  for (const feld of felder) {
    if (feld.hatFlagge) {
      anzahlFlaggen = anzahlFlaggen + 1;
    }
  }
  status.textContent = "Spiel läuft – Minen übrig: " + (anzahlMinen - anzahlFlaggen);
}

// 10. Gewonnen ist, wenn kein Feld ohne Mine mehr verdeckt ist
function pruefeGewonnen(felder) {
  for (const feld of felder) {
    if (feld.hatMine === false && feld.istAufgedeckt === false) {
      return false;
    }
  }
  return true;
}

// 11. Alle Minen aufdecken (wenn man verloren hat)
function zeigeAlleMinen() {
  for (const feld of felder) {
    if (feld.hatMine) {
      feld.istAufgedeckt = true;
      zeigeFeld(feld);
    }
  }
}

// 12. Spiel beenden: Klicks sperren und Ergebnis anzeigen
function beendeSpiel(nachricht) {
  spielLaeuft = false;
  status.textContent = nachricht;
}

// 13. Animation bei einem Sieg: Konfetti fällt über die Seite
function zeigeGewinnAnimation() {
  const animation = erstelleAnimation("gewonnen", "🎉 Gewonnen! 🎉");
  const symbole = ["🎉", "⭐", "🎊", "🏆"];

  for (let nummer = 0; nummer < 40; nummer = nummer + 1) {
    const teil = document.createElement("span");
    teil.textContent = symbole[nummer % symbole.length];
    // Zufälliger Startpunkt und Zeitpunkt, damit es nicht gleichmässig fällt
    teil.style.left = Math.random() * 100 + "%";
    teil.style.animationDelay = Math.random() * 1.5 + "s";
    animation.appendChild(teil);
  }
}

// 14. Animation bei einer Niederlage: Spielfeld wackelt, Explosion fliegt auseinander
function zeigeVerlorenAnimation() {
  const animation = erstelleAnimation("verloren", "💥 Verloren! 💥");
  const symbole = ["💥", "💣", "🔥"];

  for (let nummer = 0; nummer < 30; nummer = nummer + 1) {
    const teil = document.createElement("span");
    teil.textContent = symbole[nummer % symbole.length];
    // Zufälliges Ziel für jedes Teil – style.css benutzt diese zwei Werte
    teil.style.setProperty("--ziel-x", Math.random() * 100 - 50 + "vw");
    teil.style.setProperty("--ziel-y", Math.random() * 100 - 50 + "vh");
    animation.appendChild(teil);
  }

  spielfeld.classList.add("wackeln");
}

// Erstellt den Behälter mit der grossen Meldung (für beide Animationen)
function erstelleAnimation(klasse, text) {
  const animation = document.createElement("div");
  animation.className = "animation " + klasse;

  const meldung = document.createElement("p");
  meldung.textContent = text;
  animation.appendChild(meldung);

  document.body.appendChild(animation);

  // Nach 5 Sekunden wieder aufräumen
  setTimeout(function () {
    animation.remove();
  }, 5000);

  return animation;
}

// Entfernt eine laufende Animation (wenn man ein neues Spiel startet)
function entferneAnimation() {
  const animation = document.querySelector(".animation");
  if (animation !== null) {
    animation.remove();
  }
  spielfeld.classList.remove("wackeln");
}

// Klick auf «Neues Spiel» startet alles
neuesSpielKnopf.addEventListener("click", starteNeuesSpiel);
