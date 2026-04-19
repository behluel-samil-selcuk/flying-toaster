# Softwaredokumentation – „The Flying Toaster"

## 1. Produktbeschreibung

„The Flying Toaster" ist eine objektorientierte Web-Anwendung, die einen Toaster und einen SuperToaster simuliert.

Die Software ermöglicht es:
- Toast in den Toaster einzulegen
- die Toastzeit einzustellen
- den Toastvorgang zu starten und den Zustand des Toasts zu verfolgen
- den Toast auszuwerfen
- beim SuperToaster die Temperatur zu überwachen und den Toastvorgang bei Überschreitung von 500°C automatisch abzubrechen

Die Anwendung besteht aus einer TypeScript-Logikschicht und einer HTML/CSS-Benutzeroberfläche, die beide Toaster grafisch und interaktiv darstellt.

---

## 2. Getting Started
 
Anleitung um das Projekt lokal zum Laufen zu bringen.
 
### Voraussetzungen
- [Node.js](https://nodejs.org) installiert
- [Git](https://git-scm.com/download/win) installiert
- [VS Code](https://code.visualstudio.com) installiert
- VS Code Extension: [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
### 1. Repository klonen
```bash
git clone https://github.com/behluel-samil-selcuk/flying-toaster.git
cd flying-toaster
```
 
### 2. Abhängigkeiten installieren
```bash
npm install
```
 
### 3. TypeScript kompilieren
```bash
npx tsc
```
 
### 4. Anwendung starten
1. `index.html` in VS Code öffnen
2. Rechtsklick auf `index.html` → **Open with Live Server**
3. Browser öffnet sich automatisch unter `http://127.0.0.1:5500/index.html`
### Hinweis für Windows-Nutzer
Falls `npx tsc` im VS Code Terminal einen Fehler wirft, Git Bash als Standard-Terminal einrichten:
1. `Strg + Shift + P` drücken
2. Suche nach: `Terminal: Select Default Profile`
3. Wähle `Git Bash` aus
4. Neues Terminal öffnen: `Strg + Shift + Ö`
---

## 3. Klassen- und Objektmodell

> Das vollständige Klassen- und Objektdiagramm ist als separates Diagramm beigefügt.

![Klassendiagramm Toaster](images/klassendiagramm-toaster.png)

---

## 4. Dateistruktur

```
flying-toaster/
├── dist/                               # Kompiliertes JavaScript (auto-generiert durch npx tsc)
├── images/
│   └── klassendiagramm-toaster.png     # UML-Klassendiagramm
├── node_modules/                       # Installierte npm-Pakete (wird nicht manuell bearbeitet)
├── src/
│   ├── main.ts                         # Hauptprogramm: Objekte anlegen, Controller
│   └── toaster.ts                      # Klassen: Toaster, SuperToaster, Temperatursensor
├── .gitignore                          # Ausgeschlossene Dateien für Git (node_modules, dist)
├── index.html                          # GUI
├── package-lock.json                   # Automatisch generierte Sperrdatei für npm-Abhängigkeiten
├── package.json                        # npm-Konfiguration
├── README.md                           # Softwaredokumentation
├── style.css                           # Styling
└── tsconfig.json                       # TypeScript-Konfiguration                       
```

**Aufteilung der Quelltexte:**
- `toaster.ts` → enthält ausschließlich die Klassen `Toaster`, `SuperToaster` und `Temperatursensor`
- `main.ts` → Hauptprogramm: bindet die Klassen ein, legt die Objekte an und enthält die Controller-Logik für die GUI

---

## 5. Klassen (`toaster.ts`)
 
### `Temperatursensor`
Simuliert einen Temperatursensor. Misst die aktuelle Temperatur und prüft ob der Grenzwert von 500°C überschritten wurde.
 
### `Toaster`
Basisklasse. Stellt alle grundlegenden Funktionen eines Toasters bereit: Toast einlegen, toasten, auswerfen und Toastzeit einstellen. Der Zustand des Toasts wird anhand der Toastzeit berechnet:
- ≤ 15s → leicht getoastet
- ≤ 30s → stark getoastet
- \> 30s → verbrannt
### `SuperToaster`
Erbt von `Toaster`. Besitzt einen eingebauten `Temperatursensor` und überschreibt die `toasten()`-Methode — bei einer Temperatur über 500°C wird der Toastvorgang mit einer Fehlermeldung abgebrochen.
 
---

## 6. Hauptprogramm (`main.ts`)
 
Importiert die Klassen aus `toaster.ts` und legt die beiden Objekte an:
 
- `meinToaster` → Instanz von `Toaster` (farbe: rot, schaechte: 2)
- `meinSuperToaster` → Instanz von `SuperToaster` (farbe: blau, schaechte: 2, starttemperatur: 30°C)

Die GUI passt sich automatisch an die beim Erstellen der Objekte übergebenen Werte an — Schächte-Anzahl, Schlitze und Panel-Breite werden dynamisch gesetzt.

---

## 7. GUI (`index.html` + `style.css`)
 
Die Benutzeroberfläche besteht aus zwei nebeneinander angeordneten Panels — eines für den Toaster, eines für den SuperToaster.
 
Jedes Panel enthält:
- **Grafische Toaster-Darstellung** — CSS-basierter Toaster in der jeweiligen Objektfarbe. Schlitze, Panel-Breite und das Eingabefeld für die Anzahl Toasts passen sich dynamisch an die Schächte-Anzahl des Objekts an. Toastscheiben erscheinen animiert in den Schlitzen und färben sich je nach Zustand ein.
- **Statusanzeige** — zeigt alle aktuellen Attributwerte des Objekts an
- **Control Panel** — Slider für die Toastzeit, Eingabefeld für die Anzahl Toasts (Maximum = Schächte-Anzahl), beim SuperToaster zusätzlich ein Temperatureingabefeld
- **Buttons** — Toast rein, Toasten, Auswerfen
- **Meldungsbox** — zeigt Erfolgs- oder Fehlermeldungen farbig an

---
 
## 8. Controller (`main.ts`)
 
Der Controller verbindet die TypeScript-Logik mit der GUI über Event Listener:

- **Slider** — aktualisiert die angezeigte Toastzeit live
- **Toast rein** — ruft `toastReintun()` auf, aktualisiert die Toast-Grafik
- **Toasten** — ruft `toasten()` auf, aktualisiert Zustand und Toast-Farbe
- **Auswerfen** — spielt die Auswurf-Animation ab, ruft `toastAuswerfen()` auf
- **Temperatureingabe** (SuperToaster) — aktualisiert die Statusanzeige live und setzt die Temperatur vor jedem Methodenaufruf
- **`erstelleSchlizte()`** — generiert beim Start die Schlitze dynamisch anhand der Schächte-Anzahl, passt Panel-Breite und Anzahl-Input-Maximum an
- **`updateToasterUI()` / `updateSuperToasterUI()`** — synchronisieren nach jedem Klick alle Statuswerte zwischen Objekt und GUI
---
 
## 9. Test-Szenarien
 
### Szenario 1 — normaler Toaster
 
| Schritt | Aktion | Erwartetes Ergebnis | Status |
|---|---|---|---|
| 1 | Toastzeit auf 20s stellen | Slider zeigt 20s | ✅ |
| 2 | 2 Toasts einlegen | Toasts drin = 2, Grafik zeigt 2 Toasts | ✅ |
| 3 | Toasten klicken | Zustand = "stark getoastet", Toasts dunkel gefärbt | ✅ |
| 4 | Auswerfen klicken | Toasts drin = 0, Auswurf-Animation abgespielt | ✅ |
 
### Szenario 2 — SuperToaster, normale Temperatur
 
| Schritt | Aktion | Erwartetes Ergebnis | Status |
|---|---|---|---|
| 1 | Temperatur auf 30°C lassen | Temperaturanzeige = 30°C | ✅ |
| 2 | Toastzeit auf 10s stellen | Slider zeigt 10s | ✅ |
| 3 | 1 Toast einlegen | Toasts drin = 1, Grafik zeigt 1 Toast | ✅ |
| 4 | Toasten klicken | Zustand = "leicht getoastet" | ✅ |
| 5 | Auswerfen klicken | Toasts drin = 0, Auswurf-Animation abgespielt | ✅ |
 
### Szenario 3 — SuperToaster, Temperaturüberschreitung
 
| Schritt | Aktion | Erwartetes Ergebnis | Status |
|---|---|---|---|
| 1 | Temperatur auf 550°C stellen | Temperaturanzeige = 550°C | ✅ |
| 2 | Toast einlegen | Toasts drin = 1 | ✅ |
| 3 | Toasten klicken | Rote Fehlermeldung, kein Toasten | ✅ |