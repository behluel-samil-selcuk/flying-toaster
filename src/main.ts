import { Toaster, SuperToaster } from "./toaster.js";

const meinToaster = new Toaster("rot", 2);
const meinSuperToaster = new SuperToaster("blau", 2, 30);

// ===== Hilfsfunktionen =====

// Generiert die Schlitze im Toaster dynamisch anhand der Schächte-Anzahl
function erstelleSchlizte(prefix: string, anzahlSchaechte: number): void {
    const gehaeuse = document.getElementById(`${prefix}-gehaeuse`)!;

    // Bestehende Toast entfernen
    gehaeuse.querySelectorAll(".toaster-schlitz").forEach(s => s.remove());

    // Neue Schlitze generieren
    for (let i = 1; i <= anzahlSchaechte; i++) {
        const schlitz = document.createElement("div");
        schlitz.className = "toaster-schlitz";

        const toast = document.createElement("div");
        toast.className = "toast";
        toast.id = `${prefix}-toast${i}`;  // t-toast1, st-toast1

        schlitz.appendChild(toast);
        gehaeuse.appendChild(schlitz);
    }

    // Breite dynamisch anpassen
    // Pro Schacht: 55px Breite + 20px Gap, plus 40px Padding links/rechts
    const breite = anzahlSchaechte * 55 + (anzahlSchaechte - 1) * 20 + 40;
    const svg = gehaeuse.parentElement!;
    const panel = document.getElementById(`panel-${prefix === "t" ? "toaster" : "supertoaster"}`)!;

    gehaeuse.style.width = `${breite}px`;
    svg.style.width = `${breite}px`;
    panel.style.width = `${Math.max(380, breite + 120)}px`;

    // Anzahl-Input dynamisch anpassen
    const anzahlInput = document.getElementById(`${prefix}-anzahl-input`) as HTMLInputElement;
    anzahlInput.max = String(anzahlSchaechte);
}

// Zeigt eine Meldung in der Meldungsbox an
function zeigeMeldung(id: string, text: string, typ: "success" | "error"): void {
    const box = document.getElementById(id)!;
    box.textContent = text;
    box.className = `meldung ${typ}`;
    setTimeout(() => { box.className = "meldung"; }, 3000);
}

// Aktualisiert die Statusanzeige des normalen Toasters
function updateToasterUI(): void {
    document.getElementById("t-farbe")!.textContent = meinToaster.getFarbe();
    document.getElementById("t-schaechte")!.textContent = String(meinToaster.getSchaechte());
    document.getElementById("t-anzahl")!.textContent = String(meinToaster.getAnzahlToasts());
    document.getElementById("t-zustand")!.textContent = meinToaster.getToastZustand();
    document.getElementById("t-zeit")!.textContent = String(meinToaster.getToastZeit());
    document.getElementById("t-gehaeuse")!.className = `toaster-gehaeuse ${meinToaster.getFarbeKlasse()}`;

    // Toast-Grafik dynamisch aktualisieren
    for (let i = 1; i <= meinToaster.getSchaechte(); i++) {
        const toast = document.getElementById(`t-toast${i}`)!;
        toast.className = "toast";
        if (i <= meinToaster.getAnzahlToasts()) {
            toast.classList.add("eingelegt", meinToaster.getToastKlasse());
        }
    }
}

// Aktualisiert die Statusanzeige des SuperToasters
function updateSuperToasterUI(): void {
    document.getElementById("st-farbe")!.textContent = meinSuperToaster.getFarbe();
    document.getElementById("st-schaechte")!.textContent = String(meinSuperToaster.getSchaechte());
    document.getElementById("st-anzahl")!.textContent = String(meinSuperToaster.getAnzahlToasts());
    document.getElementById("st-zustand")!.textContent = meinSuperToaster.getToastZustand();
    document.getElementById("st-zeit")!.textContent = String(meinSuperToaster.getToastZeit());
    document.getElementById("st-gehaeuse")!.className = `toaster-gehaeuse ${meinSuperToaster.getFarbeKlasse()}`;
    document.getElementById("st-temp")!.textContent = String(meinSuperToaster.getTemperatur());

    // Toast-Grafik dynamisch aktualisieren
    for (let i = 1; i <= meinSuperToaster.getSchaechte(); i++) {
        const toast = document.getElementById(`st-toast${i}`)!;
        toast.className = "toast";
        if (i <= meinSuperToaster.getAnzahlToasts()) {
            toast.classList.add("eingelegt", meinSuperToaster.getToastKlasse());
        }
    }
}

// ===== Event Listener: normaler Toaster =====

// Slider Toastzeit
const tSlider = document.getElementById("t-slider") as HTMLInputElement;
tSlider.addEventListener("input", () => {
    document.getElementById("t-slider-wert")!.textContent = tSlider.value;
});

