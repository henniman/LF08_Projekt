# Digitales Haustier (Tamagotchi) – Dokumentation

**Gruppe:** Henrik, Süleyman  |  **Sprache:** TypeScript (Node.js)

## Was macht das Programm?

Ein Konsolenspiel, in dem man ein virtuelles Haustier versorgt. Beim Start wird ein gespeicherter Spielstand geladen, sonst wählt man eines von drei Tieren. In jeder Runde werden Hunger, Laune, Energie und der Zustand des Tieres angezeigt, und man wählt über ein Zahlenmenü: füttern, spielen, schlafen oder speichern und beenden. Füttern und Spielen nutzen Gegenstände aus dem Inventar. Jede erfolgreiche Aktion kostet eine Runde: Der Hunger steigt, Energie und Laune sinken. Der Zustand bestimmt, was erlaubt ist (ein müdes Tier spielt nicht, ein totes Tier kann nichts mehr tun). Stirbt das Tier, ist das Spiel vorbei und der Spielstand wird gelöscht.

## Starten

1. Node.js installieren, im Projektordner `npm install` ausführen.
2. Mit `npm start` starten \[Startbefehl ggf. anpassen\]. Die Steuerung erfolgt über Zahleneingaben im Menü.

## Klassen und ihre Aufgaben

- **Tamagotchi** (abstrakte Basisklasse): verwaltet Hunger, Laune und Energie gekapselt im Bereich 0 bis 100, berechnet den Zustand und bietet die Aktionen füttern, spielen, schlafen und den Zeitschritt pro Runde.
- **subclasses**: konkrete Tierarten mit eigenem Hunger pro Runde und eigenen Startwerten; Jan stellt außerdem eine altbekannte Frage.
- **IUsable** (Interface): gemeinsame Komposition für alle benutzbaren Gegenstände.
- **usables**: Futter und Spielzeug. Implementierung nicht fertig aufgrund von katastrophalem Zeitmanagement.
- **Inventar**: Sammlung von Gegenständen, aus der der Spieler Futter und Spielzeug auswählt.
- **IResult**: Rückgabe jeder Aktion (Erfolg ja/nein plus Text).
- **Speichermodul** (saveGame, loadGame, createPet): sichert den Zustand des Haustiers als JSON-Datei und baut beim Laden das passende Tier wieder auf.
- **index.ts**: Konsolenmenü und Spielschleife.

## Balance

Leider nicht vorhanden. Jan ist unmöglich am Leben zu halten, bei den anderen beiden ist es auch schwierig.
