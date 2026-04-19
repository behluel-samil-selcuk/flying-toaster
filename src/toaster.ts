// ===== Klasse Temperatursensor =====
// Simuliert einen Temperatursensor, der die aktuelle Temperatur misst
// und prüft, ob die maximale Temperatur überschritten wurde
export class Temperatursensor {

    private temperatur: number;

    constructor(temperatur: number) {
        this.temperatur = temperatur;
    }

    // Gibt die aktuell gemessene Temperatur zurück
    public tempMessen(): number {
        return this.temperatur;
    }

    // Prüft, ob die gemessene Temperatur über 500°C liegt
    // Gibt true zurück, wenn die Temperatur überschritten wurde
    public tempUeberschreitung(gemesseneTemp: number): boolean {
        return gemesseneTemp > 500;
    }
}

// ===== Klasse Toaster =====
// Simuliert einen einfachen Toaster mit grundlegenden Funktionen
export class Toaster {

    protected farbe: string;
    protected toastZustand: string;
    protected anzahlToasts: number;
    protected schaechte: number;
    protected toastZeit: number;

    constructor(farbe: string, schaechte: number) {
        this.farbe = farbe;
        this.schaechte = schaechte;
        this.toastZustand = "ungetoastet";
        this.anzahlToasts = 0;
        this.toastZeit = 0;
    }

    // Legt Toastscheiben ein
    // Prüft, ob genügend Schächte verfügbar sind
    public toastReintun(anzahl: number): void {
        if (this.anzahlToasts + anzahl > this.schaechte) {
            console.log("Nicht genug Platz im Toaster!");
        } else {
            this.anzahlToasts += anzahl;
            this.toastZustand = "ungetoastet";
            console.log(`${anzahl} Toast/s eingelegt.`);
        }
    }

    // Wirft alle Toastscheiben aus und leert den Toaster
    public toastAuswerfen(): void {
        if (this.anzahlToasts === 0) {
            console.log("Toaster ist bereits leer!");
        } else {
            console.log(`${this.anzahlToasts} Toast/s ausgeworfen. Toaster leer.`);
            this.anzahlToasts = 0;
        }
    }

    // Startet den Toastvorgang
    // Berechnet den Zustand des Toasts anhand der eingestellten Toastzeit
    public toasten(): boolean {
        if (this.anzahlToasts === 0) {
            console.log("Geht nicht, kein Toast drin!");
            return false;
        }
        if (this.toastZeit <= 0) {
            console.log("Bitte zuerst die Toastzeit einstellen!");
            return false;
        }

        if (this.toastZeit <= 15) {
            this.toastZustand = "leicht getoastet";
        } else if (this.toastZeit <= 30) {
            this.toastZustand = "stark getoastet";
        } else {
            this.toastZustand = "verbrannt";
        }

        console.log(`Fertig! Toast ist: ${this.toastZustand}`);
        return true;
    }

    // Setzt die Toastzeit in Sekunden
    public toastZeitEinstellen(zeit: number): void {
        this.toastZeit = zeit;
        console.log(`Toastzeit auf ${zeit} Sekunden eingestellt.`);
    }

    // ===== Getter =====
    public getFarbe(): string { return this.farbe; }
    public getSchaechte(): number { return this.schaechte; }
    public getAnzahlToasts(): number { return this.anzahlToasts; }
    public getToastZustand(): string { return this.toastZustand; }
    public getToastZeit(): number { return this.toastZeit; }

    // Gibt die CSS-Klasse für den Toast-Zustand zurück
    public getToastKlasse(): string {
        switch (this.toastZustand) {
            case "leicht getoastet": return "leicht";
            case "stark getoastet":  return "stark";
            case "verbrannt":        return "verbrannt";
            default:                 return "ungetoastet";
        }
    }

    // Gibt die CSS-Klasse für die Gehäusefarbe zurück
    public getFarbeKlasse(): string {
        switch (this.farbe) {
            case "rot":  return "rot";
            case "blau": return "blau";
            default:     return "";
        }
    }
}

// ===== Klasse SuperToaster =====
// Erbt von Toaster und erweitert ihn um einen Temperatursensor
// Bricht den Toastvorgang ab wenn die Temperatur über 500°C liegt
export class SuperToaster extends Toaster {

    private meinSensor: Temperatursensor;

    constructor(farbe: string, schaechte: number, temperatur: number) {
        super(farbe, schaechte);
        this.meinSensor = new Temperatursensor(temperatur);
    }

    // Überschreibt die toasten()-Methode der Elternklasse
    // Prüft zuerst die Temperatur, bevor der Toastvorgang gestartet wird
    public toasten(): boolean {
        const gemesseneTemp = this.meinSensor.tempMessen();

        if (this.meinSensor.tempUeberschreitung(gemesseneTemp)) {
            console.log(`FEHLER: Temperatur zu hoch! (${gemesseneTemp}°C) Toastvorgang abgebrochen.`);
            return false;
        }

        return super.toasten();
    }

    // Setzt die Temperatur des Sensors von außen
    public setTemperatur(temp: number): void {
        this.meinSensor = new Temperatursensor(temp);
    }

    // ===== Getter =====
    public getTemperatur(): number {
        return this.meinSensor.tempMessen();
    }
}