// Button: Toast rein
document.getElementById("t-btn-rein")!.addEventListener("click", () => {
    const anzahl = parseInt((document.getElementById("t-anzahl-input") as HTMLInputElement).value);
    meinToaster.toastZeitEinstellen(parseInt(tSlider.value));
    const vorher = meinToaster.getAnzahlToasts();
    meinToaster.toastReintun(anzahl);
    if (meinToaster.getAnzahlToasts() > vorher) {
        zeigeMeldung("t-meldung", `${anzahl} Toast/s eingelegt!`, "success");
    } else {
        zeigeMeldung("t-meldung", "Nicht genug Platz im Toaster!", "error");
    }
    updateToasterUI();
});

// Button: Toasten
document.getElementById("t-btn-toasten")!.addEventListener("click", () => {
    meinToaster.toastZeitEinstellen(parseInt(tSlider.value));
    const erfolg = meinToaster.toasten();
    if (erfolg) {
        zeigeMeldung("t-meldung", `Fertig! Toast ist: ${meinToaster.getToastZustand()}`, "success");
    } else {
        zeigeMeldung("t-meldung", "Kein Toast drin oder Toastzeit nicht gesetzt!", "error");
    }
    updateToasterUI();
});

// Button: Auswerfen
document.getElementById("t-btn-auswerfen")!.addEventListener("click", () => {
    const vorher = meinToaster.getAnzahlToasts();

    // Auswurf-Animation nur für eingelegte Toasts
    for (let i = 0; i < vorher; i++) {
        document.getElementById(`t-toast${i + 1}`)!.classList.add("auswerfen");
    }

    setTimeout(() => {
        meinToaster.toastAuswerfen();
        if (vorher > 0) {
            zeigeMeldung("t-meldung", `${vorher} Toast/s ausgeworfen!`, "success");
        } else {
            zeigeMeldung("t-meldung", "Toaster ist bereits leer!", "error");
        }
        updateToasterUI();
    }, 500);
});

// ===== Event Listener: SuperToaster =====

// Slider Toastzeit
const stSlider = document.getElementById("st-slider") as HTMLInputElement;
stSlider.addEventListener("input", () => {
    document.getElementById("st-slider-wert")!.textContent = stSlider.value;
});

// Temperatur Eingabefeld - Statusanzeige live aktualisieren
const stTempInput = document.getElementById("st-temp-input") as HTMLInputElement;
stTempInput.addEventListener("input", () => {
    document.getElementById("st-temp")!.textContent = stTempInput.value;
});

// Button: Toast rein
document.getElementById("st-btn-rein")!.addEventListener("click", () => {
    const anzahl = parseInt((document.getElementById("st-anzahl-input") as HTMLInputElement).value);
    const temp = parseInt((document.getElementById("st-temp-input") as HTMLInputElement).value);
    meinSuperToaster.setTemperatur(temp);
    meinSuperToaster.toastZeitEinstellen(parseInt(stSlider.value));
    const vorher = meinSuperToaster.getAnzahlToasts();
    meinSuperToaster.toastReintun(anzahl);
    if (meinSuperToaster.getAnzahlToasts() > vorher) {
        zeigeMeldung("st-meldung", `${anzahl} Toast/s eingelegt!`, "success");
    } else {
        zeigeMeldung("st-meldung", "Nicht genug Platz im Toaster!", "error");
    }
    updateSuperToasterUI();
});

// Button: Toasten
document.getElementById("st-btn-toasten")!.addEventListener("click", () => {
    const temp = parseInt((document.getElementById("st-temp-input") as HTMLInputElement).value);
    meinSuperToaster.setTemperatur(temp);
    meinSuperToaster.toastZeitEinstellen(parseInt(stSlider.value));
    const erfolg = meinSuperToaster.toasten();
    if (erfolg) {
        zeigeMeldung("st-meldung", `Fertig! Toast ist: ${meinSuperToaster.getToastZustand()}`, "success");
    } else if (temp > 500) {
        zeigeMeldung("st-meldung", `FEHLER: Temperatur zu hoch! (${temp}°C)`, "error");
    } else {
        zeigeMeldung("st-meldung", "Kein Toast drin oder Toastzeit nicht gesetzt!", "error");
    }
    updateSuperToasterUI();
});

// Button: Auswerfen
document.getElementById("st-btn-auswerfen")!.addEventListener("click", () => {
    const vorher = meinSuperToaster.getAnzahlToasts();

    // Auswurf-Animation nur für eingelegte Toasts
    for (let i = 0; i < vorher; i++) {
        document.getElementById(`st-toast${i + 1}`)!.classList.add("auswerfen");
    }

    setTimeout(() => {
        meinSuperToaster.toastAuswerfen();
        if (vorher > 0) {
            zeigeMeldung("st-meldung", `${vorher} Toast/s ausgeworfen!`, "success");
        } else {
            zeigeMeldung("st-meldung", "Toaster ist bereits leer!", "error");
        }
        updateSuperToasterUI();
    }, 500);
});

// ===== Schlitze dynamisch generieren =====
erstelleSchlizte("t", meinToaster.getSchaechte());
erstelleSchlizte("st", meinSuperToaster.getSchaechte());

// ===== UI beim Start initialisieren =====
updateToasterUI();
updateSuperToasterUI();