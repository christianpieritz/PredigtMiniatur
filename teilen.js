// === TEILEN-KNOPF ===
//
// Setzt auf einer Miniaturseite neben „Zurück“ den Knopf „Teilen“.
// Geteilt wird das Bild aus dem Ordner teilen, das so heißt wie die Seite:
// sonntage/pfingsten.html teilt teilen/pfingsten.jpg
//
// Neue Miniatur:  das Bild in den Ordner teilen legen. Der Knopf ist in der Vorlage schon eingebaut.
//                 Fehlt das Bild, erscheint beim Antippen nichts.

// Dieser Text wird mit dem Bild verschickt
const teilenText = "PredigtMiniatur.de";

// Diese Miniaturen haben im Buch zwei Seiten, das zweite Bild heißt zum Beispiel komplimente-2.jpg
const zweiSeiten = ["komplimente"];

const seite = location.pathname.split("/").pop().replace(".html", "");
const bildnamen = zweiSeiten.includes(seite) ? [seite + ".jpg", seite + "-2.jpg"] : [seite + ".jpg"];
const ordner = new URL("teilen/", document.currentScript.src);

// Knopf neben „Zurück“ setzen
const zurueck = document.querySelector(".share-btn");
const teilen = document.createElement("button");
teilen.className = "share-btn";
teilen.textContent = "Teilen";
const reihe = document.createElement("div");
reihe.className = "knopfreihe";
zurueck.replaceWith(reihe);
reihe.append(zurueck, teilen);

// Bild laden
async function bildLaden(name) {
    const antwort = await fetch(new URL(name, ordner));
    if (!antwort.ok) throw new Error("Bild fehlt: " + name);
    return new File([await antwort.blob()], name, { type: "image/jpeg" });
}

// Bild speichern, wenn das Gerät keine Bilder teilen kann
function speichern(bild) {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(bild);
    link.download = bild.name;
    link.click();
}

teilen.addEventListener("click", async () => {
    teilen.disabled = true;
    try {
        const bilder = await Promise.all(bildnamen.map(bildLaden));
        if (navigator.canShare && navigator.canShare({ files: bilder })) {
            await navigator.share({ files: bilder, text: teilenText });
        } else {
            bilder.forEach(speichern);
        }
    } catch (fehler) {
        // Teilen abgebrochen oder Bild nicht gefunden: nichts tun
    }
    teilen.disabled = false;
});
