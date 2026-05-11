function berechnen() {
    let naechte = document.getElementById("naechte").value;
    let preis = document.getElementById("preis").value;
    let fruehstueck = document.getElementById("fruehstueck").checked;

    let rabatt = document.getElementById("rabatt").value;
    let tax = document.getElementById("tax").value;

    let gesamt = naechte * preis;

    // Frühstück
    if (fruehstueck) {
        gesamt += naechte * 12;
    }

    // City Tax
    gesamt += naechte * tax;

    // Rabatt
    if (rabatt > 0) {
        gesamt = gesamt - (gesamt * rabatt / 100);
    }

    document.getElementById("ergebnis").innerText =
        "Gesamtpreis: " + gesamt.toFixed(2) + " €";
}